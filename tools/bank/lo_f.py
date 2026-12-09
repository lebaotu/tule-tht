"""Đợt 6 — 96 bài gốc, stt 288–383. Mỗi hàm là một thuật toán riêng."""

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


GEN_OC = """function (rng, limit) {
  var h = rng.int(limit.hmin, limit.hmax);
  var u = rng.int(limit.umin, limit.umax);
  var dhi = Math.floor((2 * u - 1) / 3);
  if (dhi > limit.dmax) dhi = limit.dmax;
  if (dhi < limit.dmin) dhi = limit.dmin;
  var d = rng.int(limit.dmin, dhi);
  return { h: h, u: u, d: d };
}"""

CHK_OC = """function (obj, limit) {
  if (!SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax)) return false;
  if (!SoanDe.soNguyen(obj.u, limit.umin, limit.umax)) return false;
  if (!SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax)) return false;
  return 3 * obj.d < 2 * obj.u;
}"""

GEN_AB = """function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  var b = [];
  var i;
  for (i = 0; i < n; i++) {
    var hi = limit.amax;
    if (hi > limit.bmax - 1) hi = limit.bmax - 1;
    var x = rng.int(limit.amin, hi);
    var ylo = x + 1;
    if (ylo < limit.bmin) ylo = limit.bmin;
    var y = rng.int(ylo, limit.bmax);
    a.push(x);
    b.push(y);
  }
  return { n: n, a: a, b: b };
}"""

CHK_AB = """function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!obj.a || !obj.b || obj.a.length !== obj.n || obj.b.length !== obj.n) return false;
  var i;
  for (i = 0; i < obj.n; i++) {
    if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
    if (!SoanDe.soNguyen(obj.b[i], limit.bmin, limit.bmax)) return false;
    if (obj.a[i] >= obj.b[i]) return false;
  }
  return true;
}"""

GEN_PR = """function (rng, limit) {
  var a = rng.int(limit.amin, limit.amax);
  var lo = a;
  if (lo < limit.bmin) lo = limit.bmin;
  var b = rng.int(lo, limit.bmax);
  return { a: a, b: b };
}"""

CHK_PR = """function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && obj.a <= obj.b;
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
    stt = 288 + len(BAI)
    try:
        sk.cau_chuyen(stt, kw)
    except sk.LoiBai as e:
        raise RuntimeError(kw["id"] + " stt %s: %s" % (stt, e))
    BAI.append(kw)


# --- Số học ---
b(id="lechcs", cat="sohoc", level="de", title="CHỮ LỚN VÀ NHỎ", tep="LECHCS", io="mot", tra="nhieu",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    lo = n % 10
    hi = n % 10
    while n > 0:
        d = n % 10
        if d < lo:
            lo = d
        if d > hi:
            hi = d
        n = n // 10
    return hi, lo
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 7091}],
  ra="In ra hai số trên một dòng: chữ số lớn nhất rồi chữ số nhỏ nhất.",
  viec="tìm chữ số lớn nhất và nhỏ nhất",
  chi="Phiếu chỉ ghi một số tự nhiên n có ít nhất hai chữ số",
  rule="Xét lần lượt từng chữ số, nhớ chữ lớn nhất và chữ nhỏ nhất rồi in chữ lớn trước",
  vidu="số 3142 có chữ lớn nhất là 4 và chữ nhỏ nhất là 1",
  muc="chữ số lớn nhất và chữ số nhỏ nhất của n",
  yeu="Tìm chữ số lớn nhất và chữ số nhỏ nhất của n, in trên một dòng.",
  y="Một lượt lấy max và min các chữ số.")

b(id="demchancs", cat="sohoc", level="de", title="ĐẾM CHỮ CHẴN", tep="DEMCHANCS", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    dem = 0
    while n > 0:
        c = n % 10
        n = n // 10
        while c > 1:
            c = c - 2
        if c == 0:
            dem = dem + 1
    return dem
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 2468}],
  viec="đếm có bao nhiêu chữ số chẵn",
  chi="Chữ số chẵn là chữ số trừ 2 nhiều lần thì về 0",
  rule="Lấy từng chữ số, cứ còn lớn hơn 1 thì trừ 2, nếu về đúng 0 thì đếm thêm một",
  vidu="số 3142 có hai chữ chẵn là 4 và 2",
  muc="số lượng chữ số chẵn trong n",
  yeu="Đếm số chữ số chẵn có trong n.",
  y="Trừ 2 đến khi còn 0 hoặc 1.")

b(id="tichle", cat="sohoc", level="de", title="TÍCH CHỮ LẺ", tep="TICHLE", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    t = 1
    co = 0
    while n > 0:
        d = n % 10
        if d % 2 == 1:
            t = t * d
            co = 1
        n = n // 10
    if co == 0:
        return 0
    return t
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 1358}, {"n": 2469}, {"n": 579}],
  viec="nhân các chữ số lẻ với nhau",
  chi="Chỉ những chữ số lẻ mới được đưa vào phép nhân",
  rule="Đi từ chữ số cuối, gặp chữ lẻ thì nhân vào tích, nếu không có chữ lẻ nào thì kết quả là 0",
  vidu="số 1358 có các chữ lẻ 1, 3 và 5, tích là 15",
  muc="tích các chữ số lẻ của n",
  yeu="Tính tích các chữ số lẻ của n. Nếu n không có chữ số lẻ thì in 0.",
  y="Nhân các chữ lẻ, không có thì 0.")

b(id="daucach", cat="sohoc", level="tb", title="ĐẦU CÁCH CUỐI", tep="DAUCACH", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    cuoi = n % 10
    while n >= 10:
        n = n // 10
    if n > cuoi:
        return n - cuoi
    return cuoi - n
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 582}, {"n": 1749}, {"n": 390}],
  viec="tính độ chênh chữ số đầu và cuối",
  chi="Chữ số đầu là chữ bên trái, chữ số cuối là chữ bên phải",
  rule="Giữ chữ số cuối, bỏ dần các chữ bên phải cho đến khi còn một chữ, rồi lấy hiệu hai chữ đó",
  vidu="số 582 có chữ đầu 5 và chữ cuối 2, hiệu là 3",
  muc="hiệu của chữ số đầu và chữ số cuối",
  yeu="Tính hiệu giữa chữ số đầu và chữ số cuối của n, lấy số lớn trừ số nhỏ.",
  y="Lấy chữ cuối, rút chữ đầu, trả trị tuyệt đối.")

b(id="demntcs", cat="sohoc", level="tb", title="CHỮ SỐ NGUYÊN TỐ", tep="DEMNTCS", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    d = 0
    while n > 0:
        c = n % 10
        if c == 2:
            d = d + 1
        elif c == 3:
            d = d + 1
        elif c == 5:
            d = d + 1
        elif c == 7:
            d = d + 1
        n = n // 10
    return d
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 2357}, {"n": 1234}, {"n": 8642}],
  viec="đếm các chữ số 2, 3, 5 và 7",
  chi="Trong các chữ số, chỉ 2, 3, 5 và 7 được tính là chữ nguyên tố",
  rule="Lấy từng chữ số, nếu chữ đó là 2 hoặc 3 hoặc 5 hoặc 7 thì đếm thêm một",
  vidu="số 2357 có đủ bốn chữ nguyên tố",
  muc="số lượng chữ số nguyên tố trong n",
  yeu="Đếm số lần các chữ số 2, 3, 5, 7 xuất hiện trong n.",
  y="Đếm chữ thuộc 2, 3, 5, 7.")

b(id="lapdigit", cat="sohoc", level="tb", title="HAI CHỮ LIỀN", tep="LAPDIGIT", io="mot", tra="yn",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    truoc = n % 10
    n = n // 10
    while n > 0:
        c = n % 10
        if c == truoc:
            return True
        truoc = c
        n = n // 10
    return False
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 1223}, {"n": 1234}, {"n": 577}],
  viec="xem có hai chữ số giống nhau đứng liền không",
  chi="Hai chữ đứng cạnh nhau trong cách viết của n được gọi là một cặp liền",
  rule="So từng chữ số với chữ đứng ngay bên phải nó, nếu có một cặp bằng nhau thì in YES, không có thì in NO",
  vidu="số 1223 có hai chữ 2 đứng liền nên in YES",
  muc="YES nếu có hai chữ số giống nhau đứng liền, NO nếu không",
  yeu="Cho biết trong cách viết của n có hai chữ số giống nhau đứng cạnh nhau hay không.",
  y="So chữ số kề nhau từ phải sang trái.")

b(id="bpcs", cat="sohoc", level="nc", title="BÌNH PHƯƠNG LẶP", tep="BPCS", io="mot", tra="hang",
  nghia={"n": "số tự nhiên ban đầu"},
  src="""
def solve(n):
    out = []
    while n >= 10:
        s = 0
        x = n
        while x > 0:
            d = x % 10
            s = s + d * d
            x = x // 10
        out.append(s)
        n = s
    return out
""",
  sub40={"nmin": 11, "nmax": 9999},
  sub60={"nmin": 11, "nmax": 999999},
  mau=[{"n": 12}, {"n": 23}, {"n": 49}],
  ra="In ra các tổng bình phương chữ số trên một dòng, theo đúng thứ tự từng lượt, cách nhau bởi một dấu cách.",
  viec="lặp việc cộng bình phương các chữ số",
  chi="Mỗi lượt thay số đang có bằng tổng bình phương các chữ số của nó",
  rule="Chừng nào số còn từ 10 trở lên thì tính tổng bình phương các chữ số, ghi tổng đó, rồi làm tiếp trên tổng mới",
  vidu="số 12 cho tổng 1 cộng 4 bằng 5 và dừng",
  muc="các tổng bình phương chữ số cho đến khi còn một chữ số",
  yeu="Lặp việc thay n bằng tổng bình phương các chữ số cho đến khi còn một chữ số. In mọi tổng đã tính.",
  y="Lặp tổng bình phương chữ số đến một chữ số.")

b(id="chusoco", cat="sohoc", level="nc", title="CHỮ SỐ CÓ MẶT", tep="CHUSOCO", io="mot", tra="xau",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    b = []
    i = 0
    while i < 10:
        b.append(0)
        i = i + 1
    x = n
    while x > 0:
        b[x % 10] = 1
        x = x // 10
    t = ""
    i = 0
    while i < 10:
        if b[i] == 1:
            t = t + str(i)
        i = i + 1
    return t
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 1123}, {"n": 8070}, {"n": 554}],
  ra="In ra một xâu gồm các chữ số khác nhau của n, xếp từ nhỏ đến lớn, mỗi chữ số chỉ một lần.",
  viec="liệt kê các chữ số khác nhau có trong n",
  chi="Mỗi chữ số từ 0 đến 9 chỉ được ghi một lần dù nó xuất hiện nhiều",
  rule="Đánh dấu những chữ số nào thực sự có mặt, rồi viết các chữ đó theo thứ tự từ 0 đến 9",
  vidu="số 1123 cho xâu 123, số 8070 cho xâu 078",
  muc="xâu các chữ số khác nhau của n xếp tăng dần",
  yeu="Viết các chữ số khác nhau có trong n, mỗi chữ một lần, theo thứ tự từ nhỏ đến lớn.",
  y="Đánh dấu 10 chữ số rồi ghép chữ nào có mặt.")

# --- Chia hết ---
b(id="uoclon", cat="chiahet", level="de", title="ƯỚC LỚN NHẤT", tep="UOCLON", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    i = n - 1
    while i > 1:
        if n % i == 0:
            return i
        i = i - 1
    return 1
""",
  sub40={"nmin": 6, "nmax": 200},
  sub60={"nmin": 6, "nmax": 20000},
  mau=[{"n": 12}, {"n": 15}, {"n": 9}],
  viec="tìm ước lớn nhất nhỏ hơn chính n",
  chi="Ước phải chia hết n và phải nhỏ hơn n",
  rule="Thử từ n trừ 1 đi xuống, gặp ước đầu tiên thì dừng và in ước đó, nếu chỉ còn 1 thì in 1",
  vidu="số 12 có ước lớn nhất nhỏ hơn nó là 6",
  muc="ước dương lớn nhất của n mà nhỏ hơn n",
  yeu="Tìm ước dương lớn nhất của n trong các ước nhỏ hơn n.",
  y="Dò từ n-1 xuống đến khi chia hết.")

b(id="demcapuoc", cat="chiahet", level="de", title="ĐẾM CẶP ƯỚC", tep="DEMCAP", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i * i <= n:
        if n % i == 0:
            d = d + 1
            if i * i != n:
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 6, "nmax": 500},
  sub60={"nmin": 6, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 30}, {"n": 18}],
  viec="đếm số ước dương bằng cách ghép cặp",
  chi="Mỗi ước i đi cùng ước n chia i, riêng ước bằng căn thì chỉ tính một lần",
  rule="Chỉ thử các i có i nhân i không vượt n, mỗi ước tìm được thì đếm thêm ước đi kèm nếu hai ước khác nhau",
  vidu="số 12 có sáu ước là 1, 2, 3, 4, 6 và 12",
  muc="số lượng ước dương của n",
  yeu="Đếm số ước dương của n.",
  y="Duyệt i đến căn, mỗi ước đếm cả ước cặp.")

b(id="bac2", cat="chiahet", level="de", title="BẬC CỦA HAI", tep="BAC2", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    d = 0
    while n % 2 == 0:
        n = n // 2
        d = d + 1
    return d
""",
  sub40={"nmin": 6, "nmax": 999},
  sub60={"nmin": 6, "nmax": 1000000},
  mau=[{"n": 24}, {"n": 48}, {"n": 18}],
  viec="đếm n chia hết cho 2 được mấy lần",
  chi="Mỗi lần chia đôi được thì đếm thêm một và giữ phần thương",
  rule="Chừng nào n còn chia hết cho 2 thì chia đôi và đếm một lần, dừng khi n trở thành số lẻ",
  vidu="số 24 chia đôi được ba lần thành 12 rồi 6 rồi 3",
  muc="số lần chia đôi n cho đến khi ra số lẻ",
  yeu="Đếm số lần chia n cho 2 cho đến khi n không còn chia hết cho 2.",
  y="Đếm số lần chia hết cho 2.")

b(id="tonguoc3", cat="chiahet", level="tb", title="ƯỚC CHIA HẾT BA", tep="TONGUOC3", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        if n % i == 0:
            if i % 3 == 0:
                s = s + i
        i = i + 1
    return s
""",
  sub40={"nmin": 6, "nmax": 200},
  sub60={"nmin": 6, "nmax": 20000},
  mau=[{"n": 12}, {"n": 18}, {"n": 9}],
  viec="cộng các ước chia hết cho 3",
  chi="Một ước chỉ được cộng khi nó vừa chia hết n vừa chia hết cho 3",
  rule="Thử mọi số từ 1 đến n, nếu số đó là ước của n và chính nó chia hết cho 3 thì cộng vào tổng",
  vidu="các ước của 12 mà chia hết cho 3 là 3, 6 và 12, tổng 21",
  muc="tổng các ước dương của n chia hết cho 3",
  yeu="Tính tổng các ước dương của n mà bản thân ước đó chia hết cho 3.",
  y="Cộng ước i nếu i chia hết cho 3.")

b(id="boiba", cat="chiahet", level="tb", title="BỘI BA SỐ", tep="BOIBA", io="ba", tra="so",
  nghia={"a": "số thứ nhất", "b": "số thứ hai", "c": "số thứ ba"},
  src="""
def solve(a, b, c):
    m = a
    if b > m:
        m = b
    if c > m:
        m = c
    while m % a != 0 or m % b != 0 or m % c != 0:
        m = m + 1
    return m
""",
  sub40={"amin": 2, "amax": 12, "bmin": 2, "bmax": 12, "cmin": 2, "cmax": 12},
  sub60={"amin": 2, "amax": 20, "bmin": 2, "bmax": 20, "cmin": 2, "cmax": 20},
  mau=[{"a": 3, "b": 4, "c": 6}, {"a": 4, "b": 5, "c": 6}, {"a": 3, "b": 5, "c": 7}],
  viec="tìm bội chung nhỏ nhất của ba số",
  chi="Ba số a, b, c đều từ 2 trở lên và cần một bội chung",
  rule="Bắt đầu từ số lớn nhất trong ba số, tăng dần một đơn vị cho đến khi chia hết cho cả a, b và c",
  vidu="ba số 3, 4 và 6 có bội chung nhỏ nhất là 12",
  muc="bội chung dương nhỏ nhất của a, b và c",
  yeu="Tìm số dương nhỏ nhất chia hết cho cả a, b và c.",
  y="Tăng từ max đến khi chia hết cả ba.")

