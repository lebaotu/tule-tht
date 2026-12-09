"""Đợt 7 — 96 bài gốc, stt 384–479. Mỗi hàm là một thuật toán riêng."""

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
    stt = 384 + len(BAI)
    try:
        sk.cau_chuyen(stt, kw)
    except sk.LoiBai as e:
        raise RuntimeError(kw["id"] + " stt %s: %s" % (stt, e))
    BAI.append(kw)


# --- Số học ---
b(id="lonhoncuoi", cat="sohoc", level="de", title="LỚN HƠN CHỮ CUỐI", tep="LONCUOI", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    cuoi = n % 10
    dem = 0
    n = n // 10
    while n > 0:
        if n % 10 > cuoi:
            dem = dem + 1
        n = n // 10
    return dem
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 7394}],
  viec="đếm chữ số lớn hơn chữ số cuối",
  chi="Chữ số cuối đứng ở hàng đơn vị và không tự so với mình",
  rule="Giữ chữ số hàng đơn vị, rồi đếm các chữ số bên trái nào lớn hơn chữ đó",
  vidu="số 3142 có chữ cuối 2, hai chữ 4 và 3 đều lớn hơn",
  muc="số chữ số bên trái lớn hơn chữ số cuối",
  yeu="Đếm có bao nhiêu chữ số của n, trừ chữ số cuối, lớn hơn chữ số cuối.",
  y="So từng chữ bên trái với chữ hàng đơn vị.")

b(id="tangchu", cat="sohoc", level="de", title="TĂNG MỖI CHỮ", tep="TANGCHU", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    m = 0
    p = 1
    while n > 0:
        d = n % 10
        if d < 9:
            d = d + 1
        m = m + d * p
        p = p * 10
        n = n // 10
    return m
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 1608}],
  viec="tăng mỗi chữ số thêm một đơn vị",
  chi="Chữ số 9 giữ nguyên vì không còn chữ nào lớn hơn",
  rule="Xét từng chữ số, chữ nhỏ hơn 9 thì tăng thêm 1, chữ 9 giữ nguyên, ghép lại thành số mới",
  vidu="số 3142 đổi thành 4253",
  muc="số mới sau khi tăng từng chữ số",
  yeu="Tăng mỗi chữ số của n thêm 1. Chữ số 9 giữ nguyên. Ghép lại thành một số.",
  y="Cộng 1 vào từng chữ khác 9 rồi ghép.")

b(id="haipt", cat="sohoc", level="de", title="HAI PHÍA SỐ NĂM", tep="HAIPT", io="mot", tra="nhieu",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    lon = 0
    be = 0
    while n > 0:
        d = n % 10
        if d > 5:
            lon = lon + 1
        if d < 5:
            be = be + 1
        n = n // 10
    return lon, be
""",
  sub40={"nmin": 10, "nmax": 999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 5826}, {"n": 7381}, {"n": 2469}],
  ra="In ra hai số trên một dòng: số chữ lớn hơn 5 rồi số chữ nhỏ hơn 5.",
  viec="đếm chữ lớn hơn 5 và chữ nhỏ hơn 5",
  chi="Chữ số 5 không thuộc về phía nào",
  rule="Đếm riêng chữ số lớn hơn 5 và chữ số nhỏ hơn 5, bỏ qua chữ 5, in hai số đếm",
  vidu="số 5826 có hai chữ lớn hơn 5 và một chữ nhỏ hơn 5",
  muc="số chữ lớn hơn 5 và số chữ nhỏ hơn 5",
  yeu="Đếm số chữ số lớn hơn 5 và số chữ số nhỏ hơn 5. Chữ số 5 không tính. In hai số đếm trên một dòng.",
  y="Một lượt đếm hai phía của chữ 5.")

b(id="chutang", cat="sohoc", level="tb", title="CHỮ TĂNG DẦN", tep="TANGCHUS", io="mot", tra="yn",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = str(n)
    i = 1
    while i < len(s):
        if s[i] <= s[i - 1]:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 139}, {"n": 132}, {"n": 246}],
  viec="xem các chữ số có tăng nghiêm ngặt không",
  chi="Đọc các chữ từ trái sang phải, chữ sau phải lớn hơn chữ trước",
  rule="So từng chữ với chữ đứng ngay trước nó, gặp chữ không lớn hơn thì in NO, hết số thì in YES",
  vidu="số 139 có 1 rồi 3 rồi 9 nên in YES",
  muc="YES nếu các chữ số tăng nghiêm ngặt từ trái sang phải, NO nếu không",
  yeu="Cho biết các chữ số của n, đọc từ trái sang phải, có tăng nghiêm ngặt hay không.",
  y="So từng chữ với chữ liền trước.")

b(id="lechlien", cat="sohoc", level="tb", title="LỆCH CHỮ LIỀN", tep="LECHLIEN", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = str(n)
    i = 1
    t = 0
    while i < len(s):
        a = int(s[i - 1])
        b = int(s[i])
        if a > b:
            t = t + (a - b)
        else:
            t = t + (b - a)
        i = i + 1
    return t
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 190}],
  viec="cộng độ lệch của các cặp chữ liền",
  chi="Mỗi cặp chữ đứng cạnh nhau góp một độ lệch",
  rule="Lấy hiệu của từng cặp chữ liền nhau, bỏ dấu, rồi cộng các hiệu đó",
  vidu="số 3142 có các lệch 2, 3 và 2 nên tổng là 7",
  muc="tổng độ lệch của các cặp chữ số liền nhau",
  yeu="Cộng các hiệu, lấy số lớn trừ số nhỏ, của từng cặp chữ số đứng cạnh nhau.",
  y="Cộng trị tuyệt đối của hiệu hai chữ liền.")

b(id="csle", cat="sohoc", level="tb", title="VỊ TRÍ CHỮ LẺ", tep="CHULE", io="mot", tra="hang",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = str(n)
    out = []
    i = 0
    while i < len(s):
        d = int(s[i])
        if d % 2 == 1:
            out.append(i + 1)
        i = i + 1
    return out
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 2581}, {"n": 135}],
  ra="In các vị trí trên một dòng, vị trí tính từ 1 ở bên trái. Nếu không có chữ lẻ thì để dòng trống.",
  viec="liệt kê vị trí các chữ số lẻ",
  chi="Vị trí đếm từ 1, chữ bên trái nhất là vị trí 1",
  rule="Đọc từ trái sang phải, chữ số lẻ thì ghi vị trí của nó, giữ đúng thứ tự",
  vidu="số 3142 có chữ lẻ ở vị trí 1 và 2",
  muc="các vị trí của chữ số lẻ, tính từ trái bắt đầu bằng 1",
  yeu="Liệt kê vị trí các chữ số lẻ của n, tính từ trái sang phải và bắt đầu bằng 1.",
  y="Ghi vị trí 1-based của từng chữ lẻ.")

b(id="uocntmax", cat="sohoc", level="nc", title="THỪA SỐ LỚN", tep="UOCPTMAX", io="mot", tra="so",
  nghia={"n": "số tự nhiên lớn hơn 1"},
  src="""
def solve(n):
    ans = n
    p = 2
    while p * p <= n:
        if n % p == 0:
            ans = p
            while n % p == 0:
                n = n // p
        p = p + 1
    if n > 1:
        ans = n
    return ans
""",
  sub40={"nmin": 6, "nmax": 500},
  sub60={"nmin": 6, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 30}, {"n": 45}],
  viec="tìm thừa số nguyên tố lớn nhất",
  chi="Thừa số nguyên tố là số nguyên tố chia hết n",
  rule="Chia dần n cho các số từ 2 trở đi, nhớ số chia được, số lớn nhất còn lại chính là kết quả",
  vidu="số 12 bằng 2 nhân 2 nhân 3 nên thừa số lớn nhất là 3",
  muc="thừa số nguyên tố lớn nhất của n",
  yeu="Tìm thừa số nguyên tố lớn nhất của n.",
  y="Chia dần và giữ thừa số lớn nhất.")

b(id="boccs", cat="sohoc", level="nc", title="BỎ HAI ĐẦU SỐ", tep="BOCCS", io="mot", tra="xau",
  nghia={"n": "số tự nhiên có ít nhất ba chữ số"},
  src="""
def solve(n):
    s = str(n)
    return s[1:len(s) - 1]
""",
  sub40={"nmin": 100, "nmax": 9999},
  sub60={"nmin": 100, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 1705}],
  ra="In phần chữ số còn lại, không có dấu cách.",
  viec="bỏ chữ số đầu và chữ số cuối",
  chi="Chỉ giữ các chữ số nằm ở giữa",
  rule="Xóa chữ bên trái nhất và chữ bên phải nhất, in đúng các chữ còn lại theo thứ tự cũ",
  vidu="số 3142 bỏ hai đầu còn 14",
  muc="xâu gồm các chữ số ở giữa",
  yeu="Bỏ chữ số đầu tiên và chữ số cuối cùng của n. In các chữ số còn lại theo đúng thứ tự.",
  y="Cắt chữ đầu và chữ cuối.")

# --- Chia hết ---
b(id="boikhong", cat="chiahet", level="de", title="BỘI TRỪ NHÓM", tep="BOIKHONG", io="ba", tra="so",
  nghia={"n": "mốc cuối", "k": "bội cần đếm", "m": "bội cần loại"},
  src="""
def solve(n, k, m):
    d = 0
    i = 1
    while i <= n:
        if i % k == 0:
            if i % m != 0:
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 8, "nmax": 80, "kmin": 2, "kmax": 12, "mmin": 2, "mmax": 12},
  sub60={"nmin": 8, "nmax": 1000000, "kmin": 2, "kmax": 30, "mmin": 2, "mmax": 30},
  mau=[{"n": 24, "k": 3, "m": 4}, {"n": 20, "k": 3, "m": 5}, {"n": 18, "k": 2, "m": 6}],
  viec="đếm số chia hết cho k nhưng không chia hết cho m",
  chi="Số phải nằm từ 1 đến n",
  rule="Đi từ 1 đến n, gặp số chia hết cho k thì xem tiếp, nếu không chia hết cho m thì đếm",
  vidu="từ 1 đến 24 có 6 số chia hết cho 3 mà không chia hết cho 4",
  muc="số lượng số từ 1 đến n chia hết cho k và không chia hết cho m",
  yeu="Đếm các số từ 1 đến n chia hết cho k nhưng không chia hết cho m.",
  y="Đếm i chia hết cho k và không chia hết cho m.")

b(id="tongle", cat="chiahet", level="de", title="TỔNG PHẦN LẺ", tep="TONGLE", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    hai = 2
    s = 0
    i = 1
    while i <= n:
        x = i
        while x % hai == 0:
            x = x // hai
        s = s + x
        i = i + 1
    return s
""",
  sub40={"nmin": 4, "nmax": 80},
  sub60={"nmin": 4, "nmax": 100000},
  mau=[{"n": 8}, {"n": 10}, {"n": 6}],
  viec="cộng phần lẻ còn lại của từng số",
  chi="Cứ chia hết cho 2 thì bỏ bớt một thừa số 2",
  rule="Với mỗi số từ 1 đến n, chia đôi chừng nào còn chẵn, rồi cộng số lẻ còn lại",
  vidu="từ 1 đến 8 các phần lẻ là 1 1 3 1 5 3 7 1, tổng 22",
  muc="tổng phần lẻ của mọi số từ 1 đến n",
  yeu="Với mỗi số từ 1 đến n, chia cho 2 cho đến khi ra số lẻ. Cộng các số lẻ đó.",
  y="Bỏ hết thừa số 2 của từng số rồi cộng.")

b(id="demuocden", cat="chiahet", level="de", title="ƯỚC KHÔNG VƯỢT", tep="UOCDEM", io="hai", tra="so",
  nghia={"n": "số cần lấy ước", "k": "mốc lớn nhất của ước"},
  src="""
def solve(n, k):
    d = 0
    i = 1
    while i <= k:
        if n % i == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 6, "nmax": 200, "kmin": 2, "kmax": 40},
  sub60={"nmin": 6, "nmax": 1000000, "kmin": 2, "kmax": 1000000},
  mau=[{"n": 12, "k": 5}, {"n": 30, "k": 7}, {"n": 18, "k": 9}],
  viec="đếm ước của n mà không vượt quá k",
  chi="Chỉ những ước từ 1 đến k mới được tính",
  rule="Đi từ 1 đến k, gặp số chia hết n thì đếm thêm một",
  vidu="các ước của 12 không vượt 5 là 1, 2, 3 và 4 nên đếm được 4",
  muc="số ước dương của n không vượt quá k",
  yeu="Đếm số ước dương của n mà không lớn hơn k.",
  y="Đếm i từ 1 đến k nếu i chia hết n.")

b(id="tichuocle", cat="chiahet", level="tb", title="TÍCH ƯỚC LẺ", tep="TICHUOCL", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    t = 1
    i = 1
    while i <= n:
        if n % i == 0:
            if i % 2 == 1:
                t = t * i
        i = i + 1
    return t
""",
  sub40={"nmin": 6, "nmax": 40},
  sub60={"nmin": 6, "nmax": 80},
  mau=[{"n": 15}, {"n": 21}, {"n": 9}],
  viec="nhân các ước lẻ của n",
  chi="Ước chẵn bị bỏ qua, không đưa vào phép nhân",
  rule="Xét mọi số từ 1 đến n, ước nào lẻ thì nhân vào kết quả",
  vidu="số 15 có ước lẻ 1, 3, 5 và 15, tích là 225",
  muc="tích các ước dương lẻ của n",
  yeu="Tính tích các ước dương lẻ của n.",
  y="Nhân các ước lẻ.")

b(id="lechuoc", cat="chiahet", level="tb", title="KHE ƯỚC NHỎ", tep="LECHUOC", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    truoc = 1
    hep = n
    i = 2
    while i <= n:
        if n % i == 0:
            khe = i - truoc
            if khe < hep:
                hep = khe
            truoc = i
        i = i + 1
    return hep
""",
  sub40={"nmin": 6, "nmax": 80},
  sub60={"nmin": 6, "nmax": 20000},
  mau=[{"n": 15}, {"n": 25}, {"n": 12}],
  viec="tìm khoảng cách nhỏ nhất giữa hai ước liền",
  chi="Các ước được xếp từ nhỏ đến lớn, kể cả 1 và chính n",
  rule="Lấy lần lượt các ước, trừ ước vừa gặp cho ước đứng ngay trước, giữ hiệu nhỏ nhất",
  vidu="ước của 15 là 1, 3, 5 và 15, khe nhỏ nhất là 2",
  muc="hiệu nhỏ nhất giữa hai ước dương đứng liền",
  yeu="Tìm hiệu nhỏ nhất giữa hai ước dương đứng liền nhau của n, khi các ước được xếp tăng dần.",
  y="Giữ khe nhỏ nhất giữa các ước liên tiếp.")

b(id="buocchia", cat="chiahet", level="tb", title="CHIA HẾT DẦN", tep="BUOCCHIA", io="hai", tra="so",
  nghia={"n": "số ban đầu", "k": "số dùng để chia"},
  src="""
def solve(n, k):
    d = 0
    while n % k == 0:
        n = n // k
        d = d + 1
    return d
""",
  sub40={"nmin": 6, "nmax": 500, "kmin": 2, "kmax": 9},
  sub60={"nmin": 6, "nmax": 1000000, "kmin": 2, "kmax": 20},
  mau=[{"n": 81, "k": 3}, {"n": 64, "k": 4}, {"n": 48, "k": 4}],
  viec="đếm số lần chia hết cho k",
  chi="Mỗi lần chia được thì tiếp tục với thương",
  rule="Còn chia hết cho k thì chia và đếm một lần, dừng khi không còn chia hết",
  vidu="81 chia cho 3 đi qua 27, 9, 3 rồi 1, hết 4 lần",
  muc="số lần chia n cho k cho đến khi không còn chia hết",
  yeu="Còn chia hết cho k thì thay n bằng thương và đếm một lần. In số lần chia được.",
  y="Chia cho k chừng nào còn chia hết.")

b(id="tongnt", cat="chiahet", level="nc", title="TỔNG THỪA SỐ", tep="TONGNT", io="mot", tra="so",
  nghia={"n": "số tự nhiên lớn hơn 1"},
  src="""
def solve(n):
    s = 0
    p = 2
    while p * p <= n:
        if n % p == 0:
            s = s + p
            while n % p == 0:
                n = n // p
        p = p + 1
    if n > 1:
        s = s + n
    return s
""",
  sub40={"nmin": 6, "nmax": 500},
  sub60={"nmin": 6, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 30}, {"n": 20}],
  viec="cộng các thừa số nguyên tố khác nhau",
  chi="Thừa số lặp chỉ được cộng một lần",
  rule="Tách n thành các thừa số nguyên tố, mỗi số khác nhau chỉ cộng một lần",
  vidu="số 12 có thừa số khác nhau 2 và 3, tổng là 5",
  muc="tổng các thừa số nguyên tố khác nhau của n",
  yeu="Tính tổng các thừa số nguyên tố khác nhau của n. Thừa số lặp chỉ tính một lần.",
  y="Cộng mỗi thừa số nguyên tố đúng một lần.")

