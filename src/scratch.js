/* Đáp án Scratch dạng file .sb3 và máy chấm scratch-vm. */
(function () {
  const SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="2" height="2"><rect width="2" height="2" fill="#d0d0d0"/></svg>';
  const SVG_MD5 = "7b89c355967b5cd9a3df8b79ebbc7139";

  function Prog() {
    this.blocks = {};
    this.variables = {};
    this.lists = {};
    this.n = 1;
  }
  Prog.prototype.id = function () { return "b" + (this.n++); };
  Prog.prototype.var = function (name) {
    if (!this.variables[name]) this.variables[name] = "v" + Object.keys(this.variables).length;
    return this.variables[name];
  };
  Prog.prototype.list = function (name) {
    if (!this.lists[name]) this.lists[name] = "l" + Object.keys(this.lists).length;
    return this.lists[name];
  };
  Prog.prototype.raw = function (opcode, inputs, fields) {
    const id = this.id();
    this.blocks[id] = {
      opcode: opcode,
      next: null,
      parent: null,
      inputs: inputs || {},
      fields: fields || {},
      shadow: false,
      topLevel: false
    };
    return id;
  };
  Prog.prototype.isBlock = function (v) {
    return typeof v === "string" && this.blocks[v];
  };
  Prog.prototype.num = function (v) {
    if (this.isBlock(v)) return [3, v, [4, "0"]];
    return [1, [4, String(v)]];
  };
  Prog.prototype.txt = function (v) {
    if (this.isBlock(v)) return [3, v, [10, ""]];
    return [1, [10, String(v)]];
  };
  Prog.prototype.bool = function (v) { return [2, v]; };
  Prog.prototype.op2 = function (opcode, a, b, kind) {
    const slot = kind === "t" ? this.txt.bind(this) : this.num.bind(this);
    const n1 = kind === "t" ? "STRING1" : "NUM1";
    const n2 = kind === "t" ? "STRING2" : "NUM2";
    return this.raw(opcode, { [n1]: slot(a), [n2]: slot(b) });
  };
  Prog.prototype.add = function (a, b) { return this.op2("operator_add", a, b); };
  Prog.prototype.sub = function (a, b) { return this.op2("operator_subtract", a, b); };
  Prog.prototype.mul = function (a, b) { return this.op2("operator_multiply", a, b); };
  Prog.prototype.div = function (a, b) { return this.op2("operator_divide", a, b); };
  Prog.prototype.mod = function (a, b) { return this.op2("operator_mod", a, b); };
  Prog.prototype.join = function (a, b) { return this.op2("operator_join", a, b, "t"); };
  Prog.prototype.lt = function (a, b) { return this.raw("operator_lt", { OPERAND1: this.num(a), OPERAND2: this.num(b) }); };
  Prog.prototype.gt = function (a, b) { return this.raw("operator_gt", { OPERAND1: this.num(a), OPERAND2: this.num(b) }); };
  Prog.prototype.eq = function (a, b) { return this.raw("operator_equals", { OPERAND1: this.txt(a), OPERAND2: this.txt(b) }); };
  Prog.prototype.and = function (a, b) { return this.raw("operator_and", { OPERAND1: this.bool(a), OPERAND2: this.bool(b) }); };
  Prog.prototype.or = function (a, b) { return this.raw("operator_or", { OPERAND1: this.bool(a), OPERAND2: this.bool(b) }); };
  Prog.prototype.not = function (a) { return this.raw("operator_not", { OPERAND: this.bool(a) }); };
  Prog.prototype.cloneSlot = function (slot) {
    if (!Array.isArray(slot)) return slot;
    if (slot[0] === 1) return [1, Array.isArray(slot[1]) ? slot[1].slice() : slot[1]];
    if (slot[0] === 2) return [2, this.cloneTree(slot[1])];
    if (slot[0] === 3) return [3, this.cloneTree(slot[1]), Array.isArray(slot[2]) ? slot[2].slice() : slot[2]];
    return JSON.parse(JSON.stringify(slot));
  };
  Prog.prototype.cloneTree = function (id) {
    if (!this.isBlock(id)) return id;
    const src = this.blocks[id];
    const inputs = {};
    Object.keys(src.inputs || {}).forEach((key) => { inputs[key] = this.cloneSlot(src.inputs[key]); });
    const nid = this.id();
    this.blocks[nid] = {
      opcode: src.opcode,
      next: null,
      parent: null,
      inputs: inputs,
      fields: JSON.parse(JSON.stringify(src.fields || {})),
      shadow: false,
      topLevel: false
    };
    return nid;
  };
  Prog.prototype.le = function (a, b) { return this.or(this.lt(a, b), this.eq(this.cloneTree(a), this.cloneTree(b))); };
  Prog.prototype.ge = function (a, b) { return this.or(this.gt(a, b), this.eq(this.cloneTree(a), this.cloneTree(b))); };
  Prog.prototype.math = function (op, a) {
    return this.raw("operator_mathop", { NUM: this.num(a) }, { OPERATOR: [op, null] });
  };
  Prog.prototype.floor = function (a) { return this.math("floor", a); };
  Prog.prototype.abs = function (a) { return this.math("abs", a); };
  Prog.prototype.fdiv = function (a, b) { return this.floor(this.div(a, b)); };
  Prog.prototype.len = function (a) { return this.raw("operator_length", { STRING: this.txt(a) }); };
  Prog.prototype.letter = function (i, s) { return this.raw("operator_letter_of", { LETTER: this.num(i), STRING: this.txt(s) }); };
  Prog.prototype.contains = function (s, ch) { return this.raw("operator_contains", { STRING1: this.txt(s), STRING2: this.txt(ch) }); };
  Prog.prototype.answer = function () { return this.raw("sensing_answer"); };
  Prog.prototype.get = function (name) {
    const id = this.var(name);
    return this.raw("data_variable", {}, { VARIABLE: [name, id] });
  };
  Prog.prototype.ask = function (q) {
    return this.raw("sensing_askandwait", { QUESTION: [1, [10, q]] });
  };
  Prog.prototype.set = function (name, value) {
    const id = this.var(name);
    const slot = typeof value === "number" ? this.num(value) : this.txt(value);
    return this.raw("data_setvariableto", { VALUE: slot }, { VARIABLE: [name, id] });
  };
  Prog.prototype.change = function (name, value) {
    const id = this.var(name);
    return this.raw("data_changevariableby", { VALUE: this.num(value) }, { VARIABLE: [name, id] });
  };
  Prog.prototype.say = function (value) {
    const slot = typeof value === "number" ? this.num(value) : this.txt(value);
    return this.raw("looks_say", { MESSAGE: slot });
  };
  Prog.prototype.item = function (index, list) {
    const id = this.list(list);
    return this.raw("data_itemoflist", { INDEX: this.num(index) }, { LIST: [list, id] });
  };
  Prog.prototype.listLen = function (list) {
    const id = this.list(list);
    return this.raw("data_lengthoflist", {}, { LIST: [list, id] });
  };
  Prog.prototype.addList = function (list, item) {
    const id = this.list(list);
    return this.raw("data_addtolist", { ITEM: this.txt(item) }, { LIST: [list, id] });
  };
  Prog.prototype.clearList = function (list) {
    const id = this.list(list);
    return this.raw("data_deletealloflist", {}, { LIST: [list, id] });
  };
  Prog.prototype.replace = function (list, index, item) {
    const id = this.list(list);
    return this.raw("data_replaceitemoflist", { INDEX: this.num(index), ITEM: this.txt(item) }, { LIST: [list, id] });
  };
  function link(prog, ids) {
    const list = [];
    const walk = (v) => {
      if (v == null) return;
      if (Array.isArray(v)) v.forEach(walk);
      else list.push(v);
    };
    walk(ids);
    for (let i = 0; i < list.length - 1; i++) {
      prog.blocks[list[i]].next = list[i + 1];
      prog.blocks[list[i + 1]].parent = list[i];
    }
    if (list.length) prog.blocks[list[list.length - 1]].next = null;
    return list;
  }
  Prog.prototype.nest = function (opcode, inputs, body, body2) {
    const id = this.raw(opcode, inputs);
    const attach = (stmts, key) => {
      const list = link(this, stmts);
      if (!list.length) return;
      this.blocks[id].inputs[key] = [2, list[0]];
      this.blocks[list[0]].parent = id;
    };
    attach(body, "SUBSTACK");
    if (body2) attach(body2, "SUBSTACK2");
    return id;
  };
  Prog.prototype.repeat = function (times, body) {
    return this.nest("control_repeat", { TIMES: this.num(times) }, body);
  };
  Prog.prototype.until = function (cond, body) {
    return this.nest("control_repeat_until", { CONDITION: this.bool(cond) }, body);
  };
  Prog.prototype.if = function (cond, body) {
    return this.nest("control_if", { CONDITION: this.bool(cond) }, body);
  };
  Prog.prototype.ifElse = function (cond, a, b) {
    return this.nest("control_if_else", { CONDITION: this.bool(cond) }, a, b);
  };
  function read(p, name, prompt) {
    return [p.ask(prompt), p.set(name, p.answer())];
  }
  function script(p, statements) {
    const hat = p.raw("event_whenflagclicked");
    p.blocks[hat].topLevel = true;
    p.blocks[hat].x = 48;
    p.blocks[hat].y = 48;
    link(p, [hat, statements]);
    return p;
  }
  function projectOf(p) {
    const costume = {
      assetId: SVG_MD5,
      name: "nen",
      bitmapResolution: 1,
      md5ext: SVG_MD5 + ".svg",
      dataFormat: "svg",
      rotationCenterX: 1,
      rotationCenterY: 1
    };
    const variables = {};
    Object.keys(p.variables).forEach((name) => { variables[p.variables[name]] = [name, 0]; });
    const lists = {};
    Object.keys(p.lists).forEach((name) => { lists[p.lists[name]] = [name, []]; });
    const json = {
      targets: [
        {
          isStage: true, name: "Stage", variables: {}, lists: {}, broadcasts: {}, blocks: {}, comments: {},
          currentCostume: 0, costumes: [costume], sounds: [], volume: 100, layerOrder: 0,
          tempo: 60, videoTransparency: 50, videoState: "on", textToSpeechLanguage: null
        },
        {
          isStage: false, name: "Loi giai", variables: variables, lists: lists, broadcasts: {},
          blocks: p.blocks, comments: {}, currentCostume: 0, costumes: [Object.assign({}, costume, { name: "ao" })],
          sounds: [], volume: 100, layerOrder: 1, visible: false, x: 0, y: 0, size: 100,
          direction: 90, draggable: false, rotationStyle: "all around"
        }
      ],
      monitors: [],
      extensions: [],
      meta: { semver: "3.0.0", vm: "2.3.4", agent: "soan-de-a1" }
    };
    const bytes = new TextEncoder().encode(JSON.stringify(json));
    return SoanZip.zip([
      { name: "project.json", data: bytes },
      { name: SVG_MD5 + ".svg", data: SVG }
    ], new Date());
  }

  function solutions(problem) {
    const p = new Prog();
    const fam = problem.family;
    if (fam === "capSo") {
      script(p, [
        read(p, "N", "N"), read(p, "A", "A"), read(p, "D", "D"),
        p.say(p.add(p.mul(p.get("N"), p.get("A")), p.fdiv(p.mul(p.mul(p.get("D"), p.get("N")), p.sub(p.get("N"), 1)), 2)))
      ]);
    } else if (fam === "mocQua") {
      const m = problem.python.match(/if n < (\d+):[\s\S]*?elif n < (\d+):[\s\S]*?elif n <= (\d+):/);
      if (!m) throw new Error("Không đọc được mốc quà");
      script(p, [
        read(p, "N", "N"),
        p.ifElse(p.lt(p.get("N"), Number(m[1])), [p.set("KQ", 1)], [
          p.ifElse(p.lt(p.get("N"), Number(m[2])), [p.set("KQ", 2)], [
            p.ifElse(p.le(p.get("N"), Number(m[3])), [p.set("KQ", 3)], [p.set("KQ", 4)])
          ])
        ]),
        p.say(p.get("KQ"))
      ]);
    } else if (fam === "demBoi") {
      script(p, [read(p, "N", "N"), read(p, "M", "M"), p.say(p.fdiv(p.get("N"), p.get("M")))]);
    } else if (fam === "haiTich") {
      script(p, [
        read(p, "N", "N"), read(p, "A", "A"), read(p, "B", "B"),
        p.say(p.join(p.mul(p.get("N"), p.get("A")), p.join(" ", p.mul(p.get("N"), p.get("B")))))
      ]);
    } else if (fam === "tachLe") {
      script(p, [
        read(p, "N", "N"),
        p.ifElse(p.and(p.ge(p.get("N"), 4), p.eq(p.mod(p.get("N"), 2), 0)), [p.say("YES")], [p.say("NO")])
      ]);
    } else if (fam === "hieuMin") {
      const names = ["A", "B", "C", "D"];
      const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
      const stmts = names.map((name) => read(p, name, name));
      stmts.push(p.set("best", p.abs(p.sub(p.get("A"), p.get("B")))));
      pairs.slice(1).forEach(([i, j]) => {
        stmts.push(p.set("h", p.abs(p.sub(p.get(names[i]), p.get(names[j])))));
        stmts.push(p.if(p.lt(p.get("h"), p.get("best")), [p.set("best", p.get("h"))]));
      });
      stmts.push(p.say(p.get("best")));
      script(p, stmts);
    } else if (fam === "ucln") {
      function gcd(into, other) {
        return [
          p.set("x", p.get(into)),
          p.set("y", p.get(other)),
          p.until(p.eq(p.get("y"), 0), [
            p.set("t", p.mod(p.get("x"), p.get("y"))),
            p.set("x", p.get("y")),
            p.set("y", p.get("t"))
          ]),
          p.set(into, p.get("x"))
        ];
      }
      script(p, [
        read(p, "A", "A"), read(p, "B", "B"), read(p, "C", "C"),
        p.set("g", p.get("A")),
        gcd("g", "B"),
        gcd("g", "C"),
        p.say(p.join(p.get("g"), p.join(" ", p.join(p.fdiv(p.get("A"), p.get("g")), p.join(" ", p.join(p.fdiv(p.get("B"), p.get("g")), p.join(" ", p.fdiv(p.get("C"), p.get("g")))))))))
      ]);
    } else if (fam === "tronChuc") {
      script(p, [
        read(p, "L", "L"), read(p, "R", "R"),
        p.say(p.sub(p.fdiv(p.sub(p.get("R"), 1), 10), p.fdiv(p.get("L"), 10)))
      ]);
    } else if (fam === "mayMan") {
      script(p, [
        read(p, "S", "N"),
        p.clearList("gia"),
        [4, 3, 2, 1, 0, 1, 2, 1, 0, 1].map((n) => p.addList("gia", n)),
        p.set("i", 1),
        p.set("KQ", 0),
        p.repeat(p.len(p.get("S")), [
          p.set("ch", p.letter(p.get("i"), p.get("S"))),
          p.change("KQ", p.item(p.add(p.get("ch"), 1), "gia")),
          p.change("i", 1)
        ]),
        p.say(p.get("KQ"))
      ]);
    } else if (fam === "muaBanh") {
      script(p, [
        read(p, "N", "N"),
        p.set("best", 0),
        p.set("big", 0),
        p.repeat(p.add(p.fdiv(p.get("N"), 210), 1), [
          p.set("left", p.sub(p.get("N"), p.mul(p.get("big"), 210))),
          p.set("small", 0),
          p.repeat(p.add(p.fdiv(p.get("left"), 38), 1), [
            p.set("rem", p.sub(p.get("left"), p.mul(p.get("small"), 38))),
            p.set("cakes", p.add(p.add(p.mul(p.get("big"), 30), p.mul(p.get("small"), 5)), p.fdiv(p.get("rem"), 9))),
            p.if(p.gt(p.get("cakes"), p.get("best")), [p.set("best", p.get("cakes"))]),
            p.change("small", 1)
          ]),
          p.change("big", 1)
        ]),
        p.say(p.get("best"))
      ]);
    } else if (fam === "chenhLech") {
      script(p, [
        read(p, "S", "N"),
        p.set("ok", 0),
        p.set("i", 2),
        p.if(p.gt(p.len(p.get("S")), 1), [
          p.repeat(p.sub(p.len(p.get("S")), 1), [
            p.set("a", p.letter(p.sub(p.get("i"), 1), p.get("S"))),
            p.set("b", p.letter(p.get("i"), p.get("S"))),
            p.if(p.eq(p.abs(p.sub(p.get("a"), p.get("b"))), 1), [p.set("ok", 1)]),
            p.change("i", 1)
          ])
        ]),
        p.ifElse(p.eq(p.get("ok"), 1), [p.say("YES")], [p.say("NO")])
      ]);
    } else if (fam === "xepHang") {
      script(p, [
        read(p, "N", "N"), read(p, "K", "K"),
        p.set("c1", p.fdiv(p.get("N"), 5)),
        p.ifElse(p.le(p.get("K"), p.get("c1")), [
          p.say(p.mul(5, p.get("K")))
        ], [
          p.set("c2", p.sub(p.fdiv(p.get("N"), 3), p.fdiv(p.get("N"), 15))),
          p.ifElse(p.le(p.get("K"), p.add(p.get("c1"), p.get("c2"))), [
            p.set("need", p.sub(p.get("K"), p.get("c1"))),
            p.set("M", p.fdiv(p.get("N"), 3)),
            p.set("lo", 1),
            p.set("hi", p.get("M")),
            p.repeat(62, [
              p.if(p.lt(p.get("lo"), p.get("hi")), [
                p.set("mid", p.fdiv(p.add(p.add(p.get("lo"), p.get("hi")), 1), 2)),
                p.set("kept", p.add(p.sub(p.add(p.sub(p.get("M"), p.get("mid")), 1), p.fdiv(p.get("M"), 5)), p.fdiv(p.sub(p.get("mid"), 1), 5))),
                p.ifElse(p.ge(p.get("kept"), p.get("need")), [p.set("lo", p.get("mid"))], [p.set("hi", p.sub(p.get("mid"), 1))])
              ])
            ]),
            p.say(p.mul(p.get("lo"), 3))
          ], [
            p.set("pos", p.sub(p.sub(p.get("K"), p.get("c1")), p.get("c2"))),
            p.set("lo", 1),
            p.set("hi", p.get("N")),
            p.repeat(62, [
              p.if(p.lt(p.get("lo"), p.get("hi")), [
                p.set("mid", p.fdiv(p.add(p.get("lo"), p.get("hi")), 2)),
                p.set("cnt", p.add(p.sub(p.sub(p.get("mid"), p.fdiv(p.get("mid"), 3)), p.fdiv(p.get("mid"), 5)), p.fdiv(p.get("mid"), 15))),
                p.ifElse(p.ge(p.get("cnt"), p.get("pos")), [p.set("hi", p.get("mid"))], [p.set("lo", p.add(p.get("mid"), 1))])
              ])
            ]),
            p.say(p.get("lo"))
          ])
        ])
      ]);
    } else if (fam === "tichMax" || fam === "keoHop") {
      const parse = [
        read(p, "N", "N"),
        read(p, "dong", "day so"),
        p.set("dong", p.join(p.get("dong"), " ")),
        p.clearList("day"),
        p.set("i", 1),
        p.set("buf", ""),
        p.repeat(p.len(p.get("dong")), [
          p.set("ch", p.letter(p.get("i"), p.get("dong"))),
          p.ifElse(p.eq(p.get("ch"), " "), [
            p.if(p.gt(p.len(p.get("buf")), 0), [
              p.addList("day", p.get("buf")),
              p.set("buf", "")
            ])
          ], [
            p.set("buf", p.join(p.get("buf"), p.get("ch")))
          ]),
          p.change("i", 1)
        ])
      ];
      if (fam === "tichMax") {
        script(p, parse.concat([
          p.set("total", 0),
          p.set("i", 1),
          p.repeat(p.listLen("day"), [
            p.set("total", p.add(p.get("total"), p.item(p.get("i"), "day"))),
            p.change("i", 1)
          ]),
          p.set("left", 0),
          p.set("best", 0),
          p.set("i", 1),
          p.repeat(p.sub(p.listLen("day"), 1), [
            p.set("left", p.add(p.get("left"), p.item(p.get("i"), "day"))),
            p.set("prod", p.mul(p.get("left"), p.sub(p.get("total"), p.get("left")))),
            p.if(p.gt(p.get("prod"), p.get("best")), [p.set("best", p.get("prod"))]),
            p.change("i", 1)
          ]),
          p.say(p.get("best"))
        ]));
      } else {
        script(p, parse.concat([
          p.set("n", p.listLen("day")),
          p.set("i", 1),
          p.repeat(p.sub(p.get("n"), 1), [
            p.set("j", 1),
            p.repeat(p.sub(p.get("n"), p.get("i")), [
              p.if(p.gt(p.item(p.get("j"), "day"), p.item(p.add(p.get("j"), 1), "day")), [
                p.set("tmp", p.item(p.get("j"), "day")),
                p.replace("day", p.get("j"), p.item(p.add(p.get("j"), 1), "day")),
                p.replace("day", p.add(p.get("j"), 1), p.get("tmp"))
              ]),
              p.change("j", 1)
            ]),
            p.change("i", 1)
          ]),
          p.set("best", 1),
          p.set("run", 1),
          p.set("i", 2),
          p.if(p.gt(p.get("n"), 1), [
            p.repeat(p.sub(p.get("n"), 1), [
              p.ifElse(p.eq(p.item(p.get("i"), "day"), p.add(p.item(p.sub(p.get("i"), 1), "day"), 1)), [
                p.change("run", 1)
              ], [p.set("run", 1)]),
              p.if(p.gt(p.get("run"), p.get("best")), [p.set("best", p.get("run"))]),
              p.change("i", 1)
            ])
          ]),
          p.if(p.eq(p.get("n"), 0), [p.set("best", 0)]),
          p.say(p.get("best"))
        ]));
      }
    } else if (fam === "denLed") {
      script(p, [
        read(p, "m", "m"), read(p, "n", "n"),
        p.set("or", p.fdiv(p.add(p.get("m"), 1), 2)),
        p.set("er", p.fdiv(p.get("m"), 2)),
        p.set("oc", p.fdiv(p.add(p.get("n"), 1), 2)),
        p.set("ec", p.fdiv(p.get("n"), 2)),
        p.set("red", p.add(p.mul(p.get("or"), p.get("oc")), p.mul(p.get("er"), p.get("ec")))),
        p.set("green", p.sub(p.mul(p.get("m"), p.get("n")), p.get("red"))),
        p.say(p.get("green")),
        p.say(p.get("red"))
      ]);
    } else if (fam === "nangLuong") {
      const used = () => [
        p.set("total", 0), p.set("start", 1), p.set("leng", 1),
        p.repeat(18, [
          p.if(p.le(p.mul(p.get("start"), 10), p.get("nn")), [
            p.set("total", p.add(p.get("total"), p.mul(p.mul(p.get("start"), 9), p.get("leng")))),
            p.set("start", p.mul(p.get("start"), 10)),
            p.change("leng", 1)
          ])
        ]),
        p.set("used", p.add(p.get("total"), p.mul(p.add(p.sub(p.get("nn"), p.get("start")), 1), p.get("leng"))))
      ];
      script(p, [
        read(p, "K", "K"),
        p.set("hi", 1),
        p.repeat(42, [
          p.set("nn", p.get("hi")),
          used(),
          p.if(p.lt(p.get("used"), p.get("K")), [p.set("hi", p.mul(p.get("hi"), 2))])
        ]),
        p.set("lo", 1),
        p.set("ans", 0),
        p.repeat(48, [
          p.if(p.le(p.get("lo"), p.get("hi")), [
            p.set("mid", p.fdiv(p.add(p.get("lo"), p.get("hi")), 2)),
            p.set("nn", p.get("mid")),
            used(),
            p.ifElse(p.eq(p.get("used"), p.get("K")), [
              p.set("ans", p.get("mid")),
              p.set("lo", p.add(p.get("hi"), 1))
            ], [
              p.ifElse(p.lt(p.get("used"), p.get("K")), [
                p.set("lo", p.add(p.get("mid"), 1))
              ], [
                p.set("hi", p.sub(p.get("mid"), 1))
              ])
            ])
          ])
        ]),
        p.say(p.get("ans"))
      ]);
    } else if (fam === "matThu") {
      const strip = (src, dest) => [
        p.set(dest, p.get(src)),
        p.repeat(p.len(p.get(src)), [
          p.if(p.and(p.eq(p.letter(1, p.get(dest)), "0"), p.gt(p.len(p.get(dest)), 1)), [
            p.set("j", 2),
            p.set("rest", ""),
            p.repeat(p.sub(p.len(p.get(dest)), 1), [
              p.set("rest", p.join(p.get("rest"), p.letter(p.get("j"), p.get(dest)))),
              p.change("j", 1)
            ]),
            p.set(dest, p.get("rest"))
          ])
        ])
      ];
      script(p, [
        read(p, "S", "S"),
        p.set("digits", ""),
        p.set("num", ""),
        p.set("T", 0),
        p.set("last", 0),
        p.set("i", 1),
        p.repeat(p.len(p.get("S")), [
          p.set("ch", p.letter(p.get("i"), p.get("S"))),
          p.ifElse(p.contains("0123456789", p.get("ch")), [
            p.set("digits", p.join(p.get("digits"), p.get("ch"))),
            p.set("num", p.join(p.get("num"), p.get("ch"))),
            p.if(p.or(p.eq(p.get("ch"), "0"), p.eq(p.get("ch"), "5")), [p.set("last", p.len(p.get("digits")))])
          ], [
            p.if(p.gt(p.len(p.get("num")), 0), [
              p.set("T", p.add(p.get("T"), p.get("num"))),
              p.set("num", "")
            ])
          ]),
          p.change("i", 1)
        ]),
        p.if(p.gt(p.len(p.get("num")), 0), [p.set("T", p.add(p.get("T"), p.get("num")))]),
        p.ifElse(p.eq(p.len(p.get("digits")), 0), [p.set("a", "0")], strip("digits", "a")),
        p.ifElse(p.eq(p.get("last"), 0), [p.set("b", "KHONG")], [
          p.set("b", ""),
          p.set("j", 1),
          p.repeat(p.get("last"), [
            p.set("b", p.join(p.get("b"), p.letter(p.get("j"), p.get("digits")))),
            p.change("j", 1)
          ]),
          strip("b", "b")
        ]),
        p.say(p.get("a")),
        p.say(p.get("b")),
        p.say(p.get("T"))
      ]);
    } else if (fam === "chuoiLap") {
      script(p, [
        read(p, "K", "k"),
        read(p, "S", "s"),
        p.clearList("dem"),
        p.repeat(26, [p.addList("dem", 0)]),
        p.set("bang", "abcdefghijklmnopqrstuvwxyz"),
        p.set("i", 1),
        p.repeat(p.len(p.get("S")), [
          p.set("ch", p.letter(p.get("i"), p.get("S"))),
          p.set("pos", 0),
          p.set("j", 1),
          p.repeat(26, [
            p.if(p.eq(p.letter(p.get("j"), p.get("bang")), p.get("ch")), [p.set("pos", p.get("j"))]),
            p.change("j", 1)
          ]),
          p.if(p.gt(p.get("pos"), 0), [
            p.replace("dem", p.get("pos"), p.add(p.item(p.get("pos"), "dem"), 1))
          ]),
          p.change("i", 1)
        ]),
        p.set("ok", 1),
        p.set("j", 1),
        p.repeat(26, [
          p.if(p.gt(p.mod(p.item(p.get("j"), "dem"), p.get("K")), 0), [p.set("ok", 0)]),
          p.change("j", 1)
        ]),
        p.ifElse(p.eq(p.get("ok"), 0), [p.say(-1)], [
          p.set("khoi", ""),
          p.set("j", 1),
          p.repeat(26, [
            p.set("so", p.fdiv(p.item(p.get("j"), "dem"), p.get("K"))),
            p.set("t", 0),
            p.repeat(p.get("so"), [
              p.set("khoi", p.join(p.get("khoi"), p.letter(p.get("j"), p.get("bang")))),
              p.change("t", 1)
            ]),
            p.change("j", 1)
          ]),
          p.set("kq", ""),
          p.set("t", 0),
          p.repeat(p.get("K"), [
            p.set("kq", p.join(p.get("kq"), p.get("khoi"))),
            p.change("t", 1)
          ]),
          p.say(p.get("kq"))
        ])
      ]);
    } else {
      throw new Error("Chưa có đáp án Scratch cho bài " + fam);
    }
    return projectOf(p);
  }

  function linesOf(input) {
    const lines = String(input).replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    if (lines.length && lines[lines.length - 1] === "") lines.pop();
    return lines;
  }

  function run(buffer, input, timeoutMs, shouldStop) {
    if (typeof VirtualMachine !== "function") {
      return Promise.resolve({ status: "error", output: "", error: "Chưa tải được scratch-vm." });
    }
    const vm = new VirtualMachine();
    const says = [];
    const lines = linesOf(input);
    let li = 0;
    let done = false;
    return new Promise((resolve) => {
      const finish = (status, error) => {
        if (done) return;
        done = true;
        try { vm.stopAll(); } catch (e) { /* đã dừng */ }
        try { vm.quit(); } catch (e) { /* đã dừng */ }
        resolve({ status: status, output: says.join("\n"), error: error || "", ms: Math.round(performance.now() - t0) });
      };
      vm.runtime.on("QUESTION", (q) => {
        if (q === null || q === undefined) return;
        const ans = li < lines.length ? lines[li++] : "";
        vm.runtime.emit("ANSWER", String(ans));
      });
      vm.runtime.on("SAY", (target, type, text) => {
        if (type !== "say") return;
        if (vm.runtime._questionList && vm.runtime._questionList.length) return;
        if (text == null || text === "") return;
        says.push(String(text));
      });
      const t0 = performance.now();
      const buf = buffer instanceof ArrayBuffer ? buffer : buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
      vm.loadProject(buf).then(() => {
        vm.setTurboMode(true);
        vm.start();
        vm.greenFlag();
        const timer = setInterval(() => {
          if (shouldStop && shouldStop()) { clearInterval(timer); finish("stop"); return; }
          if (performance.now() - t0 > timeoutMs) { clearInterval(timer); finish("timeout"); return; }
          const threads = vm.runtime.threads || [];
          const asking = vm.runtime._questionList && vm.runtime._questionList.length > 0;
          if (!threads.length && !asking) { clearInterval(timer); finish("ok"); }
        }, 40);
      }).catch((err) => finish("error", String(err && err.message ? err.message : err)));
    });
  }

  globalThis.SoanScratch = { project: solutions, run: run, linesOf: linesOf };
})();