b(id="duuoc", cat="chiahet", level="tb", title="DƯ ƯỚC", tep="DUUOC", io="mot", tra="yn",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i < n:
        if n % i == 0:
            s = s + i
        i = i + 1
    if s > n:
        return True
    return False
""",
  sub40={"nmin": 6, "nmax": 200},
  sub60={"nmin": 6, "nmax": 20000},
  mau=[{"n": 12}, {"n": 8}, {"n": 18}],
  viec="xem tổng ước thiếu có lớn hơn n không",
  chi="Ước thiếu là ước dương nhỏ hơn chính n",
  rule="Cộng mọi ước dương nhỏ hơn n, nếu tổng lớn hơn n thì in YES, nếu tổng không lớn hơn n thì in NO",
  vidu="số 12 có các ước thiếu 1, 2, 3, 4, 6 tổng 16 nên in YES",
  muc="YES nếu tổng ước thiếu lớn hơn n, NO nếu không",
  yeu="Cho biết tổng các ước dương nhỏ hơn n có lớn hơn n hay không.",
  y="Tổng ước thực sự lớn hơn n thì YES.")

b(id="tichuoc", cat="chiahet", level="nc", title="TÍCH ƯỚC THIẾU", tep="TICHUOC", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    t = 1
    i = 1
    while i < n:
        if n % i == 0:
            t = t * i
        i = i + 1
    return t
""",
  sub40={"nmin": 6, "nmax": 24},
  sub60={"nmin": 6, "nmax": 40},
  mau=[{"n": 12}, {"n": 18}, {"n": 10}],
  viec="nhân các ước dương nhỏ hơn n",
  chi="Chính n không được đưa vào tích, chỉ các ước nhỏ hơn",
  rule="Thử từ 1 đến n trừ 1, gặp ước thì nhân vào tích, tích bắt đầu từ 1",
  vidu="các ước thiếu của 12 là 1, 2, 3, 4, 6 và tích là 144",
  muc="tích các ước dương của n mà nhỏ hơn n",
  yeu="Tính tích các ước dương của n, không tính chính n.",
  y="Nhân mọi ước nhỏ hơn n.")

b(id="demgiua", cat="chiahet", level="nc", title="SỐ NGUYÊN TỐ TRONG KHOẢNG", tep="DEMGIOI", io="hai", tra="so",
  nghia={"a": "đầu khoảng", "b": "cuối khoảng"},
  src="""
def solve(a, b):
    d = 0
    x = a
    while x <= b:
        if x > 1:
            nt = 1
            i = 2
            while i * i <= x:
                if x % i == 0:
                    nt = 0
                i = i + 1
            if nt == 1:
                d = d + 1
        x = x + 1
    return d
""",
  sub40={"amin": 2, "amax": 30, "bmin": 2, "bmax": 60},
  sub60={"amin": 2, "amax": 40, "bmin": 2, "bmax": 300},
  mau=[{"a": 10, "b": 20}, {"a": 3, "b": 15}, {"a": 4, "b": 11}],
  gen_js=GEN_PR, check_js=CHK_PR,
  viec="đếm số nguyên tố từ a đến b",
  chi="Khoảng tính cả hai đầu a và b, và a không lớn hơn b",
  rule="Với mỗi số x từ a đến b, thử các ước từ 2 đến khi bình phương vượt x, nếu không có ước thì đếm thêm",
  vidu="từ 10 đến 20 có bốn số nguyên tố là 11, 13, 17 và 19",
  muc="số lượng số nguyên tố trong đoạn từ a đến b",
  yeu="Đếm có bao nhiêu số nguyên tố từ a đến b, tính cả a và b.",
  y="Thử nguyên tố từng số trong đoạn, không dừng sớm khi đã thấy ước.")

# --- Đời sống ---
b(id="tongmon", cat="doisong", level="de", title="BA MÓN CÓ SỐ LƯỢNG", tep="TONGMON", io="sau", tra="so",
  nghia={"a": "giá món một", "x": "số lượng món một", "b": "giá món hai", "y": "số lượng món hai", "c": "giá món ba", "z": "số lượng món ba"},
  src="""
def solve(a, x, b, y, c, z):
    return a * x + b * y + c * z
""",
  sub40={"amin": 1, "amax": 20, "xmin": 1, "xmax": 10, "bmin": 1, "bmax": 20, "ymin": 1, "ymax": 10, "cmin": 1, "cmax": 20, "zmin": 1, "zmax": 10},
  sub60={"amin": 1, "amax": 100, "xmin": 1, "xmax": 50, "bmin": 1, "bmax": 100, "ymin": 1, "ymax": 50, "cmin": 1, "cmax": 100, "zmin": 1, "zmax": 50},
  mau=[{"a": 2, "x": 3, "b": 4, "y": 5, "c": 2, "z": 6}, {"a": 3, "x": 3, "b": 2, "y": 4, "c": 5, "z": 2}, {"a": 4, "x": 2, "b": 3, "y": 3, "c": 2, "z": 4}],
  viec="tính tiền ba món theo số lượng",
  chi="Mỗi món có một giá và một số lượng riêng trên hóa đơn",
  rule="Tiền mỗi món bằng giá của món đó lấy theo đúng số lượng, rồi cộng tiền của cả ba món",
  vidu="món giá 2 lấy 3 cái, món giá 4 lấy 5 cái và món giá 2 lấy 6 cái thì hết 38",
  muc="tổng số tiền của ba món",
  yeu="Tính tổng tiền khi mua ba món, mỗi món có giá và số lượng riêng.",
  y="a*x + b*y + c*z.")

b(id="tienphong", cat="doisong", level="de", title="TIỀN PHÒNG", tep="TIENPHONG", io="ba", tra="so",
  nghia={"h": "số giờ thuê", "p": "giá giờ đầu", "q": "giá mỗi giờ sau"},
  src="""
def solve(h, p, q):
    t = p
    i = 1
    while i < h:
        t = t + q
        i = i + 1
    return t
""",
  sub40={"hmin": 2, "hmax": 12, "pmin": 1, "pmax": 30, "qmin": 1, "qmax": 20},
  sub60={"hmin": 2, "hmax": 10000, "pmin": 1, "pmax": 1000, "qmin": 1, "qmax": 1000},
  mau=[{"h": 4, "p": 10, "q": 3}, {"h": 3, "p": 8, "q": 5}, {"h": 5, "p": 6, "q": 2}],
  viec="tính tiền thuê phòng theo giờ",
  chi="Giờ đầu có giá riêng, mỗi giờ tiếp theo có một giá khác",
  rule="Lấy giá giờ đầu, rồi với mỗi giờ còn lại thì cộng thêm giá giờ sau",
  vidu="thuê 4 giờ, giờ đầu 10 và mỗi giờ sau 3 thì hết 19",
  muc="số tiền thuê phòng trong h giờ",
  yeu="Tính tiền thuê h giờ, biết giờ đầu giá p và mỗi giờ sau giá q.",
  y="Giờ đầu p, mỗi giờ sau cộng q.")

b(id="songuoi", cat="doisong", level="de", title="XẾP BÀN", tep="SONGUOI", io="hai", tra="nhieu",
  nghia={"n": "số bạn", "k": "số chỗ mỗi bàn"},
  src="""
def solve(n, k):
    ban = 0
    while n >= k:
        n = n - k
        ban = ban + 1
    return ban, n
""",
  sub40={"nmin": 8, "nmax": 200, "kmin": 2, "kmax": 12},
  sub60={"nmin": 8, "nmax": 1000000, "kmin": 2, "kmax": 50},
  mau=[{"n": 23, "k": 5}, {"n": 17, "k": 4}, {"n": 19, "k": 6}],
  ra="In ra hai số trên một dòng: số bàn đã đủ chỗ và số bạn còn chưa có bàn.",
  viec="xếp bạn vào các bàn có cùng số chỗ",
  chi="Mỗi bàn chỉ ngồi đúng k bạn, bạn còn dư thì chưa có bàn",
  rule="Cứ còn đủ k bạn thì lấy một bàn và bớt k bạn, đếm số bàn, rồi ghi số bạn còn lại",
  vidu="23 bạn mỗi bàn 5 chỗ thì có 4 bàn và còn 3 bạn",
  muc="số bàn đủ chỗ và số bạn còn dư",
  yeu="Tính số bàn đủ k chỗ và số bạn còn dư khi có n bạn.",
  y="Trừ dần k bạn cho mỗi bàn.")

b(id="tienve", cat="doisong", level="tb", title="VÉ CẢ NHÓM", tep="TIENVE", io="nam", tra="yn",
  nghia={"x": "số vé trẻ em", "y": "số vé người lớn", "a": "giá một vé trẻ em", "b": "giá một vé người lớn", "m": "số tiền đang có"},
  src="""
def solve(x, y, a, b, m):
    t = x * a + y * b
    if x + y >= 5:
        if t >= 10:
            t = t - 10
    if t <= m:
        return True
    return False
""",
  sub40={"xmin": 0, "xmax": 8, "ymin": 0, "ymax": 8, "amin": 2, "amax": 15, "bmin": 2, "bmax": 20, "mmin": 5, "mmax": 80},
  sub60={"xmin": 0, "xmax": 20, "ymin": 0, "ymax": 20, "amin": 2, "amax": 40, "bmin": 2, "bmax": 50, "mmin": 5, "mmax": 500},
  mau=[{"x": 3, "y": 2, "a": 4, "b": 6, "m": 20}, {"x": 1, "y": 2, "a": 5, "b": 7, "m": 10}, {"x": 4, "y": 2, "a": 3, "b": 4, "m": 15}],
  viec="xem tiền mang theo có đủ mua vé không",
  chi="Nếu cả nhóm mua từ 5 vé trở lên và tiền vé ít nhất 10 thì được bớt 10",
  rule="Tính tiền vé trẻ em và người lớn, đủ điều kiện thì bớt 10, rồi so với số tiền m",
  vidu="3 vé trẻ giá 4 và 2 vé lớn giá 6 là 24, được bớt 10 còn 14, với 20 đồng thì đủ",
  muc="YES nếu đủ tiền mua vé sau khi xét giảm, NO nếu không",
  yeu="Cho biết số tiền m có đủ mua x vé giá a và y vé giá b hay không. Nhóm từ 5 vé và tiền vé từ 10 thì được bớt 10.",
  y="Cộng tiền vé, đủ 5 vé và từ 10 thì bớt 10, so với m.")

b(id="vantb", cat="doisong", level="tb", title="VẬN TỐC TRUNG BÌNH", tep="VANTB", io="bon", tra="so",
  nghia={"v": "vận tốc chặng một, km mỗi giờ", "t": "số giờ chặng một", "u": "vận tốc chặng hai", "s": "số giờ chặng hai"},
  src="""
def solve(v, t, u, s):
    quang = v * t + u * s
    gio = t + s
    return quang // gio
""",
  sub40={"vmin": 2, "vmax": 20, "tmin": 2, "tmax": 8, "umin": 2, "umax": 20, "smin": 2, "smax": 8},
  sub60={"vmin": 2, "vmax": 40, "tmin": 2, "tmax": 20, "umin": 2, "umax": 40, "smin": 2, "smax": 20},
  mau=[{"v": 4, "t": 3, "u": 5, "s": 3}, {"v": 6, "t": 3, "u": 8, "s": 4}, {"v": 5, "t": 4, "u": 3, "s": 3}],
  viec="tính vận tốc trung bình của cả chuyến",
  chi="Chuyến đi có hai chặng, mỗi chặng giữ một vận tốc trong một số giờ",
  rule="Cộng quãng đường hai chặng, cộng số giờ hai chặng, rồi lấy quãng đường chia số giờ và chỉ giữ phần nguyên",
  vidu="chặng 4 km mỗi giờ trong 3 giờ và chặng 5 km mỗi giờ trong 2 giờ thì vận tốc trung bình là 4",
  muc="phần nguyên của vận tốc trung bình cả chuyến",
  yeu="Tính phần nguyên của vận tốc trung bình khi đi hai chặng, mỗi chặng có vận tốc và số giờ riêng.",
  y="Tổng đường chia tổng giờ, lấy phần nguyên.")

b(id="muasua", cat="doisong", level="tb", title="SỮA CÓ QUÀ", tep="MUASUA", io="ba", tra="yn",
  nghia={"n": "số hộp mang về", "a": "giá một hộp phải trả", "m": "số tiền đang có"},
  src="""
def solve(n, a, m):
    tra = 0
    i = 1
    while i <= n:
        if i % 4 != 0:
            tra = tra + 1
        i = i + 1
    if tra * a <= m:
        return True
    return False
""",
  sub40={"nmin": 4, "nmax": 24, "amin": 2, "amax": 15, "mmin": 8, "mmax": 80},
  sub60={"nmin": 4, "nmax": 200, "amin": 2, "amax": 30, "mmin": 8, "mmax": 500},
  mau=[{"n": 6, "a": 5, "m": 30}, {"n": 8, "a": 5, "m": 20}, {"n": 7, "a": 4, "m": 18}],
  viec="xem có đủ tiền mua sữa khi có hộp quà",
  chi="Trong dãy hộp mang về, hộp thứ 4, thứ 8, thứ 12 được tặng và không tính tiền",
  rule="Đếm những hộp không rơi vào vị trí chia hết cho 4, nhân với giá một hộp rồi so với số tiền m",
  vidu="6 hộp giá 5 thì trả 5 hộp hết 25, với 30 đồng thì đủ",
  muc="YES nếu đủ tiền, NO nếu không đủ",
  yeu="Cho biết m có đủ trả tiền n hộp giá a hay không, biết các hộp ở vị trí chia hết cho 4 được tặng.",
  y="Đếm hộp không chia hết vị trí cho 4 rồi so tiền.")

b(id="xangxe", cat="doisong", level="nc", title="ĐỔ XĂNG", tep="XANGXE", io="ba", tra="so",
  nghia={"s": "quãng đường cần đi, tính bằng km", "k": "số km đi được với một lít", "b": "số lít bình chứa khi đầy"},
  src="""
def solve(s, k, b):
    co = b
    lan = 0
    di = 0
    while di < s:
        if co == 0:
            co = b
            lan = lan + 1
        co = co - 1
        di = di + k
    return lan
""",
  sub40={"smin": 15, "smax": 300, "kmin": 2, "kmax": 20, "bmin": 2, "bmax": 12},
  sub60={"smin": 15, "smax": 1000000, "kmin": 2, "kmax": 100, "bmin": 2, "bmax": 30},
  mau=[{"s": 50, "k": 5, "b": 4}, {"s": 40, "k": 10, "b": 3}, {"s": 45, "k": 5, "b": 3}],
  viec="đếm số lần phải đổ thêm xăng",
  chi="Xe xuất phát với bình đầy, mỗi lít đi được k km, hết sạch mới đổ đầy lại",
  rule="Đi từng lít một, hết lít mà chưa tới nơi thì đổ đầy và đếm một lần, lần đổ lúc xuất phát không tính",
  vidu="đi 50 km, mỗi lít được 5 km, bình 4 lít thì phải đổ thêm 2 lần",
  muc="số lần đổ thêm xăng trên đường",
  yeu="Xe xuất phát với bình đầy b lít, mỗi lít đi k km. Tính số lần phải đổ đầy thêm để đi đủ s km.",
  y="Trừ từng lít, hết bình thì đổ đầy và đếm.")

b(id="tietkiem", cat="doisong", level="nc", title="HEO ĐẤT", tep="TIETKIEM", io="hai", tra="so",
  nghia={"m": "số tháng bỏ tiền", "a": "số tiền bỏ thêm mỗi tháng"},
  src="""
def solve(m, a):
    t = 0
    i = 0
    while i < m:
        t = t + a
        thuong = t // 10
        t = t + thuong
        i = i + 1
    return t
""",
  sub40={"mmin": 2, "mmax": 8, "amin": 2, "amax": 30},
  sub60={"mmin": 2, "mmax": 36, "amin": 2, "amax": 1000},
  mau=[{"m": 3, "a": 10}, {"m": 4, "a": 5}, {"m": 5, "a": 8}],
  viec="tính số tiền trong heo đất sau vài tháng",
  chi="Mỗi tháng bỏ thêm a đồng, rồi được thưởng thêm một phần mười số đang có, lấy phần nguyên",
  rule="Làm đúng m lần: cộng a vào heo, lấy phần nguyên của một phần mười số vừa có và cộng phần thưởng đó vào",
  vidu="bỏ 10 đồng trong 3 tháng thì heo lần lượt thành 11, 23 rồi 36",
  muc="số tiền trong heo sau m tháng",
  yeu="Mỗi tháng bỏ thêm a đồng vào heo, sau đó cộng thêm phần nguyên của một phần mười số tiền đang có. Tính số tiền sau m tháng.",
  y="Mỗi tháng cộng a rồi cộng thêm t // 10.")

# --- Ngày giờ ---
b(id="buoichieu", cat="ngaygio", level="de", title="BUỔI CHIỀU", tep="BUOICHIEU", io="mot", tra="yn",
  nghia={"h": "giờ trong ngày, từ 0 đến 23"},
  src="""
def solve(h):
    sang = 0
    if h >= 12:
        sang = 1
    if h > 17:
        sang = 0
    if sang == 1:
        return True
    return False
""",
  sub40={"hmin": 0, "hmax": 20},
  sub60={"hmin": 0, "hmax": 23},
  mau=[{"h": 15}, {"h": 9}, {"h": 17}],
  viec="xem giờ h có thuộc buổi chiều không",
  chi="Buổi chiều tính từ 12 giờ đến hết 17 giờ",
  rule="Nếu giờ từ 12 trở lên và không lớn hơn 17 thì in YES, các giờ khác in NO",
  vidu="15 giờ là buổi chiều nên in YES, 9 giờ in NO",
  muc="YES nếu là buổi chiều, NO nếu không",
  yeu="Cho biết giờ h có nằm từ 12 giờ đến 17 giờ hay không.",
  y="Đúng khi giờ từ 12 đến 17.")