b(id="boiday", cat="chiahet", level="nc", title="BỘI CỦA CẢ ĐOẠN", tep="BOIDAY", io="hai", tra="so",
  nghia={"a": "đầu đoạn", "b": "cuối đoạn"},
  src="""
def solve(a, b):
    m = a
    x = a + 1
    while x <= b:
        u = m
        v = x
        while v > 0:
            r = u % v
            u = v
            v = r
        m = (m // u) * x
        x = x + 1
    return m
""",
  sub40={"amin": 2, "amax": 8, "bmin": 2, "bmax": 12},
  sub60={"amin": 2, "amax": 12, "bmin": 2, "bmax": 22},
  mau=[{"a": 3, "b": 6}, {"a": 4, "b": 8}, {"a": 5, "b": 9}],
  gen_js=GEN_PR, check_js=CHK_PR,
  viec="tìm bội chung nhỏ nhất của cả một đoạn số",
  chi="Đoạn gồm mọi số nguyên từ a đến b",
  rule="Ghép dần từng số trong đoạn, giữ bội chung nhỏ nhất của các số đã ghép",
  vidu="từ 3 đến 6 thì bội chung nhỏ nhất là 60",
  muc="bội chung nhỏ nhất của mọi số từ a đến b",
  yeu="Tìm bội chung dương nhỏ nhất của tất cả các số nguyên từ a đến b. Biết a không lớn hơn b.",
  y="Lần lượt lấy bội chung với từng số trong đoạn.")

# --- Tính toán đời sống ---
b(id="xebus", cat="doisong", level="de", title="TIỀN XE BUÝT", tep="XEBUS", io="ba", tra="so",
  nghia={"n": "số cây số đi", "p": "tiền cây số đầu", "q": "tiền mỗi cây số sau"},
  src="""
def solve(n, p, q):
    t = 0
    i = 1
    while i <= n:
        if i % 5 != 0:
            if i == 1:
                t = t + p
            else:
                t = t + q
        i = i + 1
    return t
""",
  sub40={"nmin": 2, "nmax": 40, "pmin": 2, "pmax": 30, "qmin": 1, "qmax": 15},
  sub60={"nmin": 2, "nmax": 1000000, "pmin": 2, "pmax": 100, "qmin": 1, "qmax": 50},
  mau=[{"n": 6, "p": 10, "q": 3}, {"n": 4, "p": 8, "q": 2}, {"n": 8, "p": 5, "q": 2}],
  viec="tính tiền xe buýt theo từng cây số",
  chi="Cây số thứ 5, 10, 15 được đi miễn phí",
  rule="Cây số đầu tính giá p, các cây sau tính giá q, riêng cây chia hết cho 5 thì không tính tiền",
  vidu="đi 6 cây, cây đầu 10 và các cây 2, 3, 4, 6 giá 3, cây 5 miễn phí, hết 22",
  muc="số tiền phải trả",
  yeu="Tính tiền đi n cây số. Cây đầu giá p, mỗi cây sau giá q. Cây nào chia hết cho 5 thì miễn phí.",
  y="Cộng p cho cây đầu, q cho cây sau, bỏ cây chia hết cho 5.")

b(id="luonggio", cat="doisong", level="de", title="LƯƠNG THEO GIỜ", tep="LUONGGIO", io="hai", tra="nhieu",
  nghia={"h": "số giờ làm", "a": "tiền một giờ thường"},
  src="""
def solve(h, a):
    thuong = 0
    bonus = 0
    i = 1
    while i <= h:
        if i % 3 == 0:
            bonus = bonus + a + a
        else:
            thuong = thuong + a
        i = i + 1
    return thuong, bonus
""",
  sub40={"hmin": 2, "hmax": 30, "amin": 2, "amax": 20},
  sub60={"hmin": 2, "hmax": 1000000, "amin": 2, "amax": 100},
  mau=[{"h": 4, "a": 5}, {"h": 5, "a": 4}, {"h": 6, "a": 3}],
  ra="In ra hai số trên một dòng: tiền giờ thường rồi tiền giờ thưởng.",
  viec="tách tiền giờ thường và tiền giờ thưởng",
  chi="Giờ chia hết cho 3 được trả gấp đôi và tính vào phần thưởng",
  rule="Giờ không chia hết cho 3 cộng a vào tiền thường, giờ chia hết cho 3 cộng hai lần a vào tiền thưởng",
  vidu="làm 4 giờ giá 5 thì tiền thường là 15 và tiền thưởng là 10",
  muc="tiền các giờ thường và tiền các giờ được trả gấp đôi",
  yeu="Giờ thứ 3, 6, 9 được trả gấp đôi. In tiền của các giờ thường và tiền của các giờ được trả gấp đôi.",
  y="Tách giờ thường và giờ chia hết cho 3.")

b(id="tiennuoc2", cat="doisong", level="de", title="TIỀN NƯỚC HAI MỨC", tep="NUOCHAI", io="bon", tra="so",
  nghia={"n": "số khối nước", "a": "số khối tính giá thấp", "x": "giá mỗi khối trong mức thấp", "y": "giá mỗi khối vượt mức"},
  src="""
def solve(n, a, x, y):
    if n <= a:
        return n * x
    return a * x + (n - a) * y
""",
  sub40={"nmin": 2, "nmax": 40, "amin": 2, "amax": 20, "xmin": 1, "xmax": 15, "ymin": 1, "ymax": 20},
  sub60={"nmin": 2, "nmax": 1000000, "amin": 2, "amax": 100, "xmin": 1, "xmax": 50, "ymin": 1, "ymax": 80},
  mau=[{"n": 10, "a": 6, "x": 4, "y": 7}, {"n": 8, "a": 5, "x": 3, "y": 6}, {"n": 12, "a": 4, "x": 2, "y": 5}],
  viec="tính tiền nước theo hai mức giá",
  chi="Những khối trong hạn mức tính giá x, khối vượt tính giá y",
  rule="Nếu số khối không quá hạn mức thì nhân với giá x, nếu vượt thì hạn mức nhân x và phần vượt nhân y",
  vidu="10 khối, hạn mức 6 giá 4 và giá vượt 7 thì hết 52",
  muc="số tiền nước phải trả",
  yeu="a khối đầu giá x mỗi khối. Mỗi khối vượt quá a giá y. Tính tiền n khối.",
  y="Hạn mức giá x, phần vượt giá y.")

b(id="duoive", cat="doisong", level="tb", title="VÉ ĐÔNG NGƯỜI", tep="DUOIVE", io="bon", tra="yn",
  nghia={"n": "số vé", "c": "giá một vé", "k": "số vé để được giảm", "m": "số tiền mang theo"},
  src="""
def solve(n, c, k, m):
    gia = c
    if n >= k:
        if c > 1:
            gia = c - 1
    if n * gia <= m:
        return True
    return False
""",
  sub40={"nmin": 1, "nmax": 12, "cmin": 2, "cmax": 15, "kmin": 2, "kmax": 10, "mmin": 5, "mmax": 80},
  sub60={"nmin": 1, "nmax": 40, "cmin": 2, "cmax": 50, "kmin": 2, "kmax": 30, "mmin": 5, "mmax": 500},
  mau=[{"n": 5, "c": 4, "k": 4, "m": 20}, {"n": 3, "c": 5, "k": 4, "m": 12}, {"n": 6, "c": 3, "k": 4, "m": 10}],
  viec="xem tiền có đủ mua vé sau khi giảm không",
  chi="Mua từ k vé trở lên thì mỗi vé giảm đúng 1",
  rule="Nếu số vé đạt k và giá vé lớn hơn 1 thì mỗi vé bớt 1, rồi so tổng tiền với số tiền mang theo",
  vidu="5 vé giá 4, mốc giảm 4, còn 3 mỗi vé, hết 15 so với 20 thì đủ",
  muc="YES nếu đủ tiền, NO nếu không đủ",
  yeu="Nếu mua từ k vé trở lên và giá vé lớn hơn 1 thì mỗi vé giảm 1. Cho biết số tiền m có đủ mua n vé hay không.",
  y="Đủ mốc thì giảm 1 mỗi vé rồi so với m.")

b(id="docsach", cat="doisong", level="tb", title="NGÀY ĐỌC SÁCH", tep="DOCSACH", io="hai", tra="so",
  nghia={"n": "số trang cần đọc", "a": "số trang đọc được trong một ngày học"},
  src="""
def solve(n, a):
    doc = 0
    ngay = 0
    while doc < n:
        ngay = ngay + 1
        if ngay % 4 != 0:
            doc = doc + a
    return ngay
""",
  sub40={"nmin": 4, "nmax": 80, "amin": 1, "amax": 12},
  sub60={"nmin": 4, "nmax": 1000000, "amin": 1, "amax": 40},
  mau=[{"n": 10, "a": 3}, {"n": 20, "a": 4}, {"n": 8, "a": 5}],
  viec="tính số ngày để đọc hết số trang",
  chi="Ngày chia hết cho 4 là ngày nghỉ, không đọc trang nào",
  rule="Mỗi ngày cộng một, nếu ngày đó không chia hết cho 4 thì đọc thêm a trang, dừng khi đủ n trang",
  vidu="đọc 10 trang mỗi ngày học 3 trang thì xong vào ngày thứ 5",
  muc="số ngày tính cả ngày nghỉ cho đến khi đọc đủ",
  yeu="Mỗi ngày không chia hết cho 4 đọc được a trang. Ngày chia hết cho 4 nghỉ. Tính ngày thứ mấy thì đọc đủ n trang.",
  y="Đọc a trang trừ ngày chia hết cho 4.")

b(id="cachtra", cat="doisong", level="tb", title="CÁCH TRẢ TIỀN", tep="CACHTRA", io="mot", tra="so",
  nghia={"n": "số tiền cần trả"},
  src="""
def solve(n):
    d = 0
    i = 0
    while 5 * i <= n:
        if (n - 5 * i) % 2 == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 4, "nmax": 40},
  sub60={"nmin": 4, "nmax": 1000000},
  mau=[{"n": 10}, {"n": 20}, {"n": 15}],
  viec="đếm số cách trả bằng tờ 5 và tờ 2",
  chi="Mỗi cách là một số tờ 5, phần còn lại phải chia hết cho 2",
  rule="Thử số tờ 5 từ 0 trở lên chừng nào tiền tờ 5 chưa vượt n, phần còn lại chia hết cho 2 thì đếm một cách",
  vidu="10 đồng có 2 cách là không tờ 5 nào hoặc hai tờ 5",
  muc="số cách trả đúng n bằng các tờ 5 và tờ 2",
  yeu="Đếm số cách chọn số tờ 5 sao cho phần tiền còn lại không âm và chia hết cho 2. Thứ tự tờ không phân biệt.",
  y="Thử số tờ 5, phần dư phải chẵn.")

b(id="heocon", cat="doisong", level="nc", title="HEO THÊM CHỮ", tep="HEOCON", io="hai", tra="so",
  nghia={"m": "số tháng bỏ tiền", "a": "số tiền bỏ thêm mỗi tháng"},
  src="""
def solve(m, a):
    t = 0
    i = 0
    while i < m:
        t = t + a
        t = t + (t % 10)
        i = i + 1
    return t
""",
  sub40={"mmin": 2, "mmax": 12, "amin": 2, "amax": 20},
  sub60={"mmin": 2, "mmax": 200, "amin": 2, "amax": 50},
  mau=[{"m": 3, "a": 4}, {"m": 4, "a": 5}, {"m": 5, "a": 3}],
  viec="tính số tiền trong heo đất sau vài tháng",
  chi="Mỗi tháng bỏ thêm a rồi được thưởng đúng chữ số cuối của số tiền vừa có",
  rule="Lặp đủ số tháng: cộng a vào heo, rồi cộng thêm chữ số hàng đơn vị của số tiền mới",
  vidu="bỏ 4 đồng trong 3 tháng thì heo có 26",
  muc="số tiền trong heo sau m tháng",
  yeu="Mỗi tháng cộng a vào heo, rồi cộng thêm chữ số hàng đơn vị của số tiền vừa có. Tính sau m tháng.",
  y="Cộng a rồi cộng chữ số cuối, lặp m lần.")

b(id="taxicho", cat="doisong", level="nc", title="XE CÓ PHÚT CHỜ", tep="TAXICHO", io="nam", tra="nhieu",
  nghia={"s": "số cây số", "q": "tiền mỗi cây số tính thêm", "p": "tiền mở cửa", "w": "số phút chờ", "r": "tiền mỗi phút chờ"},
  src="""
def solve(s, q, p, w, r):
    km = 0
    if s > 0:
        km = s - 1
    tien = p + km * q + w * r
    return tien, km
""",
  sub40={"smin": 1, "smax": 20, "qmin": 1, "qmax": 12, "pmin": 2, "pmax": 20, "wmin": 1, "wmax": 20, "rmin": 1, "rmax": 8},
  sub60={"smin": 1, "smax": 100000, "qmin": 1, "qmax": 50, "pmin": 2, "pmax": 100, "wmin": 1, "wmax": 1000, "rmin": 1, "rmax": 20},
  mau=[{"s": 5, "q": 3, "p": 10, "w": 4, "r": 2}, {"s": 3, "q": 4, "p": 8, "w": 2, "r": 5}, {"s": 6, "q": 2, "p": 9, "w": 3, "r": 4}],
  ra="In ra hai số trên một dòng: số tiền rồi số cây số được tính thêm.",
  viec="tính tiền taxi và số cây được tính thêm",
  chi="Tiền mở cửa đã gồm cây số đầu, chỉ những cây sau mới tính thêm",
  rule="Số cây tính thêm bằng số cây đi bớt 1 nếu có đi, tiền bằng tiền mở cửa cộng cây tính thêm nhân đơn giá cộng phút chờ nhân đơn giá phút",
  vidu="đi 5 cây đơn giá 3, mở cửa 10, chờ 4 phút giá 2 thì tiền là 30 và có 4 cây tính thêm",
  muc="số tiền taxi và số cây số được tính thêm ngoài cây đầu",
  yeu="Tiền mở cửa đã gồm cây số đầu. Mỗi cây sau giá q, mỗi phút chờ giá r. In số tiền và số cây được tính thêm.",
  y="Mở cửa cộng các cây sau và tiền chờ.")

GEN_BA = """function (rng, limit) {
  var a = rng.int(limit.amin, limit.amax);
  var lo = a;
  if (lo < limit.bmin) lo = limit.bmin;
  var b = rng.int(lo, limit.bmax);
  return { a: a, b: b };
}"""

CHK_BA = """function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && obj.a <= obj.b;
}"""

# --- Ngày giờ ---
b(id="sommuoi", cat="ngaygio", level="de", title="TRƯỚC MƯỜI GIỜ", tep="SOMMUOI", io="hai", tra="yn",
  nghia={"h": "giờ", "m": "phút"},
  src="""
def solve(h, m):
    if h < 10:
        return True
    if h > 10:
        return False
    if m == 0:
        return False
    return False
""",
  sub40={"hmin": 0, "hmax": 20, "mmin": 0, "mmax": 59},
  sub60={"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59},
  mau=[{"h": 9, "m": 30}, {"h": 11, "m": 20}, {"h": 8, "m": 15}],
  viec="xem mốc giờ có trước 10 giờ không",
  chi="Mốc đúng 10 giờ 0 phút không tính là trước",
  rule="Giờ nhỏ hơn 10 thì in YES, giờ từ 10 trở lên thì in NO",
  vidu="9 giờ 30 phút còn trước 10 giờ nên in YES",
  muc="YES nếu mốc sớm hơn 10 giờ 0 phút, NO nếu không",
  yeu="Cho biết mốc h giờ m phút có sớm hơn 10 giờ 0 phút hay không.",
  y="Đúng khi giờ nhỏ hơn 10.")

b(id="matdong", cat="ngaygio", level="de", title="GIỜ TRÊN MẶT ĐỒNG HỒ", tep="MATDONG", io="mot", tra="nhieu",
  nghia={"n": "số phút đã qua kể từ nửa đêm"},
  src="""
