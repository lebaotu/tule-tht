#!/usr/bin/env python3
"""Sinh kho bài từ một nguồn Python, đối chiếu JavaScript, ghi src/kho."""
import ast
import copy
import importlib
import json
import os
import random
import re
import subprocess
import sys
import textwrap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dich import LoiDich, dich_js, tach_bai  # noqa: E402
import van  # noqa: E402

JSC = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"
CAM = [
    "công thức", "cong thuc", "nhân thẳng", "nhan thang", "không kịp", "khong kip",
    "vòng lặp", "vong lap", "cách nhanh", "cach nhanh", "nên nhân", "nen nhan",
]
ALPHA = "abcdefghijklmnopqrstuvwxyz"
CATS = [
    "sohoc", "chiahet", "doisong", "ngaygio", "dayso", "xau",
    "dem", "mophong", "thamlam", "luoi", "sapxep", "trochoi",
]


class LoiBai(Exception):
    pass


def dem_chu(s):
    return van.dem_chu(s)


def so_cau(s):
    return van.so_cau(s)


def js_str(s):
    return json.dumps(s, ensure_ascii=False)


def loc_am(text, cho_am):
    for tok in re.findall(r"-?\d+", text):
        if tok.startswith("-") and not (cho_am and tok == "-1"):
            return tok
    return ""


def het_so(text):
    return re.findall(r"-?\d+", text)


def chuan_out(tra, got):
    if tra == "yn":
        return "YES" if got else "NO"
    if tra in ("nhieu", "hang"):
        return " ".join(str(x) for x in got)
    if tra == "dong":
        return "\n".join(str(x) for x in got)
    return str(got)


def ham_py(src):
    ns = {}
    exec(textwrap.dedent(src), ns, ns)
    return ns["solve"]


def goi(fn, obj, names):
    # Bản sao để lời giải sắp xếp tại chỗ không làm đổi ví dụ.
    return fn(*[copy.deepcopy(obj[n]) for n in names])


def ten_ham(src):
    cay = ast.parse(textwrap.dedent(src))
    fn = cay.body[0]
    return [a.arg for a in fn.args.args]


