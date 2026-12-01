//# sourceMappingURL=app.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  remainderInt,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, error, shape_slider, speed_slider, library, current, picker_version) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed_slider = speed_slider;
    this.library = library;
    this.current = current;
    this.picker_version = picker_version;
  }
}
export const Model$Model = (source, code_open, error, shape_slider, speed_slider, library, current, picker_version) =>
  new Model(source,
  code_open,
  error,
  shape_slider,
  speed_slider,
  library,
  current,
  picker_version);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed_slider = (value) => value.speed_slider;
export const Model$Model$4 = (value) => value.speed_slider;
export const Model$Model$library = (value) => value.library;
export const Model$Model$5 = (value) => value.library;
export const Model$Model$current = (value) => value.current;
export const Model$Model$6 = (value) => value.current;
export const Model$Model$picker_version = (value) => value.picker_version;
export const Model$Model$7 = (value) => value.picker_version;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NewDrawing = ($0) => new NewDrawing($0);
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;
export const Msg$NewDrawing$0 = (value) => value[0];

export class Restart extends $CustomType {}
export const Msg$Restart$const = new Restart();
export const Msg$Restart = () => Msg$Restart$const;
export const Msg$isRestart = (value) => value instanceof Restart;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

const colors = /* @__PURE__ */ listPrepend(
  "#e8d8b0",
  listPrepend(
    "#89ddff",
    listPrepend(
      "#c792ea",
      listPrepend("#c3e88d", listPrepend("#f78c6c", $List$Empty$const)),
    ),
  ),
);

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://pateldillon508.github.io/animator/";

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

function color_for(i) {
  let $ = $list.drop(colors, remainderInt(i, $list.length(colors)));
  if ($ instanceof $Empty) {
    return "#e8d8b0";
  } else {
    let c = $.head;
    return c;
  }
}

function draw_effect(paths, restart) {
  return $effect.from(
    (_) => {
      if (restart) {
        $render.reset_clock();
      } else {
        undefined;
      }
      return $render.set_drawing(
        $list.index_map(
          paths,
          (path, i) => { return $render.render_path(path, color_for(i)); },
        ),
      );
    },
  );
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

function run(model, restart) {
  let $ = run_source(model.shape_slider, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        "",
        model.shape_slider,
        model.speed_slider,
        model.library,
        model.current,
        model.picker_version,
      ),
      draw_effect(paths, restart),
    ];
  } else {
    let msg = $[0];
    return [
      new Model(
        model.source,
        model.code_open,
        msg,
        model.shape_slider,
        model.speed_slider,
        model.library,
        model.current,
        model.picker_version,
      ),
      draw_effect($List$Empty$const, restart),
    ];
  }
}

function source_of(library, name) {
  let $ = $list.find(library, (d) => { return d[0] === name; });
  if ($ instanceof Ok) {
    let source = $[0][1];
    return source;
  } else {
    return "";
  }
}

function first_name(library) {
  if (library instanceof $Empty) {
    return "";
  } else {
    let name = library.head[0];
    return name;
  }
}

function has_drawing(library, name) {
  return $list.any(library, (d) => { return d[0] === name; });
}

function with_new_examples(saved) {
  return $list.append(
    saved,
    $list.filter(
      $examples.all,
      (example) => { return !has_drawing(saved, example[0]); },
    ),
  );
}

export function init(_) {
  let _block;
  let $1 = $data.load_library();
  if ($1 instanceof Ok) {
    let saved = $1[0][0];
    let open = $1[0][1];
    _block = [with_new_examples(saved), open];
  } else {
    _block = [$examples.all, first_name($examples.all)];
  }
  let $ = _block;
  let library = $[0];
  let current = $[1];
  let source = source_of(library, current);
  let model = new Model(source, true, "", 50, 10, library, current, 0);
  let $2 = run(model, false);
  let model$1 = $2[0];
  let draw = $2[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(draw, $List$Empty$const),
      ),
    ),
  ];
}

function put_drawing(library, name, source) {
  return $list.map(
    library,
    (d) => {
      let $ = d[0] === name;
      if ($) {
        return [name, source];
      } else {
        return d;
      }
    },
  );
}

function save_effect(model) {
  return $effect.from(
    (_) => { return $data.save_library(model.library, model.current); },
  );
}