def solve(n):
    h = (n // 60) % 12
    m = n % 60
    if h == 0:
        h = 12
    return h, m
""",
  sub40={"nmin": 40, "nmax": 800},
  sub60={"nmin": 40, "nmax": 1000000},
  mau=[{"n": 135}, {"n": 90}, {"n": 30}],
  ra="In ra hai số trên một dòng: giờ trên mặt đồng hồ 12 giờ rồi số phút.",
  viec="đọc giờ trên mặt đồng hồ 12 số",
  chi="Khi kim giờ chỉ đúng số 12 thì ghi 12 chứ không ghi 0",
  rule="Tách số giờ và số phút, giờ chia lấy dư cho 12, nếu dư 0 thì đổi thành 12",
  vidu="135 phút là 2 giờ 15 phút trên mặt đồng hồ",
  muc="giờ từ 1 đến 12 và số phút",
  yeu="Đổi n phút sau nửa đêm ra giờ trên mặt đồng hồ 12 số và số phút. Khi kim chỉ số 12 thì in 12.",
  y="Lấy giờ mod 12, dư 0 thì thành 12.")

b(id="demgio", cat="ngaygio", level="de", title="GIỜ CHẴN TRONG KHOẢNG", tep="DEMGIO", io="hai", tra="so",
  nghia={"a": "giờ bắt đầu", "b": "giờ kết thúc"},
  src="""
def solve(a, b):
    d = 0
    h = a
    while h <= b:
        if h % 2 == 0:
            d = d + 1
        h = h + 1
    return d
""",
  sub40={"amin": 0, "amax": 16, "bmin": 0, "bmax": 18},
  sub60={"amin": 0, "amax": 22, "bmin": 0, "bmax": 23},
  mau=[{"a": 1, "b": 9}, {"a": 2, "b": 11}, {"a": 3, "b": 8}],
  gen_js=GEN_BA, check_js=CHK_BA,
  viec="đếm các mốc giờ chẵn trong khoảng",
  chi="Tính cả giờ bắt đầu và giờ kết thúc nếu mốc đó chẵn",
  rule="Đi từ giờ a đến giờ b, mỗi giờ chẵn thì đếm thêm một",
  vidu="từ 1 giờ đến 9 giờ có các mốc chẵn 2, 4, 6 và 8 nên đếm được 4",
  muc="số mốc giờ chẵn từ a đến b",
  yeu="Đếm số giờ chẵn trong các mốc từ a đến b, tính cả hai đầu. Biết a không lớn hơn b.",
  y="Đếm giờ chẵn trên đoạn đóng.")

b(id="choxe", cat="ngaygio", level="tb", title="CHỜ XE BUÝT", tep="CHOXE", io="hai", tra="so",
  nghia={"m": "phút trong giờ lúc đến trạm", "k": "số phút giữa hai chuyến"},
  src="""
def solve(m, k):
    w = 0
    while m % k != 0:
        m = m + 1
        w = w + 1
        if m == 60:
            m = 0
    return w
""",
  sub40={"mmin": 0, "mmax": 50, "kmin": 2, "kmax": 15},
  sub60={"mmin": 0, "mmax": 59, "kmin": 2, "kmax": 20},
  mau=[{"m": 10, "k": 15}, {"m": 7, "k": 5}, {"m": 50, "k": 12}],
  viec="tính số phút phải chờ chuyến xe",
  chi="Xe chạy các phút chia hết cho k, qua phút 59 thì sang phút 0 của giờ sau",
  rule="Còn chưa đúng phút chia hết cho k thì chờ thêm một phút, nếu tới phút 60 thì quay về phút 0",
  vidu="đến phút 10 và xe chạy mỗi 15 phút thì chờ đến phút 15, hết 5 phút",
  muc="số phút phải chờ",
  yeu="Xe đến vào các phút chia hết cho k trong một giờ. Bạn đến vào phút m. Tính số phút phải chờ. Qua phút 59 thì phút kế tiếp là phút 0.",
  y="Tăng phút đến khi chia hết cho k, qua 60 thì về 0.")

b(id="ngaylam", cat="ngaygio", level="tb", title="NGÀY ĐI HỌC", tep="NGAYLAM", io="hai", tra="so",
  nghia={"n": "số ngày cần xét", "k": "thứ của ngày đầu, 0 là Chủ nhật và 6 là thứ Bảy"},
  src="""
def solve(n, k):
    d = 0
    i = 0
    while i < n:
        t = k + i
        while t >= 7:
            t = t - 7
        if t >= 1:
            if t <= 5:
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 4, "nmax": 30, "kmin": 0, "kmax": 6},
  sub60={"nmin": 4, "nmax": 2000, "kmin": 0, "kmax": 6},
  mau=[{"n": 10, "k": 1}, {"n": 9, "k": 4}, {"n": 12, "k": 2}],
  viec="đếm số ngày đi học từ thứ Hai đến thứ Sáu",
  chi="Chủ nhật và thứ Bảy không tính là ngày đi học",
  rule="Đi lần lượt n ngày, thứ nào từ 1 đến 5 thì đếm, thứ 0 và thứ 6 thì bỏ",
  vidu="10 ngày bắt đầu từ thứ Hai thì có 8 ngày đi học",
  muc="số ngày có thứ từ Hai đến Sáu",
  yeu="Trong n ngày liên tiếp, ngày đầu có thứ k. Đếm số ngày có thứ từ 1 đến 5. Thứ 0 là Chủ nhật, thứ 6 là thứ Bảy.",
  y="Đếm ngày có thứ từ 1 đến 5.")

b(id="kipgio", cat="ngaygio", level="tb", title="KỊP GIỜ HỌC", tep="KIPGIO", io="nam", tra="yn",
  nghia={"a": "giờ lúc xuất phát", "b": "phút lúc xuất phát", "k": "số phút đi đường", "h": "giờ vào lớp", "m": "phút vào lớp"},
  src="""
def solve(a, b, k, h, m):
    den = a * 60 + b + k
    mo = h * 60 + m
    if den <= mo:
        return True
    return False
""",
  sub40={"amin": 0, "amax": 12, "bmin": 0, "bmax": 40, "kmin": 5, "kmax": 40, "hmin": 6, "hmax": 16, "mmin": 0, "mmax": 40},
  sub60={"amin": 0, "amax": 18, "bmin": 0, "bmax": 59, "kmin": 5, "kmax": 180, "hmin": 6, "hmax": 20, "mmin": 0, "mmax": 59},
  mau=[{"a": 7, "b": 40, "k": 30, "h": 8, "m": 20}, {"a": 8, "b": 10, "k": 20, "h": 8, "m": 15}, {"a": 6, "b": 30, "k": 25, "h": 7, "m": 10}],
  viec="xem bạn có tới lớp trước giờ vào không",
  chi="Tới đúng giờ vào lớp vẫn được tính là kịp",
  rule="Cộng số phút đi đường vào lúc xuất phát, rồi so với giờ vào lớp, không muộn hơn thì in YES",
  vidu="7 giờ 40 đi 30 phút thì tới 8 giờ 10, lớp vào 8 giờ 20 nên kịp",
  muc="YES nếu tới không muộn hơn giờ vào lớp, NO nếu muộn",
  yeu="Bạn xuất phát lúc a giờ b phút và đi mất k phút. Lớp vào học lúc h giờ m phút. Cho biết bạn có tới không muộn hơn giờ vào học hay không.",
  y="So thời điểm đến với giờ vào lớp.")

GEN_CA = """function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var hi = limit.smax;
  if (hi > n) hi = n;
  var lo = limit.smin;
  if (lo > hi) lo = hi;
  var s = rng.int(lo, hi);
  var d = rng.int(limit.dmin, limit.dmax);
  return { n: n, s: s, d: d };
}"""

CHK_CA = """function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.s, limit.smin, limit.smax)) return false;
  if (!SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax)) return false;
  return obj.s >= 1 && obj.s <= obj.n;
}"""

b(id="t7dau", cat="ngaygio", level="nc", title="THỨ BẢY ĐẦU THÁNG", tep="T7DAU", io="hai", tra="nhieu",
  nghia={"m": "tháng, từ 1 đến 12, tháng 2 có 28 ngày", "k": "thứ của ngày 1, 0 là Chủ nhật và 6 là thứ Bảy"},
  src="""
def solve(m, k):
    if m == 2:
        dmax = 28
    else:
        if m == 4:
            dmax = 30
        else:
            if m == 6:
                dmax = 30
            else:
                if m == 9:
                    dmax = 30
                else:
                    if m == 11:
                        dmax = 30
                    else:
                        dmax = 31
    ngay = 1
    while k + ngay - 1 >= 7:
        k = k - 7
    while (k + ngay - 1) % 7 != 6:
        ngay = ngay + 1
    dem = 0
    x = ngay
    while x <= dmax:
        dem = dem + 1
        x = x + 7
    return ngay, dem
""",
  sub40={"mmin": 1, "mmax": 12, "kmin": 0, "kmax": 6},
  sub60={"mmin": 1, "mmax": 12, "kmin": 0, "kmax": 6},
  mau=[{"m": 3, "k": 1}, {"m": 4, "k": 3}, {"m": 5, "k": 2}],
  ra="In ra hai số trên một dòng: ngày của thứ Bảy đầu tiên rồi số thứ Bảy trong tháng.",
  viec="tìm thứ Bảy đầu tiên và đếm thứ Bảy trong tháng",
  chi="Tháng 2 tính 28 ngày, các tháng 4, 6, 9 và 11 có 30 ngày, tháng còn lại có 31 ngày",
  rule="Tìm ngày nhỏ nhất có thứ 6, rồi nhảy thêm 7 cho đến hết tháng và đếm",
  vidu="tháng 3 ngày 1 là thứ Hai thì thứ Bảy đầu là ngày 6 và cả tháng có 4 thứ Bảy",
  muc="ngày của thứ Bảy đầu tiên và số thứ Bảy trong tháng",
  yeu="Tháng m không nhuận. Ngày 1 có thứ k. In ngày của thứ Bảy đầu tiên và số thứ Bảy trong tháng.",
  y="Tìm ngày thứ 6 đầu tiên rồi đếm bước 7.")

b(id="giaoqua", cat="ngaygio", level="nc", title="PHÚT TRÙNG", tep="GIAOQUA", io="bon", tra="so",
  nghia={"a": "phút bắt đầu của ca một", "b": "phút kết thúc của ca một", "c": "phút bắt đầu của ca hai", "d": "phút kết thúc của ca hai"},
  src="""
def solve(a, b, c, d):
    lo = a
    if c < lo:
        lo = c
    hi = b
    if d > hi:
        hi = d
    dem = 0
    t = lo
    while t <= hi:
        if t >= a and t <= b and t >= c and t <= d:
            dem = dem + 1
        t = t + 1
    return dem
""",
  sub40={"amin": 0, "amax": 40, "bmin": 0, "bmax": 50, "cmin": 0, "cmax": 40, "dmin": 0, "dmax": 60},
  sub60={"amin": 0, "amax": 200, "bmin": 0, "bmax": 400, "cmin": 0, "cmax": 200, "dmin": 0, "dmax": 500},
  mau=[{"a": 10, "b": 40, "c": 25, "d": 50}, {"a": 5, "b": 30, "c": 10, "d": 20}, {"a": 8, "b": 12, "c": 12, "d": 18}],
  viec="đếm số phút có mặt trong cả hai ca",
  chi="Mỗi ca tính cả phút bắt đầu và phút kết thúc",
  rule="Xét từng phút từ mốc sớm hơn đến mốc muộn hơn, phút nào nằm trong cả hai ca thì đếm",
  vidu="ca 10 đến 40 và ca 25 đến 50 trùng các phút từ 25 đến 40, được 16 phút",
  muc="số phút thuộc cả hai ca",
  yeu="Ca một gồm các phút từ a đến b, ca hai từ c đến d, kể cả hai đầu. Đếm số phút thuộc cả hai ca.",
  y="Đếm phút nằm trong cả hai đoạn.")

# --- Dãy số ---
b(id="tonggiua", cat="dayso", level="de", title="SỐ NẰM GIỮA", tep="TONGGIUA", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 1
    while i + 1 < n:
        if a[i] > a[i - 1] and a[i] < a[i + 1]:
            s = s + a[i]
        else:
            if a[i] < a[i - 1] and a[i] > a[i + 1]:
                s = s + a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [2, 5, 7, 4, 6]}, {"n": 5, "a": [1, 4, 6, 2, 8]}, {"n": 4, "a": [1, 3, 5, 2]}],
  viec="cộng số nằm giữa hai hướng tăng hoặc giảm",
  chi="Chỉ xét số không đứng ở hai đầu dãy",
  rule="Số đang xét lớn hơn số trước và nhỏ hơn số sau, hoặc nhỏ hơn số trước và lớn hơn số sau, thì được cộng",
  vidu="dãy 2 5 7 4 6 chỉ có số 5 nằm giữa một đoạn tăng",
  muc="tổng các số nằm đúng giữa hai số kề theo một hướng",
  yeu="Cộng những phần tử không ở hai đầu, nếu nó lớn hơn số trước và nhỏ hơn số sau, hoặc nhỏ hơn số trước và lớn hơn số sau.",
  y="Cộng phần tử nằm giữa một bộ ba đơn điệu.")

b(id="tanghet", cat="dayso", level="de", title="DÃY TĂNG HẾT", tep="TANGHET", io="day", tra="yn",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 1
    while i < n:
        if a[i] <= a[i - 1]:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 40},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 3, 5, 8]}, {"n": 4, "a": [1, 4, 4, 6]}, {"n": 3, "a": [2, 5, 9]}],
  viec="xem dãy có tăng nghiêm ngặt không",
  chi="Mỗi số phải lớn hơn số đứng ngay trước",
  rule="Đi từ số thứ hai, gặp số không lớn hơn số trước thì in NO, đi hết thì in YES",
  vidu="dãy 1 3 5 8 tăng đều nên in YES",
  muc="YES nếu dãy tăng nghiêm ngặt, NO nếu không",
  yeu="Cho biết dãy có tăng nghiêm ngặt từ trái sang phải hay không.",
  y="Kiểm tra từng số lớn hơn số trước.")

b(id="levi", cat="dayso", level="de", title="VỊ TRÍ LẺ", tep="LEVI", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    out = []
    i = 0
    while i < n:
        if i % 2 == 0:
            out.append(a[i])
        i = i + 1
    return out
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 40},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [2, 5, 7, 4]}, {"n": 5, "a": [3, 1, 8, 2, 9]}, {"n": 3, "a": [6, 1, 4]}],
  ra="In các số trên một dòng, theo thứ tự trong dãy.",
  viec="lấy các số ở vị trí lẻ",
  chi="Vị trí đếm từ 1, vị trí 1, 3, 5 là vị trí lẻ",
  rule="Giữ số ở vị trí 1, 3, 5 và cứ thế, bỏ các vị trí chẵn",
  vidu="dãy 2 5 7 4 giữ số ở vị trí 1 và 3 là 2 và 7",
  muc="các số đứng ở vị trí lẻ, tính từ 1",
  yeu="Liệt kê các phần tử đứng ở vị trí lẻ. Vị trí bắt đầu từ 1.",
  y="Lấy phần tử chỉ số chẵn khi đếm từ 0.")

b(id="tongcap", cat="dayso", level="tb", title="CẶP LIỀN LỚN", tep="TONGCAP", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    m = a[0] + a[1]
    i = 2
    while i < n:
        t = a[i - 1] + a[i]
        if t > m:
            m = t
        i = i + 1
    return m
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 40},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [2, 5, 7, 4]}, {"n": 5, "a": [3, 1, 8, 2, 9]}, {"n": 3, "a": [4, 6, 1]}],
  viec="tìm tổng lớn nhất của hai số liền",
  chi="Chỉ cộng hai số đứng cạnh nhau",
  rule="Tính tổng từng cặp liền, giữ tổng lớn nhất",
  vidu="dãy 2 5 7 4 có các tổng 7, 12 và 11 nên kết quả là 12",
  muc="tổng lớn nhất của hai phần tử đứng liền",
  yeu="Tìm tổng lớn nhất của hai phần tử đứng cạnh nhau.",
  y="Giữ max của các tổng liền kề.")

