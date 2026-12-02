//// Animator -- an application for program-generated drawings.

import builtins
import data
import drawing
import editor
import errors
import examples
import gleam/float
import gleam/int
import gleam/list
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import render
import shape.{type Path, Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://github.com/eddie010506/animator"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = False

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = ""

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// shape_slider is the integer argument of draw, in [0, 100].
const shape_min = 0
const shape_max = 100

// Playback rate passed to render.set_speed. 1.0 is normal, 0 pauses, and a
// negative rate plays the drawing backward.
const speed_min = -2.0
const speed_max = 2.0
const speed_step = 0.1

// Value of the select option that asks for a new drawing name.
const new_drawing = "New drawing…"

// Per-stroke colour shift: each later path adds these amounts (mod 256) to the
// base RGB the user typed in the bottom stroke panel.
const stroke_red_step = 24
const stroke_green_step = 48
const stroke_blue_step = 72

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    // The code in the editor.
    source: String,
    // Whether the code editor is shown.
    code_open: Bool,
    output: String,
    // The integer passed to draw.
    shape_slider: Int,
    // Playback rate: 1.0 is normal speed. Pause keeps this and calls set_speed(0).
    speed: Float,
    // False while playback is held at rate 0.
    playing: Bool,
    // Named drawings. The editor shows the one named current.
    drawings: List(#(String, String)),
    current: String,
    // Base RGB for stroke 0; later strokes shift these channels.
    stroke_r: Int,
    stroke_g: Int,
    stroke_b: Int,
    // Added to Path.thickness for each later stroke (stroke index * this).
    stroke_thickness_step: Int,
  )
}

pub type Msg {
  SetCode(String)

  // Layout controls
  ToggleCode

  // Control panel
  SetShapeSlider(String)
  SetSpeed(String)
  Play
  Pause
  Reset

  // Drawing library
  SelectDrawing(String)
  CreateDrawing(String)
  // The source just loaded from the library, as opposed to a keystroke.
  OpenedDrawing(String)

  // Per-stroke colour / thickness shifter (bottom panel).
  SetStrokeR(String)
  SetStrokeG(String)
  SetStrokeB(String)
  SetStrokeThicknessStep(String)
}

// ── Init ───────────────────────────────────────────────────────────────────────

pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let #(name, source, drawings) = restored_library()
  #(
    Model(
      source: "",
      code_open: True,
      output: "",
      shape_slider: shape_min,
      speed: 1.0,
      playing: True,
      drawings: drawings,
      current: name,
      // Cream default matching the previous hard-coded stroke colour.
      stroke_r: 232,
      stroke_g: 216,
      stroke_b: 176,
      stroke_thickness_step: 0,
    ),
    // Effects that happen automatically at the start go here.
    open_editor(source),
  )
}

// The saved library, or the built-in examples when the browser has none.
// The active drawing is the saved one when that name is still in the library.
fn restored_library() -> #(String, String, List(#(String, String))) {
  case data.load_library() {
    Ok(#(current, drawings)) ->
      case list.key_find(drawings, current) {
        Ok(source) -> #(current, source, drawings)
        Error(_) ->
          case drawings {
            [#(name, source), ..] -> #(name, source, drawings)
            [] -> examples_library()
          }
      }
    Error(_) -> examples_library()
  }
}

fn examples_library() -> #(String, String, List(#(String, String))) {
  let #(name, source) = starting_drawing()
  #(name, source, examples.all)
}

// The first example is what the editor and the select show when nothing is saved.
fn starting_drawing() -> #(String, String) {
  case examples.all {
    [drawing, ..] -> drawing
    [] -> #("drawing", default_code)
  }
}

// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {
    ToggleCode -> #(Model(..model, code_open: !model.code_open), effect.none())

    // After each keystroke in the editor, evaluate user code and report errors.
    // A new program plays from the start.
    SetCode(text) -> show_source(model, text, True, False)

    // A saved drawing that does not parse or run still fills the editor and
    // shows the error, with nothing left on the canvas.
    OpenedDrawing(text) -> show_source(model, text, True, True)

    // Dragging the shape slider re-runs draw at the new value and swaps the
    // drawing in place, keeping the current animation time.
    SetShapeSlider(text) ->
      case int.parse(text) {
        Error(_) -> #(model, effect.none())
        Ok(n) ->
          show_source(Model(..model, shape_slider: n), model.source, False, False)
      }

    SetSpeed(text) ->
      case parse_rate(text) {
        Error(_) -> #(model, effect.none())
        // A rate of 0 is pause. Any other rate starts playback at that rate.
        Ok(rate) -> #(
          Model(..model, speed: rate, playing: rate != 0.0),
          effect.from(fn(_) { render.set_speed(rate) }),
        )
      }

    // Resume at the slider's rate. A slider left at 0 plays forward at normal speed.
    Play -> {
      let rate = case model.speed == 0.0 {
        True -> 1.0
        False -> model.speed
      }
      #(
        Model(..model, speed: rate, playing: True),
        effect.from(fn(_) { render.set_speed(rate) }),
      )
    }

    // Hold the clock without moving the speed slider, so play can resume it.
    Pause -> #(
      Model(..model, playing: False),
      effect.from(fn(_) { render.set_speed(0.0) }),
    )

    // Empty the canvas and let the current rate play the drawing again.
    Reset -> #(model, effect.from(fn(_) { render.reset_clock() }))

    SelectDrawing(name) ->
      case name == new_drawing {
        // Ask for a name, then add that drawing. Cancelling leaves the
        // current selection in place.
        True -> #(
          model,
          effect.from(fn(dispatch) {
            case string.trim(data.prompt_drawing_name()) {
              "" -> Nil
              name -> dispatch(CreateDrawing(name))
            }
          }),
        )
        False ->
          case list.key_find(model.drawings, name) {
            Error(_) -> #(model, effect.none())
            Ok(source) -> open_drawing(model, name, source)
          }
      }

    CreateDrawing(name) ->
      case list.key_find(model.drawings, name) {
        // That name is already in the library: open it rather than adding a copy.
        Ok(source) -> open_drawing(model, name, source)
        Error(_) -> {
          let model =
            Model(
              ..model,
              drawings: list.append(model.drawings, [#(name, default_code)]),
            )
          open_drawing(model, name, default_code)
        }
      }

    SetStrokeR(text) -> set_stroke_channel(model, text, fn(n) {
      Model(..model, stroke_r: n)
    })
    SetStrokeG(text) -> set_stroke_channel(model, text, fn(n) {
      Model(..model, stroke_g: n)
    })
    SetStrokeB(text) -> set_stroke_channel(model, text, fn(n) {
      Model(..model, stroke_b: n)
    })
    SetStrokeThicknessStep(text) ->
      case int.parse(text) {
        Error(_) -> #(model, effect.none())
        Ok(n) ->
          show_source(
            Model(..model, stroke_thickness_step: int.max(0, n)),
            model.source,
            False,
            False,
          )
      }
  }
}

// RGB channels are clamped to [0, 255], then the open drawing is redrawn so the
// new base colour shows on every stroke without restarting the clock.
fn set_stroke_channel(
  model: Model,
  text: String,
  update: fn(Int) -> Model,
) -> #(Model, Effect(Msg)) {
  case int.parse(text) {
    Error(_) -> #(model, effect.none())
    Ok(n) ->
      show_source(update(int.clamp(n, min: 0, max: 255)), model.source, False, False)
  }
}

// Replace the CodeMirror document and run the new source. Mounting alone does
// not change the animation, so OpenedDrawing evaluates it. Later keystrokes
// still arrive as SetCode.
fn open_editor(source: String) -> Effect(Msg) {
  effect.batch([
    editor.mount(source, SetCode),
    effect.from(fn(dispatch) { dispatch(OpenedDrawing(source)) }),
  ])
}