function switch_to(model, name) {
  let source = source_of(model.library, name);
  let $ = run(
    new Model(
      source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed_slider,
      model.library,
      name,
      model.picker_version,
    ),
    true,
  );
  let model$1 = $[0];
  let draw = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(draw, listPrepend(save_effect(model$1), $List$Empty$const)),
      ),
    ),
  ];
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = put_drawing(model.library, model.current, text);
    let $ = run(
      new Model(
        text,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed_slider,
        library,
        model.current,
        model.picker_version,
      ),
      true,
    );
    let model$1 = $[0];
    let draw = $[1];
    return [
      model$1,
      $effect.batch(
        listPrepend(draw, listPrepend(save_effect(model$1), $List$Empty$const)),
      ),
    ];
  } else if (msg instanceof SetShape) {
    let text = msg[0];
    let _block;
    let _pipe = $int.parse(text);
    _block = $result.unwrap(_pipe, model.shape_slider);
    let n = _block;
    return run(
      new Model(
        model.source,
        model.code_open,
        model.error,
        n,
        model.speed_slider,
        model.library,
        model.current,
        model.picker_version,
      ),
      false,
    );
  } else if (msg instanceof SetSpeed) {
    let text = msg[0];
    let _block;
    let _pipe = $int.parse(text);
    _block = $result.unwrap(_pipe, model.speed_slider);
    let n = _block;
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        n,
        model.library,
        model.current,
        model.picker_version,
      ),
      $effect.from(
        (_) => { return $render.set_speed($int.to_float(n) / 10.0); },
      ),
    ];
  } else if (msg instanceof SelectDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        model,
        $effect.from(
          (dispatch) => {
            return dispatch(new NewDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      let name = $;
      return switch_to(model, name);
    }
  } else if (msg instanceof NewDrawing) {
    let $ = msg[0];
    if ($ === "") {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed_slider,
          model.library,
          model.current,
          model.picker_version + 1,
        ),
        $effect.none(),
      ];
    } else {
      let name = $;
      let _block;
      let $1 = has_drawing(model.library, name);
      if ($1) {
        _block = model.library;
      } else {
        _block = $list.append(
          model.library,
          listPrepend([name, default_code], $List$Empty$const),
        );
      }
      let library = _block;
      return switch_to(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed_slider,
          library,
          model.current,
          model.picker_version + 1,
        ),
        name,
      );
    }
  } else if (msg instanceof Restart) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed_slider,
        model.library,
        model.current,
        model.picker_version,
      ),
      $effect.none(),
    ];
  }
}

function view_picker(model) {
  let options = $list.append(
    $list.map(
      model.library,
      (d) => {
        return $html.option(
          listPrepend(
            $attr.value(d[0]),
            listPrepend(
              $attr.selected(d[0] === model.current),
              $List$Empty$const,
            ),
          ),
          d[0],
        );
      },
    ),
    listPrepend(
      $html.option(
        listPrepend($attr.value(""), $List$Empty$const),
        "+ New drawing…",
      ),
      $List$Empty$const,
    ),
  );
  return $keyed.div(
    listPrepend($attr.class$("picker"), $List$Empty$const),
    listPrepend(
      [
        $int.to_string(model.picker_version),
        $html.select(
          listPrepend(
            $attr.attribute("data-test-id", "drawing-select"),
            listPrepend(
              $event.on_change((var0) => { return new SelectDrawing(var0); }),
              $List$Empty$const,
            ),
          ),
          options,
        ),
      ],
      $List$Empty$const,
    ),
  );
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      view_picker(model),
      listPrepend(
        $html.label(
          listPrepend($attr.class$("control"), $List$Empty$const),
          listPrepend(
            $html.text("shape"),
            listPrepend(
              $html.input(
                listPrepend(
                  $attr.type_("range"),
                  listPrepend(
                    $attr.min("0"),
                    listPrepend(
                      $attr.max("100"),
                      listPrepend(
                        $attr.step("1"),
                        listPrepend(
                          $attr.value($int.to_string(model.shape_slider)),
                          listPrepend(
                            $attr.attribute("data-test-id", "shape-slider"),
                            listPrepend(
                              $event.on_input(
                                (var0) => { return new SetShape(var0); },
                              ),
                              $List$Empty$const,
                            ),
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
        ),
        listPrepend(
          $html.label(
            listPrepend($attr.class$("control"), $List$Empty$const),
            listPrepend(
              $html.text("speed"),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.min("-30"),
                      listPrepend(
                        $attr.max("30"),
                        listPrepend(
                          $attr.step("1"),
                          listPrepend(
                            $attr.value($int.to_string(model.speed_slider)),
                            listPrepend(
                              $attr.attribute("data-test-id", "speed-slider"),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetSpeed(var0); },
                                ),
                                $List$Empty$const,
                              ),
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
          ),
          listPrepend(
            $html.button(
              listPrepend(
                $attr.class$("icon-btn"),
                listPrepend(
                  $attr.attribute("title", "Restart"),
                  listPrepend(
                    $event.on_click(Msg$Restart$const),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend($html.text("↺"), $List$Empty$const),
            ),
            $List$Empty$const,
          ),
        ),
      ),
    ),
  );
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let message = $;
    return $html.pre(
      listPrepend($attr.class$("error"), $List$Empty$const),
      listPrepend($html.text(message), $List$Empty$const),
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
          view_error(model),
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
      363,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 11644,
        end: 11693,
        pattern_start: 11655,
        pattern_end: 11660
      }
    )
  }
  return undefined;
}