b(id="tienmin", cat="dayso", level="tb", title="NHỎ NHẤT DỒN", tep="TIENMIN", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    out = []
    m = a[0]
    i = 0
    while i < n:
        if a[i] < m:
            m = a[i]
        out.append(m)
        i = i + 1
    return out
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 40},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [3, 1, 4, 2]}, {"n": 5, "a": [5, 4, 6, 2, 8]}, {"n": 3, "a": [2, 6, 1]}],
  ra="In n số trên một dòng: số nhỏ nhất kể từ đầu dãy đến từng vị trí.",
  viec="ghi số nhỏ nhất tính đến từng vị trí",
  chi="Đi từ trái sang phải và nhớ số nhỏ nhất đã gặp",
  rule="Với mỗi vị trí, ghi số nhỏ nhất trong đoạn từ đầu dãy đến vị trí đó",
  vidu="dãy 3 1 4 2 cho các mức 3, 1, 1 và 1",
  muc="dãy số nhỏ nhất dồn từ đầu đến từng vị trí",
  yeu="Với mỗi vị trí, in số nhỏ nhất trong đoạn từ phần tử đầu đến vị trí đó.",
  y="Đi một lượt và giữ min.")

b(id="capkep", cat="dayso", level="tb", title="HAI SỐ KỀ NHAU", tep="CAPKEP", io="day", tra="yn",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 1
    while i < n:
        if a[i] == a[i - 1]:
            return True
        i = i + 1
    return False
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 4, 4, 6]}, {"n": 4, "a": [1, 3, 5, 8]}, {"n": 3, "a": [2, 2, 5]}],
  viec="xem có hai số giống nhau đứng liền không",
  chi="Chỉ cần một cặp đứng cạnh nhau",
  rule="Đi từ số thứ hai, gặp số bằng đúng số ngay trước thì in YES, hết dãy thì in NO",
  vidu="dãy 1 4 4 6 có hai số 4 đứng liền nên in YES",
  muc="YES nếu có hai phần tử liền bằng nhau, NO nếu không",
  yeu="Cho biết dãy có hai phần tử đứng cạnh nhau mà bằng nhau hay không.",
  y="Thấy hai số liền bằng nhau thì YES.")

b(id="tangcon", cat="dayso", level="nc", title="ĐOẠN TĂNG", tep="TANGCON", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[j] > a[j - 1]:
                d = d + 1
                j = j + 1
            else:
                j = n
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [1, 2, 4, 3]}, {"n": 5, "a": [1, 3, 5, 2, 4]}, {"n": 4, "a": [2, 1, 3, 4]}],
  viec="đếm đoạn con tăng nghiêm ngặt dài từ hai số",
  chi="Đoạn phải gồm các số liền nhau và số sau luôn lớn hơn số trước",
  rule="Với mỗi vị trí bắt đầu, kéo sang phải chừng nào còn tăng, mỗi đoạn dài từ hai số thì đếm",
  vidu="dãy 1 2 4 3 có ba đoạn tăng là 1 2, 1 2 4 và 2 4",
  muc="số đoạn con liên tiếp tăng nghiêm ngặt có ít nhất hai phần tử",
  yeu="Đếm số đoạn con liên tiếp, dài ít nhất hai phần tử, mà các số tăng nghiêm ngặt.",
  y="Từ mỗi vị trí kéo đoạn tăng rồi đếm.")

b(id="demmin", cat="dayso", level="nc", title="SỐ NHỎ VÀ SỐ LẦN", tep="DEMMIN", io="day", tra="nhieu",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    m = a[0]
    d = 0
    i = 0
    while i < n:
        if a[i] < m:
            m = a[i]
            d = 1
        else:
            if a[i] == m:
                d = d + 1
        i = i + 1
    return m, d
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 40},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [3, 1, 4, 1, 5]}, {"n": 5, "a": [4, 4, 2, 2, 2]}, {"n": 4, "a": [6, 3, 3, 8]}],
  ra="In ra hai số trên một dòng: số nhỏ nhất rồi số lần nó xuất hiện.",
  viec="tìm số nhỏ nhất và đếm số lần gặp",
  chi="Đi một lượt, gặp số nhỏ hơn thì đổi mức và đếm lại từ một",
  rule="Nhớ số nhỏ nhất, gặp đúng số đó thì tăng số lần, gặp số nhỏ hơn thì đổi số và đặt số lần về 1",
  vidu="dãy 3 1 4 1 5 có số nhỏ nhất là 1 và gặp hai lần",
  muc="số nhỏ nhất và số lần xuất hiện của nó",
  yeu="Tìm số nhỏ nhất trong dãy và đếm số lần số đó xuất hiện.",
  y="Một lượt lấy min và đếm.")

# --- Xâu ---
b(id="demxyz", cat="xau", level="de", title="BA CHỮ CUỐI", tep="DEMXYZ", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    d = 0
    i = 0
    while i < len(s):
        c = s[i]
        if c == "x":
            d = d + 1
        if c == "y":
            d = d + 1
        if c == "z":
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 1000},
  mau=[{"s": "xyzab"}, {"s": "xylo"}, {"s": "fuzzy"}],
  viec="đếm các chữ x, y và z",
  chi="Chỉ ba chữ x, y, z được tính, chữ khác bỏ qua",
  rule="Đọc từng chữ, gặp x hoặc y hoặc z thì đếm thêm một",
  vidu="xâu xyzab có ba chữ được tính",
  muc="số lần xuất hiện của x, y hoặc z",
  yeu="Đếm tổng số chữ x, chữ y và chữ z trong xâu.",
  y="Đếm chữ thuộc x, y, z.")

b(id="coam", cat="xau", level="de", title="CÓ NGUYÊN ÂM", tep="COAM", io="xau", tra="yn",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    i = 0
    while i < len(s):
        c = s[i]
        if c == "a" or c == "e" or c == "i" or c == "o" or c == "u":
            return True
        i = i + 1
    return False
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 1000},
  mau=[{"s": "cat"}, {"s": "xyz"}, {"s": "book"}],
  viec="xem xâu có nguyên âm nào không",
  chi="Nguyên âm ở đây là a, e, i, o và u",
  rule="Đọc từng chữ, gặp a hoặc e hoặc i hoặc o hoặc u thì in YES, hết xâu thì in NO",
  vidu="xâu cat có chữ a nên in YES",
  muc="YES nếu có ít nhất một nguyên âm, NO nếu không",
  yeu="Cho biết xâu có chứa ít nhất một chữ a, e, i, o hoặc u hay không.",
  y="Gặp nguyên âm thì YES.")

b(id="doicap", cat="xau", level="de", title="ĐỔI CẶP CHỮ", tep="DOIKY", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        if i + 1 < len(s):
            t = t + s[i + 1] + s[i]
            i = i + 2
        else:
            t = t + s[i]
            i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 1000},
  mau=[{"s": "cat"}, {"s": "book"}, {"s": "zoo"}],
  ra="In xâu mới, không có dấu cách.",
  viec="đổi chỗ hai chữ đứng cạnh nhau",
  chi="Đi từng cặp từ trái sang phải, chữ lẻ cuối giữ nguyên",
  rule="Lấy từng cặp hai chữ, viết chữ sau trước rồi đến chữ trước, nếu còn một chữ thì viết nốt",
  vidu="xâu cat đổi cặp đầu thành act",
  muc="xâu sau khi đổi từng cặp chữ",
  yeu="Đổi chỗ từng cặp ký tự đứng cạnh nhau, từ trái sang phải. Nếu còn một ký tự cuối thì giữ nguyên.",
  y="Đổi chỗ từng cặp hai ký tự.")

b(id="motlan", cat="xau", level="tb", title="CHỮ MỘT LẦN", tep="MOTLAN", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    co = []
    i = 0
    while i < 26:
        co.append(0)
        i = i + 1
    i = 0
    while i < len(s):
        v = ord(s[i]) - ord("a")
        co[v] = co[v] + 1
        i = i + 1
    d = 0
    i = 0
    while i < 26:
        if co[i] == 1:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 2, "lmax": 20},
  sub60={"lmin": 2, "lmax": 2000},
  mau=[{"s": "banana"}, {"s": "school"}, {"s": "book"}],
  viec="đếm chữ chỉ xuất hiện đúng một lần",
  chi="Chữ lặp lại nhiều lần thì không được tính",
  rule="Đếm số lần mỗi chữ, rồi đếm có bao nhiêu chữ có số lần đúng bằng 1",
  vidu="xâu banana chỉ có chữ b xuất hiện một lần",
  muc="số chữ cái khác nhau xuất hiện đúng một lần",
  yeu="Đếm có bao nhiêu chữ cái khác nhau xuất hiện đúng một lần trong xâu.",
  y="Đếm tần suất rồi đếm chữ có tần suất 1.")

b(id="bochu", cat="xau", level="tb", title="BỎ MỘT CHỮ", tep="BOCHU", io="xauk", tra="xau",
  nghia={"s": "xâu chữ thường", "k": "số thứ tự của chữ cần bỏ, 0 là a"},
  src="""
def solve(s, k):
    ch = chr(ord("a") + k)
    t = ""
    i = 0
    while i < len(s):
        if s[i] != ch:
            t = t + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 20, "kmin": 0, "kmax": 15},
  sub60={"lmin": 2, "lmax": 2000, "kmin": 0, "kmax": 25},
  mau=[{"s": "banana", "k": 1}, {"s": "banana", "k": 13}, {"s": "school", "k": 14}],
  ra="In xâu sau khi bỏ chữ. Nếu không còn chữ nào thì để dòng trống.",
  viec="bỏ hết một loại chữ khỏi xâu",
  chi="k bằng 0 là chữ a, k bằng 1 là chữ b, cứ thế",
  rule="Đọc từng chữ, chữ nào khác chữ được chỉ thì giữ lại theo đúng thứ tự",
  vidu="xâu banana bỏ chữ b còn anana",
  muc="xâu sau khi xóa mọi ký tự tương ứng với k",
  yeu="Xóa mọi ký tự có số thứ tự k, với 0 là a và 1 là b. Giữ nguyên thứ tự các chữ còn lại.",
  y="Nối những chữ khác chr(a+k).")

b(id="vitriz", cat="xau", level="tb", title="VỊ TRÍ MỘT CHỮ", tep="VITRIZ", io="xauk", tra="hang",
  nghia={"s": "xâu chữ thường", "k": "số thứ tự của chữ cần tìm, 0 là a"},
  src="""
def solve(s, k):
    ch = chr(ord("a") + k)
    out = []
    i = 0
    while i < len(s):
        if s[i] == ch:
            out.append(i + 1)
        i = i + 1
    return out
""",
  sub40={"lmin": 2, "lmax": 20, "kmin": 0, "kmax": 15},
  sub60={"lmin": 2, "lmax": 2000, "kmin": 0, "kmax": 25},
  mau=[{"s": "banana", "k": 1}, {"s": "banana", "k": 13}, {"s": "school", "k": 14}],
  ra="In các vị trí trên một dòng, tính từ 1. Nếu không có chữ đó thì để dòng trống.",
  viec="liệt kê vị trí của một chữ",
  chi="Vị trí chữ bên trái nhất là 1",
  rule="Đọc từ trái sang phải, gặp đúng chữ cần tìm thì ghi vị trí",
  vidu="xâu banana có chữ b ở vị trí 1",
  muc="các vị trí của chữ tương ứng với k",
  yeu="Liệt kê vị trí của chữ có số thứ tự k, với 0 là a. Vị trí bắt đầu từ 1.",
  y="Ghi vị trí 1-based của chữ cần tìm.")

b(id="xeptu", cat="xau", level="nc", title="XẾP CHỮ", tep="XEPTU", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    b = []
    i = 0
    while i < len(s):
        b.append(s[i])
        i = i + 1
    i = 0
    while i < len(b):
        m = i
        j = i + 1
        while j < len(b):
            if ord(b[j]) < ord(b[m]):
                m = j
            j = j + 1
        tmp = b[i]
        b[i] = b[m]
        b[m] = tmp
        i = i + 1
    t = ""
    i = 0
    while i < len(b):
        t = t + b[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 10},
  sub60={"lmin": 2, "lmax": 400},
  mau=[{"s": "dcab"}, {"s": "zoo"}, {"s": "cab"}],
  ra="In xâu sau khi xếp, không có dấu cách.",
  viec="xếp các chữ theo thứ tự bảng chữ",
  chi="Chữ a đứng trước chữ b, chữ b đứng trước chữ c",
  rule="Lần lượt chọn chữ nhỏ nhất còn lại và viết sang xâu mới",
  vidu="xâu dcab xếp thành abcd",
  muc="xâu các chữ được xếp tăng dần",
  yeu="Sắp các ký tự của xâu theo thứ tự từ a đến z. Chữ giống nhau giữ đủ số lần.",
  y="Chọn dần chữ có mã nhỏ nhất.")

b(id="conxau", cat="xau", level="nc", title="XÂU CON THƯA", tep="CONXAU", io="hai_xau", tra="yn",
  nghia={"s": "xâu cần tìm", "t": "xâu gốc"},
  src="""
def solve(s, t):
    i = 0
    j = 0
    while i < len(s):
        if j >= len(t):
            return False
        if s[i] == t[j]:
            i = i + 1
        j = j + 1
    return True
""",
  sub40={"lmin": 2, "lmax": 8, "l2min": 2, "l2max": 12},
  sub60={"lmin": 2, "lmax": 200, "l2min": 2, "l2max": 100000},
  mau=[{"s": "ace", "t": "abcde"}, {"s": "aec", "t": "abcde"}, {"s": "bd", "t": "abcde"}],
  viec="xem xâu thứ nhất có rút ra từ xâu thứ hai không",
  chi="Các chữ không cần đứng liền nhưng phải giữ đúng thứ tự",
  rule="Dò xâu gốc từ trái sang phải, mỗi lần gặp đúng chữ đang cần thì chuyển sang chữ sau của xâu cần tìm",
  vidu="ace lấy được từ abcde còn aec thì chữ e đứng trước c nên không lấy được",
  muc="YES nếu s là một dãy con không cần liền của t, NO nếu không",
  yeu="Cho biết có thể xóa bớt một số chữ của t, không đổi thứ tự các chữ còn lại, để được đúng s hay không.",
  y="Khớp dần từng chữ của s trong t.")

# --- Đếm ---
b(id="tongdu1", cat="dem", level="de", title="TỔNG ĐUÔI MỘT", tep="TONGDU1", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    moc = 1
    s = 0
    i = 1
    while i <= n:
        if i % 10 == moc:
            s = s + i
        i = i + 1
    return s
""",
  sub40={"nmin": 5, "nmax": 80},
  sub60={"nmin": 5, "nmax": 1000000},
  mau=[{"n": 15}, {"n": 25}, {"n": 8}],
  viec="cộng các số có chữ số cuối là 1",
  chi="Chỉ những số tận cùng bằng 1 mới được cộng",
  rule="Đi từ 1 đến n, số nào có chữ số hàng đơn vị bằng 1 thì cộng vào tổng",
  vidu="từ 1 đến 15 có 1 và 11, tổng là 12",
  muc="tổng các số từ 1 đến n tận cùng bằng 1",
  yeu="Tính tổng các số từ 1 đến n có chữ số hàng đơn vị bằng 1.",
  y="Cộng i nếu i chia 10 dư 1.")

