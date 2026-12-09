"""Đợt 4 — 96 bài gốc, stt 96–191. Mỗi hàm là một thuật toán riêng."""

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
    stt = 96 + len(BAI)
    try:
        sk.cau_chuyen(stt, kw)
    except sk.LoiBai as e:
        raise RuntimeError(kw["id"] + " stt %s: %s" % (stt, e))
    BAI.append(kw)


# --- Số học ---
b(id="tichcs", cat="sohoc", level="de", title="TÍCH CHỮ SỐ", tep="TICHCS", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    t = 1
    while n > 0:
        t = t * (n % 10)
        n = n // 10
    return t
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 25}, {"n": 36}, {"n": 48}],
  viec="tính tích các chữ số của một số",
  chi="Số được viết liền nhau trên phiếu",
  rule="Lần lượt lấy từng chữ số của n rồi nhân chúng với nhau",
  vidu="số 25 thì lấy 2 nhân 5 được 10",
  muc="tích các chữ số của n",
  yeu="Tính tích mọi chữ số của số n.",
  y="Nhân lần lượt từng chữ số.")

b(id="demcs", cat="sohoc", level="de", title="ĐẾM CHỮ SỐ", tep="DEMCS", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần đếm chữ số"},
  src="""
def solve(n):
    d = 0
    while n > 0:
        d = d + 1
        n = n // 10
    return d
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 1000000},
  mau=[{"n": 25}, {"n": 100}, {"n": 2048}],
  viec="đếm xem số n có mấy chữ số",
  chi="Phiếu chỉ ghi một số nguyên dương",
  rule="Cứ bỏ đi chữ số cuối thì đếm thêm một, làm đến khi số về không",
  vidu="số 100 bỏ ba lần thì có 3 chữ số",
  muc="số lượng chữ số của n",
  yeu="Đếm số chữ số của số tự nhiên n.",
  y="Chia nguyên cho 10 và đếm lần chia.")

b(id="csmin", cat="sohoc", level="de", title="CHỮ SỐ NHỎ", tep="CSMIN", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần tìm chữ số nhỏ nhất"},
  src="""
def solve(n):
    m = 9
    while n > 0:
        c = n % 10
        if c < m:
            m = c
        n = n // 10
    return m
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 1000000},
  mau=[{"n": 25}, {"n": 38}, {"n": 74}],
  viec="tìm chữ số nhỏ nhất trong số n",
  chi="Từng chữ số được đọc từ phải sang trái",
  rule="Xét hết các chữ số và giữ lại chữ số nhỏ hơn chữ số đang giữ",
  vidu="số 38 có chữ số 3 và 8 nên chữ số nhỏ là 3",
  muc="chữ số nhỏ nhất của n",
  yeu="Tìm chữ số nhỏ nhất xuất hiện trong n.",
  y="Giữ chữ số nhỏ hơn khi quét.")

b(id="tongcsbp", cat="sohoc", level="tb", title="BÌNH PHƯƠNG CHỮ SỐ", tep="CSBP", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = 0
    while n > 0:
        c = n % 10
        s = s + c * c
        n = n // 10
    return s
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 1000000},
  mau=[{"n": 25}, {"n": 38}, {"n": 47}],
  viec="cộng bình phương từng chữ số của n",
  chi="Mỗi chữ số được nhân với chính nó",
  rule="Lấy từng chữ số, nhân chữ số đó với chính nó rồi cộng vào tổng",
  vidu="số 25 thì 2 nhân 2 cộng 5 nhân 5 được 29",
  muc="tổng bình phương các chữ số",
  yeu="Tính tổng bình phương các chữ số của n.",
  y="Cộng bình phương từng chữ số.")

b(id="tongcsle", cat="sohoc", level="tb", title="CHỮ SỐ LẺ", tep="CSLE", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = 0
    while n > 0:
        c = n % 10
        if c % 2 != 0:
            s = s + c
        n = n // 10
    return s
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 1000000},
  mau=[{"n": 25}, {"n": 38}, {"n": 49}],
  viec="cộng các chữ số lẻ của n",
  chi="Chữ số chẵn được bỏ qua không cộng",
  rule="Chỉ cộng những chữ số không chia hết cho 2, chữ số chẵn bỏ qua",
  vidu="số 25 chỉ lấy chữ số 5 nên tổng là 5",
  muc="tổng các chữ số lẻ",
  yeu="Tính tổng các chữ số lẻ của n.",
  y="Cộng chữ số lẻ khi tách.")

b(id="soixung", cat="sohoc", level="tb", title="SỐ ĐỐI XỨNG", tep="SOIXUNG", io="mot", tra="yn",
  nghia={"n": "số tự nhiên cần kiểm tra"},
  src="""
def solve(n):
    goc = n
    dao = 0
    while n > 0:
        dao = dao * 10 + n % 10
        n = n // 10
    if dao == goc:
        return True
    return False
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 1000000},
  mau=[{"n": 121}, {"n": 123}, {"n": 3443}],
  viec="xem số n đọc xuôi và đọc ngược có giống nhau",
  chi="Số được giữ nguyên để so với bản đảo",
  rule="Dựng số đọc ngược rồi so với số ban đầu, giống nhau thì in YES",
  vidu="số 121 đọc ngược vẫn là 121 nên in YES",
  muc="YES nếu số đối xứng, NO nếu không",
  yeu="In YES nếu n đọc xuôi và đọc ngược giống nhau, in NO nếu khác.",
  y="Dựng số đảo rồi so sánh.")

b(id="digroot", cat="sohoc", level="nc", title="RÚT CHỮ SỐ", tep="RUTCS", io="mot", tra="so",
  nghia={"n": "số tự nhiên ban đầu"},
  src="""
def solve(n):
    while n > 9:
        s = 0
        while n > 0:
            s = s + n % 10
            n = n // 10
        n = s
    return n
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 1000000},
  mau=[{"n": 38}, {"n": 99}, {"n": 199}],
  viec="cộng chữ số lặp lại đến khi còn một chữ số",
  chi="Mỗi lượt thay số bằng tổng chữ số của nó",
  rule="Còn từ hai chữ số trở lên thì thay bằng tổng chữ số và làm lại",
  vidu="số 38 thành 11 rồi thành 2",
  muc="chữ số còn lại sau khi rút",
  yeu="Lặp lại việc cộng chữ số cho đến khi còn đúng một chữ số.",
  y="Lặp tổng chữ số đến khi còn một chữ số.")

b(id="canbp", cat="sohoc", level="nc", title="CĂN NGUYÊN", tep="CANNGUYEN", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần tìm căn"},
  src="""
def solve(n):
    k = 0
    while (k + 1) * (k + 1) <= n:
        k = k + 1
    return k
""",
  sub40={"nmin": 2, "nmax": 5000},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 20}, {"n": 50}, {"n": 80}],
  viec="tìm số nguyên k lớn nhất mà k nhân k không vượt n",
  chi="Thử lần lượt các số nguyên từ nhỏ đến lớn",
  rule="Tăng k thêm một chừng nào k nhân k vẫn không vượt quá n",
  vidu="với 20 thì 4 nhân 4 bằng 16 còn 5 nhân 5 đã vượt",
  muc="số nguyên k lớn nhất thỏa k nhân k không vượt n",
  yeu="Tìm số nguyên k lớn nhất sao cho k nhân k không vượt quá n.",
  y="Tăng k đến khi bình phương vượt n.")

# --- Chia hết ---
b(id="demuocle", cat="chiahet", level="de", title="ƯỚC LẺ", tep="UOCLE", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần đếm ước"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i <= n:
        if n % i == 0:
            if i % 2 != 0:
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 200},
  sub60={"nmin": 2, "nmax": 20000},
  mau=[{"n": 12}, {"n": 18}, {"n": 30}],
  viec="đếm các ước lẻ của n",
  chi="Ước chẵn không được tính vào kết quả",
  rule="Xét mọi số từ 1 đến n, ước nào không chia hết cho 2 thì đếm",
  vidu="số 12 có ước lẻ 1 và 3 nên đếm được 2",
  muc="số lượng ước lẻ của n",
  yeu="Đếm có bao nhiêu ước lẻ của n.",
  y="Đếm ước không chẵn.")

b(id="luythua2", cat="chiahet", level="de", title="LŨY THỪA HAI", tep="LUYTHUA2", io="mot", tra="so",
  nghia={"n": "mốc lớn nhất được phép"},
  src="""
def solve(n):
    p = 1
    while p * 2 <= n:
        p = p * 2
    return p
""",
  sub40={"nmin": 2, "nmax": 200},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 20}, {"n": 50}, {"n": 100}],
  viec="tìm lũy thừa của 2 lớn nhất không vượt quá n",
  chi="Bắt đầu từ 1 rồi gấp đôi nhiều lần",
  rule="Gấp đôi số đang có chừng nào lần gấp đôi tiếp theo vẫn không vượt n",
  vidu="với 20 thì gấp đôi được 16 vì 32 đã vượt",
  muc="lũy thừa của 2 lớn nhất không vượt n",
  yeu="Tìm lũy thừa của 2 lớn nhất mà không vượt quá n.",
  y="Nhân đôi đến sát n.")

b(id="dembit", cat="chiahet", level="de", title="SỐ MỘT NHỊ PHÂN", tep="DEMBIT", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần đổi"},
  src="""
def solve(n):
    d = 0
    while n > 0:
        if n % 2 != 0:
            d = d + 1
        n = n // 2
    return d
""",
  sub40={"nmin": 2, "nmax": 200},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 13}, {"n": 15}, {"n": 10}],
  viec="đếm số chữ số 1 khi viết n theo hệ hai",
  chi="Mỗi lượt xét phần dư khi chia cho 2",
  rule="Chia n cho 2 nhiều lần, mỗi lần dư 1 thì đếm thêm một",
  vidu="số 13 chia lần lượt dư 1, 0, 1, 1 nên có 3 số một",
  muc="số chữ số 1 trong dạng nhị phân",
  yeu="Đếm có bao nhiêu chữ số 1 khi viết n ở hệ cơ số 2.",
  y="Đếm số lần dư 1 khi chia đôi.")

b(id="demchung", cat="chiahet", level="tb", title="ƯỚC CHUNG", tep="DEMCHUNG", io="hai", tra="so",
  nghia={"a": "số thứ nhất", "b": "số thứ hai"},
  src="""
def solve(a, b):
    d = 0
    i = 1
    m = a
    if b < m:
        m = b
    while i <= m:
        if a % i == 0:
            if b % i == 0:
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"amin": 2, "amax": 80, "bmin": 2, "bmax": 80},
  sub60={"amin": 2, "amax": 20000, "bmin": 2, "bmax": 20000},
  mau=[{"a": 12, "b": 18}, {"a": 15, "b": 25}, {"a": 20, "b": 30}],
  viec="đếm số ước chung của hai số",
  chi="Một số phải chia hết cả hai số mới được đếm",
  rule="Lấy số nhỏ hơn làm mốc rồi đếm những số chia hết cả a lẫn b",
  vidu="12 và 18 có ước chung 1, 2, 3 và 6 nên được 4",
  muc="số lượng ước chung của a và b",
  yeu="Đếm có bao nhiêu số là ước của cả a và b.",
  y="Đếm i chia hết cả hai số.")

b(id="hoanthien", cat="chiahet", level="tb", title="SỐ HOÀN THIỆN", tep="HOANTHIEN", io="mot", tra="yn",
  nghia={"n": "số tự nhiên cần kiểm tra"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i < n:
        if n % i == 0:
            s = s + i
        i = i + 1
    if s == n:
        return True
    return False
""",
  sub40={"nmin": 2, "nmax": 200},
  sub60={"nmin": 2, "nmax": 20000},
  mau=[{"n": 6}, {"n": 10}, {"n": 28}],
  viec="xem tổng các ước nhỏ hơn n có bằng chính n",
  chi="Ước bằng n không được cộng vào tổng",
  rule="Cộng mọi ước nhỏ hơn n, tổng bằng n thì in YES còn không thì in NO",
  vidu="số 6 có ước nhỏ hơn là 1, 2 và 3, cộng được 6",
  muc="YES nếu n là số hoàn thiện, NO nếu không",
  yeu="In YES nếu tổng các ước dương nhỏ hơn n bằng đúng n, in NO nếu khác.",
  y="Tổng ước thực sự rồi so với n.")

b(id="uocba", cat="chiahet", level="tb", title="ƯỚC BA SỐ", tep="UOCBA", io="ba", tra="so",
  nghia={"a": "số thứ nhất", "b": "số thứ hai", "c": "số thứ ba"},
  src="""
def solve(a, b, c):
    while b != 0:
        t = a % b
        a = b
        b = t
    while c != 0:
        t = a % c
        a = c
        c = t
    return a
""",
  sub40={"amin": 2, "amax": 80, "bmin": 2, "bmax": 80, "cmin": 2, "cmax": 80},
  sub60={"amin": 2, "amax": 1000000, "bmin": 2, "bmax": 1000000, "cmin": 2, "cmax": 1000000},
  mau=[{"a": 12, "b": 18, "c": 30}, {"a": 15, "b": 25, "c": 40}, {"a": 8, "b": 12, "c": 20}],
  viec="tìm ước chung lớn nhất của ba số",
  chi="Làm hai lượt, mỗi lượt giữ phần dư",
  rule="Tìm ước chung của hai số đầu, rồi tìm ước chung của kết quả đó với số thứ ba",
  vidu="12 với 18 được 6, 6 với 30 vẫn là 6",
  muc="ước chung lớn nhất của ba số",
  yeu="Tìm ước chung lớn nhất của ba số a, b và c.",
  y="Hai lượt Euclid.")

