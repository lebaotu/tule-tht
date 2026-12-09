/* Soạn đề bảng A1: kho bài, mức độ, dạng, lịch sử. Đáp án để mở rộng theo khóa ngôn ngữ. */
(function () {
  const MA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const CATS = [
    { id: "sohoc", label: "Số học" },
    { id: "chiahet", label: "Chia hết và ước số" },
    { id: "doisong", label: "Tính toán đời sống" },
    { id: "ngaygio", label: "Ngày giờ" },
    { id: "dayso", label: "Dãy số và mảng" },
    { id: "xau", label: "Xâu ký tự" },
    { id: "dem", label: "Đếm và quy luật" },
    { id: "mophong", label: "Mô phỏng" },
    { id: "thamlam", label: "Tham lam" },
    { id: "luoi", label: "Lưới và bảng" },
    { id: "sapxep", label: "Sắp xếp và tìm kiếm" },
    { id: "trochoi", label: "Trò chơi đơn giản" }
  ];
  const fe = [
    { id: "de", label: "Dễ", hint: "Dễ" },
    { id: "tb", label: "Trung bình", hint: "Trung bình" },
    { id: "nc", label: "Nâng cao", hint: "Nâng cao" }
  ];
  const pe = [
    { id: "phuong", label: "Cấp phường", minutes: 90, points: [2.5, 2.5, 2.5, 2.5], org: "HỘI THI TIN HỌC TRẺ CẤP PHƯỜNG", headline: "ĐỀ THI BẢNG A1 – KHỐI TIỂU HỌC" },
    { id: "thanhpho", label: "Cấp thành phố", minutes: 100, points: [2.5, 2.5, 2.5, 2.5], org: "HỘI THI TIN HỌC TRẺ THÀNH PHỐ ĐÀ NẴNG", headline: "ĐỀ THI BẢNG A1 – CẤP TIỂU HỌC" },
    { id: "tinh", label: "Cấp tỉnh", minutes: 100, points: [20, 20, 30, 30], org: "HỘI THI TIN HỌC TRẺ CẤP TỈNH", headline: "ĐỀ THI BẢNG A1 – TIỂU HỌC" }
  ];

  function ue(seed) {
    let t = (seed >>> 0) || 1;
    function next() {
      t = (Math.imul(t, 1664525) + 1013904223) >>> 0;
      return t / 4294967296;
    }
    return {
      next: next,
      int: function (a, b) {
        if (b < a) throw new Error("Khoảng ngẫu nhiên rỗng");
        return a + Math.floor(next() * (b - a + 1));
      },
      pick: function (arr) {
        return arr[Math.floor(next() * arr.length)];
      },
      shuffle: function (arr) {
        const x = arr.slice();
        for (let i = x.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          const tmp = x[i];
          x[i] = x[j];
          x[j] = tmp;
        }
        return x;
      }
    };
  }

  function C(s) {
    return String(s == null ? "" : s)
      .replace(/\r\n/g, "\n")
      .replace(/\r/g, "\n")
      .split("\n")
      .map((line) => line.trimEnd())
      .join("\n")
      .trim();
  }
  function w(n) { return Math.round(n * 100) / 100; }
  function T(n) {
    const neg = n < 0;
    const t = w(Math.abs(n));
    const raw = Number.isInteger(t) ? String(t) : String(t).replace(".", ",");
    const parts = raw.split(",");
    const left = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    const text = left + (parts[1] ? "," + parts[1] : "");
    return neg ? "-" + text : text;
  }
  function he(seed) {
    let t = (seed >>> 0) || 1;
    let out = "";
    for (let i = 0; i < 4; i++) {
      const ch = MA.charAt(t % 32);
      if (!ch) throw new Error("Mã đề lỗi");
      out += ch;
      t = (Math.floor(t / 32) ^ (t * 17 + 9)) >>> 0;
    }
    return "A1-" + out;
  }
  function eol(s) {
    const t = String(s == null ? "" : s);
    return t.endsWith("\n") ? t : t + "\n";
  }
  function soToken(s) {
    const m = String(s).match(/-?\d+/g);
    return m ? m : [];
  }
  function demChu(s) {
    const p = String(s == null ? "" : s).trim().split(/\s+/);
    return p[0] === "" ? 0 : p.length;
  }
  function catOf(id) { return CATS.find((c) => c.id === id) || { id: id, label: id }; }
  function levelOf(id) { return fe.find((d) => d.id === id) || { id: id, label: id }; }
  function khungOf(id) { return pe.find((d) => d.id === id) || pe[0]; }
  function soNguyen(x, lo, hi) {
    return typeof x === "number" && Number.isInteger(x) && x >= lo && x <= hi;
  }
  function nhuan(y) {
    return y % 400 === 0 || (y % 4 === 0 && y % 100 !== 0);
  }
  function ngayThang(m, y) {
    if (m === 2) return nhuan(y) ? 29 : 28;
    if (m === 4 || m === 6 || m === 9 || m === 11) return 30;
    return 31;
  }

  const bai = [];
  const byId = new Map();

  function dangKyBai(p) {
    const need = ["id", "cat", "level", "rank", "title", "tep", "story", "yeuCau", "inputSpec", "outputSpec", "gioiHan", "rangBuoc", "kieu", "subs", "examples", "gen", "check", "format", "parse", "solve", "edges", "dapAn", "starter"];
    need.forEach((k) => {
      if (p[k] == null || p[k] === "") throw new Error("Thiếu " + k + " ở " + (p.id || "?"));
    });
    if (byId.has(p.id)) throw new Error("Trùng mã " + p.id);
    if (!CATS.some((c) => c.id === p.cat)) throw new Error("Sai dạng " + p.id);
    if (!fe.some((d) => d.id === p.level)) throw new Error("Sai mức " + p.id);
    if (!p.dapAn || !p.dapAn.python) throw new Error("Thiếu đáp án python " + p.id);
    if (p.subs.length !== 2 || p.subs[0].percent !== 40 || p.subs[1].percent !== 60) throw new Error("Subtest " + p.id);
    if (!p.examples || p.examples.length !== 2) throw new Error("Ví dụ " + p.id);
    bai.push(p);
    byId.set(p.id, p);
  }

  function themMot(tests, seen, tpl, obj) {
    if (!obj || !tpl.check(obj, arguments[4])) return false;
    const input = eol(tpl.format(obj));
    const key = C(input);
    if (seen.has(key)) return false;
    const output = C(tpl.solve(obj));
    seen.add(key);
    tests.push({ input: input, output: output });
    return true;
  }

  function layNhom(tpl, rng, limit, seen, soLuong) {
    const tests = [];
    const edges = rng.shuffle(tpl.edges(limit) || []);
    for (let i = 0; i < edges.length && tests.length < 1; i++) themMot(tests, seen, tpl, edges[i], limit);
    let guard = 0;
    while (tests.length < soLuong && guard < 400) {
      guard += 1;
      themMot(tests, seen, tpl, tpl.gen(rng, limit), limit);
    }
    for (let i = 0; i < edges.length && tests.length < soLuong; i++) themMot(tests, seen, tpl, edges[i], limit);
    if (tests.length < soLuong) throw new Error("Không đủ dữ liệu cho " + tpl.id);
    return rng.shuffle(tests);
  }

  function buildOne(tpl, rng) {
    const seen = new Set();
    (tpl.examples || []).forEach((ex) => seen.add(C(ex.input)));
    const testSeen = new Set();
    const subtasks = tpl.subs.map((sub, idx) => ({
      label: "Subtest " + (idx + 1),
      percent: sub.percent,
      note: sub.note,
      tests: layNhom(tpl, rng, sub.limit, testSeen, 4)
    }));
    return {
      id: tpl.id,
      cat: tpl.cat,
      catLabel: catOf(tpl.cat).label,
      level: tpl.level,
      levelLabel: levelOf(tpl.level).label,
      rank: tpl.rank,
      title: tpl.title,
      tep: tpl.tep,
      fileStem: tpl.tep,
      story: tpl.story,
      yeuCau: tpl.yeuCau,
      inputSpec: tpl.inputSpec,
      outputSpec: tpl.outputSpec,
      constraints: [tpl.gioiHan, tpl.rangBuoc],
      rangBuoc: tpl.rangBuoc,
      kieu: tpl.kieu,
      samples: tpl.examples,
      subtasks: subtasks,
      python: tpl.dapAn.python,
      dapAn: tpl.dapAn,
      idea: tpl.idea || "",
      starter: tpl.starter,
      choAm: !!tpl.choAm
    };
  }

  function pool(level, cat) {
    return bai.filter((p) => p.level === level && (!cat || p.cat === cat));
  }

  function chonTrong(rng, list, usedArr) {
    if (!list.length) throw new Error("Không có bài");
    const used = new Set(usedArr || []);
    const fresh = list.filter((p) => !used.has(p.id));
    if (fresh.length) return rng.pick(fresh);
    let best = list[0];
    let bestPos = 1e15;
    list.forEach((p) => {
      const pos = (usedArr || []).lastIndexOf(p.id);
      const at = pos < 0 ? -1 : pos;
      if (at < bestPos) {
        bestPos = at;
        best = p;
      }
    });
    return best;
  }

  function chonBon(rng, level, usedArr) {
    const ids = CATS.map((c) => c.id);
    ids.sort((a, b) => {
      const fa = pool(level, a).filter((p) => !(usedArr || []).includes(p.id)).length;
      const fb = pool(level, b).filter((p) => !(usedArr || []).includes(p.id)).length;
      return fb - fa;
    });
    const chosen = rng.shuffle(ids).slice(0, 4);
    chosen.sort((a, b) => {
      const fa = pool(level, a).filter((p) => !(usedArr || []).includes(p.id)).length;
      const fb = pool(level, b).filter((p) => !(usedArr || []).includes(p.id)).length;
      return fb - fa;
    });
    return chosen.slice(0, 4).map((cat) => chonTrong(rng, pool(level, cat), usedArr));
  }

  function He(opts) {
    const seed = (opts.seed >>> 0) || 1;
    const rng = ue(seed);
    const diff = opts.diff || "de";
    const khung = khungOf(opts.khung || "thanhpho");
    const used = Array.isArray(opts.used) ? opts.used.slice() : [];
    const dang = opts.dang || "";
    const picked = dang ? [chonTrong(rng, pool(diff, dang), used)] : chonBon(rng, diff, used);
    picked.sort((a, b) => a.rank - b.rank || (a.id < b.id ? -1 : 1));
    const problems = picked.map((tpl, idx) => {
      const sub = ue((seed + (idx + 1) * 9973) >>> 0);
      const built = buildOne(tpl, sub);
      built.index = idx + 1;
      built.points = khung.points[idx] != null ? khung.points[idx] : khung.points[0];
      return built;
    });
    const cats = {};
    problems.forEach((p) => { cats[p.cat] = (cats[p.cat] || 0) + 1; });
    if (!dang && problems.length === 4 && Object.keys(cats).length !== 4) throw new Error("Bốn bài chưa khác dạng");
    const total = w(problems.reduce((a, p) => a + p.points, 0));
    let headline = khung.headline;
    let org = khung.org;
    if (dang) {
      headline = "LUYỆN TẬP THEO DẠNG – " + catOf(dang).label.toUpperCase();
      org = "PHIẾU LUYỆN TẬP TIN HỌC TRẺ BẢNG A1";
    }
    return {
      id: he(seed),
      seed: seed,
      diff: diff,
      khung: khung.id,
      minutes: dang ? Math.min(30, khung.minutes) : khung.minutes,
      headline: headline,
      org: org,
      total: total,
      dang: dang,
      problems: problems,
      usedIds: problems.map((p) => p.id)
    };
  }

  function thongKe() {
    const by = {};
    CATS.forEach((c) => { by[c.id] = { de: 0, tb: 0, nc: 0, tong: 0 }; });
    const kieu = {};
    bai.forEach((p) => {
      by[p.cat][p.level] += 1;
      by[p.cat].tong += 1;
      kieu[p.kieu] = (kieu[p.kieu] || 0) + 1;
    });
    return { bai: bai.length, by: by, kieu: kieu };
  }
  function tatCaId() { return bai.map((p) => p.id); }
  function vanTay(fn) {
    let s = Function.prototype.toString.call(fn);
    s = s.replace(/\/\*[\s\S]*?\*\//g, " ");
    s = s.replace(/(^|[^\\])\/\/.*$/gm, "$1 ");
    s = s.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, "STR");
    s = s.replace(/\b\d+n\b/g, "0n");
    s = s.replace(/\b\d+\b/g, "0");
    const decl = [];
    const reLet = /\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g;
    let m;
    while ((m = reLet.exec(s))) decl.push(m[1]);
    const head = s.match(/function\s*\(([^)]*)\)/);
    if (head && head[1].trim()) {
      head[1].split(",").forEach((x) => {
        const t = x.trim();
        if (t && decl.indexOf(t) < 0) decl.push(t);
      });
    }
    const set = {};
    decl.forEach((id) => { set[id] = 1; });
    const map = {};
    let k = 0;
    s = s.replace(/\b[A-Za-z_$][\w$]*\b/g, (id) => {
      if (!set[id]) return id;
      if (!map[id]) {
        k += 1;
        map[id] = "v" + k;
      }
      return map[id];
    });
    s = s.replace(/\s+/g, "");
    return s;
  }

  const api = {
    ue: ue, C: C, T: T, w: w, he: he, fe: fe, pe: pe, cats: CATS,
    dangKyBai: dangKyBai, bai: bai, He: He, thongKe: thongKe, tatCaId: tatCaId,
    buildOne: buildOne, soNguyen: soNguyen, nhuan: nhuan, ngayThang: ngayThang, eol: eol, soToken: soToken, demChu: demChu,
    catOf: catOf, levelOf: levelOf, pool: pool, vanTay: vanTay, byId: byId
  };
  const root = typeof globalThis !== "undefined" ? globalThis : this;
  root.SoanDe = api;
})();