fn open_drawing(
  model: Model,
  name: String,
  source: String,
) -> #(Model, Effect(Msg)) {
  #(Model(..model, current: name), open_editor(source))
}

// A range input reports "1" or "-1" at whole steps, and "1.5" in between.
// float.parse only accepts a decimal point, so whole numbers go through int.parse.
fn parse_rate(text: String) -> Result(Float, Nil) {
  case float.parse(text) {
    Ok(rate) -> Ok(rate)
    Error(_) ->
      case int.parse(text) {
        Ok(n) -> Ok(int.to_float(n))
        Error(_) -> Error(Nil)
      }
  }
}

// Evaluate source at the model's shape slider. restart plays the result from
// the beginning; otherwise the canvas clock is left where it is. blank_on_error
// clears the canvas when this source is a drawing just opened from the library.
fn show_source(
  model: Model,
  source: String,
  restart: Bool,
  blank_on_error: Bool,
) -> #(Model, Effect(Msg)) {
  let model = save_source(model, source)
  case run_source(model.shape_slider, source) {
    Ok(paths) -> #(
      Model(..model, output: ""),
      effect.from(fn(_) { show_drawing(model, paths, restart) }),
    )
    Error(msg) -> #(
      Model(..model, output: msg),
      case blank_on_error {
        True -> effect.from(fn(_) { render.set_drawing([]) })
        False -> effect.none()
      },
    )
  }
}

// Keep the library copy of the drawing that is open in the editor.
fn save_source(model: Model, source: String) -> Model {
  let drawings =
    list.map(model.drawings, fn(drawing) {
      let #(name, saved) = drawing
      case name == model.current {
        True -> #(name, source)
        False -> #(name, saved)
      }
    })
  let model = Model(..model, drawings: drawings, source: source)
  data.save_library(model.current, model.drawings)
  model
}

// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}

fn view_anim(model: Model) -> Element(Msg) {
  html.div([attr.class("canvas-area")], [
    view_reveal_code(model),
    html.canvas([attr.id("animation-canvas"), attr.class("canvas")]),
    view_output(model),
    view_controls(model),
  ])
}

fn view_controls(model: Model) -> Element(Msg) {
  html.div([attr.class("controls")], [
    view_drawing_select(model),
    view_playback(model),
    view_slider(
      "shape",
      int.to_string(model.shape_slider),
      int.to_string(shape_min),
      int.to_string(shape_max),
      "1",
      "shape-slider",
      SetShapeSlider,
    ),
    view_slider(
      "speed",
      float.to_string(model.speed),
      float.to_string(speed_min),
      float.to_string(speed_max),
      float.to_string(speed_step),
      "speed-slider",
      SetSpeed,
    ),
    view_stroke_panel(model),
  ])
}

// Bottom panel: base RGB for the first stroke, plus how much thicker each later
// stroke becomes. Colour shifts per stroke are applied when the paths are sent
// to the canvas, so Point, Line, and Path stay unchanged.
fn view_stroke_panel(model: Model) -> Element(Msg) {
  html.div([attr.class("stroke-panel")], [
    html.span([attr.class("control-label")], [html.text("stroke")]),
    view_stroke_number("R", model.stroke_r, "0", "255", SetStrokeR),
    view_stroke_number("G", model.stroke_g, "0", "255", SetStrokeG),
    view_stroke_number("B", model.stroke_b, "0", "255", SetStrokeB),
    view_stroke_number(
      "+th",
      model.stroke_thickness_step,
      "0",
      "40",
      SetStrokeThicknessStep,
    ),
  ])
}