b(id="tonguocle", cat="chiahet", level="nc", title="TỔNG ƯỚC LẺ", tep="TONGUOCLE", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        if n % i == 0:
            if i % 2 != 0:
                s = s + i
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 200},
  sub60={"nmin": 2, "nmax": 20000},
  mau=[{"n": 12}, {"n": 18}, {"n": 36}],
  viec="cộng các ước lẻ của n",
  chi="Ước chẵn bị bỏ ra ngoài phép cộng",
  rule="Cộng những ước không chia hết cho 2, ước chẵn không đưa vào tổng",
  vidu="số 12 có ước lẻ 1 và 3 nên tổng là 4",
  muc="tổng các ước lẻ của n",
  yeu="Tính tổng mọi ước lẻ của n.",
  y="Cộng ước lẻ.")

b(id="demcp", cat="chiahet", level="nc", title="ƯỚC CHÍNH PHƯƠNG", tep="UOCCP", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i * i <= n:
        if n % (i * i) == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 500},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 36}, {"n": 12}, {"n": 48}],
  viec="đếm các ước là số chính phương của n",
  chi="Chỉ xét những số bằng một số nhân với chính nó",
  rule="Với mỗi i mà i nhân i không vượt n, nếu i nhân i là ước của n thì đếm",
  vidu="số 36 nhận các ước chính phương 1, 4, 9 và 36 nên được 4",
  muc="số lượng ước chính phương",
  yeu="Đếm có bao nhiêu ước của n là số chính phương.",
  y="Đếm i*i chia hết n.")

# --- Đời sống ---
b(id="tienmua", cat="doisong", level="de", title="TIỀN MUA", tep="TIENMUA", io="ba", tra="so",
  nghia={"a": "số quyển vở", "b": "giá một quyển", "c": "tiền bọc vở"},
  src="""
def solve(a, b, c):
    return a * b + c
""",
  sub40={"amin": 2, "amax": 20, "bmin": 2, "bmax": 20, "cmin": 2, "cmax": 20},
  sub60={"amin": 2, "amax": 10000, "bmin": 2, "bmax": 10000, "cmin": 2, "cmax": 1000000},
  mau=[{"a": 4, "b": 5, "c": 3}, {"a": 6, "b": 3, "c": 2}, {"a": 8, "b": 4, "c": 5}],
  viec="tính tiền vở cộng thêm tiền bọc",
  chi="Mỗi quyển cùng một giá và bọc tính riêng",
  rule="Tiền vở là số quyển nhân giá một quyển, sau đó cộng thêm tiền bọc",
  vidu="4 quyển giá 5 và bọc 3 thì được 23",
  muc="tổng số tiền phải trả",
  yeu="Tính số tiền mua a quyển, mỗi quyển giá b, rồi cộng thêm c tiền bọc.",
  y="a nhân b rồi cộng c.")

b(id="chianhom", cat="doisong", level="de", title="CHIA NHÓM", tep="CHIANHOM", io="hai", tra="nhieu",
  nghia={"n": "số kẹo", "k": "số kẹo trong một phần đều"},
  src="""
def solve(n, k):
    q = n // k
    return q * k, n % k
""",
  sub40={"nmin": 5, "nmax": 80, "kmin": 2, "kmax": 15},
  sub60={"nmin": 5, "nmax": 1000000, "kmin": 2, "kmax": 1000000},
  mau=[{"n": 20, "k": 6}, {"n": 23, "k": 5}, {"n": 17, "k": 4}],
  viec="tách kẹo thành các phần bằng nhau và phần dư",
  chi="Chỉ ghép những phần đúng k chiếc, phần lẻ để riêng",
  rule="Số kẹo đã chia đều là bội của k sát n nhất, số còn lại là phần dư",
  vidu="20 kẹo mỗi phần 6 thì chia đều 18 và còn dư 2",
  muc="số kẹo đã chia đều và số kẹo còn dư",
  yeu="In hai số: số kẹo nằm trong các phần đủ k chiếc, và số kẹo còn dư.",
  ra="In ra hai số trên một dòng, cách nhau bởi một dấu cách.",
  y="Lấy bội của k không vượt n và phần dư.")

b(id="tocdo", cat="doisong", level="de", title="SỐ GIỜ ĐI", tep="SOGIODI", io="hai", tra="so",
  nghia={"s": "quãng đường cần đi, tính bằng ki-lô-mét", "v": "số ki-lô-mét đi được mỗi giờ"},
  src="""
def solve(s, v):
    return (s + v - 1) // v
""",
  sub40={"smin": 2, "smax": 100, "vmin": 2, "vmax": 20},
  sub60={"smin": 2, "smax": 1000000, "vmin": 2, "vmax": 1000000},
  mau=[{"s": 20, "v": 6}, {"s": 23, "v": 5}, {"s": 15, "v": 4}],
  viec="tính số giờ ít nhất để đi hết quãng đường",
  chi="Một giờ chưa đủ một quãng vẫn tính tròn một giờ",
  rule="Nếu còn dư đường thì phải tính thêm một giờ cho phần dư đó",
  vidu="đi 20 cây số, mỗi giờ 6 cây số thì cần 4 giờ",
  muc="số giờ ít nhất cần đi",
  yeu="Tính số giờ ít nhất để đi hết s ki-lô-mét khi mỗi giờ đi được v ki-lô-mét.",
  y="Làm tròn lên phép chia s cho v.")

b(id="tiennuoc", cat="doisong", level="tb", title="TIỀN NƯỚC", tep="TIENNUOC", io="mot", tra="so",
  nghia={"n": "số khối nước đã dùng"},
  src="""
def solve(n):
    if n <= 10:
        return n * 3
    return 30 + (n - 10) * 5
""",
  sub40={"nmin": 2, "nmax": 40},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 8}, {"n": 12}, {"n": 15}],
  viec="tính tiền nước theo hai mức giá",
  chi="Mười khối đầu một giá, phần vượt một giá khác",
  rule="Từ 10 khối trở xuống mỗi khối 3 nghìn, phần vượt mỗi khối 5 nghìn",
  vidu="dùng 8 khối thì trả 8 nhân 3 bằng 24 nghìn",
  muc="số tiền nước phải trả",
  yeu="Tính tiền nước khi 10 khối đầu giá 3 nghìn một khối và mỗi khối vượt giá 5 nghìn.",
  y="Hai mức 3 và 5.")

b(id="rehon", cat="doisong", level="tb", title="MUA RẺ HƠN", tep="REHON", io="bon", tra="yn",
  nghia={"a": "số gói ở quầy một", "x": "giá một gói ở quầy một", "b": "số gói ở quầy hai", "y": "giá một gói ở quầy hai"},
  src="""
def solve(a, x, b, y):
    if a * x < b * y:
        return True
    return False
""",
  sub40={"amin": 2, "amax": 20, "xmin": 2, "xmax": 20, "bmin": 2, "bmax": 20, "ymin": 2, "ymax": 20},
  sub60={"amin": 2, "amax": 10000, "xmin": 2, "xmax": 10000, "bmin": 2, "bmax": 10000, "ymin": 2, "ymax": 10000},
  mau=[{"a": 4, "x": 5, "b": 3, "y": 8}, {"a": 6, "x": 5, "b": 4, "y": 6}, {"a": 3, "x": 3, "b": 2, "y": 9}],
  viec="xem quầy thứ nhất có rẻ hơn quầy thứ hai",
  chi="Mỗi quầy bán một số gói với một giá",
  rule="Tính tiền từng quầy bằng số gói nhân giá, quầy một nhỏ hơn thì in YES",
  vidu="4 gói giá 5 là 20, 3 gói giá 8 là 24, 20 nhỏ hơn nên YES",
  muc="YES nếu quầy một rẻ hơn, NO nếu không rẻ hơn",
  yeu="In YES nếu tiền quầy một nhỏ hơn tiền quầy hai, in NO trong các trường hợp còn lại.",
  y="So sánh a*x với b*y.")

b(id="conlai", cat="doisong", level="tb", title="ĐỦ TIỀN", tep="DUTIEN", io="ba", tra="yn",
  nghia={"n": "số tiền đang có", "a": "giá một món", "k": "số món muốn mua"},
  src="""
def solve(n, a, k):
    if a * k <= n:
        return True
    return False
""",
  sub40={"nmin": 5, "nmax": 100, "amin": 2, "amax": 20, "kmin": 2, "kmax": 10},
  sub60={"nmin": 5, "nmax": 1000000, "amin": 2, "amax": 10000, "kmin": 2, "kmax": 10000},
  mau=[{"n": 20, "a": 3, "k": 4}, {"n": 15, "a": 4, "k": 5}, {"n": 30, "a": 6, "k": 4}],
  viec="xem số tiền đang có có mua đủ số món",
  chi="Mỗi món cùng một giá và phải mua đủ số lượng",
  rule="Nhân giá một món với số món, tiền đó không vượt số tiền đang có thì in YES",
  vidu="có 20 đồng, món giá 3, mua 4 món hết 12 nên YES",
  muc="YES nếu đủ tiền mua, NO nếu không đủ",
  yeu="In YES nếu mua được đúng k món giá a bằng số tiền n, in NO nếu thiếu.",
  y="So sánh a*k với n.")

b(id="taxin", cat="doisong", level="nc", title="CƯỚC TAXI", tep="CUOCTAXI", io="mot", tra="so",
  nghia={"km": "số ki-lô-mét đã đi"},
  src="""
def solve(km):
    tien = 0
    i = 1
    while i <= km:
        if i <= 2:
            tien = tien + 10
        else:
            tien = tien + 8
        i = i + 1
    return tien
""",
  sub40={"kmmin": 2, "kmmax": 30},
  sub60={"kmmin": 2, "kmmax": 1000000},
  mau=[{"km": 5}, {"km": 8}, {"km": 4}],
  viec="tính cước taxi theo từng cây số",
  chi="Hai cây số đầu một giá, các cây số sau một giá khác",
  rule="Cây số thứ nhất và thứ hai mỗi cây 10 nghìn, từ cây số thứ ba mỗi cây 8 nghìn",
  vidu="đi 5 cây số thì 10 cộng 10 cộng 8 cộng 8 cộng 8 được 44",
  muc="tổng số tiền cước",
  yeu="Tính cước khi hai ki-lô-mét đầu giá 10 nghìn và mỗi ki-lô-mét sau giá 8 nghìn.",
  y="Cộng từng cây số theo mức.")

b(id="buoiban", cat="doisong", level="nc", title="HAI BUỔI BÁN", tep="HAIBUOI", io="ba", tra="so",
  nghia={"a": "số phần bán mỗi buổi", "b": "giá buổi sáng", "c": "giá buổi chiều"},
  src="""
def solve(a, b, c):
    return a * b + a * c
""",
  sub40={"amin": 2, "amax": 20, "bmin": 2, "bmax": 20, "cmin": 2, "cmax": 20},
  sub60={"amin": 2, "amax": 10000, "bmin": 2, "bmax": 10000, "cmin": 2, "cmax": 10000},
  mau=[{"a": 4, "b": 5, "c": 3}, {"a": 3, "b": 6, "c": 4}, {"a": 6, "b": 4, "c": 5}],
  viec="tính tiền bán cùng một số phần trong hai buổi",
  chi="Buổi sáng và buổi chiều khác giá nhưng cùng số phần",
  rule="Tiền mỗi buổi là số phần nhân giá buổi đó, rồi cộng tiền hai buổi",
  vidu="4 phần, sáng giá 5 và chiều giá 2 thì được 28",
  muc="tổng tiền hai buổi",
  yeu="Tính tổng tiền khi bán a phần buổi sáng giá b và a phần buổi chiều giá c.",
  y="a*b cộng a*c.")

