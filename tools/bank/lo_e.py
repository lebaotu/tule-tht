"""Đợt 5 — 96 bài gốc, stt 192–287. Mỗi hàm là một thuật toán riêng."""

BAI = []


def S(text):
    lines = text.strip("\n").split("\n")
    pad = min(len(x) - len(x.lstrip(" ")) for x in lines if x.strip())
    return "\n".join(x[pad:] if x.strip() else "" for x in lines) + "\n"


def _dem(s):
    return len([w for w in s.split() if w])


_CUM = [
    "cho đủ",
    "thật kỹ",
    "lần nữa",
    "cho rõ ràng",
    "theo đúng thứ tự",
    "và không bỏ sót ý",
    "rồi ghi vào phiếu",
    "cho khớp tờ giấy",
    "mà không đảo bước",
    "để cả tổ cùng hiểu",
]


_STOP = {
    "và", "của", "các", "cho", "với", "thì", "rồi", "mà", "để", "khi",
    "những", "được", "trong", "trên", "từ", "đến", "nếu", "là", "một", "có",
}


def _cat(s, hi):
    words = [w.strip(".,;") for w in s.split() if w.strip(".,;")]
    if len(words) > hi:
        words = words[:hi]
        while len(words) > 6 and words[-1].lower() in _STOP:
            words.pop()
    return " ".join(words)


def hop_quy(rule, vidu):
    rule = _cat(rule, 15)
    vidu = _cat(vidu, 12)
    parts = []

    def pack():
        s1 = rule if not parts else rule + ", " + ", ".join(parts)
        return s1 + ". Ví dụ " + vidu + "."

    text = pack()
    i = 0
    while _dem(text) < 38 and i < 24:
        parts.append(_CUM[i % len(_CUM)])
        i += 1
        text = pack()
        if _dem(text) > 40:
            parts.pop()
            text = pack()
            break
    while _dem(text) < 36:
        parts.append("cho đủ")
        text = pack()
    if not (36 <= _dem(text) <= 40) or text.count(".") != 2:
        raise RuntimeError("quy %s chữ: %s" % (_dem(text), text))
    return text


def hop_chi(chi):
    dau = chi.split(",")[0]
    chi = _cat(dau, 8)
    them = ["hôm nay", "của lớp", "trên bàn"]
    i = 0
    while _dem(chi) < 7 and i < len(them):
        chi = chi + " " + them[i]
        i += 1
    if _dem(chi) > 10:
        chi = " ".join(chi.split()[:8])
    if not (7 <= _dem(chi) <= 10):
        raise RuntimeError("chi %s chữ: %s" % (_dem(chi), chi))
    return chi


def hop_viec(viec):
    viec = _cat(viec, 8)
    if _dem(viec) < 4:
        viec = viec + " cho cả lớp"
    if not (4 <= _dem(viec) <= 9):
        raise RuntimeError("viec %s chữ: %s" % (_dem(viec), viec))
    return viec


GEN_K = """function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var kHi = n;
  if (kHi > limit.kmax) kHi = limit.kmax;
  var kLo = limit.kmin;
  if (kLo > kHi) kLo = kHi;
  var k = rng.int(kLo, kHi);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
}"""

CHK_K = """function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (obj.k > obj.n) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
}"""

GEN_XM = """function (rng, limit) {
  var m = rng.int(limit.mmin, limit.mmax);
  var hi = m - 1;
  if (hi > limit.xmax) hi = limit.xmax;
  var lo = limit.xmin;
  if (lo > hi) lo = hi;
  var x = rng.int(lo, hi);
  return { x: x, m: m };
}"""

CHK_XM = """function (obj, limit) {
  return SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && obj.x < obj.m;
}"""


def b(**kw):
    import sinh_kho as sk

    kw["src"] = S(kw["src"])
    kw["viec"] = hop_viec(kw["viec"])
    kw["chi"] = hop_chi(kw.pop("chi"))
    kw["quy"] = hop_quy(kw.pop("rule"), kw.pop("vidu"))
    kw.setdefault("buoc", "Làm đúng quy tắc với dữ liệu đã cho thì được {out}")
    fn = sk.ham_py(kw["src"])
    names = sk.ten_ham(kw["src"])
    lim = kw["sub60"]
    chon = []
    outs = []
    for obj in kw.pop("mau"):
        got = sk.chuan_out(kw["tra"], sk.goi(fn, obj, names))
        if got.strip() in ("", "0"):
            continue
        if any(t.startswith("-") and t != "-1" for t in sk.het_so(got)):
            continue
        if "-1" in sk.het_so(got) and not kw.get("cho_am"):
            continue
        try:
            sk.trong_gioi(kw["io"], obj, lim, names)
        except sk.LoiBai:
            continue
        if sk.la_bien(kw["io"], obj, lim, names):
            continue
        if sk.loc_am(sk.format_py(kw["io"], obj, names), False):
            continue
        if got in outs:
            continue
        chon.append(obj)
        outs.append(got)
        if len(chon) == 2:
            break
    if len(chon) < 2:
        raise RuntimeError(kw["id"] + " thiếu ví dụ, mới có " + " | ".join(outs))
    kw["vd"] = chon
    stt = 192 + len(BAI)
    try:
        sk.cau_chuyen(stt, kw)
    except sk.LoiBai as e:
        raise RuntimeError(kw["id"] + " stt %s: %s" % (stt, e))
    BAI.append(kw)


# --- Số học ---
b(id="demchuk", cat="sohoc", level="de", title="ĐẾM CHỮ K", tep="DEMCHUK", io="hai", tra="so",
  nghia={"n": "số tự nhiên cần xét", "k": "chữ số cần đếm"},
  src="""
def solve(n, k):
    d = 0
    while n > 0:
        if n % 10 == k:
            d = d + 1
        n = n // 10
    return d
""",
  sub40={"nmin": 10, "nmax": 999, "kmin": 0, "kmax": 9},
  sub60={"nmin": 10, "nmax": 999999, "kmin": 0, "kmax": 9},
  mau=[{"n": 252, "k": 2}, {"n": 222, "k": 2}, {"n": 135, "k": 1}],
  viec="đếm số lần chữ k xuất hiện",
  chi="Phiếu ghi một số n và một chữ số k",
  rule="Lần lượt lấy chữ số cuối của n, gặp đúng k thì đếm thêm một, rồi bỏ chữ số đó",
  vidu="số 252 với k bằng 2 thì đếm được 2 lần",
  muc="số lần chữ k xuất hiện trong n",
  yeu="Đếm chữ số k xuất hiện bao nhiêu lần trong số n.",
  y="Đếm chữ số cuối bằng k.")

b(id="tongvtc", cat="sohoc", level="de", title="VỊ TRÍ CHẴN", tep="TONGVTC", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = 0
    i = 1
    while n > 0:
        d = n % 10
        if i % 2 == 0:
            s = s + d
        n = n // 10
        i = i + 1
    return s
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 1234}, {"n": 5678}, {"n": 2468}],
  viec="cộng các chữ số đứng ở vị trí chẵn",
  chi="Vị trí đếm từ phải sang trái và bắt đầu bằng 1",
  rule="Chữ số tận cùng là vị trí 1, cứ sang trái thì vị trí tăng một, chỉ cộng chữ số ở vị trí chẵn",
  vidu="số 1234 thì cộng 3 và 1 được 4",
  muc="tổng các chữ số ở vị trí chẵn",
  yeu="Tính tổng các chữ số đứng ở vị trí chẵn, đếm từ phải sang trái.",
  y="Cộng chữ số khi chỉ số lượt là chẵn.")

b(id="chudau", cat="sohoc", level="de", title="CHỮ SỐ ĐẦU", tep="CHUDAU", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    while n >= 10:
        n = n // 10
    return n
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 1000000},
  mau=[{"n": 25}, {"n": 307}, {"n": 4821}],
  viec="tìm chữ số đứng đầu của n",
  chi="Số được viết liền nhau trên phiếu bài",
  rule="Cứ bỏ chữ số cuối cho đến khi n chỉ còn một chữ số, chữ số còn lại chính là chữ số đầu",
  vidu="số 307 bỏ hai lần thì còn 3",
  muc="chữ số đầu tiên của n",
  yeu="Tìm chữ số đứng đầu của số n.",
  y="Bỏ chữ số cuối đến khi còn một chữ.")

b(id="demcuoi0", cat="sohoc", level="tb", title="SỐ 0 Ở CUỐI", tep="SOOCUOI", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    d = 0
    while n % 10 == 0:
        d = d + 1
        n = n // 10
    return d
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 1000000},
  mau=[{"n": 100}, {"n": 12000}, {"n": 70}],
  viec="đếm các chữ số 0 đứng liền ở cuối",
  chi="Chỉ những số 0 sát mép phải mới được đếm",
  rule="Chừng nào chữ số cuối còn là 0 thì đếm thêm một và bỏ chữ số đó, dừng khi gặp chữ khác 0",
  vidu="số 100 có hai số 0 ở cuối nên kết quả là 2",
  muc="số chữ số 0 đứng liền ở cuối n",
  yeu="Đếm có bao nhiêu chữ số 0 đứng liền nhau ở cuối số n.",
  y="Đếm số lần chia hết cho 10 ở đuôi.")

b(id="chanhet", cat="sohoc", level="tb", title="CHỮ SỐ CHẴN", tep="CHUCHEN", io="mot", tra="yn",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    while n > 0:
        if n % 10 % 2 != 0:
            return False
        n = n // 10
    return True
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 248}, {"n": 258}, {"n": 246}],
  viec="xem mọi chữ số của n có chẵn không",
  chi="Chỉ cần một chữ số lẻ là kết luận đổi ngay",
  rule="Xét từng chữ số, gặp chữ số lẻ thì kết luận NO, nếu đi hết mà không gặp thì kết luận YES",
  vidu="số 248 toàn chữ chẵn nên in YES, số 258 có chữ 5 nên in NO",
  muc="YES nếu mọi chữ số đều chẵn, NO nếu không",
  yeu="Cho biết mọi chữ số của n có đều là chữ số chẵn hay không.",
  y="Gặp chữ số lẻ thì NO.")

b(id="tongnguoc", cat="sohoc", level="tb", title="CỘNG SỐ ĐẢO", tep="CONGDAO", io="mot", tra="so",
  nghia={"n": "số tự nhiên ban đầu"},
  src="""
def solve(n):
    goc = n
    m = 0
    while n > 0:
        m = m * 10 + (n % 10)
        n = n // 10
    return goc + m
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 123}, {"n": 48}, {"n": 25}],
  viec="cộng số ban đầu với số viết ngược",
  chi="Số viết ngược giữ nguyên các chữ số của n",
  rule="Viết lại các chữ số của n từ phải sang trái thành một số mới, rồi cộng số mới với n",
  vidu="số 123 viết ngược là 321, cộng lại được 444",
  muc="tổng của n và số viết ngược của n",
  yeu="Viết số n theo chiều ngược rồi cộng với chính n.",
  y="Dựng số đảo rồi cộng với n.")

b(id="demthua", cat="sohoc", level="nc", title="THỪA SỐ NGUYÊN TỐ", tep="DEMTHUA", io="mot", tra="so",
  nghia={"n": "số tự nhiên lớn hơn 1"},
  src="""
def solve(n):
    d = 0
    while n % 2 == 0:
        d = d + 1
        n = n // 2
    i = 3
    while i * i <= n:
        while n % i == 0:
            d = d + 1
            n = n // i
        i = i + 2
    if n > 1:
        d = d + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 500},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 16}, {"n": 30}],
  viec="đếm số thừa số nguyên tố kể cả lặp",
  chi="Mỗi lần chia được thì đếm thêm một lần",
  rule="Cứ chia được cho một số nguyên tố thì đếm một và chia tiếp, làm đến khi n về 1",
  vidu="số 12 bằng 2 nhân 2 nhân 3 nên đếm được 3",
  muc="số thừa số nguyên tố của n kể cả thừa số lặp",
  yeu="Đếm số thừa số nguyên tố của n, thừa số lặp vẫn tính.",
  y="Chia dần cho 2 rồi các số lẻ.")

b(id="khongcp", cat="sohoc", level="nc", title="KHÔNG CHIA CHÍNH PHƯƠNG", tep="KHONGCP", io="mot", tra="yn",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    i = 2
    while i * i <= n:
        if n % (i * i) == 0:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 400},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 30}, {"n": 18}],
  viec="xem n có bị một số chính phương lớn hơn 1 chia hết không",
  chi="Số chính phương 1 không dùng để kết luận",
  rule="Thử các số i từ 2 trở đi, nếu i nhân i chia hết n thì in NO, thử hết mà không gặp thì in YES",
  vidu="số 12 chia hết cho 4 nên in NO, số 30 thì in YES",
  muc="YES nếu không có số chính phương lớn hơn 1 nào chia hết n, NO nếu có",
  yeu="Cho biết n có tránh được mọi ước là số chính phương lớn hơn 1 hay không.",
  y="Thấy i nhân i chia hết n thì NO.")

# --- Chia hết ---
b(id="tongthieu", cat="chiahet", level="de", title="TỔNG ƯỚC THIẾU", tep="TONGTHIEU", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i < n:
        if n % i == 0:
            s = s + i
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 200},
  sub60={"nmin": 2, "nmax": 20000},
  mau=[{"n": 6}, {"n": 8}, {"n": 10}],
  viec="cộng các ước của n trừ chính n",
  chi="Ước phải nhỏ hơn n mới được cộng",
  rule="Xét mọi số từ 1 đến n trừ 1, số nào chia hết n thì cộng vào tổng",
  vidu="số 6 có các ước 1 2 3, cộng được 6",
  muc="tổng các ước dương nhỏ hơn n",
  yeu="Tính tổng các ước dương của n, không tính chính n.",
  y="Cộng mọi i nhỏ hơn n mà n chia hết cho i.")

b(id="chiachu", cat="chiahet", level="de", title="CHIA CHO CHỮ SỐ", tep="CHIACHU", io="mot", tra="yn",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = 0
    x = n
    while x > 0:
        s = s + (x % 10)
        x = x // 10
    if n % s == 0:
        return True
    return False
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 24}, {"n": 23}, {"n": 36}],
  viec="xem n có chia hết cho tổng chữ số không",
  chi="Tổng chữ số của n luôn lớn hơn 0",
  rule="Cộng mọi chữ số của n được một số s, n chia hết cho s thì in YES, không thì in NO",
  vidu="số 24 có tổng chữ số 6 và 24 chia hết cho 6 nên in YES",
  muc="YES nếu n chia hết cho tổng chữ số, NO nếu không",
  yeu="Cho biết n có chia hết cho tổng các chữ số của n hay không.",
  y="So phần dư của n cho tổng chữ số.")