b(id="tietnghi", cat="ngaygio", level="de", title="PHÚT HỌC VÀ NGHỈ", tep="TIETNGHI", io="mot", tra="nhieu",
  nghia={"n": "tổng số phút của buổi"},
  src="""
def solve(n):
    chu = n // 60
    du = n % 60
    if du > 50:
        hoc = chu * 50 + 50
        nghi = chu * 10 + (du - 50)
    else:
        hoc = chu * 50 + du
        nghi = chu * 10
    return hoc, nghi
""",
  sub40={"nmin": 40, "nmax": 500},
  sub60={"nmin": 40, "nmax": 1000000},
  mau=[{"n": 80}, {"n": 135}, {"n": 110}],
  ra="In ra hai số trên một dòng: số phút học rồi số phút nghỉ.",
  viec="tính số phút học và số phút nghỉ",
  chi="Mỗi giờ đủ được tách thành lúc học và lúc nghỉ",
  rule="Mỗi giờ đủ có 50 phút học và 10 phút nghỉ, phần lẻ tính riêng",
  vidu="80 phút gồm 70 phút học và 10 phút nghỉ",
  muc="số phút học và số phút nghỉ",
  yeu="Trong mỗi giờ đủ 60 phút có 50 phút học và 10 phút nghỉ. Phần chưa đủ một giờ: nếu hơn 50 phút thì 50 phút là học và phần hơn là nghỉ, nếu không hơn 50 thì cả phần đó là học. In số phút học và số phút nghỉ.",
  y="Tách mỗi giờ thành 50 phút học và 10 phút nghỉ, phần dư xử lý riêng.")

b(id="thuqua", cat="ngaygio", level="de", title="ĐẾN THỨ BẢY", tep="THUBAY", io="mot", tra="so",
  nghia={"k": "số ngày đã qua kể từ một ngày Chủ nhật"},
  src="""
def solve(k):
    t = k % 7
    d = 0
    while t != 6:
        t = t + 1
        if t == 7:
            t = 0
        d = d + 1
    return d
""",
  sub40={"kmin": 0, "kmax": 40},
  sub60={"kmin": 0, "kmax": 1000000},
  mau=[{"k": 1}, {"k": 4}, {"k": 3}],
  viec="đếm còn bao nhiêu ngày nữa đến thứ Bảy",
  chi="Thứ 0 là Chủ nhật và thứ 6 là thứ Bảy",
  rule="Thứ là phần dư của k khi chia cho 7, đếm đến khi gặp 6",
  vidu="k bằng 1 là thứ Hai thì còn 5 ngày đến thứ Bảy",
  muc="số ngày phải chờ để tới thứ Bảy",
  yeu="k là số ngày đã qua kể từ một ngày Chủ nhật. Thứ của hôm nay bằng phần dư của k khi chia cho 7, với 0 là Chủ nhật và 6 là thứ Bảy. Tính còn bao nhiêu ngày nữa thì đến thứ Bảy. Nếu hôm nay đã là thứ Bảy thì in 0.",
  y="Lấy phần dư cho 7 rồi đi tới khi thứ bằng 6.")

b(id="demcn", cat="ngaygio", level="tb", title="ĐẾM CHỦ NHẬT", tep="DEMCN", io="hai", tra="so",
  nghia={"n": "số ngày cần xét", "k": "thứ của ngày đầu, 0 là Chủ nhật"},
  src="""
def solve(n, k):
    d = 0
    i = 0
    while i < n:
        thu = k
        j = 0
        while j < i:
            thu = thu + 1
            if thu == 7:
                thu = 0
            j = j + 1
        if thu == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 4, "nmax": 40, "kmin": 0, "kmax": 6},
  sub60={"nmin": 4, "nmax": 2000, "kmin": 0, "kmax": 6},
  mau=[{"n": 10, "k": 5}, {"n": 9, "k": 4}, {"n": 12, "k": 2}],
  viec="đếm số ngày Chủ nhật trong n ngày",
  chi="Ngày đầu có thứ k, mỗi ngày sau thì thứ tăng một và qua 6 thì về 0",
  rule="Với từng ngày, dịch thứ từ ngày đầu đúng số bước của ngày đó, gặp thứ 0 thì đếm một Chủ nhật",
  vidu="10 ngày bắt đầu từ thứ 5 thì có 2 ngày Chủ nhật",
  muc="số ngày Chủ nhật trong n ngày liên tiếp",
  yeu="Đếm có bao nhiêu Chủ nhật trong n ngày liên tiếp, ngày đầu là thứ k.",
  y="Mô phỏng thứ của từng ngày rồi đếm thứ 0.")

b(id="giochenh", cat="ngaygio", level="tb", title="LỆCH PHÚT", tep="GIOCHENH", io="bon", tra="so",
  nghia={"h1": "giờ mốc một", "m1": "phút mốc một", "h2": "giờ mốc hai", "m2": "phút mốc hai"},
  src="""
def solve(h1, m1, h2, m2):
    a = h1 * 60 + m1
    b = h2 * 60 + m2
    if a > b:
        return a - b
    return b - a
""",
  sub40={"h1min": 0, "h1max": 12, "m1min": 0, "m1max": 30, "h2min": 0, "h2max": 12, "m2min": 0, "m2max": 30},
  sub60={"h1min": 0, "h1max": 23, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59},
  mau=[{"h1": 8, "m1": 15, "h2": 10, "m2": 5}, {"h1": 14, "m1": 40, "h2": 14, "m2": 10}, {"h1": 9, "m1": 20, "m2": 5, "h2": 11}],
  viec="tính hai mốc giờ lệch nhau bao nhiêu phút",
  chi="Hai mốc cùng một ngày, mỗi mốc có giờ và phút",
  rule="Đổi mỗi mốc ra số phút tính từ 0 giờ, rồi lấy mốc lớn trừ mốc nhỏ",
  vidu="8 giờ 15 và 10 giờ 5 lệch nhau 110 phút",
  muc="số phút chênh giữa hai mốc giờ",
  yeu="Tính số phút chênh lệch giữa hai mốc giờ trong cùng một ngày.",
  y="Đổi ra phút rồi lấy hiệu dương.")

b(id="giotrua", cat="ngaygio", level="tb", title="ĐẾN GIỜ TRƯA", tep="GIOTRUA", io="hai", tra="so",
  nghia={"h": "giờ hiện tại", "m": "phút hiện tại"},
  src="""
def solve(h, m):
    now = h * 60 + m
    moc = 12 * 60
    if now <= moc:
        return moc - now
    return moc + 24 * 60 - now
""",
  sub40={"hmin": 0, "hmax": 18, "mmin": 0, "mmax": 40},
  sub60={"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59},
  mau=[{"h": 10, "m": 30}, {"h": 13, "m": 15}, {"h": 9, "m": 20}],
  viec="tính còn bao nhiêu phút nữa đến 12 giờ",
  chi="Nếu đã qua 12 giờ thì tính đến 12 giờ của ngày hôm sau",
  rule="Đổi giờ hiện tại ra phút, nếu còn trước hoặc đúng 12 giờ thì lấy 12 giờ trừ đi, nếu đã qua thì cộng thêm một ngày",
  vidu="10 giờ 30 thì còn 90 phút đến 12 giờ",
  muc="số phút từ bây giờ đến mốc 12 giờ gần nhất phía trước",
  yeu="Tính số phút từ h giờ m phút đến 12 giờ sắp tới. Nếu đang đúng 12 giờ 0 phút thì in 0.",
  y="Phút đến 12 giờ, qua rồi thì cộng 24 giờ.")

b(id="cathoi", cat="ngaygio", level="nc", title="TIẾT HỌC", tep="CATHOI", io="mot", tra="nhieu",
  nghia={"p": "số phút còn lại của buổi"},
  src="""
def solve(p):
    d = 0
    used = 0
    while used + 45 <= p:
        used = used + 45
        d = d + 1
        if used + 10 + 45 <= p:
            used = used + 10
    return d, p - used
""",
  sub40={"pmin": 40, "pmax": 300},
  sub60={"pmin": 40, "pmax": 1000000},
  mau=[{"p": 50}, {"p": 110}, {"p": 95}],
  ra="In ra hai số trên một dòng: số tiết học trọn vẹn và số phút còn dư.",
  viec="xếp các tiết 45 phút và nghỉ 10 phút",
  chi="Mỗi tiết dài 45 phút, giữa hai tiết cần 10 phút nghỉ nếu còn kịp tiết sau",
  rule="Còn đủ 45 phút thì mở một tiết, nếu sau tiết đó vẫn còn đủ 10 phút nghỉ và 45 phút nữa thì mới trừ 10 phút nghỉ",
  vidu="50 phút xếp được 1 tiết và còn dư 5 phút",
  muc="số tiết trọn vẹn và số phút còn dư",
  yeu="Với p phút, xếp tối đa các tiết 45 phút. Giữa hai tiết phải có 10 phút nghỉ. In số tiết và số phút dư.",
  y="Trừ 45 khi đủ tiết, chỉ trừ 10 nếu còn đủ một tiết nữa.")

b(id="demt7", cat="ngaygio", level="nc", title="THỨ BẢY LẺ", tep="DEMT7", io="hai", tra="so",
  nghia={"songay": "số ngày của khoảng", "k": "thứ của ngày số 1, 0 là Chủ nhật"},
  src="""
def solve(songay, k):
    d = 0
    ngay = 1
    thu = k
    while ngay <= songay:
        if thu == 6:
            if ngay % 2 == 1:
                d = d + 1
        ngay = ngay + 1
        thu = thu + 1
        if thu == 7:
            thu = 0
    return d
""",
  sub40={"songaymin": 8, "songaymax": 24, "kmin": 0, "kmax": 6},
  sub60={"songaymin": 8, "songaymax": 40, "kmin": 0, "kmax": 6},
  mau=[{"songay": 18, "k": 4}, {"songay": 15, "k": 1}, {"songay": 20, "k": 2}],
  viec="đếm thứ Bảy rơi vào ngày lẻ",
  chi="Ngày được đánh số từ 1, thứ của ngày 1 là k và thứ Bảy là số 6",
  rule="Đi lần lượt từng ngày, sang ngày thì thứ tăng một, gặp thứ Bảy mà số thứ tự của ngày là số lẻ thì đếm",
  vidu="18 ngày bắt đầu từ thứ 4 thì có 2 ngày thứ Bảy đúng ngày lẻ",
  muc="số ngày vừa là thứ Bảy vừa có số thứ tự lẻ",
  yeu="Trong songay ngày, ngày 1 là thứ k. Đếm số ngày vừa là thứ Bảy vừa mang số thứ tự lẻ.",
  y="Đi từng ngày, thứ Bảy và số ngày lẻ thì đếm.")

# --- Dãy số ---
b(id="giua", cat="dayso", level="de", title="BỎ HAI ĐẦU", tep="GIUA", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    i = 1
    while i < n - 1:
        b.append(a[i])
        i = i + 1
    return b
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 4, "a": [2, 5, 7, 4]}, {"n": 5, "a": [3, 1, 8, 2, 9]}, {"n": 4, "a": [6, 1, 4, 8]}],
  ra="In ra các số ở giữa trên một dòng, giữ nguyên thứ tự, cách nhau bởi một dấu cách.",
  viec="giữ lại các số không đứng ở hai đầu",
  chi="Phần tử đầu và phần tử cuối bị bỏ, các phần tử giữa được giữ",
  rule="Đi từ phần tử thứ hai đến sát phần tử cuối, ghi lần lượt các số gặp được",
  vidu="dãy 2 5 7 4 còn lại 5 và 7",
  muc="các số ở giữa dãy, bỏ số đầu và số cuối",
  yeu="In các phần tử của dãy trừ phần tử đầu tiên và phần tử cuối cùng, giữ nguyên thứ tự.",
  y="Lấy a[1] đến a[n-2].")

b(id="bangnhau", cat="dayso", level="de", title="CẢ DÃY BẰNG NHAU", tep="BANGNHAU", io="day", tra="yn",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 1
    while i < n:
        if a[i] != a[0]:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 3, "a": [4, 4, 4]}, {"n": 3, "a": [4, 4, 5]}, {"n": 4, "a": [2, 2, 2, 2]}],
  viec="xem mọi số trong dãy có bằng nhau không",
  chi="Chỉ cần một số khác số đầu tiên là cả dãy không cùng giá trị",
  rule="So từng số phía sau với số đứng đầu, gặp số khác thì in NO, đi hết mà không khác thì in YES",
  vidu="dãy 4 4 4 in YES, dãy 4 4 5 in NO",
  muc="YES nếu mọi phần tử bằng nhau, NO nếu không",
  yeu="Cho biết mọi phần tử trong dãy có bằng nhau hay không.",
  y="So với phần tử đầu.")

b(id="tonghai", cat="dayso", level="de", title="HAI ĐẦU CỘNG", tep="TONGHAI", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    return a[0] + a[n - 1]
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 50},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 4, "a": [2, 5, 7, 4]}, {"n": 5, "a": [3, 1, 8, 2, 9]}, {"n": 3, "a": [6, 1, 8]}],
  viec="cộng số đứng đầu với số đứng cuối",
  chi="Chỉ hai vị trí đầu và cuối được dùng, các số ở giữa không tính",
  rule="Lấy phần tử đầu tiên cộng với phần tử cuối cùng rồi in tổng đó",
  vidu="dãy 2 5 7 4 có tổng hai đầu là 6",
  muc="tổng của phần tử đầu và phần tử cuối",
  yeu="Tính tổng phần tử đầu tiên và phần tử cuối cùng của dãy.",
  y="a[0] + a[n-1].")

b(id="capdoi", cat="dayso", level="tb", title="CẶP GẤP ĐÔI", tep="CAPDOI", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 1
    while i < n:
        if a[i] == a[i - 1] + a[i - 1]:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 30, "amin": 1, "amax": 40},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 4, "a": [2, 4, 8, 3]}, {"n": 4, "a": [5, 10, 1, 2]}, {"n": 5, "a": [1, 2, 4, 7, 14]}],
  viec="đếm cặp đứng cạnh mà số sau gấp đôi số trước",
  chi="Chỉ xét hai phần tử đứng sát nhau, số sau phải bằng số trước cộng với chính nó",
  rule="Đi từ phần tử thứ hai, nếu số đó bằng số ngay trước cộng số ngay trước thì đếm một cặp",
  vidu="dãy 2 4 8 3 có hai cặp gấp đôi là 2 với 4 và 4 với 8",
  muc="số cặp đứng cạnh mà số sau gấp đôi số trước",
  yeu="Đếm số vị trí mà phần tử đúng bằng phần tử đứng ngay trước cộng với chính phần tử đó.",
  y="a[i] bằng a[i-1] cộng a[i-1].")

b(id="vuotb", cat="dayso", level="tb", title="VƯỢT MỨC", tep="VUOTTB", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        s = s + a[i]
        i = i + 1
    tb = s // n
    b = []
    i = 0
    while i < n:
        if a[i] > tb:
            b.append(a[i])
        i = i + 1
    return b
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [1, 2, 3, 6]}, {"n": 4, "a": [2, 2, 5, 9]}, {"n": 5, "a": [1, 1, 1, 1, 8]}],
  ra="In ra các số lớn hơn phần nguyên của trung bình, giữ thứ tự ban đầu, trên một dòng.",
  viec="lấy các số lớn hơn mức trung bình",
  chi="Mức trung bình là tổng chia số phần tử và chỉ giữ phần nguyên",
  rule="Cộng cả dãy rồi chia cho số phần tử lấy phần nguyên, sau đó ghi những số lớn hơn mức đó theo thứ tự cũ",
  vidu="dãy 1 2 3 6 có tổng 12, mức 3, nên chỉ còn số 6",
  muc="các phần tử lớn hơn phần nguyên của trung bình cộng",
  yeu="Tính phần nguyên của trung bình cộng, rồi in các phần tử lớn hơn mức đó, giữ nguyên thứ tự.",
  y="Hai lượt: lấy trung bình nguyên rồi liệt kê số lớn hơn.")

b(id="chenhday", cat="dayso", level="tb", title="CHÊNH DÃY", tep="CHENHDAY", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    lo = a[0]
    hi = a[0]
    i = 1
    while i < n:
        if a[i] < lo:
            lo = a[i]
        if a[i] > hi:
            hi = a[i]
        i = i + 1
    return hi - lo
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 50},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 4, "a": [3, 8, 2, 5]}, {"n": 5, "a": [4, 4, 7, 1, 9]}, {"n": 3, "a": [6, 2, 5]}],
  viec="tính chênh giữa số lớn nhất và số nhỏ nhất",
  chi="Đi một lượt để nhớ cả số nhỏ nhất lẫn số lớn nhất",
  rule="Vừa đi vừa cập nhật số nhỏ và số lớn, cuối cùng lấy số lớn trừ số nhỏ",
  vidu="dãy 3 8 2 5 có số lớn 8 và số nhỏ 2, chênh 6",
  muc="hiệu giữa phần tử lớn nhất và phần tử nhỏ nhất",
  yeu="Tính hiệu giữa số lớn nhất và số nhỏ nhất trong dãy.",
  y="Một lượt lấy max và min rồi trừ.")

b(id="demdoan", cat="dayso", level="nc", title="ĐOẠN CHIA HẾT BA", tep="DEMDOAN", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        s = 0
        j = i
        while j < n:
            s = s + a[j]
            if s % 3 == 0:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 15},
  sub60={"nmin": 3, "nmax": 400, "amin": 1, "amax": 50},
  mau=[{"n": 4, "a": [1, 2, 4, 5]}, {"n": 4, "a": [3, 1, 2, 3]}, {"n": 4, "a": [1, 1, 1, 1]}],
  viec="đếm đoạn liên tiếp có tổng chia hết cho 3",
  chi="Một đoạn là một khúc liên tiếp gồm ít nhất một phần tử",
  rule="Với mỗi vị trí bắt đầu, cộng dần sang phải, mỗi lần tổng chia hết cho 3 thì đếm thêm một đoạn",
  vidu="dãy 1 2 3 có ba đoạn là 1 2, cả dãy và số 3",
  muc="số đoạn liên tiếp có tổng chia hết cho 3",
  yeu="Đếm số đoạn con liên tiếp có tổng chia hết cho 3.",
  y="Mọi đoạn con, đếm tổng chia hết cho 3.")

b(id="listang", cat="dayso", level="nc", title="DÃY CON TĂNG DÀI", tep="LISTANG", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    dp = []
    i = 0
    while i < n:
        dp.append(1)
        i = i + 1
    best = 1
    i = 1
    while i < n:
        j = 0
        while j < i:
            if a[j] < a[i]:
                if dp[j] + 1 > dp[i]:
                    dp[i] = dp[j] + 1
            j = j + 1
        if dp[i] > best:
            best = dp[i]
        i = i + 1
    return best
""",
  sub40={"nmin": 3, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 400, "amin": 1, "amax": 1000},
  mau=[{"n": 6, "a": [1, 3, 2, 5, 4, 6]}, {"n": 4, "a": [4, 1, 2, 3]}, {"n": 5, "a": [5, 1, 6, 2, 7]}],
  viec="tìm dãy con tăng nghiêm ngặt dài nhất",
  chi="Dãy con không cần đứng liền, nhưng phải giữ đúng thứ tự từ trái sang phải",
  rule="Với mỗi vị trí, tìm cách nối sau một số nhỏ hơn đứng trước sao cho độ dài là lớn nhất, rồi lấy độ dài lớn nhất",
  vidu="dãy 1 3 2 5 4 6 chọn được 1 3 5 6 dài 4 số",
  muc="độ dài dãy con tăng nghiêm ngặt dài nhất",
  yeu="Tìm độ dài lớn nhất của một dãy con tăng nghiêm ngặt, không cần các số đứng liền nhau.",
  y="Quy hoạch mỗi vị trí nối sau một số nhỏ hơn bên trái.")