b(id="demmu2", cat="dem", level="de", title="ĐẾM LŨY THỪA", tep="DEMMU2", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    d = 0
    x = 1
    while x <= n:
        d = d + 1
        x = x + x
    return d
""",
  sub40={"nmin": 4, "nmax": 80},
  sub60={"nmin": 4, "nmax": 1000000},
  mau=[{"n": 10}, {"n": 20}, {"n": 7}],
  viec="đếm các lũy thừa của 2 không vượt quá n",
  chi="Bắt đầu từ 1, mỗi số sau gấp đôi số trước",
  rule="Lấy 1, rồi gấp đôi liên tiếp, đếm chừng nào số đó còn không lớn hơn n",
  vidu="với n bằng 10 thì đếm được 1, 2, 4 và 8, hết 4 số",
  muc="số lũy thừa của 2 từ 1 đến n",
  yeu="Đếm có bao nhiêu số trong dãy 1, 2, 4, 8, ... mà không lớn hơn n.",
  y="Gấp đôi cho đến khi vượt n và đếm.")

b(id="dem23", cat="dem", level="de", title="KHÔNG CHIA HAI HAY BA", tep="DEM23", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i <= n:
        if i % 2 != 0:
            if i % 3 != 0:
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 4, "nmax": 80},
  sub60={"nmin": 4, "nmax": 1000000},
  mau=[{"n": 10}, {"n": 15}, {"n": 8}],
  viec="đếm số không chia hết cho 2 và cũng không chia hết cho 3",
  chi="Số chia hết cho 2 hoặc cho 3 đều bị loại",
  rule="Đi từ 1 đến n, số nào không chia hết cho 2 và cũng không chia hết cho 3 thì đếm",
  vidu="từ 1 đến 10 còn 1, 5 và 7 nên đếm được 3",
  muc="số lượng số từ 1 đến n không chia hết cho 2 và không chia hết cho 3",
  yeu="Đếm các số từ 1 đến n không chia hết cho 2 và cũng không chia hết cho 3.",
  y="Đếm số lẻ không chia hết cho 3.")

b(id="demntmang", cat="dem", level="tb", title="SỐ NGUYÊN TỐ TRONG DÃY", tep="DEMNTDAY", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        x = a[i]
        nt = 1
        if x < 2:
            nt = 0
        j = 2
        while j * j <= x:
            if x % j == 0:
                nt = 0
            j = j + 1
        d = d + nt
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 50},
  sub60={"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000},
  mau=[{"n": 5, "a": [2, 4, 5, 9, 7]}, {"n": 4, "a": [8, 9, 10, 11]}, {"n": 4, "a": [3, 4, 6, 13]}],
  viec="đếm số nguyên tố trong dãy",
  chi="Số 1 không phải số nguyên tố",
  rule="Với từng số, thử chia cho các số từ 2 đến hết căn, không chia hết và lớn hơn 1 thì đếm",
  vidu="dãy 2 4 5 9 7 có ba số nguyên tố là 2, 5 và 7",
  muc="số lượng số nguyên tố trong dãy",
  yeu="Đếm có bao nhiêu số nguyên tố trong dãy.",
  y="Thử chia từng phần tử.")

b(id="khacnhau", cat="dem", level="tb", title="KHÔNG TRÙNG", tep="KHACNHAU", io="day", tra="yn",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[i] == a[j]:
                return False
            j = j + 1
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [1, 4, 2, 5]}, {"n": 4, "a": [1, 4, 2, 4]}, {"n": 3, "a": [3, 8, 6]}],
  viec="xem các số trong dãy có khác nhau hết không",
  chi="Chỉ cần hai vị trí cùng một số là không đạt",
  rule="So mọi cặp hai vị trí khác nhau, gặp hai số bằng nhau thì in NO, không gặp thì in YES",
  vidu="dãy 1 4 2 5 không có số nào lặp nên in YES",
  muc="YES nếu mọi phần tử khác nhau, NO nếu có số lặp",
  yeu="Cho biết mọi phần tử trong dãy có đôi một khác nhau hay không.",
  y="So mọi cặp vị trí.")

b(id="capbang", cat="dem", level="tb", title="CẶP CỘNG ĐÚNG", tep="CAPBANG", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "tổng cần đạt", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    d = 0
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[i] + a[j] == k:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 15, "kmin": 3, "kmax": 40, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 400, "kmin": 3, "kmax": 2000, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "k": 6, "a": [1, 5, 2, 4]}, {"n": 6, "k": 7, "a": [1, 6, 2, 5, 3, 4]}, {"n": 4, "k": 9, "a": [2, 7, 3, 6]}],
  viec="đếm cặp có tổng đúng bằng k",
  chi="Hai số trong cặp không cần đứng liền, vị trí trước đứng trước vị trí sau",
  rule="Xét mọi cặp hai vị trí i nhỏ hơn j, nếu tổng hai số bằng k thì đếm",
  vidu="dãy 1 5 2 4 với k bằng 6 có hai cặp là 1 với 5 và 2 với 4",
  muc="số cặp vị trí i nhỏ hơn j có tổng hai phần tử bằng k",
  yeu="Đếm số cặp vị trí i < j sao cho tổng hai phần tử bằng k.",
  y="Đếm cặp có tổng bằng k.")

b(id="doankhac", cat="dem", level="nc", title="ĐOẠN KHÁC NHAU", tep="DOANKHAC", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        j = i
        ok = 1
        while j < n:
            t = i
            while t < j:
                if a[t] == a[j]:
                    ok = 0
                t = t + 1
            if ok == 0:
                j = n
            else:
                d = d + 1
                j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 8},
  sub60={"nmin": 2, "nmax": 80, "amin": 1, "amax": 20},
  mau=[{"n": 3, "a": [1, 2, 1]}, {"n": 3, "a": [2, 2, 3]}, {"n": 4, "a": [1, 2, 3, 1]}],
  viec="đếm đoạn con có các số đôi một khác nhau",
  chi="Đoạn gồm các phần tử đứng liền",
  rule="Với mỗi đoạn, kiểm tra không có số nào lặp, đoạn nào đạt thì đếm",
  vidu="dãy 1 2 1 có năm đoạn khác nhau hết là ba số đơn, đoạn 1 2 và đoạn 2 1",
  muc="số đoạn con liên tiếp không có phần tử lặp",
  yeu="Đếm số đoạn con liên tiếp mà các phần tử trong đoạn đôi một khác nhau.",
  y="Mọi đoạn, dừng khi gặp số đã có.")

b(id="demmuc", cat="dem", level="nc", title="ĐẾM TỪNG MỨC", tep="DEMMUC", io="dayk", tra="hang",
  nghia={"n": "số phần tử", "k": "mức lớn nhất cần đếm", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    out = []
    v = 1
    while v <= k:
        d = 0
        i = 0
        while i < n:
            if a[i] == v:
                d = d + 1
            i = i + 1
        out.append(d)
        v = v + 1
    return out
""",
  sub40={"nmin": 2, "nmax": 15, "kmin": 2, "kmax": 8, "amin": 1, "amax": 8},
  sub60={"nmin": 2, "nmax": 400, "kmin": 2, "kmax": 50, "amin": 1, "amax": 50},
  mau=[{"n": 5, "k": 3, "a": [1, 3, 1, 2, 1]}, {"n": 5, "k": 3, "a": [2, 1, 2, 3, 1]}, {"n": 4, "k": 3, "a": [3, 3, 2, 1]}],
  ra="In k số trên một dòng: số lần gặp 1, số lần gặp 2, rồi tiếp đến k.",
  viec="đếm số lần gặp từng mức từ 1 đến k",
  chi="Số lớn hơn k không được tính vào mức nào",
  rule="Với từng mức từ 1 đến k, đếm số phần tử bằng đúng mức đó",
  vidu="dãy 1 3 1 2 1 với k bằng 3 thì số 1 gặp 3 lần, số 2 gặp 1 lần và số 3 gặp 1 lần",
  muc="số lần xuất hiện của từng giá trị từ 1 đến k",
  yeu="Với mỗi giá trị từ 1 đến k, đếm số lần giá trị đó xuất hiện trong dãy.",
  y="Đếm tần suất của 1..k.")

# --- Mô phỏng ---
b(id="dongho2", cat="mophong", level="de", title="ĐẾM THEO VÒNG", tep="VONGDEM", io="hai", tra="nhieu",
  nghia={"n": "số lần bấm", "k": "mốc quay về 0"},
  src="""
def solve(n, k):
    v = 0
    w = 0
    i = 0
    while i < n:
        v = v + 1
        if v == k:
            v = 0
            w = w + 1
        i = i + 1
    return v, w
""",
  sub40={"nmin": 2, "nmax": 40, "kmin": 2, "kmax": 12},
  sub60={"nmin": 2, "nmax": 1000000, "kmin": 2, "kmax": 100},
  mau=[{"n": 10, "k": 4}, {"n": 7, "k": 3}, {"n": 9, "k": 5}],
  ra="In ra hai số trên một dòng: số đang chỉ rồi số lần đã quay về 0.",
  viec="bấm một bộ đếm có mốc quay vòng",
  chi="Bộ đếm bắt đầu từ 0, mỗi lần bấm tăng 1, chạm k thì về 0",
  rule="Bấm đủ n lần, mỗi lần tăng một, khi giá trị chạm k thì đặt về 0 và đếm một vòng",
  vidu="bấm 10 lần với mốc 4 thì đang chỉ 2 và đã quay về 0 đúng 2 lần",
  muc="giá trị sau n lần bấm và số lần bộ đếm quay về 0",
  yeu="Bộ đếm bắt đầu từ 0. Mỗi lần bấm tăng 1. Khi giá trị bằng k thì đặt về 0. Sau n lần bấm, in giá trị đang chỉ và số lần đã về 0.",
  y="Tăng đến k thì về 0 và đếm vòng.")

b(id="toin47", cat="mophong", level="de", title="GHÉP BỐN VÀ BẢY", tep="TOIN47", io="mot", tra="yn",
  nghia={"n": "số cần ghép"},
  src="""
def solve(n):
    i = 0
    while 4 * i <= n:
        du = n - 4 * i
        if du % 7 == 0:
            return True
        i = i + 1
    return False
""",
  sub40={"nmin": 3, "nmax": 80},
  sub60={"nmin": 3, "nmax": 1000000},
  mau=[{"n": 11}, {"n": 5}, {"n": 15}],
  viec="xem có ghép được n từ các số 4 và 7 không",
  chi="Mỗi số 4 hoặc 7 được dùng bao nhiêu lần cũng được, kể cả không dùng",
  rule="Thử số lần dùng 4, phần còn lại chia hết cho 7 thì in YES, thử hết mà không được thì in NO",
  vidu="11 bằng 4 cộng 7 nên in YES, 5 thì không ghép được",
  muc="YES nếu n là tổng của một số số 4 và một số số 7, NO nếu không",
  yeu="Cho biết n có viết được thành tổng của một số hạng bằng 4 và một số hạng bằng 7 hay không. Số hạng có thể bằng 0.",
  y="Thử số lần cộng 4, phần còn chia hết cho 7.")

b(id="cualat", cat="mophong", level="de", title="CỬA LẬT", tep="CUALAT", io="mot", tra="so",
  nghia={"n": "số cửa"},
  src="""
def solve(n):
    a = []
    i = 0
    while i < n:
        a.append(0)
        i = i + 1
    i = 1
    while i <= n:
        j = i
        while j <= n:
            if a[j - 1] == 0:
                a[j - 1] = 1
            else:
                a[j - 1] = 0
            j = j + i
        i = i + 1
    d = 0
    i = 0
    while i < n:
        d = d + a[i]
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 40},
  sub60={"nmin": 3, "nmax": 20000},
  mau=[{"n": 5}, {"n": 10}, {"n": 16}],
  viec="đếm cửa đang mở sau đủ các lượt lật",
  chi="Lúc đầu mọi cửa đều đóng, cửa đánh số từ 1",
  rule="Lượt thứ i lật mọi cửa có số chia hết cho i, làm từ lượt 1 đến lượt n, rồi đếm cửa đang mở",
  vidu="với 5 cửa, sau đủ lượt còn 2 cửa mở",
  muc="số cửa đang mở",
  yeu="Có n cửa ban đầu đóng, đánh số từ 1 đến n. Ở lượt i, lật mọi cửa chia hết cho i. Sau n lượt, đếm số cửa đang mở.",
  y="Lật bội của từng lượt rồi đếm cửa mở.")

b(id="huongdi", cat="mophong", level="tb", title="HƯỚNG QUAY", tep="HUONGDI", io="day", tra="so",
  nghia={"n": "số lệnh", "a": "lệnh, 1 là quay phải và 2 là quay trái"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        if a[i] == 1:
            d = d + 1
        else:
            d = d - 1
        if d == 4:
            d = 0
        if d < 0:
            d = 3
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 2},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 2},
  mau=[{"n": 3, "a": [1, 1, 1]}, {"n": 4, "a": [1, 1, 2, 1]}, {"n": 3, "a": [2, 2, 2]}],
  viec="tìm hướng sau một chuỗi lệnh quay",
  chi="Bắt đầu nhìn hướng 0, quay phải tăng 1, quay trái giảm 1",
  rule="Lệnh 1 thì tăng hướng, lệnh khác thì giảm hướng, hướng 4 quay về 0 và hướng âm quay về 3",
  vidu="ba lệnh quay phải đưa hướng từ 0 đến 3",
  muc="hướng cuối, một số từ 0 đến 3",
  yeu="Bắt đầu ở hướng 0. Lệnh 1 quay phải, lệnh 2 quay trái. Hướng tăng hoặc giảm 1. Qua 3 theo chiều phải thì về 0, qua 0 theo chiều trái thì về 3. In hướng cuối.",
  y="Cộng 1 hoặc trừ 1 rồi kéo về 0..3.")

b(id="bongnay", cat="mophong", level="tb", title="BÓNG NẢY", tep="BONGNAY", io="mot", tra="nhieu",
  nghia={"h": "độ cao ban đầu"},
  src="""
def solve(h):
    c = 0
    truoc = h
    while h > 0:
        truoc = h
        h = h // 2
        c = c + 1
    return c, truoc
""",
  sub40={"hmin": 4, "hmax": 80},
  sub60={"hmin": 4, "hmax": 1000000},
  mau=[{"h": 20}, {"h": 13}, {"h": 9}],
  ra="In ra hai số trên một dòng: số lần nảy rồi độ cao dương cuối cùng.",
  viec="đếm lần nảy cho đến khi bóng nằm yên",
  chi="Mỗi lần nảy, độ cao mới bằng một nửa độ cao cũ, bỏ phần lẻ",
  rule="Còn độ cao lớn hơn 0 thì nhớ độ cao đó rồi thay bằng một nửa, đếm một lần, dừng khi độ cao về 0",
  vidu="cao 20 đi qua 10, 5, 2, 1 rồi 0, hết 5 lần và độ cao dương cuối là 1",
  muc="số lần lấy một nửa và độ cao dương cuối cùng",
  yeu="Độ cao mới bằng phần nguyên của một nửa độ cao cũ. Đếm số lần cho đến khi độ cao về 0 và in độ cao dương cuối cùng.",
  y="Chia đôi cho đến 0, nhớ mức dương cuối.")

b(id="vedich", cat="mophong", level="tb", title="TỚI Ô CUỐI", tep="VEDICH", io="day", tra="yn",
  nghia={"n": "số ô", "a": "số ô được nhảy từ ô đó"},
  src="""
def solve(n, a):
    far = 0
    i = 0
    while i < n:
        if i > far:
            return False
        if i + a[i] > far:
            far = i + a[i]
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 0, "amax": 8},
  sub60={"nmin": 2, "nmax": 100000, "amin": 0, "amax": 1000000},
  mau=[{"n": 3, "a": [2, 0, 1]}, {"n": 3, "a": [1, 0, 2]}, {"n": 4, "a": [1, 2, 0, 1]}],
  viec="xem có nhảy tới được ô cuối không",
  chi="Từ ô i được nhảy sang một ô trong phạm vi a[i] bước",
  rule="Đi từ trái sang phải, nhớ ô xa nhất đã với tới, nếu gặp ô xa hơn mức đó thì in NO, đi hết thì in YES",
  vidu="dãy 2 0 1 với tới hết các ô nên in YES, dãy 1 0 2 thì kẹt ở ô giữa",
  muc="YES nếu tới được ô cuối, NO nếu không",
  yeu="Ô đánh số từ 0. Đứng ở ô i thì được nhảy tối đa a[i] ô về phía sau. Cho biết có thể tới ô cuối cùng hay không.",
  y="Nhớ vị trí xa nhất với tới.")

b(id="octang", cat="mophong", level="nc", title="ỐC LEO MẠNH DẦN", tep="OCTANG", io="ba", tra="so",
  nghia={"h": "độ cao cần tới", "u": "số mét leo trong ngày đầu", "d": "số mét trượt mỗi đêm"},
  src="""
def solve(h, u, d):
    cao = 0
    ngay = 0
    buoc = u
    while cao < h:
        ngay = ngay + 1
        cao = cao + buoc
        if cao >= h:
            return ngay
        cao = cao - d
        if cao < 0:
            cao = 0
        buoc = buoc + 1
    return ngay
""",
  sub40={"hmin": 6, "hmax": 40, "umin": 2, "umax": 10, "dmin": 0, "dmax": 8},
  sub60={"hmin": 6, "hmax": 500, "umin": 2, "umax": 30, "dmin": 0, "dmax": 20},
  mau=[{"h": 10, "u": 3, "d": 2}, {"h": 15, "u": 4, "d": 3}, {"h": 12, "u": 5, "d": 1}],
  viec="tính số ngày ốc leo tới miệng giếng",
  chi="Mỗi ngày sau leo nhiều hơn ngày trước đúng 1 mét, ban đêm trượt d mét",
  rule="Ban ngày cộng số mét của ngày đó, nếu đã tới miệng giếng thì dừng, chưa tới thì trừ d mét và tăng sức leo thêm 1",
  vidu="giếng cao 10, ngày đầu leo 3 và đêm trượt 2 thì tới nơi vào ngày thứ 4",
  muc="ngày ốc chạm độ cao h",
  yeu="Ngày đầu ốc leo u mét. Mỗi ngày sau leo nhiều hơn ngày trước 1 mét. Cuối ngày nếu chưa tới h thì trượt xuống d mét, nhưng không thấp hơn 0. Tìm ngày ốc chạm độ cao h.",
  y="Leo tăng dần, đêm trượt, dừng khi chạm đỉnh trong ngày.")

