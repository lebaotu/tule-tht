/* Kiểm kho bài. Chạy từ thư mục dự án:
   jsc test/kiem_tra.js
   Bật cổng đủ 500 bài: jsc -e 'SOAN_DU_FLAG=1' test/kiem_tra.js
*/
if (typeof TextEncoder === "undefined") {
  globalThis.TextEncoder = function () {
    this.encode = function (str) {
      const s = unescape(encodeURIComponent(String(str)));
      const out = new Uint8Array(s.length);
      for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
      return out;
    };
  };
}
load("test/nap_kho.js");
load("src/zip.js");
load("src/docx.js");

var BAT_DU = (typeof SOAN_DU_FLAG !== "undefined" && SOAN_DU_FLAG) ||
  (typeof arguments !== "undefined" && String(arguments[0]) === "DU");

const D = SoanDe;
const CAM = ["công thức", "cong thuc", "nhân thẳng", "nhan thang", "không kịp", "khong kip", "vòng lặp", "vong lap", "cách nhanh", "cach nhanh", "nên nhân", "nen nhan"];
const loi = [];

function dung(id, msg) {
  loi.push(id + " " + msg);
  print("LOI " + id + " " + msg);
  throw new Error(id + " " + msg);
}
function soCau(s) {
  return String(s || "").split(/[.!?]+/).map(function (x) { return x.trim(); }).filter(function (x) { return x; });
}
function token(s) {
  const m = String(s == null ? "" : s).match(/-?\d+/g);
  return m ? m : [];
}
function vanDe(p) {
  return [p.story, p.yeuCau, p.inputSpec, p.outputSpec, p.rangBuoc, p.gioiHan]
    .concat((p.examples || []).map(function (e) { return e.explain || ""; }))
    .join("\n");
}
function gioiAm(limit, id, ten) {
  Object.keys(limit || {}).forEach(function (k) {
    const v = limit[k];
    if (typeof v !== "number") return;
    if (v < 0) dung(id, ten + " giới hạn âm " + k);
  });
}
function vuot(limit) {
  return Object.keys(limit || {}).some(function (k) {
    return k.slice(-3) === "max" && typeof limit[k] === "number" && limit[k] > 1000000;
  });
}

const tay = {};
const tep = {};
let chuMin = 1e9;
let chuMax = 0;
let chuTong = 0;
const kieu = {};
D.bai.forEach(function (p) {
  if (tep[p.tep]) dung(p.id, "trùng tệp " + p.tep);
  tep[p.tep] = 1;
  if (!p.subs || p.subs.length !== 2 || p.subs[0].percent !== 40 || p.subs[1].percent !== 60) dung(p.id, "subtest");
  const chu = D.demChu(p.story);
  const cau = soCau(p.story).length;
  if (chu < 100 || chu > 120) dung(p.id, "câu chuyện " + chu + " chữ");
  if (cau < 4 || cau > 6) dung(p.id, "câu chuyện " + cau + " câu");
  chuMin = Math.min(chuMin, chu);
  chuMax = Math.max(chuMax, chu);
  chuTong += chu;
  if (!p.examples || p.examples.length !== 2) dung(p.id, "thiếu ví dụ");
  if (D.C(p.examples[0].output) === D.C(p.examples[1].output)) dung(p.id, "hai ví dụ cùng kết quả");
  p.examples.forEach(function (ex, i) {
    const ra = D.C(ex.output);
    if (ra === "0" || ra === "") dung(p.id, "ví dụ tầm thường");
    const gc = soCau(ex.explain).length;
    if (gc < 2 || gc > 4) dung(p.id, "giải thích " + gc + " câu");
    const can = token(ex.input).concat(token(ex.output));
    const co = {};
    token(ex.explain).forEach(function (t) { co[t] = 1; });
    can.forEach(function (t) { if (!co[t]) dung(p.id, "giải thích thiếu " + t); });
    token(ex.input).forEach(function (t) {
      if (t.charAt(0) === "-") dung(p.id, "dữ liệu âm " + t);
    });
    token(ex.output).forEach(function (t) {
      if (t.charAt(0) === "-" && !(p.choAm && t === "-1")) dung(p.id, "kết quả âm " + t);
    });
  });
  const low = vanDe(p).toLowerCase();
  if (low.indexOf("scratch") >= 0) dung(p.id, "còn chữ Scratch");
  CAM.forEach(function (cum) { if (low.indexOf(cum) >= 0) dung(p.id, "lộ cách làm " + cum); });
  if (!p.dapAn || !p.dapAn.python) dung(p.id, "thiếu đáp án python");
  if (String(p.dapAn.python).toLowerCase().indexOf("scratch") >= 0) dung(p.id, "đáp án còn Scratch");
  gioiAm(p.subs[0].limit, p.id, "40");
  gioiAm(p.subs[1].limit, p.id, "60");
  if (vuot(p.subs[0].limit)) dung(p.id, "subtest 40 vượt 10^6");
  if ((p.level === "de" || p.level === "tb") && vuot(p.subs[1].limit)) dung(p.id, "giới hạn vượt 10^6");
  if (p.level === "nc" && vuot(p.subs[1].limit) && !vuot(p.subs[0].limit)) {
    /* Subtest 40 vẫn trong tầm vòng lặp */
  }
  const fp = D.vanTay(p.solve);
  if (!tay[fp]) tay[fp] = [];
  tay[fp].push(p.id);
  kieu[p.kieu] = (kieu[p.kieu] || 0) + 1;
});
Object.keys(tay).forEach(function (k) {
  if (tay[k].length > 1) dung(tay[k][0], "trùng thuật toán " + tay[k].join(","));
});