# --- Xâu ---
b(id="chucuoi", cat="xau", level="de", title="CHỮ CUỐI", tep="CHUCUOI", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    return s[len(s) - 1]
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 100},
  mau=[{"s": "hello"}, {"s": "python"}, {"s": "bang"}],
  ra="In ra đúng một chữ, là chữ cuối của xâu.",
  viec="lấy chữ đứng ở cuối xâu",
  chi="Xâu chỉ gồm chữ thường và có ít nhất hai chữ",
  rule="Đếm số chữ rồi lấy đúng chữ ở vị trí cuối cùng",
  vidu="xâu hello có chữ cuối là o",
  muc="chữ cuối cùng của xâu",
  yeu="In chữ cuối cùng của xâu s.",
  y="Lấy ký tự cuối.")

b(id="demmot", cat="xau", level="de", title="ĐẾM MỘT CHỮ", tep="DEMMOT", io="xauk", tra="so",
  nghia={"s": "xâu chữ thường", "k": "số thứ tự của chữ trong bảng, 0 là a"},
  src="""
def solve(s, k):
    ch = chr(ord("a") + k)
    d = 0
    i = 0
    while i < len(s):
        if s[i] == ch:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 2, "lmax": 20, "kmin": 0, "kmax": 10},
  sub60={"lmin": 2, "lmax": 1000, "kmin": 0, "kmax": 25},
  mau=[{"s": "banana", "k": 1}, {"s": "banana", "k": 13}, {"s": "mamam", "k": 12}],
  viec="đếm một chữ cái được chỉ định",
  chi="Số k cho biết chữ cần đếm, k bằng 0 là chữ a, k bằng 1 là chữ b",
  rule="Đổi k thành đúng một chữ cái rồi đi hết xâu, gặp chữ đó thì đếm thêm một",
  vidu="xâu banana với k bằng 1 thì chữ b xuất hiện 1 lần",
  muc="số lần chữ cái thứ k xuất hiện trong xâu",
  yeu="Đếm số lần chữ cái tương ứng với k xuất hiện trong s. k bằng 0 là a, k bằng 1 là b, cứ thế.",
  y="Đổi k thành chữ rồi đếm.")

b(id="diemchu", cat="xau", level="de", title="ĐIỂM CHỮ", tep="DIEMCHU", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    d = 0
    i = 0
    while i < len(s):
        if s[i] == "b":
            d = d + 1
        if s[i] == "d":
            d = d + 2
        i = i + 1
    return d
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 1000},
  mau=[{"s": "bad"}, {"s": "ddb"}, {"s": "bed"}],
  viec="tính điểm của các chữ b và d",
  chi="Chữ b được 1 điểm, chữ d được 2 điểm, các chữ khác không có điểm",
  rule="Đi hết xâu, gặp b thì cộng 1, gặp d thì cộng 2, các chữ còn lại bỏ qua",
  vidu="xâu bad có b và d nên được 3 điểm",
  muc="tổng điểm của các chữ b và d trong xâu",
  yeu="Tính điểm của xâu, biết chữ b được 1 điểm và chữ d được 2 điểm.",
  y="b cộng 1, d cộng 2.")

b(id="xenhai", cat="xau", level="tb", title="XEN HAI XÂU", tep="XENHAI", io="hai_xau", tra="xau",
  nghia={"s": "xâu thứ nhất", "t": "xâu thứ hai"},
  src="""
def solve(s, t):
    r = ""
    i = 0
    n = len(s)
    m = len(t)
    while i < n or i < m:
        if i < n:
            r = r + s[i]
        if i < m:
            r = r + t[i]
        i = i + 1
    return r
""",
  sub40={"lmin": 2, "lmax": 8, "l2min": 2, "l2max": 8},
  sub60={"lmin": 2, "lmax": 200, "l2min": 2, "l2max": 200},
  mau=[{"s": "abc", "t": "wxyz"}, {"s": "home", "t": "cat"}, {"s": "lan", "t": "pho"}],
  ra="In ra một xâu là kết quả đã ghép xen.",
  viec="ghép xen kẽ chữ của hai xâu",
  chi="Lần lượt lấy một chữ của xâu trước rồi một chữ của xâu sau",
  rule="Ở mỗi vị trí, nếu xâu nào còn chữ thì viết chữ đó, xâu hết trước thì chỉ viết nốt xâu còn lại",
  vidu="ghép abc với wxyz được awbxcyz",
  muc="xâu ghép xen từ hai xâu đã cho",
  yeu="Ghép hai xâu bằng cách lần lượt lấy một chữ mỗi xâu. Xâu nào còn chữ thì viết tiếp.",
  y="Lần lượt lấy ký tự cùng vị trí của hai xâu.")

b(id="doichu", cat="xau", level="tb", title="ĐỔI CHỮ A", tep="DOICHU", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        if s[i] == "a":
            t = t + "b"
        else:
            t = t + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 2000},
  mau=[{"s": "banana"}, {"s": "mama"}, {"s": "abc"}],
  ra="In ra xâu mới sau khi đổi chữ.",
  viec="đổi mọi chữ a thành chữ b",
  chi="Các chữ khác chữ a được giữ nguyên vị trí",
  rule="Đi từ trái sang phải, gặp a thì viết b, gặp chữ khác thì viết lại chính chữ đó",
  vidu="xâu banana sau khi đổi thành bbnbnb",
  muc="xâu mới sau khi mọi chữ a đã thành chữ b",
  yeu="Tạo xâu mới bằng cách đổi mọi chữ a trong s thành chữ b, các chữ khác giữ nguyên.",
  y="Thay a bằng b khi ghép xâu mới.")

b(id="xaukhac", cat="xau", level="tb", title="CHỮ KHÁC NHAU", tep="XAUKHAC", io="xau", tra="yn",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    b = []
    i = 0
    while i < 26:
        b.append(0)
        i = i + 1
    i = 0
    while i < len(s):
        v = ord(s[i]) - ord("a")
        b[v] = b[v] + 1
        if b[v] > 1:
            return False
        i = i + 1
    return True
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 26},
  mau=[{"s": "abc"}, {"s": "abca"}, {"s": "xyz"}],
  viec="xem các chữ trong xâu có khác nhau hết không",
  chi="Mỗi chữ cái chỉ được xuất hiện nhiều nhất một lần",
  rule="Đánh dấu từng chữ đã gặp, nếu một chữ bị gặp lần thứ hai thì in NO, đi hết mà không trùng thì in YES",
  vidu="xâu abc in YES, xâu abca in NO vì chữ a lặp",
  muc="YES nếu mọi chữ khác nhau, NO nếu có chữ lặp",
  yeu="Cho biết trong xâu có hai vị trí cùng một chữ cái hay không. In YES nếu mọi chữ đều khác nhau.",
  y="Mảng 26 ô, gặp lần hai thì NO.")

b(id="stackxoa", cat="xau", level="nc", title="XÓA CẶP GIỐNG", tep="STACKXOA", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        n = len(t)
        if n > 0:
            if t[n - 1] == s[i]:
                t = t[0:n - 1]
            else:
                t = t + s[i]
        else:
            t = t + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 2000},
  mau=[{"s": "abbaca"}, {"s": "aabbc"}, {"s": "abba"}],
  ra="In ra xâu còn lại. Nếu không còn chữ nào thì in một dòng trống.",
  viec="xóa ngay hai chữ giống nhau vừa đứng cạnh",
  chi="Mỗi lần chữ mới giống chữ đang ở cuối thì bỏ cả hai, rồi làm tiếp",
  rule="Đọc từ trái sang phải, nếu chữ mới khác chữ cuối của phần đang giữ thì viết thêm, nếu giống thì bỏ chữ cuối",
  vidu="xâu abbaca lần lượt còn a, ab, a, rỗng, c rồi ca",
  muc="xâu còn lại sau khi xóa hết các cặp giống nhau vừa kề",
  yeu="Đọc xâu từ trái sang phải. Chữ mới trùng chữ cuối của phần đang giữ thì xóa chữ cuối đó, khác thì viết thêm. In phần còn lại.",
  y="Ngăn xếp chữ, trùng đỉnh thì bỏ đỉnh.")

b(id="demmau", cat="xau", level="nc", title="ĐẾM MẪU", tep="DEMMAU", io="hai_xau", tra="so",
  nghia={"s": "xâu lớn", "t": "xâu mẫu cần tìm"},
  src="""
def solve(s, t):
    n = len(s)
    m = len(t)
    d = 0
    i = 0
    while i + m <= n:
        j = 0
        khop = 1
        while j < m:
            if s[i + j] != t[j]:
                khop = 0
            j = j + 1
        if khop == 1:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 2, "lmax": 20, "l2min": 1, "l2max": 4},
  sub60={"lmin": 2, "lmax": 100000, "l2min": 1, "l2max": 15},
  mau=[{"s": "ababab", "t": "aba"}, {"s": "aaaa", "t": "aa"}, {"s": "abcabc", "t": "bc"}],
  viec="đếm số lần xâu mẫu xuất hiện",
  chi="Mẫu có thể chồng lên nhau, mỗi vị trí bắt đầu được xét riêng",
  rule="Với mỗi chỗ bắt đầu còn đủ chỗ cho mẫu, so từng chữ, khớp hết thì đếm thêm một",
  vidu="mẫu aba trong ababab xuất hiện ở hai chỗ bắt đầu",
  muc="số vị trí mà xâu mẫu xuất hiện trong xâu lớn",
  yeu="Đếm số vị trí bắt đầu mà xâu t xuất hiện liền nhau trong xâu s. Hai lần xuất hiện có thể chồng lên nhau.",
  y="So mẫu tại mọi vị trí bắt đầu.")

# --- Đếm ---
b(id="demkhong3", cat="dem", level="de", title="KHÔNG CHIA BA", tep="KHONG3", io="mot", tra="so",
  nghia={"n": "số tự nhiên"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i <= n:
        if i % 3 != 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 4, "nmax": 100},
  sub60={"nmin": 4, "nmax": 1000000},
  mau=[{"n": 10}, {"n": 7}, {"n": 13}],
  viec="đếm các số từ 1 đến n không chia hết cho 3",
  chi="Số 1 cũng được xét, số n cũng được xét",
  rule="Đi từ 1 đến n, số nào không chia hết cho 3 thì đếm thêm một",
  vidu="từ 1 đến 10 có 7 số không chia hết cho 3",
  muc="số lượng số từ 1 đến n không chia hết cho 3",
  yeu="Đếm có bao nhiêu số từ 1 đến n không chia hết cho 3.",
  y="Đếm i từ 1 đến n nếu không chia hết cho 3.")