b(id="timboi", cat="chiahet", level="de", title="BỘI GẦN NHẤT", tep="TIMBOI", io="hai", tra="so",
  nghia={"n": "số bắt đầu", "k": "số chia"},
  src="""
def solve(n, k):
    while n % k != 0:
        n = n + 1
    return n
""",
  sub40={"nmin": 2, "nmax": 200, "kmin": 2, "kmax": 30},
  sub60={"nmin": 2, "nmax": 1000000, "kmin": 2, "kmax": 100},
  mau=[{"n": 10, "k": 3}, {"n": 14, "k": 5}, {"n": 8, "k": 3}],
  viec="tìm số nhỏ nhất không nhỏ hơn n mà chia hết cho k",
  chi="Được phép giữ nguyên n nếu n đã chia hết cho k",
  rule="Nếu n chưa chia hết cho k thì tăng n thêm 1 và thử lại, dừng ở số đầu tiên chia hết",
  vidu="từ 10 với k bằng 3 thì số cần tìm là 12",
  muc="số nhỏ nhất không nhỏ hơn n và chia hết cho k",
  yeu="Tìm số nhỏ nhất, không nhỏ hơn n, chia hết cho k.",
  y="Tăng n cho đến khi chia hết cho k.")

b(id="uocday", cat="chiahet", level="tb", title="ƯỚC CỦA CẢ DÃY", tep="UOCDAY", io="day", tra="so",
  nghia={"n": "số lượng số", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    g = a[0]
    i = 1
    while i < n:
        x = g
        y = a[i]
        while y != 0:
            r = x % y
            x = y
            y = r
        g = x
        i = i + 1
    return g
""",
  sub40={"nmin": 2, "nmax": 10, "amin": 1, "amax": 80},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "a": [12, 18, 30]}, {"n": 3, "a": [8, 12, 20]}, {"n": 4, "a": [9, 12, 15, 21]}],
  viec="tìm ước chung lớn nhất của cả dãy",
  chi="Ước chung phải chia hết mọi số trong dãy",
  rule="Lấy ước chung của số đầu với số kế, rồi lấy kết quả đó với số tiếp theo cho đến hết dãy",
  vidu="dãy 12 18 30 có ước chung lớn nhất là 6",
  muc="ước chung lớn nhất của mọi số trong dãy",
  yeu="Tìm ước chung lớn nhất của n số trên một dòng.",
  y="Gộp ước chung lần lượt từng số.")

b(id="nguyencung", cat="chiahet", level="tb", title="HAI SỐ NGUYÊN CÙNG NHAU", tep="NGUYENCUNG", io="hai", tra="yn",
  nghia={"a": "số thứ nhất", "b": "số thứ hai"},
  src="""
def solve(a, b):
    while b != 0:
        r = a % b
        a = b
        b = r
    if a == 1:
        return True
    return False
""",
  sub40={"amin": 2, "amax": 80, "bmin": 2, "bmax": 80},
  sub60={"amin": 2, "amax": 1000000, "bmin": 2, "bmax": 1000000},
  mau=[{"a": 8, "b": 15}, {"a": 8, "b": 12}, {"a": 9, "b": 14}],
  viec="xem hai số có nguyên cùng nhau không",
  chi="Hai số nguyên cùng nhau khi ước chung lớn nhất là 1",
  rule="Tìm ước chung lớn nhất của a và b, nếu ước đó bằng 1 thì in YES, ngược lại in NO",
  vidu="8 và 15 có ước chung lớn nhất bằng 1 nên in YES",
  muc="YES nếu ước chung lớn nhất là 1, NO nếu lớn hơn",
  yeu="Cho biết a và b có nguyên cùng nhau hay không.",
  y="Euclid rồi so với 1.")

b(id="tonggcd", cat="chiahet", level="tb", title="TỔNG ƯỚC THEO MỐC", tep="TONGGCD", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        a = i
        b = n
        while b != 0:
            r = a % b
            a = b
            b = r
        s = s + a
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 30},
  sub60={"nmin": 2, "nmax": 4000},
  mau=[{"n": 6}, {"n": 4}, {"n": 5}],
  viec="cộng ước chung của từng số từ 1 đến n với n",
  chi="Mỗi số i lấy ước chung lớn nhất với n rồi cộng",
  rule="Với mỗi i từ 1 đến n, tìm ước chung lớn nhất của i và n, rồi cộng các ước đó lại",
  vidu="với n bằng 4 thì cộng 1 2 1 4 được 8",
  muc="tổng ước chung lớn nhất của i và n",
  yeu="Tính tổng ước chung lớn nhất của i và n, với i chạy từ 1 đến n.",
  y="Cộng gcd(i, n) cho i từ 1 đến n.")

b(id="tichnt", cat="chiahet", level="nc", title="TÍCH THỪA SỐ", tep="TICHNT", io="mot", tra="so",
  nghia={"n": "số tự nhiên lớn hơn 1"},
  src="""
def solve(n):
    t = 1
    if n % 2 == 0:
        t = t * 2
        while n % 2 == 0:
            n = n // 2
    i = 3
    while i * i <= n:
        if n % i == 0:
            t = t * i
            while n % i == 0:
                n = n // i
        i = i + 2
    if n > 1:
        t = t * n
    return t
""",
  sub40={"nmin": 2, "nmax": 500},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 30}, {"n": 8}],
  viec="nhân các thừa số nguyên tố khác nhau của n",
  chi="Thừa số lặp lại chỉ được lấy một lần",
  rule="Phân tích n ra thừa số nguyên tố, mỗi thừa số khác nhau chỉ nhân một lần vào kết quả",
  vidu="số 12 có thừa số 2 và 3 nên tích là 6",
  muc="tích các thừa số nguyên tố khác nhau của n",
  yeu="Tính tích các thừa số nguyên tố khác nhau của n.",
  y="Nhân mỗi ước nguyên tố đúng một lần.")

b(id="demphi", cat="chiahet", level="nc", title="ĐẾM SỐ NGUYÊN CÙNG", tep="DEMPHI", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i <= n:
        a = i
        b = n
        while b != 0:
            r = a % b
            a = b
            b = r
        if a == 1:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 40},
  sub60={"nmin": 2, "nmax": 3000},
  mau=[{"n": 8}, {"n": 7}, {"n": 5}],
  viec="đếm số i từ 1 đến n nguyên cùng nhau với n",
  chi="Số i nguyên cùng n khi ước chung lớn nhất là 1",
  rule="Xét từng i từ 1 đến n, nếu ước chung lớn nhất của i và n bằng 1 thì đếm thêm một",
  vidu="với n bằng 8 thì các số 1 3 5 7 được đếm, hết 4 số",
  muc="số lượng i nguyên cùng nhau với n",
  yeu="Đếm có bao nhiêu số từ 1 đến n nguyên cùng nhau với n.",
  y="Đếm i mà gcd(i, n) bằng 1.")

# --- Đời sống ---
b(id="doito", cat="doisong", level="de", title="ĐỔI TỜ HAI MƯƠI", tep="DOITO", io="mot", tra="nhieu",
  nghia={"n": "số tiền nghìn đồng"},
  src="""
def solve(n):
    d = 0
    while n >= 20:
        n = n - 20
        d = d + 1
    return d, n
""",
  sub40={"nmin": 21, "nmax": 200},
  sub60={"nmin": 21, "nmax": 1000000},
  mau=[{"n": 50}, {"n": 73}, {"n": 45}],
  ra="In ra hai số trên một dòng: số tờ 20 nghìn và số tiền còn lại.",
  viec="đổi tiền sang các tờ 20 nghìn",
  chi="Phần lẻ không đủ một tờ thì để nguyên",
  rule="Cứ đủ 20 thì lấy một tờ và bớt 20, làm đến khi còn dưới 20, in số tờ rồi số tiền còn",
  vidu="50 nghìn đổi được 2 tờ và còn 10",
  muc="số tờ 20 nghìn và số tiền còn lại",
  yeu="Đổi n nghìn đồng lấy nhiều tờ 20 nghìn nhất, in số tờ và số tiền còn.",
  y="Trừ 20 từng lần rồi in số tờ và phần dư.")

b(id="thoichay", cat="doisong", level="de", title="THỜI GIAN CHẠY", tep="THOICHAY", io="hai", tra="nhieu",
  nghia={"s": "quãng đường mét", "v": "số mét đi được trong một phút"},
  src="""
def solve(s, v):
    phut = (s + v - 1) // v
    gio = phut // 60
    phut = phut % 60
    return gio, phut
""",
  sub40={"smin": 2, "smax": 500, "vmin": 2, "vmax": 40},
  sub60={"smin": 2, "smax": 1000000, "vmin": 2, "vmax": 1000},
  mau=[{"s": 300, "v": 4}, {"s": 200, "v": 3}, {"s": 250, "v": 5}],
  ra="In ra hai số trên một dòng: số giờ và số phút.",
  viec="đổi thời gian chạy ra giờ và phút",
  chi="Nếu còn dư mét thì tính tròn lên một phút",
  rule="Số phút là số lần v mét cần để đi hết s mét, làm tròn lên, rồi tách thành giờ và phút",
  vidu="đi 300 mét mỗi phút 4 mét thì hết 75 phút, tức 1 giờ 15 phút",
  muc="số giờ và số phút cần để đi hết quãng đường",
  yeu="Tính thời gian đi s mét, mỗi phút đi v mét, làm tròn lên từng phút, rồi in giờ và phút.",
  y="Làm tròn số phút rồi tách giờ.")

b(id="giave", cat="doisong", level="de", title="GIÁ VÉ XE", tep="GIAVE", io="mot", tra="so",
  nghia={"km": "số ki lô mét"},
  src="""
def solve(km):
    t = 5
    i = 0
    while i < km:
        t = t + 2
        i = i + 1
    return t
""",
  sub40={"kmmin": 1, "kmmax": 40},
  sub60={"kmmin": 1, "kmmax": 1000000},
  mau=[{"km": 4}, {"km": 7}, {"km": 3}],
  viec="tính giá vé theo từng ki lô mét",
  chi="Vé có 5 nghìn mở cửa rồi mỗi ki lô mét thêm 2 nghìn",
  rule="Bắt đầu từ 5 nghìn, mỗi ki lô mét cộng thêm 2 nghìn, cộng đủ số ki lô mét đã đi",
  vidu="đi 4 ki lô mét thì giá vé là 13 nghìn",
  muc="số tiền vé theo nghìn đồng",
  yeu="Tính giá vé: 5 nghìn lúc lên xe, thêm 2 nghìn mỗi ki lô mét.",
  y="Cộng 2 nghìn cho từng ki lô mét.")

b(id="tiendien", cat="doisong", level="tb", title="TIỀN ĐIỆN", tep="TIENDIEN", io="mot", tra="so",
  nghia={"n": "số ki lô watt giờ"},
  src="""
def solve(n):
    if n <= 50:
        return n * 3
    if n <= 100:
        return 150 + (n - 50) * 5
    return 400 + (n - 100) * 7
""",
  sub40={"nmin": 1, "nmax": 200},
  sub60={"nmin": 1, "nmax": 1000000},
  mau=[{"n": 40}, {"n": 80}, {"n": 120}],
  viec="tính tiền điện theo ba bậc",
  chi="Bậc một đến 50, bậc hai đến 100, phần còn lại là bậc ba",
  rule="50 số đầu giá 3, số tiếp theo đến 100 giá 5, mỗi số vượt 100 giá 7, cộng đủ các bậc",
  vidu="dùng 40 thì tiền là 120, dùng 80 thì tiền là 300",
  muc="số tiền điện phải trả",
  yeu="Tính tiền điện của n ki lô watt giờ theo ba bậc giá 3, 5 và 7.",
  y="Tách ba bậc rồi nhân đơn giá.")

b(id="duoctien", cat="doisong", level="tb", title="ĐỦ ĐỂ MUA", tep="DUOCTIEN", io="ba", tra="yn",
  nghia={"n": "số quyển vở", "a": "giá một quyển", "m": "số tiền đang có"},
  src="""
def solve(n, a, m):
    t = n * a
    if n >= 5:
        t = t - a
    if t <= m:
        return True
    return False
""",
  sub40={"nmin": 1, "nmax": 20, "amin": 2, "amax": 30, "mmin": 2, "mmax": 200},
  sub60={"nmin": 1, "nmax": 1000000, "amin": 2, "amax": 1000, "mmin": 2, "mmax": 1000000},
  mau=[{"n": 6, "a": 10, "m": 55}, {"n": 6, "a": 10, "m": 40}, {"n": 4, "a": 8, "m": 30}],
  viec="xem tiền có đủ mua số vở đã chọn không",
  chi="Mua từ 5 quyển thì được bớt đúng một quyển",
  rule="Tiền phải trả bằng n nhân a, nếu n từ 5 trở lên thì bớt đúng một lần giá a, đủ tiền thì in YES",
  vidu="mua 6 quyển giá 10, được bớt còn 50, có 55 nên in YES",
  muc="YES nếu tiền đủ, NO nếu thiếu",
  yeu="Cho biết m có đủ trả tiền n quyển giá a, được bớt một quyển khi mua từ 5 quyển, hay không.",
  y="Tính tiền sau khi bớt rồi so với m.")

b(id="diemtb", cat="doisong", level="tb", title="ĐIỂM TRUNG BÌNH", tep="DIEMTB", io="ba", tra="so",
  nghia={"a": "điểm bài một", "b": "điểm bài hai", "c": "điểm bài ba"},
  src="""
def solve(a, b, c):
    return (a + b + c) // 3
""",
  sub40={"amin": 1, "amax": 10, "bmin": 1, "bmax": 10, "cmin": 1, "cmax": 10},
  sub60={"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000, "cmin": 1, "cmax": 1000000},
  mau=[{"a": 10, "b": 20, "c": 30}, {"a": 5, "b": 8, "c": 11}, {"a": 4, "b": 8, "c": 9}],
  viec="tính điểm trung bình nguyên của ba bài",
  chi="Phần lẻ sau khi chia ba thì bỏ đi",
  rule="Cộng ba điểm lại rồi chia cho 3, chỉ lấy phần nguyên của thương",
  vidu="ba điểm 10 20 30 cộng được 60, chia 3 còn 20",
  muc="phần nguyên của điểm trung bình ba bài",
  yeu="Tính phần nguyên khi chia tổng ba điểm cho 3.",
  y="Cộng ba điểm rồi chia nguyên cho 3.")

b(id="ditap", cat="doisong", level="nc", title="ĐI VÀ NGHỈ", tep="DITAP", io="ba", tra="so",
  nghia={"s": "quãng đường mét cần đi", "v": "số mét đi trong một lượt", "t": "số phút của một lượt đi"},
  src="""
def solve(s, v, t):
    d = 0
    tong = 0
    while d < s:
        d = d + v
        tong = tong + t
        if d >= s:
            return tong
        tong = tong + 5
    return tong
""",
  sub40={"smin": 2, "smax": 80, "vmin": 2, "vmax": 20, "tmin": 2, "tmax": 15},
  sub60={"smin": 2, "smax": 1000000, "vmin": 2, "vmax": 1000, "tmin": 2, "tmax": 100},
  mau=[{"s": 20, "v": 8, "t": 3}, {"s": 10, "v": 6, "t": 4}, {"s": 15, "v": 10, "t": 2}],
  viec="tính số phút đi bộ có nghỉ giữa chừng",
  chi="Mỗi lượt đi hết v mét mất t phút, nghỉ 5 phút nếu chưa tới",
  rule="Đi một lượt thì cộng t phút và thêm v mét, tới nơi thì dừng, chưa tới thì nghỉ thêm 5 phút rồi đi tiếp",
  vidu="đi 20 mét mỗi lượt 8 mét mất 3 phút thì hết 19 phút",
  muc="tổng số phút cho đến khi đi đủ quãng đường",
  yeu="Tính số phút để đi đủ s mét, mỗi lượt đi v mét mất t phút và nghỉ 5 phút nếu chưa tới.",
  y="Cộng t mỗi lượt và cộng 5 nếu chưa tới.")

b(id="tienbus", cat="doisong", level="nc", title="VÉ XE BUÝT", tep="TIENBUS", io="mot", tra="so",
  nghia={"km": "số ki lô mét"},
  src="""
def solve(km):
    t = 0
    while km >= 10:
        km = km - 10
        t = t + 8
    t = t + km
    return t
""",
  sub40={"kmmin": 1, "kmmax": 80},
  sub60={"kmmin": 1, "kmmax": 1000000},
  mau=[{"km": 25}, {"km": 12}, {"km": 30}],
  viec="tính tiền xe buýt theo cụm 10 ki lô mét",
  chi="Mỗi cụm 10 ki lô mét giá 8 nghìn, phần lẻ mỗi ki lô mét 1 nghìn",
  rule="Cứ đủ 10 ki lô mét thì cộng 8 nghìn và bớt 10, phần còn lại mỗi ki lô mét cộng 1 nghìn",
  vidu="đi 25 ki lô mét thì tiền là 21 nghìn",
  muc="số tiền vé xe buýt theo nghìn đồng",
  yeu="Tính tiền xe: mỗi 10 ki lô mét giá 8 nghìn, số ki lô mét lẻ giá 1 nghìn mỗi ki lô mét.",
  y="Trừ 10 và cộng 8, phần lẻ cộng thẳng.")

# --- Ngày giờ ---
b(id="tongthang", cat="ngaygio", level="de", title="TỔNG THÁNG", tep="TONGTHANG", io="hai", tra="so",
  nghia={"y": "số năm", "m": "số tháng lẻ"},
  src="""
def solve(y, m):
    t = m
    i = 0
    while i < y:
        t = t + 12
        i = i + 1
    return t
""",
  sub40={"ymin": 1, "ymax": 20, "mmin": 1, "mmax": 12},
  sub60={"ymin": 1, "ymax": 1000000, "mmin": 1, "mmax": 12},
  mau=[{"y": 3, "m": 5}, {"y": 2, "m": 8}, {"y": 4, "m": 6}],
  viec="đổi số năm và số tháng lẻ ra tổng tháng",
  chi="Mỗi năm tính tròn 12 tháng rồi cộng tháng lẻ",
  rule="Bắt đầu từ m tháng, mỗi năm cộng thêm 12 tháng, cộng đủ y năm",
  vidu="3 năm và 5 tháng thì tổng là 41 tháng",
  muc="tổng số tháng của y năm và m tháng",
  yeu="Đổi y năm và m tháng lẻ ra tổng số tháng.",
  y="Cộng 12 cho từng năm rồi cộng m.")

b(id="buoisang", cat="ngaygio", level="de", title="BUỔI SÁNG", tep="BUOISANG", io="mot", tra="yn",
  nghia={"h": "giờ theo đồng hồ 24 giờ"},
  src="""
def solve(h):
    if h >= 5:
        if h < 12:
            return True
    return False
""",
  sub40={"hmin": 0, "hmax": 15},
  sub60={"hmin": 0, "hmax": 23},
  mau=[{"h": 8}, {"h": 14}, {"h": 6}],
  viec="xem giờ h có thuộc buổi sáng không",
  chi="Buổi sáng tính từ 5 giờ đến trước 12 giờ",
  rule="Nếu giờ từ 5 trở lên và còn nhỏ hơn 12 thì in YES, các giờ khác in NO",
  vidu="8 giờ là buổi sáng nên in YES, 14 giờ in NO",
  muc="YES nếu là buổi sáng, NO nếu không",
  yeu="Cho biết giờ h có nằm trong buổi sáng từ 5 giờ đến trước 12 giờ hay không.",
  y="Đúng khi giờ từ 5 đến 11.")

b(id="tuanle", cat="ngaygio", level="de", title="TUẦN VÀ NGÀY", tep="TUANLE", io="mot", tra="nhieu",
  nghia={"n": "tổng số ngày"},
  src="""
def solve(n):
    return n // 7, n % 7
""",
  sub40={"nmin": 8, "nmax": 60},
  sub60={"nmin": 8, "nmax": 1000000},
  mau=[{"n": 20}, {"n": 30}, {"n": 15}],
  ra="In ra hai số trên một dòng: số tuần và số ngày lẻ.",
  viec="đổi số ngày ra tuần và ngày lẻ",
  chi="Một tuần tính đủ 7 ngày",
  rule="Lấy số tuần là số lần đủ 7 ngày, phần ngày chưa đủ một tuần viết bên cạnh",
  vidu="20 ngày là 2 tuần và 6 ngày",
  muc="số tuần đủ và số ngày còn lẻ",
  yeu="Đổi n ngày ra số tuần đủ 7 ngày và số ngày còn lại.",
  y="Chia cho 7 lấy thương và phần dư.")

b(id="demthu", cat="ngaygio", level="tb", title="ĐẾM THỨ SÁU", tep="DEMTHU", io="hai", tra="so",
  nghia={"n": "số ngày cần xét", "k": "thứ của ngày đầu, 0 là Chủ nhật"},
  src="""
def solve(n, k):
    d = 0
    i = 0
    while i < n:
        if (k + i) % 7 == 5:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 40, "kmin": 0, "kmax": 6},
  sub60={"nmin": 1, "nmax": 1000000, "kmin": 0, "kmax": 6},
  mau=[{"n": 20, "k": 3}, {"n": 15, "k": 1}, {"n": 13, "k": 4}],
  viec="đếm số ngày thứ Sáu trong n ngày",
  chi="Thứ được đánh 0 là Chủ nhật và 5 là thứ Sáu",
  rule="Ngày đầu có thứ k, ngày sau tăng một và quay lại 0 khi tới 7, đếm những ngày có thứ 5",
  vidu="20 ngày bắt đầu từ thứ 3 thì có 3 ngày thứ Sáu",
  muc="số ngày thứ Sáu trong đoạn n ngày",
  yeu="Đếm có bao nhiêu ngày thứ Sáu trong n ngày liên tiếp, ngày đầu là thứ k.",
  y="Đếm các ngày có thứ bằng 5.")