def van_tay(s):
    s = re.sub(r"/\*[\s\S]*?\*/", " ", s)
    s = re.sub(r"(^|[^\\])//.*$", r"\1 ", s, flags=re.M)
    s = re.sub(r'"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'', "STR", s)
    s = re.sub(r"\b\d+n\b", "0n", s)
    s = re.sub(r"\b\d+\b", "0", s)
    decl = re.findall(r"\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)", s)
    head = re.search(r"function\s*\(([^)]*)\)", s)
    if head and head.group(1).strip():
        for x in head.group(1).split(","):
            t = x.strip()
            if t and t not in decl:
                decl.append(t)
    have = set(decl)
    mp = {}
    k = 0

    def doi(m):
        nonlocal k
        vid = m.group(0)
        if vid not in have:
            return vid
        if vid not in mp:
            k += 1
            mp[vid] = "v" + str(k)
        return mp[vid]

    s = re.sub(r"\b[A-Za-z_$][\w$]*\b", doi, s)
    s = re.sub(r"\s+", "", s)
    return s


KHUNG = [
    "{luc}, {noi} đông hơn thường lệ. {nv} cùng {lop} đang {viec}.",
    "Nhân dịp {dip}, {lop} nhận một việc ở {noi}. Bạn {nv} xung phong {viec}.",
    "Sáng nay {noi} thoang thoảng mùi giấy mới. {nv} mở vở, cùng {lop} {viec}.",
    "Cô giáo kéo bảng ở {noi} và gọi {nv}. {lop} im lặng để nghe cách {viec}.",
    "Sau tiết chào cờ, {lop} kéo ra {noi}. {nv} cầm phấn, bắt đầu {viec}.",
    "{nv} đến {noi} từ sớm, xếp sẵn đồ dùng. Khi {lop} vào đủ, cả nhóm {viec}.",
    "Trên bàn ở {noi} có một tờ giấy ghi quy tắc. {nv} đọc to cho {lop} rồi cùng {viec}.",
    "Buổi sinh hoạt ở {noi} vừa kết thúc. {lop} ở lại, nhờ {nv} {viec}.",
    "Gió nhẹ ngoài {noi}. {nv} trải các mảnh giấy xuống đất và {lop} cùng {viec}.",
    "Trong {noi}, tiếng cười còn vang. {nv} vỗ tay ra hiệu, {lop} bắt đầu {viec}.",
    "Thầy tổng phụ trách ghé {noi} đúng lúc {lop} đang rối. Thầy nhờ {nv} {viec}.",
    "Cuối buổi ở {noi}, {lop} còn một việc chưa xong. {nv} ngồi xuống và {viec}.",
    "{lop} tổ chức trò chơi nhỏ tại {noi}. Phần của {nv} là {viec}.",
    "Một hộp đồ được chuyển tới {noi}. {nv} mở nắp, mời {lop} cùng {viec}.",
    "Trên sân khấu {noi}, {lop} đang tập một tiết mục. {nv} phụ trách {viec}.",
    "Mưa lất phất ngoài cửa, {lop} ở lại {noi}. {nv} đề nghị cả lớp {viec}.",
]


# Mệnh đề thêm vào câu bối cảnh, mỗi dòng một độ dài, không có dấu chấm.
_MENH = """
thật kỹ
cho thật kỹ
cho thật rõ ràng
để không ai nghe nhầm
để cả lớp cùng nắm được
nên cô đọc lại thật chậm rãi
nên cả tổ ngồi nghe thêm một lượt
và cô nhắc mọi người ghi vào vở
và không ai được bỏ sót một ý nhỏ
nên cô dừng lại giảng thêm một lượt nữa
nên cả lớp mở vở chép lại cho khỏi quên
và thầy nhắc các bạn đi chậm từng bước một
và ai cũng gật đầu khi đã hiểu đúng quy tắc rồi
nên tổ trưởng nhắc lại để bạn nào đến muộn cũng theo kịp
nên cô đưa thêm một ví dụ nhỏ trên bảng cho dễ hình dung
và các bạn lần lượt nhắc lại quy tắc trước khi bắt tay vào làm
nên cả lớp thống nhất cách hiểu trước khi ghi kết quả vào phiếu
và cô đi một vòng xem bạn nào còn thắc mắc ở chỗ nào trong bài
nên thầy để thêm vài phút cho các bạn đọc kỹ lại từng dòng trên giấy
và không khí trở nên chăm chú hẳn khi quy tắc vừa được nói xong
nên cô yêu cầu mỗi bạn nói lại một ý chính bằng lời của chính mình
và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước
nên thầy khoanh những chỗ dễ nhầm để các bạn khỏi tính lệch kết quả
và mọi người im lặng một chút để nhớ đúng điều kiện rồi mới làm tiếp
nên cô cho các bạn xem lại tờ giấy quy tắc thêm một lần cuối cùng
và lớp phó ghi tóm tắt lên góc bảng để bạn ngồi xa vẫn đọc rõ
nên cả nhóm kiểm tra chéo cách hiểu với bạn bên cạnh trước khi tính
và thầy nói chậm từng chữ để số liệu trong quy tắc không bị nghe sai
nên cô dừng hẳn việc khác và chỉ tập trung vào đúng quy tắc của bài này
rồi cả lớp đọc nhẩm lại một lần nữa cho từng điều kiện nằm đúng chỗ của nó
và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ
nên thầy viết to các mốc quan trọng lên bảng rồi mới để các bạn bắt đầu tính
rồi cô mời cả tổ nhắc lại thành tiếng cho bạn nào ngồi xa vẫn nghe cho kịp
và các bạn chép quy tắc vào mép vở trước khi cầm bút tính thử một phép nhỏ
nên cô kể chậm lại từ đầu để những bạn vừa chạy vào lớp vẫn nắm được việc
và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp
rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý
và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay
nên thầy cho thêm một phút yên lặng để mỗi bạn tự nhẩm lại quy tắc vừa được nghe
rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn
và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu
nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng
rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc
và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất
""".strip().split("\n")
MENH = {}
for _dong in _MENH:
    _dong = _dong.strip()
    if _dong:
        MENH.setdefault(dem_chu(_dong), []).append(_dong)


def cau_chuyen(stt, p):
    nv = van.NV[stt % len(van.NV)]
    noi = van.NOI[stt % len(van.NOI)]
    lop = van.LOP[stt % len(van.LOP)]
    luc = van.LUC[stt % len(van.LUC)]
    dip = van.DIP[stt % len(van.DIP)]
    slot = dict(nv=nv, noi=noi, lop=lop, luc=luc, dip=dip, viec=p["viec"])
    mo = KHUNG[stt % len(KHUNG)].format(**slot)
    if not mo.endswith("."):
        mo += "."
    chi = p["chi"].strip().rstrip(".")
    quy = p["quy"].strip()
    if not quy.endswith("."):
        quy += "."
    if len(so_cau(p["quy"] if p["quy"].strip().endswith(".") else p["quy"].strip() + ".")) != 2:
        raise LoiBai("quy tắc cần đúng 2 câu")
    hoi = van.HOI[stt % len(van.HOI)].format(muc=p["muc"], nv=nv)
    if hoi[-1] not in ".!?":
        hoi += "."
    def ghep(cau_chi):
        return re.sub(r"\s+", " ", f"{mo} {cau_chi} {quy} {hoi}").strip()

    goc = ghep(chi + ".")
    if len(so_cau(goc)) < 4 or len(so_cau(goc)) > 6:
        raise LoiBai(f"câu chuyện {dem_chu(goc)} chữ, {len(so_cau(goc))} câu")
    w0 = dem_chu(goc)
    if w0 > 120:
        raise LoiBai(f"câu chuyện {w0} chữ, {len(so_cau(goc))} câu")
    if 100 <= w0 <= 120:
        text = goc
    else:
        lo = 100 - w0
        hi = 120 - w0
        ung = [n for n in MENH if lo <= n <= hi]
        if not ung:
            raise LoiBai(f"câu chuyện {w0} chữ, thiếu mệnh đề dài {lo}-{hi}")
        ung.sort(key=lambda n: (abs(w0 + n - 108), n))
        nchon = ung[stt % min(3, len(ung))]
        cum = MENH[nchon][stt % len(MENH[nchon])]
        cau_chi = chi + ", " + cum + "."
        if len(so_cau(cau_chi)) != 1:
            raise LoiBai("câu bối cảnh bị vỡ")
        text = ghep(cau_chi)
        chu = dem_chu(text)
        if not (100 <= chu <= 120 and 4 <= len(so_cau(text)) <= 6):
            raise LoiBai(f"câu chuyện {chu} chữ, {len(so_cau(text))} câu")
    if "</" in text:
        raise LoiBai("câu chuyện có chuỗi </")
    low = text.lower()
    for cum in CAM:
        if cum in low:
            raise LoiBai("câu chuyện lộ cách làm: " + cum)
    if "scratch" in low:
        raise LoiBai("câu chuyện còn chữ Scratch")
    return text, noi


def gioi_so(ten, lim, nghia):
    lo = lim[ten + "min"]
    hi = lim[ten + "max"]
    mo = nghia.get(ten, ten)
    return f"số nguyên {ten} — {mo} ({lo} ≤ {ten} ≤ {hi})"


def viet_vao(p, names, lim):
    if p.get("vao"):
        return p["vao"]
    io = p["io"]
    nghia = p.get("nghia") or {}
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        dong = []
        for i in range(so):
            dong.append(f"Dòng {i + 1} ghi {gioi_so(names[i], lim, nghia)}.")
        if so == 1:
            dong[0] = "Dòng duy nhất ghi " + dong[0][len("Dòng 1 ghi "):]
        return " ".join(dong)
    if io == "day":
        return (
            f"Dòng 1 ghi {gioi_so('n', lim, nghia)}. "
            f"Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — {nghia.get('a', 'các số trong dãy')} "
            f"({lim['amin']} ≤ mỗi số ≤ {lim['amax']})."
        )
    if io == "dayk":
        return (
            f"Dòng 1 ghi {gioi_so('n', lim, nghia)}. "
            f"Dòng 2 ghi {gioi_so('k', lim, nghia)}. "
            f"Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — {nghia.get('a', 'các số trong dãy')} "
            f"({lim['amin']} ≤ mỗi số ≤ {lim['amax']})."
        )
    if io == "day2":
        return (
            f"Dòng 1 ghi {gioi_so('n', lim, nghia)}. "
            f"Dòng 2 ghi n số của dãy thứ nhất ({lim['amin']} ≤ mỗi số ≤ {lim['amax']}). "
            f"Dòng 3 ghi n số của dãy thứ hai ({lim['bmin']} ≤ mỗi số ≤ {lim['bmax']})."
        )
    if io == "xau":
        return (
            f"Dòng duy nhất ghi một xâu — {nghia.get('s', 'xâu ký tự')} "
            f"(độ dài từ {lim['lmin']} đến {lim['lmax']})."
        )
    if io == "xaun":
        return (
            f"Dòng 1 ghi {gioi_so('n', lim, nghia)}. "
            f"Dòng 2 ghi một xâu độ dài đúng n — {nghia.get('s', 'xâu ký tự')}."
        )
    if io == "hai_xau":
        return (
            f"Dòng 1 ghi xâu thứ nhất — {nghia.get('s', 'xâu thứ nhất')} "
            f"(độ dài từ {lim['lmin']} đến {lim['lmax']}). "
            f"Dòng 2 ghi xâu thứ hai — {nghia.get('t', 'xâu thứ hai')} "
            f"(độ dài từ {lim['l2min']} đến {lim['l2max']})."
        )
    if io == "xauk":
        return (
            f"Dòng 1 ghi một xâu — {nghia.get('s', 'xâu ký tự')} "
            f"(độ dài từ {lim['lmin']} đến {lim['lmax']}). "
            f"Dòng 2 ghi {gioi_so('k', lim, nghia)}."
        )
    if io == "luoi":
        return (
            f"Dòng 1 ghi {gioi_so('r', lim, nghia)}. "
            f"Dòng 2 ghi {gioi_so('c', lim, nghia)}. "
            f"r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — {nghia.get('g', 'các ô')} "
            f"({lim['amin']} ≤ mỗi số ≤ {lim['amax']})."
        )
    if io == "dong":
        return (
            f"Dòng 1 ghi {gioi_so('n', lim, nghia)}. "
            f"n dòng tiếp theo, mỗi dòng một số nguyên — {nghia.get('a', 'các số')} "
            f"({lim['amin']} ≤ mỗi số ≤ {lim['amax']})."
        )
    raise LoiBai("chưa rõ dữ liệu vào")


def viet_ra(p):
    if p.get("ra"):
        return p["ra"]
    tra = p["tra"]
    if tra == "so":
        return "In ra một số nguyên là kết quả cần tìm."
    if tra == "yn":
        return "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng."
    if tra == "xau":
        return "In ra một xâu là kết quả cần tìm."
    if tra in ("nhieu", "hang"):
        return "In ra các số trên một dòng, cách nhau bởi một dấu cách."
    if tra == "dong":
        return "In ra nhiều dòng, mỗi dòng một giá trị."
    raise LoiBai("chưa rõ kết quả")


def ghi_obj(obj):
    io_names = list(obj.keys())
    # format mirrors the JS format for the known shapes
    return obj


def format_py(io, obj, names):
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        return "\n".join(str(obj[names[i]]) for i in range(so))
    if io == "day":
        return str(obj["n"]) + "\n" + " ".join(str(x) for x in obj["a"])
    if io == "dayk":
        return str(obj["n"]) + "\n" + str(obj["k"]) + "\n" + " ".join(str(x) for x in obj["a"])
    if io == "day2":
        return str(obj["n"]) + "\n" + " ".join(str(x) for x in obj["a"]) + "\n" + " ".join(str(x) for x in obj["b"])
    if io == "xau":
        return obj[names[0]]
    if io == "xaun":
        return str(obj["n"]) + "\n" + obj["s"]
    if io == "hai_xau":
        return obj[names[0]] + "\n" + obj[names[1]]
    if io == "xauk":
        return obj[names[0]] + "\n" + str(obj[names[1]])
    if io == "luoi":
        lines = [str(obj["r"]), str(obj["c"])]
        for hang in obj["g"]:
            lines.append(" ".join(str(x) for x in hang))
        return "\n".join(lines)
    if io == "dong":
        return str(obj["n"]) + "\n" + "\n".join(str(x) for x in obj["a"])
    raise LoiBai("format " + io)


def la_bien(io, obj, lim, names):
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        for i in range(so):
            ten = names[i]
            v = obj[ten]
            if v == lim[ten + "min"] or v == lim[ten + "max"]:
                return True
        return False
    if io in ("day", "dayk", "dong"):
        if obj["n"] == lim["nmin"] or obj["n"] == lim["nmax"]:
            return True
        if io == "dayk" and (obj["k"] == lim["kmin"] or obj["k"] == lim["kmax"]):
            return True
        return False
    if io == "day2":
        return obj["n"] == lim["nmin"] or obj["n"] == lim["nmax"]
    if io == "xau":
        n = len(obj[names[0]])
        return n == lim["lmin"] or n == lim["lmax"]
    if io == "xaun":
        return obj["n"] == lim["nmin"] or obj["n"] == lim["nmax"]
    if io == "hai_xau":
        a = len(obj[names[0]])
        b = len(obj[names[1]])
        return a in (lim["lmin"], lim["lmax"]) or b in (lim["l2min"], lim["l2max"])
    if io == "xauk":
        n = len(obj[names[0]])
        if n == lim["lmin"] or n == lim["lmax"]:
            return True
        return obj[names[1]] == lim["kmin"] or obj[names[1]] == lim["kmax"]
    if io == "luoi":
        if obj["r"] in (lim["rmin"], lim["rmax"]):
            return True
        if obj["c"] in (lim["cmin"], lim["cmax"]):
            return True
        return False
    return False


def mo_buoc(p, obj, out):
    du = {}
    for k, v in obj.items():
        if isinstance(v, list):
            if v and isinstance(v[0], list):
                du[k] = " ; ".join(" ".join(str(x) for x in hang) for hang in v)
            else:
                du[k] = " ".join(str(x) for x in v)
        else:
            du[k] = v
    du["out"] = out
    cau = p["buoc"].format(**du).strip()
    if cau[-1] not in ".!?":
        cau += "."
    return cau


def giai_thich(p, obj, out, inp):
    mot = "Dữ liệu vào là " + re.sub(r"\s+", " ", inp.replace("\n", " , ")) + "."
    hai = mo_buoc(p, obj, out)
    ba = "Kết quả cần in là " + out.replace("\n", " / ") + "."
    text = f"{mot} {hai} {ba}"
    cau = so_cau(text)
    if not (2 <= len(cau) <= 4):
        # Gộp nếu bước làm nở quá nhiều câu.
        if len(cau) > 4:
            text = f"{mot} {hai.rstrip('.')} và kết quả cần in là {out.replace(chr(10), ' / ')}."
            cau = so_cau(text)
        if not (2 <= len(cau) <= 4):
            raise LoiBai(f"giải thích {len(cau)} câu")
    can = het_so(inp) + het_so(out)
    co = set(het_so(text))
    thieu = [t for t in can if t not in co]
    if thieu:
        raise LoiBai("giải thích thiếu số " + ", ".join(thieu))
    return text


def trong_gioi(io, obj, lim, names):
    def so(ten, lo, hi):
        v = obj[ten]
        if not isinstance(v, int) or v < lo or v > hi:
            raise LoiBai(f"{ten}={v} ngoài giới hạn")
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so_n = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        for i in range(so_n):
            ten = names[i]
            so(ten, lim[ten + "min"], lim[ten + "max"])
        return
    if io in ("day", "dong"):
        so("n", lim["nmin"], lim["nmax"])
        if len(obj["a"]) != obj["n"]:
            raise LoiBai("dãy sai độ dài")
        for x in obj["a"]:
            if not isinstance(x, int) or x < lim["amin"] or x > lim["amax"]:
                raise LoiBai("phần tử ngoài giới hạn")
        return
    if io == "dayk":
        so("n", lim["nmin"], lim["nmax"])
        so("k", lim["kmin"], lim["kmax"])
        if len(obj["a"]) != obj["n"]:
            raise LoiBai("dãy sai độ dài")
        for x in obj["a"]:
            if not isinstance(x, int) or x < lim["amin"] or x > lim["amax"]:
                raise LoiBai("phần tử ngoài giới hạn")
        return
    if io == "day2":
        so("n", lim["nmin"], lim["nmax"])
        if len(obj["a"]) != obj["n"] or len(obj["b"]) != obj["n"]:
            raise LoiBai("hai dãy sai độ dài")
        for x in obj["a"]:
            if not isinstance(x, int) or x < lim["amin"] or x > lim["amax"]:
                raise LoiBai("dãy một ngoài giới hạn")
        for x in obj["b"]:
            if not isinstance(x, int) or x < lim["bmin"] or x > lim["bmax"]:
                raise LoiBai("dãy hai ngoài giới hạn")
        return
    if io == "xau":
        s = obj[names[0]]
        if not isinstance(s, str) or not (lim["lmin"] <= len(s) <= lim["lmax"]):
            raise LoiBai("xâu ngoài độ dài")
        return
    if io == "xaun":
        so("n", lim["nmin"], lim["nmax"])
        if obj["s"] != obj["s"] or len(obj["s"]) != obj["n"]:
            raise LoiBai("xâu sai độ dài")
        return
    if io == "hai_xau":
        if not (lim["lmin"] <= len(obj[names[0]]) <= lim["lmax"]):
            raise LoiBai("xâu một ngoài độ dài")
        if not (lim["l2min"] <= len(obj[names[1]]) <= lim["l2max"]):
            raise LoiBai("xâu hai ngoài độ dài")
        return
    if io == "xauk":
        if not (lim["lmin"] <= len(obj[names[0]]) <= lim["lmax"]):
            raise LoiBai("xâu ngoài độ dài")
        so(names[1], lim["kmin"], lim["kmax"])
        return
    if io == "luoi":
        so("r", lim["rmin"], lim["rmax"])
        so("c", lim["cmin"], lim["cmax"])
        if len(obj["g"]) != obj["r"]:
            raise LoiBai("lưới sai số dòng")
        for hang in obj["g"]:
            if len(hang) != obj["c"]:
                raise LoiBai("lưới sai số cột")
            for x in hang:
                if not isinstance(x, int) or x < lim["amin"] or x > lim["amax"]:
                    raise LoiBai("ô ngoài giới hạn")
        return
    raise LoiBai("chưa kiểm giới hạn ví dụ")


def kiem_vd(p, obj, out, lim60, names):
    trong_gioi(p["io"], obj, lim60, names)
    if out.strip() in ("", "0"):
        raise LoiBai("ví dụ có kết quả 0 hoặc rỗng: " + out)
    if la_bien(p["io"], obj, lim60, names):
        raise LoiBai("ví dụ lấy số ở biên")
    am = loc_am(format_py(p["io"], obj, names), False)
    if am:
        raise LoiBai("dữ liệu vào có số âm " + am)
    if "-1" in het_so(out) and not p.get("cho_am"):
        raise LoiBai("kết quả -1 khi bài không cho phép")
    for tok in het_so(out):
        if tok.startswith("-") and tok != "-1":
            raise LoiBai("kết quả âm " + tok)


def js_gen(io, names, alpha):
    a = js_str(alpha)
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        dong = []
        for i in range(so):
            ten = names[i]
            dong.append(f"    {ten}: rng.int(limit.{ten}min, limit.{ten}max)")
        return "function (rng, limit) {\n  return {\n" + ",\n".join(dong) + "\n  };\n}"
    if io == "day":
        return (
            "function (rng, limit) {\n"
            "  var n = rng.int(limit.nmin, limit.nmax);\n"
            "  var a = [];\n"
            "  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));\n"
            "  return { n: n, a: a };\n}"
        )
    if io == "dayk":
        return (
            "function (rng, limit) {\n"
            "  var n = rng.int(limit.nmin, limit.nmax);\n"
            "  var k = rng.int(limit.kmin, limit.kmax);\n"
            "  var a = [];\n"
            "  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));\n"
            "  return { n: n, k: k, a: a };\n}"
        )
    if io == "day2":
        return (
            "function (rng, limit) {\n"
            "  var n = rng.int(limit.nmin, limit.nmax);\n"
            "  var a = [];\n"
            "  var b = [];\n"
            "  for (var i = 0; i < n; i++) {\n"
            "    a.push(rng.int(limit.amin, limit.amax));\n"
            "    b.push(rng.int(limit.bmin, limit.bmax));\n"
            "  }\n"
            "  return { n: n, a: a, b: b };\n}"
        )
    if io == "xau":
        ten = names[0]
        return (
            "function (rng, limit) {\n"
            f"  var chars = {a};\n"
            "  var n = rng.int(limit.lmin, limit.lmax);\n"
            "  var s = \"\";\n"
            "  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));\n"
            f"  return {{ {ten}: s }};\n}}"
        )
    if io == "xaun":
        return (
            "function (rng, limit) {\n"
            f"  var chars = {a};\n"
            "  var n = rng.int(limit.nmin, limit.nmax);\n"
            "  var s = \"\";\n"
            "  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));\n"
            "  return { n: n, s: s };\n}"
        )
    if io == "hai_xau":
        return (
            "function (rng, limit) {\n"
            f"  var chars = {a};\n"
            "  function mot(lo, hi) {\n"
            "    var n = rng.int(lo, hi);\n"
            "    var s = \"\";\n"
            "    for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));\n"
            "    return s;\n"
            "  }\n"
            f"  return {{ {names[0]}: mot(limit.lmin, limit.lmax), {names[1]}: mot(limit.l2min, limit.l2max) }};\n}}"
        )
    if io == "xauk":
        return (
            "function (rng, limit) {\n"
            f"  var chars = {a};\n"
            "  var n = rng.int(limit.lmin, limit.lmax);\n"
            "  var s = \"\";\n"
            "  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));\n"
            f"  return {{ {names[0]}: s, {names[1]}: rng.int(limit.kmin, limit.kmax) }};\n}}"
        )
    if io == "luoi":
        return (
            "function (rng, limit) {\n"
            "  var r = rng.int(limit.rmin, limit.rmax);\n"
            "  var c = rng.int(limit.cmin, limit.cmax);\n"
            "  var g = [];\n"
            "  for (var i = 0; i < r; i++) {\n"
            "    var hang = [];\n"
            "    for (var j = 0; j < c; j++) hang.push(rng.int(limit.amin, limit.amax));\n"
            "    g.push(hang);\n"
            "  }\n"
            "  return { r: r, c: c, g: g };\n}"
        )
    if io == "dong":
        return (
            "function (rng, limit) {\n"
            "  var n = rng.int(limit.nmin, limit.nmax);\n"
            "  var a = [];\n"
            "  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));\n"
            "  return { n: n, a: a };\n}"
        )
    raise LoiBai("gen " + io)


def js_check(io, names, alpha):
    a = js_str(alpha)
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        dong = []
        for i in range(so):
            ten = names[i]
            dong.append(f"SoanDe.soNguyen(obj.{ten}, limit.{ten}min, limit.{ten}max)")
        return "function (obj, limit) {\n  return " + " && ".join(dong) + ";\n}"
    if io in ("day", "dong"):
        return (
            "function (obj, limit) {\n"
            "  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;\n"
            "  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;\n"
            "  return true;\n}"
        )
    if io == "dayk":
        return (
            "function (obj, limit) {\n"
            "  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;\n"
            "  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;\n"
            "  if (!obj.a || obj.a.length !== obj.n) return false;\n"
            "  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;\n"
            "  return true;\n}"
        )
    if io == "day2":
        return (
            "function (obj, limit) {\n"
            "  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;\n"
            "  if (!obj.a || !obj.b || obj.a.length !== obj.n || obj.b.length !== obj.n) return false;\n"
            "  for (var i = 0; i < obj.n; i++) {\n"
            "    if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;\n"
            "    if (!SoanDe.soNguyen(obj.b[i], limit.bmin, limit.bmax)) return false;\n"
            "  }\n"
            "  return true;\n}"
        )
    if io == "xau":
        ten = names[0]
        return (
            "function (obj, limit) {\n"
            f"  var chars = {a};\n"
            f"  if (typeof obj.{ten} !== \"string\") return false;\n"
            f"  if (obj.{ten}.length < limit.lmin || obj.{ten}.length > limit.lmax) return false;\n"
            f"  for (var i = 0; i < obj.{ten}.length; i++) if (chars.indexOf(obj.{ten}.charAt(i)) < 0) return false;\n"
            "  return true;\n}"
        )
    if io == "xaun":
        return (
            "function (obj, limit) {\n"
            f"  var chars = {a};\n"
            "  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;\n"
            "  if (typeof obj.s !== \"string\" || obj.s.length !== obj.n) return false;\n"
            "  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;\n"
            "  return true;\n}"
        )
    if io == "hai_xau":
        return (
            "function (obj, limit) {\n"
            f"  var chars = {a};\n"
            "  function ok(s, lo, hi) {\n"
            "    if (typeof s !== \"string\" || s.length < lo || s.length > hi) return false;\n"
            "    for (var i = 0; i < s.length; i++) if (chars.indexOf(s.charAt(i)) < 0) return false;\n"
            "    return true;\n"
            "  }\n"
            f"  return ok(obj.{names[0]}, limit.lmin, limit.lmax) && ok(obj.{names[1]}, limit.l2min, limit.l2max);\n}}"
        )
    if io == "xauk":
        return (
            "function (obj, limit) {\n"
            f"  var chars = {a};\n"
            f"  if (typeof obj.{names[0]} !== \"string\") return false;\n"
            f"  if (obj.{names[0]}.length < limit.lmin || obj.{names[0]}.length > limit.lmax) return false;\n"
            f"  if (!SoanDe.soNguyen(obj.{names[1]}, limit.kmin, limit.kmax)) return false;\n"
            f"  for (var i = 0; i < obj.{names[0]}.length; i++) if (chars.indexOf(obj.{names[0]}.charAt(i)) < 0) return false;\n"
            "  return true;\n}"
        )
    if io == "luoi":
        return (
            "function (obj, limit) {\n"
            "  if (!SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax)) return false;\n"
            "  if (!SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax)) return false;\n"
            "  if (!obj.g || obj.g.length !== obj.r) return false;\n"
            "  for (var i = 0; i < obj.r; i++) {\n"
            "    if (!obj.g[i] || obj.g[i].length !== obj.c) return false;\n"
            "    for (var j = 0; j < obj.c; j++) if (!SoanDe.soNguyen(obj.g[i][j], limit.amin, limit.amax)) return false;\n"
            "  }\n"
            "  return true;\n}"
        )
    raise LoiBai("check " + io)


def js_format(io, names):
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        parts = " + \"\\n\" + ".join(f"String(obj.{names[i]})" for i in range(so))
        return f"function (obj) {{\n  return {parts};\n}}"
    if io == "day":
        return "function (obj) {\n  return String(obj.n) + \"\\n\" + obj.a.join(\" \");\n}"
    if io == "dayk":
        return "function (obj) {\n  return String(obj.n) + \"\\n\" + String(obj.k) + \"\\n\" + obj.a.join(\" \");\n}"
    if io == "day2":
        return "function (obj) {\n  return String(obj.n) + \"\\n\" + obj.a.join(\" \") + \"\\n\" + obj.b.join(\" \");\n}"
    if io == "xau":
        return f"function (obj) {{\n  return obj.{names[0]};\n}}"
    if io == "xaun":
        return "function (obj) {\n  return String(obj.n) + \"\\n\" + obj.s;\n}"
    if io == "hai_xau":
        return f"function (obj) {{\n  return obj.{names[0]} + \"\\n\" + obj.{names[1]};\n}}"
    if io == "xauk":
        return f"function (obj) {{\n  return obj.{names[0]} + \"\\n\" + String(obj.{names[1]});\n}}"
    if io == "luoi":
        return (
            "function (obj) {\n"
            "  var lines = [String(obj.r), String(obj.c)];\n"
            "  for (var i = 0; i < obj.r; i++) lines.push(obj.g[i].join(\" \"));\n"
            "  return lines.join(\"\\n\");\n}"
        )
    if io == "dong":
        return (
            "function (obj) {\n"
            "  var lines = [String(obj.n)];\n"
            "  for (var i = 0; i < obj.n; i++) lines.push(String(obj.a[i]));\n"
            "  return lines.join(\"\\n\");\n}"
        )
    raise LoiBai("format js " + io)


def js_parse(io, names):
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        dong = ["  var lines = String(text).trim().split(/\\n/);", "  return {"]
        for i in range(so):
            dong.append(f"    {names[i]}: parseInt(lines[{i}], 10)" + ("," if i + 1 < so else ""))
        dong.append("  };")
        return "function (text) {\n" + "\n".join(dong) + "\n}"
    if io == "day":
        return (
            "function (text) {\n"
            "  var lines = String(text).trim().split(/\\n/);\n"
            "  var n = parseInt(lines[0], 10);\n"
            "  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\\s+/).map(function (x) { return parseInt(x, 10); }) : [];\n"
            "  return { n: n, a: a };\n}"
        )
    if io == "dayk":
        return (
            "function (text) {\n"
            "  var lines = String(text).trim().split(/\\n/);\n"
            "  var n = parseInt(lines[0], 10);\n"
            "  var k = parseInt(lines[1], 10);\n"
            "  var a = lines[2].trim() ? lines[2].trim().split(/\\s+/).map(function (x) { return parseInt(x, 10); }) : [];\n"
            "  return { n: n, k: k, a: a };\n}"
        )
    if io == "day2":
        return (
            "function (text) {\n"
            "  var lines = String(text).trim().split(/\\n/);\n"
            "  function tach(s) { return s.trim() ? s.trim().split(/\\s+/).map(function (x) { return parseInt(x, 10); }) : []; }\n"
            "  return { n: parseInt(lines[0], 10), a: tach(lines[1]), b: tach(lines[2]) };\n}"
        )
    if io == "xau":
        return f"function (text) {{\n  return {{ {names[0]}: String(text).trim() }};\n}}"
    if io == "xaun":
        return (
            "function (text) {\n"
            "  var lines = String(text).trim().split(/\\n/);\n"
            "  return { n: parseInt(lines[0], 10), s: (lines[1] || \"\").trim() };\n}"
        )
    if io == "hai_xau":
        return (
            "function (text) {\n"
            "  var lines = String(text).replace(/\\n$/, \"\").split(/\\n/);\n"
            f"  return {{ {names[0]}: (lines[0] || \"\").trim(), {names[1]}: (lines[1] || \"\").trim() }};\n}}"
        )
    if io == "xauk":
        return (
            "function (text) {\n"
            "  var lines = String(text).trim().split(/\\n/);\n"
            f"  return {{ {names[0]}: (lines[0] || \"\").trim(), {names[1]}: parseInt(lines[1], 10) }};\n}}"
        )
    if io == "luoi":
        return (
            "function (text) {\n"
            "  var lines = String(text).trim().split(/\\n/);\n"
            "  var r = parseInt(lines[0], 10);\n"
            "  var c = parseInt(lines[1], 10);\n"
            "  var g = [];\n"
            "  for (var i = 0; i < r; i++) {\n"
            "    g.push(lines[i + 2].trim().split(/\\s+/).map(function (x) { return parseInt(x, 10); }));\n"
            "  }\n"
            "  return { r: r, c: c, g: g };\n}"
        )
    if io == "dong":
        return (
            "function (text) {\n"
            "  var lines = String(text).trim().split(/\\n/);\n"
            "  var n = parseInt(lines[0], 10);\n"
            "  var a = [];\n"
            "  for (var i = 0; i < n; i++) a.push(parseInt(lines[i + 1], 10));\n"
            "  return { n: n, a: a };\n}"
        )
    raise LoiBai("parse " + io)


def js_edges(io, names, alpha="abcdefghijklmnopqrstuvwxyz"):
    ch = json.dumps(alpha[0], ensure_ascii=False)
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        lo = ", ".join(f"{names[i]}: limit.{names[i]}min" for i in range(so))
        hi = ", ".join(f"{names[i]}: limit.{names[i]}max" for i in range(so))
        return "function (limit) {\n  return [{ " + lo + " }, { " + hi + " }];\n}"
    if io == "day":
        return (
            "function (limit) {\n"
            "  var lo = [], hi = [];\n"
            "  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);\n"
            "  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);\n"
            "  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];\n}"
        )
    if io == "dayk":
        return (
            "function (limit) {\n"
            "  var lo = [], hi = [];\n"
            "  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);\n"
            "  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);\n"
            "  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];\n}"
        )
    if io == "day2":
        return (
            "function (limit) {\n"
            "  var a = [], b = [], a2 = [], b2 = [];\n"
            "  for (var i = 0; i < limit.nmin; i++) { a.push(limit.amin); b.push(limit.bmin); }\n"
            "  for (var j = 0; j < limit.nmax; j++) { a2.push(limit.amax); b2.push(limit.bmax); }\n"
            "  return [{ n: limit.nmin, a: a, b: b }, { n: limit.nmax, a: a2, b: b2 }];\n}"
        )
    if io == "xau":
        ten = names[0]
        return (
            "function (limit) {\n"
            f"  return [{{ {ten}: {ch}.repeat(limit.lmin) }}, {{ {ten}: {ch}.repeat(limit.lmax) }}];\n}}"
        )
    if io == "xaun":
        return (
            "function (limit) {\n"
            f"  return [{{ n: limit.nmin, s: {ch}.repeat(limit.nmin) }}, {{ n: limit.nmax, s: {ch}.repeat(limit.nmax) }}];\n}}"
        )
    if io == "hai_xau":
        return (
            "function (limit) {\n"
            f"  return [{{ {names[0]}: {ch}.repeat(limit.lmin), {names[1]}: {ch}.repeat(limit.l2min) }}, "
            f"{{ {names[0]}: {ch}.repeat(limit.lmax), {names[1]}: {ch}.repeat(limit.l2max) }}];\n}}"
        )
    if io == "xauk":
        return (
            "function (limit) {\n"
            f"  return [{{ {names[0]}: {ch}.repeat(limit.lmin), {names[1]}: limit.kmin }}, "
            f"{{ {names[0]}: {ch}.repeat(limit.lmax), {names[1]}: limit.kmax }}];\n}}"
        )
    if io == "luoi":
        return (
            "function (limit) {\n"
            "  function bang(r, c, v) {\n"
            "    var g = [];\n"
            "    for (var i = 0; i < r; i++) {\n"
            "      var hang = [];\n"
            "      for (var j = 0; j < c; j++) hang.push(v);\n"
            "      g.push(hang);\n"
            "    }\n"
            "    return { r: r, c: c, g: g };\n"
            "  }\n"
            "  return [bang(limit.rmin, limit.cmin, limit.amin), bang(limit.rmax, limit.cmax, limit.amax)];\n}"
        )
    if io == "dong":
        return (
            "function (limit) {\n"
            "  var lo = [], hi = [];\n"
            "  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);\n"
            "  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);\n"
            "  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];\n}"
        )
    raise LoiBai("edges " + io)


def gioi_chu(lim, io, names):
    if io in ("mot", "hai", "ba", "bon", "nam", "sau", "bay", "tam"):
        so = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}[io]
        return "; ".join(f"{lim[names[i]+'min']} ≤ {names[i]} ≤ {lim[names[i]+'max']}" for i in range(so))
    if io == "day":
        return f"{lim['nmin']} ≤ n ≤ {lim['nmax']}; {lim['amin']} ≤ mỗi số ≤ {lim['amax']}"
    if io == "dayk":
        return f"{lim['nmin']} ≤ n ≤ {lim['nmax']}; {lim['kmin']} ≤ k ≤ {lim['kmax']}; {lim['amin']} ≤ mỗi số ≤ {lim['amax']}"
    if io == "day2":
        return f"{lim['nmin']} ≤ n ≤ {lim['nmax']}; {lim['amin']} ≤ số dãy một ≤ {lim['amax']}; {lim['bmin']} ≤ số dãy hai ≤ {lim['bmax']}"
    if io == "xau":
        return f"độ dài xâu từ {lim['lmin']} đến {lim['lmax']}"
    if io == "xaun":
        return f"{lim['nmin']} ≤ n ≤ {lim['nmax']}"
    if io == "hai_xau":
        return f"xâu thứ nhất dài {lim['lmin']} đến {lim['lmax']}; xâu thứ hai dài {lim['l2min']} đến {lim['l2max']}"
    if io == "xauk":
        return f"độ dài xâu từ {lim['lmin']} đến {lim['lmax']}; {lim['kmin']} ≤ k ≤ {lim['kmax']}"
    if io == "luoi":
        return f"{lim['rmin']} ≤ r ≤ {lim['rmax']}; {lim['cmin']} ≤ c ≤ {lim['cmax']}; {lim['amin']} ≤ mỗi ô ≤ {lim['amax']}"
    if io == "dong":
        return f"{lim['nmin']} ≤ n ≤ {lim['nmax']}; {lim['amin']} ≤ mỗi số ≤ {lim['amax']}"
    raise LoiBai("giới hạn")