const tk = D.thongKe();
if (BAT_DU) {
  if (tk.bai < 500) dung("kho", "chưa đủ 500 bài, đang có " + tk.bai);
  D.cats.forEach(function (c) {
    const n = tk.by[c.id].tong;
    const tile = n / tk.bai;
    if (tile < 0.08 || tile > 0.15) dung(c.id, "tỉ lệ " + n + "/" + tk.bai);
    ["de", "tb", "nc"].forEach(function (lv) {
      if (!tk.by[c.id][lv]) dung(c.id, "thiếu mức " + lv);
    });
  });
  const le = tk.bai - (kieu.so || 0);
  if (le / tk.bai < 0.25) dung("kho", "kết quả không phải một số chỉ " + le);
}

function diem(khung, diff, seed) {
  const ex = D.He({ seed: seed, diff: diff, khung: khung, used: [] });
  const dungDiem = khung === "tinh" ? [20, 20, 30, 30] : [2.5, 2.5, 2.5, 2.5];
  const tong = khung === "tinh" ? 100 : 10;
  if (ex.problems.length !== (ex.dang ? 1 : 4) && ex.problems.length !== 4) dung(khung, "không đủ 4 bài");
  const cats = {};
  ex.problems.forEach(function (p, i) {
    cats[p.cat] = 1;
    if (p.points !== dungDiem[i]) dung(khung, "sai điểm bài " + (i + 1) + " " + p.points);
    if (p.level !== diff) dung(khung, "sai mức");
    if (i > 0 && p.rank < ex.problems[i - 1].rank) dung(khung, "không tăng dần");
  });
  if (Object.keys(cats).length !== 4) dung(khung, "trùng dạng");
  if (Math.abs(ex.total - tong) > 0.001) dung(khung, "tổng " + ex.total);
  return ex;
}
diem("phuong", "de", 11);
diem("thanhpho", "tb", 12);
diem("tinh", "nc", 13);
for (let s = 1; s <= 6; s++) {
  ["de", "tb", "nc"].forEach(function (diff) {
    const ex = D.He({ seed: 1000 + s, diff: diff, khung: "thanhpho", used: [] });
    const cats = {};
    ex.problems.forEach(function (p) { cats[p.cat] = 1; });
    if (Object.keys(cats).length !== 4) dung("de" + s, "chưa khác dạng");
  });
}
const pool = D.pool("de", "sohoc");
const ids = pool.map(function (x) { return x.id; });
if (ids.length < 2) dung("sohoc", "thiếu bài dễ");
for (let i = 0; i < 8; i++) {
  const ex = D.He({ seed: 500 + i, diff: "de", khung: "phuong", dang: "sohoc", used: ids.slice(1) });
  if (ex.problems.length !== 1 || ex.usedIds[0] !== ids[0]) dung("sohoc", "không ưu tiên bài chưa ra");
}
const het = D.He({ seed: 9, diff: "de", khung: "phuong", dang: "sohoc", used: ids });
if (het.usedIds[0] !== ids[0]) dung("sohoc", "không dùng lại bài cũ nhất");
const luyen = D.He({ seed: 11, diff: "nc", khung: "tinh", dang: "xau" });
if (luyen.problems.length !== 1 || luyen.problems[0].cat !== "xau" || luyen.problems[0].points !== 20) {
  dung("xau", "luyện tập sai");
}