# --- Ngày giờ ---
b(id="themgio", cat="ngaygio", level="de", title="THÊM GIỜ", tep="THEMGIO", io="ba", tra="nhieu",
  nghia={"h": "giờ lúc đầu", "m": "phút lúc đầu", "k": "số phút cần cộng thêm"},
  src="""
def solve(h, m, k):
    tong = h * 60 + m + k
    phut = tong % 60
    gio = (tong // 60) % 24
    return gio, phut
""",
  sub40={"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59, "kmin": 1, "kmax": 180},
  sub60={"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59, "kmin": 1, "kmax": 1000000},
  mau=[{"h": 10, "m": 20, "k": 50}, {"h": 8, "m": 15, "k": 100}, {"h": 22, "m": 40, "k": 30}],
  viec="cộng thêm một số phút rồi đọc giờ trong ngày",
  chi="Đồng hồ chỉ còn trong một ngày 24 giờ",
  rule="Đổi ra tổng số phút, tách giờ và phút, giờ thì lấy phần dư khi chia cho 24",
  vidu="10 giờ 20 phút cộng 50 phút thành 11 giờ 10 phút",
  muc="giờ và phút sau khi cộng",
  yeu="Cộng k phút vào mốc h giờ m phút và in giờ, phút trong một ngày.",
  ra="In ra hai số trên một dòng: giờ rồi đến phút.",
  y="Tổng phút rồi chia 24 và 60.")

b(id="hopgio", cat="ngaygio", level="de", title="GIỜ HỢP LỆ", tep="HOPGIO", io="hai", tra="yn",
  nghia={"h": "số giờ trên phiếu", "m": "số phút trên phiếu"},
  src="""
def solve(h, m):
    if h <= 23:
        if m <= 59:
            return True
    return False
""",
  sub40={"hmin": 0, "hmax": 30, "mmin": 0, "mmax": 70},
  sub60={"hmin": 0, "hmax": 40, "mmin": 0, "mmax": 80},
  mau=[{"h": 10, "m": 20}, {"h": 25, "m": 10}, {"h": 3, "m": 70}],
  viec="xem cặp giờ và phút có đúng một mốc trong ngày",
  chi="Giờ chỉ được từ 0 đến 23 và phút từ 0 đến 59",
  rule="Cả giờ không quá 23 và phút không quá 59 thì in YES, thiếu một ý thì in NO",
  vidu="10 giờ 20 phút nằm trong ngày nên in YES",
  muc="YES nếu là giờ hợp lệ, NO nếu không hợp lệ",
  yeu="In YES nếu h từ 0 đến 23 và m từ 0 đến 59, in NO nếu ngoài khoảng đó.",
  y="Kiểm tra hai cận giờ và phút.")

b(id="giaytong", cat="ngaygio", level="de", title="ĐỔI RA GIÂY", tep="DOIRAGIAY", io="ba", tra="so",
  nghia={"h": "số giờ", "m": "số phút", "s": "số giây"},
  src="""
def solve(h, m, s):
    return h * 3600 + m * 60 + s
""",
  sub40={"hmin": 0, "hmax": 5, "mmin": 0, "mmax": 59, "smin": 0, "smax": 59},
  sub60={"hmin": 0, "hmax": 200, "mmin": 0, "mmax": 59, "smin": 0, "smax": 59},
  mau=[{"h": 1, "m": 2, "s": 3}, {"h": 2, "m": 1, "s": 4}, {"h": 1, "m": 1, "s": 1}],
  viec="đổi một khoảng giờ phút giây ra tổng số giây",
  chi="Mỗi giờ có 3600 giây và mỗi phút có 60 giây",
  rule="Nhân số giờ với 3600, nhân số phút với 60, rồi cộng thêm số giây",
  vidu="1 giờ 2 phút 3 giây đổi được 3723 giây",
  muc="tổng số giây",
  yeu="Đổi h giờ m phút s giây ra tổng số giây.",
  y="3600*h + 60*m + s.")

b(id="lechgio", cat="ngaygio", level="tb", title="LỆCH GIỜ", tep="LECHGIO", io="bon", tra="nhieu",
  nghia={"h1": "giờ mốc thứ nhất", "m1": "phút mốc thứ nhất", "h2": "giờ mốc thứ hai", "m2": "phút mốc thứ hai"},
  src="""
def solve(h1, m1, h2, m2):
    a = h1 * 60 + m1
    b = h2 * 60 + m2
    if b < a:
        t = a
        a = b
        b = t
    d = b - a
    return d // 60, d % 60
""",
  sub40={"h1min": 0, "h1max": 12, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 12, "m2min": 0, "m2max": 59},
  sub60={"h1min": 0, "h1max": 23, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59},
  mau=[{"h1": 8, "m1": 15, "h2": 10, "m2": 5}, {"h1": 2, "m1": 40, "h2": 1, "m2": 10}, {"h1": 3, "m1": 20, "h2": 5, "m2": 5}],
  viec="tính độ lệch giữa hai mốc giờ trong cùng một ngày",
  chi="Không biết mốc nào đến trước nên lấy mốc muộn trừ mốc sớm",
  rule="Đổi mỗi mốc ra phút, lấy hiệu không âm rồi tách thành giờ và phút",
  vidu="từ 8 giờ 15 đến 10 giờ 5 lệch 1 giờ 50 phút",
  muc="số giờ và số phút lệch nhau",
  yeu="In độ lệch giữa hai mốc giờ dưới dạng số giờ và số phút.",
  ra="In ra hai số trên một dòng: số giờ lệch rồi đến số phút lệch.",
  y="Hiệu phút rồi tách giờ.")

b(id="demnhuan", cat="ngaygio", level="tb", title="NĂM NHUẬN", tep="NAMNHUAN", io="hai", tra="so",
  nghia={"y1": "năm đầu", "y2": "năm cuối"},
  src="""
def solve(y1, y2):
    if y2 < y1:
        t = y1
        y1 = y2
        y2 = t
    d = 0
    y = y1
    while y <= y2:
        if y % 400 == 0:
            d = d + 1
        else:
            if y % 4 == 0:
                if y % 100 != 0:
                    d = d + 1
        y = y + 1
    return d
""",
  sub40={"y1min": 2010, "y1max": 2030, "y2min": 2010, "y2max": 2035},
  sub60={"y1min": 1900, "y1max": 2090, "y2min": 1900, "y2max": 2100},
  mau=[{"y1": 2020, "y2": 2024}, {"y1": 2018, "y2": 2021}, {"y1": 2016, "y2": 2020}],
  viec="đếm số năm nhuận trong một đoạn năm",
  chi="Hai đầu đoạn đều được tính nếu năm đó nhuận",
  rule="Năm chia hết cho 400 thì nhuận, năm chia hết cho 4 nhưng không chia hết cho 100 cũng nhuận",
  vidu="từ 2020 đến 2024 có hai năm nhuận là 2020 và 2024",
  muc="số năm nhuận trong đoạn",
  yeu="Đếm số năm nhuận từ năm y1 đến năm y2, tính cả hai đầu.",
  y="Đếm năm theo quy tắc 400, 100 và 4.")

b(id="buadem", cat="ngaygio", level="tb", title="QUA NỬA ĐÊM", tep="QUANUADEM", io="hai", tra="so",
  nghia={"h": "giờ lúc bắt đầu", "k": "số giờ trôi qua"},
  src="""
def solve(h, k):
    d = 0
    i = 0
    while i < k:
        h = h + 1
        if h == 24:
            h = 0
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"hmin": 0, "hmax": 23, "kmin": 1, "kmax": 80},
  sub60={"hmin": 0, "hmax": 23, "kmin": 1, "kmax": 1000000},
  mau=[{"h": 10, "k": 20}, {"h": 20, "k": 30}, {"h": 22, "k": 5}],
  viec="đếm số lần đồng hồ đi qua nửa đêm",
  chi="Mỗi lần đủ 24 giờ thì tính là một lần sang ngày",
  rule="Cộng từng giờ một, mỗi lần kim giờ chạm 24 thì đếm một và đưa giờ về 0",
  vidu="từ 10 giờ cộng 20 giờ thì chỉ qua nửa đêm một lần",
  muc="số lần qua nửa đêm",
  yeu="Đếm xem sau k giờ nữa thì đã đi qua nửa đêm bao nhiêu lần.",
  y="Tăng giờ và đếm lần chạm 24.")

b(id="dennua", cat="ngaygio", level="nc", title="ĐẾN NỬA ĐÊM", tep="DENNUADEM", io="ba", tra="so",
  nghia={"h": "giờ hiện tại", "m": "phút hiện tại", "s": "giây hiện tại"},
  src="""
def solve(h, m, s):
    return 86400 - (h * 3600 + m * 60 + s)
""",
  sub40={"hmin": 0, "hmax": 12, "mmin": 0, "mmax": 59, "smin": 0, "smax": 59},
  sub60={"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59, "smin": 0, "smax": 59},
  mau=[{"h": 10, "m": 20, "s": 30}, {"h": 8, "m": 15, "s": 5}, {"h": 1, "m": 2, "s": 3}],
  viec="tính số giây còn lại cho đến nửa đêm",
  chi="Một ngày có 86400 giây tính từ 0 giờ",
  rule="Đổi mốc hiện tại ra giây rồi lấy 86400 trừ đi số giây đó",
  vidu="10 giờ 20 phút 30 giây còn lại 49170 giây",
  muc="số giây còn lại đến nửa đêm",
  yeu="Tính số giây từ mốc h giờ m phút s giây cho đến 24 giờ cùng ngày.",
  y="86400 trừ số giây đã qua.")

b(id="giohoc", cat="ngaygio", level="nc", title="GIỜ HỌC", tep="GIOHOC", io="hai", tra="so",
  nghia={"n": "số tiết học", "d": "số phút của một tiết"},
  src="""
def solve(n, d):
    return n * d + (n - 1) * 10
""",
  sub40={"nmin": 2, "nmax": 8, "dmin": 20, "dmax": 50},
  sub60={"nmin": 2, "nmax": 1000000, "dmin": 1, "dmax": 1000},
  mau=[{"n": 4, "d": 35}, {"n": 5, "d": 40}, {"n": 3, "d": 45}],
  viec="tính tổng phút của các tiết và các giờ ra chơi xen giữa",
  chi="Giữa hai tiết liên tiếp có đúng 10 phút ra chơi",
  rule="Mỗi tiết dài d phút, số lần ra chơi là số tiết bớt một và mỗi lần 10 phút",
  vidu="4 tiết mỗi tiết 35 phút thì học 140 phút và ra chơi 30 phút",
  muc="tổng số phút từ tiết đầu đến hết tiết cuối",
  yeu="Tính tổng phút của n tiết, mỗi tiết d phút, và 10 phút ra chơi giữa hai tiết kề nhau.",
  y="n*d cộng (n-1)*10.")

# --- Dãy số ---
b(id="tongchanvi", cat="dayso", level="de", title="TỔNG SỐ CHẴN", tep="TONGCHANVI", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        if a[i] % 2 == 0:
            s = s + a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 4, 6, 3]}, {"n": 4, "a": [2, 9, 2, 9]}, {"n": 5, "a": [1, 2, 3, 4, 5]}],
  viec="cộng những số chẵn trong dãy",
  chi="Số lẻ đứng xen nhưng không được cộng",
  rule="Đi từ đầu dãy đến cuối, gặp số chẵn thì cộng số đó vào tổng",
  vidu="dãy 1 4 6 3 thì cộng 4 với 6 được 10",
  muc="tổng các số chẵn trong dãy",
  yeu="Tính tổng mọi số chẵn trong dãy a.",
  y="Cộng phần tử chẵn.")

b(id="demgiam", cat="dayso", level="de", title="BƯỚC GIẢM", tep="BUOCGIAM", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 1
    while i < n:
        if a[i] < a[i - 1]:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [5, 3, 4, 1]}, {"n": 5, "a": [8, 7, 6, 9, 2]}, {"n": 4, "a": [1, 3, 2, 4]}],
  viec="đếm chỗ số sau nhỏ hơn số liền trước",
  chi="Chỉ so hai số đứng cạnh nhau",
  rule="Với mỗi vị trí từ thứ hai, nếu số đó nhỏ hơn số đứng ngay trước thì đếm",
  vidu="dãy 5 3 4 1 giảm ở 3 và ở 1 nên được 2",
  muc="số lần số sau nhỏ hơn số trước",
  yeu="Đếm số vị trí mà phần tử lớn hơn phần tử đứng ngay trước nó về phía giảm.",
  y="Đếm cặp liền kề giảm.")

b(id="daoday", cat="dayso", level="de", title="ĐẢO DÃY", tep="DAODAY", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    i = n - 1
    while i >= 0:
        b.append(a[i])
        i = i - 1
    return b
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 2000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 4, 6, 3]}, {"n": 5, "a": [2, 9, 2, 9, 5]}, {"n": 3, "a": [7, 1, 8]}],
  viec="viết lại dãy từ phần tử cuối về đầu",
  chi="Thứ tự mới bắt đầu bằng số đang đứng cuối",
  rule="Lấy số cuối trước, rồi số áp cuối, cứ thế đến số đứng đầu",
  vidu="dãy 1 4 6 3 viết lại thành 3 6 4 1",
  muc="dãy số viết ngược",
  yeu="In dãy a theo thứ tự từ cuối về đầu, trên một dòng.",
  y="Ghép từ chỉ số cuối lùi về 0.")

b(id="vitrile", cat="dayso", level="tb", title="VỊ TRÍ CUỐI", tep="VITRICUOI", io="dayk", tra="so", cho_am=True,
  nghia={"n": "số phần tử", "k": "số cần tìm", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    i = n - 1
    while i >= 0:
        if a[i] == k:
            return i + 1
        i = i - 1
    return -1
""",
  sub40={"nmin": 2, "nmax": 20, "kmin": 1, "kmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "k": 4, "a": [1, 4, 4]}, {"n": 4, "k": 9, "a": [2, 9, 2, 9]}, {"n": 4, "k": 5, "a": [5, 1, 5, 2]}],
  viec="tìm lần xuất hiện cuối của số k",
  chi="Vị trí được đếm từ 1 bắt đầu ở đầu dãy",
  rule="Đi từ cuối dãy về đầu, gặp đúng k thì dừng và trả vị trí đó",
  vidu="dãy 1 4 4 với k bằng 4 thì lần cuối ở vị trí 3",
  muc="vị trí cuối của k, hoặc -1 nếu không có",
  yeu="Tìm vị trí cuối cùng của k trong dãy, tính từ 1. Nếu không có thì in -1.",
  y="Quét lùi và trả chỉ số cộng 1.")

b(id="tichday", cat="dayso", level="tb", title="TÍCH DÃY", tep="TICHDAY", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    t = 1
    i = 0
    while i < n:
        t = t * a[i]
        i = i + 1
    return t
""",
  sub40={"nmin": 2, "nmax": 6, "amin": 1, "amax": 9},
  sub60={"nmin": 2, "nmax": 8, "amin": 1, "amax": 9},
  mau=[{"n": 3, "a": [2, 3, 4]}, {"n": 4, "a": [1, 5, 2, 2]}, {"n": 3, "a": [3, 3, 3]}],
  viec="nhân lần lượt mọi số trong dãy",
  chi="Dãy ngắn và mỗi số chỉ từ 1 đến 9",
  rule="Bắt đầu từ 1 rồi nhân dần với từng số trong dãy từ trái sang phải",
  vidu="dãy 2 3 4 thì 2 nhân 3 nhân 4 được 24",
  muc="tích mọi số trong dãy",
  yeu="Tính tích tất cả các số trong dãy a.",
  y="Nhân lần lượt các phần tử.")

b(id="tongdoi", cat="dayso", level="tb", title="TỔNG ĐỘ LỆCH", tep="TONGLECH", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 1
    while i < n:
        if a[i] >= a[i - 1]:
            s = s + a[i] - a[i - 1]
        else:
            s = s + a[i - 1] - a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000},
  mau=[{"n": 4, "a": [1, 4, 2, 6]}, {"n": 5, "a": [5, 3, 8, 1, 1]}, {"n": 3, "a": [2, 9, 4]}],
  viec="cộng độ chênh giữa các số đứng cạnh nhau",
  chi="Chênh luôn lấy số lớn trừ số nhỏ",
  rule="Với hai số cạnh nhau, cộng hiệu của số lớn hơn và số nhỏ hơn",
  vidu="dãy 1 4 2 6 có các chênh 3, 2 và 4 nên tổng là 9",
  muc="tổng độ chênh của các cặp liền kề",
  yeu="Tính tổng độ chênh giữa các cặp số đứng cạnh nhau.",
  y="Cộng trị tuyệt đối của hiệu liền kề.")

b(id="capnhat", cat="dayso", level="nc", title="MỐC MỚI", tep="MOCMOI", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    m = 0
    i = 0
    while i < n:
        if i == 0:
            m = a[i]
            d = d + 1
        else:
            if a[i] > m:
                m = a[i]
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [3, 1, 4, 4, 5]}, {"n": 4, "a": [2, 2, 1, 8]}, {"n": 4, "a": [6, 1, 2, 9]}],
  viec="đếm số lần xuất hiện một mốc lớn hơn mọi số đứng trước",
  chi="Số đầu tiên luôn được tính là một mốc",
  rule="Đi từ trái sang phải, gặp số lớn hơn mọi số đã gặp thì đếm thêm một",
  vidu="dãy 3 1 4 4 5 có các mốc mới 3, 4 và 5 nên được 3",
  muc="số mốc lớn mới",
  yeu="Đếm số phần tử lớn hơn mọi phần tử đứng trước nó, kể cả phần tử đầu.",
  y="Đếm lần lập kỷ lục lớn.")

b(id="xoaytrai", cat="dayso", level="nc", title="XOAY TRÁI", tep="XOAYTRAI", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    b = []
    i = 1
    while i < n:
        b.append(a[i])
        i = i + 1
    b.append(a[0])
    return b
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 4, 6, 3]}, {"n": 5, "a": [2, 9, 2, 9, 5]}, {"n": 3, "a": [7, 1, 8]}],
  viec="đưa số đầu xuống cuối dãy",
  chi="Các số còn lại giữ nguyên thứ tự tương đối",
  rule="Bỏ số đầu ra sau cùng, mọi số khác dịch lên một vị trí",
  vidu="dãy 1 4 6 3 sau một lần xoay thành 4 6 3 1",
  muc="dãy sau khi xoay trái một vị trí",
  yeu="In dãy sau khi chuyển phần tử đầu tiên xuống cuối.",
  y="Chép từ vị trí 1 rồi thêm phần tử đầu.")

# --- Xâu ---
b(id="demnguyenam", cat="xau", level="de", title="NGUYÊN ÂM", tep="NGUYENAM", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    d = 0
    i = 0
    while i < len(s):
        c = s[i]
        if c == "a" or c == "e" or c == "i" or c == "o" or c == "u":
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 100000},
  mau=[{"s": "banana"}, {"s": "school"}, {"s": "queue"}],
  viec="đếm các nguyên âm a e i o u trong xâu",
  chi="Chỉ xét chữ thường và năm nguyên âm đã nêu",
  rule="Đi từng ký tự, gặp a hoặc e hoặc i hoặc o hoặc u thì đếm thêm một",
  vidu="xâu banana có ba chữ a nên đếm được 3",
  muc="số nguyên âm trong xâu",
  yeu="Đếm số lần xuất hiện các chữ a, e, i, o, u trong xâu s.",
  y="Đếm năm nguyên âm.")

b(id="catduoi", cat="xau", level="de", title="BỎ CHỮ CUỐI", tep="BOCUOI", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s) - 1:
        t = t + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 2000},
  mau=[{"s": "banana"}, {"s": "school"}, {"s": "hello"}],
  viec="bỏ ký tự đứng cuối của xâu",
  chi="Phần đầu xâu được giữ nguyên thứ tự",
  rule="Chép mọi ký tự trừ ký tự cuối cùng",
  vidu="xâu banana bỏ chữ a cuối thì còn banan",
  muc="xâu sau khi bỏ ký tự cuối",
  yeu="In xâu s sau khi xóa ký tự cuối cùng.",
  y="Chép đến trước ký tự cuối.")

b(id="cunghet", cat="xau", level="de", title="CÙNG MỘT CHỮ", tep="CUNGCHU", io="xau", tra="yn",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    i = 1
    while i < len(s):
        if s[i] != s[0]:
            return False
        i = i + 1
    return True
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 100000},
  mau=[{"s": "aaa"}, {"s": "aab"}, {"s": "zz"}],
  viec="xem mọi ký tự trong xâu có giống ký tự đầu",
  chi="Chỉ cần một ký tự khác là không đạt",
  rule="So từng ký tự với ký tự đầu, khác thì in NO, giống hết thì in YES",
  vidu="xâu aaa mọi chữ đều là a nên in YES",
  muc="YES nếu mọi ký tự giống nhau, NO nếu không",
  yeu="In YES nếu mọi ký tự của s giống nhau, in NO nếu có ký tự khác.",
  y="So mọi ký tự với ký tự đầu.")

b(id="demsau", cat="xau", level="tb", title="CHỮ SAU M", tep="CHUSAUM", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    d = 0
    i = 0
    while i < len(s):
        if ord(s[i]) > ord("m"):
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 100000},
  mau=[{"s": "banana"}, {"s": "school"}, {"s": "zebra"}],
  viec="đếm chữ đứng sau chữ m trong bảng chữ",
  chi="Chữ m và các chữ đứng trước m không được đếm",
  rule="Đếm ký tự có thứ tự bảng chữ lớn hơn chữ m",
  vidu="xâu banana có hai chữ n đứng sau m nên được 2",
  muc="số chữ đứng sau m",
  yeu="Đếm số ký tự trong s đứng sau chữ m trong bảng chữ cái.",
  y="Đếm ký tự có mã lớn hơn m.")

b(id="xenke", cat="xau", level="tb", title="CHỮ VỊ TRÍ CHẴN", tep="VITRICHAN", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        if i % 2 == 0:
            t = t + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 2000},
  mau=[{"s": "banana"}, {"s": "school"}, {"s": "abcdef"}],
  viec="ghép các chữ ở vị trí chẵn",
  chi="Vị trí được đếm từ 0 ở chữ đầu tiên",
  rule="Giữ chữ ở vị trí 0, 2, 4 và các vị trí chẵn tiếp theo, bỏ chữ ở vị trí lẻ",
  vidu="xâu banana giữ b, n và n nên thành bnn",
  muc="xâu gồm các ký tự ở vị trí chẵn",
  yeu="In xâu tạo bởi các ký tự ở vị trí chẵn, vị trí bắt đầu từ 0.",
  y="Lấy ký tự có chỉ số chẵn.")

b(id="latcap", cat="xau", level="tb", title="ĐỔI CẶP", tep="DOICAP", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i + 1 < len(s):
        t = t + s[i + 1]
        t = t + s[i]
        i = i + 2
    if i < len(s):
        t = t + s[i]
    return t
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 2000},
  mau=[{"s": "banana"}, {"s": "school"}, {"s": "abcdef"}],
  viec="đổi chỗ hai chữ trong từng cặp liền nhau",
  chi="Nếu còn một chữ lẻ ở cuối thì giữ nguyên chữ đó",
  rule="Lấy từng cặp hai chữ, viết chữ sau trước rồi chữ trước sau",
  vidu="xâu banana đổi cặp thành abanan",
  muc="xâu sau khi đổi từng cặp",
  yeu="Đổi chỗ hai ký tự trong mỗi cặp liền nhau và in xâu mới.",
  y="Hoán vị từng cặp chỉ số chẵn lẻ.")

b(id="cumdai", cat="xau", level="nc", title="CỤM DÀI", tep="CUMDAI", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    dai = 1
    cur = 1
    i = 1
    while i < len(s):
        if s[i] == s[i - 1]:
            cur = cur + 1
            if cur > dai:
                dai = cur
        else:
            cur = 1
        i = i + 1
    return dai
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 100000},
  mau=[{"s": "aabbbb"}, {"s": "xyzzz"}, {"s": "bookkeee"}],
  viec="tìm đoạn chữ giống nhau dài nhất",
  chi="Chỉ các chữ đứng liền và cùng một ký tự mới thành một cụm",
  rule="Đi từ trái sang phải, kéo dài cụm khi chữ giống chữ trước, nhớ cụm dài nhất",
  vidu="xâu aabbbb có cụm bốn chữ b nên kết quả là 4",
  muc="độ dài cụm ký tự giống nhau dài nhất",
  yeu="Tìm độ dài lớn nhất của một đoạn ký tự giống nhau đứng liền nhau.",
  y="Quét và nhớ độ dài cụm đang chạy.")

b(id="xoavitri", cat="xau", level="nc", title="XÓA MỘT VỊ TRÍ", tep="XOAVITRI", io="xauk", tra="xau",
  nghia={"s": "xâu chữ thường", "k": "vị trí cần xóa, đếm từ 1"},
  src="""
def solve(s, k):
    t = ""
    i = 0
    while i < len(s):
        if i + 1 != k:
            t = t + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 12, "kmin": 1, "kmax": 8},
  sub60={"lmin": 2, "lmax": 2000, "kmin": 1, "kmax": 2000},
  mau=[{"s": "banana", "k": 3}, {"s": "school", "k": 2}, {"s": "hello", "k": 4}],
  viec="xóa đúng một vị trí trong xâu",
  chi="Vị trí đếm từ 1, nếu k lớn hơn độ dài thì xâu giữ nguyên",
  rule="Chép mọi ký tự trừ ký tự có số thứ tự đúng bằng k",
  vidu="xâu banana xóa vị trí 3 thì mất chữ n và còn baana",
  muc="xâu sau khi xóa vị trí k",
  yeu="Xóa ký tự ở vị trí k, đếm từ 1. Nếu k lớn hơn độ dài xâu thì in nguyên xâu.",
  y="Bỏ ký tự có chỉ số k-1.")

# --- Đếm ---
b(id="demso0", cat="dem", level="de", title="ĐẾM CHỮ SỐ 0", tep="DEMSO0", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    d = 0
    if n == 0:
        return 1
    while n > 0:
        if n % 10 == 0:
            d = d + 1
        n = n // 10
    return d
""",
  sub40={"nmin": 1, "nmax": 999},
  sub60={"nmin": 1, "nmax": 1000000},
  mau=[{"n": 1010}, {"n": 2000}, {"n": 305}],
  viec="đếm chữ số 0 có trong n",
  chi="Số 0 đứng đầu không xuất hiện vì n viết theo cách thường",
  rule="Tách từng chữ số, mỗi lần gặp chữ số 0 thì đếm thêm một",
  vidu="số 1010 có hai chữ số 0 nên kết quả là 2",
  muc="số chữ số 0 trong n",
  yeu="Đếm số chữ số 0 trong cách viết thập phân của n.",
  y="Đếm chữ số 0 khi tách.")

b(id="demso1", cat="dem", level="de", title="SỐ CÓ CHỮ 1", tep="SOCO1", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i <= n:
        x = i
        co = 0
        while x > 0:
            if x % 10 == 1:
                co = 1
            x = x // 10
        d = d + co
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 100},
  sub60={"nmin": 2, "nmax": 20000},
  mau=[{"n": 12}, {"n": 25}, {"n": 8}],
  viec="đếm các số từ 1 đến n có chứa chữ số 1",
  chi="Mỗi số chỉ được đếm một lần dù có nhiều chữ số 1",
  rule="Xét từng số từ 1 đến n, nếu trong các chữ số của nó có chữ 1 thì đếm",
  vidu="đến 12 thì các số 1, 10, 11 và 12 được đếm, tất cả là 4",
  muc="số lượng số có chứa chữ số 1",
  yeu="Đếm có bao nhiêu số từ 1 đến n có ít nhất một chữ số 1.",
  y="Với mỗi i, tìm chữ số 1.")

b(id="demtongchan", cat="dem", level="de", title="TỔNG CHỮ SỐ CHẴN", tep="TONGCSCHAN", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i <= n:
        x = i
        s = 0
        while x > 0:
            s = s + x % 10
            x = x // 10
        if s % 2 == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 80},
  sub60={"nmin": 2, "nmax": 5000},
  mau=[{"n": 12}, {"n": 20}, {"n": 6}],
  viec="đếm các số có tổng chữ số là số chẵn",
  chi="Xét mọi số nguyên từ 1 đến n",
  rule="Với mỗi số, cộng các chữ số của nó, tổng chẵn thì đếm số đó",
  vidu="trong các số đến 6 thì 2, 4 và 6 có tổng chữ số chẵn",
  muc="số lượng số có tổng chữ số chẵn",
  yeu="Đếm có bao nhiêu số từ 1 đến n có tổng chữ số là số chẵn.",
  y="Đếm i có tổng chữ số chẵn.")

b(id="tongbp", cat="dem", level="tb", title="TỔNG BÌNH", tep="TONGBINHDAY", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        s = s + a[i] * a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000},
  mau=[{"n": 3, "a": [2, 3, 4]}, {"n": 3, "a": [1, 5, 2]}, {"n": 4, "a": [2, 2, 2, 2]}],
  viec="cộng bình phương từng số trong dãy",
  chi="Mỗi số được nhân với chính nó trước khi cộng",
  rule="Với mỗi số trong dãy, nhân số đó với chính nó rồi cộng vào tổng",
  vidu="dãy 2 3 4 thì 4 cộng 9 cộng 16 được 29",
  muc="tổng bình phương các số",
  yeu="Tính tổng bình phương mọi số trong dãy a.",
  y="Cộng bình phương từng phần tử.")

b(id="bangdau", cat="dem", level="tb", title="GIỐNG SỐ ĐẦU", tep="GIONGDAU", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        if a[i] == a[0]:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [4, 1, 4, 2]}, {"n": 5, "a": [7, 7, 1, 7, 7]}, {"n": 3, "a": [5, 5, 5]}],
  viec="đếm số phần tử bằng phần tử đứng đầu",
  chi="Phần tử đầu cũng được tính một lần",
  rule="Lấy số đứng đầu làm mốc rồi đếm mọi vị trí có đúng số đó",
  vidu="dãy 4 1 4 2 có hai số 4 nên kết quả là 2",
  muc="số phần tử bằng phần tử đầu",
  yeu="Đếm số phần tử bằng phần tử đầu tiên của dãy.",
  y="Đếm phần tử bằng a[0].")

b(id="tatca", cat="dem", level="tb", title="TOÀN SỐ CHẴN", tep="TOANCHAN", io="day", tra="yn",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 0
    while i < n:
        if a[i] % 2 != 0:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [2, 4, 6, 8]}, {"n": 4, "a": [2, 4, 5, 8]}, {"n": 3, "a": [1, 2, 4]}],
  viec="xem mọi số trong dãy có đều là số chẵn",
  chi="Chỉ một số lẻ cũng làm cả dãy không đạt",
  rule="Gặp số không chia hết cho 2 thì in NO, đi hết dãy mà không gặp thì in YES",
  vidu="dãy 2 4 6 8 toàn số chẵn nên in YES",
  muc="YES nếu mọi số đều chẵn, NO nếu có số lẻ",
  yeu="In YES nếu mọi số trong dãy là số chẵn, in NO nếu có số lẻ.",
  y="Trả NO ngay khi gặp số lẻ.")

b(id="capchan", cat="dem", level="nc", title="CẶP CÙNG TÍNH", tep="CAPCHANTINH", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[i] % 2 == a[j] % 2:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 2, 3, 4]}, {"n": 5, "a": [2, 4, 6, 1, 3]}, {"n": 3, "a": [1, 1, 2]}],
  viec="đếm các cặp số cùng là chẵn hoặc cùng là lẻ",
  chi="Mỗi cặp lấy hai vị trí khác nhau, không tính thứ tự",
  rule="Với hai vị trí i nhỏ hơn j, nếu hai số cùng chẵn hoặc cùng lẻ thì đếm",
  vidu="dãy 1 2 3 4 có cặp 1 với 3 và cặp 2 với 4 nên được 2",
  muc="số cặp cùng tính chẵn lẻ",
  yeu="Đếm số cặp chỉ số i nhỏ hơn j mà hai phần tử cùng chẵn hoặc cùng lẻ.",
  y="Đếm cặp i < j cùng phần dư 2.")

b(id="chiak", cat="dem", level="nc", title="CHIA HẾT CHO K", tep="CHIAHETK", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "số chia", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    d = 0
    i = 0
    while i < n:
        if a[i] % k == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "kmin": 2, "kmax": 10, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "k": 3, "a": [3, 4, 6, 7]}, {"n": 5, "k": 3, "a": [1, 3, 6, 4, 9]}, {"n": 3, "k": 5, "a": [5, 10, 8]}],
  viec="đếm số phần tử chia hết cho k",
  chi="k luôn từ 2 trở lên nên không chia cho 0",
  rule="Đi hết dãy, phần tử nào chia hết cho k thì đếm thêm một",
  vidu="dãy 3 4 6 7 với k bằng 3 thì 3 và 6 được đếm, được 2",
  muc="số phần tử chia hết cho k",
  yeu="Đếm số phần tử trong dãy chia hết cho k.",
  y="Đếm a[i] chia hết cho k.")

# --- Mô phỏng ---
b(id="kimdong", cat="mophong", level="de", title="KIM GIỜ", tep="KIMGIO", io="hai", tra="so",
  nghia={"h": "giờ lúc đầu", "k": "số giờ kim chạy thêm"},
  src="""
def solve(h, k):
    i = 0
    while i < k:
        h = h + 1
        if h == 24:
            h = 0
        i = i + 1
    return h
""",
  sub40={"hmin": 0, "hmax": 23, "kmin": 1, "kmax": 40},
  sub60={"hmin": 0, "hmax": 23, "kmin": 1, "kmax": 1000000},
  mau=[{"h": 22, "k": 5}, {"h": 10, "k": 6}, {"h": 21, "k": 4}],
  viec="xem kim giờ chỉ số mấy sau k giờ",
  chi="Kim giờ quay vòng trong 24 giờ",
  rule="Mỗi giờ kim tăng một, khi đến 24 thì đưa về 0 rồi chạy tiếp",
  vidu="từ 22 giờ chạy 5 giờ thì kim chỉ 3",
  muc="giờ kim chỉ sau khi chạy",
  yeu="Tính giờ trên đồng hồ 24 giờ sau khi cộng thêm k giờ.",
  y="Cộng từng giờ và cuộn ở 24.")

b(id="gapba", cat="mophong", level="de", title="GẤP BA", tep="GAPBA", io="hai", tra="nhieu",
  nghia={"x": "số viên ban đầu", "m": "mốc cần đạt"},
  src="""
def solve(x, m):
    d = 0
    while x < m:
        x = x + x + x
        d = d + 1
    return d, x
""",
  sub40={"xmin": 1, "xmax": 30, "mmin": 3, "mmax": 200},
  sub60={"xmin": 1, "xmax": 1000, "mmin": 3, "mmax": 1000000},
  mau=[{"x": 2, "m": 20}, {"x": 5, "m": 100}, {"x": 3, "m": 40}],
  viec="gấp ba số viên cho đến khi đạt mốc",
  chi="Mỗi lượt số viên mới bằng ba lần số viên cũ",
  rule="Chừng nào số viên còn nhỏ hơn mốc thì thay bằng tổng của ba lần chính nó và đếm một lượt",
  vidu="từ 2 viên đến mốc 20 thì qua 6, 18 rồi 54, hết 3 lượt",
  muc="số lượt gấp và số viên lúc dừng",
  yeu="In số lượt gấp ba và số viên sau lượt cuối, khi số viên đã không nhỏ hơn m.",
  ra="In ra hai số trên một dòng: số lượt rồi đến số viên.",
  y="Cộng x+x+x và đếm bước.",
  gen_js="""function (rng, limit) {
  var m = rng.int(limit.mmin, limit.mmax);
  var hi = m - 1;
  if (hi > limit.xmax) hi = limit.xmax;
  var lo = limit.xmin;
  if (lo > hi) lo = hi;
  var x = rng.int(lo, hi);
  return { x: x, m: m };
}""",
  check_js="""function (obj, limit) {
  return SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && obj.x < obj.m;
}""")

b(id="chaingay", cat="mophong", level="de", title="CHAI NƯỚC", tep="CHAINUOC", io="ba", tra="so",
  nghia={"n": "số ngày", "a": "số chai nhận mỗi ngày", "b": "số chai uống được thì bớt"},
  src="""
def solve(n, a, b):
    s = 0
    i = 0
    while i < n:
        s = s + a
        if s >= b:
            s = s - b
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 10, "bmin": 2, "bmax": 15},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000, "bmin": 2, "bmax": 1000000},
  mau=[{"n": 4, "a": 3, "b": 5}, {"n": 3, "a": 5, "b": 4}, {"n": 5, "a": 2, "b": 5}],
  viec="xem còn bao nhiêu chai sau n ngày",
  chi="Mỗi ngày nhận thêm a chai và uống bớt b chai nếu đủ",
  rule="Cộng a chai mỗi ngày, nếu đang có không ít hơn b thì bớt đúng b chai",
  vidu="4 ngày nhận 3 và bớt 5 khi đủ thì cuối cùng còn 2 chai",
  muc="số chai còn lại",
  yeu="Tính số chai còn sau n ngày, mỗi ngày cộng a và trừ b khi số chai đang có không nhỏ hơn b.",
  y="Cộng a rồi trừ b nếu đủ.")