b(id="giochung", cat="ngaygio", level="tb", title="GIỜ CÙNG NHAU", tep="GIOCHUNG", io="bon", tra="so",
  nghia={"a": "phút bắt đầu của bạn một", "b": "phút kết thúc của bạn một", "c": "phút bắt đầu của bạn hai", "d": "phút kết thúc của bạn hai"},
  src="""
def solve(a, b, c, d):
    lo = a
    if c > lo:
        lo = c
    hi = b
    if d < hi:
        hi = d
    if hi > lo:
        return hi - lo
    return 0
""",
  sub40={"amin": 0, "amax": 200, "bmin": 0, "bmax": 200, "cmin": 0, "cmax": 200, "dmin": 0, "dmax": 200},
  sub60={"amin": 0, "amax": 1440, "bmin": 0, "bmax": 1440, "cmin": 0, "cmax": 1440, "dmin": 0, "dmax": 1440},
  mau=[{"a": 10, "b": 100, "c": 40, "d": 80}, {"a": 10, "b": 50, "c": 30, "d": 90}, {"a": 5, "b": 40, "c": 20, "d": 30}],
  viec="tính số phút hai bạn cùng có mặt",
  chi="Mỗi bạn có một đoạn phút từ lúc đến đến lúc về",
  rule="Lấy mốc vào muộn hơn và mốc ra sớm hơn, nếu mốc ra còn sau mốc vào thì hiệu hai mốc là số phút chung",
  vidu="một bạn từ phút 10 đến 100, bạn kia từ 40 đến 80, chung 40 phút",
  muc="số phút hai đoạn thời gian chồng lên nhau",
  yeu="Tính số phút chung của hai đoạn thời gian, in 0 nếu hai đoạn không chồng nhau.",
  y="Hiệu của điểm vào muộn và điểm ra sớm.")