b(id="tongbp5", cat="dem", level="de", title="BÌNH PHƯƠNG BỎ BỘI", tep="TONGBP5", io="mot", tra="so",
  nghia={"n": "số tự nhiên"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        if i % 5 != 0:
            s = s + i * i
        i = i + 1
    return s
""",
  sub40={"nmin": 4, "nmax": 40},
  sub60={"nmin": 4, "nmax": 100000},
  mau=[{"n": 6}, {"n": 4}, {"n": 8}],
  viec="cộng bình phương các số không chia hết cho 5",
  chi="Những số chia hết cho 5 bị bỏ qua, không cộng bình phương của chúng",
  rule="Đi từ 1 đến n, nếu số không chia hết cho 5 thì cộng bình phương của số đó vào tổng",
  vidu="từ 1 đến 6 bỏ số 5, tổng bình phương còn lại là 66",
  muc="tổng bình phương các số từ 1 đến n không chia hết cho 5",
  yeu="Tính tổng bình phương của các số từ 1 đến n, trừ các số chia hết cho 5.",
  y="Cộng i*i nếu i không chia hết cho 5.")

b(id="capsochan", cat="dem", level="de", title="CẶP SỐ CHẴN", tep="CAPCHAN", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    c = 0
    i = 0
    while i < n:
        if a[i] % 2 == 0:
            c = c + 1
        i = i + 1
    return c * (c - 1) // 2
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 4, "a": [2, 4, 6, 8]}, {"n": 5, "a": [2, 1, 4, 3, 6]}, {"n": 4, "a": [1, 2, 3, 4]}],
  viec="đếm số cách chọn hai số chẵn",
  chi="Hai số được chọn không cần đứng cạnh, chỉ cần cùng là số chẵn",
  rule="Đếm có bao nhiêu số chẵn, rồi tính số cách ghép hai số chẵn khác nhau trong nhóm đó",
  vidu="dãy 2 4 6 8 có 4 số chẵn và ghép được 6 cặp",
  muc="số cặp hai phần tử cùng chẵn, không tính thứ tự",
  yeu="Đếm số cách chọn hai phần tử khác nhau mà cả hai đều là số chẵn.",
  y="Đếm số chẵn rồi lấy tổ hợp chập 2.")

b(id="demcsb", cat="dem", level="tb", title="TỔNG CHỮ CHẴN", tep="DEMCSB", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        x = a[i]
        s = 0
        while x > 0:
            s = s + x % 10
            x = x // 10
        if s % 2 == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 100},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000},
  mau=[{"n": 3, "a": [12, 13, 7]}, {"n": 4, "a": [22, 10, 5, 8]}, {"n": 3, "a": [11, 20, 33]}],
  viec="đếm số có tổng chữ số là số chẵn",
  chi="Với từng số, cộng các chữ số của chính số đó rồi xét tính chẵn lẻ",
  rule="Với mỗi số trong dãy, cộng các chữ số của nó, nếu tổng đó chẵn thì đếm số này",
  vidu="trong 12, 13 và 7 chỉ số 13 có tổng chữ số chẵn",
  muc="số phần tử có tổng các chữ số là số chẵn",
  yeu="Đếm có bao nhiêu số trong dãy mà tổng các chữ số của nó là số chẵn.",
  y="Tổng chữ số chẵn thì đếm phần tử.")

b(id="capuoc", cat="dem", level="tb", title="CẶP CHIA HẾT", tep="CAPUOC", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[i] % a[j] == 0 or a[j] % a[i] == 0:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 400, "amin": 1, "amax": 100},
  mau=[{"n": 3, "a": [2, 4, 8]}, {"n": 4, "a": [2, 3, 6, 5]}, {"n": 4, "a": [3, 5, 7, 9]}],
  viec="đếm cặp số mà số này chia hết cho số kia",
  chi="Mỗi cặp gồm hai vị trí khác nhau, không tính thứ tự cặp",
  rule="Xét mọi cặp hai vị trí, nếu số này chia hết cho số kia hoặc ngược lại thì đếm một cặp",
  vidu="dãy 2 4 8 có ba cặp và cặp nào cũng chia hết cho nhau",
  muc="số cặp hai phần tử mà một số chia hết cho số còn lại",
  yeu="Đếm số cặp hai phần tử khác nhau sao cho một số chia hết cho số kia.",
  y="Mọi cặp, một số chia hết cho số kia.")

b(id="uocchia", cat="dem", level="tb", title="CHIA CHO SỐ ĐẦU", tep="UOCCHIA", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 1
    while i < n:
        if a[i] % a[0] == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 30, "amin": 1, "amax": 40},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 6, "a": [2, 3, 4, 5, 6, 8]}, {"n": 5, "a": [4, 5, 8, 9, 12]}, {"n": 4, "a": [3, 6, 7, 9]}],
  viec="đếm số phía sau chia hết cho số đầu",
  chi="Số đứng đầu là mốc chia, chính nó không được đếm",
  rule="Đi từ phần tử thứ hai đến hết, nếu phần tử chia hết cho phần tử đầu tiên thì đếm thêm một",
  vidu="dãy bắt đầu bằng 2 có ba số phía sau chia hết cho 2 là 4, 6 và 8",
  muc="số phần tử đứng sau chia hết cho phần tử đầu",
  yeu="Đếm có bao nhiêu phần tử từ vị trí thứ hai trở đi chia hết cho phần tử đầu tiên.",
  y="Đếm a[i] chia hết cho a[0].")

b(id="demduoi", cat="dem", level="nc", title="ĐOẠN KHÔNG VƯỢT", tep="DEMDUOI", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "tổng không được vượt", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    d = 0
    i = 0
    while i < n:
        s = 0
        j = i
        while j < n:
            s = s + a[j]
            if s <= k:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 15, "kmin": 2, "kmax": 30, "amin": 1, "amax": 12},
  sub60={"nmin": 2, "nmax": 300, "kmin": 2, "kmax": 1000, "amin": 1, "amax": 20},
  mau=[{"n": 3, "k": 5, "a": [1, 2, 3]}, {"n": 4, "k": 4, "a": [2, 2, 2, 2]}, {"n": 3, "k": 6, "a": [2, 2, 2]}],
  viec="đếm đoạn liên tiếp có tổng không vượt k",
  chi="Đoạn gồm các phần tử đứng liền, tổng của đoạn phải nhỏ hơn hoặc bằng k",
  rule="Với mỗi chỗ bắt đầu, cộng dần sang phải và đếm những đoạn có tổng còn không vượt k",
  vidu="dãy 1 2 3 với k bằng 5 có 5 đoạn đủ điều kiện",
  muc="số đoạn liên tiếp có tổng không vượt quá k",
  yeu="Đếm số đoạn con liên tiếp có tổng nhỏ hơn hoặc bằng k.",
  y="Mọi đoạn con, đếm nếu tổng không vượt k.")

b(id="prefixchan", cat="dem", level="nc", title="TỔNG DỒN CHẴN", tep="PREFIXCH", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    b = []
    i = 0
    while i < n:
        s = s + a[i]
        if s % 2 == 0:
            b.append(s)
        i = i + 1
    return b
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000},
  mau=[{"n": 3, "a": [1, 2, 3]}, {"n": 4, "a": [2, 1, 1, 2]}, {"n": 4, "a": [1, 1, 1, 1]}],
  ra="In ra các tổng dồn chẵn trên một dòng, theo thứ tự từ trái sang phải. Nếu không có tổng nào thì in dòng trống.",
  viec="ghi lại các tổng dồn là số chẵn",
  chi="Tổng dồn tại một vị trí là tổng của mọi số từ đầu dãy đến vị trí đó",
  rule="Đi từ trái sang phải, cộng dồn từng số, mỗi khi tổng dồn là số chẵn thì ghi tổng đó",
  vidu="dãy 1 2 3 có các tổng dồn 1, 3 và 6 nên chỉ ghi 6",
  muc="các tổng dồn chẵn theo thứ tự xuất hiện",
  yeu="Tính tổng dồn từ trái sang phải và in những tổng dồn nào là số chẵn.",
  y="Cộng dồn, gặp tổng chẵn thì ghi lại.")

# --- Mô phỏng ---
b(id="nhaycoc", cat="mophong", level="de", title="NHẢY DÀI DẦN", tep="NHAYCOC", io="mot", tra="nhieu",
  nghia={"n": "độ dài cần vượt, tính bằng mét"},
  src="""
def solve(n):
    v = 0
    buoc = 1
    d = 0
    while v < n:
        v = v + buoc
        buoc = buoc + 1
        d = d + 1
    return d, v
""",
  sub40={"nmin": 2, "nmax": 100},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 6}, {"n": 11}, {"n": 3}],
  ra="In ra hai số trên một dòng: số nhịp đã nhảy và vị trí dừng.",
  viec="nhảy mỗi nhịp dài hơn nhịp trước một mét",
  chi="Nhịp đầu dài 1 mét, nhịp sau dài hơn nhịp liền trước đúng 1 mét",
  rule="Cộng dần độ dài nhịp vào quãng đã nhảy và tăng độ dài nhịp thêm 1, dừng khi đã đạt hoặc vượt n",
  vidu="cần vượt 6 mét thì nhảy 1 rồi 2 rồi 3, hết 3 nhịp và đứng ở mét thứ 6",
  muc="số nhịp và vị trí dừng khi đã đạt hoặc vượt n",
  yeu="Ếch nhảy nhịp đầu 1 mét, mỗi nhịp sau dài hơn 1 mét. In số nhịp và vị trí khi vừa đạt hoặc vượt n.",
  y="Cộng 1, 2, 3, ... đến khi đủ n.")

b(id="uongnuoc", cat="mophong", level="de", title="UỐNG NƯỚC", tep="UONGNUOC", io="mot", tra="nhieu",
  nghia={"n": "số mililít nước trong chai"},
  src="""
def solve(n):
    mot = 1
    d = 0
    while n >= mot:
        n = n - mot
        d = d + 1
        mot = mot + 3
    return d, n
""",
  sub40={"nmin": 3, "nmax": 100},
  sub60={"nmin": 3, "nmax": 1000000},
  mau=[{"n": 10}, {"n": 20}, {"n": 8}],
  ra="In ra hai số trên một dòng: số ngụm đã uống và số mililít còn lại.",
  viec="uống từng ngụm dài hơn ngụm trước",
  chi="Ngụm đầu uống 1 mililít, mỗi ngụm sau uống nhiều hơn ngụm trước 3 mililít",
  rule="Nếu chai còn đủ cho ngụm hiện tại thì uống và tăng ngụm thêm 3, dừng khi không còn đủ một ngụm",
  vidu="chai 10 mililít uống được ngụm 1 và ngụm 4, còn 5",
  muc="số ngụm đã uống và lượng nước còn lại",
  yeu="Ngụm đầu 1 mililít, mỗi ngụm sau nhiều hơn 3. In số ngụm uống được và số mililít còn lại.",
  y="Trừ 1, 4, 7, ... chừng nào còn đủ.")

b(id="robotlui", cat="mophong", level="de", title="ROBOT LÙI", tep="ROBOTLUI", io="day", tra="nhieu",
  nghia={"n": "số lệnh", "a": "lệnh, 1 là tiến và 2 là lùi"},
  src="""
def solve(n, a):
    pos = 0
    lui = 0
    i = 0
    while i < n:
        if a[i] == 1:
            pos = pos + 1
        else:
            lui = lui + 1
            if pos > 0:
                pos = pos - 1
        i = i + 1
    return pos, lui
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 2},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 2},
  mau=[{"n": 4, "a": [1, 1, 2, 1]}, {"n": 4, "a": [1, 2, 2, 1]}, {"n": 5, "a": [1, 1, 1, 2, 2]}],
  ra="In ra hai số trên một dòng: vị trí cuối và số lần bấm lệnh lùi.",
  viec="cho robot tiến hoặc lùi trên một đường",
  chi="Lệnh 1 tiến một ô, lệnh 2 là bấm lùi, nhưng robot không lùi quá ô 0",
  rule="Gặp 1 thì tiến một ô, gặp 2 thì đếm một lần bấm lùi và chỉ lùi một ô nếu đang đứng sau ô 0",
  vidu="các lệnh 1 1 2 1 dừng ở ô 2 và có 1 lần bấm lùi",
  muc="vị trí cuối và số lần bấm lệnh lùi",
  yeu="Robot xuất phát ở ô 0. Lệnh 1 tiến một ô, lệnh 2 bấm lùi và chỉ lùi nếu chưa ở ô 0. In vị trí cuối và số lần bấm lùi.",
  y="Tiến khi gặp 1, đếm mọi lệnh 2 và chỉ lùi nếu còn ở sau 0.")

b(id="vongnguoi", cat="mophong", level="tb", title="VÒNG LOẠI NGƯỜI", tep="VONGNGUOI", io="mot", tra="so",
  nghia={"n": "số người đứng vòng tròn"},
  src="""
def solve(n):
    a = []
    i = 0
    while i < n:
        a.append(i + 1)
        i = i + 1
    i = 0
    while len(a) > 1:
        i = i + 1
        if i == len(a):
            i = 0
        b = []
        j = 0
        while j < len(a):
            if j != i:
                b.append(a[j])
            j = j + 1
        if i == len(a) - 1:
            i = 0
        a = b
    return a[0]
""",
  sub40={"nmin": 4, "nmax": 40},
  sub60={"nmin": 4, "nmax": 1500},
  mau=[{"n": 5}, {"n": 6}, {"n": 10}],
  viec="loại mỗi lượt một người cách một người",
  chi="Người được đánh số từ 1 đến n và đứng thành vòng",
  rule="Bắt đầu trước người số 1, mỗi lượt đếm một người rồi loại người kế tiếp, vòng lại đầu khi hết danh sách, đến khi còn một người",
  vidu="5 người thì người còn lại là người số 3",
  muc="số của người còn lại sau cùng",
  yeu="n người đứng vòng tròn. Lần lượt loại mỗi người thứ hai cho đến khi còn một người. In số của người đó.",
  y="Danh sách vòng, mỗi lượt bỏ người cách một.")

b(id="ocnghi", cat="mophong", level="tb", title="ỐC NGÀY NGHỈ", tep="OCNGHI", io="ba", tra="so",
  nghia={"h": "độ cao miệng giếng", "u": "số mét leo ban ngày", "d": "số mét tuột ban đêm"},
  src="""
def solve(h, u, d):
    cao = 0
    ngay = 0
    while cao < h:
        ngay = ngay + 1
        if ngay % 3 != 0:
            cao = cao + u
        if cao >= h:
            return ngay
        cao = cao - d
        if cao < 0:
            cao = 0
    return ngay
""",
  sub40={"hmin": 6, "hmax": 40, "umin": 3, "umax": 12, "dmin": 0, "dmax": 6},
  sub60={"hmin": 6, "hmax": 500, "umin": 3, "umax": 30, "dmin": 0, "dmax": 15},
  mau=[{"h": 8, "u": 5, "d": 1}, {"h": 15, "u": 5, "d": 2}, {"h": 10, "u": 4, "d": 1}],
  gen_js=GEN_OC, check_js=CHK_OC,
  viec="tính số ngày ốc leo khi có ngày nghỉ",
  chi="Ngày thứ 3, thứ 6, thứ 9 ốc nghỉ và không leo, đêm nào cũng có thể tuột",
  rule="Mỗi ngày tăng số ngày, nếu không phải ngày chia hết cho 3 thì leo u mét, chạm miệng thì dừng, chưa chạm thì tuột d mét nhưng không xuống dưới 0",
  vidu="giếng 8 mét, ngày leo 5 và đêm tuột 1 thì tới miệng trong 2 ngày",
  muc="số ngày ốc chạm miệng giếng",
  yeu="Ốc ngày thường leo u mét, cứ ngày chia hết cho 3 thì nghỉ không leo. Đêm tuột d mét nhưng không âm, và ngày chạm miệng thì không tuột. Tính số ngày.",
  y="Ngày chia hết cho 3 không leo, đêm tuột d, chạm miệng thì dừng.")

b(id="latthe", cat="mophong", level="tb", title="LẬT THẺ", tep="LATTHE", io="day", tra="so",
  nghia={"n": "số thẻ", "a": "mặt thẻ, 1 là ngửa và 0 là úp"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        if a[i] == 1:
            d = d + 1
            j = i
            while j < n:
                if a[j] == 1:
                    a[j] = 0
                else:
                    a[j] = 1
                j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 0, "amax": 1},
  sub60={"nmin": 2, "nmax": 400, "amin": 0, "amax": 1},
  mau=[{"n": 3, "a": [1, 0, 1]}, {"n": 3, "a": [0, 1, 1]}, {"n": 4, "a": [1, 1, 0, 1]}],
  viec="lật các thẻ từ một vị trí đến cuối",
  chi="Khi gặp thẻ đang ngửa thì lật mọi thẻ từ vị trí đó đến cuối hàng",
  rule="Đi từ trái sang phải, gặp thẻ đang ngửa thì đếm một lượt và lật mọi thẻ từ đó đến cuối, úp thành ngửa và ngửa thành úp",
  vidu="hàng 1 0 1 cần đúng 3 lượt lật",
  muc="số lượt lật để xử lý cả hàng",
  yeu="Đi từ trái sang phải. Mỗi lần gặp thẻ ngửa, lật tất cả thẻ từ vị trí đó đến cuối. Đếm số lần lật.",
  y="Gặp 1 thì lật cả đoạn từ đó đến cuối.")

b(id="maychu", cat="mophong", level="nc", title="MÁY CHẠY", tep="MAYCHU", io="dayk", tra="so",
  nghia={"n": "số việc", "k": "sức chứa của một lượt máy", "a": "khối lượng từng việc"},
  src="""
def solve(n, k, a):
    may = 1
    cur = 0
    i = 0
    while i < n:
        if cur + a[i] > k:
            may = may + 1
            cur = a[i]
        else:
            cur = cur + a[i]
        i = i + 1
    return may
""",
  sub40={"nmin": 3, "nmax": 20, "kmin": 8, "kmax": 30, "amin": 1, "amax": 6},
  sub60={"nmin": 3, "nmax": 100000, "kmin": 8, "kmax": 1000, "amin": 1, "amax": 6},
  mau=[{"n": 5, "k": 10, "a": [4, 5, 3, 6, 2]}, {"n": 4, "k": 12, "a": [5, 5, 5, 5]}, {"n": 4, "k": 9, "a": [4, 4, 4, 4]}],
  viec="chia việc vào các lượt máy theo thứ tự",
  chi="Một lượt máy chứa không quá k, việc nào cũng không nặng hơn sức chứa",
  rule="Đi từ trái sang phải, việc nào còn vừa lượt hiện tại thì xếp vào, không vừa thì mở lượt mới và đặt việc đó sang lượt mới",
  vidu="các việc 4 5 3 6 2 với sức chứa 10 cần 3 lượt",
  muc="số lượt máy cần dùng",
  yeu="Xếp các việc theo đúng thứ tự vào các lượt máy sức chứa k. Việc không vừa thì mở lượt mới. Tính số lượt.",
  y="Nhồi theo thứ tự, quá k thì mở lượt mới.")

b(id="domino", cat="mophong", level="nc", title="DOMINO ĐỔ", tep="DOMINO", io="day", tra="so",
  nghia={"n": "số quân", "a": "tầm đổ của từng quân, tính cả chính nó"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        d = d + 1
        buoc = a[i]
        i = i + 1
        while buoc > 1 and i < n:
            buoc = buoc - 1
            if a[i] > buoc:
                buoc = a[i]
            i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 10},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 100},
  mau=[{"n": 4, "a": [2, 1, 3, 1]}, {"n": 4, "a": [1, 1, 1, 1]}, {"n": 5, "a": [3, 1, 1, 1, 1]}],
  viec="đếm số lần phải đẩy domino",
  chi="Quân có tầm x làm đổ chính nó và có thể kéo các quân phía sau trong tầm đó",
  rule="Đẩy quân trái nhất còn đứng, rồi đi tiếp trong tầm đổ, nếu gặp quân vươn xa hơn thì nới tầm, hết tầm thì phải đẩy lần mới",
  vidu="các tầm 2 1 3 1 cần đẩy 2 lần",
  muc="số lần đẩy để mọi quân đều đổ",
  yeu="Các quân domino đứng hàng. Đẩy một quân làm đổ một đoạn theo tầm của nó, và quân trong đoạn có thể kéo tầm đi xa hơn. Tính số lần đẩy ít nhất.",
  y="Tham lam mở tầm đổ về bên phải.")