def quet_gioi(lim, muc):
    for k, v in lim.items():
        if not isinstance(v, int):
            continue
        if v < 0:
            raise LoiBai("giới hạn âm " + k)
        if k.endswith("max") and muc != "nc" and v > 10**6:
            raise LoiBai("giới hạn vượt 10^6 ở mức " + muc)
        if k.endswith("max") and muc == "nc" and v > 10**6:
            # cho phép số lớn, nhưng phải đánh dấu nhanh nếu vượt 10^6 ở subtest 60
            pass
    return


def starter_cua(src, io, tra, names):
    fn, _, _ = tach_bai(textwrap.dedent(src), "solve", io, tra)
    # thay thân hàm bằng giá trị rỗng
    if tra == "yn":
        ret = "    return False\n"
    elif tra == "xau":
        ret = "    return \"\"\n"
    elif tra in ("nhieu", "hang", "dong"):
        ret = "    return [0]\n"
    else:
        ret = "    return 0\n"
    head = fn.split("\n", 1)[0].rstrip()
    if not head.endswith(":"):
        head += ":"
    than = head + "\n" + ret
    _, doc, _ = tach_bai(textwrap.dedent(src), "solve", io, tra)
    return than + "\n" + doc


def obj_js(obj):
    return json.dumps(obj, ensure_ascii=False)