b(id="demnghi", cat="ngaygio", level="tb", title="NGÀY NGHỈ", tep="DEMNGHI", io="hai", tra="so",
  nghia={"n": "số ngày cần xét", "k": "thứ của ngày đầu, 0 là Chủ nhật"},
  src="""
def solve(n, k):
    d = 0
    i = 0
    while i < n:
        w = (k + i) % 7
        if w == 0:
            d = d + 1
        if w == 6:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 40, "kmin": 0, "kmax": 6},
  sub60={"nmin": 1, "nmax": 1000000, "kmin": 0, "kmax": 6},
  mau=[{"n": 14, "k": 2}, {"n": 10, "k": 1}, {"n": 20, "k": 3}],
  viec="đếm số ngày Chủ nhật và thứ Bảy",
  chi="Thứ 0 là Chủ nhật và thứ 6 là thứ Bảy",
  rule="Ngày đầu có thứ k, các ngày sau tăng dần và quay về 0 sau thứ 6, đếm ngày có thứ 0 hoặc thứ 6",
  vidu="14 ngày bắt đầu từ thứ 2 thì có 4 ngày nghỉ",
  muc="số ngày Chủ nhật hoặc thứ Bảy",
  yeu="Đếm số ngày Chủ nhật và thứ Bảy trong n ngày, ngày đầu là thứ k.",
  y="Đếm thứ 0 và thứ 6.")

b(id="doiphut", cat="ngaygio", level="nc", title="ĐỔI PHÚT DÀI", tep="DOIPHUT", io="mot", tra="nhieu",
  nghia={"p": "tổng số phút"},
  src="""
def solve(p):
    d = 0
    while p >= 1440:
        p = p - 1440
        d = d + 1
    h = 0
    while p >= 60:
        p = p - 60
        h = h + 1
    return d, h, p
""",
  sub40={"pmin": 100, "pmax": 5000},
  sub60={"pmin": 100, "pmax": 1000000},
  mau=[{"p": 2000}, {"p": 4000}, {"p": 1500}],
  ra="In ra ba số trên một dòng: số ngày, số giờ và số phút.",
  viec="đổi một số phút lớn ra ngày giờ và phút",
  chi="Một ngày có 1440 phút và một giờ có 60 phút",
  rule="Cứ đủ 1440 phút thì tính một ngày và bớt 1440, phần còn cứ đủ 60 thì tính một giờ, in ngày giờ rồi phút",
  vidu="2000 phút là 1 ngày 9 giờ 20 phút",
  muc="số ngày, số giờ và số phút còn lại",
  yeu="Đổi p phút ra số ngày, số giờ và số phút còn lại.",
  y="Trừ 1440 từng ngày rồi trừ 60 từng giờ.")

b(id="ngaytoi", cat="ngaygio", level="nc", title="ĐẾN ĐÚNG THỨ", tep="NGAYTOI", io="hai", tra="so",
  nghia={"k": "thứ hôm nay, 0 là Chủ nhật", "t": "thứ cần tới"},
  src="""
def solve(k, t):
    d = 0
    while k != t:
        k = k + 1
        if k == 7:
            k = 0
        d = d + 1
    return d
""",
  sub40={"kmin": 1, "kmax": 5, "tmin": 1, "tmax": 5},
  sub60={"kmin": 0, "kmax": 6, "tmin": 0, "tmax": 6},
  mau=[{"k": 1, "t": 5}, {"k": 3, "t": 1}, {"k": 2, "t": 5}],
  viec="đếm số ngày phải chờ đến đúng thứ t",
  chi="Nếu hôm nay đã là thứ t thì số ngày chờ là 0",
  rule="Mỗi ngày thứ tăng một, tới 7 thì quay về 0, đếm số ngày cho đến khi thứ bằng t",
  vidu="từ thứ 1 đến thứ 5 thì chờ 4 ngày",
  muc="số ngày phải chờ",
  yeu="Đếm phải chờ bao nhiêu ngày để từ thứ k tới đúng thứ t.",
  y="Tăng thứ và cuộn ở 7 cho đến khi gặp t.")

# --- Dãy số ---
b(id="tonglech", cat="dayso", level="de", title="TỔNG VỊ TRÍ LẺ", tep="TONGVILE", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        if i % 2 != 0:
            s = s + a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [4, 1, 7, 2]}, {"n": 5, "a": [5, 3, 3, 8, 1]}, {"n": 3, "a": [2, 9, 4]}],
  viec="cộng các số đứng ở vị trí lẻ trong dãy",
  chi="Vị trí đếm từ 0, chỉ cộng các vị trí 1 3 5",
  rule="Đi từ trái sang phải, vị trí bắt đầu là 0, chỉ cộng phần tử khi vị trí là số lẻ",
  vidu="dãy 4 1 7 2 thì cộng 1 và 2 được 3",
  muc="tổng các phần tử ở vị trí lẻ",
  yeu="Tính tổng các phần tử đứng ở vị trí lẻ, vị trí đầu tiên tính là 0.",
  y="Cộng a[i] khi i lẻ.")

b(id="tongtruoc", cat="dayso", level="de", title="TỔNG DỒN", tep="TONGDON", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    s = 0
    i = 0
    while i < n:
        s = s + a[i]
        b.append(s)
        i = i + 1
    return b
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 3, "a": [1, 2, 3]}, {"n": 4, "a": [2, 5, 1, 4]}, {"n": 3, "a": [4, 1, 2]}],
  ra="In ra n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="tính tổng dồn từ đầu dãy đến từng vị trí",
  chi="Số thứ i là tổng của i phần tử đầu tiên",
  rule="Đi từ trái sang phải, cộng dần từng số và ghi tổng mới ngay sau mỗi lần cộng",
  vidu="dãy 1 2 3 cho các tổng 1 rồi 3 rồi 6",
  muc="dãy các tổng dồn",
  yeu="Với mỗi vị trí, in tổng các phần tử từ đầu dãy đến vị trí đó.",
  y="Cộng dồn và ghi từng tổng.")

b(id="lonthu2", cat="dayso", level="de", title="LỚN THỨ HAI", tep="LONTHU2", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    m1 = a[0]
    m2 = a[1]
    if m2 > m1:
        t = m1
        m1 = m2
        m2 = t
    i = 2
    while i < n:
        if a[i] > m1:
            m2 = m1
            m1 = a[i]
        else:
            if a[i] > m2:
                m2 = a[i]
        i = i + 1
    return m2
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 50},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [4, 1, 7, 2]}, {"n": 4, "a": [9, 3, 8, 5]}, {"n": 3, "a": [5, 5, 1]}],
  viec="tìm số lớn thứ hai trong dãy",
  chi="Hai số bằng nhau vẫn được tính là hai lần xuất hiện",
  rule="Giữ số lớn nhất và số đứng ngay sau nó, gặp số lớn hơn thì đẩy số lớn cũ xuống vị trí thứ hai",
  vidu="dãy 4 1 7 2 có số lớn nhất 7 và số lớn thứ hai là 4",
  muc="giá trị lớn thứ hai trong dãy",
  yeu="Tìm giá trị lớn thứ hai trong dãy. Số bằng nhau được tính đủ số lần xuất hiện.",
  y="Theo dõi giá trị lớn nhất và lớn kế.")

b(id="tongbang", cat="dayso", level="tb", title="HAI SỐ THÀNH K", tep="HAITONG", io="dayk", tra="yn",
  nghia={"n": "số phần tử", "k": "tổng cần đạt", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[i] + a[j] == k:
                return True
            j = j + 1
        i = i + 1
    return False
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 40, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 400, "kmin": 2, "kmax": 2000, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "k": 6, "a": [1, 4, 5, 2]}, {"n": 3, "k": 10, "a": [1, 2, 3]}, {"n": 2, "k": 8, "a": [4, 4]}],
  viec="xem có hai số khác vị trí cộng lại bằng k không",
  chi="Hai số phải đứng ở hai vị trí khác nhau",
  rule="Thử mọi cặp hai vị trí khác nhau, nếu có cặp cộng đúng bằng k thì in YES, thử hết không có thì in NO",
  vidu="dãy 1 4 5 2 với k bằng 6 có 1 cộng 5 nên in YES",
  muc="YES nếu có hai số cộng bằng k, NO nếu không",
  yeu="Cho biết trong dãy có hai phần tử ở hai vị trí khác nhau cộng lại bằng k hay không.",
  y="Thử mọi cặp i nhỏ hơn j.")

b(id="tongke", cat="dayso", level="tb", title="CẶP KỀ LỚN", tep="CAPKE", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    m = a[0] + a[1]
    i = 1
    while i < n - 1:
        s = a[i] + a[i + 1]
        if s > m:
            m = s
        i = i + 1
    return m
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 40},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 5, 2, 8]}, {"n": 4, "a": [4, 1, 6, 3]}, {"n": 3, "a": [2, 9, 4]}],
  viec="tìm tổng lớn nhất của hai số đứng cạnh nhau",
  chi="Chỉ cộng hai ô kề nhau, không nhảy cóc",
  rule="Cộng từng cặp hai số đứng liền, giữ lại tổng lớn nhất trong các cặp đó",
  vidu="dãy 1 5 2 8 có cặp 2 và 8 cộng được 10",
  muc="tổng lớn nhất của hai phần tử kề nhau",
  yeu="Tìm tổng lớn nhất của hai phần tử đứng cạnh nhau.",
  y="Giữ tổng kề lớn nhất.")

b(id="cumtang", cat="dayso", level="tb", title="CỤM TĂNG", tep="CUMTANG", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    dai = 1
    m = 1
    i = 1
    while i < n:
        if a[i] > a[i - 1]:
            dai = dai + 1
            if dai > m:
                m = dai
        else:
            dai = 1
        i = i + 1
    return m
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [1, 2, 3, 1, 2]}, {"n": 7, "a": [4, 1, 2, 1, 2, 3, 4]}, {"n": 4, "a": [5, 1, 2, 3]}],
  viec="tìm đoạn tăng liên tiếp dài nhất",
  chi="Đoạn phải gồm các ô đứng liền và số sau lớn hơn số trước",
  rule="Đi từ trái sang phải, số sau lớn hơn số trước thì nối dài đoạn, không thì bắt đầu đoạn mới, giữ độ dài lớn nhất",
  vidu="dãy 1 2 3 1 2 có đoạn tăng dài nhất gồm 3 số",
  muc="độ dài đoạn tăng liên tiếp dài nhất",
  yeu="Tìm độ dài lớn nhất của một đoạn các số đứng liền, mỗi số lớn hơn số ngay trước.",
  y="Kéo dài khi số sau lớn hơn, không thì đặt lại.")

b(id="daylech", cat="dayso", level="nc", title="ĐỘ LỆCH KỀ", tep="DAYLECH", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    i = 1
    while i < n:
        if a[i] >= a[i - 1]:
            b.append(a[i] - a[i - 1])
        else:
            b.append(a[i - 1] - a[i])
        i = i + 1
    return b
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 4, 2, 2]}, {"n": 3, "a": [5, 1, 8]}, {"n": 4, "a": [3, 8, 1, 6]}],
  ra="In ra n trừ 1 số trên một dòng, cách nhau bởi một dấu cách.",
  viec="ghi độ chênh của từng cặp số đứng cạnh nhau",
  chi="Độ chênh luôn là số không âm",
  rule="Với mỗi cặp hai số liền nhau, lấy số lớn trừ số nhỏ rồi ghi thành một số mới",
  vidu="dãy 1 4 2 2 cho các độ chênh 3 2 0",
  muc="dãy các độ chênh của hai phần tử kề nhau",
  yeu="In độ chênh của từng cặp phần tử đứng cạnh nhau, lấy số lớn trừ số nhỏ.",
  y="Ghi hiệu không âm của từng cặp kề.")

b(id="daymax", cat="dayso", level="nc", title="MỐC TỪ TRÁI", tep="MOCTRAI", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    m = a[0]
    i = 0
    while i < n:
        if a[i] > m:
            m = a[i]
        b.append(m)
        i = i + 1
    return b
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 3, 2, 5]}, {"n": 4, "a": [4, 1, 6, 6]}, {"n": 3, "a": [2, 8, 3]}],
  ra="In ra n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="ghi số lớn nhất đã gặp từ đầu dãy đến từng vị trí",
  chi="Ô đầu giữ nguyên, ô sau chỉ tăng khi gặp số lớn hơn",
  rule="Đi từ trái sang phải, mỗi ô ghi số lớn nhất trong các ô từ đầu dãy đến chính ô đó",
  vidu="dãy 1 3 2 5 cho dãy mốc 1 3 3 5",
  muc="dãy số lớn nhất tính đến từng vị trí",
  yeu="Với mỗi vị trí, in số lớn nhất trong đoạn từ đầu dãy đến vị trí đó.",
  y="Cập nhật mốc lớn và ghi ra từng ô.")

# --- Xâu ---
b(id="demtangx", cat="xau", level="de", title="CHỮ TĂNG", tep="CHUTANG", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    d = 0
    i = 1
    while i < len(s):
        if ord(s[i]) > ord(s[i - 1]):
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 100000},
  mau=[{"s": "abcde"}, {"s": "zba"}, {"s": "ace"}],
  viec="đếm chỗ chữ sau đứng sau chữ trước trong bảng chữ cái",
  chi="Chỉ so hai chữ đứng cạnh nhau",
  rule="Đi từ trái sang phải, chữ sau có thứ tự lớn hơn chữ ngay trước thì đếm thêm một",
  vidu="xâu abcde có 4 chỗ chữ sau lớn hơn chữ trước",
  muc="số chỗ hai chữ liền có chữ sau lớn hơn",
  yeu="Đếm số vị trí mà chữ đứng sau lớn hơn chữ đứng ngay trước trong bảng chữ cái.",
  y="So mã của hai chữ kề.")

b(id="nuatruoc", cat="xau", level="de", title="NỬA ĐẦU", tep="NUATRUOC", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    n = len(s)
    t = ""
    i = 0
    h = n // 2
    while i < h:
        t = t + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 2000},
  mau=[{"s": "abcdef"}, {"s": "xyzpq"}, {"s": "hello"}],
  viec="lấy nửa đầu của xâu",
  chi="Nếu số chữ lẻ thì chữ giữa không thuộc nửa đầu",
  rule="Đếm số chữ rồi chỉ giữ một nửa phía trái, phần lẻ nếu có thì bỏ sang nửa sau",
  vidu="xâu abcdef giữ lại abc",
  muc="nửa đầu của xâu",
  yeu="In nửa đầu của xâu. Nếu số chữ lẻ thì chữ giữa thuộc nửa sau.",
  y="Ghép các chữ từ đầu đến trước điểm giữa.")

b(id="xennguoc", cat="xau", level="de", title="GHÉP NGƯỢC", tep="GHEPNGUOC", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    n = len(s)
    i = 0
    while i < n:
        t = t + s[i] + s[n - 1 - i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 800},
  mau=[{"s": "hello"}, {"s": "abcde"}, {"s": "python"}],
  viec="ghép mỗi chữ với chữ đối xứng phía cuối",
  chi="Chữ đầu ghép với chữ cuối, chữ kế ghép với chữ áp cuối",
  rule="Đi từ trái sang phải, mỗi chữ viết ra rồi viết ngay chữ đối diện tính từ cuối xâu",
  vidu="xâu ab thành a b rồi b a, ghép được abba",
  muc="xâu sau khi ghép từng chữ với chữ đối diện",
  yeu="Với mỗi vị trí i, viết chữ ở vị trí đó rồi viết chữ đối xứng tính từ cuối xâu.",
  y="Ghép s[i] với s[n-1-i] theo từng i.")

b(id="boam", cat="xau", level="tb", title="BỎ NGUYÊN ÂM", tep="BOAM", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        c = s[i]
        if c != "a":
            if c != "e":
                if c != "i":
                    if c != "o":
                        if c != "u":
                            t = t + c
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 2000},
  mau=[{"s": "banana"}, {"s": "hello"}, {"s": "education"}],
  viec="bỏ các nguyên âm a e i o u khỏi xâu",
  chi="Chữ y không tính là nguyên âm trong bài này",
  rule="Đi từ trái sang phải, gặp a e i o hoặc u thì bỏ, các chữ khác giữ nguyên thứ tự",
  vidu="xâu banana bỏ nguyên âm còn bnn",
  muc="xâu sau khi bỏ nguyên âm",
  yeu="Bỏ mọi chữ a, e, i, o, u trong xâu rồi in các chữ còn lại.",
  y="Chỉ ghép chữ không phải nguyên âm.")

b(id="xaucon", cat="xau", level="tb", title="XÂU CON", tep="XAUCON", io="hai_xau", tra="yn",
  nghia={"s": "xâu gốc", "t": "xâu cần kiểm tra"},
  src="""
def solve(s, t):
    i = 0
    j = 0
    while i < len(s) and j < len(t):
        if s[i] == t[j]:
            j = j + 1
        i = i + 1
    if j == len(t):
        return True
    return False
""",
  sub40={"lmin": 2, "lmax": 12, "l2min": 2, "l2max": 8},
  sub60={"lmin": 2, "lmax": 100000, "l2min": 2, "l2max": 100},
  mau=[{"s": "abcde", "t": "ace"}, {"s": "abcde", "t": "aec"}, {"s": "aaaa", "t": "aa"}],
  viec="xem các chữ của t có lần lượt xuất hiện trong s không",
  chi="Được phép bỏ bớt chữ của s nhưng không được đảo thứ tự",
  rule="Đọc s từ trái sang phải, mỗi khi gặp đúng chữ đang cần của t thì chuyển sang chữ sau của t, hết t thì in YES",
  vidu="ace lấy được từ abcde nên in YES, aec thì không",
  muc="YES nếu t lấy được từ s theo thứ tự, NO nếu không",
  yeu="Cho biết có thể lấy các chữ của t từ s, giữ đúng thứ tự, bằng cách bỏ bớt một số chữ của s hay không.",
  y="Khớp dần từng chữ của t trong s.")

b(id="demloai", cat="xau", level="tb", title="MẤY LOẠI CHỮ", tep="DEMLOAI", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    d = []
    i = 0
    while i < 26:
        d.append(0)
        i = i + 1
    i = 0
    while i < len(s):
        k = ord(s[i]) - ord("a")
        d[k] = 1
        i = i + 1
    c = 0
    i = 0
    while i < 26:
        c = c + d[i]
        i = i + 1
    return c
""",
  sub40={"lmin": 2, "lmax": 30},
  sub60={"lmin": 2, "lmax": 100000},
  mau=[{"s": "hello"}, {"s": "abcabc"}, {"s": "banana"}],
  viec="đếm số loại chữ khác nhau trong xâu",
  chi="Chữ lặp lại nhiều lần vẫn chỉ tính một loại",
  rule="Đánh dấu mỗi loại chữ đã gặp, rồi đếm số loại được đánh dấu",
  vidu="xâu hello có bốn loại chữ h e l o",
  muc="số loại chữ khác nhau",
  yeu="Đếm trong xâu có bao nhiêu chữ cái khác nhau.",
  y="Đánh dấu 26 ô chữ rồi đếm ô đã gặp.")