b(id="bongden", cat="mophong", level="tb", title="BẬT ĐÈN", tep="BATDEN", io="hai", tra="so",
  nghia={"n": "số bóng đèn", "k": "số người đi qua"},
  src="""
def solve(n, k):
    den = []
    i = 0
    while i < n:
        den.append(0)
        i = i + 1
    p = 1
    while p <= k:
        i = p
        while i <= n:
            if den[i - 1] == 0:
                den[i - 1] = 1
            else:
                den[i - 1] = 0
            i = i + p
        p = p + 1
    d = 0
    i = 0
    while i < n:
        d = d + den[i]
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "kmin": 1, "kmax": 20},
  sub60={"nmin": 2, "nmax": 2000, "kmin": 1, "kmax": 2000},
  mau=[{"n": 5, "k": 5}, {"n": 10, "k": 10}, {"n": 6, "k": 3}],
  viec="đếm bóng còn sáng sau khi mọi người bật tắt",
  chi="Lúc đầu mọi bóng đều tắt, người thứ p chỉ đụng bóng là bội của p",
  rule="Người thứ p đổi trạng thái mọi bóng có số thứ tự chia hết cho p, rồi đếm bóng đang sáng",
  vidu="5 bóng và 5 người thì cuối cùng còn 2 bóng sáng",
  muc="số bóng đang sáng",
  yeu="Có n bóng tắt. Người thứ p đổi trạng thái các bóng p, 2p, 3p, ... Đếm số bóng sáng sau k người.",
  y="Đảo bóng là bội của từng người.")

b(id="doihop", cat="mophong", level="tb", title="ĐỔI HỘP", tep="DOIHOP", io="day", tra="so",
  nghia={"n": "số lần bỏ thêm", "a": "số nắp bỏ thêm mỗi lần"},
  src="""
def solve(n, a):
    s = 0
    d = 0
    i = 0
    while i < n:
        s = s + a[i]
        while s >= 3:
            s = s - 3
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 8},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 100},
  mau=[{"n": 4, "a": [1, 1, 1, 1]}, {"n": 3, "a": [2, 2, 2]}, {"n": 3, "a": [3, 1, 2]}],
  viec="đổi nắp chai lấy hộp mới",
  chi="Cứ đủ 3 nắp thì đổi được một hộp và bớt đúng 3 nắp",
  rule="Cộng nắp từng lần, mỗi khi đang có từ 3 nắp thì đổi một hộp và bớt 3 nắp",
  vidu="bỏ 1 1 1 1 thì đủ 3 một lần và còn dư, được 1 hộp",
  muc="số hộp đổi được",
  yeu="Mỗi lần cộng thêm một số nắp. Cứ đủ 3 nắp thì đổi một hộp. Tính số hộp đổi được.",
  y="Trừ 3 mỗi khi tổng nắp đạt 3.")