def kiem_khop(cac):
    """cac: list of (id, js_src, cases[{obj, expect}])"""
    dong = ["var SoanDe = {};"]
    for i, (bid, js, cases) in enumerate(cac):
        dong.append(f"var f{i} = {js};")
        for j, ca in enumerate(cases):
            dong.append(
                f"var g{i}_{j} = String(f{i}({obj_js(ca['obj'])}));"
                f"if (g{i}_{j} !== {js_str(ca['expect'])}) print('LECH {bid} ' + g{i}_{j} + ' != ' + {js_str(ca['expect'])});"
            )
    dong.append("print('KHOP');")
    path = "/tmp/soan_khop.js"
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(dong))
    run = subprocess.run([JSC, path], capture_output=True, text=True)
    out = (run.stdout or "") + (run.stderr or "")
    if run.returncode != 0 or "KHOP" not in out or "LECH" in out:
        raise SystemExit(out[-4000:])


def emit(bai, parts):
    kho = os.path.join(ROOT, "src", "kho")
    os.makedirs(kho, exist_ok=True)
    for name in os.listdir(kho):
        if name.endswith(".js"):
            os.remove(os.path.join(kho, name))
    size = 80
    files = []
    for i in range(0, len(bai), size):
        nhom = bai[i:i + size]
        fn = f"part{i // size + 1:02d}.js"
        files.append(fn)
        with open(os.path.join(kho, fn), "w", encoding="utf-8") as f:
            f.write("/* Kho bài gốc, sinh bởi tools/sinh_kho.py */\n")
            for p in nhom:
                f.write(p["js_call"])
                f.write("\n")
    nap = os.path.join(ROOT, "test", "nap_kho.js")
    with open(nap, "w", encoding="utf-8") as f:
        f.write("load(\"src/engine.js\");\n")
        for fn in files:
            f.write(f"load(\"src/kho/{fn}\");\n")
    # index.html markers
    index = os.path.join(ROOT, "index.html")
    html = open(index, encoding="utf-8").read()
    block = "\n".join(f'  <script src="src/kho/{fn}"></script>' for fn in files)
    html2, n = re.subn(
        r"<!-- KHO-START -->.*?<!-- KHO-END -->",
        "<!-- KHO-START -->\n" + block + "\n  <!-- KHO-END -->",
        html,
        count=1,
        flags=re.S,
    )
    if n != 1:
        raise SystemExit("index.html thiếu mốc KHO")
    open(index, "w", encoding="utf-8").write(html2)
    return files