b(id="xoayxau", cat="xau", level="nc", title="XOAY XÂU", tep="XOAYXAU", io="xauk", tra="xau",
  nghia={"s": "xâu chữ thường", "k": "số chữ chuyển từ đầu ra cuối"},
  src="""
def solve(s, k):
    n = len(s)
    k = k % n
    t = ""
    i = k
    while i < n:
        t = t + s[i]
        i = i + 1
    i = 0
    while i < k:
        t = t + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 20, "kmin": 1, "kmax": 20},
  sub60={"lmin": 2, "lmax": 2000, "kmin": 1, "kmax": 1000000},
  mau=[{"s": "abcdef", "k": 2}, {"s": "hello", "k": 3}, {"s": "python", "k": 4}],
  viec="chuyển k chữ đầu của xâu xuống cuối",
  chi="Nếu k dài hơn xâu thì chỉ chuyển phần dư sau khi trừ đủ các vòng",
  rule="Cắt k chữ đầu, viết phần còn lại trước, rồi viết k chữ đã cắt ra sau",
  vidu="xâu abcdef chuyển 2 chữ thì thành cdefab",
  muc="xâu sau khi chuyển k chữ đầu xuống cuối",
  yeu="Chuyển k chữ đầu của xâu xuống cuối rồi in xâu mới.",
  y="Ghép phần sau k rồi ghép k chữ đầu.")

b(id="dichchu", cat="xau", level="nc", title="DỊCH CHỮ", tep="DICHCHU", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        c = ord(s[i]) - ord("a")
        c = c + 1
        if c == 26:
            c = 0
        t = t + chr(c + ord("a"))
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 2000},
  mau=[{"s": "abc"}, {"s": "zoo"}, {"s": "xyz"}],
  viec="đổi mỗi chữ sang chữ đứng ngay sau trong bảng chữ cái",
  chi="Chữ z đổi thành chữ a",
  rule="Mỗi chữ đổi thành chữ kế tiếp, riêng chữ z quay về chữ a, giữ nguyên độ dài xâu",
  vidu="xâu abc đổi thành bcd, xâu zoo đổi thành app",
  muc="xâu sau khi mỗi chữ tiến một bậc",
  yeu="Đổi mỗi chữ thành chữ đứng ngay sau nó. Chữ z đổi thành chữ a.",
  y="Tăng mã chữ và quay z về a.")

# --- Đếm ---
b(id="dem05", cat="dem", level="de", title="ĐUÔI 0 HOẶC 5", tep="DUOI05", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i <= n:
        c = i % 10
        if c == 0:
            d = d + 1
        else:
            if c == 5:
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 6, "nmax": 80},
  sub60={"nmin": 6, "nmax": 1000000},
  mau=[{"n": 14}, {"n": 25}, {"n": 20}],
  viec="đếm các số tận cùng bằng 0 hoặc 5",
  chi="Xét mọi số nguyên từ 1 đến n",
  rule="Lấy chữ số cuối của từng số, nếu là 0 hoặc là 5 thì đếm thêm một",
  vidu="từ 1 đến 14 có các số 5 và 10, hết 2 số",
  muc="số lượng số có chữ số cuối là 0 hoặc 5",
  yeu="Đếm có bao nhiêu số từ 1 đến n có chữ số cuối là 0 hoặc 5.",
  y="Đếm chữ số cuối 0 hoặc 5.")

b(id="tongcuoi", cat="dem", level="de", title="TỔNG CHỮ SỐ CUỐI", tep="TONGCUOI", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        s = s + (i % 10)
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 40},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 5}, {"n": 12}, {"n": 8}],
  viec="cộng chữ số cuối của mọi số từ 1 đến n",
  chi="Chỉ lấy chữ số hàng đơn vị của từng số",
  rule="Với mỗi số từ 1 đến n, lấy chữ số cuối rồi cộng vào tổng",
  vidu="từ 1 đến 5 thì cộng 1 2 3 4 5 được 15",
  muc="tổng chữ số cuối của các số từ 1 đến n",
  yeu="Tính tổng chữ số hàng đơn vị của mọi số từ 1 đến n.",
  y="Cộng i chia lấy dư cho 10.")

b(id="doixungds", cat="dem", level="de", title="DÃY ĐỐI XỨNG", tep="DXDAY", io="day", tra="yn",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 0
    while i < n // 2:
        if a[i] != a[n - 1 - i]:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [1, 2, 3, 2, 1]}, {"n": 4, "a": [1, 2, 3, 4]}, {"n": 4, "a": [1, 2, 2, 1]}],
  viec="xem dãy có đọc xuôi ngược như nhau không",
  chi="Ô đầu phải bằng ô cuối, ô kế trong cũng vậy",
  rule="So ô đầu với ô cuối, rồi tiến vào giữa, gặp một cặp khác nhau thì in NO, hết cặp thì in YES",
  vidu="dãy 1 2 3 2 1 đọc xuôi ngược như nhau nên in YES",
  muc="YES nếu dãy đối xứng, NO nếu không",
  yeu="Cho biết dãy có đối xứng hay không.",
  y="So từng cặp cách đều hai đầu.")

b(id="dembangnho", cat="dem", level="tb", title="BẰNG SỐ NHỎ NHẤT", tep="BANGNHO", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    m = a[0]
    i = 1
    while i < n:
        if a[i] < m:
            m = a[i]
        i = i + 1
    d = 0
    i = 0
    while i < n:
        if a[i] == m:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [3, 1, 4, 1, 5]}, {"n": 5, "a": [8, 3, 3, 3, 9]}, {"n": 3, "a": [2, 2, 2]}],
  viec="đếm số phần tử bằng giá trị nhỏ nhất",
  chi="Phải tìm số nhỏ nhất trước rồi mới đếm",
  rule="Tìm số nhỏ nhất của dãy, sau đó đếm có bao nhiêu phần tử đúng bằng số đó",
  vidu="dãy 3 1 4 1 5 có số nhỏ nhất 1 và số 1 xuất hiện 2 lần",
  muc="số lần giá trị nhỏ nhất xuất hiện",
  yeu="Đếm số phần tử bằng với giá trị nhỏ nhất của dãy.",
  y="Tìm min rồi đếm số phần tử bằng min.")

b(id="caplech", cat="dem", level="tb", title="CẶP LỆCH MỘT", tep="CAPLECH1", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[i] + 1 == a[j]:
                d = d + 1
            else:
                if a[j] + 1 == a[i]:
                    d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "a": [1, 2, 3]}, {"n": 4, "a": [5, 4, 4, 6]}, {"n": 3, "a": [2, 2, 3]}],
  viec="đếm cặp số hơn kém nhau đúng 1",
  chi="Hai số của một cặp phải ở hai vị trí khác nhau",
  rule="Xét mọi cặp hai vị trí khác nhau, nếu hai giá trị hơn kém đúng 1 thì đếm thêm một",
  vidu="dãy 1 2 3 có hai cặp 1 với 2 và 2 với 3",
  muc="số cặp hơn kém nhau đúng 1",
  yeu="Đếm số cặp vị trí khác nhau có hai giá trị hơn kém nhau đúng 1.",
  y="Thử mọi cặp và so hiệu 1.")

b(id="demk", cat="dem", level="tb", title="XUẤT HIỆN ĐÚNG K", tep="XUATHIENK", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "số lần cần đúng", "a": "các số từ 1 đến 20"},
  src="""
def solve(n, k, a):
    d = []
    i = 0
    while i <= 20:
        d.append(0)
        i = i + 1
    i = 0
    while i < n:
        d[a[i]] = d[a[i]] + 1
        i = i + 1
    c = 0
    i = 1
    while i <= 20:
        if d[i] == k:
            c = c + 1
        i = i + 1
    return c
""",
  sub40={"nmin": 2, "nmax": 20, "kmin": 1, "kmax": 8, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 20},
  mau=[{"n": 7, "k": 2, "a": [1, 1, 2, 2, 3, 3, 3]}, {"n": 10, "k": 3, "a": [4, 4, 4, 5, 5, 5, 6, 6, 6, 7]}, {"n": 4, "k": 2, "a": [1, 1, 1, 2]}],
  viec="đếm có bao nhiêu giá trị xuất hiện đúng k lần",
  chi="Các số trong dãy chỉ từ 1 đến 20",
  rule="Đếm số lần mỗi giá trị từ 1 đến 20 xuất hiện, rồi đếm có bao nhiêu giá trị đúng bằng k lần",
  vidu="dãy 1 1 2 2 3 3 3 với k bằng 2 thì giá trị 1 và 2 đúng 2 lần, hết 2 giá trị",
  muc="số giá trị xuất hiện đúng k lần",
  yeu="Đếm có bao nhiêu giá trị khác nhau xuất hiện đúng k lần.",
  y="Đếm tần suất rồi đếm giá trị có tần suất k.")

b(id="demchia", cat="dem", level="nc", title="ƯỚC TRONG DÃY", tep="UOCDAYSO", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "số bị chia", "a": "các số ước thử"},
  src="""
def solve(n, k, a):
    d = 0
    i = 0
    while i < n:
        if k % a[i] == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 15, "kmin": 2, "kmax": 40, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "k": 12, "a": [2, 5, 6, 7]}, {"n": 5, "k": 10, "a": [1, 2, 3, 4, 5]}, {"n": 3, "k": 9, "a": [3, 4, 9]}],
  viec="đếm số phần tử là ước của k",
  chi="Phần tử bằng 1 luôn là ước",
  rule="Đi hết dãy, phần tử nào chia hết được vào k thì đếm thêm một",
  vidu="với k bằng 12 và dãy 2 5 6 7 thì 2 và 6 được đếm, hết 2 số",
  muc="số phần tử là ước của k",
  yeu="Đếm số phần tử trong dãy là ước của k.",
  y="Đếm phần tử mà k chia hết.")

b(id="tichlon", cat="dem", level="nc", title="TÍCH LỚN NHẤT", tep="TICHLON", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    m = a[0] * a[1]
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            t = a[i] * a[j]
            if t > m:
                m = t
            j = j + 1
        i = i + 1
    return m
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [1, 8, 3, 2]}, {"n": 4, "a": [2, 2, 9, 1]}, {"n": 3, "a": [4, 5, 2]}],
  viec="tìm tích lớn nhất của hai số khác vị trí",
  chi="Không lấy một số nhân với chính nó ở cùng một ô",
  rule="Thử mọi cặp hai vị trí khác nhau, nhân hai giá trị và giữ tích lớn nhất",
  vidu="dãy 1 8 3 2 có tích lớn nhất là 8 nhân 3 bằng 24",
  muc="tích lớn nhất của hai phần tử khác vị trí",
  yeu="Tìm tích lớn nhất của hai phần tử đứng ở hai vị trí khác nhau.",
  y="Thử mọi cặp và giữ tích lớn.")

# --- Mô phỏng ---
b(id="chiaba", cat="mophong", level="de", title="CHIA BA", tep="CHIABA", io="mot", tra="so",
  nghia={"n": "số thẻ"},
  src="""
def solve(n):
    while n > 3:
        n = n - 3
    return n
""",
  sub40={"nmin": 1, "nmax": 40},
  sub60={"nmin": 1, "nmax": 1000000},
  mau=[{"n": 5}, {"n": 10}, {"n": 8}],
  viec="xem còn mấy thẻ sau khi xếp nhóm ba",
  chi="Cứ đủ ba thẻ thì xếp thành một nhóm và để ra",
  rule="Chừng nào còn hơn 3 thẻ thì bớt đúng 3 thẻ, số thẻ còn lại khi dừng chính là kết quả",
  vidu="5 thẻ bớt 3 còn 2",
  muc="số thẻ còn lại khi không còn đủ một nhóm ba",
  yeu="Cứ bớt 3 thẻ cho đến khi còn không quá 3 thẻ. In số thẻ còn lại.",
  y="Trừ 3 cho đến khi còn không quá 3.")

b(id="gapthem", cat="mophong", level="de", title="GẤP THÊM MỘT", tep="GAPTHEM", io="hai", tra="so",
  nghia={"x": "số hạt lúc đầu", "m": "mốc cần đạt"},
  src="""
def solve(x, m):
    d = 0
    while x < m:
        x = x + x + 1
        d = d + 1
    return d
""",
  sub40={"xmin": 1, "xmax": 30, "mmin": 3, "mmax": 200},
  sub60={"xmin": 1, "xmax": 1000, "mmin": 3, "mmax": 1000000},
  mau=[{"x": 3, "m": 10}, {"x": 2, "m": 30}, {"x": 4, "m": 20}],
  viec="đếm số lượt gấp đôi rồi thêm một hạt",
  chi="Mỗi lượt số hạt mới bằng hai lần số cũ rồi cộng 1",
  rule="Chừng nào số hạt còn nhỏ hơn mốc thì thay bằng hai lần số hạt cộng 1 và đếm một lượt",
  vidu="từ 3 hạt đến mốc 10 thì qua 7 rồi 15, hết 2 lượt",
  muc="số lượt cần để số hạt không còn nhỏ hơn mốc",
  yeu="Mỗi lượt đổi số hạt x thành 2 nhân x rồi cộng 1. Đếm số lượt để x không còn nhỏ hơn m.",
  y="Cộng x với x rồi cộng 1.",
  gen_js=GEN_XM,
  check_js=CHK_XM)

b(id="chuong", cat="mophong", level="de", title="CHUÔNG ĐỒNG HỒ", tep="CHUONG", io="mot", tra="so",
  nghia={"h": "số giờ đồng hồ điểm"},
  src="""
def solve(h):
    s = 0
    i = 1
    while i <= h:
        s = s + i + 1
        i = i + 1
    return s
""",
  sub40={"hmin": 1, "hmax": 30},
  sub60={"hmin": 1, "hmax": 1000000},
  mau=[{"h": 4}, {"h": 5}, {"h": 3}],
  viec="đếm số tiếng chuông từ giờ 1 đến giờ h",
  chi="Giờ thứ i điểm i tiếng và thêm một tiếng báo",
  rule="Với mỗi giờ i từ 1 đến h, cộng thêm i tiếng và thêm 1 tiếng báo",
  vidu="đến giờ 4 thì số tiếng là 2 cộng 3 cộng 4 cộng 5 bằng 14",
  muc="tổng số tiếng chuông",
  yeu="Tính tổng số tiếng chuông từ giờ 1 đến giờ h. Giờ i điểm i tiếng và thêm 1 tiếng báo.",
  y="Cộng i cộng 1 cho từng giờ.")

b(id="muavua", cat="mophong", level="tb", title="MUA THEO HÀNG", tep="MUAVUA", io="dayk", tra="so",
  nghia={"n": "số món", "k": "số tiền đang có", "a": "giá từng món theo thứ tự quầy"},
  src="""
def solve(n, k, a):
    d = 0
    i = 0
    while i < n:
        if a[i] <= k:
            k = k - a[i]
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 40, "amin": 1, "amax": 15},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "k": 8, "a": [4, 3, 5, 2]}, {"n": 4, "k": 6, "a": [2, 2, 2, 10]}, {"n": 3, "k": 9, "a": [4, 4, 1]}],
  viec="mua lần lượt những món còn đủ tiền",
  chi="Không được đảo thứ tự quầy và món đắt quá thì bỏ qua",
  rule="Đi từ trái sang phải, món nào giá không quá số tiền còn thì mua và trừ tiền, món quá đắt thì bỏ qua",
  vidu="có 8 nghìn và giá 4 3 5 2 thì mua được món 4 và món 3, hết 2 món",
  muc="số món mua được",
  yeu="Đi từ trái sang phải, mua món nào còn đủ tiền và bỏ qua món đắt hơn số tiền còn. Đếm số món mua được.",
  y="Trừ tiền khi giá không vượt số tiền còn.")

b(id="buocchan", cat="mophong", level="tb", title="BƯỚC THÊM", tep="BUOCTHEM", io="day", tra="so",
  nghia={"n": "số lượt", "a": "số bước của từng lượt"},
  src="""
def solve(n, a):
    x = 0
    i = 0
    while i < n:
        x = x + a[i]
        if x % 2 == 0:
            x = x + 1
        i = i + 1
    return x
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 10},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "a": [1, 1, 1]}, {"n": 3, "a": [3, 1, 2]}, {"n": 2, "a": [4, 1]}],
  viec="tính vị trí sau các lượt bước",
  chi="Nếu vừa dừng ở ô chẵn thì bước thêm đúng một ô",
  rule="Mỗi lượt cộng số bước đã cho, nếu vị trí mới là số chẵn thì cộng thêm 1",
  vidu="các lượt 1 1 1 đưa vị trí qua 1 rồi 3 rồi 5",
  muc="vị trí cuối cùng",
  yeu="Bắt đầu từ 0. Mỗi lượt cộng số bước, nếu vị trí vừa đến là số chẵn thì bước thêm 1. In vị trí cuối.",
  y="Cộng bước rồi cộng 1 nếu vị trí chẵn.")