b(id="hainguoi", cat="mophong", level="tb", title="HAI NGƯỜI CHẠY", tep="HAICHAY", io="ba", tra="so",
  nghia={"x": "vị trí người thứ nhất", "y": "vị trí người thứ hai", "m": "vạch đích"},
  src="""
def solve(x, y, m):
    d = 0
    while x < m and y < m:
        x = x + 2
        y = y + 3
        d = d + 1
    return d
""",
  sub40={"xmin": 1, "xmax": 15, "ymin": 1, "ymax": 15, "mmin": 5, "mmax": 40},
  sub60={"xmin": 1, "xmax": 1000, "ymin": 1, "ymax": 1000, "mmin": 5, "mmax": 1000000},
  mau=[{"x": 2, "y": 2, "m": 10}, {"x": 3, "y": 4, "m": 20}, {"x": 4, "y": 5, "m": 18}],
  viec="đếm số bước đến khi một người chạm đích",
  chi="Mỗi bước người một tiến 2 và người hai tiến 3",
  rule="Lặp lại chừng nào cả hai còn chưa tới m, mỗi lần cả hai cùng tiến",
  vidu="từ 1 và 1 tới vạch 10 thì sau 3 bước người hai đã tới",
  muc="số bước cho đến khi có người tới đích",
  yeu="Mỗi bước người đang ở x tiến thêm 2, người đang ở y tiến thêm 3. Đếm số bước đến khi một người không còn nhỏ hơn m.",
  y="Cộng 2 và 3 cho đến khi một người tới m.")