def nap_spec():
    sys.path.insert(0, os.path.join(ROOT, "tools"))
    mod = importlib.import_module("bank")
    return mod.tat_ca()


def xu_ly(spec, stt, hang):
    try:
        return _xu_ly(spec, stt, hang)
    except LoiBai as e:
        raise SystemExit(f"Bài {spec.get('id', '?')}: {e}")
    except LoiDich as e:
        raise SystemExit(f"Bài {spec.get('id', '?')}: dịch {e}")
    except Exception as e:
        raise SystemExit(f"Bài {spec.get('id', '?')}: {type(e).__name__} {e}")


def _xu_ly(p, stt, hang):
    bid = p["id"]
    if not re.fullmatch(r"[a-z][a-z0-9]{2,40}", bid):
        raise LoiBai("mã bài")
    if p["cat"] not in CATS:
        raise LoiBai("dạng")
    if p["level"] not in ("de", "tb", "nc"):
        raise LoiBai("mức")
    names = ten_ham(p["src"])
    io = p["io"]
    tra = p["tra"]
    lim40 = p["sub40"]
    lim60 = p["sub60"]
    quet_gioi(lim40, "de")
    quet_gioi(lim60, "de" if p["level"] != "nc" else "nc")

    def co_lon(lim):
        return any(isinstance(v, int) and k.endswith("max") and v > 10**6 for k, v in lim.items())

    if co_lon(lim40):
        raise LoiBai("Subtest 40% vượt 10^6")
    if co_lon(lim60) and not p.get("nhanh"):
        raise LoiBai("số lớn phải đánh dấu nhanh")
    if p.get("nhanh") and p["level"] != "nc":
        raise LoiBai("bài số lớn phải ở Nâng cao")
    if p["io"] in ("day", "dayk", "day2", "dong") and lim60.get("nmax", 0) > 300000 and not p.get("edges_js"):
        raise LoiBai("dãy quá dài")
    if p["io"] == "luoi" and lim60.get("rmax", 1) * lim60.get("cmax", 1) > 300000 and not p.get("edges_js"):
        raise LoiBai("lưới quá lớn")
    note40 = p.get("note40") or gioi_chu(lim40, io, names)
    note60 = p.get("note60") or gioi_chu(lim60, io, names)
    rang = f"Có 40% số test ứng với {note40}; 60% số test còn lại ứng với {note60}."
    if p["quy"].count(".") < 2:
        raise LoiBai("quy tắc cần đúng 2 câu")
    story, noi = cau_chuyen(stt, p)
    fn = ham_py(p["src"])
    vd = []
    outs = []
    for obj in p["vd"]:
        got = chuan_out(tra, goi(fn, obj, names))
        kiem_vd(p, obj, got, lim60, names)
        inp = format_py(io, obj, names)
        giai = giai_thich(p, obj, got, inp)
        vd.append({"input": inp + "\n", "output": got, "explain": giai, "obj": obj})
        outs.append(got)
    if outs[0] == outs[1]:
        raise LoiBai("hai ví dụ cùng kết quả")
    # chương trình học sinh
    py = tach_bai(textwrap.dedent(p["src"]), "solve", io, tra)[2]
    if "scratch" in py.lower() or "scratch" in story.lower():
        raise LoiBai("còn chữ Scratch")
    for mau in vd:
        buf_in = mau["input"]
        import io as _io
        old = sys.stdin, sys.stdout
        sys.stdin = _io.StringIO(buf_in)
        sys.stdout = _io.StringIO()
        try:
            exec(py, {"__name__": "__main__"})
            in_ra = sys.stdout.getvalue()
        finally:
            sys.stdin, sys.stdout = old
        if in_ra.replace("\r\n", "\n").strip() != mau["output"].strip():
            raise LoiBai("chương trình mẫu lệch ví dụ")
    if p.get("js"):
        js = p["js"].strip()
        if not js.endswith("}"):
            raise LoiBai("js tùy biến")
    else:
        js = dich_js(textwrap.dedent(p["src"]), bid, tra).strip()
    alpha = p.get("alpha") or ALPHA
    gen = p.get("gen_js") or js_gen(io, names, alpha)
    check = p.get("check_js") or js_check(io, names, alpha)
    fmt = p.get("format_js") or js_format(io, names)
    parse = p.get("parse_js") or js_parse(io, names)
    edges = p.get("edges_js") or js_edges(io, names, alpha)
    vao = viet_vao(p, names, lim60)
    ra = viet_ra(p)
    yeu = p["yeu"].strip()
    if yeu[-1] not in ".!?":
        yeu += "."
    low = (story + yeu + vao + ra + rang).lower()
    for cum in CAM:
        if cum in low:
            raise LoiBai("đề lộ cách làm: " + cum)
    starter = starter_cua(p["src"], io, tra, names)
    rank = hang[(p["cat"], p["level"])]
    hang[(p["cat"], p["level"])] = rank + 1
    gioi = p.get("gioi") or note60 + "."
    call = (
        "SoanDe.dangKyBai({\n"
        f"  id: {js_str(bid)},\n"
        f"  cat: {js_str(p['cat'])},\n"
        f"  level: {js_str(p['level'])},\n"
        f"  rank: {rank},\n"
        f"  title: {js_str(p['title'])},\n"
        f"  tep: {js_str(p['tep'])},\n"
        f"  story: {js_str(story)},\n"
        f"  yeuCau: {js_str(yeu)},\n"
        f"  inputSpec: {js_str(vao)},\n"
        f"  outputSpec: {js_str(ra)},\n"
        f"  gioiHan: {js_str(gioi)},\n"
        f"  rangBuoc: {js_str(rang)},\n"
        f"  kieu: {js_str(tra)},\n"
        "  subs: [\n"
        f"    {{ percent: 40, note: {js_str(note40)}, limit: {obj_js(lim40)} }},\n"
        f"    {{ percent: 60, note: {js_str(note60)}, limit: {obj_js(lim60)} }}\n"
        "  ],\n"
        "  examples: [\n"
        + "".join(
            "    { input: " + js_str(m["input"]) + ", output: " + js_str(m["output"]) + ", explain: " + js_str(m["explain"]) + " },\n"
            for m in vd
        )
        + "  ],\n"
        f"  gen: {gen},\n"
        f"  check: {check},\n"
        f"  format: {fmt},\n"
        f"  parse: {parse},\n"
        f"  solve: {js},\n"
        f"  edges: {edges},\n"
        f"  dapAn: {{ python: {js_str(py)} }},\n"
        f"  starter: {js_str(starter)},\n"
        f"  idea: {js_str(p.get('y') or '')},\n"
        f"  choAm: {'true' if p.get('cho_am') else 'false'}\n"
        "});\n"
    )
    cases = [{"obj": m["obj"], "expect": m["output"]} for m in vd]
    return {
        "id": bid,
        "cat": p["cat"],
        "level": p["level"],
        "tra": tra,
        "story": story,
        "noi": noi,
        "js": js,
        "js_call": call,
        "cases": cases,
        "tay": van_tay(js),
        "tep": p["tep"],
        "title": p["title"],
    }