b(id="tungxuc", cat="mophong", level="nc", title="TUNG CHO ĐỦ", tep="TUNGXUC", io="dayk", tra="nhieu",
  nghia={"n": "số lần tung đã ghi", "k": "tổng cần đạt", "a": "các mặt xúc xắc theo thứ tự"},
  src="""
def solve(n, k, a):
    s = 0
    d = 0
    i = 0
    while i < n:
        if s >= k:
            i = n
        else:
            s = s + a[i]
            d = d + 1
            i = i + 1
    return d, s
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 3, "kmax": 30, "amin": 1, "amax": 8},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 3, "kmax": 1000000, "amin": 1, "amax": 20},
  mau=[{"n": 4, "k": 6, "a": [1, 3, 2, 6]}, {"n": 4, "k": 9, "a": [2, 2, 2, 5]}, {"n": 4, "k": 5, "a": [3, 3, 3, 1]}],
  ra="In ra hai số trên một dòng: số lần đã cộng rồi tổng đạt được.",
  viec="cộng các mặt xúc xắc cho đến khi đủ tổng",
  chi="Cộng từ trái sang phải và dừng khi tổng đã đạt k",
  rule="Còn chưa đủ k và còn mặt chưa cộng thì cộng mặt kế tiếp, rồi in số mặt đã dùng và tổng",
  vidu="các mặt 1 3 2 6 với mức 6 thì cộng ba mặt được đúng 6",
  muc="số mặt đã cộng và tổng sau khi dừng",
  yeu="Cộng các số từ trái sang phải cho đến khi tổng lớn hơn hoặc bằng k, hoặc đã hết dãy. In số phần tử đã cộng và tổng đó.",
  y="Cộng đến khi đủ k hoặc hết dãy.")

# --- Tham lam ---
b(id="thuyen", cat="thamlam", level="de", title="ÍT THUYỀN", tep="THUYEN", io="dayk", tra="so",
  nghia={"n": "số bạn", "k": "sức chở của một thuyền", "a": "cân nặng từng bạn"},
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
    hi = n - 1
    d = 0
    while lo <= hi:
        if a[lo] + a[hi] <= k:
            lo = lo + 1
        hi = hi - 1
        d = d + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 8, "kmax": 20, "amin": 1, "amax": 5},
  sub60={"nmin": 2, "nmax": 400, "kmin": 8, "kmax": 30, "amin": 1, "amax": 5},
  mau=[{"n": 4, "k": 9, "a": [1, 2, 3, 4]}, {"n": 4, "k": 9, "a": [5, 5, 5, 5]}, {"n": 3, "k": 10, "a": [2, 3, 4]}],
  viec="tính số thuyền ít nhất để chở hết bạn",
  chi="Mỗi thuyền chở được nhiều nhất hai bạn",
  rule="Xếp bạn từ nhẹ đến nặng, ghép nhẹ nhất với nặng nhất khi tổng còn không quá sức thuyền",
  vidu="bạn nặng 1 2 3 4 và thuyền sức 9 thì cần 2 thuyền",
  muc="số thuyền ít nhất",
  yeu="Mỗi thuyền chở một hoặc hai bạn, tổng cân nặng không quá k. Tính số thuyền ít nhất để chở hết.",
  y="Xếp tăng rồi ghép hai đầu.")

b(id="haidau", cat="thamlam", level="de", title="LẤY HAI ĐẦU", tep="HAIDAU", io="day", tra="so",
  nghia={"n": "số viên kẹo", "a": "số kẹo từng vị trí"},
  src="""
def solve(n, a):
    lo = 0
    hi = n - 1
    s = 0
    luot = 0
    while lo <= hi:
        if a[lo] >= a[hi]:
            lay = a[lo]
            lo = lo + 1
        else:
            lay = a[hi]
            hi = hi - 1
        if luot == 0:
            s = s + lay
            luot = 1
        else:
            luot = 0
    return s
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [4, 2, 9, 1]}, {"n": 4, "a": [6, 1, 4, 2]}, {"n": 3, "a": [2, 9, 1]}],
  viec="tính số kẹo bạn đi trước lấy được",
  chi="Mỗi lượt chỉ được lấy một trong hai đầu dãy",
  rule="Hai bạn lần lượt lấy đầu đang nhiều kẹo hơn, bạn đi trước lấy các lượt 1, 3, 5",
  vidu="dãy 4 2 9 1 thì bạn đi trước lấy 4 rồi lấy 9, được 13",
  muc="tổng kẹo của bạn đi trước",
  yeu="Hai bạn lần lượt lấy viên ở một trong hai đầu, luôn chọn đầu nhiều hơn. Tính tổng bạn đi trước lấy được.",
  y="Mỗi lượt lấy đầu lớn hơn, cộng lượt của bạn trước.")

b(id="bantra", cat="thamlam", level="de", title="BÁN TRÀ", tep="BANTRA", io="day", tra="yn",
  nghia={"n": "số khách", "a": "mệnh giá tờ tiền của từng khách"},
  src="""
def solve(n, a):
    nam = 5
    muoi = 10
    hai = 20
    ba = 3
    c5 = 0
    c10 = 0
    i = 0
    while i < n:
        x = a[i]
        if x == nam:
            c5 = c5 + 1
        else:
            if x == muoi:
                if c5 == 0:
                    return False
                c5 = c5 - 1
                c10 = c10 + 1
            else:
                if x == hai:
                    if c10 > 0 and c5 > 0:
                        c10 = c10 - 1
                        c5 = c5 - 1
                    else:
                        if c5 >= ba:
                            c5 = c5 - ba
                        else:
                            return False
                else:
                    return False
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 5, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 5, "amax": 20},
  mau=[{"n": 5, "a": [5, 5, 5, 10, 20]}, {"n": 5, "a": [5, 5, 10, 10, 20]}, {"n": 3, "a": [5, 10, 5]}],
  viec="xem có thối được tiền cho mọi khách không",
  chi="Ly trà giá 5, quán lúc đầu chưa có tờ nào",
  rule="Tờ 5 thì giữ lại, tờ 10 cần thối một tờ 5, tờ 20 cần một tờ 10 và một tờ 5 hoặc ba tờ 5",
  vidu="khách đưa 5 5 5 10 20 thì thối được hết và in YES",
  muc="YES nếu thối được cho mọi khách theo đúng thứ tự, NO nếu không",
  yeu="Mỗi ly giá 5. Khách đưa tờ 5, 10 hoặc 20. Tờ khác thì không bán được. Cho biết có thối đúng cho mọi khách hay không.",
  y="Giữ số tờ 5 và tờ 10 để thối.")

b(id="laingay", cat="thamlam", level="tb", title="LÃI NHIỀU NGÀY", tep="LAINGAY", io="day", tra="so",
  nghia={"n": "số ngày", "a": "giá mỗi ngày"},
  src="""
def solve(n, a):
    s = 0
    i = 1
    while i < n:
        if a[i] > a[i - 1]:
            s = s + a[i] - a[i - 1]
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 40},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 3, 2, 5]}, {"n": 5, "a": [4, 1, 5, 2, 6]}, {"n": 3, "a": [3, 1, 2]}],
  viec="cộng mọi đoạn giá tăng của sổ tay",
  chi="Được mua rồi bán nhiều lần, mỗi lần trong một đoạn tăng",
  rule="Đi từ trái sang phải, hễ giá hôm sau cao hơn hôm trước thì cộng phần chênh đó",
  vidu="giá 1 3 2 5 cộng được 2 và 3 nên lãi 5",
  muc="tổng phần giá tăng của các ngày liền nhau",
  yeu="Cộng mọi chỗ giá ngày sau lớn hơn giá ngày ngay trước. Đó là lãi khi bán hết các đoạn tăng.",
  y="Cộng các bước tăng liền kề.")

b(id="kipviec", cat="thamlam", level="tb", title="VIỆC KỊP GIỜ", tep="KIPVIEC", io="day2", tra="so",
  nghia={"n": "số việc", "a": "số giờ làm mỗi việc", "b": "hạn phải xong, tính từ lúc bắt đầu ca"},
  src="""
def solve(n, a, b):
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if a[j] < a[m] or (a[j] == a[m] and b[j] < b[m]):
                m = j
            j = j + 1
        tmp = a[i]
        a[i] = a[m]
        a[m] = tmp
        tmp = b[i]
        b[i] = b[m]
        b[m] = tmp
        i = i + 1
    t = 0
    d = 0
    i = 0
    while i < n:
        t = t + a[i]
        if t <= b[i]:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 10, "amin": 1, "amax": 15, "bmin": 1, "bmax": 40},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000, "bmin": 1, "bmax": 1000000},
  mau=[{"n": 3, "a": [2, 1, 4], "b": [3, 2, 10]}, {"n": 4, "a": [3, 1, 2, 5], "b": [4, 2, 3, 6]}, {"n": 3, "a": [1, 2, 3], "b": [10, 10, 10]}],
  viec="đếm việc xong đúng hạn khi làm việc ngắn trước",
  chi="Làm liên tục, việc ngắn hơn được xếp trước",
  rule="Làm việc ít giờ trước, hai việc cùng giờ thì làm việc có hạn sớm hơn, cộng dồn giờ và đếm việc còn trong hạn",
  vidu="việc 2 giờ hạn 3, việc 1 giờ hạn 2 và việc 4 giờ hạn 10 thì cả ba đều xong",
  muc="số việc xong không muộn hạn",
  yeu="Luôn làm việc ngắn hơn trước. Cùng số giờ thì làm việc có hạn sớm hơn. Đếm số việc có giờ xong không vượt hạn.",
  y="Xếp theo số giờ rồi đếm việc còn trong hạn.")

b(id="nuocmua", cat="thamlam", level="tb", title="NƯỚC TRONG KHE", tep="NUOCMUA", io="day", tra="so",
  nghia={"n": "số cột gạch", "a": "độ cao từng cột"},
  src="""
def solve(n, a):
    trai = []
    phai = []
    i = 0
    while i < n:
        trai.append(0)
        phai.append(0)
        i = i + 1
    trai[0] = a[0]
    i = 1
    while i < n:
        trai[i] = trai[i - 1]
        if a[i] > trai[i]:
            trai[i] = a[i]
        i = i + 1
    phai[n - 1] = a[n - 1]
    i = n - 2
    while i >= 0:
        phai[i] = phai[i + 1]
        if a[i] > phai[i]:
            phai[i] = a[i]
        i = i - 1
    s = 0
    i = 0
    while i < n:
        h = trai[i]
        if phai[i] < h:
            h = phai[i]
        if h > a[i]:
            s = s + h - a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 6, "a": [1, 3, 1, 2, 1, 3]}, {"n": 5, "a": [4, 1, 3, 1, 4]}, {"n": 4, "a": [2, 1, 2, 1]}],
  viec="đếm ô trống chứa được nước giữa các cột",
  chi="Nước đọng tới mức thấp hơn trong hai bức tường cao nhất hai phía",
  rule="Với mỗi cột, lấy mức cao nhất bên trái và bên phải, phần nước là chỗ thấp hơn của hai mức đó trừ độ cao cột",
  vidu="các cột 1 3 1 2 1 3 chứa được 5 ô nước",
  muc="tổng số ô nước đọng lại",
  yeu="Mỗi cột là một chồng ô. Nước đọng trên một cột bằng chỗ thấp hơn của đỉnh cao nhất bên trái và bên phải, trừ chính độ cao cột. Tính tổng ô nước.",
  y="Lấy min của đỉnh trái và đỉnh phải rồi trừ chiều cao.")

b(id="daytang", cat="thamlam", level="nc", title="DÃY CON DÀI", tep="DAYTANG", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = []
    i = 0
    while i < n:
        d.append(1)
        i = i + 1
    i = 1
    while i < n:
        j = 0
        while j < i:
            if a[j] < a[i]:
                if d[j] + 1 > d[i]:
                    d[i] = d[j] + 1
            j = j + 1
        i = i + 1
    m = d[0]
    i = 1
    while i < n:
        if d[i] > m:
            m = d[i]
        i = i + 1
    return m
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 2, 3, 4]}, {"n": 5, "a": [5, 1, 4, 2, 3]}, {"n": 4, "a": [2, 1, 4, 3]}],
  viec="tìm dãy con tăng dài nhất không cần liền nhau",
  chi="Được bỏ bớt số, số được giữ phải đứng sau và lớn hơn số trước đó",
  rule="Với mỗi vị trí, nối vào dãy con tăng dài nhất kết thúc ở một vị trí trước có số nhỏ hơn",
  vidu="dãy 5 1 4 2 3 giữ được 1 2 3 nên dài 3",
  muc="độ dài dãy con tăng nghiêm ngặt dài nhất",
  yeu="Chọn một số phần tử, giữ đúng thứ tự trong dãy, sao cho số sau luôn lớn hơn số trước. Tìm cách chọn dài nhất.",
  y="Với mỗi vị trí nối vào dãy tăng dài nhất phía trước.")

