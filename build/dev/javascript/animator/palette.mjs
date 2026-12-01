//# sourceMappingURL=palette.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import { toList, Empty as $Empty, remainderInt } from "./gleam.mjs";

export const colors = /* @__PURE__ */ toList([
  ["marble", "#f4efe6"],
  ["gold", "#e8b84a"],
  ["sandstone", "#d9805a"],
  ["sky", "#6fb7ff"],
  ["water", "#3d7fb8"],
  ["dusk", "#c76f8a"],
  ["sunrise", "#ffb27a"],
  ["moon", "#dfe8ff"],
  ["leaf", "#6cbf84"],
  ["shadow", "#8a8497"],
  ["night", "#4a5a9a"],
  ["ruby", "#e0475b"],
  ["sun", "#ffd166"],
]);

/**
 * The CSS color for a palette index; indexes past the end wrap around.
 */
export function hex(index) {
  let n = $list.length(colors);
  let $ = $list.drop(colors, remainderInt($int.absolute_value(index), n));
  if ($ instanceof $Empty) {
    return "#f4efe6";
  } else {
    let value = $.head[1];
    return value;
  }
}