b(id="bamdeng", cat="mophong", level="tb", title="BẤM ĐÈN", tep="BAMDANG", io="day", tra="hang",
  nghia={"n": "số bóng", "a": "1 nếu bấm công tắc đó, 0 nếu không bấm"},
  src="""
def solve(n, a):
    b = []
    i = 0
    while i < n:
        b.append(0)
        i = i + 1
    i = 0
    while i < n:
        if a[i] == 1:
            b[i] = 1 - b[i]
            if i > 0:
                b[i - 1] = 1 - b[i - 1]
            if i + 1 < n:
                b[i + 1] = 1 - b[i + 1]
        i = i + 1
    return b
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 0, "amax": 1},
  sub60={"nmin": 2, "nmax": 100000, "amin": 0, "amax": 1},
  mau=[{"n": 3, "a": [1, 0, 0]}, {"n": 3, "a": [0, 1, 0]}, {"n": 4, "a": [1, 0, 1, 0]}],
  ra="In ra n số trên một dòng: 1 là đèn sáng, 0 là đèn tắt.",
  viec="mô phỏng bấm công tắc đèn",
  chi="Bấm một công tắc thì đảo đèn đó và hai đèn kế bên nếu có",
  rule="Đèn bắt đầu tắt, bấm từ trái sang phải, mỗi lần bấm đảo đèn tại chỗ và hai đèn sát hai bên",
  vidu="bấm công tắc đầu của ba đèn thì hai đèn đầu sáng, in 1 1 0",
  muc="trạng thái từng đèn sau khi bấm",
  yeu="Đèn ban đầu đều tắt. Bấm công tắc nào thì đảo đèn đó cùng hai đèn kề. In trạng thái cuối.",
  y="Đảo ô bấm và hai ô kề.")

b(id="xephang", cat="mophong", level="nc", title="XẾP HÀNG MUA", tep="XEPHANG", io="dayk", tra="so",
  nghia={"n": "số bạn", "k": "số thứ tự bạn cần theo dõi, tính từ 1", "a": "số vé mỗi bạn còn phải mua"},
  src="""
def solve(n, k, a):
    t = 0
    i = 0
    vi = k - 1
    while a[vi] > 0:
        if a[i] > 0:
            a[i] = a[i] - 1
            t = t + 1
        i = i + 1
        if i == n:
            i = 0
    return t
""",
  sub40={"nmin": 2, "nmax": 8, "kmin": 1, "kmax": 8, "amin": 1, "amax": 6},
  sub60={"nmin": 2, "nmax": 5000, "kmin": 1, "kmax": 5000, "amin": 1, "amax": 100},
  mau=[{"n": 4, "k": 2, "a": [2, 1, 1, 1]}, {"n": 3, "k": 3, "a": [3, 1, 2]}, {"n": 3, "k": 2, "a": [2, 2, 2]}],
  viec="tính số phút đến khi một bạn mua xong vé",
  chi="Mỗi phút bạn đứng đầu mua một vé, còn thiếu thì xuống cuối hàng",
  rule="Mỗi phút người đang đứng đầu nếu còn phải mua thì mua một vé và tính một phút, rồi xét người kế, hết hàng thì quay lại đầu",
  vidu="hàng 2 1 1 1 và theo dõi bạn số 2 thì bạn đó mua xong ở phút 2",
  muc="số phút đến khi bạn thứ k mua xong",
  yeu="Mỗi phút người đầu hàng mua một vé nếu còn thiếu. Tính phút bạn thứ k mua xong vé.",
  y="Giảm vé của người đang tới lượt cho đến khi bạn k về 0.",
  gen_js=GEN_K,
  check_js=CHK_K)

b(id="doihen", cat="mophong", level="nc", title="ĐỢI GẤP ĐÔI", tep="DOIHEN", io="mot", tra="so",
  nghia={"n": "số phút cần chờ đủ"},
  src="""
def solve(n):
    w = 1
    s = 0
    d = 0
    while s < n:
        s = s + w
        w = w + w
        d = d + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 100},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 10}, {"n": 20}, {"n": 3}],
  viec="đếm số lần hẹn khi thời gian chờ gấp đôi",
  chi="Lần đầu chờ 1 phút, mỗi lần sau chờ gấp đôi lần trước",
  rule="Cộng dần 1 phút, rồi 2, rồi 4 và cứ gấp đôi, đếm số lần cộng cho đến khi tổng không còn nhỏ hơn n",
  vidu="để đủ 10 phút thì cộng 1 2 4 rồi 8, hết 4 lần",
  muc="số lần chờ",
  yeu="Thời gian mỗi lần chờ bắt đầu bằng 1 phút và gấp đôi sau mỗi lần. Đếm số lần để tổng thời gian không còn nhỏ hơn n.",
  y="Cộng w rồi gấp đôi w cho đến khi đủ n.")

# --- Tham lam ---
b(id="tongk", cat="thamlam", level="de", title="TỔNG K SỐ LỚN", tep="TONGKLON", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "số lượng số được lấy", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    i = 0
    while i < k:
        m = i
        j = i + 1
        while j < n:
            if a[j] > a[m]:
                m = j
            j = j + 1
        tmp = a[i]
        a[i] = a[m]
        a[m] = tmp
        i = i + 1
    s = 0
    i = 0
    while i < k:
        s = s + a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 300, "kmin": 1, "kmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "k": 2, "a": [1, 5, 3, 4]}, {"n": 5, "k": 3, "a": [6, 1, 2, 8, 3]}, {"n": 3, "k": 2, "a": [4, 9, 2]}],
  viec="cộng k số lớn nhất của dãy",
  chi="Mỗi số chỉ được lấy một lần",
  rule="Chọn ra đúng k số lớn nhất rồi cộng chúng lại",
  vidu="dãy 1 5 3 4 lấy 2 số lớn nhất là 5 và 4, cộng được 9",
  muc="tổng k số lớn nhất",
  yeu="Tính tổng của k số lớn nhất trong dãy.",
  y="Đưa k số lớn lên đầu rồi cộng.",
  gen_js=GEN_K,
  check_js=CHK_K)

b(id="doixu", cat="thamlam", level="de", title="ĐỔI XU", tep="DOIXU", io="mot", tra="so",
  nghia={"n": "số xu cần đổi"},
  src="""
def solve(n):
    return n // 4 + n % 4
""",
  sub40={"nmin": 1, "nmax": 40},
  sub60={"nmin": 1, "nmax": 1000000},
  mau=[{"n": 23}, {"n": 15}, {"n": 10}],
  viec="đếm số đồng khi ưu tiên đồng 4 xu",
  chi="Phần không đủ 4 xu thì mỗi xu còn lại là một đồng 1 xu",
  rule="Lấy nhiều đồng 4 xu nhất, mỗi xu còn lại đổi một đồng 1 xu, cộng số đồng của hai loại",
  vidu="23 xu đổi được 5 đồng 4 xu và 3 đồng 1 xu, hết 8 đồng",
  muc="tổng số đồng cần dùng",
  yeu="Đổi n xu bằng các đồng 4 xu và 1 xu, dùng ít đồng nhất. In tổng số đồng.",
  y="Lấy thương và dư khi chia cho 4.")

b(id="laylien", cat="thamlam", level="de", title="LẤY LIỀN", tep="LAYLIEN", io="dayk", tra="so",
  nghia={"n": "số gói", "k": "sức chứa", "a": "khối lượng từng gói theo thứ tự"},
  src="""
def solve(n, k, a):
    s = 0
    i = 0
    while i < n:
        if s + a[i] > k:
            return i
        s = s + a[i]
        i = i + 1
    return i
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 40, "amin": 1, "amax": 15},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "k": 8, "a": [2, 3, 4, 1]}, {"n": 4, "k": 4, "a": [1, 1, 1, 5]}, {"n": 3, "k": 9, "a": [2, 2, 2]}],
  viec="lấy liên tiếp từ đầu cho đến khi không còn đủ chỗ",
  chi="Gặp gói đầu tiên không vừa thì dừng, không bỏ qua để lấy gói sau",
  rule="Cộng dần từ gói đầu, gói nào làm tổng vượt sức chứa thì dừng và không lấy gói đó",
  vidu="sức chứa 8 và các gói 2 3 4 1 thì lấy được 2 gói đầu",
  muc="số gói lấy được từ đầu dãy",
  yeu="Lấy các gói từ trái sang phải cho đến khi gói tiếp theo không còn vừa sức chứa. Đếm số gói đã lấy.",
  y="Dừng ở gói đầu tiên làm tổng vượt k.")

b(id="chiadoi", cat="thamlam", level="tb", title="CHIA ĐỀU HAI NHÓM", tep="CHIADOI", io="day", tra="yn",
  nghia={"n": "số phần quà", "a": "giá trị từng phần"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        s = s + a[i]
        i = i + 1
    if s % 2 != 0:
        return False
    m = s // 2
    dp = []
    i = 0
    while i <= m:
        dp.append(0)
        i = i + 1
    dp[0] = 1
    i = 0
    while i < n:
        j = m
        while j >= a[i]:
            if dp[j - a[i]] == 1:
                dp[j] = 1
            j = j - 1
        i = i + 1
    if dp[m] == 1:
        return True
    return False
""",
  sub40={"nmin": 2, "nmax": 8, "amin": 1, "amax": 10},
  sub60={"nmin": 2, "nmax": 20, "amin": 1, "amax": 20},
  mau=[{"n": 4, "a": [1, 5, 5, 3]}, {"n": 3, "a": [1, 2, 3]}, {"n": 3, "a": [2, 2, 2]}],
  viec="xem có chia được các phần quà thành hai nhóm cùng tổng không",
  chi="Mỗi phần quà chỉ vào đúng một nhóm",
  rule="Nếu tổng không chẵn thì in NO, nếu chọn được một số phần có tổng đúng bằng một nửa thì in YES",
  vidu="các phần 1 2 3 có tổng 6 và tách được thành 3 với 1 cộng 2 nên in YES",
  muc="YES nếu chia được hai nhóm cùng tổng, NO nếu không",
  yeu="Cho biết có thể tách các số thành hai nhóm có tổng bằng nhau hay không.",
  y="Tổng lẻ thì không, không thì thử đạt một nửa.")

b(id="chiabanh", cat="thamlam", level="tb", title="CHIA BÁNH", tep="CHIABANH", io="day2", tra="so",
  nghia={"n": "số bạn và cũng là số chiếc bánh", "a": "độ thèm của từng bạn", "b": "kích thước từng chiếc bánh"},
  src="""
def solve(n, a, b):
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if a[j] < a[m]:
                m = j
            j = j + 1
        tmp = a[i]
        a[i] = a[m]
        a[m] = tmp
        i = i + 1
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if b[j] < b[m]:
                m = j
            j = j + 1
        tmp = b[i]
        b[i] = b[m]
        b[m] = tmp
        i = i + 1
    i = 0
    j = 0
    d = 0
    while i < n and j < n:
        if b[j] >= a[i]:
            d = d + 1
            i = i + 1
        j = j + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 8, "amin": 1, "amax": 10, "bmin": 1, "bmax": 10},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000},
  mau=[{"n": 3, "a": [1, 2, 3], "b": [1, 2, 3]}, {"n": 3, "a": [4, 5, 1], "b": [1, 2, 3]}, {"n": 2, "a": [1, 2], "b": [3, 3]}],
  viec="phát bánh cho bạn nào bánh đủ độ thèm",
  chi="Mỗi bạn nhận nhiều nhất một bánh và mỗi bánh chỉ phát một lần",
  rule="Ưu tiên bạn dễ tính và bánh nhỏ trước, bánh nào không nhỏ hơn độ thèm của bạn đang xét thì phát",
  vidu="độ thèm 1 2 3 và bánh 1 2 3 thì cả ba bạn đều nhận được bánh",
  muc="số bạn nhận được bánh",
  yeu="Mỗi bánh phát cho nhiều nhất một bạn. Bạn nhận bánh nếu kích thước bánh không nhỏ hơn độ thèm. Tìm cách phát để nhiều bạn nhận bánh nhất.",
  y="Xếp độ thèm và bánh tăng dần rồi ghép.")

b(id="laivon", cat="thamlam", level="tb", title="LÃI MỘT LẦN", tep="LAIVON", io="day", tra="so",
  nghia={"n": "số ngày", "a": "giá mỗi ngày"},
  src="""
def solve(n, a):
    m = a[0]
    loi = 0
    i = 1
    while i < n:
        if a[i] < m:
            m = a[i]
        else:
            if a[i] - m > loi:
                loi = a[i] - m
        i = i + 1
    return loi
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [3, 1, 4, 8]}, {"n": 5, "a": [5, 4, 6, 2, 3]}, {"n": 3, "a": [2, 7, 3]}],
  viec="tìm lãi lớn nhất khi mua một lần rồi bán một lần",
  chi="Phải mua trước rồi mới bán vào một ngày sau",
  rule="Đi từ trái sang phải, nhớ giá nhỏ nhất đã gặp và lấy hiệu lớn nhất giữa giá hiện tại với giá nhỏ đó",
  vidu="các giá 3 1 4 8 thì mua ở giá 1 và bán ở giá 8, lãi 7",
  muc="số lãi lớn nhất",
  yeu="Chọn một ngày mua và một ngày bán sau đó. Tìm lãi lớn nhất. Nếu không có lãi thì in 0.",
  y="Giữ giá mua nhỏ nhất và lãi lớn nhất.")

b(id="balo", cat="thamlam", level="nc", title="BA LÔ", tep="BALO", io="dayk", tra="so",
  nghia={"n": "số đồ", "k": "sức chứa", "a": "khối lượng từng đồ, cũng là giá trị"},
  src="""
def solve(n, k, a):
    dp = []
    i = 0
    while i <= k:
        dp.append(0)
        i = i + 1
    i = 0
    while i < n:
        j = k
        while j >= a[i]:
            if dp[j - a[i]] + a[i] > dp[j]:
                dp[j] = dp[j - a[i]] + a[i]
            j = j - 1
        i = i + 1
    return dp[k]
""",
  sub40={"nmin": 2, "nmax": 8, "kmin": 2, "kmax": 20, "amin": 1, "amax": 10},
  sub60={"nmin": 2, "nmax": 20, "kmin": 2, "kmax": 200, "amin": 1, "amax": 30},
  mau=[{"n": 3, "k": 10, "a": [6, 5, 5]}, {"n": 3, "k": 7, "a": [4, 4, 4]}, {"n": 3, "k": 8, "a": [3, 3, 5]}],
  viec="chọn đồ cho tổng khối lượng lớn nhất mà không vượt sức chứa",
  chi="Mỗi đồ lấy nhiều nhất một lần và giá trị bằng đúng khối lượng",
  rule="Chọn một số đồ sao cho tổng khối lượng không vượt k và tổng đó là lớn nhất có thể",
  vidu="sức chứa 10 và các đồ 6 5 5 thì chọn được 5 và 5, tổng 10",
  muc="tổng khối lượng lớn nhất không vượt sức chứa",
  yeu="Chọn một số đồ, mỗi đồ nhiều nhất một lần, để tổng khối lượng lớn nhất và không vượt k.",
  y="Quy hoạch sức chứa từ lớn về nhỏ.")