# --- Tham lam ---
b(id="temso", cat="thamlam", level="de", title="DÁN TEM", tep="TEMSO", io="mot", tra="so",
  nghia={"n": "số điểm cần dán đủ"},
  src="""
def solve(n):
    d = 0
    while n >= 9:
        n = n - 9
        d = d + 1
    while n >= 4:
        n = n - 4
        d = d + 1
    d = d + n
    return d
""",
  sub40={"nmin": 5, "nmax": 80},
  sub60={"nmin": 5, "nmax": 1000000},
  mau=[{"n": 8}, {"n": 15}, {"n": 12}],
  viec="dán đủ điểm bằng tem 9, tem 4 và tem 1",
  chi="Luôn lấy hết tem 9 trước, sau đó mới đến tem 4, cuối cùng dùng tem 1",
  rule="Còn từ 9 trở lên thì dán một tem 9, sau đó còn từ 4 trở lên thì dán tem 4, phần còn lại mỗi điểm một tem 1",
  vidu="8 điểm không đủ tem 9 nên dán hai tem 4",
  muc="số tem đã dán theo đúng thứ tự quy định",
  yeu="Dán đủ n điểm. Hết tem 9 rồi mới đến tem 4, còn lại dùng tem 1. Đếm số tem.",
  y="Trừ 9 trước, rồi trừ 4, phần còn là tem 1.")

b(id="laydong", cat="thamlam", level="de", title="LẤY TỪ ĐỐNG", tep="LAYDONG", io="dayk", tra="so",
  nghia={"n": "số đống", "k": "số lần lấy", "a": "số viên mỗi đống"},
  src="""
def solve(n, k, a):
    s = 0
    t = 0
    while t < k:
        vi = 0
        i = 1
        while i < n:
            if a[i] > a[vi]:
                vi = i
            i = i + 1
        if a[vi] == 0:
            t = k
        else:
            s = s + a[vi]
            a[vi] = a[vi] - 1
            t = t + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 20, "amin": 1, "amax": 15},
  sub60={"nmin": 2, "nmax": 200, "kmin": 2, "kmax": 200, "amin": 1, "amax": 100},
  mau=[{"n": 3, "k": 4, "a": [3, 1, 2]}, {"n": 3, "k": 3, "a": [5, 1, 1]}, {"n": 4, "k": 3, "a": [2, 2, 2, 2]}],
  viec="mỗi lượt lấy một viên từ đống đông nhất",
  chi="Làm đúng k lượt, mỗi lượt chỉ lấy một viên ở một đống đang nhiều viên nhất",
  rule="Mỗi lượt tìm đống nhiều viên nhất, cộng số viên hiện có của đống đó vào kết quả rồi bớt đống đó một viên",
  vidu="ba đống 3 1 2 lấy 4 lượt thì các viên lấy cộng lại là 8",
  muc="tổng các viên ghi nhận trong k lượt lấy",
  yeu="Có n đống viên. Làm k lượt: chọn đống nhiều viên nhất, cộng số viên lúc đó vào kết quả, rồi lấy bớt một viên. In tổng.",
  y="k lần chọn đống max, cộng giá trị rồi giảm 1.")

b(id="doitien", cat="thamlam", level="de", title="TRẢ BẰNG BA LOẠI", tep="DOITIEN", io="mot", tra="so",
  nghia={"n": "số tiền cần trả"},
  src="""
def solve(n):
    d = 0
    while n > 0:
        if n >= 10:
            n = n - 10
        elif n >= 3:
            n = n - 3
        else:
            n = n - 1
        d = d + 1
    return d
""",
  sub40={"nmin": 4, "nmax": 80},
  sub60={"nmin": 4, "nmax": 1000000},
  mau=[{"n": 14}, {"n": 8}, {"n": 11}],
  viec="trả tiền bằng các bước 10, 3 hoặc 1",
  chi="Mỗi bước chỉ trả một khoản, ưu tiên 10 nếu còn đủ, không đủ thì 3, không đủ thì 1",
  rule="Còn tiền thì chọn khoản lớn nhất không vượt số còn lại trong ba khoản 10, 3 và 1, mỗi khoản đếm một bước",
  vidu="14 thì trả 10, rồi 3, rồi 1, hết 3 bước",
  muc="số bước trả cho đến khi hết tiền",
  yeu="Mỗi bước trừ đúng một trong các khoản 10, 3 hoặc 1, luôn chọn khoản lớn nhất còn trừ được. Đếm số bước để trừ hết n.",
  y="Mỗi bước trừ 10 nếu đủ, không thì 3, không thì 1.")

b(id="lichhop", cat="thamlam", level="tb", title="CHỌN BUỔI HỌP", tep="LICHHOP", io="day2", tra="so",
  nghia={"n": "số buổi", "a": "giờ bắt đầu của từng buổi", "b": "giờ kết thúc của từng buổi"},
  src="""
def solve(n, a, b):
    i = 0
    while i < n:
        j = i + 1
        vi = i
        while j < n:
            if b[j] < b[vi]:
                vi = j
            j = j + 1
        tmp = b[i]
        b[i] = b[vi]
        b[vi] = tmp
        tmp = a[i]
        a[i] = a[vi]
        a[vi] = tmp
        i = i + 1
    d = 0
    het = 0
    i = 0
    while i < n:
        if a[i] >= het:
            d = d + 1
            het = b[i]
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 0, "amax": 20, "bmin": 1, "bmax": 30},
  sub60={"nmin": 2, "nmax": 300, "amin": 0, "amax": 40, "bmin": 1, "bmax": 50},
  mau=[{"n": 3, "a": [1, 2, 4], "b": [3, 5, 6]}, {"n": 4, "a": [1, 3, 0, 5], "b": [2, 4, 6, 7]}, {"n": 3, "a": [2, 3, 1], "b": [4, 5, 2]}],
  gen_js=GEN_AB, check_js=CHK_AB,
  viec="chọn nhiều buổi họp không chồng giờ",
  chi="Mỗi buổi có giờ bắt đầu và giờ kết thúc, giờ bắt đầu nhỏ hơn giờ kết thúc",
  rule="Ưu tiên buổi kết thúc sớm hơn, nhận buổi nếu giờ bắt đầu không sớm hơn giờ kết thúc của buổi vừa nhận",
  vidu="ba buổi 1-3, 2-5 và 4-6 nhận được hai buổi",
  muc="số buổi nhiều nhất nhận được mà không chồng giờ",
  yeu="Mỗi buổi có giờ bắt đầu và giờ kết thúc. Chọn nhiều buổi nhất sao cho buổi sau bắt đầu khi buổi trước đã kết thúc.",
  y="Xếp theo giờ kết thúc rồi nhận nếu không chồng.")

b(id="chiakeo", cat="thamlam", level="tb", title="CHIA KẸO", tep="CHIAKEO", io="day", tra="so",
  nghia={"n": "số bạn", "a": "mức của từng bạn"},
  src="""
def solve(n, a):
    c = []
    i = 0
    while i < n:
        c.append(1)
        i = i + 1
    i = 1
    while i < n:
        if a[i] > a[i - 1]:
            if c[i] < c[i - 1] + 1:
                c[i] = c[i - 1] + 1
        i = i + 1
    i = n - 2
    while i >= 0:
        if a[i] > a[i + 1]:
            if c[i] < c[i + 1] + 1:
                c[i] = c[i + 1] + 1
        i = i - 1
    s = 0
    i = 0
    while i < n:
        s = s + c[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [1, 5, 3, 1]}, {"n": 3, "a": [1, 2, 3]}, {"n": 4, "a": [1, 3, 2, 2]}],
  viec="chia kẹo sao cho bạn mức cao hơn được nhiều hơn",
  chi="Mỗi bạn có ít nhất một viên, bạn mức cao hơn bạn đứng cạnh phải được nhiều kẹo hơn",
  rule="Đi từ trái sang phải rồi từ phải sang trái, hễ bạn có mức cao hơn bạn kề thì phải được nhiều hơn bạn đó ít nhất một viên",
  vidu="các mức 1 5 3 1 cần tất cả 7 viên",
  muc="tổng số kẹo ít nhất phải phát",
  yeu="Phát kẹo cho n bạn đứng hàng. Mỗi bạn ít nhất một viên. Bạn có mức cao hơn bạn đứng cạnh phải được nhiều kẹo hơn. Tính tổng ít nhất.",
  y="Hai lượt trái sang phải và phải sang trái.")

b(id="nhayxa", cat="thamlam", level="tb", title="NHẢY ÍT BƯỚC", tep="NHAYXA", io="day", tra="so",
  nghia={"n": "số ô, tính cả ô xuất phát và ô đích", "a": "tầm nhảy tại mỗi ô"},
  src="""
def solve(n, a):
    if n == 1:
        return 0
    buoc = 0
    het = 0
    xa = 0
    i = 0
    while i < n - 1:
        if i + a[i] > xa:
            xa = i + a[i]
        if i == het:
            buoc = buoc + 1
            het = xa
        i = i + 1
    return buoc
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 8},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000},
  mau=[{"n": 5, "a": [2, 3, 1, 1, 4]}, {"n": 4, "a": [1, 1, 1, 1]}, {"n": 5, "a": [1, 2, 1, 1, 1]}],
  viec="nhảy từ ô đầu đến ô cuối với ít bước",
  chi="Đứng ở ô i thì có thể nhảy tới một ô trong tầm a tại ô đó",
  rule="Trong mỗi bước, nhìn tầm xa nhất có thể chạm từ các ô của bước hiện tại, rồi nhảy một bước tới biên đó",
  vidu="các tầm 2 3 1 1 4 cần 2 bước để tới ô cuối",
  muc="số bước nhảy ít nhất từ ô đầu đến ô cuối",
  yeu="Có n ô đánh số từ trái sang phải. Từ ô i nhảy được tối đa a phần tử tại ô đó. Tính số bước ít nhất để từ ô đầu tới ô cuối.",
  y="Tham lam theo tầm xa nhất của từng bước.")

b(id="chatthung", cat="thamlam", level="nc", title="CHẤT THÙNG", tep="CHATTHUNG", io="dayk", tra="so",
  nghia={"n": "số gói", "k": "sức chứa một thùng", "a": "khối lượng từng gói"},
  src="""
def solve(n, k, a):
    hop = []
    i = 0
    while i < n:
        da = 0
        j = 0
        while j < len(hop):
            if da == 0:
                if hop[j] + a[i] <= k:
                    hop[j] = hop[j] + a[i]
                    da = 1
            j = j + 1
        if da == 0:
            hop.append(a[i])
        i = i + 1
    return len(hop)
""",
  sub40={"nmin": 3, "nmax": 12, "kmin": 8, "kmax": 24, "amin": 1, "amax": 6},
  sub60={"nmin": 3, "nmax": 300, "kmin": 8, "kmax": 100, "amin": 1, "amax": 6},
  mau=[{"n": 5, "k": 10, "a": [4, 4, 4, 4, 4]}, {"n": 4, "k": 12, "a": [6, 6, 6, 6]}, {"n": 4, "k": 9, "a": [5, 4, 5, 4]}],
  viec="xếp gói vào thùng có sẵn theo thứ tự",
  chi="Mỗi gói được bỏ vào thùng mở sớm nhất còn đủ chỗ, không đủ thì mở thùng mới",
  rule="Đi lần lượt từng gói, thử các thùng đã mở từ thùng đầu, gặp thùng còn đủ chỗ thì bỏ vào, không thùng nào đủ thì mở thùng mới",
  vidu="năm gói 4 với thùng chứa 10 thì cần 3 thùng",
  muc="số thùng phải mở",
  yeu="Xếp lần lượt các gói vào thùng sức chứa k. Mỗi gói vào thùng đã mở sớm nhất còn đủ chỗ, không đủ thì mở thùng mới. Tính số thùng.",
  y="First-fit: thùng mở sớm nhất còn chỗ.")