b(id="xoayvong", cat="mophong", level="nc", title="XOAY VÒNG", tep="XOAYVONG", io="hai", tra="hang",
  nghia={"n": "số bạn đứng vòng", "k": "số lần chuyển người đầu ra cuối"},
  src="""
def solve(n, k):
    q = []
    i = 1
    while i <= n:
        q.append(i)
        i = i + 1
    t = 0
    while t < k:
        x = q[0]
        b = []
        j = 1
        while j < len(q):
            b.append(q[j])
            j = j + 1
        b.append(x)
        q = b
        t = t + 1
    return q
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 12},
  sub60={"nmin": 2, "nmax": 200, "kmin": 1, "kmax": 200},
  mau=[{"n": 5, "k": 2}, {"n": 6, "k": 3}, {"n": 4, "k": 1}],
  viec="chuyển người đứng đầu vòng ra sau cùng nhiều lần",
  chi="Bạn được đánh số từ 1 đến n theo hàng lúc đầu",
  rule="Mỗi lần lấy người đầu đưa xuống cuối, làm đúng k lần rồi đọc cả hàng",
  vidu="5 bạn chuyển 2 lần thì hàng thành 3 4 5 1 2",
  muc="thứ tự hàng sau k lần chuyển",
  yeu="In hàng bạn sau khi k lần đưa người đứng đầu xuống cuối.",
  y="Đưa phần tử đầu ra cuối k lần.")

b(id="ocsen", cat="mophong", level="nc", title="ỐC LEO", tep="OCLEO", io="mot", tra="so",
  nghia={"m": "độ cao cần leo, tính bằng mét"},
  src="""
def solve(m):
    h = 0
    d = 0
    while h < m:
        h = h + 3
        d = d + 1
        if h >= m:
            return d
        h = h - 1
    return d
""",
  sub40={"mmin": 2, "mmax": 40},
  sub60={"mmin": 2, "mmax": 1000000},
  mau=[{"m": 10}, {"m": 8}, {"m": 5}],
  viec="tính số ngày ốc leo tới miệng giếng",
  chi="Ban ngày ốc leo 3 mét, đêm tuột 1 mét, nhưng ngày chạm miệng thì không tuột",
  rule="Mỗi ngày cộng 3 mét và đếm một ngày, nếu đã tới miệng thì dừng, chưa tới thì trừ 1 mét",
  vidu="giếng cao 10 mét thì ốc tới đích vào ngày thứ 5",
  muc="số ngày ốc leo tới miệng giếng",
  yeu="Ốc ngày leo 3 mét, đêm tuột 1 mét, riêng ngày chạm độ cao m thì không tuột. Tính số ngày.",
  y="Cộng 3, nếu chưa đủ thì trừ 1.")

# --- Tham lam ---
b(id="chonbe", cat="thamlam", level="de", title="CHỌN VỪA TÚI", tep="CHONVUA", io="dayk", tra="nhieu",
  nghia={"n": "số món", "k": "số tiền tối đa", "a": "giá từng món"},
  src="""
def solve(n, k, a):
    m = 0
    v = 0
    i = 0
    while i < n:
        if a[i] <= k:
            if a[i] > m:
                m = a[i]
                v = i + 1
        i = i + 1
    return m, v
""",
  sub40={"nmin": 2, "nmax": 15, "kmin": 2, "kmax": 30, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "k": 10, "a": [3, 12, 8, 15]}, {"n": 4, "k": 6, "a": [1, 9, 4, 6]}, {"n": 3, "k": 7, "a": [2, 7, 5]}],
  viec="chọn món đắt nhất mà vẫn không vượt số tiền",
  chi="Nếu nhiều món cùng giá thì lấy món đứng trước",
  rule="Trong các món có giá không quá k, chọn món giá cao nhất và ghi vị trí đếm từ 1",
  vidu="các giá 3 12 8 15 với 10 đồng thì chọn 8 ở vị trí 3",
  muc="giá món được chọn và vị trí của món",
  yeu="In giá và vị trí của món đắt nhất có giá không quá k. Vị trí đếm từ 1. Nếu không có món nào thì in 0 0.",
  ra="In ra hai số trên một dòng: giá rồi đến vị trí.",
  y="Giữ giá lớn nhất không vượt k và vị trí đầu của nó.")

b(id="xepdon", cat="thamlam", level="de", title="XẾP THÙNG", tep="XEPTHUNG", io="dayk", tra="so",
  nghia={"n": "số gói", "k": "sức chứa một thùng", "a": "khối lượng từng gói"},
  src="""
def solve(n, k, a):
    d = 1
    con = k
    i = 0
    while i < n:
        if a[i] <= con:
            con = con - a[i]
        else:
            d = d + 1
            con = k - a[i]
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 6, "kmax": 20, "amin": 1, "amax": 5},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 6, "kmax": 1000, "amin": 1, "amax": 5},
  mau=[{"n": 5, "k": 10, "a": [4, 3, 4, 5, 5]}, {"n": 4, "k": 8, "a": [3, 3, 3, 5]}, {"n": 3, "k": 9, "a": [5, 5, 5]}],
  viec="xếp gói vào thùng theo đúng thứ tự đến",
  chi="Không được đảo thứ tự gói và không được tách một gói",
  rule="Bỏ gói vào thùng đang mở nếu còn chỗ, hết chỗ thì mở thùng mới",
  vidu="các gói 4 3 4 5 5 với thùng chứa 10 thì cần 3 thùng",
  muc="số thùng cần mở",
  yeu="Xếp lần lượt các gói vào thùng sức chứa k. Hết chỗ thì mở thùng mới. Tính số thùng.",
  y="Next-fit: mở thùng mới khi gói không còn vừa.")

b(id="vochai", cat="thamlam", level="de", title="VỎ CHAI", tep="VOCHAI", io="mot", tra="so",
  nghia={"n": "số chai mua lúc đầu"},
  src="""
def solve(n):
    uong = n
    vo = n
    while vo >= 3:
        moi = vo // 3
        uong = uong + moi
        vo = vo % 3 + moi
    return uong
""",
  sub40={"nmin": 2, "nmax": 40},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 9}, {"n": 7}, {"n": 4}],
  viec="tính số chai uống được khi đổi vỏ lấy chai mới",
  chi="Cứ 3 vỏ đổi được 1 chai và chai mới lại sinh ra một vỏ",
  rule="Uống hết số chai đang có, đổi mỗi 3 vỏ lấy 1 chai rồi uống tiếp đến khi không đủ 3 vỏ",
  vidu="mua 9 chai thì uống tất cả 13 chai sau khi đổi vỏ",
  muc="tổng số chai đã uống",
  yeu="Bắt đầu có n chai. Cứ đủ 3 vỏ thì đổi 1 chai mới. Tính tổng số chai uống được.",
  y="Đổi vỏ thành chai cho đến khi còn dưới 3 vỏ.")

b(id="khuyenmai", cat="thamlam", level="tb", title="MUA BA GIẢM", tep="MUABAGIAM", io="day", tra="so",
  nghia={"n": "số món", "a": "giá từng món"},
  src="""
def solve(n, a):
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if a[j] > a[m]:
                m = j
            j = j + 1
        a[i], a[m] = a[m], a[i]
        i = i + 1
    s = 0
    i = 0
    while i < n:
        if (i + 1) % 3 != 0:
            s = s + a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [5, 1, 4, 2]}, {"n": 5, "a": [6, 3, 3, 1, 8]}, {"n": 3, "a": [4, 4, 4]}],
  viec="tính tiền khi mỗi món thứ ba theo giá giảm dần được miễn",
  chi="Xếp món đắt trước rồi miễn các vị trí 3, 6, 9",
  rule="Xếp giá từ cao xuống thấp, cộng mọi món trừ món đứng ở vị trí chia hết cho 3",
  vidu="các giá 5 1 4 2 xếp thành 5 4 2 1, miễn món 2, còn 10",
  muc="số tiền phải trả",
  yeu="Xếp giá giảm dần. Miễn tiền các món ở vị trí 3, 6, 9, ... Tính số tiền các món còn lại.",
  y="Sắp giảm dần rồi bỏ vị trí chia hết cho 3.")

b(id="catkeo", cat="thamlam", level="tb", title="ĂN KẸO", tep="ANKEO", io="mot", tra="so",
  nghia={"n": "số kẹo trong ngày đầu"},
  src="""
def solve(n):
    s = 0
    while n > 1:
        s = s + n
        n = n - 1
    return s
""",
  sub40={"nmin": 3, "nmax": 40},
  sub60={"nmin": 3, "nmax": 1000000},
  mau=[{"n": 5}, {"n": 8}, {"n": 4}],
  viec="cộng số kẹo ăn mỗi ngày cho đến khi còn một viên",
  chi="Ngày sau ăn ít hơn ngày trước đúng một viên và dừng trước ngày còn 1",
  rule="Cộng n, rồi n bớt một, rồi tiếp tục cho đến trước khi còn 1",
  vidu="bắt đầu 5 thì cộng 5 với 4 với 3 với 2 được 14",
  muc="tổng số kẹo đã ăn",
  yeu="Ngày đầu ăn n viên, mỗi ngày sau ăn ít hơn một viên, dừng khi còn đúng 1 viên chưa ăn. Tính tổng đã ăn.",
  y="Cộng từ n xuống 2.")

b(id="tongxong", cat="thamlam", level="tb", title="XONG VIỆC", tep="XONGVIEC", io="day", tra="so",
  nghia={"n": "số việc", "a": "thời gian làm từng việc"},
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
        a[i], a[m] = a[m], a[i]
        i = i + 1
    s = 0
    t = 0
    i = 0
    while i < n:
        t = t + a[i]
        s = s + t
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 10, "amin": 1, "amax": 15},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 10000},
  mau=[{"n": 3, "a": [4, 1, 3]}, {"n": 3, "a": [5, 2, 2]}, {"n": 4, "a": [1, 1, 1, 1]}],
  viec="làm việc ngắn trước và cộng thời điểm xong từng việc",
  chi="Một người làm lần lượt, việc sau bắt đầu khi việc trước vừa xong",
  rule="Làm việc ngắn trước, thời điểm xong việc là tổng thời gian các việc đã làm, cộng mọi thời điểm đó",
  vidu="các việc 4 1 3 làm theo thứ tự 1 3 4, các mốc xong là 1, 4 và 8, cộng được 13",
  muc="tổng thời điểm hoàn thành",
  yeu="Làm các việc theo thời gian tăng dần. Tính tổng thời điểm hoàn thành của mọi việc.",
  y="Sắp tăng rồi cộng các tổng tiền tố.")

b(id="xephop", cat="thamlam", level="nc", title="XẾP HỘP", tep="XEPHOP", io="dayk", tra="so",
  nghia={"n": "số món", "k": "sức chứa một hộp", "a": "khối lượng từng món"},
  src="""
def solve(n, k, a):
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if a[j] > a[m]:
                m = j
            j = j + 1
        a[i], a[m] = a[m], a[i]
        i = i + 1
    hop = []
    i = 0
    while i < n:
        da = 0
        h = 0
        while h < len(hop):
            if hop[h] + a[i] <= k:
                hop[h] = hop[h] + a[i]
                da = 1
                break
            h = h + 1
        if da == 0:
            hop.append(a[i])
        i = i + 1
    return len(hop)
""",
  sub40={"nmin": 2, "nmax": 10, "kmin": 6, "kmax": 20, "amin": 1, "amax": 5},
  sub60={"nmin": 2, "nmax": 100, "kmin": 6, "kmax": 100, "amin": 1, "amax": 5},
  mau=[{"n": 4, "k": 10, "a": [5, 5, 5, 5]}, {"n": 5, "k": 8, "a": [5, 4, 4, 3, 3]}, {"n": 3, "k": 9, "a": [4, 4, 4]}],
  viec="xếp món vào ít hộp nhất theo cách bỏ vào hộp vừa sớm nhất",
  chi="Món nặng được xét trước và mỗi món chỉ bỏ một lần",
  rule="Xét món nặng trước, bỏ vào hộp đầu tiên còn đủ chỗ, không hộp nào đủ thì mở hộp mới",
  vidu="bốn món nặng 5 với hộp chứa 10 thì cần 2 hộp",
  muc="số hộp cần dùng",
  yeu="Xếp các món vào hộp sức chứa k: món nặng trước, mỗi món vào hộp đầu tiên còn chỗ. Tính số hộp.",
  y="First-fit giảm dần.")

b(id="nhaydung", cat="thamlam", level="nc", title="NHẢY ĐÚNG Ô", tep="NHAYDUNG", io="day", tra="so",
  nghia={"n": "số ô", "a": "độ dài bước ghi trên từng ô"},
  src="""
def solve(n, a):
    i = 0
    d = 0
    while i < n - 1:
        i = i + a[i]
        d = d + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 4},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10},
  mau=[{"n": 3, "a": [1, 1, 1]}, {"n": 5, "a": [2, 3, 1, 1, 1]}, {"n": 4, "a": [1, 2, 1, 1]}],
  viec="nhảy theo số ghi trên ô cho đến ô cuối",
  chi="Mỗi ô ghi số bước phải nhảy và luôn nhảy được ít nhất một ô",
  rule="Đang ở một ô thì nhảy đúng số ô ghi trên đó, đếm số lần nhảy đến khi không còn trước ô cuối",
  vidu="các ô 1 1 1 thì nhảy hai lần là tới ô cuối",
  muc="số lần nhảy",
  yeu="Từ ô đầu, mỗi lần nhảy đúng a[i] ô. Đếm số lần nhảy đến khi ra khỏi đoạn đứng trước ô cuối.",
  y="Nhảy i = i + a[i] cho đến hết.")

# --- Lưới ---
b(id="demduong", cat="luoi", level="de", title="Ô CÓ SỐ", tep="OCOSO", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            if g[i][j] > 0:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9},
  sub60={"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 0, 2], [0, 3, 0], [4, 0, 5]]}, {"r": 3, "c": 3, "g": [[2, 0, 0], [0, 0, 1], [3, 4, 0]]}, {"r": 3, "c": 4, "g": [[1, 1, 0, 0], [0, 2, 0, 3], [0, 0, 4, 0]]}],
  viec="đếm ô có ghi số lớn hơn 0",
  chi="Ô ghi 0 là ô trống và không được đếm",
  rule="Đi hết các ô, ô nào lớn hơn 0 thì đếm thêm một",
  vidu="bảng có các số dương 1, 2, 3, 4 và 5 nên đếm được 5",
  muc="số ô lớn hơn 0",
  yeu="Đếm số ô có giá trị lớn hơn 0.",
  y="Đếm ô dương.")

b(id="cotmax", cat="luoi", level="de", title="CỘT ĐẬM", tep="COTDAM", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    m = 0
    j = 0
    while j < c:
        s = 0
        i = 0
        while i < r:
            s = s + g[i][j]
            i = i + 1
        if j == 0:
            m = s
        else:
            if s > m:
                m = s
        j = j + 1
    return m
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9},
  sub60={"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000},
  mau=[{"r": 3, "c": 3, "g": [[1, 4, 1], [2, 0, 1], [3, 1, 1]]}, {"r": 3, "c": 3, "g": [[2, 1, 5], [0, 1, 6], [1, 0, 7]]}, {"r": 3, "c": 4, "g": [[1, 2, 3, 1], [1, 1, 1, 1], [1, 0, 1, 2]]}],
  viec="tìm tổng lớn nhất của một cột",
  chi="Mỗi cột được cộng từ trên xuống dưới",
  rule="Cộng các ô trong từng cột rồi giữ tổng cột lớn nhất",
  vidu="ba cột có tổng 6, 5 và 3 nên kết quả là 6",
  muc="tổng lớn nhất của một cột",
  yeu="Tính tổng từng cột và in tổng lớn nhất.",
  y="Cộng theo cột rồi lấy max.")

