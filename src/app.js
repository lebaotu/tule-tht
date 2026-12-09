/* Giao diện soạn đề và chấm Python. Mỗi test tối đa 2 giây. */
(function () {
  const TEST_MS = 2000;
  const HIST = "soan-de-a1-da-dung-v1";
  const THEME = "soan-de-a1-theme";
  const $ = (id) => document.getElementById(id);
  let exam = null;
  let pyText = [];
  let stopFlag = false;
  let grading = false;
  let pyWorker = null;
  let pyReady = null;
  let pySeq = 0;
  let pyFinish = null;
  let memUsed = [];

  const moonSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 0 0 21 14.5z"/></svg>';
  const sunSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/><path fill="currentColor" d="M11 2h2v3h-2zm0 17h2v3h-2zM2 11h3v2H2zm17 0h3v2h-3zM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4zM16.3 17.7l1.4-1.4 2.1 2.1-1.4 1.4zM18.4 4.2l1.4 1.4-2.1 2.1-1.4-1.4zM6.3 16.3l1.4 1.4-2.1 2.1-1.4-1.4z"/></svg>';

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
  function loadUsed() {
    try {
      const raw = localStorage.getItem(HIST);
      const arr = raw ? JSON.parse(raw) : [];
      if (Array.isArray(arr)) return arr.filter((x) => typeof x === "string");
    } catch (e) { /* trình duyệt chặn lưu */ }
    return memUsed.slice();
  }
  function saveUsed(list) {
    memUsed = list.slice();
    try { localStorage.setItem(HIST, JSON.stringify(memUsed)); } catch (e) { /* giữ trong phiên */ }
    paintUsed();
  }
  function paintUsed() {
    const all = SoanDe.tatCaId();
    const have = new Set(all);
    const n = loadUsed().filter((id) => have.has(id)).length;
    $("usedLine").textContent = "Đã dùng " + n + "/" + all.length + " bài";
  }
  function remember(ids) {
    const cur = loadUsed().filter((id) => ids.indexOf(id) < 0).concat(ids);
    saveUsed(cur);
  }
  function storyHtml(story) {
    if (Array.isArray(story)) return story.map((t) => `<p>${esc(t)}</p>`).join("");
    return `<p>${esc(story || "")}</p>`;
  }

  function paintTheme() {
    const toi = document.documentElement.getAttribute("data-theme") === "toi";
    const btn = $("themeBtn");
    btn.innerHTML = (toi ? sunSvg : moonSvg) + (toi ? "Sáng" : "Tối");
    btn.setAttribute("aria-label", toi ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối");
  }
  function toggleTheme() {
    const toi = document.documentElement.getAttribute("data-theme") === "toi";
    const next = toi ? "sang" : "toi";
    if (next === "toi") document.documentElement.setAttribute("data-theme", "toi");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem(THEME, next); } catch (e) { /* giữ trong phiên */ }
    paintTheme();
  }

  function fillSelects() {
    $("diff").innerHTML = SoanDe.fe.map((d) => `<option value="${d.id}">${esc(d.label)}</option>`).join("");
    $("khung").innerHTML = SoanDe.pe.map((d) => `<option value="${d.id}">${esc(d.label)} · ${d.minutes} phút</option>`).join("");
    $("khung").value = "thanhpho";
    const dangs = [`<option value="">Cả đề 4 bài</option>`].concat(
      SoanDe.cats.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`)
    );
    $("dang").innerHTML = dangs.join("");
    paintUsed();
  }
  function syncStale() {
    const dang = $("dang").value;
    const stale = exam && ($("diff").value !== exam.diff || $("khung").value !== exam.khung || dang !== (exam.dang || ""));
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
    const dangName = exam.dang ? (SoanDe.catOf(exam.dang).label) : "Cả đề 4 bài";
    $("meta").innerHTML = [
      `<span class="chip">Mã đề ${esc(exam.id)}</span>`,
      `<span class="chip soft">${esc(diffName)}</span>`,
      `<span class="chip soft">${esc(dangName)}</span>`,
      `<span class="chip soft">${esc(khung.label || "")} · ${exam.minutes} phút</span>`,
      `<span class="chip soft">Tổng ${SoanDe.T(exam.total)} điểm</span>`
    ].join("");
    $("overview").innerHTML = exam.problems.map((p) =>
      `<tr><td>Bài ${p.index}</td><td>${esc(p.title)}</td><td>${esc(p.catLabel)}</td><td>${esc(p.levelLabel)}</td><td>${esc(p.fileStem)}.PY</td><td>2 giây</td><td>${SoanDe.T(p.points)}</td></tr>`
    ).join("");
    $("cards").innerHTML = exam.problems.map((p) =>
      `<article class="ocard"><b>Bài ${p.index}. ${esc(p.title)} (${esc(p.fileStem)}.PY)</b><div>${esc(p.catLabel)} · ${esc(p.levelLabel)} · 2 giây · ${SoanDe.T(p.points)} điểm</div></article>`
    ).join("");
    $("overviewPanel").hidden = false;
    $("emptyHint").hidden = true;
    $("problems").innerHTML = exam.problems.map((p, i) => problemHtml(p, i)).join("");
    exam.problems.forEach((p, i) => bindProblem(p, i));
    syncStale();
  }

  function problemHtml(p, i) {
    const samples = (p.samples || []).map((s, n) => `
      <div class="example">
        <h4>Ví dụ ${n + 1}</h4>
        <div><b>Dữ liệu vào</b></div>
        <pre>${esc(s.input)}</pre>
        <div><b>Kết quả</b></div>
        <pre>${esc(s.output)}</pre>
        <div class="explain"><b>Giải thích.</b> ${esc(s.explain || "")}</div>
      </div>`).join("");
    const subs = (p.subtasks || []).map((st) =>
      `<div class="subline"><b>${esc(st.label)}</b> · ${st.percent}% số điểm · ${esc(st.note)} · ${st.tests.length} test</div>`
    ).join("");
    const gioi = (p.constraints || [])[0] || "";
    const rang = (p.constraints || [])[1] || p.rangBuoc || "";
    return `
      <article class="panel problem" id="bai-${i}">
        <div class="headrow">
          <h3>Bài ${p.index}. ${esc(p.title)} (${esc(p.fileStem)}.PY)</h3>
          <span class="chip">${esc(p.levelLabel)}</span>
          <span class="chip soft">${esc(p.catLabel)}</span>
          <span class="chip soft">${SoanDe.T(p.points)} điểm</span>
        </div>
        <div class="story">${storyHtml(p.story)}</div>
        <div class="yeu"><h4>Yêu cầu</h4><div>${esc(p.yeuCau || "")}</div></div>
        <div class="spec">
          <div><h4>Dữ liệu vào</h4><div>${esc(p.inputSpec || "")}</div></div>
          <div><h4>Kết quả</h4><div>${esc(p.outputSpec || "")}</div></div>
        </div>
        <div class="subline"><b>Giới hạn.</b> ${esc(gioi)}</div>
        <div class="subline"><b>Ràng buộc.</b> ${esc(rang)}</div>
        ${samples}
        ${subs}
        <div class="codebox">
          <pre class="gutter" data-gutter="${i}">1</pre>
          <div class="codewrap">
            <pre class="paint" data-paint="${i}"></pre>
            <textarea data-code="${i}" spellcheck="false" aria-label="Mã Python bài ${p.index}"></textarea>
          </div>
        </div>
        <div class="rowbtns noprint">
          <button class="btn secondary" type="button" data-act="try" data-i="${i}">Chạy thử</button>
          <button class="btn" type="button" data-act="sub" data-i="${i}">Chấm subtest</button>
          <button class="btn ghost" type="button" data-act="ans" data-i="${i}">Xem đáp án</button>
        </div>
        <div class="result" data-result="${i}"></div>
        <div class="answer" data-answer="${i}">
          <h4>Gợi ý cho giáo viên</h4>
          <p>${esc(p.idea || "")}</p>
          <h4>Đáp án Python</h4>
          <pre class="mono">${esc((p.dapAn && p.dapAn.python) || p.python || "")}</pre>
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
    document.querySelectorAll(`[data-act][data-i="${i}"]`).forEach((btn) => {
      btn.addEventListener("click", () => onAction(btn.dataset.act, i));
    });
  }

  function createExam() {
    const seed = newSeed();
    try {
      exam = SoanDe.He({
        seed: seed,
        diff: $("diff").value,
        khung: $("khung").value,
        dang: $("dang").value,
        used: loadUsed()
      });
    } catch (e) {
      window.alert(e.message || "Chưa tạo được đề");
      return;
    }
    remember(exam.usedIds);
    pyText = exam.problems.map((p) => p.starter || "");
    render();
    $("overviewPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function b64ToBuf(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
  }
  function loadPayload() {
    if (globalThis.SOAN_PYODIDE_PAYLOAD) return Promise.resolve(globalThis.SOAN_PYODIDE_PAYLOAD);
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "pyodide/payload.js";
      s.onload = () => {
        if (globalThis.SOAN_PYODIDE_PAYLOAD) resolve(globalThis.SOAN_PYODIDE_PAYLOAD);
        else reject(new Error("Không đọc được Pyodide."));
      };
      s.onerror = () => reject(new Error("Không tải được thư mục pyodide. Hãy giữ thư mục pyodide cạnh file HTML."));
      document.head.appendChild(s);
    });
  }
  function ensurePy() {
    if (pyReady) return pyReady;
    pyReady = new Promise((resolve, reject) => {
      const start = (embed) => {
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
      };
      if (globalThis.SOAN_EMBED || location.protocol !== "file:") start(globalThis.SOAN_EMBED || null);
      else loadPayload().then(start).catch(reject);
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
    return runPy(pyText[i] || "", input);
  }

  function rowsHtml(rows, tail) {
    const body = rows.map((r) => {
      const mark = r.ok ? `<span class="ok">Đúng</span>` : `<span class="no">Sai</span>`;
      const extra = r.note ? ` · ${esc(r.note)}` : "";
      return `<div class="line">${esc(r.name)}: ${mark}${extra}</div>`;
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
    const dung = rows.filter((r) => r.ok).length;
    const pct = rows.length ? Math.round(dung * 100 / rows.length) : 0;
    const tone = pct === 100 ? "ok" : pct === 0 ? "no" : "mid";
    box.innerHTML = `<div class="bar ${tone}"><span style="width:${pct}%"></span></div>` + rowsHtml(rows, "<div>Chạy thử không ghi nhãn đã chấm.</div>");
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
    const dung = rows.filter((r) => r.ok).length;
    const pct = rows.length ? Math.round(dung * 100 / rows.length) : 0;
    const tone = pct === 100 ? "ok" : pct === 0 ? "no" : "mid";
    const box = document.querySelector(`[data-result="${i}"]`);
    box.dataset.graded = mark ? "1" : "0";
    box.innerHTML = `<div class="bar ${tone}"><span style="width:${pct}%"></span></div>` + rowsHtml(rows, parts + `<div><b>Điểm bài ${p.index}: ${SoanDe.T(total)} / ${SoanDe.T(p.points)}</b></div>`);
    if (mark) {
      const h = document.querySelector(`#bai-${i} .headrow`);
      let badge = h.querySelector("[data-badge]");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "badge";
        badge.dataset.badge = String(i);
        h.appendChild(badge);
      }
      badge.textContent = dung + "/" + rows.length + " đúng";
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
  function onAction(act, i) {
    if (act === "try") onTry(i);
    else if (act === "sub") onSub(i);
    else if (act === "ans") onAnswer(i);
  }
  function downloadWord() {
    if (!exam || !globalThis.SoanDocx) return;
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
  function clearHist() {
    if (!window.confirm("Xóa lịch sử các bài đã ra?")) return;
    saveUsed([]);
  }

  function boot() {
    fillSelects();
    paintTheme();
    $("diff").addEventListener("change", syncStale);
    $("khung").addEventListener("change", syncStale);
    $("dang").addEventListener("change", syncStale);
    $("newBtn").addEventListener("click", createExam);
    $("gradeAll").addEventListener("click", onAll);
    $("stopBtn").addEventListener("click", stopNow);
    $("wordBtn").addEventListener("click", downloadWord);
    $("pdfBtn").addEventListener("click", () => window.print());
    $("zipBtn").addEventListener("click", downloadZip);
    $("clearHist").addEventListener("click", clearHist);
    $("themeBtn").addEventListener("click", toggleTheme);
    $("startBtn").addEventListener("click", () => $("splash").classList.add("hide"));
    if ((globalThis.SOAN_EMBED || globalThis.SOAN_PACKED) && $("offlineLink")) $("offlineLink").hidden = true;
    globalThis.SOAN_APP = {
      createExam: createExam,
      TEST_MS: TEST_MS,
      getExam: function () { return exam; }
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