["index.html", "src/app.js", "src/docx.js", "src/style.css", "README.md", "pack.py"].forEach(function (f) {
  const t = readFile(f);
  if (t.toLowerCase().indexOf("scratch") >= 0) dung(f, "còn chữ Scratch");
  if (t.indexOf("Subtask") >= 0) dung(f, "còn Subtask");
});
const doc = readFile("src/docx.js");
if (doc.indexOf(".replace(/</g") < 0) dung("docx", "mất biểu thức đóng gói");
if (doc.indexOf("Kết quả") < 0) dung("docx", "thiếu cột Kết quả");
const app = readFile("src/app.js");
if (app.indexOf("soan-de-a1-da-dung-v1") < 0) dung("app", "thiếu khóa lịch sử");
if (app.indexOf("soan-de-a1-theme") < 0) dung("app", "thiếu khóa giao diện");
const page = readFile("index.html");
if (page.indexOf("Xóa lịch sử") < 0) dung("index", "thiếu nút xóa lịch sử");
if (page.indexOf("qr-truong") >= 0) dung("index", "còn mã QR");
if (page.indexOf("src/kho/") < 0) dung("index", "chưa gắn kho");

let wordOk = false;
try {
  const ex = D.He({ seed: 77, diff: "de", khung: "tinh", used: [] });
  const bytes = SoanDocx.build(ex);
  wordOk = bytes && bytes.length > 2000;
  if (!wordOk) dung("word", "file quá ngắn");
  const xml = "";
  let raw = "";
  for (let i = 0; i < Math.min(bytes.length, 80); i++) raw += String.fromCharCode(bytes[i]);
  if (raw.indexOf("PK") !== 0) dung("word", "không phải zip");
} catch (e) {
  dung("word", e.message);
}

const cases = [];
D.bai.forEach(function (tpl, i) {
  let b;
  try {
    b = D.buildOne(tpl, D.ue((i * 9973 + 17) >>> 0));
  } catch (e) {
    dung(tpl.id, "sinh test " + e.message);
  }
  const tests = [];
  b.samples.forEach(function (m) { tests.push({ input: m.input, output: m.output }); });
  b.subtasks.forEach(function (st) {
    if (!st.tests || st.tests.length !== 4) dung(tpl.id, st.label + " không đủ test");
    st.tests.forEach(function (t) {
      token(t.input).forEach(function (x) { if (x.charAt(0) === "-") dung(tpl.id, "test âm " + x); });
      tests.push({ input: t.input, output: t.output });
    });
  });
  cases.push({ id: b.id, python: b.python, tests: tests });
});

const le = tk.bai - (kieu.so || 0);
const lines = [];
lines.push("bai " + tk.bai);
lines.push("chu " + chuMin + " " + (Math.round(chuTong / tk.bai * 10) / 10) + " " + chuMax);
lines.push("nhom trung 0");
lines.push("khong phai mot so " + le);
D.cats.forEach(function (c) {
  const o = tk.by[c.id];
  lines.push(c.id + " de " + o.de + " tb " + o.tb + " nc " + o.nc + " tong " + o.tong);
});
Object.keys(kieu).sort().forEach(function (k) { lines.push("kieu " + k + " " + kieu[k]); });
lines.push("word " + (wordOk ? "ok" : "loi"));
lines.push("loi " + loi.length);
lines.push("test " + cases.reduce(function (a, b) { return a + b.tests.length; }, 0));
const bao = lines.join("\n");
writeFile("/tmp/bao-cao-a1.txt", bao);
writeFile("/tmp/a1-tests.json", JSON.stringify(cases));
print(bao);
if (loi.length) quit(1);
