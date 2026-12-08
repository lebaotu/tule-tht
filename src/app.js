/* Giao diện soạn đề, làm bài và chấm. Mỗi test tối đa 2 giây. */
(function () {
  const TEST_MS = 2000;
  const $ = (id) => document.getElementById(id);
  let exam = null;
  let pyText = [];
  let sb3Buf = [];
  let sb3Name = [];
  let lang = [];
  let stopFlag = false;
  let grading = false;
  let pyWorker = null;
  let pyReady = null;
  let pySeq = 0;
  let pyFinish = null;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[c]));
  }
  function saveFile(name, data, type) {
    const blob = data instanceof Blob ? data : new Blob([data], { type: type || "application/octet-stream" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  function same(got, expected) {
    return SoanDe.C(got) === SoanDe.C(expected);
  }
  function statusText(res) {
    if (res.status === "timeout") return "Hết 2 giây";
    if (res.status === "stop") return "Đã dừng";
    if (res.status === "error") return res.error || "Lỗi";
    return "";
  }

  function fillSelects() {
    $("diff").innerHTML = SoanDe.fe.map((d) => `<option value="${d.id}">${esc(d.label)} — ${esc(d.hint)}</option>`).join("");
    $("khung").innerHTML = SoanDe.pe.map((d) => `<option value="${d.id}">${esc(d.label)} · ${d.minutes} phút</option>`).join("");
    $("khung").value = "thanhpho";
  }
  function syncStale() {
    const stale = exam && ($("diff").value !== exam.diff || $("khung").value !== exam.khung);
    $("stale").hidden = !stale;
  }
  function newSeed() {
    const t = (Date.now() ^ Math.floor(Math.random() * 4294967295)) >>> 0;
    return t || 1;
  }

  function paint(pre, src) {
    pre.textContent = "";
    const re = /(#.*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(?:def|return|if|elif|else|for|while|in|and|or|not|True|False|None|print|input|int|str|range|len|min|max|abs|break|continue)\b|\b\d+\b/g;
    let last = 0;
    let m;
    const add = (text, cls) => {
      if (!text) return;
      const node = document.createTextNode(text);
      if (!cls) pre.appendChild(node);
      else {
        const span = document.createElement("span");
        span.className = cls;
        span.appendChild(node);
        pre.appendChild(span);
      }
    };
    while ((m = re.exec(src))) {
      add(src.slice(last, m.index), "");
      const cls = m[1] ? "tok-c" : m[2] ? "tok-s" : /^\d/.test(m[0]) ? "tok-n" : "tok-k";
      add(m[0], cls);
      last = m.index + m[0].length;
    }
    add(src.slice(last), "");
    if (!src.endsWith("\n")) pre.appendChild(document.createTextNode("\n"));
  }

  function clearGrade(i) {
    const badge = document.querySelector(`[data-badge="${i}"]`);
    if (badge) badge.remove();
    const box = document.querySelector(`[data-result="${i}"]`);
    if (box && box.dataset.graded === "1") {
      box.dataset.graded = "0";
      box.innerHTML = "";
    }
  }

  function render() {
    const diffName = (SoanDe.fe.find((d) => d.id === exam.diff) || {}).label || exam.diff;
    const khung = SoanDe.pe.find((d) => d.id === exam.khung) || {};
    $("meta").innerHTML = [
      `<span class="chip">Mã đề ${esc(exam.id)}</span>`,
      `<span class="chip soft">${esc(diffName)}</span>`,
      `<span class="chip soft">${esc(khung.label || "")} · ${exam.minutes} phút</span>`,
      `<span class="chip soft">Tổng ${SoanDe.T(exam.total)} điểm</span>`
    ].join("");
    $("overview").innerHTML = exam.problems.map((p) =>
      `<tr><td>Bài ${p.index}</td><td>${esc(p.title)}</td><td>${esc(p.fileStem)}.*</td><td>2 giây</td><td>${SoanDe.T(p.points)}</td></tr>`
    ).join("");
    $("cards").innerHTML = exam.problems.map((p) =>
      `<article class="ocard"><b>Bài ${p.index}. ${esc(p.title)}</b><div>Tệp ${esc(p.fileStem)}.* · 2 giây · ${SoanDe.T(p.points)} điểm</div></article>`
    ).join("");
    $("overviewPanel").hidden = false;
    $("problems").innerHTML = exam.problems.map((p, i) => problemHtml(p, i)).join("");
    exam.problems.forEach((p, i) => bindProblem(p, i));
    syncStale();
  }

  function limitNote(p) {
    if (!exam || exam.diff !== "nc") return "";
    const note = {
      capSo: "Với N cỡ 10^12, Scratch làm tròn số nên có thể mất điểm ở subtest cuối. Bài đó nên làm và chấm bằng Python.",
      haiTich: "Khi tích lớn hơn 9 007 199 254 740 992, Scratch không giữ đủ chữ số. Subtest cuối nên làm bằng Python.",
      denLed: "Khi số đèn m × n rất lớn, Scratch không tính đủ chính xác. Subtest cuối nên làm bằng Python."
    }[p.family];
    return note ? `<p class="subline">${esc(note)}</p>` : "";
  }
  function problemHtml(p, i) {
    const samples = (p.samples || []).map((s, n) => `
      <div class="example">
        <h4>Ví dụ ${n + 1}</h4>
        <div><b>Dữ liệu vào</b></div>
        <pre>${esc(s.input)}</pre>
        <div><b>Kết quả</b></div>
        <pre>${esc(s.output)}</pre>
        <div>${esc(s.explain || "")}</div>
      </div>`).join("");
    const subs = (p.subtasks || []).map((st) =>
      `<div class="subline"><b>${esc(st.label)}</b> · ${st.percent}% số điểm · ${esc(st.note)} · ${st.tests.length} test</div>`
    ).join("");
    const blocks = (p.scratch || []).map((b) => `<div class="block ${esc(b.k)}">${esc(b.t)}</div>`).join("");
    return `
      <article class="panel problem" id="bai-${i}">
        <h3>Bài ${p.index}. ${esc(p.title)} <span style="font-weight:600;color:#526074">(${SoanDe.T(p.points)} điểm)</span></h3>
        <div class="story">${(p.story || []).map((t) => `<p>${esc(t)}</p>`).join("")}</div>
        <div class="spec">
          <div><h4>Dữ liệu vào</h4><div>${esc(p.inputSpec || "")}</div></div>
          <div><h4>Kết quả</h4><div>${esc(p.outputSpec || "")}</div></div>
        </div>
        ${(p.constraints || []).map((c) => `<div class="subline">${esc(c)}</div>`).join("")}
        ${samples}
        ${subs}
        <div class="tabs noprint">
          <button class="tab on" type="button" data-lang="py" data-i="${i}">Python</button>
          <button class="tab" type="button" data-lang="sb" data-i="${i}">Scratch</button>
        </div>
        <div data-pane="py" data-i="${i}">
          <div class="codebox">
            <pre class="gutter" data-gutter="${i}">1</pre>
            <div class="codewrap">
              <pre class="paint" data-paint="${i}"></pre>
              <textarea data-code="${i}" spellcheck="false" aria-label="Mã Python bài ${p.index}"></textarea>
            </div>
          </div>
        </div>
        <div data-pane="sb" data-i="${i}" hidden>
          <label class="filebtn fileline">Tải file .sb3
            <input data-file="${i}" type="file" accept=".sb3,application/octet-stream" hidden>
          </label>
          <div class="fileline" data-fname="${i}">Chưa có file Scratch. Khối “hỏi và chờ” nhận dữ liệu vào, khối “nói” ghi kết quả.</div>
        </div>
        <div class="rowbtns noprint">
          <button class="btn secondary" type="button" data-act="try" data-i="${i}">Chạy thử</button>
          <button class="btn" type="button" data-act="sub" data-i="${i}">Chấm subtest</button>
          <button class="btn ghost" type="button" data-act="ans" data-i="${i}">Xem đáp án</button>
          <button class="btn ghost" type="button" data-act="sb3" data-i="${i}">Tải đáp án .sb3</button>
        </div>
        <div class="result" data-result="${i}"></div>
        <div class="answer" data-answer="${i}">
          <h4>Cách làm</h4>
          <p>${esc(p.idea || "")}</p>
          <h4>Python</h4>
          <pre class="mono">${esc(p.python || "")}</pre>
          <h4>Scratch — bắt đầu bằng khối “Khi bấm cờ xanh”</h4>
          <div class="blocks">${blocks}</div>
          ${limitNote(p)}
        </div>
      </article>`;
  }

  function syncEditor(i) {
    const ta = document.querySelector(`[data-code="${i}"]`);
    const paintEl = document.querySelector(`[data-paint="${i}"]`);
    const gutter = document.querySelector(`[data-gutter="${i}"]`);
    const n = ta.value.split("\n").length;
    gutter.textContent = Array.from({ length: n }, (_, k) => String(k + 1)).join("\n");
    paint(paintEl, ta.value);
  }
  function bindProblem(p, i) {
    const ta = document.querySelector(`[data-code="${i}"]`);
    ta.value = pyText[i] || p.starter || "";
    pyText[i] = ta.value;
    syncEditor(i);
    ta.addEventListener("input", () => {
      pyText[i] = ta.value;
      syncEditor(i);
      clearGrade(i);
    });
    ta.addEventListener("scroll", () => {
      const paintEl = document.querySelector(`[data-paint="${i}"]`);
      paintEl.scrollTop = ta.scrollTop;
      paintEl.scrollLeft = ta.scrollLeft;
    });
    document.querySelectorAll(`.tab[data-i="${i}"]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        lang[i] = btn.dataset.lang;
        document.querySelectorAll(`.tab[data-i="${i}"]`).forEach((b) => b.classList.toggle("on", b === btn));
        document.querySelector(`[data-pane="py"][data-i="${i}"]`).hidden = lang[i] !== "py";
        document.querySelector(`[data-pane="sb"][data-i="${i}"]`).hidden = lang[i] !== "sb";
        clearGrade(i);
      });
    });
    document.querySelector(`[data-file="${i}"]`).addEventListener("change", async (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      sb3Buf[i] = await file.arrayBuffer();
      sb3Name[i] = file.name;
      document.querySelector(`[data-fname="${i}"]`).textContent = "Đã chọn " + file.name;
      clearGrade(i);
    });
    document.querySelectorAll(`[data-act][data-i="${i}"]`).forEach((btn) => {
      btn.addEventListener("click", () => onAction(btn.dataset.act, i));
    });
    lang[i] = lang[i] || "py";
  }

  function createExam() {
    const seed = newSeed();
    exam = SoanDe.He({ seed: seed, diff: $("diff").value, khung: $("khung").value });
    pyText = exam.problems.map((p) => p.starter || "");
    sb3Buf = exam.problems.map(() => null);
    sb3Name = exam.problems.map(() => "");
    lang = exam.problems.map(() => "py");
    render();
  }

  function b64ToBuf(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
  }
  function ensurePy() {
    if (pyReady) return pyReady;
    pyReady = new Promise((resolve, reject) => {
      const embed = globalThis.SOAN_EMBED;
      const url = embed
        ? URL.createObjectURL(new Blob([embed.workerSource], { type: "text/javascript" }))
        : "pyodide/worker.js";
      pyWorker = new Worker(url);
      const timer = setTimeout(() => reject(new Error("Không tải được Pyodide.")), 60000);
      pyWorker.onmessage = (ev) => {
        const msg = ev.data || {};
        if (msg.type === "ready") { clearTimeout(timer); resolve(); }
        if (msg.type === "boot-error") { clearTimeout(timer); reject(new Error(msg.error || "Pyodide")); }
        if (msg.type === "result" && pyFinish) pyFinish(msg);
      };
      const mount = { type: "mount" };
      if (embed) {
        mount.pyodideText = embed.pyodideJs;
        mount.asmText = embed.asmJs;
        mount.indexURL = "https://pyodide.local/";
        mount.lockText = embed.lockText;
        mount.fetchMap = {
          "pyodide.asm.wasm": b64ToBuf(embed.wasmB64),
          "python_stdlib.zip": b64ToBuf(embed.stdlibB64)
        };
      }
      pyWorker.postMessage(mount);
    }).catch((err) => {
      pyWorker = null;
      pyReady = null;
      throw err;
    });
    return pyReady;
  }
  function runPy(code, input) {
    return new Promise((resolve) => {
      ensurePy().then(() => {
        if (stopFlag || !pyWorker) { resolve({ status: "stop", output: "" }); return; }
        const id = ++pySeq;
        let done = false;
        const finish = (res) => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          if (pyFinish && pyFinish.id === id) pyFinish = null;
          resolve(res);
        };
        const timer = setTimeout(() => {
          if (pyWorker) { pyWorker.terminate(); pyWorker = null; pyReady = null; }
          finish({ status: "timeout", output: "" });
        }, TEST_MS);
        pyFinish = (msg) => {
          if (msg.id !== id) return;
          pyFinish.id = id;
          if (msg.stop) finish({ status: "stop", output: "" });
          else if (msg.error) finish({ status: "error", output: "", error: msg.error });
          else finish({ status: "ok", output: msg.output || "" });
        };
        pyFinish.id = id;
        pyWorker.postMessage({ type: "run", id: id, code: code, input: input });
      }).catch((err) => resolve({ status: "error", output: "", error: err.message }));
    });
  }
  async function runOne(i, input) {
    if (stopFlag) return { status: "stop", output: "" };
    const p = exam.problems[i];
    if ((lang[i] || "py") === "sb") {
      if (!sb3Buf[i]) return { status: "error", output: "", error: "Hãy tải file .sb3 trước khi chấm." };
      return SoanScratch.run(sb3Buf[i], input, TEST_MS, () => stopFlag);
    }
    return runPy(pyText[i] || "", input);
  }

  function rowsHtml(rows, tail) {
    const body = rows.map((r) => {
      const mark = r.ok ? `<span class="ok">Đúng</span>` : `<span class="no">Sai</span>`;
      const extra = r.note ? ` · ${esc(r.note)}` : "";
      return `<div>${esc(r.name)}: ${mark}${extra}</div>`;
    }).join("");
    return body + (tail || "");
  }
  function setBusy(text) {
    $("busy").hidden = !text;
    if (text) $("busyText").textContent = text;
    $("gradeAll").disabled = !!text;
  }
  function stopNow() {
    stopFlag = true;
    if (pyFinish && pyFinish.id) pyFinish({ id: pyFinish.id, stop: true });
    if (pyWorker) { pyWorker.terminate(); pyWorker = null; pyReady = null; }
  }

  async function gradeTests(i, tests, label) {
    const rows = [];
    for (let k = 0; k < tests.length; k++) {
      if (stopFlag) { rows.push({ name: tests[k].name, ok: false, note: "Đã dừng" }); continue; }
      setBusy(`${label} · ${tests[k].name}`);
      const res = await runOne(i, tests[k].input);
      const ok = res.status === "ok" && same(res.output, tests[k].output);
      const note = ok ? "" : (statusText(res) || ("ra “" + SoanDe.C(res.output).slice(0, 80) + "”"));
      rows.push({ name: tests[k].name, ok: ok, note: note, sub: tests[k].sub });
    }
    return rows;
  }

  async function onTry(i) {
    if (grading) return;
    grading = true;
    stopFlag = false;
    const p = exam.problems[i];
    const tests = p.samples.map((s, n) => ({ name: "Ví dụ " + (n + 1), input: s.input, output: s.output }));
    const rows = await gradeTests(i, tests, "Bài " + p.index + " · chạy thử");
    clearGrade(i);
    const box = document.querySelector(`[data-result="${i}"]`);
    box.dataset.graded = "0";
    box.innerHTML = rowsHtml(rows, "<div>Chạy thử không ghi nhãn đã chấm.</div>");
    grading = false;
    setBusy("");
  }
  async function onSub(i) {
    if (grading) return;
    grading = true;
    stopFlag = false;
    const p = exam.problems[i];
    const tests = [];
    p.subtasks.forEach((st) => st.tests.forEach((t, n) => {
      tests.push({ name: st.label + " · test " + (n + 1), input: t.input, output: t.output, sub: st.label, percent: st.percent });
    }));
    const rows = await gradeTests(i, tests, "Bài " + p.index);
    showScore(i, rows, true);
    grading = false;
    setBusy("");
  }
  function showScore(i, rows, mark) {
    const p = exam.problems[i];
    let total = 0;
    const parts = p.subtasks.map((st) => {
      const mine = rows.filter((r) => r.sub === st.label);
      const correct = mine.filter((r) => r.ok).length;
      const pts = mine.length ? (correct / mine.length) * (st.percent / 100) * p.points : 0;
      total += pts;
      return `<div><b>${esc(st.label)}</b>: ${correct}/${mine.length} · ${SoanDe.T(pts)} điểm</div>`;
    }).join("");
    const box = document.querySelector(`[data-result="${i}"]`);
    box.dataset.graded = mark ? "1" : "0";
    box.innerHTML = rowsHtml(rows, parts + `<div><b>Điểm bài ${p.index}: ${SoanDe.T(total)} / ${SoanDe.T(p.points)}</b></div>`);
    if (mark) {
      const h = document.querySelector(`#bai-${i} h3`);
      let badge = h.querySelector("[data-badge]");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "badge";
        badge.dataset.badge = String(i);
        h.appendChild(badge);
      }
      badge.textContent = "Đã chấm";
    }
    return total;
  }
  async function onAll() {
    if (!exam || grading) return;
    grading = true;
    stopFlag = false;
    let sum = 0;
    for (let i = 0; i < exam.problems.length; i++) {
      if (stopFlag) break;
      const p = exam.problems[i];
      const tests = [];
      p.subtasks.forEach((st) => st.tests.forEach((t, n) => {
        tests.push({ name: st.label + " · test " + (n + 1), input: t.input, output: t.output, sub: st.label, percent: st.percent });
      }));
      const rows = await gradeTests(i, tests, "Bài " + p.index);
      sum += showScore(i, rows, true);
    }
    const box = document.querySelector(`[data-result="${exam.problems.length - 1}"]`);
    if (box) box.insertAdjacentHTML("beforeend", `<div><b>Tổng điểm cả đề: ${SoanDe.T(sum)} / ${SoanDe.T(exam.total)}</b></div>`);
    grading = false;
    setBusy("");
  }
  function onAnswer(i) {
    const box = document.querySelector(`[data-answer="${i}"]`);
    const open = box.classList.toggle("show");
    document.querySelector(`[data-act="ans"][data-i="${i}"]`).textContent = open ? "Ẩn đáp án" : "Xem đáp án";
  }
  function onSb3(i) {
    try {
      const bytes = SoanScratch.project(exam.problems[i]);
      saveFile(exam.problems[i].fileStem + "-dapan.sb3", bytes, "application/octet-stream");
    } catch (err) {
      const box = document.querySelector(`[data-result="${i}"]`);
      box.innerHTML = `<div class="no">Chưa xuất được đáp án Scratch: ${esc(err.message)}</div>`;
    }
  }
  function onAction(act, i) {
    if (act === "try") onTry(i);
    else if (act === "sub") onSub(i);
    else if (act === "ans") onAnswer(i);
    else if (act === "sb3") onSb3(i);
  }
  function downloadWord() {
    if (!exam) return;
    const bytes = SoanDocx.build(exam);
    saveFile("De-" + exam.id + ".docx", bytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
  }
  function downloadZip() {
    if (!exam) return;
    const files = [];
    exam.problems.forEach((p) => {
      p.subtasks.forEach((st, si) => {
        const folder = p.fileStem + "/Subtest" + (si + 1);
        st.tests.forEach((t, n) => {
          const id = String(n + 1).padStart(2, "0");
          const out = /\n$/.test(t.output) ? t.output : t.output + "\n";
          files.push({ name: folder + "/" + id + ".in", data: t.input });
          files.push({ name: folder + "/" + id + ".out", data: out });
        });
      });
    });
    saveFile("Bo-test-" + exam.id + ".zip", SoanZip.zip(files, new Date()), "application/zip");
  }

  function boot() {
    fillSelects();
    $("diff").addEventListener("change", syncStale);
    $("khung").addEventListener("change", syncStale);
    $("newBtn").addEventListener("click", createExam);
    $("gradeAll").addEventListener("click", onAll);
    $("stopBtn").addEventListener("click", stopNow);
    $("wordBtn").addEventListener("click", downloadWord);
    $("pdfBtn").addEventListener("click", () => window.print());
    $("zipBtn").addEventListener("click", downloadZip);
    $("startBtn").addEventListener("click", () => $("splash").classList.add("hide"));
    if (globalThis.SOAN_EMBED && $("offlineLink")) $("offlineLink").hidden = true;
    globalThis.SOAN_APP = {
      createExam: createExam,
      TEST_MS: TEST_MS,
      getExam: function () { return exam; },
      setLang: function (i, value) { lang[i] = value; },
      setSb3: function (i, buf) { sb3Buf[i] = buf; lang[i] = "sb"; }
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