b(id="haicheo", cat="luoi", level="de", title="HAI ĐƯỜNG CHÉO", tep="HAICHEO", io="luoi", tra="nhieu",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    s1 = 0
    s2 = 0
    i = 0
    m = r
    if c < m:
        m = c
    while i < m:
        s1 = s1 + g[i][i]
        s2 = s2 + g[i][c - 1 - i]
        i = i + 1
    return s1, s2
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9},
  sub60={"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[1, 2, 4], [0, 3, 1], [5, 1, 2]]}, {"r": 3, "c": 4, "g": [[1, 0, 2, 3], [4, 5, 0, 1], [2, 1, 6, 0]]}],
  viec="cộng đường chéo chính và đường chéo phụ",
  chi="Nếu bảng không vuông thì chỉ lấy đoạn chéo còn nằm trong bảng",
  rule="Cộng các ô có hai chỉ số bằng nhau, và cộng các ô đi từ góc phải hàng đầu chéo xuống",
  vidu="bảng 1 đến 9 có hai đường chéo đều bằng 15",
  muc="tổng chéo chính và tổng chéo phụ",
  yeu="In tổng đường chéo chính và tổng đường chéo phụ, theo số cột của bảng.",
  ra="In ra hai số trên một dòng: tổng chéo chính rồi đến tổng chéo phụ.",
  y="Cộng g[i][i] và g[i][c-1-i].")

b(id="demhang", cat="luoi", level="tb", title="HÀNG TĂNG", tep="HANGTANG", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        ok = 1
        j = 1
        while j < c:
            if g[i][j] <= g[i][j - 1]:
                ok = 0
            j = j + 1
        d = d + ok
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9},
  sub60={"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [1, 1, 2], [4, 5, 6]]}, {"r": 3, "c": 3, "g": [[1, 3, 2], [2, 4, 8], [1, 2, 2]]}, {"r": 2, "c": 3, "g": [[1, 2, 4], [3, 3, 3]]}],
  viec="đếm hàng tăng nghiêm từ trái sang phải",
  chi="Mỗi ô phải lớn hơn ô đứng ngay bên trái",
  rule="Một hàng được đếm khi mọi ô sau đều lớn hơn ô liền trước",
  vidu="hai hàng 1 2 3 và 4 5 6 tăng, hàng 1 1 2 không tăng, nên được 2",
  muc="số hàng tăng nghiêm",
  yeu="Đếm số hàng mà mỗi ô lớn hơn ô ngay bên trái nó.",
  y="Đếm hàng tăng chặt.")

b(id="omaxhang", cat="luoi", level="tb", title="Ô BẰNG ĐỈNH HÀNG", tep="DINHHANG", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        m = g[i][0]
        j = 1
        while j < c:
            if g[i][j] > m:
                m = g[i][j]
            j = j + 1
        j = 0
        while j < c:
            if g[i][j] == m:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9},
  sub60={"rmin": 2, "rmax": 80, "cmin": 2, "cmax": 80, "amin": 0, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 9], [1, 1, 1], [3, 0, 3]]}, {"r": 3, "c": 3, "g": [[1, 3, 3], [2, 2, 1], [4, 0, 5]]}, {"r": 2, "c": 3, "g": [[5, 1, 5], [2, 2, 0]]}],
  viec="đếm ô bằng số lớn nhất trên chính hàng của nó",
  chi="Mỗi hàng có một mốc riêng và có thể có nhiều ô bằng mốc",
  rule="Với từng hàng, tìm số lớn nhất rồi đếm mọi ô của hàng bằng số đó",
  vidu="hàng 1 2 9 có một ô bằng 9, hàng 1 1 1 có ba ô, hàng 3 0 3 có hai ô, cộng được 6",
  muc="số ô bằng đỉnh của hàng",
  yeu="Đếm số ô bằng giá trị lớn nhất trên hàng chứa ô đó.",
  y="Với mỗi hàng, đếm ô bằng max hàng.")

b(id="banco", cat="luoi", level="tb", title="Ô ĐEN", tep="ODEN", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    s = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            if (i + j) % 2 == 0:
                s = s + g[i][j]
            j = j + 1
        i = i + 1
    return s
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9},
  sub60={"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[1, 0, 2], [3, 4, 0], [5, 1, 6]]}, {"r": 2, "c": 4, "g": [[1, 2, 3, 4], [5, 6, 7, 8]]}],
  viec="cộng các ô có tổng hai chỉ số là số chẵn",
  chi="Chỉ số hàng và cột đều đếm từ 0",
  rule="Cộng ô khi chỉ số hàng cộng chỉ số cột chia hết cho 2",
  vidu="các ô 1, 3, 5, 7 và 9 cộng được 25",
  muc="tổng các ô ở vị trí chẵn",
  yeu="Tính tổng các ô mà chỉ số hàng cộng chỉ số cột là số chẵn. Chỉ số bắt đầu từ 0.",
  y="Cộng ô có i+j chẵn.")

b(id="vienmax", cat="luoi", level="nc", title="VIỀN LỚN", tep="VIENLON", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    m = g[0][0]
    i = 0
    while i < r:
        j = 0
        while j < c:
            if i == 0 or i == r - 1 or j == 0 or j == c - 1:
                if g[i][j] > m:
                    m = g[i][j]
            j = j + 1
        i = i + 1
    return m
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 9},
  sub60={"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 9, 5], [6, 7, 8]]}, {"r": 3, "c": 3, "g": [[5, 1, 2], [0, 9, 0], [3, 4, 7]]}, {"r": 3, "c": 4, "g": [[2, 2, 2, 6], [1, 8, 1, 1], [3, 3, 3, 4]]}],
  viec="tìm số lớn nhất nằm trên viền bảng",
  chi="Ô ở giữa, không chạm cạnh, không được xét",
  rule="Chỉ xét ô ở hàng đầu, hàng cuối, cột đầu hoặc cột cuối rồi giữ số lớn nhất",
  vidu="viền của bảng có số lớn nhất là 8, ô 9 nằm giữa nên không tính",
  muc="số lớn nhất trên viền",
  yeu="Tìm giá trị lớn nhất trong các ô thuộc hàng đầu, hàng cuối, cột đầu hoặc cột cuối.",
  y="Max trên biên.")

b(id="lechcheo", cat="luoi", level="nc", title="LỆCH CHÉO", tep="LECHCHEO", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    s1 = 0
    s2 = 0
    i = 0
    m = r
    if c < m:
        m = c
    while i < m:
        s1 = s1 + g[i][i]
        s2 = s2 + g[i][c - 1 - i]
        i = i + 1
    if s1 >= s2:
        return s1 - s2
    return s2 - s1
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9},
  sub60={"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 4], [0, 3, 1], [5, 1, 2]]}, {"r": 3, "c": 3, "g": [[2, 0, 1], [3, 5, 1], [4, 2, 6]]}, {"r": 3, "c": 4, "g": [[1, 0, 0, 4], [2, 3, 1, 0], [5, 0, 2, 1]]}],
  viec="tính độ lệch giữa hai đường chéo",
  chi="Độ lệch là hiệu của tổng lớn hơn và tổng nhỏ hơn",
  rule="Cộng hai đường chéo rồi lấy tổng lớn trừ tổng nhỏ",
  vidu="hai đường chéo bằng 6 và 12 nên lệch nhau 6",
  muc="độ lệch hai đường chéo",
  yeu="Tính hiệu không âm giữa tổng đường chéo chính và tổng đường chéo phụ.",
  y="Trị tuyệt đối của hiệu hai đường chéo.")

# --- Sắp xếp ---
b(id="demnho", cat="sapxep", level="de", title="NHỎ HƠN K", tep="NHOHONK", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "mốc so sánh", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    d = 0
    i = 0
    while i < n:
        if a[i] < k:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "kmin": 2, "kmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "k": 5, "a": [1, 5, 3, 8]}, {"n": 5, "k": 4, "a": [1, 2, 3, 4, 9]}, {"n": 3, "k": 6, "a": [2, 8, 5]}],
  viec="đếm số phần tử nhỏ hơn k",
  chi="Phần tử bằng k không được đếm",
  rule="Đi hết dãy, gặp số nhỏ hơn k thì đếm thêm một",
  vidu="dãy 1 5 3 8 với k bằng 5 thì 1 và 3 được đếm, được 2",
  muc="số phần tử nhỏ hơn k",
  yeu="Đếm số phần tử nhỏ hơn k.",
  y="Đếm a[i] < k.")

b(id="vitrimax", cat="sapxep", level="de", title="VỊ TRÍ LỚN", tep="VITRILON", io="day", tra="nhieu",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    m = 0
    i = 1
    while i < n:
        if a[i] > a[m]:
            m = i
        i = i + 1
    return a[m], m + 1
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 4, 2, 4]}, {"n": 4, "a": [3, 1, 9, 2]}, {"n": 3, "a": [6, 2, 5]}],
  viec="tìm số lớn nhất và vị trí đầu tiên của nó",
  chi="Nếu có nhiều số cùng lớn thì lấy vị trí đứng trước",
  rule="Đi từ trái sang phải, nhớ số lớn hơn số đang nhớ và vị trí của số đó",
  vidu="dãy 1 4 2 4 có số lớn 4 đứng đầu ở vị trí 2",
  muc="số lớn nhất và vị trí của nó",
  yeu="In số lớn nhất và vị trí đầu tiên của nó, vị trí đếm từ 1.",
  ra="In ra hai số trên một dòng: giá trị lớn nhất rồi đến vị trí.",
  y="Giữ chỉ số của phần tử lớn nhất đầu tiên.")

b(id="giamdan", cat="sapxep", level="de", title="XẾP GIẢM", tep="XEPGIAM", io="day", tra="hang",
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
        m = i
        j = i + 1
        while j < n:
            if b[j] > b[m]:
                m = j
            j = j + 1
        b[i], b[m] = b[m], b[i]
        i = i + 1
    return b
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "a": [1, 4, 2]}, {"n": 4, "a": [3, 1, 5, 2]}, {"n": 3, "a": [8, 7, 6]}],
  viec="xếp dãy từ lớn xuống nhỏ",
  chi="Dãy gốc được chép ra rồi mới đổi chỗ",
  rule="Lần lượt chọn số lớn nhất trong phần còn lại và đưa lên trước",
  vidu="dãy 1 4 2 xếp lại thành 4 2 1",
  muc="dãy xếp giảm dần",
  yeu="In dãy sau khi xếp các số từ lớn đến nhỏ.",
  y="Sắp chọn theo chiều giảm.")

b(id="trungvi", cat="sapxep", level="tb", title="SỐ GIỮA", tep="SOGIUA", io="day", tra="so",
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
        m = i
        j = i + 1
        while j < n:
            if b[j] < b[m]:
                m = j
            j = j + 1
        b[i], b[m] = b[m], b[i]
        i = i + 1
    return b[(n - 1) // 2]
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "a": [4, 1, 3]}, {"n": 5, "a": [8, 2, 5, 1, 6]}, {"n": 4, "a": [3, 1, 4, 2]}],
  viec="tìm số đứng giữa sau khi xếp tăng dần",
  chi="Với số phần tử lẻ thì lấy đúng ô giữa, với số chẵn thì lấy ô sát bên trái của giữa",
  rule="Xếp tăng dần rồi lấy số ở vị trí (n trừ 1) chia 2, vị trí đếm từ 0",
  vidu="dãy 4 1 3 xếp thành 1 3 4 nên số giữa là 3",
  muc="số đứng giữa của dãy đã xếp",
  yeu="Xếp dãy tăng dần và in phần tử ở vị trí (n - 1) chia nguyên cho 2, đếm từ 0.",
  y="Sắp tăng rồi lấy phần tử giữa trái.")

b(id="chendem", cat="sapxep", level="tb", title="ĐẾM KHI CHÈN", tep="DEMCHEN", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 1
    while i < n:
        j = i
        while j > 0:
            if a[j] < a[j - 1]:
                t = a[j]
                a[j] = a[j - 1]
                a[j - 1] = t
                d = d + 1
                j = j - 1
            else:
                j = 0
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "a": [3, 1, 2]}, {"n": 4, "a": [4, 3, 2, 1]}, {"n": 3, "a": [1, 3, 2]}],
  viec="đếm số lần đổi chỗ khi đưa từng số về đúng chỗ",
  chi="Mỗi số được đẩy lùi chừng nào còn nhỏ hơn số đứng trước",
  rule="Lần lượt lấy từng số, đổi với số đứng trước nếu nhỏ hơn, và đếm mỗi lần đổi",
  vidu="dãy 3 1 2 đổi hai lần thì thành dãy tăng",
  muc="số lần đổi chỗ",
  yeu="Đếm số lần đổi hai phần tử liền kề khi chèn từng phần tử vào phần đã xếp phía trước.",
  y="Đếm đổi chỗ của sắp xếp chèn.")

b(id="giatri", cat="sapxep", level="tb", title="NẰM GIỮA", tep="NAMGIUA", io="day", tra="so",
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
    d = 0
    i = 0
    while i < n:
        if a[i] > lo:
            if a[i] < hi:
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 3, 5, 3]}, {"n": 5, "a": [2, 8, 4, 9, 1]}, {"n": 3, "a": [4, 4, 1]}],
  viec="đếm số nằm chặt giữa số nhỏ nhất và số lớn nhất",
  chi="Chính số nhỏ nhất và số lớn nhất không được đếm",
  rule="Tìm số nhỏ nhất và số lớn nhất, rồi đếm số lớn hơn số nhỏ nhất và nhỏ hơn số lớn nhất",
  vidu="dãy 1 3 5 3 có nhỏ nhất 1 và lớn nhất 5, hai số 3 nằm giữa nên được 2",
  muc="số phần tử nằm giữa min và max",
  yeu="Đếm số phần tử lớn hơn phần tử nhỏ nhất và nhỏ hơn phần tử lớn nhất.",
  y="Đếm giá trị trong khoảng mở (min, max).")

