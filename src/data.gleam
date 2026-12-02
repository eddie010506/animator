//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.
////
//// The whole library is one localStorage value. Each source is stored as the
//// raw editor text, so newlines and every other character the user typed
//// round-trip.

import gleam/bit_array
import gleam/int
import gleam/list
import gleam/result
import gleam/string

// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// Key for the single saved library (the active name plus every drawing).
pub const library_key = "animator.drawings"

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

// ── Library ───────────────────────────────────────────────────────────────────

/// Read the library saved under `library_key`. Error means there is no saved
/// library, or the saved text is not a library this app wrote.
pub fn load_library() -> Result(#(String, List(#(String, String))), Nil) {
  use stored <- result.try(storage_get(library_key))
  decode_library(stored)
}

/// Replace the saved library. `current` is the drawing that should open next
/// time, and each source is written unchanged.
pub fn save_library(
  current: String,
  drawings: List(#(String, String)),
) -> Nil {
  storage_set(library_key, encode_library(current, drawings))
}

// current, then the number of drawings, then each name and source. Every
// field is its UTF-8 byte length, a newline, and then those exact bytes, so a
// source can contain newlines and length lines without being escaped.
fn encode_library(
  current: String,
  drawings: List(#(String, String)),
) -> String {
  list.fold(drawings, chunk(current) <> chunk(int.to_string(list.length(drawings))), fn(
    acc,
    drawing,
  ) {
    let #(name, source) = drawing
    acc <> chunk(name) <> chunk(source)
  })
}

fn chunk(text: String) -> String {
  int.to_string(string.byte_size(text)) <> "\n" <> text
}

fn decode_library(
  stored: String,
) -> Result(#(String, List(#(String, String))), Nil) {
  use #(current, rest) <- result.try(read_chunk(stored))
  use #(count_text, rest) <- result.try(read_chunk(rest))
  use count <- result.try(int.parse(count_text))
  use drawings <- result.try(case count < 0 {
    True -> Error(Nil)
    False -> read_drawings(rest, count, [])
  })
  case drawings {
    [] -> Error(Nil)
    _ -> Ok(#(current, drawings))
  }
}

fn read_drawings(
  rest: String,
  count: Int,
  acc: List(#(String, String)),
) -> Result(List(#(String, String)), Nil) {
  case count {
    0 ->
      case rest {
        "" -> Ok(list.reverse(acc))
        _ -> Error(Nil)
      }
    _ -> {
      use #(name, rest) <- result.try(read_chunk(rest))
      use #(source, rest) <- result.try(read_chunk(rest))
      read_drawings(rest, count - 1, [#(name, source), ..acc])
    }
  }
}

fn read_chunk(rest: String) -> Result(#(String, String), Nil) {
  use #(len_text, after) <- result.try(string.split_once(rest, "\n"))
  use n <- result.try(int.parse(len_text))
  case n < 0 {
    True -> Error(Nil)
    False -> {
      let bits = bit_array.from_string(after)
      use taken <- result.try(bit_array.slice(bits, 0, n))
      use text <- result.try(bit_array.to_string(taken))
      let leftover = bit_array.byte_size(bits) - n
      use remaining <- result.try(bit_array.slice(bits, n, leftover))
      use remaining <- result.try(bit_array.to_string(remaining))
      Ok(#(text, remaining))
    }
  }
}