def main():
    specs = nap_spec()
    if not specs:
        raise SystemExit("Kho trống")
    hang = {}
    for cat in CATS:
        for lv in ("de", "tb", "nc"):
            hang[(cat, lv)] = 1
    xong = []
    seen = set()
    tep = set()
    for i, spec in enumerate(specs):
        if spec["id"] in seen:
            raise SystemExit("Trùng mã " + spec["id"])
        if spec["tep"] in tep:
            raise SystemExit("Trùng tệp " + spec["tep"])
        seen.add(spec["id"])
        tep.add(spec["tep"])
        xong.append(xu_ly(spec, i, hang))
        if (i + 1) % 25 == 0:
            print("soạn", i + 1, flush=True)
    nhom = {}
    for b in xong:
        nhom.setdefault(b["tay"], []).append(b["id"])
    trung = [v for v in nhom.values() if len(v) > 1]
    if trung:
        raise SystemExit("Trùng thuật toán: " + " | ".join(",".join(v) for v in trung[:12]))
    print("đối chiếu JS", len(xong))
    kiem_khop([(b["id"], b["js"], b["cases"]) for b in xong])
    files = emit(xong, None)
    chu = [dem_chu(b["story"]) for b in xong]
    print("bai", len(xong), "file", len(files), "chu", min(chu), round(sum(chu) / len(chu), 1), max(chu))


if __name__ == "__main__":
    main()