b(id="catque", cat="thamlam", level="nc", title="CẮT QUE", tep="CATQUE", io="day", tra="so",
  nghia={"n": "độ dài que", "a": "giá bán của từng độ dài từ 1 đến n"},
  src="""
def solve(n, a):
    dp = []
    i = 0
    while i <= n:
        dp.append(0)
        i = i + 1
    i = 1
    while i <= n:
        j = 1
        while j <= i:
            if dp[i] < dp[i - j] + a[j - 1]:
                dp[i] = dp[i - j] + a[j - 1]
            j = j + 1
        i = i + 1
    return dp[n]
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 200, "amin": 1, "amax": 100},
  mau=[{"n": 4, "a": [1, 5, 8, 9]}, {"n": 3, "a": [2, 5, 7]}, {"n": 4, "a": [3, 5, 8, 9]}],
  viec="cắt que để bán được nhiều tiền nhất",
  chi="Giá một khúc dài j nằm ở vị trí thứ j trong dãy giá",
  rule="Với mỗi độ dài, thử mọi cách cắt một khúc đầu rồi cộng giá tốt nhất của phần còn lại, giữ cách cho nhiều tiền nhất",
  vidu="que dài 4 với giá 1 5 8 9 bán được nhiều nhất là 10",
  muc="số tiền lớn nhất khi cắt que dài n",
  yeu="Que dài n. Giá bán khúc dài 1, 2, ..., n là các số đã cho. Được cắt thành các khúc rồi bán. Tính số tiền lớn nhất.",
  y="Quy hoạch độ dài, thử mọi khúc đầu.")

# --- Lưới ---
b(id="tonggoc", cat="luoi", level="de", title="BỐN GÓC", tep="TONGGOC", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    return g[0][0] + g[0][c - 1] + g[r - 1][0] + g[r - 1][c - 1]
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20},
  sub60={"rmin": 2, "rmax": 30, "cmin": 2, "cmax": 30, "amin": 1, "amax": 100},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[2, 1, 4], [3, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 4, "g": [[1, 2, 3, 4], [5, 6, 7, 8], [9, 1, 2, 3]]}],
  viec="cộng bốn ô ở bốn góc bảng",
  chi="Bảng có ít nhất hai hàng và hai cột nên bốn góc là bốn ô khác nhau",
  rule="Lấy ô góc trên trái, góc trên phải, góc dưới trái và góc dưới phải rồi cộng lại",
  vidu="bảng 1 đến 9 có bốn góc 1, 3, 7 và 9, tổng 20",
  muc="tổng bốn ô ở bốn góc",
  yeu="Tính tổng bốn ô ở bốn góc của bảng.",
  y="Cộng bốn góc.")

b(id="cottrong", cat="luoi", level="de", title="CỘT TRỐNG", tep="COTTRONG", io="luoi", tra="yn",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    j = 0
    while j < c:
        i = 0
        trong = 1
        while i < r:
            if g[i][j] != 0:
                trong = 0
            i = i + 1
        if trong == 1:
            return True
        j = j + 1
    return False
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 5},
  sub60={"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 0, "amax": 20},
  mau=[{"r": 3, "c": 3, "g": [[1, 0, 2], [3, 0, 4], [5, 0, 1]]}, {"r": 3, "c": 3, "g": [[1, 0, 2], [0, 1, 0], [4, 0, 1]]}, {"r": 3, "c": 3, "g": [[0, 1, 0], [0, 2, 0], [0, 3, 0]]}],
  viec="xem có cột nào toàn số 0 không",
  chi="Một cột trống là cột mà mọi ô trên cột đó đều bằng 0",
  rule="Xét từng cột từ trái sang phải, nếu gặp cột toàn số 0 thì in YES, hết cột mà không có thì in NO",
  vidu="bảng có cột giữa toàn số 0 thì in YES",
  muc="YES nếu có một cột toàn số 0, NO nếu không",
  yeu="Cho biết bảng có một cột mà mọi ô đều bằng 0 hay không.",
  y="Quét từng cột, cột toàn 0 thì YES.")

b(id="dinhcot", cat="luoi", level="de", title="TỔNG ĐỈNH CỘT", tep="DINHCOT", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    s = 0
    j = 0
    while j < c:
        m = g[0][j]
        i = 1
        while i < r:
            if g[i][j] > m:
                m = g[i][j]
            i = i + 1
        s = s + m
        j = j + 1
    return s
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15},
  sub60={"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 100},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[2, 1, 4], [3, 8, 2], [6, 1, 7]]}, {"r": 3, "c": 3, "g": [[1, 1, 1], [1, 1, 1], [1, 1, 1]]}],
  viec="cộng số lớn nhất của từng cột",
  chi="Mỗi cột chỉ góp đúng một số lớn nhất",
  rule="Ở mỗi cột tìm số lớn nhất, rồi cộng các số lớn nhất đó lại",
  vidu="ba cột có đỉnh 7, 8 và 9 thì tổng là 24",
  muc="tổng số lớn nhất của các cột",
  yeu="Tìm số lớn nhất của mỗi cột rồi tính tổng các số đó.",
  y="Cộng max của từng cột.")

b(id="cotmin", cat="luoi", level="tb", title="CỘT NHỎ", tep="COTMIN", io="luoi", tra="hang",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    b = []
    j = 0
    while j < c:
        m = g[0][j]
        i = 1
        while i < r:
            if g[i][j] < m:
                m = g[i][j]
            i = i + 1
        b.append(m)
        j = j + 1
    return b
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20},
  sub60={"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000},
  mau=[{"r": 3, "c": 3, "g": [[2, 4, 1], [5, 3, 6], [4, 2, 8]]}, {"r": 3, "c": 3, "g": [[3, 1, 4], [2, 5, 2], [6, 4, 1]]}, {"r": 3, "c": 3, "g": [[8, 7, 6], [5, 4, 3], [2, 1, 9]]}],
  ra="In ra số nhỏ nhất của từng cột trên một dòng, từ trái sang phải.",
  viec="tìm số nhỏ nhất của từng cột",
  chi="Mỗi cột cho ra một số, đúng bằng ô nhỏ nhất trên cột đó",
  rule="Với từng cột, đi từ trên xuống để lấy ô nhỏ nhất, rồi ghi các số đó theo thứ tự cột",
  vidu="ba cột có số nhỏ nhất lần lượt là 2, 2 và 1",
  muc="số nhỏ nhất của mỗi cột từ trái sang phải",
  yeu="Với mỗi cột, tìm ô nhỏ nhất rồi in các số đó trên một dòng.",
  y="Với mỗi cột lấy min rồi ghi ra.")

b(id="haisum", cat="luoi", level="tb", title="HAI HÀNG ĐẦU CUỐI", tep="HAISUM", io="luoi", tra="nhieu",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    a = 0
    b = 0
    j = 0
    while j < c:
        a = a + g[0][j]
        b = b + g[r - 1][j]
        j = j + 1
    return a, b
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15},
  sub60={"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 100},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[2, 1, 4], [3, 5, 2], [6, 1, 8]]}, {"r": 3, "c": 3, "g": [[4, 4, 1], [2, 2, 2], [3, 3, 3]]}],
  ra="In ra hai số trên một dòng: tổng hàng đầu và tổng hàng cuối.",
  viec="tính tổng hàng trên cùng và hàng dưới cùng",
  chi="Hàng ở giữa không được cộng vào hai tổng này",
  rule="Cộng mọi ô của hàng đầu thành số thứ nhất, cộng mọi ô của hàng cuối thành số thứ hai",
  vidu="bảng 1 đến 9 có tổng hàng đầu 6 và tổng hàng cuối 15",
  muc="tổng hàng đầu tiên và tổng hàng cuối cùng",
  yeu="Tính tổng hàng đầu và tổng hàng cuối, in trên một dòng.",
  y="Cộng hàng 0 và hàng cuối.")

b(id="hangdx", cat="luoi", level="tb", title="HÀNG ĐỐI XỨNG", tep="HANGDX", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        ok = 1
        j = 0
        while j < c // 2:
            if g[i][j] != g[i][c - 1 - j]:
                ok = 0
            j = j + 1
        d = d + ok
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 12},
  sub60={"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 50},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 1], [3, 3, 3], [4, 5, 6]]}, {"r": 3, "c": 3, "g": [[1, 2, 1], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[1, 2, 1], [2, 5, 2], [3, 4, 3]]}],
  viec="đếm số hàng đọc xuôi ngược như nhau",
  chi="Một hàng đối xứng khi ô thứ nhất bằng ô cuối, ô thứ hai bằng ô áp cuối",
  rule="Với mỗi hàng, so ô bên trái với ô đối xứng bên phải, hàng nào khớp hết thì đếm",
  vidu="ba hàng 1 2 1, 3 3 3 và 4 5 6 thì có hai hàng đối xứng",
  muc="số hàng đối xứng",
  yeu="Đếm số hàng mà dãy ô trên hàng đó đọc từ trái sang phải giống đọc từ phải sang trái.",
  y="Mỗi hàng so đối xứng rồi đếm.")

b(id="cheophu", cat="luoi", level="nc", title="CHÉO VÀ KỀ", tep="CHEOPHU", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    s = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            if i == j or i == j + 1:
                s = s + g[i][j]
            j = j + 1
        i = i + 1
    return s
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 15},
  sub60={"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 0, "amax": 100},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[2, 1, 4], [0, 3, 1], [5, 1, 2]]}, {"r": 3, "c": 3, "g": [[4, 0, 0], [1, 4, 0], [0, 1, 4]]}],
  viec="cộng đường chéo chính và đường ngay dưới",
  chi="Ô nằm trên đường chéo chính hoặc nằm ngay dưới đường chéo đó một hàng",
  rule="Đi hết các ô, cộng ô có chỉ số hàng bằng chỉ số cột hoặc hàng đúng bằng cột cộng 1",
  vidu="bảng 1 đến 9 cộng các ô 1, 4, 5, 8 và 9 được 27",
  muc="tổng các ô trên đường chéo chính và ngay sát dưới",
  yeu="Cộng các ô có chỉ số hàng bằng chỉ số cột, hoặc hàng đúng bằng cột cộng 1. Hàng và cột đánh từ 0.",
  y="Cộng ô i bằng j hoặc i bằng j+1.")

b(id="khoichan", cat="luoi", level="nc", title="KHỐI CHẴN", tep="KHOICHAN", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i + 1 < r:
        j = 0
        while j + 1 < c:
            s = g[i][j] + g[i][j + 1] + g[i + 1][j] + g[i + 1][j + 1]
            if s % 2 == 0:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 10},
  sub60={"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 30},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[2, 1, 4], [3, 5, 2], [6, 1, 8]]}, {"r": 3, "c": 3, "g": [[1, 1, 1], [1, 1, 1], [1, 1, 1]]}],
  viec="đếm khối hai hàng hai cột có tổng chẵn",
  chi="Mỗi khối là bốn ô tạo bởi hai hàng liền và hai cột liền",
  rule="Với mỗi vị trí góc trên trái của khối, cộng bốn ô, nếu tổng chẵn thì đếm khối đó",
  vidu="bảng 1 đến 9 có cả bốn khối đều có tổng chẵn",
  muc="số khối 2 hàng 2 cột có tổng bốn ô là số chẵn",
  yeu="Đếm số khối gồm 2 hàng liền và 2 cột liền mà tổng bốn ô là số chẵn.",
  y="Mọi khối 2x2, tổng chẵn thì đếm.")

# --- Sắp xếp ---
b(id="demchon", cat="sapxep", level="de", title="ĐẾM LẦN CHỌN", tep="DEMCHON", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        vi = i
        j = i + 1
        while j < n:
            if a[j] < a[vi]:
                vi = j
            j = j + 1
        if vi != i:
            tmp = a[i]
            a[i] = a[vi]
            a[vi] = tmp
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000},
  mau=[{"n": 5, "a": [5, 1, 4, 2, 3]}, {"n": 3, "a": [3, 1, 2]}, {"n": 4, "a": [2, 1, 4, 3]}],
  viec="đếm số lần phải đưa số nhỏ về đúng chỗ",
  chi="Mỗi lượt chọn số nhỏ nhất của phần chưa xếp và đổi với vị trí đang xét nếu nó chưa đứng sẵn",
  rule="Với từng vị trí từ trái sang phải, tìm số nhỏ nhất phía sau kể cả chính nó, nếu số đó chưa ở vị trí này thì đổi và đếm một lần",
  vidu="dãy 5 1 4 2 3 phải đổi 4 lần mới thành dãy tăng",
  muc="số lần đổi chỗ khi chọn số nhỏ nhất từng vị trí",
  yeu="Xếp dãy tăng bằng cách ở mỗi vị trí chọn số nhỏ nhất của phần còn lại. Đếm số lần phải đổi chỗ.",
  y="Selection sort, đếm lần hoán vị thật sự.")

b(id="lechan", cat="sapxep", level="de", title="CHẴN RỒI LẺ", tep="LECHAN", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    i = 0
    while i < n:
        b.append(a[i])
        i = i + 1
    i = 0
    while i < n:
        j = i + 1
        vi = i
        while j < n:
            if b[j] < b[vi]:
                vi = j
            j = j + 1
        tmp = b[i]
        b[i] = b[vi]
        b[vi] = tmp
        i = i + 1
    c = []
    i = 0
    while i < n:
        if b[i] % 2 == 0:
            c.append(b[i])
        i = i + 1
    i = 0
    while i < n:
        if b[i] % 2 == 1:
            c.append(b[i])
        i = i + 1
    return c
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [1, 4, 3, 2]}, {"n": 4, "a": [5, 1, 8, 2]}, {"n": 5, "a": [3, 3, 2, 4, 1]}],
  ra="In ra dãy mới trên một dòng: các số chẵn tăng dần rồi các số lẻ tăng dần.",
  viec="xếp số chẵn lên trước rồi đến số lẻ",
  chi="Trong nhóm chẵn và trong nhóm lẻ, các số được xếp từ nhỏ đến lớn",
  rule="Xếp cả dãy tăng dần, sau đó viết hết số chẵn theo thứ tự đó rồi mới viết các số lẻ",
  vidu="dãy 1 4 3 2 thành 2 4 1 3",
  muc="dãy số chẵn tăng dần rồi số lẻ tăng dần",
  yeu="Xếp các số chẵn tăng dần đứng trước, sau đó đến các số lẻ tăng dần.",
  y="Xếp tăng rồi tách chẵn trước lẻ sau.")

b(id="xept3", cat="sapxep", level="de", title="XẾP THEO DƯ BA", tep="XEPT3", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    c = []
    i = 0
    while i < n:
        b.append(a[i])
        c.append(a[i] % 3)
        i = i + 1
    i = 0
    while i < n:
        j = i + 1
        vi = i
        while j < n:
            if c[j] < c[vi]:
                vi = j
            elif c[j] == c[vi]:
                if b[j] < b[vi]:
                    vi = j
            j = j + 1
        tmp = b[i]
        b[i] = b[vi]
        b[vi] = tmp
        tmp = c[i]
        c[i] = c[vi]
        c[vi] = tmp
        i = i + 1
    return b
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [4, 2, 6, 1]}, {"n": 4, "a": [3, 5, 8, 2]}, {"n": 4, "a": [7, 1, 2, 9]}],
  ra="In ra dãy sau khi xếp trên một dòng.",
  viec="xếp số theo phần dư khi chia 3",
  chi="Số có dư nhỏ hơn đứng trước, hai số cùng dư thì số nhỏ hơn đứng trước",
  rule="Phần dư khi chia 3 là khóa chính, giá trị của số là khóa phụ, rồi viết dãy theo thứ tự đó",
  vidu="dãy 4 2 6 1 có dư 1, 2, 0, 1 nên thành 6 1 4 2",
  muc="dãy xếp theo phần dư cho 3, cùng dư thì số nhỏ đứng trước",
  yeu="Xếp dãy theo phần dư khi chia cho 3, dư nhỏ đứng trước. Hai số cùng dư thì số nhỏ hơn đứng trước.",
  y="Selection sort theo a%3 rồi theo giá trị.")

b(id="timgan", cat="sapxep", level="tb", title="SỐ GẦN NHẤT", tep="TIMGAN", io="dayk", tra="nhieu",
  nghia={"n": "số phần tử", "k": "số mốc", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    i = 0
    while i < n:
        j = i + 1
        vi = i
        while j < n:
            if a[j] < a[vi]:
                vi = j
            j = j + 1
        tmp = a[i]
        a[i] = a[vi]
        a[vi] = tmp
        i = i + 1
    chon = a[0]
    lech = k - a[0]
    if a[0] > k:
        lech = a[0] - k
    i = 1
    while i < n:
        d = k - a[i]
        if a[i] > k:
            d = a[i] - k
        if d < lech:
            lech = d
            chon = a[i]
        i = i + 1
    return chon, lech
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 20, "amin": 1, "amax": 25},
  sub60={"nmin": 2, "nmax": 300, "kmin": 2, "kmax": 100, "amin": 1, "amax": 100},
  mau=[{"n": 3, "k": 6, "a": [4, 1, 9]}, {"n": 4, "k": 7, "a": [8, 2, 5, 1]}, {"n": 3, "k": 5, "a": [2, 9, 3]}],
  ra="In ra hai số trên một dòng: số trong dãy gần mốc nhất và độ lệch.",
  viec="tìm số trong dãy gần mốc k nhất",
  chi="Nếu hai số lệch mốc bằng nhau thì lấy số nhỏ hơn",
  rule="Xếp dãy tăng dần rồi đi một lượt, giữ số có độ lệch với k nhỏ hơn, số đứng trước được ưu tiên khi lệch bằng nhau",
  vidu="các số 4, 1 và 9 với mốc 6 thì số 4 lệch 2",
  muc="số gần k nhất và độ lệch của nó",
  yeu="Tìm số trong dãy gần k nhất. Nếu hai số cùng độ lệch thì lấy số nhỏ hơn. In số đó và độ lệch.",
  y="Xếp tăng rồi chọn độ lệch nhỏ nhất, hòa thì số nhỏ.")

b(id="xepchu", cat="sapxep", level="tb", title="TỔNG CHỮ NHỎ", tep="XEPCHU", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    c = []
    i = 0
    while i < n:
        x = a[i]
        s = 0
        while x > 0:
            s = s + x % 10
            x = x // 10
        b.append(a[i])
        c.append(s)
        i = i + 1
    i = 0
    while i < n:
        j = i + 1
        vi = i
        while j < n:
            if c[j] < c[vi]:
                vi = j
            elif c[j] == c[vi]:
                if b[j] < b[vi]:
                    vi = j
            j = j + 1
        tmp = b[i]
        b[i] = b[vi]
        b[vi] = tmp
        tmp = c[i]
        c[i] = c[vi]
        c[vi] = tmp
        i = i + 1
    return b[0]
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 40},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000},
  mau=[{"n": 3, "a": [19, 28, 10]}, {"n": 3, "a": [23, 14, 5]}, {"n": 4, "a": [9, 18, 27, 8]}],
  viec="chọn số có tổng chữ số nhỏ nhất",
  chi="Tổng chữ số là khóa chính, nếu hòa thì lấy số có giá trị nhỏ hơn",
  rule="Tính tổng chữ số của từng số, xếp theo tổng đó tăng dần và cùng tổng thì số nhỏ đứng trước, rồi lấy số đứng đầu",
  vidu="các số 19, 28 và 10 có tổng chữ số 10, 10 và 1 nên chọn 10",
  muc="số có tổng chữ số nhỏ nhất, hòa thì lấy số nhỏ hơn",
  yeu="Tìm số có tổng các chữ số nhỏ nhất. Nếu nhiều số cùng tổng chữ số thì lấy số nhỏ hơn.",
  y="Xếp theo tổng chữ số rồi theo giá trị, lấy phần tử đầu.")

b(id="haiday", cat="sapxep", level="tb", title="CÙNG MỘT BỘ", tep="HAIDAY", io="day2", tra="yn",
  nghia={"n": "số phần tử mỗi dãy", "a": "dãy thứ nhất", "b": "dãy thứ hai"},
  src="""
def solve(n, a, b):
    i = 0
    while i < n:
        j = i + 1
        vi = i
        while j < n:
            if a[j] < a[vi]:
                vi = j
            j = j + 1
        tmp = a[i]
        a[i] = a[vi]
        a[vi] = tmp
        i = i + 1
    i = 0
    while i < n:
        j = i + 1
        vi = i
        while j < n:
            if b[j] < b[vi]:
                vi = j
            j = j + 1
        tmp = b[i]
        b[i] = b[vi]
        b[vi] = tmp
        i = i + 1
    i = 0
    while i < n:
        if a[i] != b[i]:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 10, "amin": 1, "amax": 15, "bmin": 1, "bmax": 15},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 100, "bmin": 1, "bmax": 100},
  mau=[{"n": 3, "a": [3, 1, 2], "b": [1, 2, 3]}, {"n": 3, "a": [3, 1, 2], "b": [1, 1, 3]}, {"n": 4, "a": [4, 1, 4, 2], "b": [2, 4, 1, 4]}],
  viec="xem hai dãy có cùng các số không",
  chi="Thứ tự khác nhau vẫn được coi là cùng bộ nếu sau khi xếp thì giống hệt",
  rule="Xếp mỗi dãy tăng dần rồi so từng vị trí, lệch một vị trí thì in NO, khớp hết thì in YES",
  vidu="dãy 3 1 2 và dãy 1 2 3 là cùng một bộ nên in YES",
  muc="YES nếu hai dãy có cùng các số, NO nếu không",
  yeu="Cho biết hai dãy có cùng các số hay không, không kể thứ tự.",
  y="Xếp tăng từng dãy rồi so bằng nhau.")