b(id="nhabao", cat="thamlam", level="nc", title="NHÀ KHÔNG KỀ", tep="NHAKHONGKE", io="day", tra="so",
  nghia={"n": "số nhà", "a": "số quả ở từng nhà"},
  src="""
def solve(n, a):
    x = a[0]
    y = a[0]
    if a[1] > y:
        y = a[1]
    i = 2
    while i < n:
        z = y
        if x + a[i] > z:
            z = x + a[i]
        x = y
        y = z
        i = i + 1
    return y
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [4, 1, 3, 8]}, {"n": 4, "a": [5, 2, 2, 9]}, {"n": 3, "a": [3, 8, 4]}],
  viec="chọn các nhà không đứng kề để lấy được nhiều quả nhất",
  chi="Không được chọn hai nhà đứng sát nhau",
  rule="Với mỗi nhà, so cách bỏ nhà đó và cách lấy nhà đó cộng với kết quả tốt nhất cách hai nhà về trước",
  vidu="các nhà 4 1 3 8 thì chọn nhà 4 và nhà 8, được 12 quả",
  muc="tổng quả lớn nhất khi không chọn hai nhà kề nhau",
  yeu="Chọn một số nhà không có hai nhà nào đứng cạnh nhau sao cho tổng quả là lớn nhất.",
  y="Giữ phương án tốt nhất cách một nhà và cách hai nhà.")

# --- Lưới ---
b(id="tongmin", cat="luoi", level="de", title="TỔNG HÀNG NHỎ", tep="TONGHANGNHO", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    s = 0
    i = 0
    while i < r:
        m = g[i][0]
        j = 1
        while j < c:
            if g[i][j] < m:
                m = g[i][j]
            j = j + 1
        s = s + m
        i = i + 1
    return s
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20},
  sub60={"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[2, 4, 1], [5, 3, 6], [4, 2, 8]]}, {"r": 3, "c": 3, "g": [[3, 1, 4], [2, 5, 2], [6, 4, 1]]}, {"r": 2, "c": 3, "g": [[4, 2, 5], [1, 7, 3]]}],
  viec="cộng số nhỏ nhất của từng hàng",
  chi="Mỗi hàng chỉ góp đúng một số nhỏ nhất",
  rule="Ở mỗi hàng tìm số nhỏ nhất, rồi cộng các số nhỏ nhất đó lại",
  vidu="ba hàng có số nhỏ nhất 1 3 và 2 thì tổng là 6",
  muc="tổng số nhỏ nhất của các hàng",
  yeu="Tìm số nhỏ nhất của mỗi hàng rồi tính tổng các số đó.",
  y="Cộng min của từng hàng.")

b(id="cotang", cat="luoi", level="de", title="CỘT TĂNG", tep="COTTANG", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    j = 0
    while j < c:
        ok = 1
        i = 1
        while i < r:
            if g[i][j] <= g[i - 1][j]:
                ok = 0
            i = i + 1
        d = d + ok
        j = j + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20},
  sub60={"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 1, 1], [2, 2, 2], [3, 3, 3]]}, {"r": 3, "c": 3, "g": [[1, 2, 3], [2, 2, 4], [3, 1, 5]]}, {"r": 3, "c": 2, "g": [[1, 4], [2, 3], [3, 5]]}],
  viec="đếm số cột tăng nghiêm từ trên xuống dưới",
  chi="Ô dưới phải lớn hơn ô ngay phía trên",
  rule="Xét từng cột, nếu từ trên xuống mỗi ô đều lớn hơn ô ngay trên thì đếm cột đó",
  vidu="bảng ba hàng toàn 1 rồi 2 rồi 3 thì cả 3 cột đều tăng",
  muc="số cột tăng nghiêm từ trên xuống",
  yeu="Đếm số cột mà từ trên xuống dưới mỗi ô đều lớn hơn ô ngay phía trên.",
  y="Đếm cột tăng nghiêm.")

b(id="hangkhong", cat="luoi", level="de", title="HÀNG TRỐNG", tep="HANGTRONG", io="luoi", tra="yn",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    i = 0
    while i < r:
        s = 0
        j = 0
        while j < c:
            s = s + g[i][j]
            j = j + 1
        if s == 0:
            return True
        i = i + 1
    return False
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 5},
  sub60={"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 0, "amax": 100},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 0], [0, 0, 0], [3, 1, 2]]}, {"r": 3, "c": 3, "g": [[1, 0, 2], [0, 1, 0], [4, 0, 1]]}, {"r": 2, "c": 3, "g": [[0, 0, 0], [1, 2, 3]]}],
  viec="xem có hàng nào toàn số 0 không",
  chi="Chỉ cần một hàng toàn số 0 là đủ",
  rule="Cộng các ô của từng hàng, gặp hàng có tổng bằng 0 thì in YES, hết hàng mà không gặp thì in NO",
  vidu="hàng giữa toàn số 0 thì in YES",
  muc="YES nếu có một hàng toàn số 0, NO nếu không",
  yeu="Cho biết bảng có ít nhất một hàng toàn số 0 hay không.",
  y="Hàng có tổng 0 thì YES.")

b(id="trenngang", cat="luoi", level="tb", title="PHÍA TRÊN ĐƯỜNG CHÉO", tep="TRENCHIEO", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    s = 0
    i = 0
    while i < r:
        j = i + 1
        while j < c:
            s = s + g[i][j]
            j = j + 1
        i = i + 1
    return s
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 15},
  sub60={"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 0, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[2, 1, 4], [0, 3, 1], [5, 1, 2]]}, {"r": 2, "c": 3, "g": [[1, 5, 2], [3, 1, 4]]}],
  viec="cộng các ô nằm phía trên đường chéo chính",
  chi="Ô trên đường chéo và ô phía dưới không được cộng",
  rule="Với mỗi hàng, chỉ cộng những ô có số cột lớn hơn số hàng",
  vidu="bảng 1 đến 9 thì các ô 2 3 và 6 cộng được 11",
  muc="tổng các ô phía trên đường chéo chính",
  yeu="Tính tổng các ô có số cột lớn hơn số hàng. Hàng và cột đều đếm từ 0.",
  y="Cộng ô có cột lớn hơn hàng.")

b(id="lonmin", cat="luoi", level="tb", title="NHỎ MÀ LỚN", tep="NHOMAULON", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    ans = 0
    dau = 1
    i = 0
    while i < r:
        m = g[i][0]
        j = 1
        while j < c:
            if g[i][j] < m:
                m = g[i][j]
            j = j + 1
        if dau == 1:
            ans = m
            dau = 0
        else:
            if m > ans:
                ans = m
        i = i + 1
    return ans
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20},
  sub60={"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[2, 4, 1], [5, 3, 6], [4, 2, 8]]}, {"r": 3, "c": 3, "g": [[5, 5, 5], [1, 9, 9], [4, 4, 2]]}, {"r": 2, "c": 3, "g": [[3, 3, 4], [2, 8, 1]]}],
  viec="tìm số lớn nhất trong các số nhỏ nhất của từng hàng",
  chi="Mỗi hàng chọn một số nhỏ nhất rồi chọn số lớn trong các số đó",
  rule="Tìm số nhỏ nhất của từng hàng, sau đó lấy số lớn nhất trong những số vừa tìm",
  vidu="ba hàng có số nhỏ nhất 1 3 và 2 thì số cần tìm là 3",
  muc="số lớn nhất trong các số nhỏ nhất theo hàng",
  yeu="Tìm số nhỏ nhất của mỗi hàng, rồi chọn số lớn nhất trong các số vừa tìm.",
  y="Lấy max của các min theo hàng.")

b(id="doixungbang", cat="luoi", level="tb", title="BẢNG ĐỐI QUA CHÉO", tep="DXCHEO", io="luoi", tra="yn",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    if r != c:
        return False
    i = 0
    while i < r:
        j = 0
        while j < c:
            if g[i][j] != g[j][i]:
                return False
            j = j + 1
        i = i + 1
    return True
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 12},
  sub60={"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [2, 4, 5], [3, 5, 6]]}, {"r": 3, "c": 3, "g": [[1, 2, 3], [2, 4, 5], [3, 9, 6]]}, {"r": 2, "c": 2, "g": [[1, 4], [4, 2]]}],
  viec="xem bảng có đối xứng qua đường chéo chính không",
  chi="Bảng không vuông thì kết luận NO",
  rule="Ô hàng i cột j phải bằng ô hàng j cột i với mọi cặp, bảng không vuông thì in NO",
  vidu="bảng có hàng 1 2 3 rồi 2 4 5 rồi 3 5 6 thì đối xứng nên in YES",
  muc="YES nếu đối xứng qua đường chéo chính, NO nếu không",
  yeu="Cho biết bảng có đối xứng qua đường chéo chính hay không. Bảng không vuông thì in NO.",
  y="So ô i j với ô j i.")

b(id="demkhoi", cat="luoi", level="nc", title="KHỐI HAI NHÂN HAI", tep="KHOI22", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i + 1 < r:
        j = 0
        while j + 1 < c:
            if g[i][j] == g[i][j + 1]:
                if g[i][j] == g[i + 1][j]:
                    if g[i][j] == g[i + 1][j + 1]:
                        d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 8},
  sub60={"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 1, 2], [1, 1, 3], [4, 5, 6]]}, {"r": 3, "c": 3, "g": [[2, 2, 2], [2, 2, 2], [7, 1, 1]]}, {"r": 2, "c": 2, "g": [[5, 5], [5, 5]]}],
  viec="đếm các khối vuông hai nhân hai cùng một số",
  chi="Bốn ô của khối phải bằng nhau",
  rule="Xét mọi hình vuông hai hàng hai cột, nếu cả bốn ô bằng nhau thì đếm thêm một",
  vidu="góc trên trái toàn số 1 thì đếm được 1 khối",
  muc="số khối hai nhân hai có bốn ô bằng nhau",
  yeu="Đếm số hình vuông 2 hàng 2 cột mà bốn ô bằng nhau.",
  y="Kiểm tra từng khối 2 nhân 2.")

b(id="lechban", cat="luoi", level="nc", title="LỆCH HAI MÀU", tep="LECHMAU", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    den = 0
    trang = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            if (i + j) % 2 == 0:
                den = den + g[i][j]
            else:
                trang = trang + g[i][j]
            j = j + 1
        i = i + 1
    if den >= trang:
        return den - trang
    return trang - den
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15},
  sub60={"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[1, 2, 4], [3, 3, 1], [5, 1, 2]]}, {"r": 2, "c": 2, "g": [[8, 1], [2, 3]]}],
  viec="tính độ lệch giữa hai màu ô cờ",
  chi="Ô có tổng hàng cộng cột chẵn thuộc một màu, ô còn lại thuộc màu kia",
  rule="Cộng riêng hai màu, rồi lấy tổng lớn trừ tổng nhỏ",
  vidu="bảng 1 đến 9 có hai màu 25 và 20 nên độ lệch là 5",
  muc="hiệu hai tổng màu",
  yeu="Tô bảng như bàn cờ. Tính hiệu của tổng hai màu, lấy số lớn trừ số nhỏ.",
  y="Cộng hai màu rồi lấy hiệu không âm.")

# --- Sắp xếp ---
b(id="lonthuk", cat="sapxep", level="de", title="LỚN THỨ K", tep="LONTHUK", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "thứ hạng cần lấy, tính từ 1", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    i = 0
    while i < k:
        m = i
        j = i + 1
        while j < n:
            if a[j] > a[m]:
                m = j
            j = j + 1
        tmp = a[i]
        a[i] = a[m]
        a[m] = tmp
        i = i + 1
    return a[k - 1]
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 12, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 300, "kmin": 1, "kmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "k": 2, "a": [4, 1, 5, 2]}, {"n": 5, "k": 3, "a": [8, 2, 5, 1, 7]}, {"n": 3, "k": 2, "a": [3, 9, 6]}],
  viec="tìm số lớn thứ k",
  chi="Số lớn nhất là thứ 1",
  rule="Đưa lần lượt các số lớn nhất lên phía trước đủ k số, số đứng ở vị trí k chính là kết quả",
  vidu="dãy 4 1 5 2 thì số lớn thứ 2 là 4",
  muc="số lớn thứ k",
  yeu="Tìm số lớn thứ k trong dãy. Số lớn nhất tính là thứ 1.",
  y="Đưa k số lớn lên đầu rồi lấy số thứ k.",
  gen_js=GEN_K,
  check_js=CHK_K)

b(id="danggiam", cat="sapxep", level="de", title="DÃY GIẢM DẦN", tep="DAYGIAM", io="day", tra="yn",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 1
    while i < n:
        if a[i] > a[i - 1]:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [5, 4, 4, 1]}, {"n": 3, "a": [5, 3, 6]}, {"n": 3, "a": [2, 2, 1]}],
  viec="xem dãy có giảm dần hoặc đứng yên không",
  chi="Hai số bằng nhau vẫn được chấp nhận",
  rule="Đi từ trái sang phải, gặp số lớn hơn số ngay trước thì in NO, đi hết thì in YES",
  vidu="dãy 5 4 4 1 không có số nào lớn hơn số trước nên in YES",
  muc="YES nếu dãy giảm dần hoặc bằng, NO nếu không",
  yeu="Cho biết mỗi số có nhỏ hơn hoặc bằng số đứng ngay trước nó hay không.",
  y="Gặp số lớn hơn số trước thì NO.")

b(id="doihai", cat="sapxep", level="de", title="ĐỔI HAI ĐẦU", tep="DOIHAIDAU", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    t = a[0]
    a[0] = a[n - 1]
    a[n - 1] = t
    return a
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 2, 3, 4]}, {"n": 3, "a": [5, 1, 8]}, {"n": 4, "a": [2, 7, 1, 6]}],
  ra="In ra n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="đổi chỗ số đầu và số cuối của dãy",
  chi="Các số ở giữa giữ nguyên vị trí",
  rule="Hoán đổi phần tử đầu với phần tử cuối rồi in cả dãy",
  vidu="dãy 1 2 3 4 sau khi đổi thành 4 2 3 1",
  muc="dãy sau khi đổi hai đầu",
  yeu="Đổi chỗ phần tử đầu và phần tử cuối rồi in cả dãy.",
  y="Hoán đổi a[0] và a[n-1].")

b(id="timduoi", cat="sapxep", level="tb", title="VỊ TRÍ CHÈN", tep="VITRICHEN", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "số cần chèn", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if a[j] < a[m]:
                m = j
            j = j + 1
        tmp = a[i]
        a[i] = a[m]
        a[m] = tmp
        i = i + 1
    lo = 0
    hi = n
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < k:
            lo = mid + 1
        else:
            hi = mid
    return lo + 1
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 30, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 300, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "k": 3, "a": [4, 1, 3]}, {"n": 4, "k": 8, "a": [8, 2, 5, 1]}, {"n": 3, "k": 10, "a": [1, 2, 3]}],
  viec="tìm vị trí để đặt k vào dãy đã xếp tăng",
  chi="Vị trí đếm từ 1 và có thể là vị trí ngay sau số cuối",
  rule="Xếp dãy tăng dần, rồi tìm vị trí đầu tiên của số không nhỏ hơn k, nếu k lớn hơn mọi số thì vị trí là n cộng 1",
  vidu="dãy 4 1 3 xếp thành 1 3 4, số 3 đứng vào vị trí 2",
  muc="vị trí chèn của k sau khi xếp tăng, đếm từ 1",
  yeu="Xếp dãy tăng dần rồi tìm vị trí đầu tiên để đặt k mà không phá thứ tự tăng. Vị trí đếm từ 1.",
  y="Sắp tăng rồi tìm cận dưới.")

b(id="khoangmax", cat="sapxep", level="tb", title="KHOẢNG CÁCH LỚN", tep="KHOANGMAX", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if a[j] < a[m]:
                m = j
            j = j + 1
        tmp = a[i]
        a[i] = a[m]
        a[m] = tmp
        i = i + 1
    m = 0
    i = 1
    while i < n:
        g = a[i] - a[i - 1]
        if g > m:
            m = g
        i = i + 1
    return m
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "a": [1, 10, 3]}, {"n": 4, "a": [8, 1, 2, 4]}, {"n": 3, "a": [2, 9, 4]}],
  viec="tìm khoảng cách lớn nhất giữa hai số kề sau khi xếp",
  chi="Phải xếp tăng dần trước rồi mới xét hai số đứng cạnh",
  rule="Xếp các số tăng dần, rồi lấy hiệu lớn nhất của hai số đứng liền nhau",
  vidu="các số 1 10 3 xếp thành 1 3 10, khoảng lớn nhất là 7",
  muc="hiệu lớn nhất của hai số kề sau khi xếp tăng",
  yeu="Xếp dãy tăng dần rồi tìm hiệu lớn nhất của hai số đứng cạnh nhau.",
  y="Sắp tăng rồi lấy khoảng kề lớn nhất.")

b(id="demsai", cat="sapxep", level="tb", title="SAI CHỖ", tep="SAICHO", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        if a[i] != i + 1:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "a": [1, 3, 2]}, {"n": 4, "a": [2, 1, 4, 3]}, {"n": 3, "a": [2, 3, 1]}],
  viec="đếm ô không đúng số thứ tự của vị trí",
  chi="Vị trí đầu phải mang số 1, vị trí sau tăng thêm 1",
  rule="Ô thứ i tính từ 1 phải mang đúng số i, ô nào khác thì đếm",
  vidu="dãy 1 3 2 có hai ô sai là ô 2 và ô 3",
  muc="số ô không mang đúng số thứ tự",
  yeu="Vị trí 1 cần số 1, vị trí 2 cần số 2, cứ thế. Đếm số vị trí đang để sai số.",
  y="Đếm a[i] khác i cộng 1.")

b(id="chantruoc", cat="sapxep", level="nc", title="CHẴN ĐỨNG TRƯỚC", tep="CHANTRUOC", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    i = 0
    while i < n:
        if a[i] % 2 == 0:
            b.append(a[i])
        i = i + 1
    i = 0
    while i < n:
        if a[i] % 2 != 0:
            b.append(a[i])
        i = i + 1
    return b
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 2, 3, 4]}, {"n": 4, "a": [5, 1, 8, 2]}, {"n": 3, "a": [2, 7, 4]}],
  ra="In ra n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="đưa các số chẵn lên trước các số lẻ",
  chi="Trong nhóm chẵn và nhóm lẻ vẫn giữ thứ tự ban đầu",
  rule="Lấy hết số chẵn theo thứ tự cũ, rồi lấy hết số lẻ theo thứ tự cũ",
  vidu="dãy 1 2 3 4 trở thành 2 4 1 3",
  muc="dãy sau khi các số chẵn đứng trước",
  yeu="Đưa mọi số chẵn lên trước mọi số lẻ. Trong mỗi nhóm, giữ nguyên thứ tự cũ.",
  y="Gom số chẵn trước rồi gom số lẻ.")

b(id="giatrihh", cat="sapxep", level="nc", title="SỐ HAY GẶP", tep="SOHAYGAP", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if a[j] < a[m]:
                m = j
            j = j + 1
        tmp = a[i]
        a[i] = a[m]
        a[m] = tmp
        i = i + 1
    best = a[0]
    dai = 1
    m = 1
    i = 1
    while i < n:
        if a[i] == a[i - 1]:
            dai = dai + 1
            if dai > m:
                m = dai
                best = a[i]
        else:
            dai = 1
        i = i + 1
    return best
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 15},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [4, 4, 2, 2, 2]}, {"n": 5, "a": [3, 3, 3, 1, 1]}, {"n": 4, "a": [7, 7, 7, 7]}],
  viec="tìm số xuất hiện nhiều lần nhất",
  chi="Nếu hai số cùng số lần thì giữ số gặp trước sau khi xếp tăng",
  rule="Xếp tăng dần để các số giống nhau đứng liền, rồi chọn số có cụm dài nhất",
  vidu="dãy 4 4 2 2 2 thì số 2 xuất hiện nhiều nhất",
  muc="số xuất hiện nhiều lần nhất",
  yeu="Tìm giá trị xuất hiện nhiều lần nhất. Nếu hòa thì chọn giá trị nhỏ hơn.",
  y="Sắp tăng rồi lấy cụm bằng nhau dài nhất.")

# --- Trò chơi ---
b(id="hangdoc", cat="trochoi", level="de", title="BA Ô CỘT", tep="BAOCOT", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô, 1 là ô được tô"},
  src="""
def solve(r, c, g):
    d = 0
    j = 0
    while j < c:
        i = 0
        while i + 2 < r:
            if g[i][j] == 1:
                if g[i + 1][j] == 1:
                    if g[i + 2][j] == 1:
                        d = d + 1
            i = i + 1
        j = j + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 8, "cmin": 1, "cmax": 6, "amin": 0, "amax": 1},
  sub60={"rmin": 2, "rmax": 30, "cmin": 1, "cmax": 20, "amin": 0, "amax": 1},
  mau=[{"r": 4, "c": 3, "g": [[1, 1, 0], [1, 1, 0], [1, 1, 0], [0, 1, 0]]}, {"r": 4, "c": 2, "g": [[1, 0], [1, 1], [1, 1], [0, 1]]}, {"r": 3, "c": 3, "g": [[1, 0, 1], [1, 0, 1], [1, 0, 1]]}],
  viec="đếm các bộ ba ô tô đứng liền trong một cột",
  chi="Ba ô phải là số 1 và đứng sát nhau theo chiều dọc",
  rule="Ở mỗi cột, xét từng chỗ có đủ ba hàng phía dưới, nếu cả ba ô đều là 1 thì đếm thêm một",
  vidu="cột toàn 1 ở ba ô đầu và cột bốn số 1 cho tổng cộng 3 bộ",
  muc="số bộ ba ô 1 đứng liền theo cột",
  yeu="Đếm số bộ ba ô liên tiếp theo chiều dọc mà cả ba ô đều bằng 1.",
  y="Đếm bộ ba số 1 theo từng cột.")

