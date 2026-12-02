//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import { Path } from "./shape.mjs";

const FILEPATH = "src\\app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, speed, playing, drawings, current, stroke_r, stroke_g, stroke_b, stroke_thickness_step) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.playing = playing;
    this.drawings = drawings;
    this.current = current;
    this.stroke_r = stroke_r;
    this.stroke_g = stroke_g;
    this.stroke_b = stroke_b;
    this.stroke_thickness_step = stroke_thickness_step;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, speed, playing, drawings, current, stroke_r, stroke_g, stroke_b, stroke_thickness_step) =>
  new Model(source,
  code_open,
  output,
  shape_slider,
  speed,
  playing,
  drawings,
  current,
  stroke_r,
  stroke_g,
  stroke_b,
  stroke_thickness_step);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$playing = (value) => value.playing;
export const Model$Model$5 = (value) => value.playing;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$6 = (value) => value.drawings;
export const Model$Model$current = (value) => value.current;
export const Model$Model$7 = (value) => value.current;
export const Model$Model$stroke_r = (value) => value.stroke_r;
export const Model$Model$8 = (value) => value.stroke_r;
export const Model$Model$stroke_g = (value) => value.stroke_g;
export const Model$Model$9 = (value) => value.stroke_g;
export const Model$Model$stroke_b = (value) => value.stroke_b;
export const Model$Model$10 = (value) => value.stroke_b;
export const Model$Model$stroke_thickness_step = (value) =>
  value.stroke_thickness_step;
export const Model$Model$11 = (value) => value.stroke_thickness_step;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class Play extends $CustomType {}
export const Msg$Play$const = new Play();
export const Msg$Play = () => Msg$Play$const;
export const Msg$isPlay = (value) => value instanceof Play;

export class Pause extends $CustomType {}
export const Msg$Pause$const = new Pause();
export const Msg$Pause = () => Msg$Pause$const;
export const Msg$isPause = (value) => value instanceof Pause;

export class Reset extends $CustomType {}
export const Msg$Reset$const = new Reset();
export const Msg$Reset = () => Msg$Reset$const;
export const Msg$isReset = (value) => value instanceof Reset;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

export class OpenedDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$OpenedDrawing = ($0) => new OpenedDrawing($0);
export const Msg$isOpenedDrawing = (value) => value instanceof OpenedDrawing;
export const Msg$OpenedDrawing$0 = (value) => value[0];

export class SetStrokeR extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetStrokeR = ($0) => new SetStrokeR($0);
export const Msg$isSetStrokeR = (value) => value instanceof SetStrokeR;
export const Msg$SetStrokeR$0 = (value) => value[0];

export class SetStrokeG extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetStrokeG = ($0) => new SetStrokeG($0);
export const Msg$isSetStrokeG = (value) => value instanceof SetStrokeG;
export const Msg$SetStrokeG$0 = (value) => value[0];

export class SetStrokeB extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetStrokeB = ($0) => new SetStrokeB($0);
export const Msg$isSetStrokeB = (value) => value instanceof SetStrokeB;
export const Msg$SetStrokeB$0 = (value) => value[0];

export class SetStrokeThicknessStep extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetStrokeThicknessStep = ($0) =>
  new SetStrokeThicknessStep($0);
export const Msg$isSetStrokeThicknessStep = (value) =>
  value instanceof SetStrokeThicknessStep;
export const Msg$SetStrokeThicknessStep$0 = (value) => value[0];

const shape_min = 0;

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const stroke_blue_step = 72;

const stroke_green_step = 48;

const stroke_red_step = 24;

const new_drawing = "New drawing…";

const speed_step = 0.1;

const speed_max = 2.0;

const speed_min = -2.0;