b(id="xepvong", cat="sapxep", level="nc", title="XOAY THÀNH DÃY TĂNG", tep="XEPVONG", io="day", tra="so", cho_am=True,
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    cat = 0
    i = 1
    while i < n:
        if a[i] < a[i - 1]:
            d = d + 1
            cat = i
        i = i + 1
    if d == 0:
        return 0
    if d > 1:
        return -1
    if a[n - 1] <= a[0]:
        return cat
    return -1
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 4, "a": [3, 4, 1, 2]}, {"n": 4, "a": [2, 3, 4, 1]}, {"n": 5, "a": [4, 5, 1, 2, 3]}],
  viec="tìm chỗ xoay để dãy thành tăng dần",
  chi="Chỉ được cắt dãy một lần rồi đưa phần đầu ra sau, nếu không làm được thì kết quả là -1",
  rule="Đếm chỗ số sau nhỏ hơn số trước, không có chỗ nào thì in 0, nhiều hơn một chỗ thì in -1, đúng một chỗ và số cuối không lớn hơn số đầu thì in vị trí chỗ đó",
  vidu="dãy 3 4 1 2 cắt tại vị trí 2, tính từ 0, thì đưa được thành dãy tăng",
  muc="vị trí cắt, hoặc 0 nếu dãy đã tăng, hoặc -1 nếu không xoay được",
  yeu="Tìm vị trí cắt, tính từ 0, để đưa phần từ vị trí đó ra trước thì dãy tăng dần không nghiêm ngặt. Dãy đã tăng thì in 0. Không làm được thì in -1.",
  y="Đúng một chỗ giảm và số cuối không lớn hơn số đầu.")

b(id="demtrai", cat="sapxep", level="nc", title="NHIỀU SỐ LỚN BÊN TRÁI", tep="DEMTRAI", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    best = 0
    i = 0
    while i < n:
        d = 0
        j = 0
        while j < i:
            if a[j] > a[i]:
                d = d + 1
            j = j + 1
        if d > best:
            best = d
        i = i + 1
    return best
""",
  sub40={"nmin": 3, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 400, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [1, 3, 2, 5]}, {"n": 4, "a": [4, 3, 2, 1]}, {"n": 5, "a": [2, 1, 3, 5, 4]}],
  viec="tìm vị trí có nhiều số lớn hơn đứng bên trái nhất",
  chi="Với mỗi vị trí, đếm các số đứng trước mà lớn hơn số tại vị trí đó",
  rule="Với từng vị trí, đếm số phần tử bên trái lớn hơn nó, rồi lấy số đếm lớn nhất trong các vị trí",
  vidu="dãy 4 3 2 1 thì vị trí cuối có 3 số lớn hơn đứng trước",
  muc="số lượng lớn nhất các số bên trái lớn hơn một phần tử",
  yeu="Với mỗi phần tử, đếm số phần tử đứng trước lớn hơn nó. In số đếm lớn nhất.",
  y="Với mỗi i đếm j < i mà a[j] > a[i], lấy max.")

# --- Trò chơi ---
b(id="xuc3", cat="trochoi", level="de", title="BA XÚC XẮC", tep="XUC3", io="mot", tra="so",
  nghia={"s": "tổng ba mặt cần đạt"},
  src="""
def solve(s):
    d = 0
    a = 1
    while a <= 6:
        b = 1
        while b <= 6:
            c = 1
            while c <= 6:
                if a + b + c == s:
                    d = d + 1
                c = c + 1
            b = b + 1
        a = a + 1
    return d
""",
  sub40={"smin": 4, "smax": 14},
  sub60={"smin": 3, "smax": 18},
  mau=[{"s": 9}, {"s": 11}, {"s": 8}],
  viec="đếm số cách ba xúc xắc cộng thành s",
  chi="Mỗi xúc xắc có mặt từ 1 đến 6 và hai cách khác thứ tự được tính là khác nhau",
  rule="Thử mọi mặt của xúc xắc thứ nhất, thứ hai và thứ ba, bộ nào cộng đúng bằng s thì đếm",
  vidu="tổng 9 có 25 cách, tổng 11 có 27 cách",
  muc="số cách để ba xúc xắc có tổng bằng s",
  yeu="Đếm số bộ ba mặt từ 1 đến 6 có tổng bằng s. Hai bộ khác thứ tự là hai cách khác nhau.",
  y="Ba vòng 1 đến 6, đếm khi tổng bằng s.")

b(id="bauvat", cat="trochoi", level="de", title="ĐƯỜNG NHẶT ĐỒ", tep="BAUVAT", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "số đồ ở mỗi ô"},
  src="""
def solve(r, c, g):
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
    dp[0][0] = g[0][0]
    i = 0
    while i < r:
        j = 0
        while j < c:
            if i == 0 and j == 0:
                j = j + 1
                continue
            tot = 0
            co = 0
            if i > 0:
                tot = dp[i - 1][j]
                co = 1
            if j > 0:
                if co == 0 or dp[i][j - 1] > tot:
                    tot = dp[i][j - 1]
            dp[i][j] = tot + g[i][j]
            j = j + 1
        i = i + 1
    return dp[r - 1][c - 1]
""",
  sub40={"rmin": 2, "rmax": 5, "cmin": 2, "cmax": 5, "amin": 1, "amax": 10},
  sub60={"rmin": 2, "rmax": 15, "cmin": 2, "cmax": 15, "amin": 1, "amax": 50},
  mau=[{"r": 3, "c": 3, "g": [[1, 1, 1], [1, 1, 1], [1, 1, 1]]}, {"r": 3, "c": 3, "g": [[1, 1, 1], [1, 1, 1], [1, 1, 8]]}, {"r": 3, "c": 3, "g": [[2, 1, 1], [1, 3, 1], [1, 1, 2]]}],
  viec="nhặt nhiều đồ nhất khi chỉ đi phải hoặc xuống",
  chi="Xuất phát ở ô trên trái và kết thúc ở ô dưới phải, mỗi bước chỉ sang phải hoặc xuống",
  rule="Ô nào cũng nhận số đồ lớn nhất có thể mang tới từ ô trên hoặc ô bên trái, rồi cộng đồ của chính ô đó",
  vidu="bảng toàn số 1 cỡ 3 hàng 3 cột nhặt được 5",
  muc="tổng đồ lớn nhất nhặt được trên một đường đi",
  yeu="Từ ô góc trên trái đi tới ô góc dưới phải, mỗi bước chỉ sang phải hoặc đi xuống. Tính tổng lớn nhất các ô trên đường đi.",
  y="Ô lấy max của ô trên và ô trái rồi cộng ô hiện tại.")

b(id="anluot", cat="trochoi", level="de", title="BẠN ĂN TRƯỚC", tep="ANLUOT", io="mot", tra="so",
  nghia={"n": "số chiếc bánh"},
  src="""
def solve(n):
    em = 0
    luot = 1
    while n > 0:
        if luot % 2 == 1:
            lay = 1
        else:
            lay = 2
        if lay > n:
            lay = n
        if luot % 2 == 1:
            em = em + lay
        n = n - lay
        luot = luot + 1
    return em
""",
  sub40={"nmin": 3, "nmax": 40},
  sub60={"nmin": 3, "nmax": 1000000},
  mau=[{"n": 6}, {"n": 9}, {"n": 11}],
  viec="tính số bánh bạn đi trước đã ăn",
  chi="Bạn đi trước ăn 1 chiếc, bạn đi sau ăn 2 chiếc",
  rule="Xen kẽ, bạn đầu ăn 1 rồi bạn sau ăn 2, nếu không đủ thì ăn hết phần còn",
  vidu="6 chiếc thì bạn đi trước ăn được 2 chiếc",
  muc="số chiếc bánh của bạn đi trước",
  yeu="Hai bạn ăn lần lượt. Bạn thứ nhất ăn trước, mỗi lượt của bạn ấy ăn 1 chiếc. Bạn thứ hai mỗi lượt ăn 2 chiếc. Nếu phần còn lại ít hơn mức của lượt thì ăn hết phần còn. Tính số chiếc bạn thứ nhất đã ăn.",
  y="Xen kẽ trừ 1 và trừ 2, cộng những lần của bạn đi trước.")

b(id="cach3", cat="trochoi", level="tb", title="BƯỚC MỘT HOẶC BA", tep="CACH3", io="mot", tra="so",
  nghia={"n": "số bậc cần leo"},
  src="""
def solve(n):
    dp = []
    i = 0
    while i <= n:
        dp.append(0)
        i = i + 1
    dp[0] = 1
    i = 1
    while i <= n:
        dp[i] = dp[i] + dp[i - 1]
        if i >= 3:
            dp[i] = dp[i] + dp[i - 3]
        i = i + 1
    return dp[n]
""",
  sub40={"nmin": 3, "nmax": 12},
  sub60={"nmin": 3, "nmax": 30},
  mau=[{"n": 4}, {"n": 6}, {"n": 5}],
  viec="đếm số cách leo bậc bằng bước 1 hoặc bước 3",
  chi="Mỗi bước leo đúng 1 bậc hoặc đúng 3 bậc, thứ tự các bước khác nhau là các cách khác nhau",
  rule="Số cách tới một bậc bằng số cách tới bậc ngay dưới cộng với số cách tới bậc thấp hơn 3 nếu bậc đó có thật",
  vidu="leo 4 bậc có 3 cách, leo 6 bậc có 6 cách",
  muc="số cách leo đúng n bậc",
  yeu="Mỗi bước leo 1 bậc hoặc 3 bậc. Đếm số cách leo đúng n bậc.",
  y="dp bậc i bằng dp bậc i-1 cộng dp bậc i-3.")

b(id="dayhang", cat="trochoi", level="tb", title="HÀNG ĐẦY", tep="DAYHANG", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "ô, 1 là đã đánh dấu và 0 là chưa"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        j = 0
        du = 1
        while j < c:
            if g[i][j] != 1:
                du = 0
            j = j + 1
        if du == 1:
            d = d + 1
        i = i + 1
    j = 0
    while j < c:
        i = 0
        du = 1
        while i < r:
            if g[i][j] != 1:
                du = 0
            i = i + 1
        if du == 1:
            d = d + 1
        j = j + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 5, "cmin": 2, "cmax": 5, "amin": 0, "amax": 1},
  sub60={"rmin": 2, "rmax": 15, "cmin": 2, "cmax": 15, "amin": 0, "amax": 1},
  mau=[{"r": 3, "c": 3, "g": [[1, 1, 1], [1, 1, 1], [1, 1, 1]]}, {"r": 3, "c": 3, "g": [[1, 1, 1], [1, 0, 0], [1, 0, 0]]}, {"r": 3, "c": 3, "g": [[1, 0, 1], [1, 0, 1], [1, 0, 1]]}],
  viec="đếm hàng đầy và cột đầy dấu",
  chi="Hàng đầy là hàng toàn ô 1, cột đầy là cột toàn ô 1",
  rule="Đếm các hàng toàn số 1, rồi đếm các cột toàn số 1, cộng hai kết quả",
  vidu="bảng 3 hàng 3 cột toàn số 1 có 6 đường đầy",
  muc="tổng số hàng đầy và số cột đầy",
  yeu="Đếm số hàng có mọi ô bằng 1, cộng với số cột có mọi ô bằng 1.",
  y="Đếm hàng toàn 1 rồi đếm cột toàn 1.")

b(id="ruttang", cat="trochoi", level="tb", title="RÚT TĂNG DẦN", tep="RUTTANG", io="mot", tra="so",
  nghia={"n": "số chiếc kẹo lúc đầu"},
  src="""
def solve(n):
    d = 0
    lay = 1
    while n >= lay:
        n = n - lay
        d = d + 1
        lay = lay + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 100},
  sub60={"nmin": 3, "nmax": 1000000},
  mau=[{"n": 6}, {"n": 12}, {"n": 15}],
  viec="đếm số lượt rút cho đến khi không rút tiếp",
  chi="Lượt đầu rút 1 chiếc, mỗi lượt sau rút nhiều hơn đúng 1",
  rule="Còn đủ thì rút đúng số của lượt đó rồi tăng số rút thêm 1, hết đủ thì dừng",
  vidu="6 chiếc rút 1 rồi 2 rồi 3 là hết sau 3 lượt",
  muc="số lượt rút được",
  yeu="Lượt thứ nhất rút 1 chiếc, mỗi lượt sau rút nhiều hơn lượt trước đúng 1 chiếc. Chỉ rút khi còn đủ số của lượt đó. Đếm số lượt rút được.",
  y="Trừ 1, rồi 2, rồi 3 chừng nào còn đủ.")

b(id="mecung", cat="trochoi", level="nc", title="ĐƯỜNG MÊ", tep="MECUNG", io="luoi", tra="so", cho_am=True,
  nghia={"r": "số hàng", "c": "số cột", "g": "ô, 0 là đi được và 1 là tường"},
  src="""
def solve(r, c, g):
    if g[0][0] == 1 or g[r - 1][c - 1] == 1:
        return -1
    dist = []
    i = 0
    while i < r:
        row = []
        j = 0
        while j < c:
            row.append(-1)
            j = j + 1
        dist.append(row)
        i = i + 1
    qr = []
    qc = []
    qr.append(0)
    qc.append(0)
    dist[0][0] = 0
    dau = 0
    while dau < len(qr):
        x = qr[dau]
        y = qc[dau]
        dau = dau + 1
        if x > 0:
            if g[x - 1][y] == 0:
                if dist[x - 1][y] < 0:
                    dist[x - 1][y] = dist[x][y] + 1
                    qr.append(x - 1)
                    qc.append(y)
        if x + 1 < r:
            if g[x + 1][y] == 0:
                if dist[x + 1][y] < 0:
                    dist[x + 1][y] = dist[x][y] + 1
                    qr.append(x + 1)
                    qc.append(y)
        if y > 0:
            if g[x][y - 1] == 0:
                if dist[x][y - 1] < 0:
                    dist[x][y - 1] = dist[x][y] + 1
                    qr.append(x)
                    qc.append(y - 1)
        if y + 1 < c:
            if g[x][y + 1] == 0:
                if dist[x][y + 1] < 0:
                    dist[x][y + 1] = dist[x][y] + 1
                    qr.append(x)
                    qc.append(y + 1)
    return dist[r - 1][c - 1]
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 1},
  sub60={"rmin": 2, "rmax": 10, "cmin": 2, "cmax": 10, "amin": 0, "amax": 1},
  mau=[{"r": 3, "c": 3, "g": [[0, 0, 0], [0, 0, 0], [0, 0, 0]]}, {"r": 4, "c": 4, "g": [[0, 0, 0, 0], [1, 1, 1, 0], [0, 0, 0, 0], [0, 0, 0, 0]]}, {"r": 3, "c": 3, "g": [[0, 1, 0], [0, 1, 0], [0, 0, 0]]}],
  viec="tìm đường ngắn nhất trong mê cung",
  chi="Ô 0 đi được, ô 1 là tường, mỗi bước sang một ô kề theo bốn hướng",
  rule="Lan từ ô trên trái sang các ô kề chưa tới, ghi số bước, nếu không tới ô dưới phải thì in -1",
  vidu="bảng 3 hàng 3 cột toàn ô trống cần 4 bước",
  muc="số bước ngắn nhất, hoặc -1 nếu không có đường",
  yeu="Từ ô góc trên trái tới ô góc dưới phải, mỗi bước sang ô kề trên, dưới, trái hoặc phải. Ô 1 là tường. In số bước ngắn nhất, không đi được thì in -1.",
  y="Loang bốn hướng, ô tường bỏ qua, không tới thì -1.")

b(id="manh", cat="trochoi", level="nc", title="MÃ ĐI", tep="MANH", io="hai", tra="so",
  nghia={"r": "hàng của quân mã, từ 1 đến 8", "c": "cột của quân mã, từ 1 đến 8"},
  src="""
def solve(r, c):
    d = 0
    if r + 2 <= 8:
        if c + 1 <= 8:
            d = d + 1
        if c - 1 >= 1:
            d = d + 1
    if r - 2 >= 1:
        if c + 1 <= 8:
            d = d + 1
        if c - 1 >= 1:
            d = d + 1
    if r + 1 <= 8:
        if c + 2 <= 8:
            d = d + 1
        if c - 2 >= 1:
            d = d + 1
    if r - 1 >= 1:
        if c + 2 <= 8:
            d = d + 1
        if c - 2 >= 1:
            d = d + 1
    return d
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6},
  sub60={"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8},
  mau=[{"r": 4, "c": 4}, {"r": 2, "c": 4}, {"r": 3, "c": 5}],
  viec="đếm số ô quân mã tấn công được",
  chi="Bàn cờ có 8 hàng và 8 cột, quân mã nhảy hình chữ L",
  rule="Thử tám hướng nhảy lệch 2 và 1, ô nào còn nằm trong bàn thì đếm",
  vidu="mã ở hàng 4 cột 4 tấn công được 8 ô",
  muc="số ô trên bàn 8x8 mà quân mã đi tới trong một nước",
  yeu="Quân mã ở hàng r cột c trên bàn 8 hàng 8 cột. Đếm số ô nó đi tới trong một nước.",
  y="Tám nước hình chữ L, ô trong bàn thì đếm.")
