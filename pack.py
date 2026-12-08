#!/usr/bin/env python3
"""Đóng gói một file HTML mở được khi nhấp đúp, và file zip offline."""
import base64
import json
import os
import zipfile
from datetime import datetime

ROOT = os.path.dirname(os.path.abspath(__file__))

def read(path):
    with open(os.path.join(ROOT, path), "r", encoding="utf-8") as f:
        return f.read()

def readb(path):
    with open(os.path.join(ROOT, path), "rb") as f:
        return f.read()

def data_uri(path, mime):
    return "data:%s;base64,%s" % (mime, base64.b64encode(readb(path)).decode("ascii"))

def safe(text):
    return text.replace("</", "<\\/")

def main():
    logo = data_uri("assets/logo.png", "image/png")
    qr = data_uri("assets/qr-truong.png", "image/png")
    css = safe(read("src/style.css"))
    html = read("index.html")
    html = html.replace('<link rel="icon" href="assets/logo.png">', '<link rel="icon" href="%s">' % logo)
    html = html.replace('<link rel="stylesheet" href="src/style.css">', "<style>%s</style>" % css)
    html = html.replace('src="assets/logo.png"', 'src="%s"' % logo)
    html = html.replace('src="assets/qr-truong.png"', 'src="%s"' % qr)
    scripts = [
        "vendor/scratch-vm.js",
        "src/zip.js",
        "src/engine.js",
        "src/docx.js",
        "src/scratch.js",
    ]
    block = []
    for name in scripts:
        block.append("<script>\n%s\n</script>" % safe(read(name)))
    embed = {
        "workerSource": read("pyodide/worker.js"),
        "pyodideJs": read("pyodide/pyodide.js"),
        "asmJs": read("pyodide/pyodide.asm.js"),
        "wasmB64": base64.b64encode(readb("pyodide/pyodide.asm.wasm")).decode("ascii"),
        "stdlibB64": base64.b64encode(readb("pyodide/python_stdlib.zip")).decode("ascii"),
        "lockText": read("pyodide/pyodide-lock.json"),
    }
    block.append("<script>\nglobalThis.SOAN_EMBED = %s;\n</script>" % safe(json.dumps(embed, ensure_ascii=False)))
    block.append("<script>\n%s\n</script>" % safe(read("src/app.js")))
    start = html.find('<script src="vendor/scratch-vm.js">')
    if start < 0:
        raise SystemExit("Không thấy cụm script trong index.html")
    html = html[:start] + "\n".join(block) + "\n</body>\n</html>\n"
    out = os.path.join(ROOT, "Soan-de-A1.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)
    print("html", os.path.getsize(out))

    guide = """SOẠN ĐỀ TIN HỌC TRẺ BẢNG A1
Trường Tiểu học Huỳnh Ngọc Huệ
Tác giả: Lê Bảo Tú — Giáo viên Tin học

Cách mở khi không có mạng:
1. Giải nén cả thư mục này.
2. Nhấp đúp file Soan-de-A1.html.
3. Giữ nguyên thư mục pyodide nằm cạnh file HTML.
4. Bấm Bắt đầu, rồi bấm Tạo đề mới.

Python chấm được nhờ Pyodide đã nhúng trong file HTML.
Scratch chấm được nhờ scratch-vm đã nhúng trong file HTML.
Mỗi test tối đa 2 giây. Bấm Dừng nếu cần dừng giữa chừng.
"""
    zpath = os.path.join(ROOT, "Soan-de-A1-offline.zip")
    when = datetime.now()
    with zipfile.ZipFile(zpath, "w", compression=zipfile.ZIP_DEFLATED) as z:
        def add(arc, data):
            info = zipfile.ZipInfo(arc, date_time=when.timetuple()[:6])
            info.flag_bits |= 0x800
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, data)
        add("Soan-de-A1.html", html.encode("utf-8"))
        add("HUONG-DAN.txt", guide.encode("utf-8"))
        for name in ["pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json", "worker.js"]:
            add("pyodide/" + name, readb("pyodide/" + name))
    print("zip", os.path.getsize(zpath))

if __name__ == "__main__":
    main()