const shape_max = 100;

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://github.com/eddie010506/animator";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function open_editor(source) {
  return $effect.batch(
    listPrepend(
      $editor.mount(source, (var0) => { return new SetCode(var0); }),
      listPrepend(
        $effect.from(
          (dispatch) => { return dispatch(new OpenedDrawing(source)); },
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function starting_drawing() {
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    return ["drawing", default_code];
  } else {
    let drawing = $.head;
    return drawing;
  }
}

function examples_library() {
  let $ = starting_drawing();
  let name = $[0];
  let source = $[1];
  return [name, source, $examples.all];
}

function restored_library() {
  let $ = $data.load_library();
  if ($ instanceof Ok) {
    let current = $[0][0];
    let drawings = $[0][1];
    let $1 = $list.key_find(drawings, current);
    if ($1 instanceof Ok) {
      let source = $1[0];
      return [current, source, drawings];
    } else {
      if (drawings instanceof $Empty) {
        return examples_library();
      } else {
        let name = drawings.head[0];
        let source = drawings.head[1];
        return [name, source, drawings];
      }
    }
  } else {
    return examples_library();
  }
}

export function init(_) {
  let $ = restored_library();
  let name = $[0];
  let source = $[1];
  let drawings = $[2];
  return [
    new Model(
      "",
      true,
      "",
      shape_min,
      1.0,
      true,
      drawings,
      name,
      232,
      216,
      176,
      0,
    ),
    open_editor(source),
  ];
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function channel_hex(n) {
  let _block;
  let $ = n % 256;
  {
    let m = $;
    if (m < 0) {
      _block = m + 256;
    } else {
      _block = $;
    }
  }
  let wrapped = _block;
  return $string.pad_start($int.to_base16(wrapped), 2, "0");
}

function stroke_color(r, g, b, stroke) {
  return (("#" + channel_hex(r + stroke * stroke_red_step)) + channel_hex(
    g + stroke * stroke_green_step,
  )) + channel_hex(b + stroke * stroke_blue_step);
}

function show_drawing(model, paths, restart) {
  let _pipe = paths;
  let _pipe$1 = $list.index_map(
    _pipe,
    (path, i) => {
      let color = stroke_color(
        model.stroke_r,
        model.stroke_g,
        model.stroke_b,
        i,
      );
      let thickness = path.thickness + $int.to_float(
        i * model.stroke_thickness_step,
      );
      return $render.render_path(
        new Path(path.shape, path.start, path.end, thickness),
        color,
      );
    },
  );
  $render.set_drawing(_pipe$1);
  if (restart) {
    return $render.reset_clock();
  } else {
    return undefined;
  }
}

function save_source(model, source) {
  let drawings = $list.map(
    model.drawings,
    (drawing) => {
      let name = drawing[0];
      let saved = drawing[1];
      let $ = name === model.current;
      if ($) {
        return [name, source];
      } else {
        return [name, saved];
      }
    },
  );
  let model$1 = new Model(
    source,
    model.code_open,
    model.output,
    model.shape_slider,
    model.speed,
    model.playing,
    drawings,
    model.current,
    model.stroke_r,
    model.stroke_g,
    model.stroke_b,
    model.stroke_thickness_step,
  );
  $data.save_library(model$1.current, model$1.drawings);
  return model$1;
}

function show_source(model, source, restart, blank_on_error) {
  let model$1 = save_source(model, source);
  let $ = run_source(model$1.shape_slider, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model$1.source,
        model$1.code_open,
        "",
        model$1.shape_slider,
        model$1.speed,
        model$1.playing,
        model$1.drawings,
        model$1.current,
        model$1.stroke_r,
        model$1.stroke_g,
        model$1.stroke_b,
        model$1.stroke_thickness_step,
      ),
      $effect.from((_) => { return show_drawing(model$1, paths, restart); }),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model$1.source,
        model$1.code_open,
        msg,
        model$1.shape_slider,
        model$1.speed,
        model$1.playing,
        model$1.drawings,
        model$1.current,
        model$1.stroke_r,
        model$1.stroke_g,
        model$1.stroke_b,
        model$1.stroke_thickness_step,
      ),
      (() => {
        if (blank_on_error) {
          return $effect.from(
            (_) => { return $render.set_drawing($List$Empty$const); },
          );
        } else {
          return $effect.none();
        }
      })(),
    ];
  }
}

function set_stroke_channel(model, text, update) {
  let $ = $int.parse(text);
  if ($ instanceof Ok) {
    let n = $[0];
    return show_source(
      update($int.clamp(n, 0, 255)),
      model.source,
      false,
      false,
    );
  } else {
    return [model, $effect.none()];
  }
}

function open_drawing(model, name, source) {
  return [
    new Model(
      model.source,
      model.code_open,
      model.output,
      model.shape_slider,
      model.speed,
      model.playing,
      model.drawings,
      name,
      model.stroke_r,
      model.stroke_g,
      model.stroke_b,
      model.stroke_thickness_step,
    ),
    open_editor(source),
  ];
}

function parse_rate(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    let $1 = $int.parse(text);
    if ($1 instanceof Ok) {
      let n = $1[0];
      return new Ok($int.to_float(n));
    } else {
      return new Error(undefined);
    }
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    return show_source(model, text, true, false);
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.playing,
        model.drawings,
        model.current,
        model.stroke_r,
        model.stroke_g,
        model.stroke_b,
        model.stroke_thickness_step,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetShapeSlider) {
    let text = msg[0];
    let $ = $int.parse(text);
    if ($ instanceof Ok) {
      let n = $[0];
      return show_source(
        new Model(
          model.source,
          model.code_open,
          model.output,
          n,
          model.speed,
          model.playing,
          model.drawings,
          model.current,
          model.stroke_r,
          model.stroke_g,
          model.stroke_b,
          model.stroke_thickness_step,
        ),
        model.source,
        false,
        false,
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let text = msg[0];
    let $ = parse_rate(text);
    if ($ instanceof Ok) {
      let rate = $[0];
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          rate,
          rate !== 0.0,
          model.drawings,
          model.current,
          model.stroke_r,
          model.stroke_g,
          model.stroke_b,
          model.stroke_thickness_step,
        ),
        $effect.from((_) => { return $render.set_speed(rate); }),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof Play) {
    let _block;
    let $ = model.speed === 0.0;
    if ($) {
      _block = 1.0;
    } else {
      _block = model.speed;
    }
    let rate = _block;
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        rate,
        true,
        model.drawings,
        model.current,
        model.stroke_r,
        model.stroke_g,
        model.stroke_b,
        model.stroke_thickness_step,
      ),
      $effect.from((_) => { return $render.set_speed(rate); }),
    ];
  } else if (msg instanceof Pause) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        false,
        model.drawings,
        model.current,
        model.stroke_r,
        model.stroke_g,
        model.stroke_b,
        model.stroke_thickness_step,
      ),
      $effect.from((_) => { return $render.set_speed(0.0); }),
    ];
  } else if (msg instanceof Reset) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    let $ = name === new_drawing;
    if ($) {
      return [
        model,
        $effect.from(
          (dispatch) => {
            let $1 = $string.trim($data.prompt_drawing_name());
            if ($1 === "") {
              return undefined;
            } else {
              let name$1 = $1;
              return dispatch(new CreateDrawing(name$1));
            }
          },
        ),
      ];
    } else {
      let $1 = $list.key_find(model.drawings, name);
      if ($1 instanceof Ok) {
        let source = $1[0];
        return open_drawing(model, name, source);
      } else {
        return [model, $effect.none()];
      }
    }
  } else if (msg instanceof CreateDrawing) {
    let name = msg[0];
    let $ = $list.key_find(model.drawings, name);
    if ($ instanceof Ok) {
      let source = $[0];
      return open_drawing(model, name, source);
    } else {
      let model$1 = new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.playing,
        $list.append(
          model.drawings,
          listPrepend([name, default_code], $List$Empty$const),
        ),
        model.current,
        model.stroke_r,
        model.stroke_g,
        model.stroke_b,
        model.stroke_thickness_step,
      );
      return open_drawing(model$1, name, default_code);
    }
  } else if (msg instanceof OpenedDrawing) {
    let text = msg[0];
    return show_source(model, text, true, true);
  } else if (msg instanceof SetStrokeR) {
    let text = msg[0];
    return set_stroke_channel(
      model,
      text,
      (n) => {
        return new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.playing,
          model.drawings,
          model.current,
          n,
          model.stroke_g,
          model.stroke_b,
          model.stroke_thickness_step,
        );
      },
    );
  } else if (msg instanceof SetStrokeG) {
    let text = msg[0];
    return set_stroke_channel(
      model,
      text,
      (n) => {
        return new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.playing,
          model.drawings,
          model.current,
          model.stroke_r,
          n,
          model.stroke_b,
          model.stroke_thickness_step,
        );
      },
    );
  } else if (msg instanceof SetStrokeB) {
    let text = msg[0];
    return set_stroke_channel(
      model,
      text,
      (n) => {
        return new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.playing,
          model.drawings,
          model.current,
          model.stroke_r,
          model.stroke_g,
          n,
          model.stroke_thickness_step,
        );
      },
    );
  } else {
    let text = msg[0];
    let $ = $int.parse(text);
    if ($ instanceof Ok) {
      let n = $[0];
      return show_source(
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.playing,
          model.drawings,
          model.current,
          model.stroke_r,
          model.stroke_g,
          model.stroke_b,
          $int.max(0, n),
        ),
        model.source,
        false,
        false,
      );
    } else {
      return [model, $effect.none()];
    }
  }
}

