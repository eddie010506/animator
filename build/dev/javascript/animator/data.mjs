//# sourceMappingURL=data.mjs.map
import * as $bit_array from "../gleam_stdlib/gleam/bit_array.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

/**
 * Key for the single saved library (the active name plus every drawing).
 */
export const library_key = "animator.drawings";

function read_chunk(rest) {
  return $result.try$(
    $string.split_once(rest, "\n"),
    (_use0) => {
      let len_text = _use0[0];
      let after = _use0[1];
      return $result.try$(
        $int.parse(len_text),
        (n) => {
          let $ = n < 0;
          if ($) {
            return new Error(undefined);
          } else {
            let bits = $bit_array.from_string(after);
            return $result.try$(
              $bit_array.slice(bits, 0, n),
              (taken) => {
                return $result.try$(
                  $bit_array.to_string(taken),
                  (text) => {
                    let leftover = $bit_array.byte_size(bits) - n;
                    return $result.try$(
                      $bit_array.slice(bits, n, leftover),
                      (remaining) => {
                        return $result.try$(
                          $bit_array.to_string(remaining),
                          (remaining) => { return new Ok([text, remaining]); },
                        );
                      },
                    );
                  },
                );
              },
            );
          }
        },
      );
    },
  );
}

function read_drawings(rest, count, acc) {
  if (count === 0) {
    if (rest === "") {
      return new Ok($list.reverse(acc));
    } else {
      return new Error(undefined);
    }
  } else {
    return $result.try$(
      read_chunk(rest),
      (_use0) => {
        let name = _use0[0];
        let rest$1 = _use0[1];
        return $result.try$(
          read_chunk(rest$1),
          (_use0) => {
            let source = _use0[0];
            let rest$2 = _use0[1];
            return read_drawings(
              rest$2,
              count - 1,
              listPrepend([name, source], acc),
            );
          },
        );
      },
    );
  }
}

function decode_library(stored) {
  return $result.try$(
    read_chunk(stored),
    (_use0) => {
      let current = _use0[0];
      let rest = _use0[1];
      return $result.try$(
        read_chunk(rest),
        (_use0) => {
          let count_text = _use0[0];
          let rest$1 = _use0[1];
          return $result.try$(
            $int.parse(count_text),
            (count) => {
              return $result.try$(
                (() => {
                  let $ = count < 0;
                  if ($) {
                    return new Error(undefined);
                  } else {
                    return read_drawings(rest$1, count, $List$Empty$const);
                  }
                })(),
                (drawings) => {
                  if (drawings instanceof $Empty) {
                    return new Error(undefined);
                  } else {
                    return new Ok([current, drawings]);
                  }
                },
              );
            },
          );
        },
      );
    },
  );
}

/**
 * Read the library saved under `library_key`. Error means there is no saved
 * library, or the saved text is not a library this app wrote.
 */
export function load_library() {
  return $result.try$(
    storage_get(library_key),
    (stored) => { return decode_library(stored); },
  );
}

function chunk(text) {
  return ($int.to_string($string.byte_size(text)) + "\n") + text;
}

function encode_library(current, drawings) {
  return $list.fold(
    drawings,
    chunk(current) + chunk($int.to_string($list.length(drawings))),
    (acc, drawing) => {
      let name = drawing[0];
      let source = drawing[1];
      return (acc + chunk(name)) + chunk(source);
    },
  );
}

/**
 * Replace the saved library. `current` is the drawing that should open next
 * time, and each source is written unchanged.
 */
export function save_library(current, drawings) {
  return storage_set(library_key, encode_library(current, drawings));
}