b(id="seridau", cat="trochoi", level="de", title="ĐẤU CẢ CHUỖI", tep="SERIDAU", io="hai_xau", tra="nhieu", alpha="bok",
  nghia={"s": "các lá của bạn A", "t": "các lá của bạn B"},
  src="""
def solve(s, t):
    n = len(s)
    if len(t) < n:
        n = len(t)
    A = 0
    B = 0
    i = 0
    while i < n:
        if s[i] == "b" and t[i] == "o":
            A = A + 1
        if s[i] == "o" and t[i] == "k":
            A = A + 1
        if s[i] == "k" and t[i] == "b":
            A = A + 1
        if t[i] == "b" and s[i] == "o":
            B = B + 1
        if t[i] == "o" and s[i] == "k":
            B = B + 1
        if t[i] == "k" and s[i] == "b":
            B = B + 1
        i = i + 1
    return A, B
""",
  sub40={"lmin": 2, "lmax": 6, "l2min": 2, "l2max": 6},
  sub60={"lmin": 2, "lmax": 8, "l2min": 2, "l2max": 8},
  mau=[{"s": "bok", "t": "okk"}, {"s": "kbk", "t": "oob"}, {"s": "boo", "t": "kbb"}],
  ra="In ra hai số trên một dòng: số ván bạn A thắng và số ván bạn B thắng.",
  viec="chấm cả chuỗi oẳn tù tì",
  chi="b thắng o, o thắng k, k thắng b, hai lá giống nhau thì hòa",
  rule="So lần lượt từng cặp lá cùng vị trí cho đến hết xâu ngắn hơn, đếm số ván A thắng và số ván B thắng",
  vidu="bok gặp okk thì A thắng hai ván đầu và hòa ván cuối, in 2 0",
  muc="số ván A thắng và số ván B thắng",
  yeu="So từng cặp lá. b thắng o, o thắng k, k thắng b. In số ván A thắng và số ván B thắng.",
  y="Đếm thắng của từng bên theo từng vị trí.")

b(id="buochai", cat="trochoi", level="de", title="BƯỚC HAI", tep="BUOCHAI", io="mot", tra="so",
  nghia={"n": "số ô cần đi"},
  src="""
def solve(n):
    d = 0
    while n > 1:
        n = n - 2
        d = d + 1
    if n == 1:
        d = d + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 40},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 7}, {"n": 6}, {"n": 9}],
  viec="đếm số bước để đi hết n ô",
  chi="Mỗi bước thường đi 2 ô, nếu còn đúng 1 ô thì đi nốt một bước",
  rule="Còn hơn 1 ô thì bớt 2 và đếm một bước, nếu còn đúng 1 ô thì đếm thêm một bước nữa",
  vidu="đi 7 ô thì hết 4 bước",
  muc="số bước ít nhất",
  yeu="Mỗi bước đi được 2 ô, riêng ô cuối nếu còn lẻ thì đi một bước riêng. Đếm số bước để đi hết n ô.",
  y="Trừ 2 cho đến khi còn 0 hoặc 1.")

b(id="sobuoc", cat="trochoi", level="tb", title="CÁCH LÊN BẬC", tep="CACHLEN", io="mot", tra="so",
  nghia={"n": "số bậc thang"},
  src="""
def solve(n):
    a = 1
    b = 1
    i = 2
    while i <= n:
        c = a + b
        a = b
        b = c
        i = i + 1
    return b
""",
  sub40={"nmin": 3, "nmax": 12},
  sub60={"nmin": 3, "nmax": 40},
  mau=[{"n": 6}, {"n": 8}, {"n": 5}],
  viec="đếm số cách lên hết cầu thang",
  chi="Mỗi bước được leo 1 bậc hoặc 2 bậc",
  rule="Muốn tới bậc n thì bước cuối đến từ bậc n trừ 1 hoặc bậc n trừ 2, cộng số cách của hai bậc đó",
  vidu="lên 6 bậc thì có 13 cách",
  muc="số cách lên hết n bậc",
  yeu="Mỗi bước leo 1 hoặc 2 bậc. Đếm số cách khác nhau để lên đúng n bậc.",
  y="Cộng số cách của hai bậc liền trước.")

b(id="botcp", cat="trochoi", level="tb", title="BỚT CHÍNH PHƯƠNG", tep="BOTCP", io="mot", tra="so",
  nghia={"n": "số viên lúc đầu"},
  src="""
def solve(n):
    dp = []
    i = 0
    while i <= n:
        dp.append(i)
        i = i + 1
    i = 0
    while i <= n:
        k = 1
        while k * k <= i:
            if dp[i - k * k] + 1 < dp[i]:
                dp[i] = dp[i - k * k] + 1
            k = k + 1
        i = i + 1
    return dp[n]
""",
  sub40={"nmin": 2, "nmax": 40},
  sub60={"nmin": 2, "nmax": 20000},
  mau=[{"n": 13}, {"n": 12}, {"n": 6}],
  viec="đếm số lần bớt ít nhất để hết viên",
  chi="Mỗi lần được bớt một số chính phương như 1 4 9 hoặc 16",
  rule="Với mỗi số viên, thử bớt một số chính phương và giữ số lần nhỏ nhất để về 0",
  vidu="13 viên bớt 4 rồi bớt 9 thì hết sau 2 lần",
  muc="số lần bớt ít nhất",
  yeu="Mỗi lần bớt một số chính phương. Tìm số lần ít nhất để từ n viên về 0.",
  y="Giữ số lần nhỏ nhất sau mỗi lần bớt một số chính phương.")

b(id="haixucxac", cat="trochoi", level="tb", title="HAI XÚC XẮC", tep="HAIXUCXAC", io="mot", tra="so",
  nghia={"s": "tổng hai mặt cần đạt"},
  src="""
def solve(s):
    d = 0
    a = 1
    while a <= 6:
        b = s - a
        if b >= 1:
            if b <= 6:
                d = d + 1
        a = a + 1
    return d
""",
  sub40={"smin": 2, "smax": 8},
  sub60={"smin": 2, "smax": 12},
  mau=[{"s": 7}, {"s": 10}, {"s": 4}],
  viec="đếm số cách hai xúc xắc ra đúng tổng",
  chi="Mỗi xúc xắc có mặt từ 1 đến 6",
  rule="Chọn mặt xúc xắc thứ nhất từ 1 đến 6, nếu mặt còn lại cũng từ 1 đến 6 thì đếm một cách",
  vidu="tổng 7 có 6 cách, tổng 10 có 3 cách",
  muc="số cách gieo được tổng s",
  yeu="Đếm số cách hai xúc xắc, mỗi xúc xắc từ 1 đến 6, có tổng bằng s.",
  y="Thử mặt thứ nhất rồi kiểm tra mặt còn lại.")

b(id="duongdi", cat="trochoi", level="nc", title="ĐƯỜNG TRÊN LƯỚI", tep="DUONGDI", io="hai", tra="so",
  nghia={"r": "số hàng", "c": "số cột"},
  src="""
def solve(r, c):
    dp = []
    i = 0
    while i < r:
        row = []
        j = 0
        while j < c:
            row.append(0)
            j = j + 1
        dp.append(row)
        i = i + 1
    dp[0][0] = 1
    i = 0
    while i < r:
        j = 0
        while j < c:
            if i == 0 and j == 0:
                j = j + 1
                continue
            if i > 0:
                dp[i][j] = dp[i][j] + dp[i - 1][j]
            if j > 0:
                dp[i][j] = dp[i][j] + dp[i][j - 1]
            j = j + 1
        i = i + 1
    return dp[r - 1][c - 1]
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6},
  sub60={"rmin": 1, "rmax": 10, "cmin": 1, "cmax": 10},
  mau=[{"r": 3, "c": 3}, {"r": 3, "c": 4}, {"r": 4, "c": 3}],
  viec="đếm số đường đi từ ô trên trái đến ô dưới phải",
  chi="Mỗi bước chỉ được đi sang phải hoặc đi xuống",
  rule="Ô đầu có một cách đứng yên, mỗi ô khác bằng số cách đến từ ô trên cộng số cách đến từ ô trái",
  vidu="lưới 3 hàng 3 cột có 6 đường",
  muc="số đường đi khác nhau",
  yeu="Từ ô góc trên bên trái, mỗi bước chỉ sang phải hoặc xuống dưới. Đếm số cách tới ô góc dưới bên phải.",
  y="Cộng số đường từ ô trên và ô trái.")

b(id="botchuso", cat="trochoi", level="nc", title="BỚT CHỮ SỐ LỚN", tep="BOTCHUSO", io="mot", tra="so",
  nghia={"n": "số lúc đầu"},
  src="""
def solve(n):
    d = 0
    while n > 0:
        m = 0
        x = n
        while x > 0:
            if x % 10 > m:
                m = x % 10
            x = x // 10
        n = n - m
        d = d + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 80},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 27}, {"n": 10}, {"n": 35}],
  viec="đếm số lần bớt chữ số lớn nhất",
  chi="Mỗi lần nhìn các chữ số của số hiện tại và bớt chữ số lớn nhất",
  rule="Tìm chữ số lớn nhất của n rồi trừ đi, đếm số lần cho đến khi n về 0",
  vidu="27 bớt 7 còn 20, bớt 2 còn 18, rồi lần lượt về 10 và 9 và 0, hết 5 lần",
  muc="số lần bớt",
  yeu="Mỗi lần trừ đi chữ số lớn nhất của số hiện tại. Đếm số lần để số về 0.",
  y="Trừ chữ số lớn nhất cho đến khi về 0.")




