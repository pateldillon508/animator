//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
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

const library_key = "animator-library";

/**
 * Save every drawing and the name of the one that is open.
 */
export function save_library(library, current) {
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(current)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library,
            (d) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(d[0])],
                  listPrepend(["source", $json.string(d[1])], $List$Empty$const),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(library_key, _capture); })(_pipe$1);
}

function library_decoder() {
  return $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(
          $decode.field(
            "name",
            $decode.string,
            (name) => {
              return $decode.field(
                "source",
                $decode.string,
                (source) => { return $decode.success([name, source]); },
              );
            },
          ),
        ),
        (drawings) => { return $decode.success([current, drawings]); },
      );
    },
  );
}

/**
 * The saved library and the name of the open drawing, or Error if nothing
 * usable is stored (so the app should start with the examples).
 */
export function load_library() {
  return $result.try$(
    storage_get(library_key),
    (text) => {
      return $result.try$(
        (() => {
          let _pipe = $json.parse(text, library_decoder());
          return $result.replace_error(_pipe, undefined);
        })(),
        (_use0) => {
          let current = _use0[0];
          let drawings = _use0[1];
          let $ = $list.any(drawings, (d) => { return d[0] === current; });
          if (drawings instanceof $Empty) {
            return new Error(undefined);
          } else if ($) {
            return new Ok([drawings, current]);
          } else {
            let first = drawings.head;
            return new Ok([drawings, first[0]]);
          }
        },
      );
    },
  );
}