b(id="timnp", cat="sapxep", level="nc", title="TÌM SAU KHI XẾP", tep="TIMXEP", io="dayk", tra="so", cho_am=True,
  nghia={"n": "số phần tử", "k": "số cần tìm", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    b = []
    i = 0
    while i < n:
        b.append(a[i])
        i = i + 1
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if b[j] < b[m]:
                m = j
            j = j + 1
        b[i], b[m] = b[m], b[i]
        i = i + 1
    lo = 0
    hi = n - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if b[mid] == k:
            return mid + 1
        if b[mid] < k:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 300, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 3, "k": 3, "a": [4, 1, 3]}, {"n": 4, "k": 8, "a": [8, 2, 5, 1]}, {"n": 3, "k": 2, "a": [2, 9, 4]}],
  viec="xếp dãy tăng dần rồi tìm vị trí của k",
  chi="Vị trí đếm từ 1 trên dãy đã xếp, không có k thì in -1",
  rule="Xếp tăng dần, rồi mỗi lần nhìn ô giữa: nhỏ hơn k thì tìm nửa phải, lớn hơn thì tìm nửa trái",
  vidu="dãy 4 1 3 xếp thành 1 3 4, số 3 đứng ở vị trí 2",
  muc="vị trí của k sau khi xếp, hoặc -1",
  yeu="Xếp dãy tăng dần rồi tìm vị trí của k, đếm từ 1. Nếu không có thì in -1.",
  y="Sắp chọn rồi tìm nhị phân.")

b(id="minphai", cat="sapxep", level="nc", title="MỐC TỪ PHẢI", tep="MOCPHAI", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    m = a[n - 1]
    i = n - 1
    while i >= 0:
        if i == n - 1 or a[i] < m:
            m = a[i]
            d = d + 1
        i = i - 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [8, 6, 4, 2, 1]}, {"n": 5, "a": [5, 1, 4, 2, 3]}, {"n": 4, "a": [3, 1, 4, 2]}],
  viec="đếm mốc nhỏ mới khi nhìn từ phải sang trái",
  chi="Số cuối cùng luôn là một mốc",
  rule="Đi từ cuối về đầu, gặp số nhỏ hơn mọi số đã gặp ở bên phải thì đếm",
  vidu="dãy 8 6 4 2 1 nhìn từ phải chỉ có mốc 1 nên được 1",
  muc="số mốc nhỏ khi quét từ phải",
  yeu="Đếm số phần tử nhỏ hơn mọi phần tử đứng bên phải nó, kể cả phần tử cuối.",
  y="Quét từ phải và đếm kỷ lục nhỏ.")

# --- Trò chơi ---
b(id="diemso", cat="trochoi", level="de", title="ĐIỂM BÓNG", tep="DIEMBONG", io="hai", tra="so",
  nghia={"w": "số trận thắng", "d": "số trận hòa"},
  src="""
def solve(w, d):
    s = d
    i = 1
    while i <= w:
        s = s + i
        i = i + 1
    return s
""",
  sub40={"wmin": 0, "wmax": 12, "dmin": 0, "dmax": 12},
  sub60={"wmin": 0, "wmax": 1000000, "dmin": 0, "dmax": 1000000},
  mau=[{"w": 4, "d": 1}, {"w": 5, "d": 2}, {"w": 2, "d": 3}],
  viec="tính điểm khi trận thắng được cộng dồn",
  chi="Trận thắng thứ nhất được 1 điểm rồi tăng dần",
  rule="Cộng 1, 2, 3 cho đến hết số trận thắng, sau đó cộng thêm số trận hòa",
  vidu="thắng 4 và hòa 1 thì được 11 điểm",
  muc="tổng điểm của đội",
  yeu="Trận thắng thứ i được i điểm. Mỗi trận hòa được 1 điểm. Tính tổng điểm.",
  y="Tổng 1 đến w rồi cộng d.")

b(id="xucxac", cat="trochoi", level="de", title="XÚC XẮC", tep="XUCXAC", io="mot", tra="so",
  nghia={"m": "tổng điểm cần đạt"},
  src="""
def solve(m):
    s = 0
    d = 0
    f = 1
    while s < m:
        s = s + f
        d = d + 1
        f = f + 1
        if f == 7:
            f = 1
    return d
""",
  sub40={"mmin": 2, "mmax": 40},
  sub60={"mmin": 2, "mmax": 1000000},
  mau=[{"m": 10}, {"m": 3}, {"m": 7}],
  viec="đếm số lần tung đến khi tổng điểm không còn nhỏ hơn m",
  chi="Các mặt lần lượt là 1, 2, 3, 4, 5, 6 rồi quay lại 1",
  rule="Cộng mặt hiện tại vào tổng, tăng số lần tung, mặt kế tiếp tăng một và quay về 1 sau mặt 6",
  vidu="đến tổng 10 thì các mặt 1, 2, 3, 4 cộng đủ, hết 4 lần",
  muc="số lần tung",
  yeu="Cộng lần lượt các mặt 1, 2, 3, 4, 5, 6, 1, 2, ... Đếm số lần tung đến khi tổng không nhỏ hơn m.",
  y="Cộng mặt xoay vòng đến khi đủ m.")

b(id="doanso", cat="trochoi", level="de", title="ĐOÁN SỐ", tep="DOANSO", io="hai", tra="so",
  nghia={"n": "cận trên của đoạn", "x": "số bí mật"},
  src="""
def solve(n, x):
    lo = 1
    hi = n
    d = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        d = d + 1
        if mid == x:
            return d
        if mid < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return d
""",
  sub40={"nmin": 10, "nmax": 100, "xmin": 1, "xmax": 100},
  sub60={"nmin": 10, "nmax": 1000000, "xmin": 1, "xmax": 1000000},
  mau=[{"n": 20, "x": 3}, {"n": 30, "x": 8}, {"n": 16, "x": 9}],
  viec="đếm số lần đoán khi luôn đoán ở giữa đoạn còn lại",
  chi="Số bí mật nằm trong các số từ 1 đến n",
  rule="Mỗi lần đoán số ở giữa đoạn đang xét, đoạn thu về phía còn chứa số bí mật",
  vidu="đoạn 1 đến 20 tìm số 3 thì cần 4 lần đoán",
  muc="số lần đoán",
  yeu="Đếm số lần chọn số ở giữa đoạn để tìm đúng x trong các số từ 1 đến n.",
  y="Đếm bước tìm nhị phân trên đoạn 1 đến n.",
  gen_js="""function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var x = rng.int(1, n);
  return { n: n, x: x };
}""",
  check_js="""function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.x, 1, obj.n);
}""")

b(id="trudan", cat="trochoi", level="tb", title="TRỪ DẦN", tep="TRUDAN", io="hai", tra="so",
  nghia={"a": "số thứ nhất", "b": "số thứ hai"},
  src="""
def solve(a, b):
    d = 0
    while a > 0 and b > 0:
        if a > b:
            a = a - b
        else:
            b = b - a
        d = d + 1
    return d
""",
  sub40={"amin": 2, "amax": 40, "bmin": 2, "bmax": 40},
  sub60={"amin": 2, "amax": 1000000, "bmin": 2, "bmax": 1000000},
  mau=[{"a": 15, "b": 25}, {"a": 12, "b": 8}, {"a": 9, "b": 6}],
  viec="đếm số lần trừ số nhỏ khỏi số lớn",
  chi="Mỗi lượt thay số lớn hơn bằng hiệu của hai số",
  rule="Khi cả hai còn dương, lấy số lớn trừ số nhỏ và đếm một lượt, hai số bằng nhau thì trừ về 0",
  vidu="cặp 15 và 25 phải trừ 4 lần thì một số về 0",
  muc="số lần trừ",
  yeu="Lặp lại: trừ số nhỏ hơn khỏi số lớn hơn. Đếm số lần cho đến khi một số về 0.",
  y="Đếm bước Euclid bằng phép trừ.")

b(id="oantuti", cat="trochoi", level="tb", title="OẲN TÙ TÌ", tep="OANTUTI", io="hai_xau", tra="yn",
  alpha="bok",
  nghia={"s": "lượt của bạn thứ nhất", "t": "lượt của bạn thứ hai"},
  src="""
def solve(s, t):
    x = s[0]
    y = t[0]
    if x == "b" and y == "o":
        return True
    if x == "o" and y == "k":
        return True
    if x == "k" and y == "b":
        return True
    return False
""",
  sub40={"lmin": 1, "lmax": 4, "l2min": 1, "l2max": 4},
  sub60={"lmin": 1, "lmax": 8, "l2min": 1, "l2max": 8},
  mau=[{"s": "bo", "t": "oa"}, {"s": "kb", "t": "oo"}, {"s": "ok", "t": "kk"}],
  viec="xem lượt đầu của bạn thứ nhất có thắng bạn thứ hai",
  chi="Chỉ nhìn chữ đầu: b là búa, o là bao, k là kéo",
  rule="Búa thắng bao, bao thắng kéo, kéo thắng búa, đúng một trong ba thế thì in YES",
  vidu="chữ đầu b gặp chữ đầu o thì búa thắng bao nên in YES",
  muc="YES nếu người thứ nhất thắng, NO nếu không thắng",
  yeu="Chỉ xét ký tự đầu. In YES nếu b thắng o, o thắng k hoặc k thắng b. Các trường hợp khác in NO.",
  y="Ba luật thắng của oẳn tù tì.")

b(id="botnua", cat="trochoi", level="tb", title="BỚT MỘT NỬA", tep="BOTNUA", io="mot", tra="so",
  nghia={"n": "số viên lúc đầu"},
  src="""
def solve(n):
    d = 0
    while n > 0:
        if n % 2 == 0:
            n = n // 2
        else:
            n = n - 1
        d = d + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 40},
  sub60={"nmin": 2, "nmax": 1000000},
  mau=[{"n": 10}, {"n": 6}, {"n": 7}],
  viec="đếm số lượt lấy viên đến khi hết",
  chi="Số chẵn thì lấy một nửa, số lẻ thì lấy một viên",
  rule="Còn viên thì đếm một lượt: số chẵn chia đôi, số lẻ bớt một",
  vidu="từ 10 đi qua 5, 4, 2, 1 rồi 0, hết 5 lượt",
  muc="số lượt lấy viên",
  yeu="Khi n chẵn thì thay n bằng một nửa, khi n lẻ thì bớt 1. Đếm số lần cho đến khi n về 0.",
  y="Chẵn thì chia đôi, lẻ thì trừ 1.")

b(id="layk", cat="trochoi", level="nc", title="LẤY NHIỀU VIÊN", tep="LAYNHIEU", io="hai", tra="yn",
  nghia={"n": "số viên", "k": "số viên nhiều nhất được lấy trong một lượt"},
  src="""
def solve(n, k):
    win = []
    i = 0
    while i <= n:
        win.append(0)
        i = i + 1
    i = 1
    while i <= n:
        j = 1
        while j <= k:
            if j <= i:
                if win[i - j] == 0:
                    win[i] = 1
            j = j + 1
        i = i + 1
    if win[n] == 1:
        return True
    return False
""",
  sub40={"nmin": 2, "nmax": 30, "kmin": 1, "kmax": 5},
  sub60={"nmin": 2, "nmax": 2000, "kmin": 1, "kmax": 10},
  mau=[{"n": 4, "k": 2}, {"n": 3, "k": 2}, {"n": 5, "k": 3}],
  viec="xem người đi trước có cách lấy để thắng",
  chi="Mỗi lượt lấy từ 1 đến k viên, ai lấy viên cuối thì thắng",
  rule="Một số viên là thắng nếu lấy được một số viên để đối phương rơi vào thế thua",
  vidu="4 viên và mỗi lượt lấy tối đa 2 thì người đi trước thắng",
  muc="YES nếu người đi trước thắng, NO nếu người đi trước thua",
  yeu="Hai người lần lượt lấy 1 đến k viên. Ai lấy viên cuối thắng. In YES nếu người đi trước có cách thắng.",
  y="Quy hoạch: thắng nếu có nước đi sang thế thua.")

b(id="hangba", cat="trochoi", level="nc", title="BA Ô HÀNG", tep="BAOHANG", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô, 1 là quân của mình"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        j = 0
        while j + 2 < c:
            if g[i][j] == 1:
                if g[i][j + 1] == 1:
                    if g[i][j + 2] == 1:
                        d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 5, "cmin": 3, "cmax": 6, "amin": 0, "amax": 1},
  sub60={"rmin": 2, "rmax": 40, "cmin": 3, "cmax": 40, "amin": 0, "amax": 1},
  mau=[{"r": 3, "c": 4, "g": [[1, 1, 1, 0], [0, 1, 1, 1], [1, 0, 1, 0]]}, {"r": 3, "c": 5, "g": [[1, 1, 1, 1, 0], [0, 1, 1, 1, 1], [1, 0, 0, 0, 1]]}, {"r": 2, "c": 4, "g": [[1, 1, 1, 1], [0, 0, 1, 1]]}],
  viec="đếm các đoạn ba ô 1 nằm ngang",
  chi="Đoạn đếm theo từng cửa sổ ba ô liên tiếp trên cùng một hàng",
  rule="Trên mỗi hàng, mỗi chỗ có đúng ba ô liên tiếp đều bằng 1 thì đếm một đoạn",
  vidu="hàng 1 1 1 0 có một đoạn và hàng 0 1 1 1 có một đoạn, cộng được 2",
  muc="số đoạn ba ô 1 nằm ngang",
  yeu="Đếm số bộ ba ô liên tiếp trên cùng một hàng mà cả ba ô đều bằng 1.",
  y="Đếm cửa sổ ngang ba ô bằng 1.")
