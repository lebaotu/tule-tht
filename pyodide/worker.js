/* Worker chấm Python. Mỗi test tối đa do trang chủ đặt; vòng lặp vô hạn bị cắt bằng cách hủy worker. */
let pyodidePromise = null;
const files = Object.create(null);

function boot() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      if (files.asmText) (0, eval)(files.asmText);
      else if (files.asmJs) importScripts(files.asmJs);
      if (files.pyodideText) (0, eval)(files.pyodideText);
      else if (files.pyodideJs) importScripts(files.pyodideJs);
      else importScripts(new URL("./pyodide.js", self.location.href).href);
      const indexURL = files.indexURL || new URL("./", self.location.href).href;
      return loadPyodide({ indexURL });
    })();
  }
  return pyodidePromise;
}

self.onmessage = async (ev) => {
  const msg = ev.data || {};
  if (msg.type === "mount") {
    files.pyodideJs = msg.pyodideJs || "";
    files.pyodideText = msg.pyodideText || "";
    files.asmJs = msg.asmJs || "";
    files.asmText = msg.asmText || "";
    files.indexURL = msg.indexURL || "";
    if (msg.fetchMap) {
      const orig = self.fetch.bind(self);
      self.fetch = async (url, opts) => {
        const name = String(url).split("?")[0].split("/").pop();
        if (msg.fetchMap[name]) {
          const bin = msg.fetchMap[name];
          const buf = bin instanceof ArrayBuffer ? bin : bin.buffer;
          const type = name.endsWith(".wasm") ? "application/wasm" : "application/octet-stream";
          return new Response(buf, { status: 200, headers: { "Content-Type": type } });
        }
        if (name === "pyodide-lock.json" && msg.lockText) {
          return new Response(msg.lockText, { status: 200, headers: { "Content-Type": "application/json" } });
        }
        return orig(url, opts);
      };
    }
    try {
      await boot();
      self.postMessage({ type: "ready" });
    } catch (err) {
      self.postMessage({ type: "boot-error", error: String(err && err.message ? err.message : err) });
    }
    return;
  }
  if (msg.type !== "run") return;
  try {
    const py = await boot();
    py.globals.set("__bai_code", msg.code || "");
    py.globals.set("__bai_in", msg.input || "");
    const output = py.runPython(`
import sys
from io import StringIO
_in, _out, _err = sys.stdin, sys.stdout, sys.stderr
sys.stdin = StringIO(__bai_in)
sys.stdout = StringIO()
sys.stderr = StringIO()
_ns = {"__name__": "__main__"}
_errtxt = ""
try:
    exec(compile(__bai_code, "<bai>", "exec"), _ns, _ns)
except Exception as _ex:
    _errtxt = type(_ex).__name__ + ": " + str(_ex)
_printed = sys.stdout.getvalue()
sys.stdin, sys.stdout, sys.stderr = _in, _out, _err
_printed if not _errtxt else (_printed + ("\\n" if _printed and not _printed.endswith("\\n") else "") + _errtxt)
`);
    self.postMessage({ type: "result", id: msg.id, output: String(output) });
  } catch (err) {
    self.postMessage({ type: "result", id: msg.id, error: String(err && err.message ? err.message : err) });
  }
};