fn view_stroke_number(
  label: String,
  value: Int,
  min: String,
  max: String,
  on_input: fn(String) -> Msg,
) -> Element(Msg) {
  html.label([attr.class("stroke-field")], [
    html.span([attr.class("stroke-field-label")], [html.text(label)]),
    html.input([
      attr.class("stroke-number"),
      attr.type_("number"),
      attr.min(min),
      attr.max(max),
      attr.step("1"),
      attr.value(int.to_string(value)),
      event.on_input(on_input),
    ]),
  ])
}

fn view_drawing_select(model: Model) -> Element(Msg) {
  let options =
    list.map(model.drawings, fn(drawing) {
      let #(name, _) = drawing
      // selected lives on the option. Setting only the select's value runs
      // before a newly added option exists, so the control would show blank.
      html.option([attr.value(name), attr.selected(name == model.current)], name)
    })
  html.select(
    [
      attr.class("drawing-select"),
      attr.attribute("data-test-id", "drawing-select"),
      attr.value(model.current),
      event.on_change(SelectDrawing),
    ],
    list.append(options, [
      html.option([attr.value(new_drawing)], "New drawing…"),
    ]),
  )
}

fn view_playback(model: Model) -> Element(Msg) {
  let play_button = case model.playing {
    True -> view_icon_button("❚❚", "Pause", Pause)
    False -> view_icon_button("▶", "Play", Play)
  }
  html.div([attr.class("playback")], [
    play_button,
    view_icon_button("↺", "Back to start", Reset),
  ])
}

fn view_icon_button(label: String, title: String, msg: Msg) -> Element(Msg) {
  html.button(
    [
      attr.class("icon-btn"),
      attr.attribute("title", title),
      event.on_click(msg),
    ],
    [html.text(label)],
  )
}

fn view_slider(
  label: String,
  value: String,
  min: String,
  max: String,
  step: String,
  test_id: String,
  on_input: fn(String) -> Msg,
) -> Element(Msg) {
  html.label([attr.class("control")], [
    html.span([attr.class("control-label")], [html.text(label)]),
    html.input([
      attr.class("control-slider"),
      attr.type_("range"),
      attr.min(min),
      attr.max(max),
      attr.step(step),
      attr.value(value),
      attr.attribute("data-test-id", test_id),
      event.on_input(on_input),
    ]),
    html.span([attr.class("control-value")], [html.text(value)]),
  ])
}

// Push a drawing to the canvas. restart plays it from an empty canvas; a shape
// slider change leaves the clock where it is so a finished drawing stays complete.
// Each path is a stroke: colour shifts from the panel RGB, and thickness grows
// by stroke_thickness_step for every later stroke.
fn show_drawing(model: Model, paths: List(Path), restart: Bool) -> Nil {
  paths
  |> list.index_map(fn(path, i) {
    let color =
      stroke_color(model.stroke_r, model.stroke_g, model.stroke_b, i)
    let thickness =
      path.thickness +. int.to_float(i * model.stroke_thickness_step)
    render.render_path(Path(..path, thickness: thickness), color)
  })
  |> render.set_drawing
  case restart {
    True -> render.reset_clock()
    False -> Nil
  }
}

fn stroke_color(r: Int, g: Int, b: Int, stroke: Int) -> String {
  "#"
  <> channel_hex(r + stroke * stroke_red_step)
  <> channel_hex(g + stroke * stroke_green_step)
  <> channel_hex(b + stroke * stroke_blue_step)
}

fn channel_hex(n: Int) -> String {
  // Channels stay in 0..255 by wrapping; % matches that for non-negative n.
  let wrapped = case n % 256 {
    m if m < 0 -> m + 256
    m -> m
  }
  string.pad_start(int.to_base16(wrapped), to: 2, with: "0")
}

fn view_output(model: Model) -> Element(Msg) {
  case model.output {
    "" -> element.none()
    msg -> html.pre([attr.class("output")], [html.text(msg)])
  }
}

// The button that brings the code column back, overlaid on the top-left of the
// right pane. Nothing is rendered while the column is already showing (its own
// header holds the button that hides it).
fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