GEN_PH = """function (rng, limit) {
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

CHK_PH = """function (obj, limit) {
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

b(id="phonghop", cat="thamlam", level="nc", title="SỐ PHÒNG HỌP", tep="PHONGHOP", io="day2", tra="so",
  nghia={"n": "số buổi", "a": "giờ bắt đầu", "b": "giờ kết thúc"},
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
    cur = 0
    ans = 0
    while i < n and j < n:
        if a[i] < b[j]:
            cur = cur + 1
            i = i + 1
            if cur > ans:
                ans = cur
        else:
            cur = cur - 1
            j = j + 1
    return ans
""",
  sub40={"nmin": 2, "nmax": 10, "amin": 1, "amax": 15, "bmin": 2, "bmax": 40},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 80, "bmin": 2, "bmax": 300},
  mau=[{"n": 3, "a": [1, 3, 5], "b": [2, 6, 7]}, {"n": 3, "a": [1, 2, 3], "b": [4, 5, 6]}, {"n": 3, "a": [2, 5, 1], "b": [3, 8, 4]}],
  gen_js=GEN_PH, check_js=CHK_PH,
  viec="tính số phòng ít nhất để các buổi không chung phòng khi trùng giờ",
  chi="Buổi kết thúc đúng giờ buổi khác bắt đầu thì dùng lại phòng đó",
  rule="Xếp giờ bắt đầu và giờ kết thúc riêng, gặp giờ bắt đầu trước giờ kết thúc kế thì cần thêm phòng",
  vidu="ba buổi 1-2, 3-6 và 5-7 cần 2 phòng",
  muc="số phòng ít nhất",
  yeu="Mỗi buổi có giờ bắt đầu nhỏ hơn giờ kết thúc. Tính số phòng ít nhất để không có hai buổi trùng giờ phải dùng chung một phòng.",
  y="Xếp giờ vào và giờ ra rồi đếm số buổi đang mở.")

# --- Lưới ---
b(id="daucot", cat="luoi", level="de", title="ĐẦU CUỐI CỘT", tep="DAUCOT", io="luoi", tra="hang",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    out = []
    j = 0
    while j < c:
        if g[0][j] == g[r - 1][j]:
            out.append(j + 1)
        j = j + 1
    return out
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 12},
  sub60={"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [1, 8, 3]]}, {"r": 3, "c": 3, "g": [[4, 1, 2], [5, 6, 7], [4, 8, 9]]}, {"r": 3, "c": 3, "g": [[2, 2, 2], [1, 1, 1], [2, 3, 2]]}],
  ra="In số thứ tự các cột, bắt đầu từ 1, trên một dòng. Nếu không có cột nào thì in một dòng trống.",
  viec="tìm cột có ô trên cùng bằng ô dưới cùng",
  chi="Chỉ so hai ô ở hai đầu mỗi cột",
  rule="Đi từ cột trái sang cột phải, cột nào ô hàng đầu bằng ô hàng cuối thì ghi số thứ tự",
  vidu="cột 1 4 1 và cột 3 6 3 khớp nên in 1 3",
  muc="các số thứ tự cột có hai đầu bằng nhau",
  yeu="Liệt kê số thứ tự các cột, tính từ 1, mà ô trên cùng bằng ô dưới cùng.",
  y="So ô đầu và ô cuối từng cột.")

b(id="hangchan", cat="luoi", level="de", title="HÀNG CHẴN", tep="HANGCHAN", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    buoc = 2
    s = 0
    i = 0
    while i < r:
        if i % buoc == 0:
            j = 0
            while j < c:
                s = s + g[i][j]
                j = j + 1
        i = i + 1
    return s
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15},
  sub60={"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 10000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, {"r": 3, "c": 3, "g": [[2, 1, 4], [3, 3, 3], [5, 6, 1]]}, {"r": 3, "c": 3, "g": [[1, 1, 1], [9, 9, 9], [2, 2, 2]]}],
  viec="cộng các hàng đánh số chẵn",
  chi="Hàng trên cùng là hàng 0 và được tính",
  rule="Cộng hết ô của hàng 0, hàng 2, hàng 4 và cứ thế, bỏ các hàng lẻ",
  vidu="bảng 1 đến 9 thì hàng 0 và hàng 2 cộng được 30",
  muc="tổng các ô thuộc hàng có số thứ tự chẵn",
  yeu="Đánh số hàng từ 0. Cộng mọi ô nằm trên hàng 0, hàng 2, hàng 4 và các hàng chẵn tiếp theo.",
  y="Cộng các hàng có chỉ số chia hết cho 2.")

b(id="dinhngang", cat="luoi", level="de", title="ĐỈNH TRONG HÀNG", tep="DINHNGANG", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        j = 1
        while j + 1 < c:
            if g[i][j] > g[i][j - 1] and g[i][j] > g[i][j + 1]:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15},
  sub60={"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 3, 2], [2, 1, 4], [1, 2, 1]]}, {"r": 3, "c": 4, "g": [[1, 4, 1, 2], [2, 3, 2, 5], [1, 1, 3, 1]]}, {"r": 3, "c": 3, "g": [[2, 5, 1], [1, 1, 1], [3, 4, 2]]}],
  viec="đếm ô cao hơn cả hai ô kề trái phải",
  chi="Ô sát mép trái hoặc mép phải không được tính",
  rule="Trong mỗi hàng, xét ô không phải hai đầu, ô nào lớn hơn cả ô bên trái và ô bên phải thì đếm",
  vidu="hàng 1 3 2 có một đỉnh là ô 3",
  muc="số ô lớn hơn cả hai ô đứng kề trong cùng hàng",
  yeu="Đếm số ô không nằm ở hai đầu hàng và lớn hơn cả ô ngay bên trái lẫn ô ngay bên phải.",
  y="Trong mỗi hàng đếm đỉnh nằm giữa.")

b(id="banghang", cat="luoi", level="tb", title="CÁC HÀNG NHƯ NHAU", tep="BANGHANG", io="luoi", tra="yn",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    i = 1
    while i < r:
        j = 0
        while j < c:
            if g[i][j] != g[0][j]:
                return False
            j = j + 1
        i = i + 1
    return True
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 8},
  sub60={"rmin": 2, "rmax": 80, "cmin": 2, "cmax": 80, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 3], [1, 2, 3], [1, 2, 3]]}, {"r": 3, "c": 3, "g": [[1, 2, 3], [1, 2, 4], [1, 2, 3]]}, {"r": 3, "c": 2, "g": [[4, 5], [4, 5], [4, 5]]}],
  viec="xem mọi hàng của bảng có giống hệt nhau không",
  chi="Từng ô phải khớp với ô cùng cột ở hàng đầu",
  rule="So từng hàng với hàng đầu tiên, gặp một ô khác thì in NO, hết bảng thì in YES",
  vidu="ba hàng đều là 1 2 3 thì in YES",
  muc="YES nếu mọi hàng giống hàng đầu, NO nếu không",
  yeu="Cho biết mọi hàng của bảng có giống hệt hàng đầu tiên hay không.",
  y="So từng hàng với hàng đầu.")

b(id="lechcot", cat="luoi", level="tb", title="LỆCH TỔNG CỘT", tep="LECHCOT", io="luoi", tra="nhieu",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    j = 0
    lo = 0
    hi = 0
    while j < c:
        s = 0
        i = 0
        while i < r:
            s = s + g[i][j]
            i = i + 1
        if j == 0:
            lo = s
            hi = s
        else:
            if s > hi:
                hi = s
            if s < lo:
                lo = s
        j = j + 1
    return hi, lo
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15},
  sub60={"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000},
  mau=[{"r": 3, "c": 3, "g": [[1, 4, 2], [3, 1, 5], [2, 2, 1]]}, {"r": 3, "c": 3, "g": [[5, 1, 1], [1, 1, 4], [1, 1, 1]]}, {"r": 3, "c": 3, "g": [[2, 2, 2], [2, 2, 3], [2, 2, 2]]}],
  ra="In hai số trên một dòng: tổng cột lớn nhất rồi tổng cột nhỏ nhất.",
  viec="tìm tổng cột lớn nhất và tổng cột nhỏ nhất",
  chi="Mỗi cột được cộng riêng từ trên xuống dưới",
  rule="Cộng từng cột, giữ tổng lớn nhất và tổng nhỏ nhất rồi in hai số đó",
  vidu="ba cột tổng 6, 7 và 8 thì in 8 6",
  muc="tổng cột lớn nhất và tổng cột nhỏ nhất",
  yeu="Cộng các ô theo từng cột. In tổng lớn nhất và tổng nhỏ nhất trong các cột đó.",
  y="Lấy max và min của tổng từng cột.")

b(id="tangdoc", cat="luoi", level="tb", title="Ô CAO HƠN", tep="TANGDOC", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 1
    while i < r:
        j = 0
        while j < c:
            if g[i][j] > g[i - 1][j]:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15},
  sub60={"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 4, 2], [3, 1, 5], [2, 2, 1]]}, {"r": 3, "c": 3, "g": [[2, 2, 2], [1, 3, 2], [4, 3, 1]]}, {"r": 3, "c": 3, "g": [[1, 1, 1], [2, 2, 2], [3, 3, 3]]}],
  viec="đếm ô lớn hơn ô ngay phía trên",
  chi="Hàng trên cùng không có ô phía trên nên không đếm",
  rule="Từ hàng thứ hai trở xuống, ô nào lớn hơn ô cùng cột ở hàng ngay trên thì đếm",
  vidu="bảng có hàng 1 4 2 rồi 3 1 5 thì hai ô 3 và 5 cao hơn ô trên",
  muc="số ô lớn hơn ô ngay phía trên",
  yeu="Đếm số ô có hàng lớn hơn 0 và lớn hơn ô cùng cột ở hàng ngay phía trên.",
  y="So mỗi ô với ô ngay trên nó.")

b(id="lechhang", cat="luoi", level="nc", title="ĐỘ LỆCH HÀNG", tep="LECHHANG", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    s = 0
    i = 0
    while i < r:
        hi = g[i][0]
        lo = g[i][0]
        j = 1
        while j < c:
            if g[i][j] > hi:
                hi = g[i][j]
            if g[i][j] < lo:
                lo = g[i][j]
            j = j + 1
        s = s + hi - lo
        i = i + 1
    return s
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20},
  sub60={"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 4, 2], [3, 1, 5], [2, 2, 1]]}, {"r": 3, "c": 3, "g": [[5, 1, 1], [1, 1, 4], [2, 6, 2]]}, {"r": 3, "c": 3, "g": [[1, 2, 3], [4, 4, 4], [2, 8, 1]]}],
  viec="cộng độ chênh của từng hàng",
  chi="Độ chênh một hàng là số lớn nhất trừ số nhỏ nhất trên hàng đó",
  rule="Với mỗi hàng, lấy số lớn nhất trừ số nhỏ nhất, rồi cộng các hiệu đó",
  vidu="ba hàng lệch 3, 4 và 1 nên tổng là 8",
  muc="tổng độ chênh của mọi hàng",
  yeu="Với mỗi hàng, tính số lớn nhất trừ số nhỏ nhất. Cộng các hiệu đó lại.",
  y="Mỗi hàng lấy max trừ min rồi cộng.")

b(id="cotdx", cat="luoi", level="nc", title="CỘT ĐỐI XỨNG", tep="COTDX", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    j = 0
    while j < c:
        ok = 1
        i = 0
        while i < r // 2:
            if g[i][j] != g[r - 1 - i][j]:
                ok = 0
            i = i + 1
        d = d + ok
        j = j + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 12},
  sub60={"rmin": 2, "rmax": 80, "cmin": 2, "cmax": 80, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 2, 1], [3, 4, 3], [1, 5, 1]]}, {"r": 3, "c": 3, "g": [[2, 1, 2], [3, 4, 3], [5, 1, 5]]}, {"r": 3, "c": 3, "g": [[1, 4, 1], [2, 5, 2], [1, 6, 1]]}],
  viec="đếm cột đọc từ trên xuống giống từ dưới lên",
  chi="Ô trên cùng phải bằng ô dưới cùng, rồi lần vào phía trong",
  rule="Với mỗi cột, so ô phía trên với ô đối xứng phía dưới, cột nào khớp hết thì đếm",
  vidu="cột 1 3 1 và cột 1 3 1 ở hai bên thì đếm được 2",
  muc="số cột đối xứng",
  yeu="Đếm số cột mà dãy ô đọc từ trên xuống giống đọc từ dưới lên.",
  y="Mỗi cột so đối xứng theo chiều dọc rồi đếm.")

# --- Sắp xếp ---
b(id="vitrimin", cat="sapxep", level="de", title="VỊ TRÍ NHỎ", tep="VITRIMIN", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    m = a[0]
    out = []
    out.append(1)
    i = 1
    while i < n:
        if a[i] < m:
            m = a[i]
            out = []
            out.append(i + 1)
        else:
            if a[i] == m:
                out.append(i + 1)
        i = i + 1
    return out
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [3, 1, 4, 1, 5]}, {"n": 5, "a": [5, 4, 6, 2, 8]}, {"n": 4, "a": [2, 6, 1, 1]}],
  ra="In các vị trí, tính từ 1, trên một dòng, cách nhau bởi một dấu cách.",
  viec="ghi mọi vị trí của số nhỏ nhất",
  chi="Vị trí đầu tiên trong dãy được đánh số 1",
  rule="Nhớ số nhỏ nhất, gặp số nhỏ hơn thì xóa các vị trí cũ, gặp đúng số đó thì ghi thêm vị trí",
  vidu="dãy 3 1 4 1 5 có số nhỏ nhất 1 ở vị trí 2 và 4",
  muc="các vị trí của số nhỏ nhất",
  yeu="Tìm số nhỏ nhất và in mọi vị trí của số đó, tính từ 1, theo thứ tự từ trái sang phải.",
  y="Một lượt giữ min và ghi vị trí.")

b(id="socuoi", cat="sapxep", level="de", title="GIỐNG SỐ CUỐI", tep="SOCUOI", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    moc = a[n - 1]
    d = 0
    i = 0
    while i < n:
        if a[i] == moc:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 3, 2, 3]}, {"n": 4, "a": [4, 4, 4, 1]}, {"n": 5, "a": [5, 1, 5, 5, 2]}],
  viec="đếm số phần tử bằng phần tử cuối",
  chi="Phần tử cuối cũng được tính vào số lần",
  rule="Lấy số ở cuối dãy rồi đếm mọi vị trí có đúng số đó, kể cả vị trí cuối",
  vidu="dãy 1 3 2 3 có số cuối 3 và gặp đúng 2 lần",
  muc="số lần xuất hiện của phần tử cuối",
  yeu="Đếm số phần tử bằng đúng phần tử đứng cuối dãy.",
  y="Nhớ phần tử cuối rồi đếm.")

b(id="xepdoi", cat="sapxep", level="de", title="CHIA HẾT ĐỨNG TRƯỚC", tep="XEPDOI", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    moc = 3
    b = []
    c = []
    i = 0
    while i < n:
        if a[i] % moc == 0:
            b.append(a[i])
        else:
            c.append(a[i])
        i = i + 1
    i = 0
    while i < len(c):
        b.append(c[i])
        i = i + 1
    return b
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [1, 3, 2, 6, 4]}, {"n": 4, "a": [4, 9, 1, 3]}, {"n": 4, "a": [3, 1, 6, 2]}],
  ra="In ra n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="đưa số chia hết cho 3 lên trước",
  chi="Trong mỗi nhóm vẫn giữ thứ tự ban đầu",
  rule="Lấy các số chia hết cho 3 theo thứ tự cũ, rồi lấy các số còn lại theo thứ tự cũ",
  vidu="dãy 1 3 2 6 4 trở thành 3 6 1 2 4",
  muc="dãy sau khi số chia hết cho 3 đứng trước",
  yeu="Đưa mọi số chia hết cho 3 lên trước các số còn lại. Trong mỗi nhóm, giữ nguyên thứ tự cũ.",
  y="Gom số chia hết cho 3 rồi gom số còn lại.")

b(id="timcuoi", cat="sapxep", level="tb", title="LẦN CUỐI GẶP", tep="TIMCUOI", io="dayk", tra="so", cho_am=True,
  nghia={"n": "số phần tử", "k": "số cần tìm", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    vi = -1
    i = 0
    while i < n:
        if a[i] == k:
            vi = i + 1
        i = i + 1
    return vi
""",
  sub40={"nmin": 2, "nmax": 20, "kmin": 1, "kmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "k": 7, "a": [4, 1, 7, 1, 7]}, {"n": 5, "k": 2, "a": [5, 2, 8, 2, 6]}, {"n": 4, "k": 4, "a": [4, 4, 1, 4]}],
  viec="tìm lần cuối số k xuất hiện",
  chi="Vị trí được đánh từ 1 theo thứ tự từ trái sang phải",
  rule="Đi một lượt, mỗi lần gặp đúng k thì nhớ vị trí mới, nếu không gặp lần nào thì in -1",
  vidu="dãy 4 1 7 1 7 với số 7 thì lần cuối ở vị trí 5",
  muc="vị trí cuối cùng của k, hoặc -1 nếu không có",
  yeu="Tìm vị trí cuối cùng của số k trong dãy, tính từ 1. Nếu k không xuất hiện thì in -1.",
  y="Nhớ vị trí mỗi lần gặp k.")

b(id="loainhau", cat="sapxep", level="tb", title="MẤY LOẠI SỐ", tep="LOAINHAU", io="day", tra="so",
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
    d = 1
    i = 1
    while i < n:
        if a[i] != a[i - 1]:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 15, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 2, 1, 2]}, {"n": 5, "a": [3, 1, 2, 3, 4]}, {"n": 4, "a": [5, 5, 5, 1]}],
  viec="đếm có bao nhiêu giá trị khác nhau",
  chi="Hai số bằng nhau chỉ được tính một lần",
  rule="Xếp các số từ nhỏ đến lớn, rồi đếm mỗi chỗ số khác số đứng ngay trước",
  vidu="dãy 1 2 1 2 chỉ có hai giá trị khác nhau",
  muc="số giá trị khác nhau trong dãy",
  yeu="Đếm số lượng các giá trị khác nhau xuất hiện trong dãy.",
  y="Xếp tăng rồi đếm chỗ giá trị đổi.")

b(id="daonua", cat="sapxep", level="tb", title="ĐẢO NỬA ĐẦU", tep="DAONUA", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 0
    j = n // 2 - 1
    while i < j:
        tmp = a[i]
        a[i] = a[j]
        a[j] = tmp
        i = i + 1
        j = j - 1
    return a
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [1, 2, 3, 4, 5]}, {"n": 4, "a": [6, 5, 4, 3]}, {"n": 6, "a": [1, 2, 3, 4, 5, 6]}],
  ra="In ra n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="đảo ngược nửa đứng phía trước của dãy",
  chi="Nếu số phần tử lẻ thì phần tử giữa giữ nguyên",
  rule="Chỉ đảo các phần tử thuộc nửa trước, nửa sau và phần tử giữa nếu có thì giữ nguyên chỗ",
  vidu="dãy 1 2 3 4 5 đảo hai số đầu thành 2 1 3 4 5",
  muc="dãy sau khi đảo ngược nửa đầu",
  yeu="Đảo ngược nửa đầu của dãy. Nửa đầu có số phần tử bằng một nửa n, bỏ phần lẻ. Nửa sau giữ nguyên.",
  y="Đảo các vị trí thuộc nửa đầu.")

