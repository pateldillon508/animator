//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import { sin, cos } from "./geometry_ffi.mjs";
import {
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $palette from "./palette.mjs";
import * as $shape from "./shape.mjs";
import { Arc, Colored, Curve, Line, Point } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

const pi = 3.141592653589793;

function sample_from(loop$i, loop$steps, loop$point_at, loop$acc) {
  while (true) {
    let i = loop$i;
    let steps = loop$steps;
    let point_at = loop$point_at;
    let acc = loop$acc;
    let $ = i < 0;
    if ($) {
      return acc;
    } else {
      loop$i = i - 1;
      loop$steps = steps;
      loop$point_at = point_at;
      loop$acc = listPrepend(
        point_at(divideFloat($int.to_float(i), $int.to_float(steps))),
        acc,
      );
    }
  }
}

function sample(steps, point_at) {
  return sample_from(steps, steps, point_at, $List$Empty$const);
}

function curve_points(a, control, b) {
  return sample(
    16,
    (t) => {
      let u = 1.0 - t;
      return new Point(
        (((u * u) * a.x) + (((2.0 * u) * t) * control.x)) + ((t * t) * b.x),
        (((u * u) * a.y) + (((2.0 * u) * t) * control.y)) + ((t * t) * b.y),
      );
    },
  );
}

function arc_points(center, radius, from, to) {
  let steps = $int.max(
    4,
    $float.truncate($float.absolute_value(to - from) / 5.0),
  );
  return sample(
    steps,
    (t) => {
      let angle = (((from + ((to - from) * t)) * pi)) / 180.0;
      return new Point(
        center.x + (radius * cos(angle)),
        center.y - (radius * sin(angle)),
      );
    },
  );
}

function flatten(loop$shape, loop$color) {
  while (true) {
    let shape = loop$shape;
    let color = loop$color;
    if (shape instanceof Line) {
      let a = shape.start;
      let b = shape.end;
      return [listPrepend(a, listPrepend(b, $List$Empty$const)), color];
    } else if (shape instanceof Arc) {
      let center = shape.center;
      let radius = shape.radius;
      let from = shape.from;
      let to = shape.to;
      return [arc_points(center, radius, from, to), color];
    } else if (shape instanceof Curve) {
      let a = shape.start;
      let control = shape.control;
      let b = shape.end;
      return [curve_points(a, control, b), color];
    } else {
      let inner = shape.shape;
      let index = shape.color;
      loop$shape = inner;
      loop$color = $palette.hex(index);
    }
  }
}

export function render_path(path, color) {
  let $ = flatten(path.shape, color);
  let points = $[0];
  let color$1 = $[1];
  return new RenderPath(points, path.thickness, color$1, path.start, path.end);
}