function view_stroke_number(label, value, min, max, on_input) {
  return $html.label(
    listPrepend($attr.class$("stroke-field"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("stroke-field-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.class$("stroke-number"),
            listPrepend(
              $attr.type_("number"),
              listPrepend(
                $attr.min(min),
                listPrepend(
                  $attr.max(max),
                  listPrepend(
                    $attr.step("1"),
                    listPrepend(
                      $attr.value($int.to_string(value)),
                      listPrepend($event.on_input(on_input), $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_stroke_panel(model) {
  return $html.div(
    listPrepend($attr.class$("stroke-panel"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("control-label"), $List$Empty$const),
        listPrepend($html.text("stroke"), $List$Empty$const),
      ),
      listPrepend(
        view_stroke_number(
          "R",
          model.stroke_r,
          "0",
          "255",
          (var0) => { return new SetStrokeR(var0); },
        ),
        listPrepend(
          view_stroke_number(
            "G",
            model.stroke_g,
            "0",
            "255",
            (var0) => { return new SetStrokeG(var0); },
          ),
          listPrepend(
            view_stroke_number(
              "B",
              model.stroke_b,
              "0",
              "255",
              (var0) => { return new SetStrokeB(var0); },
            ),
            listPrepend(
              view_stroke_number(
                "+th",
                model.stroke_thickness_step,
                "0",
                "40",
                (var0) => { return new SetStrokeThicknessStep(var0); },
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_slider(label, value, min, max, step, test_id, on_input) {
  return $html.label(
    listPrepend($attr.class$("control"), $List$Empty$const),
    listPrepend(
      $html.span(
        listPrepend($attr.class$("control-label"), $List$Empty$const),
        listPrepend($html.text(label), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.class$("control-slider"),
            listPrepend(
              $attr.type_("range"),
              listPrepend(
                $attr.min(min),
                listPrepend(
                  $attr.max(max),
                  listPrepend(
                    $attr.step(step),
                    listPrepend(
                      $attr.value(value),
                      listPrepend(
                        $attr.attribute("data-test-id", test_id),
                        listPrepend(
                          $event.on_input(on_input),
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend($attr.class$("control-value"), $List$Empty$const),
            listPrepend($html.text(value), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_icon_button(label, title, msg) {
  return $html.button(
    listPrepend(
      $attr.class$("icon-btn"),
      listPrepend(
        $attr.attribute("title", title),
        listPrepend($event.on_click(msg), $List$Empty$const),
      ),
    ),
    listPrepend($html.text(label), $List$Empty$const),
  );
}

function view_playback(model) {
  let _block;
  let $ = model.playing;
  if ($) {
    _block = view_icon_button("❚❚", "Pause", Msg$Pause$const);
  } else {
    _block = view_icon_button("▶", "Play", Msg$Play$const);
  }
  let play_button = _block;
  return $html.div(
    listPrepend($attr.class$("playback"), $List$Empty$const),
    listPrepend(
      play_button,
      listPrepend(
        view_icon_button("↺", "Back to start", Msg$Reset$const),
        $List$Empty$const,
      ),
    ),
  );
}

function view_drawing_select(model) {
  let options = $list.map(
    model.drawings,
    (drawing) => {
      let name = drawing[0];
      return $html.option(
        listPrepend(
          $attr.value(name),
          listPrepend($attr.selected(name === model.current), $List$Empty$const),
        ),
        name,
      );
    },
  );
  return $html.select(
    listPrepend(
      $attr.class$("drawing-select"),
      listPrepend(
        $attr.attribute("data-test-id", "drawing-select"),
        listPrepend(
          $attr.value(model.current),
          listPrepend(
            $event.on_change((var0) => { return new SelectDrawing(var0); }),
            $List$Empty$const,
          ),
        ),
      ),
    ),
    $list.append(
      options,
      listPrepend(
        $html.option(
          listPrepend($attr.value(new_drawing), $List$Empty$const),
          "New drawing…",
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_drawing_select(model),
      listPrepend(
        view_playback(model),
        listPrepend(
          view_slider(
            "shape",
            $int.to_string(model.shape_slider),
            $int.to_string(shape_min),
            $int.to_string(shape_max),
            "1",
            "shape-slider",
            (var0) => { return new SetShapeSlider(var0); },
          ),
          listPrepend(
            view_slider(
              "speed",
              $float.to_string(model.speed),
              $float.to_string(speed_min),
              $float.to_string(speed_max),
              $float.to_string(speed_step),
              "speed-slider",
              (var0) => { return new SetSpeed(var0); },
            ),
            listPrepend(view_stroke_panel(model), $List$Empty$const),
          ),
        ),
      ),
    ),
  );
}

function view_output(model) {
  let $ = model.output;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.pre(
      listPrepend($attr.class$("output"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.canvas(
          listPrepend(
            $attr.id("animation-canvas"),
            listPrepend($attr.class$("canvas"), $List$Empty$const),
          ),
        ),
        listPrepend(
          view_output(model),
          listPrepend(view_controls(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      602,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 18808,
        end: 18857,
        pattern_start: 18819,
        pattern_end: 18824
      }
    )
  }
  return undefined;
}