b(id="daylien", cat="sapxep", level="nc", title="DÃY LIỀN SỐ", tep="DAYLIEN", io="day", tra="so",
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
    best = 1
    cur = 1
    i = 1
    while i < n:
        if a[i] == a[i - 1]:
            i = i + 1
        else:
            ke = a[i - 1] + 1
            if a[i] == ke:
                cur = cur + 1
                if cur > best:
                    best = cur
            else:
                cur = 1
            i = i + 1
    return best
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 3, 2, 4]}, {"n": 5, "a": [8, 1, 3, 2, 9]}, {"n": 4, "a": [5, 5, 6, 7]}],
  viec="tìm chuỗi số liên tiếp dài nhất",
  chi="Hai số cách nhau đúng 1 thì được nối, số lặp không làm đứt chuỗi",
  rule="Xếp số từ nhỏ đến lớn, bỏ qua số trùng, kéo dài cụm khi số sau đúng bằng số trước cộng 1",
  vidu="các số 1 3 2 4 xếp lại thành 1 2 3 4 nên dài 4",
  muc="độ dài lớn nhất của một cụm số liên tiếp",
  yeu="Sau khi gom các giá trị, tìm cụm dài nhất gồm các số liên tiếp, số sau hơn số trước đúng 1. Số xuất hiện nhiều lần chỉ tính một.",
  y="Xếp tăng, bỏ trùng, kéo cụm số liền nhau.")

b(id="capgan", cat="sapxep", level="nc", title="CẶP GẦN NHAU", tep="CAPGAN", io="day", tra="nhieu",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    bi = 0
    bj = 1
    diff = a[0] - a[1]
    if diff < 0:
        diff = 0 - diff
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            d = a[i] - a[j]
            if d < 0:
                d = 0 - d
            if d < diff:
                diff = d
                bi = i
                bj = j
            j = j + 1
        i = i + 1
    return bi + 1, bj + 1
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 30},
  sub60={"nmin": 2, "nmax": 200, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 5, 3, 8]}, {"n": 5, "a": [4, 1, 6, 2, 9]}, {"n": 4, "a": [7, 1, 4, 2]}],
  ra="In hai vị trí trên một dòng, tính từ 1, vị trí trái trước.",
  viec="tìm hai vị trí có hai số gần nhau nhất",
  chi="Nếu nhiều cặp cùng độ lệch thì lấy cặp gặp trước khi đi từ trái",
  rule="Xét mọi cặp vị trí, giữ cặp có hiệu tuyệt đối nhỏ nhất, hòa thì giữ cặp đã gặp trước",
  vidu="dãy 1 5 3 8 có cặp 1 và 3 ở vị trí 1 và 3",
  muc="hai vị trí của cặp có độ lệch nhỏ nhất",
  yeu="Tìm hai vị trí khác nhau có hai số lệch nhau ít nhất. In hai vị trí đó, tính từ 1, số nhỏ hơn đứng trước. Nếu có nhiều cặp, chọn cặp có vị trí trái nhỏ hơn, rồi đến vị trí phải nhỏ hơn.",
  y="Duyệt mọi cặp và giữ độ lệch nhỏ nhất.")

# --- Trò chơi ---
b(id="setbong", cat="trochoi", level="de", title="SET BÓNG", tep="SETBONG", io="day", tra="so",
  nghia={"n": "số điểm đã ghi", "a": "người ghi điểm, 1 là bạn A và số khác là bạn B"},
  src="""
def solve(n, a):
    moc = 4
    ban = 1
    p = 0
    q = 0
    i = 0
    while i < n:
        if a[i] == ban:
            p = p + 1
        else:
            q = q + 1
        if p >= moc or q >= moc:
            i = n
        else:
            i = i + 1
    if p > q:
        return 1
    if q > p:
        return 2
    return 0
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 2},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 2},
  mau=[{"n": 5, "a": [1, 1, 2, 1, 1]}, {"n": 5, "a": [2, 2, 1, 2, 2]}, {"n": 4, "a": [1, 2, 1, 1]}],
  viec="xem ai chạm 4 điểm trước",
  chi="Số 1 là điểm của bạn A, số khác là điểm của bạn B",
  rule="Cộng điểm lần lượt, dừng khi một bạn đủ 4 điểm, bạn nào nhiều điểm hơn thì in số của bạn đó",
  vidu="chuỗi 1 1 2 1 1 thì bạn A có 4 điểm và in 1",
  muc="1 nếu A nhiều điểm hơn, 2 nếu B nhiều điểm hơn, 0 nếu hòa",
  yeu="Đọc lần lượt các điểm. Số 1 cộng cho A, số khác cộng cho B. Dừng khi một bạn đủ 4 điểm. In 1 nếu A hơn, 2 nếu B hơn, 0 nếu hòa.",
  y="Cộng điểm và dừng khi một bạn đủ 4.")

GEN_LAT = """function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var k = rng.int(limit.kmin, limit.kmax);
  var a = [];
  var i;
  for (i = 0; i < n; i++) a.push(rng.int(1, k));
  return { n: n, k: k, a: a };
}"""

CHK_LAT = """function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  var i;
  for (i = 0; i < obj.n; i++) {
    if (!SoanDe.soNguyen(obj.a[i], 1, obj.k)) return false;
  }
  return true;
}"""

b(id="latbai", cat="trochoi", level="de", title="LẬT BÀI", tep="LATBAI", io="dayk", tra="so",
  nghia={"n": "số lần lật", "k": "số quân bài", "a": "số thứ tự quân được lật mỗi lần"},
  src="""
def solve(n, k, a):
    b = []
    i = 0
    while i <= k:
        b.append(0)
        i = i + 1
    i = 0
    while i < n:
        v = a[i]
        if b[v] == 0:
            b[v] = 1
        else:
            b[v] = 0
        i = i + 1
    d = 0
    i = 1
    while i <= k:
        d = d + b[i]
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 8, "amin": 1, "amax": 8},
  sub60={"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 100000, "amin": 1, "amax": 100000},
  mau=[{"n": 4, "k": 4, "a": [1, 2, 1, 3]}, {"n": 5, "k": 5, "a": [2, 2, 4, 5, 4]}, {"n": 3, "k": 3, "a": [1, 2, 3]}],
  gen_js=GEN_LAT, check_js=CHK_LAT,
  viec="đếm quân bài đang nằm ngửa sau các lần lật",
  chi="Mỗi quân bắt đầu úp, lật một lần thì đổi mặt",
  rule="Lần lượt lật đúng quân được chỉ, quân đang úp thành ngửa và quân đang ngửa thành úp, rồi đếm quân ngửa",
  vidu="lật 1 2 1 3 thì quân 2 và quân 3 còn ngửa, được 2",
  muc="số quân đang ngửa",
  yeu="Có k quân bài đánh số từ 1 đến k, ban đầu đều úp. Mỗi số trong dãy là một lần lật quân đó. Đếm số quân đang ngửa khi xong.",
  y="Lật đúng quân được chỉ rồi đếm mặt ngửa.")

b(id="anmax", cat="trochoi", level="de", title="ĂN NHIỀU NHẤT", tep="ANMAX", io="hai", tra="so",
  nghia={"n": "số kẹo trong đĩa", "k": "số kẹo nhiều nhất một lượt được lấy"},
  src="""
def solve(n, k):
    s = 0
    luot = 0
    while n > 0:
        lay = k
        if lay > n:
            lay = n
        if luot == 0:
            s = s + lay
            luot = 1
        else:
            luot = 0
        n = n - lay
    return s
""",
  sub40={"nmin": 4, "nmax": 40, "kmin": 2, "kmax": 8},
  sub60={"nmin": 4, "nmax": 1000000, "kmin": 2, "kmax": 30},
  mau=[{"n": 10, "k": 3}, {"n": 11, "k": 4}, {"n": 8, "k": 3}],
  viec="tính số kẹo bạn đi trước ăn được",
  chi="Mỗi lượt lấy đúng k viên, gần hết thì lấy phần còn lại",
  rule="Hai bạn thay phiên, luôn lấy nhiều nhất có thể, cộng những viên của bạn đi trước",
  vidu="đĩa 10 viên và mỗi lượt lấy 3 thì bạn đi trước lấy 3 rồi 3, được 6",
  muc="số kẹo bạn đi trước lấy được",
  yeu="Đĩa có n viên. Mỗi lượt lấy đúng k viên, nếu còn ít hơn thì lấy hết. Hai bạn thay phiên và bạn A đi trước. Tính số kẹo A lấy được.",
  y="Mỗi lượt lấy min của k và số còn, cộng lượt của A.")

b(id="hangdeu", cat="trochoi", level="tb", title="HÀNG ĐỒNG SỐ", tep="HANGDEU", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        ok = 1
        j = 1
        while j < c:
            if g[i][j] != g[i][0]:
                ok = 0
            j = j + 1
        d = d + ok
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 8},
  sub60={"rmin": 2, "rmax": 80, "cmin": 2, "cmax": 80, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 1, 1], [2, 2, 2], [3, 3, 4]]}, {"r": 3, "c": 3, "g": [[1, 2, 1], [3, 3, 3], [4, 5, 6]]}, {"r": 3, "c": 3, "g": [[5, 5, 5], [1, 1, 2], [4, 4, 4]]}],
  viec="đếm hàng có mọi ô bằng nhau",
  chi="Cả hàng chỉ cần giống ô đầu của chính hàng đó",
  rule="Với mỗi hàng, so các ô còn lại với ô đầu hàng, hàng nào khớp hết thì đếm",
  vidu="hai hàng 1 1 1 và 2 2 2 thì đếm được 2",
  muc="số hàng có các ô bằng nhau",
  yeu="Đếm số hàng mà mọi ô trên hàng đó bằng nhau.",
  y="Mỗi hàng so với ô đầu hàng.")

b(id="cach123", cat="trochoi", level="tb", title="BƯỚC MỘT HAI BA", tep="CACH123", io="mot", tra="so",
  nghia={"n": "số bậc thang"},
  src="""
def solve(n):
    x = 1
    y = 2
    z = 4
    i = 3
    while i < n:
        t = x + y + z
        x = y
        y = z
        z = t
        i = i + 1
    return z
""",
  sub40={"nmin": 3, "nmax": 12},
  sub60={"nmin": 3, "nmax": 40},
  mau=[{"n": 4}, {"n": 6}, {"n": 5}],
  viec="đếm số cách bước lên hết bậc thang",
  chi="Mỗi bước được đi 1 bậc, 2 bậc hoặc 3 bậc",
  rule="Muốn tới bậc n thì bước cuối có thể xuất phát từ bậc n trừ 1, n trừ 2 hoặc n trừ 3",
  vidu="lên 4 bậc thì có 7 cách",
  muc="số cách lên hết n bậc",
  yeu="Mỗi bước đi 1, 2 hoặc 3 bậc. Đếm số cách đi để tổng số bậc đúng bằng n.",
  y="Cách tới bậc này bằng tổng ba bậc liền trước.")

b(id="diempha", cat="trochoi", level="tb", title="CÁCH BIỆT LỚN", tep="DIEMPHA", io="day", tra="so",
  nghia={"n": "số điểm đã ghi", "a": "người ghi điểm, 1 là đội A và số khác là đội B"},
  src="""
def solve(n, a):
    ban = 1
    p = 0
    q = 0
    m = 0
    i = 0
    while i < n:
        if a[i] == ban:
            p = p + 1
        else:
            q = q + 1
        d = p - q
        if d < 0:
            d = q - p
        if d > m:
            m = d
        i = i + 1
    return m
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 2},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 2},
  mau=[{"n": 5, "a": [1, 1, 2, 1, 1]}, {"n": 6, "a": [2, 1, 2, 1, 2, 1]}, {"n": 4, "a": [1, 1, 1, 2]}],
  viec="tìm cách biệt điểm lớn nhất trong trận",
  chi="Số 1 là điểm của đội A, số khác là điểm của đội B",
  rule="Cộng dần tỉ số, sau mỗi điểm lấy hiệu hai đội và giữ hiệu lớn nhất",
  vidu="chuỗi 1 1 2 1 1 có cách biệt lớn nhất là 3",
  muc="cách biệt lớn nhất từng xuất hiện",
  yeu="Đọc lần lượt các điểm. Số 1 cộng cho đội A, số khác cộng cho đội B. Tìm cách biệt lớn nhất sau mỗi điểm.",
  y="Vừa cộng điểm vừa giữ hiệu lớn nhất.")

b(id="suaxau", cat="trochoi", level="nc", title="SỬA THÀNH XÂU", tep="SUAXAU", io="hai_xau", tra="so",
  nghia={"s": "xâu đang có", "t": "xâu cần đạt"},
  src="""
def solve(s, t):
    n = len(s)
    m = len(t)
    dp = []
    i = 0
    while i <= n:
        row = []
        j = 0
        while j <= m:
            row.append(0)
            j = j + 1
        dp.append(row)
        i = i + 1
    i = 0
    while i <= n:
        dp[i][0] = i
        i = i + 1
    j = 0
    while j <= m:
        dp[0][j] = j
        j = j + 1
    i = 1
    while i <= n:
        j = 1
        while j <= m:
            if s[i - 1] == t[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                x = dp[i - 1][j]
                if dp[i][j - 1] < x:
                    x = dp[i][j - 1]
                if dp[i - 1][j - 1] < x:
                    x = dp[i - 1][j - 1]
                dp[i][j] = x + 1
            j = j + 1
        i = i + 1
    return dp[n][m]
""",
  sub40={"lmin": 2, "lmax": 6, "l2min": 2, "l2max": 6},
  sub60={"lmin": 2, "lmax": 30, "l2min": 2, "l2max": 30},
  mau=[{"s": "cat", "t": "dog"}, {"s": "book", "t": "back"}, {"s": "aa", "t": "ab"}],
  viec="đếm ít lần sửa nhất để biến xâu này thành xâu kia",
  chi="Một lần sửa được đổi một chữ, xóa một chữ hoặc thêm một chữ",
  rule="Sửa dần từng chữ, nếu hai chữ đang xét giống nhau thì không tốn lượt, khác nhau thì lấy cách ít lượt nhất",
  vidu="xâu cat thành dog phải đổi cả ba chữ nên cần 3 lần",
  muc="số lần sửa ít nhất",
  yeu="Mỗi lần được đổi một chữ, xóa một chữ hoặc chèn một chữ. Tìm số lần ít nhất để biến xâu thứ nhất thành xâu thứ hai.",
  y="Bảng các cách sửa tiền tố, lấy cách ít lần nhất.")

b(id="demdao", cat="trochoi", level="nc", title="ĐẾM HÒN ĐẢO", tep="DEMDAO", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "ô, số dương là đất và 0 là nước"},
  src="""
def solve(r, c, g):
    seen = []
    i = 0
    while i < r:
        row = []
        j = 0
        while j < c:
            row.append(0)
            j = j + 1
        seen.append(row)
        i = i + 1
    d = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            if g[i][j] > 0 and seen[i][j] == 0:
                d = d + 1
                st = []
                st.append(i)
                st.append(j)
                seen[i][j] = 1
                dau = 0
                while dau < len(st):
                    x = st[dau]
                    y = st[dau + 1]
                    dau = dau + 2
                    if x > 0:
                        if g[x - 1][y] > 0 and seen[x - 1][y] == 0:
                            seen[x - 1][y] = 1
                            st.append(x - 1)
                            st.append(y)
                    if x + 1 < r:
                        if g[x + 1][y] > 0 and seen[x + 1][y] == 0:
                            seen[x + 1][y] = 1
                            st.append(x + 1)
                            st.append(y)
                    if y > 0:
                        if g[x][y - 1] > 0 and seen[x][y - 1] == 0:
                            seen[x][y - 1] = 1
                            st.append(x)
                            st.append(y - 1)
                    if y + 1 < c:
                        if g[x][y + 1] > 0 and seen[x][y + 1] == 0:
                            seen[x][y + 1] = 1
                            st.append(x)
                            st.append(y + 1)
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 1},
  sub60={"rmin": 2, "rmax": 15, "cmin": 2, "cmax": 15, "amin": 0, "amax": 1},
  mau=[{"r": 3, "c": 3, "g": [[1, 0, 1], [0, 0, 1], [1, 1, 0]]}, {"r": 3, "c": 4, "g": [[1, 1, 0, 1], [0, 0, 0, 0], [1, 0, 1, 1]]}, {"r": 3, "c": 3, "g": [[1, 1, 0], [1, 0, 0], [0, 0, 1]]}],
  viec="đếm số hòn đảo trên bản đồ",
  chi="Ô dương là đất, ô 0 là nước, đất kề theo bốn hướng thì cùng một đảo",
  rule="Gặp ô đất chưa thăm thì đếm một đảo mới, rồi loang sang các ô đất kề trên dưới trái phải",
  vidu="bảng có cụm một ô, cụm hai ô bên phải và cụm hai ô dưới thì có 3 đảo",
  muc="số hòn đảo",
  yeu="Ô lớn hơn 0 là đất, ô 0 là nước. Hai ô đất kề cạnh trên, dưới, trái hoặc phải thuộc cùng một đảo. Đếm số đảo.",
  y="Mỗi ô đất chưa thăm là một đảo, loang bốn hướng.")
