"""Đợt 8 — 96 bài gốc, stt 480–575. Mỗi hàm là một thuật toán riêng."""
from .lo_g import S, hop_chi, hop_quy, hop_viec

BAI = []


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
    stt = 480 + len(BAI)
    try:
        sk.cau_chuyen(stt, kw)
    except sk.LoiBai as e:
        raise RuntimeError(kw["id"] + " stt %s: %s" % (stt, e))
    BAI.append(kw)


# --- Số học ---
b(id="nhomhai", cat="sohoc", level="de", title="NHÓM HAI CHỮ", tep="NHOMHAI", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = str(n)
    if len(s) % 2 == 1:
        s = "0" + s
    t = 0
    i = 0
    while i < len(s):
        chuc = ord(s[i]) - ord("0")
        don = ord(s[i + 1]) - ord("0")
        t = t + chuc * 10 + don
        i = i + 2
    return t
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 1908}],
  viec="cộng các nhóm hai chữ số từ phải sang",
  chi="Mỗi nhóm là hai chữ đứng cạnh nhau tính từ hàng đơn vị",
  rule="Lấy hai chữ cuối thành một số rồi cộng vào, bỏ hai chữ đó, làm đến khi hết chữ",
  vidu="số 3142 tách thành 42 và 31, cộng được 73",
  muc="tổng các nhóm hai chữ số",
  yeu="Tách n thành từng nhóm hai chữ số tính từ phải sang trái, rồi cộng các nhóm đó. Nếu còn một chữ thì nhóm đó chính là chữ ấy.",
  y="Cộng n lấy dư 100 rồi chia 100.")

b(id="demmax", cat="sohoc", level="de", title="ĐẾM VÀ CHỮ LỚN", tep="DEMMAX", io="mot", tra="nhieu",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    d = 0
    m = 0
    while n > 0:
        x = n % 10
        if x > m:
            m = x
        d = d + 1
        n = n // 10
    return d, m
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 1908}],
  viec="đếm số chữ và tìm chữ số lớn nhất",
  chi="Hai kết quả được ghi trên cùng một dòng",
  rule="Vừa đếm mỗi chữ số vừa nhớ chữ lớn nhất gặp được, rồi in cả hai số",
  vidu="số 5826 có 4 chữ và chữ lớn nhất là 8",
  muc="số lượng chữ số và chữ số lớn nhất",
  yeu="In số lượng chữ số của n và chữ số lớn nhất của n, hai số cách nhau bởi một dấu cách.",
  y="Một lượt đếm chữ và cập nhật chữ lớn.")

b(id="xenle", cat="sohoc", level="de", title="CHỮ XEN KẼ", tep="XENLE", io="mot", tra="yn",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = str(n)
    i = 0
    ok = 1
    while i < len(s):
        d = int(s[i])
        if i % 2 == 0:
            if d % 2 == 0:
                ok = 0
        else:
            if d % 2 == 1:
                ok = 0
        i = i + 1
    if ok == 1:
        return True
    return False
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 1234}, {"n": 3142}, {"n": 5678}],
  viec="xem các chữ số có xen lẻ chẵn không",
  chi="Chữ đầu phải là lẻ, chữ kế là chẵn, rồi lại lẻ, cứ thế",
  rule="Đọc từ trái sang, vị trí lẻ tính từ 1 phải là chữ lẻ và vị trí chẵn phải là chữ chẵn",
  vidu="số 1234 đúng xen kẽ, số 3142 thì hai chữ đầu đều lẻ",
  muc="YES nếu chữ số xen lẻ chẵn đúng quy tắc, NO nếu không",
  yeu="In YES nếu đọc từ trái sang phải, chữ ở vị trí 1, 3, 5, ... là chữ lẻ và chữ ở vị trí 2, 4, 6, ... là chữ chẵn. Ngược lại in NO.",
  y="Kiểm tra tính chẵn lẻ theo vị trí từ trái.")

b(id="tichkhac", cat="sohoc", level="tb", title="TÍCH BỎ CHỮ KHÔNG", tep="TICHKHAC", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    t = 1
    while n > 0:
        d = n % 10
        if d != 0:
            t = t * d
        n = n // 10
    return t
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 1024}],
  viec="nhân các chữ số khác không",
  chi="Chữ số 0 bị bỏ qua, không được nhân vào",
  rule="Lần lượt nhân các chữ số khác 0 của n, chữ 0 thì bỏ qua",
  vidu="số 3142 có tích 3 nhân 1 nhân 4 nhân 2 bằng 24",
  muc="tích các chữ số khác 0",
  yeu="Tính tích các chữ số khác 0 của n. Chữ số 0 không được đưa vào phép nhân.",
  y="Nhân mọi chữ khác 0.")

b(id="vuotdau", cat="sohoc", level="tb", title="CHỮ VƯỢT ĐẦU", tep="VUOTDAU", io="mot", tra="hang", cho_am=True,
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = str(n)
    dau = int(s[0])
    out = []
    i = 1
    while i < len(s):
        if int(s[i]) > dau:
            out.append(i + 1)
        i = i + 1
    if len(out) == 0:
        out.append(-1)
    return out
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 5826}, {"n": 3142}, {"n": 5432}],
  viec="tìm vị trí các chữ lớn hơn chữ đầu",
  chi="Vị trí tính từ 1, từ trái sang phải, không tính chữ đầu",
  rule="So từng chữ bên phải với chữ đầu tiên, chữ nào lớn hơn thì ghi vị trí của chữ đó",
  vidu="số 5826 có chữ 8 ở vị trí 2 và chữ 6 ở vị trí 4",
  muc="các vị trí chữ số lớn hơn chữ số đầu, hoặc -1 nếu không có",
  yeu="In các vị trí, tính từ 1, của những chữ số lớn hơn chữ số đầu tiên. Nếu không có chữ nào như vậy thì in -1.",
  y="So với chữ đầu, ghi vị trí lớn hơn.")

b(id="rutve", cat="sohoc", level="tb", title="RÚT VỀ MỘT CHỮ", tep="RUTVE", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    while n > 9:
        s = 0
        x = n
        while x > 0:
            s = s + (x % 10)
            x = x // 10
        n = s
    return n
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 1908}],
  viec="cộng chữ số lặp lại đến khi còn một chữ",
  chi="Mỗi lượt thay số cũ bằng tổng các chữ số của chính nó",
  rule="Cộng các chữ số của số đang có, được số mới, làm lại cho đến khi còn đúng một chữ số",
  vidu="số 5826 cộng được 21, rồi 2 cộng 1 được 3",
  muc="chữ số còn lại sau khi rút",
  yeu="Thay n bằng tổng các chữ số của n, lặp lại đến khi chỉ còn một chữ số. In chữ số đó.",
  y="Lặp tổng chữ số đến khi còn một chữ.")

b(id="muvitri", cat="sohoc", level="nc", title="LŨY THỪA THEO CHỖ", tep="MUVITRI", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = 0
    i = 1
    while n > 0:
        d = n % 10
        p = 1
        k = 1
        while k <= i:
            p = p * d
            k = k + 1
        s = s + p
        i = i + 1
        n = n // 10
    return s
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 1908}],
  viec="cộng lũy thừa của từng chữ theo vị trí",
  chi="Chữ hàng đơn vị mũ 1, chữ kế bên trái mũ 2, rồi mũ 3, cứ thế",
  rule="Lấy từng chữ số từ phải sang, chữ thứ i tính từ 1 được nhân với chính nó i lần, rồi cộng các kết quả",
  vidu="số 3142 cho 2 mũ 1, 4 mũ 2, 1 mũ 3 và 3 mũ 4",
  muc="tổng các lũy thừa theo vị trí chữ số",
  yeu="Từ phải sang trái, chữ thứ i được thay bằng chính nó nhân i lần. Cộng tất cả các giá trị đó.",
  y="Nhân lặp từng chữ theo số thứ tự từ phải.")

b(id="gheple", cat="sohoc", level="nc", title="GHÉP CHỮ LẺ", tep="GHEPLE", io="mot", tra="xau",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    s = str(n)
    t = ""
    lay = 1
    i = 0
    while i < len(s):
        if lay == 1:
            t = t + s[i]
            lay = 0
        else:
            lay = 1
        i = i + 1
    return t
""",
  sub40={"nmin": 10, "nmax": 9999},
  sub60={"nmin": 10, "nmax": 999999},
  mau=[{"n": 3142}, {"n": 5826}, {"n": 1908}],
  viec="ghép các chữ ở vị trí lẻ",
  chi="Vị trí tính từ 1 ở bên trái, lấy chữ 1 rồi bỏ chữ 2, lấy chữ 3 rồi bỏ chữ 4",
  rule="Đọc từ trái sang phải, lấy một chữ rồi bỏ một chữ, bắt đầu bằng việc lấy chữ đầu",
  vidu="số 3142 lấy chữ 3 và chữ 4 nên thành 34",
  muc="xâu các chữ số ở vị trí lẻ",
  yeu="Ghép các chữ số ở vị trí 1, 3, 5, ... tính từ trái sang phải thành một xâu và in xâu đó.",
  y="Lấy rồi bỏ xen kẽ từ chữ đầu.")

# --- Chia hết ---
b(id="buocuoc", cat="chiahet", level="de", title="BƯỚC TÌM ƯỚC", tep="BUOCUOC", io="hai", tra="so",
  nghia={"a": "số thứ nhất", "b": "số thứ hai"},
  src="""
def solve(a, b):
    d = 0
    while b != 0:
        r = a % b
        a = b
        b = r
        d = d + 1
    return d
""",
  sub40={"amin": 2, "amax": 200, "bmin": 2, "bmax": 200},
  sub60={"amin": 2, "amax": 1000000, "bmin": 2, "bmax": 1000000},
  mau=[{"a": 15, "b": 25}, {"a": 81, "b": 18}, {"a": 48, "b": 18}],
  viec="đếm số lần chia dư cho đến khi hết dư",
  rule="Lấy số thứ nhất chia số thứ hai, thay số thứ nhất bằng số thứ hai và số thứ hai bằng số dư, đếm mỗi lần làm vậy",
  vidu="cặp 15 và 25 phải chia dư 4 lần mới hết",
  chi="Dừng khi số dư mới bằng 0",
  muc="số lần chia dư",
  yeu="Lặp lại việc thay a bằng b và b bằng a chia dư b, cho đến khi b bằng 0. In số lần đã thay.",
  y="Đếm số vòng của phép chia dư Euclid.")

b(id="boikep", cat="chiahet", level="de", title="BỘI CỦA CẢ HAI", tep="BOIKEP", io="ba", tra="so",
  nghia={"n": "cận trên", "a": "số thứ nhất", "b": "số thứ hai"},
  src="""
def solve(n, a, b):
    d = 0
    i = 1
    while i <= n:
        if i % a == 0:
            if i % b == 0:
                d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 10, "nmax": 80, "amin": 2, "amax": 12, "bmin": 2, "bmax": 12},
  sub60={"nmin": 10, "nmax": 1000000, "amin": 2, "amax": 30, "bmin": 2, "bmax": 30},
  mau=[{"n": 30, "a": 3, "b": 5}, {"n": 40, "a": 4, "b": 6}, {"n": 24, "a": 2, "b": 3}],
  viec="đếm số vừa chia hết cho a vừa chia hết cho b",
  chi="Chỉ xét các số từ 1 đến n",
  rule="Duyệt từng số từ 1 đến n, số nào chia hết cho cả a lẫn b thì đếm thêm một",
  vidu="từ 1 đến 30 có 15 và 30 cùng chia hết cho 3 và cho 5",
  muc="số lượng số không vượt quá n chia hết cho cả a và b",
  yeu="Đếm có bao nhiêu số nguyên từ 1 đến n chia hết cho cả a và b.",
  y="Đếm i chia hết cho cả hai số.")

b(id="uoclon2", cat="chiahet", level="de", title="ƯỚC LỚN KỀ", tep="UOCLON2", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    i = 2
    while i * i <= n:
        if n % i == 0:
            return n // i
        i = i + 1
    return 1
""",
  sub40={"nmin": 6, "nmax": 200},
  sub60={"nmin": 6, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 35}, {"n": 18}],
  viec="tìm ước lớn nhất còn nhỏ hơn chính n",
  chi="Ước này khác n và là ước lớn nhất trong các ước còn lại",
  rule="Tìm ước nhỏ nhất lớn hơn 1, rồi lấy n chia cho ước đó, đó chính là ước lớn nhất còn lại",
  vidu="số 12 có ước lớn kề là 6, số 35 có ước lớn kề là 7",
  muc="ước nguyên dương lớn nhất của n mà nhỏ hơn n",
  yeu="Tìm ước nguyên dương lớn nhất của n trong các ước nhỏ hơn n. Nếu n chỉ có ước 1 và chính n thì in 1.",
  y="Chia n cho ước nhỏ nhất lớn hơn 1.")

b(id="sophan", cat="chiahet", level="tb", title="ĐẾM THỪA SỐ", tep="SOPHAN", io="mot", tra="so",
  nghia={"n": "số tự nhiên lớn hơn 1"},
  src="""
def solve(n):
    d = 0
    p = 2
    while n > 1:
        if n % p == 0:
            n = n // p
            d = d + 1
        else:
            p = p + 1
    return d
""",
  sub40={"nmin": 6, "nmax": 200},
  sub60={"nmin": 6, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 48}, {"n": 18}],
  viec="đếm thừa số nguyên tố kể cả số lặp",
  chi="Thừa số nào lặp thì được đếm mỗi lần xuất hiện",
  rule="Chia n cho thừa số nguyên tố nhỏ nhất tìm được, mỗi lần chia được thì đếm một, làm đến khi n còn 1",
  vidu="số 12 bằng 2 nhân 2 nhân 3 nên đếm được 3",
  muc="số thừa số nguyên tố kể cả lặp",
  yeu="Viết n thành tích các số nguyên tố, kể cả số lặp lại nhiều lần. In số thừa số trong tích đó.",
  y="Đếm mỗi lần chia hết cho một thừa số.")

b(id="tongtru", cat="chiahet", level="tb", title="TỔNG BỘI TRỪ", tep="TONGTRU", io="ba", tra="so",
  nghia={"n": "cận trên", "k": "bước đếm", "m": "bước loại"},
  src="""
def solve(n, k, m):
    s = 0
    i = 1
    while i <= n:
        if i % k == 0:
            if i % m != 0:
                s = s + i
        i = i + 1
    return s
""",
  sub40={"nmin": 8, "nmax": 80, "kmin": 2, "kmax": 12, "mmin": 2, "mmax": 12},
  sub60={"nmin": 8, "nmax": 1000000, "kmin": 2, "kmax": 30, "mmin": 2, "mmax": 30},
  mau=[{"n": 24, "k": 3, "m": 4}, {"n": 20, "k": 3, "m": 5}, {"n": 18, "k": 2, "m": 6}],
  viec="cộng các bội của k nhưng bỏ bội của m",
  chi="Một số vừa là bội của k vừa là bội của m thì không được cộng",
  rule="Duyệt từ 1 đến n, số chia hết cho k mà không chia hết cho m thì cộng vào tổng",
  vidu="từ 1 đến 24, các bội của 3 trừ bội của 4 cộng được 72",
  muc="tổng các số không vượt quá n chia hết cho k nhưng không chia hết cho m",
  yeu="Tính tổng các số từ 1 đến n chia hết cho k và không chia hết cho m.",
  y="Cộng i chia hết cho k nhưng không cho m.")

b(id="ca2uoc", cat="chiahet", level="tb", title="CHIA HẾT CẢ HAI", tep="CA2UOC", io="ba", tra="yn",
  nghia={"n": "số cần xét", "a": "ước thứ nhất", "b": "ước thứ hai"},
  src="""
def solve(n, a, b):
    if n % a == 0:
        if n % b == 0:
            return True
    return False
""",
  sub40={"nmin": 8, "nmax": 200, "amin": 2, "amax": 20, "bmin": 2, "bmax": 20},
  sub60={"nmin": 8, "nmax": 1000000, "amin": 2, "amax": 100, "bmin": 2, "bmax": 100},
  mau=[{"n": 30, "a": 3, "b": 5}, {"n": 20, "a": 3, "b": 5}, {"n": 18, "a": 2, "b": 9}],
  viec="xem n có chia hết cho cả hai số không",
  chi="Phải chia hết cho a và đồng thời chia hết cho b",
  rule="Nếu n chia hết cho a và n cũng chia hết cho b thì in YES, thiếu một trong hai thì in NO",
  vidu="30 chia hết cho cả 3 và 5 nên in YES, 20 thì không",
  muc="YES nếu n chia hết cho cả a và b, NO nếu không",
  yeu="In YES nếu n chia hết cho a và n cũng chia hết cho b. Ngược lại in NO.",
  y="Kiểm tra n chia hết cho từng số.")

b(id="uocgan", cat="chiahet", level="nc", title="ƯỚC GẦN CĂN", tep="UOCGAN", io="mot", tra="so",
  nghia={"n": "số tự nhiên cần xét"},
  src="""
def solve(n):
    i = 1
    chon = 1
    while i * i <= n:
        if n % i == 0:
            chon = i
        i = i + 1
    return chon
""",
  sub40={"nmin": 6, "nmax": 200},
  sub60={"nmin": 6, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 30}, {"n": 48}],
  viec="tìm ước lớn nhất mà bình phương không vượt n",
  chi="Ước được chọn phải nhân với chính nó vẫn chưa vượt quá n",
  rule="Trong các ước của n, lấy ước lớn nhất sao cho ước đó nhân với chính nó không vượt quá n",
  vidu="số 30 có các ước không vượt căn là 1, 2, 3 và 5, chọn 5",
  muc="ước lớn nhất của n không vượt quá căn của n",
  yeu="Tìm ước nguyên dương lớn nhất của n mà ước đó nhân với chính nó không vượt quá n.",
  y="Giữ ước lớn nhất còn i nhân i không vượt n.")

b(id="capsinh", cat="chiahet", level="nc", title="CẶP SINH ĐÔI", tep="CAPSINH", io="mot", tra="so",
  nghia={"n": "cận trên"},
  src="""
def solve(n):
    d = 0
    if n >= 3:
        d = 1
    x = 3
    while x + 2 <= n:
        ok1 = 1
        i = 2
        while i * i <= x:
            if x % i == 0:
                ok1 = 0
            i = i + 1
        y = x + 2
        ok2 = 1
        j = 2
        while j * j <= y:
            if y % j == 0:
                ok2 = 0
            j = j + 1
        if ok1 == 1:
            if ok2 == 1:
                d = d + 1
        x = x + 2
    return d
""",
  sub40={"nmin": 8, "nmax": 40},
  sub60={"nmin": 8, "nmax": 2000},
  mau=[{"n": 20}, {"n": 10}, {"n": 15}],
  viec="đếm cặp số nguyên tố hơn kém nhau 2",
  chi="Cả hai số trong cặp đều không vượt quá n và đều là số nguyên tố",
  rule="Một cặp gồm hai số nguyên tố hơn kém nhau đúng 2, cả hai đều không lớn hơn n, hãy đếm số cặp như vậy",
  vidu="đến 10 có các cặp 2 với 3, 3 với 5 và 5 với 7",
  muc="số cặp số nguyên tố hơn kém nhau 2",
  yeu="Đếm số cặp số nguyên tố p và p cộng 2 sao cho cả hai số đều không lớn hơn n.",
  y="Thử từng số lẻ và kiểm tra cả hai số đều nguyên tố.")

# --- Đời sống ---
b(id="tienbac", cat="doisong", level="de", title="GIÁ HAI MỨC", tep="TIENBAC", io="bon", tra="so",
  nghia={"n": "số món", "a": "số món tính giá đầu", "x": "giá món đầu", "y": "giá món sau"},
  src="""
def solve(n, a, x, y):
    s = 0
    i = 1
    while i <= n:
        if i <= a:
            s = s + x
        else:
            s = s + y
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 40, "amin": 1, "amax": 20, "xmin": 1, "xmax": 20, "ymin": 1, "ymax": 20},
  sub60={"nmin": 2, "nmax": 1000000, "amin": 1, "amax": 100, "xmin": 1, "xmax": 100, "ymin": 1, "ymax": 100},
  mau=[{"n": 6, "a": 2, "x": 5, "y": 3}, {"n": 5, "a": 3, "x": 4, "y": 2}, {"n": 8, "a": 4, "x": 3, "y": 1}],
  viec="tính tiền khi vài món đầu giá khác",
  chi="Món thứ 1 đến món thứ a tính giá x, các món sau tính giá y",
  rule="Cộng giá từng món từ món thứ nhất, món còn trong hạn a thì cộng x, món vượt a thì cộng y",
  vidu="sáu món, hai món đầu giá 5 và bốn món sau giá 3",
  muc="tổng tiền phải trả",
  yeu="Có n món. Món thứ 1 đến món thứ a, nếu còn, tính x đồng mỗi món. Món thứ a cộng 1 trở đi tính y đồng. Tính tổng tiền.",
  y="Cộng x cho món đầu và y cho món sau.")

b(id="phigui", cat="doisong", level="de", title="PHÍ GỬI XE", tep="PHIGUI", io="ba", tra="nhieu",
  nghia={"phut": "số phút gửi", "a": "tiền giờ đầu", "b": "tiền mỗi giờ sau"},
  src="""
def solve(phut, a, b):
    gio = phut // 60
    du = phut % 60
    if du > 0:
        gio = gio + 1
    if gio < 1:
        gio = 1
    if gio == 1:
        return gio, a
    return gio, a + (gio - 1) * b
""",
  sub40={"phutmin": 40, "phutmax": 400, "amin": 1, "amax": 30, "bmin": 1, "bmax": 30},
  sub60={"phutmin": 40, "phutmax": 100000, "amin": 1, "amax": 100, "bmin": 1, "bmax": 100},
  mau=[{"phut": 130, "a": 10, "b": 4}, {"phut": 200, "a": 8, "b": 3}, {"phut": 90, "a": 6, "b": 2}],
  viec="tính số giờ làm tròn và tiền gửi xe",
  chi="Một phần giờ vẫn tính tròn thành một giờ, dưới một giờ vẫn tính một giờ",
  rule="Đổi phút ra giờ, có phút lẻ thì tăng thêm một giờ, giờ đầu tính a đồng, mỗi giờ sau tính thêm b đồng",
  vidu="130 phút làm tròn 3 giờ, tiền là 10 cộng 4 cộng 4",
  muc="số giờ đã tính và số tiền phải trả",
  yeu="Đổi số phút thành số giờ, phần dư phút tính thêm một giờ. Giờ đầu giá a đồng, mỗi giờ tiếp theo thêm b đồng. In số giờ và số tiền.",
  y="Làm tròn giờ lên rồi tính tiền bậc.")

b(id="giammuc", cat="doisong", level="de", title="MUA ĐỦ MỚI GIẢM", tep="GIAMMUC", io="bon", tra="so",
  nghia={"n": "số món mua", "m": "số món để được giảm", "gia": "giá một món", "p": "phần trăm được giảm"},
  src="""
def solve(n, m, gia, p):
    if n >= m:
        return (n * gia * (100 - p)) // 100
    return n * gia
""",
  sub40={"nmin": 1, "nmax": 40, "mmin": 2, "mmax": 20, "giamin": 5, "giamax": 50, "pmin": 5, "pmax": 40},
  sub60={"nmin": 1, "nmax": 1000000, "mmin": 2, "mmax": 100, "giamin": 5, "giamax": 1000, "pmin": 5, "pmax": 80},
  mau=[{"n": 5, "m": 3, "gia": 20, "p": 10}, {"n": 2, "m": 4, "gia": 15, "p": 20}, {"n": 8, "m": 5, "gia": 10, "p": 50}],
  viec="tính tiền sau khi xét mức được giảm",
  chi="Chỉ khi số món đạt từ m trở lên thì mới trừ phần trăm p",
  rule="Nếu số món chưa tới m thì lấy số món nhân giá, đủ m trở lên thì lấy số tiền đó nhân với phần còn lại sau khi giảm",
  vidu="mua 5 món giá 20, giảm 10 phần trăm vì đã đủ 3 món",
  muc="số tiền phải trả sau khi xét giảm",
  yeu="Nếu n nhỏ hơn m thì tiền là n nhân gia. Nếu n lớn hơn hoặc bằng m thì lấy n nhân gia, rồi chỉ giữ lại 100 trừ p phần trăm số tiền đó, lấy phần nguyên.",
  y="Đủ mức thì nhân phần trăm còn lại, chưa đủ thì nhân giá.")

b(id="tiencom", cat="doisong", level="tb", title="TIỀN ĂN TUẦN", tep="TIENCOM", io="bon", tra="so",
  nghia={"ngay": "số ngày", "a": "tiền sáng", "b": "tiền trưa", "c": "tiền tối"},
  src="""
def solve(ngay, a, b, c):
    s = 0
    i = 1
    while i <= ngay:
        if i % 7 == 0:
            s = s + b
        else:
            s = s + a + b + c
        i = i + 1
    return s
""",
  sub40={"ngaymin": 3, "ngaymax": 40, "amin": 1, "amax": 15, "bmin": 1, "bmax": 15, "cmin": 1, "cmax": 15},
  sub60={"ngaymin": 3, "ngaymax": 1000000, "amin": 1, "amax": 100, "bmin": 1, "bmax": 100, "cmin": 1, "cmax": 100},
  mau=[{"ngay": 10, "a": 2, "b": 3, "c": 4}, {"ngay": 8, "a": 1, "b": 2, "c": 3}, {"ngay": 6, "a": 2, "b": 2, "c": 2}],
  viec="tính tiền ăn, ngày thứ 7 chỉ ăn trưa",
  chi="Ngày 7, 14, 21 chỉ tính bữa trưa, các ngày khác tính đủ ba bữa",
  rule="Với mỗi ngày từ 1 đến hết, ngày chia hết cho 7 thì chỉ cộng tiền trưa, ngày khác cộng cả sáng trưa và tối",
  vidu="mười ngày, ngày 7 chỉ mất 3 đồng, chín ngày kia mỗi ngày 9 đồng",
  muc="tổng tiền ăn",
  yeu="Trong số ngày đã cho, ngày chia hết cho 7 chỉ tốn b đồng. Ngày khác tốn a cộng b cộng c đồng. Tính tổng.",
  y="Ngày chia hết cho 7 chỉ cộng bữa trưa.")

b(id="duve", cat="doisong", level="tb", title="ĐỦ TIỀN VÉ", tep="DUVE", io="ba", tra="yn",
  nghia={"n": "số bạn", "t": "giá một vé", "b": "số tiền đang có"},
  src="""
def solve(n, t, b):
    tra = 0
    i = 1
    while i <= n:
        if i % 5 != 0:
            tra = tra + t
        i = i + 1
    if tra <= b:
        return True
    return False
""",
  sub40={"nmin": 3, "nmax": 40, "tmin": 1, "tmax": 20, "bmin": 5, "bmax": 400},
  sub60={"nmin": 3, "nmax": 1000000, "tmin": 1, "tmax": 100, "bmin": 5, "bmax": 1000000},
  mau=[{"n": 7, "t": 4, "b": 25}, {"n": 8, "t": 5, "b": 30}, {"n": 6, "t": 3, "b": 20}],
  viec="xem tiền có đủ mua vé khi bạn thứ 5 được miễn",
  chi="Bạn 5, 10, 15 không phải mua vé, các bạn khác mỗi người một vé",
  rule="Cộng tiền vé của những bạn không đứng ở vị trí chia hết cho 5, rồi so với số tiền đang có",
  vidu="bảy bạn giá vé 4, bạn thứ 5 miễn, còn 24 đồng và đang có 25",
  muc="YES nếu tiền đủ trả các vé phải mua, NO nếu thiếu",
  yeu="Bạn có số thứ tự chia hết cho 5 được miễn vé. Mỗi bạn khác tốn t đồng. In YES nếu tổng vé không vượt quá b, in NO nếu vượt.",
  y="Cộng vé của bạn không chia hết cho 5 rồi so với b.")

b(id="kmbu", cat="doisong", level="tb", title="TIỀN TỪNG CÂY", tep="KMBU", io="mot", tra="so",
  nghia={"n": "số cây số đã đi"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        if i % 4 != 0:
            s = s + i
        i = i + 1
    return s
""",
  sub40={"nmin": 4, "nmax": 40},
  sub60={"nmin": 4, "nmax": 1000000},
  mau=[{"n": 10}, {"n": 7}, {"n": 6}],
  viec="cộng tiền từng cây số, cây chia hết cho 4 được miễn",
  chi="Cây số thứ i tốn i nghìn, trừ cây 4, 8, 12 thì không lấy tiền",
  rule="Cộng lần lượt 1, 2, 3, ... đến n, bỏ qua những số chia hết cho 4",
  vidu="đi 7 cây thì cộng 1, 2, 3, 5, 6 và 7, bỏ cây 4",
  muc="tổng tiền các cây số không được miễn",
  yeu="Cây số thứ i tốn i đồng, riêng cây có số chia hết cho 4 thì miễn. Tính tổng tiền của n cây.",
  y="Cộng i từ 1 đến n, bỏ i chia hết cho 4.")

b(id="heotuan", cat="doisong", level="nc", title="HEO NGÀY NGHỈ", tep="HEOTUAN", io="ba", tra="so",
  nghia={"n": "số ngày gửi", "a": "tiền ngày đi học", "b": "tiền ngày nghỉ"},
  src="""
def solve(n, a, b):
    s = 0
    i = 1
    while i <= n:
        thu = i % 7
        if thu == 6:
            s = s + b
        else:
            if thu == 0:
                s = s + b
            else:
                s = s + a
        i = i + 1
    return s
""",
  sub40={"nmin": 3, "nmax": 40, "amin": 1, "amax": 15, "bmin": 1, "bmax": 15},
  sub60={"nmin": 3, "nmax": 1000000, "amin": 1, "amax": 100, "bmin": 1, "bmax": 100},
  mau=[{"n": 10, "a": 2, "b": 5}, {"n": 9, "a": 2, "b": 5}, {"n": 16, "a": 1, "b": 3}],
  viec="cộng tiền heo, ngày thứ 6 và chủ nhật bỏ nhiều hơn",
  chi="Ngày 1 là thứ hai, ngày 6 là thứ bảy, ngày 7 là chủ nhật, rồi lặp lại",
  rule="Ngày thứ bảy và chủ nhật cộng b đồng, năm ngày còn lại mỗi ngày cộng a đồng",
  vidu="mười ngày bắt đầu từ thứ hai có đúng hai ngày nghỉ",
  muc="tổng tiền đã bỏ vào heo",
  yeu="Ngày 1 là thứ hai. Thứ bảy và chủ nhật mỗi ngày bỏ b đồng, các ngày khác bỏ a đồng. Tính tổng sau n ngày.",
  y="Ngày dư 6 hoặc dư 0 khi chia 7 thì cộng b.")

b(id="hoahong", cat="doisong", level="nc", title="TIỀN HOA HỒNG", tep="HOAHONG", io="hai", tra="nhieu",
  nghia={"tien": "số tiền bán được", "p": "phần trăm hoa hồng"},
  src="""
def solve(tien, p):
    hoa = (tien * p) // 100
    return hoa, tien - hoa
""",
  sub40={"tienmin": 50, "tienmax": 5000, "pmin": 5, "pmax": 40},
  sub60={"tienmin": 50, "tienmax": 1000000, "pmin": 5, "pmax": 80},
  mau=[{"tien": 250, "p": 10}, {"tien": 180, "p": 15}, {"tien": 400, "p": 20}],
  viec="chia tiền hoa hồng và phần còn lại của quán",
  chi="Hoa hồng lấy phần nguyên của tiền nhân phần trăm rồi chia 100",
  rule="Nhân số tiền với p rồi lấy phần nguyên khi chia 100, đó là hoa hồng, phần còn lại thuộc về quán",
  vidu="250 đồng với 10 phần trăm thì hoa hồng là 25 và quán còn 225",
  muc="tiền hoa hồng và tiền quán giữ lại",
  yeu="Hoa hồng là phần nguyên của tien nhân p chia 100. In hoa hồng và số tiền còn lại.",
  y="Lấy phần nguyên của tien nhân p chia 100.")

# --- Ngày giờ ---
b(id="themthang", cat="ngaygio", level="de", title="THÊM THÁNG", tep="THEMTHANG", io="ba", tra="nhieu",
  nghia={"thang": "tháng xuất phát", "nam": "năm xuất phát", "them": "số tháng cần thêm"},
  src="""
def solve(thang, nam, them):
    tong = thang - 1 + them
    nam2 = nam + (tong // 12)
    thang2 = (tong % 12) + 1
    return thang2, nam2
""",
  sub40={"thangmin": 1, "thangmax": 12, "nammin": 2000, "nammax": 2100, "themmin": 1, "themmax": 24},
  sub60={"thangmin": 1, "thangmax": 12, "nammin": 2000, "nammax": 3000, "themmin": 1, "themmax": 240},
  mau=[{"thang": 3, "nam": 2024, "them": 14}, {"thang": 11, "nam": 2023, "them": 5}, {"thang": 8, "nam": 2020, "them": 4}],
  viec="tính tháng và năm sau khi cộng thêm một số tháng",
  chi="Mỗi năm có 12 tháng, tháng 12 xong thì sang tháng 1 năm sau",
  rule="Cộng thêm số tháng vào tháng hiện tại, đủ 12 tháng thì tăng năm thêm 1 và tháng quay về đầu năm",
  vidu="tháng 3 năm 2024 thêm 14 tháng thì tới tháng 5 năm 2025",
  muc="tháng mới và năm mới",
  yeu="Cộng them tháng vào tháng thang của năm nam. In tháng mới và năm mới, cách nhau bởi một dấu cách.",
  y="Đổi tháng về số thứ tự rồi chia cho 12.")

b(id="phuttron", cat="ngaygio", level="de", title="ĐẾN PHÚT TRÒN", tep="PHUTTRON", io="mot", tra="so",
  nghia={"giay": "số giây đã trôi"},
  src="""
def solve(giay):
    d = 0
    x = giay
    while x % 60 != 0:
        x = x + 1
        d = d + 1
    if d == 0:
        d = 60
    return d
""",
  sub40={"giaymin": 20, "giaymax": 500},
  sub60={"giaymin": 20, "giaymax": 100000},
  mau=[{"giay": 90}, {"giay": 100}, {"giay": 45}],
  viec="đếm số giây nữa thì tới mốc chia hết cho 60",
  chi="Nếu đang đúng mốc thì phải đợi trọn 60 giây tới mốc sau",
  rule="Tăng số giây thêm 1 cho đến khi chia hết cho 60, đếm số lần tăng, nếu đã đúng mốc thì kết quả là 60",
  vidu="ở giây 90 phải đi thêm 30 giây mới tới 120",
  muc="số giây cần đợi tới mốc chia hết cho 60",
  yeu="Tính còn bao nhiêu giây nữa thì số giây chia hết cho 60. Nếu hiện tại đã chia hết cho 60 thì kết quả là 60.",
  y="Tăng dần đến khi chia hết cho 60.")

b(id="demmotthu", cat="ngaygio", level="de", title="ĐẾM MỘT THỨ", tep="DEMMOTTHU", io="ba", tra="so",
  nghia={"n": "số ngày xét", "bd": "thứ của ngày đầu", "thu": "thứ cần đếm"},
  src="""
def solve(n, bd, thu):
    d = 0
    i = 0
    while i < n:
        hom = (bd + i - 1) % 7 + 1
        if hom == thu:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 5, "nmax": 40, "bdmin": 1, "bdmax": 7, "thumin": 1, "thumax": 7},
  sub60={"nmin": 5, "nmax": 1000000, "bdmin": 1, "bdmax": 7, "thumin": 1, "thumax": 7},
  mau=[{"n": 20, "bd": 2, "thu": 6}, {"n": 15, "bd": 4, "thu": 2}, {"n": 12, "bd": 3, "thu": 5}],
  viec="đếm một thứ trong n ngày liên tiếp",
  chi="Thứ được ghi bằng số từ 1 là thứ hai đến 7 là chủ nhật",
  rule="Ngày đầu có thứ bd, mỗi ngày sau tăng một thứ và quay về 1 sau chủ nhật, đếm những ngày trùng thứ cần tìm",
  vidu="20 ngày bắt đầu từ thứ 2, thứ 6 xuất hiện 3 lần",
  muc="số ngày có đúng thứ cần đếm",
  yeu="Ngày đầu là thứ bd, với 1 là thứ hai và 7 là chủ nhật. Trong n ngày liên tiếp, đếm số ngày có thứ bằng thu.",
  y="Lần lượt cộng thứ rồi đếm ngày trùng.")

b(id="kiphop", cat="ngaygio", level="tb", title="KỊP GIỜ HỌP", tep="KIPHOP", io="nam", tra="yn",
  nghia={"h": "giờ bắt đầu", "m": "phút bắt đầu", "p": "số phút cuộc họp", "h2": "giờ hạn", "m2": "phút hạn"},
  src="""
def solve(h, m, p, h2, m2):
    bat = h * 60 + m
    ket = bat + p
    moc = h2 * 60 + m2
    if ket <= moc:
        return True
    return False
""",
  sub40={"hmin": 1, "hmax": 18, "mmin": 0, "mmax": 59, "pmin": 10, "pmax": 120, "h2min": 1, "h2max": 20, "m2min": 0, "m2max": 59},
  sub60={"hmin": 0, "hmax": 22, "mmin": 0, "mmax": 59, "pmin": 5, "pmax": 300, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59},
  mau=[{"h": 8, "m": 30, "p": 40, "h2": 9, "m2": 20}, {"h": 9, "m": 10, "p": 50, "h2": 9, "m2": 40}, {"h": 7, "m": 15, "p": 20, "h2": 8, "m2": 10}],
  viec="xem cuộc họp có kết thúc trước hạn không",
  chi="Mọi mốc đều trong cùng một ngày, không qua nửa đêm",
  rule="Đổi giờ bắt đầu và hạn ra phút, cộng thêm thời gian họp, nếu lúc kết thúc chưa vượt hạn thì in YES",
  vidu="họp từ 8 giờ 30 trong 40 phút thì xong lúc 9 giờ 10, hạn là 9 giờ 20",
  muc="YES nếu họp xong không muộn hơn hạn, NO nếu muộn",
  yeu="Cuộc họp bắt đầu lúc h giờ m phút và kéo dài p phút. In YES nếu lúc kết thúc không muộn hơn h2 giờ m2 phút trong cùng ngày. Ngược lại in NO.",
  y="So phút kết thúc với phút của hạn.")

b(id="phutvong", cat="ngaygio", level="tb", title="PHÚT NGẮN NHẤT", tep="PHUTVONG", io="bon", tra="so",
  nghia={"h1": "giờ mốc một", "m1": "phút mốc một", "h2": "giờ mốc hai", "m2": "phút mốc hai"},
  src="""
def solve(h1, m1, h2, m2):
    a = h1 * 60 + m1
    b = h2 * 60 + m2
    if a > b:
        d = a - b
    else:
        d = b - a
    vong = 24 * 60
    khac = vong - d
    if khac < d:
        return khac
    return d
""",
  sub40={"h1min": 0, "h1max": 23, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59},
  sub60={"h1min": 0, "h1max": 23, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59},
  mau=[{"h1": 10, "m1": 10, "h2": 14, "m2": 40}, {"h1": 22, "m1": 20, "h2": 1, "m2": 50}, {"h1": 8, "m1": 15, "h2": 9, "m2": 5}],
  viec="tính khoảng phút ngắn hơn giữa hai mốc trong ngày",
  chi="Đồng hồ một ngày có 24 giờ, đi xuôi hay đi ngược lấy đường ngắn hơn",
  rule="Đổi hai mốc ra phút trong ngày, lấy hiệu, rồi so với đoạn còn lại của vòng 1440 phút và giữ đoạn nhỏ hơn",
  vidu="từ 22 giờ 20 tới 1 giờ 50 thì đi qua nửa đêm ngắn hơn",
  muc="số phút của đoạn ngắn hơn",
  yeu="Hai mốc giờ trong cùng một vòng 24 giờ. Tính số phút nhỏ hơn giữa hai cách đi từ mốc này tới mốc kia.",
  y="Lấy hiệu phút rồi so với phần bù của 1440.")

b(id="tietket", cat="ngaygio", level="tb", title="GIỜ TAN TIẾT", tep="TIETKET", io="nam", tra="nhieu",
  nghia={"h": "giờ vào tiết", "m": "phút vào tiết", "p": "phút một tiết", "b": "phút nghỉ giữa tiết", "k": "tiết cần tính"},
  src="""
def solve(h, m, p, b, k):
    tong = h * 60 + m
    i = 1
    while i <= k:
        tong = tong + p
        if i < k:
            tong = tong + b
        i = i + 1
    return tong // 60, tong % 60
""",
  sub40={"hmin": 1, "hmax": 10, "mmin": 0, "mmax": 50, "pmin": 20, "pmax": 50, "bmin": 5, "bmax": 20, "kmin": 2, "kmax": 6},
  sub60={"hmin": 1, "hmax": 12, "mmin": 0, "mmax": 59, "pmin": 15, "pmax": 60, "bmin": 5, "bmax": 30, "kmin": 2, "kmax": 8},
  mau=[{"h": 7, "m": 30, "p": 40, "b": 10, "k": 3}, {"h": 8, "m": 15, "p": 35, "b": 5, "k": 2}, {"h": 9, "m": 5, "p": 30, "b": 10, "k": 4}],
  viec="tính giờ tan của tiết thứ k",
  chi="Giữa hai tiết có một lần nghỉ, sau tiết cuối thì không cộng phút nghỉ",
  rule="Bắt đầu từ mốc vào học, mỗi tiết cộng p phút, giữa hai tiết cộng thêm b phút nghỉ, rồi đổi tổng phút ra giờ và phút",
  vidu="vào lúc 7 giờ 30, tiết 40 phút, nghỉ 10 phút, tan tiết 3 là 9 giờ 50",
  muc="giờ và phút lúc tiết thứ k kết thúc",
  yeu="Tiết học dài p phút, giữa hai tiết nghỉ b phút. Vào học lúc h giờ m phút. In giờ và phút lúc tiết thứ k kết thúc, chưa tính nghỉ sau tiết đó.",
  y="Cộng đủ các tiết và các lần nghỉ ở giữa.")

b(id="thucong", cat="ngaygio", level="nc", title="THỨ SAU NHIỀU NGÀY", tep="THUCONG", io="hai", tra="so",
  nghia={"ngay": "ngày thứ mấy kể từ ngày đầu", "bd": "thứ của ngày đầu"},
  src="""
def solve(ngay, bd):
    thu = bd
    i = 1
    while i < ngay:
        thu = thu + 1
        if thu > 7:
            thu = 1
        i = i + 1
    return thu
""",
  sub40={"ngaymin": 2, "ngaymax": 40, "bdmin": 1, "bdmax": 7},
  sub60={"ngaymin": 2, "ngaymax": 366, "bdmin": 1, "bdmax": 7},
  mau=[{"ngay": 10, "bd": 3}, {"ngay": 20, "bd": 6}, {"ngay": 8, "bd": 2}],
  viec="tính thứ của một ngày đếm từ ngày đầu",
  chi="Thứ 1 là thứ hai, thứ 7 là chủ nhật, qua chủ nhật thì về lại thứ hai",
  rule="Đứng ở thứ của ngày đầu, mỗi lần sang ngày sau thì tăng thứ thêm 1, quá 7 thì quay về 1, làm đến đúng ngày cần tìm",
  vidu="ngày đầu thứ 3 thì ngày thứ 10 là thứ 5",
  muc="thứ của ngày cần tìm",
  yeu="Ngày đầu là thứ bd, với 1 là thứ hai và 7 là chủ nhật. Tính thứ của ngày thứ ngay trong dãy ngày liên tiếp.",
  y="Tăng thứ từng ngày và quay vòng sau 7.")

b(id="phutchung", cat="ngaygio", level="nc", title="PHÚT CÙNG NHAU", tep="PHUTCHUNG", io="bon", tra="so",
  nghia={"a": "phút bắt đầu của bạn một", "b": "phút kết thúc của bạn một", "c": "phút bắt đầu của bạn hai", "d": "phút kết thúc của bạn hai"},
  src="""
def solve(a, b, c, d):
    lo = a
    if c > lo:
        lo = c
    hi = b
    if d < hi:
        hi = d
    if hi >= lo:
        return hi - lo
    return 0
""",
  sub40={"amin": 0, "amax": 80, "bmin": 10, "bmax": 120, "cmin": 0, "cmax": 80, "dmin": 10, "dmax": 150},
  sub60={"amin": 0, "amax": 300, "bmin": 10, "bmax": 500, "cmin": 0, "cmax": 300, "dmin": 10, "dmax": 600},
  mau=[{"a": 10, "b": 40, "c": 25, "d": 50}, {"a": 5, "b": 30, "c": 10, "d": 20}, {"a": 8, "b": 12, "c": 12, "d": 18}],
  viec="tính số phút hai bạn cùng có mặt",
  chi="Mỗi bạn có một đoạn phút từ lúc đến đến lúc về, tính trên cùng một buổi",
  rule="Lấy lúc đến muộn hơn và lúc về sớm hơn, nếu lúc về còn sau lúc đến thì hiệu đó là số phút cùng có mặt, không giao nhau thì bằng 0",
  vidu="một bạn từ phút 10 đến 40, bạn kia từ phút 25 đến 50, cùng nhau 15 phút",
  muc="số phút hai đoạn thời gian giao nhau",
  yeu="Bạn một có mặt từ phút a đến phút b, bạn hai từ phút c đến phút d. Tính số phút cả hai cùng có mặt. Nếu không giao nhau thì in 0.",
  y="Lấy mốc đến muộn hơn trừ mốc về sớm hơn.")

# --- Dãy số ---
b(id="vichan", cat="dayso", level="de", title="TỔNG VỊ TRÍ CHẴN", tep="VICHAN", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        if i % 2 == 0:
            s = s + a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [4, 1, 7, 3]}, {"n": 5, "a": [2, 8, 5, 1, 6]}, {"n": 4, "a": [3, 2, 9, 1]}],
  viec="cộng các số đứng ở vị trí chẵn tính từ 0",
  chi="Vị trí đầu tiên tính là 0, rồi 2, 4, cứ thế",
  rule="Cộng những số đứng ở vị trí 0, 2, 4 tính từ đầu dãy, bỏ các vị trí lẻ",
  vidu="dãy 4 1 7 3 lấy 4 và 7, tổng là 11",
  muc="tổng các phần tử ở vị trí chẵn",
  yeu="Đánh số vị trí từ 0. Cộng các phần tử đứng ở vị trí chẵn.",
  y="Cộng a[i] khi i chẵn.")

b(id="tongbien", cat="dayso", level="de", title="TỔNG BIÊN", tep="TONGBIEN", io="day", tra="so",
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
    s = 0
    i = 0
    while i < n:
        if a[i] == lo:
            s = s + a[i]
        else:
            if a[i] == hi:
                s = s + a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [3, 1, 4, 1, 5]}, {"n": 5, "a": [2, 8, 2, 6, 8]}, {"n": 4, "a": [4, 4, 1, 2]}],
  viec="cộng mọi số bằng số nhỏ nhất hoặc số lớn nhất",
  chi="Nếu cả dãy bằng nhau thì mọi số đều được cộng",
  rule="Tìm số nhỏ nhất và số lớn nhất, rồi cộng mọi phần tử trùng một trong hai số đó",
  vidu="dãy 3 1 4 1 5 có nhỏ nhất 1 và lớn nhất 5, tổng là 7",
  muc="tổng các phần tử bằng giá trị nhỏ nhất hoặc lớn nhất",
  yeu="Tìm giá trị nhỏ nhất và giá trị lớn nhất trong dãy. Cộng mọi phần tử bằng một trong hai giá trị đó.",
  y="Hai lượt: tìm biên rồi cộng phần tử trùng biên.")

b(id="chenhlech", cat="dayso", level="de", title="LỆCH SO VỚI ĐẦU", tep="CHENHLECH", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    out = []
    i = 1
    while i < n:
        if a[i] >= a[0]:
            out.append(a[i] - a[0])
        else:
            out.append(a[0] - a[i])
        i = i + 1
    return out
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [4, 1, 7, 4]}, {"n": 4, "a": [2, 9, 2, 5]}, {"n": 5, "a": [6, 1, 8, 6, 3]}],
  viec="tính độ lệch của từng số sau so với số đầu",
  chi="Số đầu không được in, mỗi số sau cho một độ lệch không âm",
  rule="Với mỗi số đứng sau số đầu, lấy hiệu hai số và bỏ dấu, rồi in lần lượt các hiệu đó",
  vidu="dãy 4 1 7 4 cho các lệch 3, 3 và 0",
  muc="độ lệch của từng phần tử sau so với phần tử đầu",
  yeu="Với mỗi phần tử từ vị trí thứ hai trở đi, in hiệu lớn hơn trừ hiệu nhỏ hơn so với phần tử đầu tiên.",
  y="In trị tuyệt đối của hiệu với phần tử đầu.")

b(id="tongcua", cat="dayso", level="tb", title="TỔNG NHÂN VỊ TRÍ", tep="TONGCUA", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        s = s + a[i] * (i + 1)
        i = i + 1
    return s
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "a": [2, 5, 1, 4]}, {"n": 4, "a": [3, 1, 4, 2]}, {"n": 5, "a": [1, 2, 3, 1, 2]}],
  viec="cộng mỗi số nhân với vị trí của nó",
  chi="Vị trí đầu tiên tính là 1, vị trí kế là 2, cứ thế",
  rule="Nhân phần tử đầu với 1, phần tử sau với 2, rồi cộng hết các tích",
  vidu="dãy 2 5 1 4 cho 2 nhân 1, 5 nhân 2, 1 nhân 3 và 4 nhân 4",
  muc="tổng mỗi phần tử nhân với vị trí tính từ 1",
  yeu="Vị trí đầu tiên là 1. Nhân mỗi phần tử với vị trí của nó rồi cộng các tích lại.",
  y="Cộng a[i] nhân i cộng 1.")

b(id="socap", cat="dayso", level="tb", title="CẶP HƠN MỘT", tep="SOCAP", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[j] == a[i] + 1:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 15},
  sub60={"nmin": 3, "nmax": 400, "amin": 1, "amax": 50},
  mau=[{"n": 4, "a": [1, 3, 2, 4]}, {"n": 4, "a": [1, 1, 2, 2]}, {"n": 5, "a": [2, 4, 3, 5, 1]}],
  viec="đếm cặp số sau lớn hơn số trước đúng một đơn vị",
  chi="Hai số không cần đứng cạnh, số lớn hơn phải đứng sau",
  rule="Xét mọi cặp vị trí i đứng trước j, nếu số ở j đúng bằng số ở i cộng 1 thì đếm một cặp",
  vidu="dãy 1 1 2 2 có bốn cặp vì mỗi số 1 ghép được với mỗi số 2",
  muc="số cặp i nhỏ hơn j mà phần tử j bằng phần tử i cộng 1",
  yeu="Đếm số cặp vị trí i nhỏ hơn j sao cho phần tử ở j bằng phần tử ở i cộng 1.",
  y="Thử mọi cặp, số sau đúng hơn số trước một đơn vị.")

b(id="daitien", cat="dayso", level="tb", title="ĐOẠN ĐẦU TĂNG", tep="DAITIEN", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 1
    i = 1
    while i < n:
        if a[i] > a[i - 1]:
            d = d + 1
        else:
            return d
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 16, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 3, 2, 5]}, {"n": 4, "a": [2, 4, 7, 1]}, {"n": 4, "a": [4, 1, 2, 8]}],
  viec="đo đoạn tăng ở ngay đầu dãy",
  chi="Gặp số không lớn hơn số trước thì dừng lại",
  rule="Đi từ số thứ hai, còn tăng thì đếm tiếp, hết tăng thì dừng và in độ dài",
  vidu="dãy 1 3 2 5 chỉ tăng được hai số đầu",
  muc="độ dài đoạn tăng nghiêm ngặt tính từ đầu dãy",
  yeu="Tính đoạn dài nhất kể từ phần tử đầu tiên mà số sau luôn lớn hơn số ngay trước. In số phần tử của đoạn đó.",
  y="Đi tới chỗ đầu tiên không còn tăng rồi trả độ dài.")

b(id="dembuoc", cat="dayso", level="nc", title="BƯỚC TĂNG DẦN", tep="DEMBUOC", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 1
    prev = a[0]
    while i < n:
        if a[i] > prev:
            prev = a[i]
        else:
            prev = prev + 1
            d = d + (prev - a[i])
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [3, 1, 4, 2]}, {"n": 4, "a": [5, 3, 6, 6]}, {"n": 5, "a": [1, 3, 2, 2, 8]}],
  viec="tính tổng phải cộng thêm để dãy tăng chặt",
  chi="Chỉ được tăng các số phía sau, không được giảm số đã có",
  rule="Đi từ trái sang phải, nếu số sau chưa lớn hơn mốc trước thì nâng nó lên đúng mốc cộng 1 và cộng phần đã nâng vào kết quả",
  vidu="dãy 3 1 4 2 phải nâng 1 lên 4, nâng 4 lên 5 và nâng 2 lên 6",
  muc="tổng các đơn vị cần cộng để dãy tăng chặt từ trái sang phải",
  yeu="Được cộng thêm vào các phần tử. Tính tổng nhỏ nhất cần cộng để mỗi phần tử lớn hơn phần tử đứng ngay trước nó sau khi đã chỉnh.",
  y="Giữ mốc tăng dần, cộng phần thiếu của từng số.")

b(id="prefixmax", cat="dayso", level="nc", title="LỚN NHẤT DỒN", tep="PREFIXMAX", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    out = []
    hi = 0
    i = 0
    while i < n:
        if a[i] > hi:
            hi = a[i]
        out.append(hi)
        i = i + 1
    return out
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [2, 1, 4, 3]}, {"n": 4, "a": [3, 5, 5, 1]}, {"n": 5, "a": [4, 2, 6, 6, 1]}],
  viec="ghi số lớn nhất từ đầu dãy tới từng vị trí",
  chi="Ở mỗi vị trí, lấy số lớn nhất trong đoạn từ đầu đến chính vị trí đó",
  rule="Đi từ trái sang phải, nhớ số lớn nhất đã gặp và ghi số đó tại mỗi vị trí",
  vidu="dãy 2 1 4 3 cho dãy dồn 2 2 4 4",
  muc="số lớn nhất trên đoạn từ đầu dãy đến từng vị trí",
  yeu="Với mỗi vị trí, in số lớn nhất trong các phần tử từ đầu dãy đến vị trí đó.",
  y="Vừa đi vừa cập nhật giá trị lớn nhất.")

# --- Xâu ---
b(id="bouam", cat="xau", level="de", title="BỎ NGUYÊN ÂM", tep="BOUAM", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        c = s[i]
        if c == "a" or c == "e" or c == "i" or c == "o" or c == "u":
            t = t + ""
        else:
            t = t + c
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 1000},
  mau=[{"s": "cat"}, {"s": "book"}, {"s": "school"}],
  viec="bỏ các nguyên âm a e i o u",
  chi="Chữ y không tính là nguyên âm trong bài này",
  rule="Đọc từ trái sang phải, gặp a, e, i, o hoặc u thì bỏ, các chữ khác giữ nguyên thứ tự",
  vidu="xâu cat bỏ a còn ct, xâu book bỏ hai chữ o còn bk",
  muc="xâu sau khi bỏ nguyên âm",
  yeu="Xóa mọi chữ a, e, i, o, u trong xâu. Giữ nguyên thứ tự các chữ còn lại và in xâu mới.",
  y="Ghép lại các chữ không thuộc a e i o u.")

b(id="saum", cat="xau", level="de", title="SAU CHỮ M", tep="SAUM", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    d = 0
    i = 0
    moc = ord("m")
    while i < len(s):
        if ord(s[i]) > moc:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 1000},
  mau=[{"s": "book"}, {"s": "school"}, {"s": "cat"}],
  viec="đếm chữ đứng sau chữ m trong bảng chữ",
  chi="Các chữ n, o, p cho đến z được tính, chữ m và các chữ trước m thì không",
  rule="So từng chữ với chữ m, chữ nào đứng sau m trong bảng chữ thì đếm thêm một",
  vidu="xâu book có hai chữ o, xâu school có s và hai chữ o",
  muc="số chữ đứng sau m",
  yeu="Đếm số chữ trong xâu đứng sau chữ m trong bảng chữ cái, nghĩa là từ n đến z.",
  y="Đếm chữ có mã lớn hơn mã của m.")

b(id="lapchan", cat="xau", level="de", title="LẶP CHỮ VỊ TRÍ CHẴN", tep="LAPCHAN", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        t = t + s[i]
        if i % 2 == 1:
            t = t + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 800},
  mau=[{"s": "cat"}, {"s": "book"}, {"s": "zoo"}],
  viec="viết lại xâu và lặp thêm chữ ở vị trí chẵn",
  chi="Vị trí tính từ 0, chữ ở vị trí 1, 3, 5 được viết thêm một lần nữa",
  rule="Chép từng chữ theo thứ tự, nếu vị trí tính từ 0 là số lẻ thì chép chữ đó thêm một lần ngay sau",
  vidu="xâu cat thành caat vì chữ a đứng ở vị trí 1",
  muc="xâu sau khi lặp các chữ ở vị trí lẻ tính từ 0",
  yeu="Chép xâu từ trái sang phải. Chữ đứng ở vị trí lẻ, nếu đánh số từ 0, được chép thêm một lần ngay sau nó.",
  y="Thêm một bản sao của chữ ở chỉ số lẻ.")

b(id="namtrong", cat="xau", level="tb", title="XÂU NẰM TRONG", tep="NAMTRONG", io="hai_xau", tra="yn",
  nghia={"s": "xâu lớn", "t": "xâu cần tìm"},
  src="""
def solve(s, t):
    n = len(s)
    m = len(t)
    i = 0
    while i + m <= n:
        j = 0
        khop = 1
        while j < m:
            if s[i + j] != t[j]:
                khop = 0
            j = j + 1
        if khop == 1:
            return True
        i = i + 1
    return False
""",
  sub40={"lmin": 2, "lmax": 12, "l2min": 2, "l2max": 6},
  sub60={"lmin": 2, "lmax": 400, "l2min": 2, "l2max": 20},
  mau=[{"s": "banana", "t": "nan"}, {"s": "school", "t": "col"}, {"s": "banana", "t": "ana"}],
  viec="xem một xâu có nằm liền trong xâu kia không",
  chi="Các chữ phải đứng liền nhau, không được cách quãng",
  rule="Trượt xâu ngắn trên xâu dài, nếu có một chỗ mọi chữ đều khớp thì in YES, trượt hết mà không khớp thì in NO",
  vidu="nan nằm trong banana, còn col không nằm trong school",
  muc="YES nếu t là một đoạn liền của s, NO nếu không",
  yeu="In YES nếu có thể tìm thấy t là một đoạn các chữ đứng liền nhau trong s. Ngược lại in NO.",
  y="Thử từng vị trí bắt đầu và so từng chữ.")

b(id="mahoa", cat="xau", level="tb", title="DỊCH CHỮ", tep="MAHOA", io="xauk", tra="xau",
  nghia={"s": "xâu chữ thường", "k": "số bước dịch"},
  src="""
def solve(s, k):
    t = ""
    i = 0
    while i < len(s):
        c = ord(s[i]) - ord("a")
        c = (c + k) % 26
        t = t + chr(c + ord("a"))
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 12, "kmin": 1, "kmax": 10},
  sub60={"lmin": 2, "lmax": 800, "kmin": 1, "kmax": 25},
  mau=[{"s": "cat", "k": 2}, {"s": "book", "k": 3}, {"s": "zoo", "k": 2}],
  viec="dịch mỗi chữ đi k bước trong bảng chữ",
  chi="Sau chữ z thì quay về chữ a",
  rule="Đưa mỗi chữ tiến k bước trong vòng a đến z, hết z thì quay lại a, rồi ghép thành xâu mới",
  vidu="cat dịch 2 bước thành ecv",
  muc="xâu sau khi dịch mỗi chữ k bước",
  yeu="Dịch mỗi chữ trong s đi k vị trí về phía sau trong bảng chữ a đến z. Qua z thì quay lại a. In xâu mới.",
  y="Cộng mã chữ với k rồi quay vòng 26 chữ.")

b(id="bangdao", cat="xau", level="tb", title="NGƯỢC NHAU", tep="BANGDAO", io="hai_xau", tra="yn",
  nghia={"s": "xâu thứ nhất", "t": "xâu thứ hai"},
  src="""
def solve(s, t):
    if len(s) != len(t):
        return False
    i = 0
    while i < len(s):
        if s[i] != t[len(t) - 1 - i]:
            return False
        i = i + 1
    return True
""",
  sub40={"lmin": 2, "lmax": 12, "l2min": 2, "l2max": 12},
  sub60={"lmin": 2, "lmax": 1000, "l2min": 2, "l2max": 1000},
  mau=[{"s": "cat", "t": "tac"}, {"s": "book", "t": "okob"}, {"s": "dog", "t": "god"}],
  viec="xem xâu sau có phải xâu trước viết ngược không",
  chi="Hai xâu phải cùng độ dài và từng chữ khớp theo chiều ngược",
  rule="Nếu hai xâu khác độ dài thì in NO, cùng độ dài thì so chữ đầu của xâu này với chữ cuối của xâu kia, lần lượt vào trong",
  vidu="cat ngược thành tac nên in YES, book ngược không phải okob",
  muc="YES nếu t là s viết ngược, NO nếu không",
  yeu="In YES nếu t đúng là s đọc từ phải sang trái. Ngược lại in NO.",
  y="So từng chữ của s với chữ đối xứng của t.")

b(id="daihau", cat="xau", level="nc", title="ĐOẠN KHÔNG TRÙNG CHỮ", tep="DAIHAU", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    n = len(s)
    best = 1
    i = 0
    while i < n:
        j = i
        while j < n:
            k = i
            trung = 0
            while k < j:
                if s[k] == s[j]:
                    trung = 1
                k = k + 1
            if trung == 1:
                j = n
            else:
                dai = j - i + 1
                if dai > best:
                    best = dai
                j = j + 1
        i = i + 1
    return best
""",
  sub40={"lmin": 2, "lmax": 8},
  sub60={"lmin": 2, "lmax": 30},
  mau=[{"s": "banana"}, {"s": "school"}, {"s": "abcabc"}],
  viec="tìm đoạn liền dài nhất không có chữ lặp",
  chi="Đoạn phải gồm các chữ đứng cạnh nhau và mỗi chữ trong đoạn chỉ xuất hiện một lần",
  rule="Thử từng đoạn liền, dừng khi gặp chữ đã có trong đoạn, nhớ độ dài lớn nhất tìm được",
  vidu="banana có đoạn ban dài 3, school có đoạn scho dài 4",
  muc="độ dài đoạn liền dài nhất mà các chữ đôi một khác nhau",
  yeu="Tìm độ dài lớn nhất của một đoạn chữ đứng liền nhau trong đó không có chữ nào lặp lại.",
  y="Kéo dài từng đoạn cho đến khi gặp chữ đã xuất hiện.")

b(id="bienxau", cat="xau", level="nc", title="ĐẦU CUỐI TRÙNG", tep="BIENXAU", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    n = len(s)
    d = 0
    i = 1
    while i < n:
        if s[i] == s[d]:
            d = d + 1
        else:
            if d > 0:
                d = d - 1
                i = i - 1
            else:
                d = 0
        i = i + 1
    return d
""",
  sub40={"lmin": 3, "lmax": 12},
  sub60={"lmin": 3, "lmax": 200},
  mau=[{"s": "abab"}, {"s": "abcabc"}, {"s": "abcab"}],
  viec="tìm đoạn đầu dài nhất cũng là đoạn cuối",
  chi="Đoạn đó không được lấy cả xâu, chỉ lấy phần trùng ở hai đầu",
  rule="Tìm đoạn dài nhất ở đầu xâu mà cũng đúng bằng đoạn cùng độ dài ở cuối xâu, đoạn này ngắn hơn cả xâu",
  vidu="abab có ab ở đầu và ab ở cuối nên độ dài là 2",
  muc="độ dài tiền tố dài nhất cũng là hậu tố, không lấy cả xâu",
  yeu="Tìm độ dài lớn nhất của một đoạn đầu xâu, ngắn hơn cả xâu, sao cho đoạn đó cũng đúng bằng đoạn cuối xâu.",
  y="Dò chữ kế và lùi khi lệch, như bảng biên của xâu.")

# --- Đếm ---
b(id="tongbpchan", cat="dem", level="de", title="BÌNH PHƯƠNG SỐ CHẴN", tep="TONGBPCHAN", io="mot", tra="so",
  nghia={"n": "cận trên"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        if i % 2 == 0:
            s = s + i * i
        i = i + 1
    return s
""",
  sub40={"nmin": 4, "nmax": 40},
  sub60={"nmin": 4, "nmax": 100000},
  mau=[{"n": 8}, {"n": 10}, {"n": 6}],
  viec="cộng bình phương các số chẵn không vượt quá n",
  chi="Số lẻ bị bỏ qua, số chẵn được nhân với chính nó rồi cộng",
  rule="Với mỗi số chẵn từ 2 đến n, nhân số đó với chính nó rồi cộng vào tổng",
  vidu="đến 8 thì cộng 4, 16, 36 và 64",
  muc="tổng bình phương các số chẵn từ 1 đến n",
  yeu="Cộng bình phương của mọi số chẵn từ 1 đến n.",
  y="Với i chẵn thì cộng i nhân i.")

b(id="tongchu", cat="dem", level="de", title="TỔNG CHỮ TỪ MỘT", tep="TONGCHU", io="mot", tra="so",
  nghia={"n": "cận trên"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        x = i
        while x > 0:
            s = s + (x % 10)
            x = x // 10
        i = i + 1
    return s
""",
  sub40={"nmin": 5, "nmax": 40},
  sub60={"nmin": 5, "nmax": 1000000},
  mau=[{"n": 12}, {"n": 20}, {"n": 8}],
  viec="cộng mọi chữ số của các số từ 1 đến n",
  chi="Mỗi số được tách thành từng chữ số rồi cộng hết",
  rule="Với từng số từ 1 đến n, tách các chữ số của số đó và cộng vào một tổng chung",
  vidu="từ 1 đến 12, riêng 10, 11 và 12 góp thêm 1, 2 và 3",
  muc="tổng mọi chữ số của các số từ 1 đến n",
  yeu="Tính tổng tất cả các chữ số của mọi số nguyên từ 1 đến n.",
  y="Với mỗi số, cộng lần lượt từng chữ số.")

b(id="capsai", cat="dem", level="de", title="CẶP KHÁC CHẴN LẺ", tep="CAPSAI", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    d = 0
    i = 1
    while i < n:
        if a[i] % 2 != a[i - 1] % 2:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [1, 2, 4, 7, 8]}, {"n": 5, "a": [2, 2, 3, 5, 6]}, {"n": 4, "a": [1, 3, 2, 4]}],
  viec="đếm cặp liền có một số chẵn và một số lẻ",
  chi="Chỉ xét hai số đứng cạnh nhau",
  rule="Với mỗi cặp đứng cạnh, nếu một số chẵn và số kia lẻ thì đếm thêm một",
  vidu="dãy 1 2 4 7 8 có ba chỗ đổi chẵn lẻ",
  muc="số cặp phần tử liền nhau khác tính chẵn lẻ",
  yeu="Đếm số vị trí mà hai phần tử đứng cạnh nhau có một số chẵn và một số lẻ.",
  y="So phần dư khi chia 2 của hai số kề nhau.")

b(id="gaphai", cat="dem", level="tb", title="GẶP NHIỀU VÀ SỐ LẦN", tep="GAPHAI", io="day", tra="nhieu",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    best = a[0]
    lan = 0
    i = 0
    while i < n:
        d = 0
        j = 0
        while j < n:
            if a[j] == a[i]:
                d = d + 1
            j = j + 1
        if d > lan:
            lan = d
            best = a[i]
        i = i + 1
    return best, lan
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 12},
  sub60={"nmin": 3, "nmax": 400, "amin": 1, "amax": 50},
  mau=[{"n": 4, "a": [1, 3, 1, 2]}, {"n": 5, "a": [4, 4, 5, 4, 6]}, {"n": 4, "a": [2, 2, 3, 3]}],
  viec="tìm số xuất hiện nhiều nhất và số lần gặp",
  chi="Nếu hòa thì giữ số gặp trước trong dãy",
  rule="Đếm số lần xuất hiện của từng phần tử, chọn phần tử có số lần lớn hơn mọi phần tử đã xét, rồi in giá trị và số lần",
  vidu="dãy 1 3 1 2 thì số 1 xuất hiện 2 lần",
  muc="giá trị xuất hiện nhiều nhất và số lần xuất hiện của nó",
  yeu="Tìm giá trị xuất hiện nhiều lần nhất. Nếu nhiều giá trị cùng số lần thì lấy giá trị gặp trước. In giá trị đó và số lần.",
  y="Đếm tần suất từng vị trí và giữ mốc lớn hơn.")

b(id="demcaple", cat="dem", level="tb", title="CẶP CHẴN LẺ", tep="DEMCAPLE", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    chan = 0
    le = 0
    i = 0
    while i < n:
        if a[i] % 2 == 0:
            chan = chan + 1
        else:
            le = le + 1
        i = i + 1
    return chan * le
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 2, 4, 7]}, {"n": 5, "a": [2, 2, 3, 5, 6]}, {"n": 4, "a": [1, 1, 2, 3]}],
  viec="đếm cặp một số chẵn và một số lẻ",
  chi="Hai số trong cặp không cần đứng cạnh và không phân biệt thứ tự vị trí",
  rule="Đếm số phần tử chẵn và số phần tử lẻ, nhân hai số đếm với nhau",
  vidu="dãy 1 2 4 7 có hai số lẻ và hai số chẵn nên có 4 cặp",
  muc="số cặp gồm một phần tử chẵn và một phần tử lẻ",
  yeu="Đếm số cách chọn một phần tử chẵn và một phần tử lẻ trong dãy. Thứ tự chọn không tính.",
  y="Nhân số phần tử chẵn với số phần tử lẻ.")

b(id="bangtan", cat="dem", level="tb", title="TẦN SUẤT ĐỀU", tep="BANGTAN", io="day", tra="yn",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 0
    moc = 0
    while i < n:
        d = 0
        j = 0
        while j < n:
            if a[j] == a[i]:
                d = d + 1
            j = j + 1
        if moc == 0:
            moc = d
        else:
            if d != moc:
                return False
        i = i + 1
    return True
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 8},
  sub60={"nmin": 3, "nmax": 300, "amin": 1, "amax": 20},
  mau=[{"n": 4, "a": [1, 2, 1, 2]}, {"n": 4, "a": [1, 1, 1, 2]}, {"n": 4, "a": [3, 3, 4, 4]}],
  viec="xem mọi giá trị có cùng số lần xuất hiện không",
  chi="Mỗi giá trị khác nhau trong dãy phải xuất hiện đúng bằng nhau",
  rule="Đếm số lần của từng giá trị, nếu mọi giá trị có cùng một số lần thì in YES, lệch nhau thì in NO",
  vidu="dãy 1 2 1 2 thì cả 1 và 2 đều xuất hiện hai lần",
  muc="YES nếu mọi giá trị xuất hiện cùng số lần, NO nếu không",
  yeu="In YES nếu mọi giá trị khác nhau trong dãy xuất hiện đúng cùng một số lần. Ngược lại in NO.",
  y="So số lần xuất hiện của từng phần tử.")

b(id="cuaso", cat="dem", level="nc", title="CỬA SỔ ĐẬM", tep="CUASO", io="dayk", tra="so",
  nghia={"n": "số phần tử", "k": "độ dài cửa sổ", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    s = 0
    i = 0
    while i < k:
        s = s + a[i]
        i = i + 1
    best = s
    while i < n:
        s = s + a[i] - a[i - k]
        if s > best:
            best = s
        i = i + 1
    return best
""",
  sub40={"nmin": 5, "nmax": 12, "kmin": 2, "kmax": 4, "amin": 1, "amax": 15},
  sub60={"nmin": 5, "nmax": 100000, "kmin": 2, "kmax": 5, "amin": 1, "amax": 1000},
  mau=[{"n": 6, "k": 3, "a": [2, 1, 4, 3, 5, 1]}, {"n": 7, "k": 4, "a": [1, 3, 2, 6, 1, 4, 2]}, {"n": 6, "k": 3, "a": [5, 1, 1, 5, 2, 2]}],
  viec="tìm đoạn k số liền có tổng lớn nhất",
  chi="Đoạn phải đúng k phần tử đứng cạnh nhau",
  rule="Tính tổng từng đoạn k số liền nhau, giữ tổng lớn nhất",
  vidu="dãy 2 1 4 3 5 1 với k bằng 3 có đoạn 4 3 5 tổng 12",
  muc="tổng lớn nhất của một đoạn đúng k phần tử liền nhau",
  yeu="Tìm tổng lớn nhất của một đoạn gồm đúng k phần tử đứng liền nhau.",
  y="Trượt đoạn dài k và giữ tổng lớn nhất.")

b(id="moddon", cat="dem", level="nc", title="TỔNG DỒN CHIA", tep="MODDON", io="dayk", tra="hang",
  nghia={"n": "số phần tử", "k": "số chia", "a": "các số trong dãy"},
  src="""
def solve(n, k, a):
    out = []
    s = 0
    i = 0
    while i < n:
        s = s + a[i]
        out.append(s % k)
        i = i + 1
    return out
""",
  sub40={"nmin": 3, "nmax": 12, "kmin": 2, "kmax": 8, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 100000, "kmin": 2, "kmax": 20, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "k": 5, "a": [2, 1, 4, 3]}, {"n": 4, "k": 4, "a": [3, 3, 1, 2]}, {"n": 5, "k": 3, "a": [2, 2, 2, 1, 1]}],
  viec="ghi số dư của tổng dồn khi chia cho k",
  chi="Tổng dồn tại một vị trí là tổng mọi phần tử từ đầu đến vị trí đó",
  rule="Đi từ trái sang phải, cộng dần, mỗi lần lấy tổng hiện tại chia cho k và ghi số dư",
  vidu="dãy 2 1 4 3 chia dư cho 5 lần lượt là 2, 3, 2 và 0",
  muc="các số dư của tổng dồn khi chia cho k",
  yeu="Với mỗi vị trí, tính tổng các phần tử từ đầu dãy đến vị trí đó, rồi in số dư khi chia tổng ấy cho k.",
  y="Cộng dồn và lấy dư cho k tại mỗi vị trí.")

# --- Mô phỏng ---
b(id="denpin", cat="mophong", level="de", title="PIN HAO DẦN", tep="DENPIN", io="hai", tra="so",
  nghia={"k": "lượng pin ban đầu", "m": "chu kỳ được sạc thêm"},
  src="""
def solve(k, m):
    pin = k
    gio = 0
    while pin > 0:
        pin = pin - 1
        gio = gio + 1
        if gio % m == 0:
            pin = pin + 1
        if gio > k * m:
            return gio
    return gio
""",
  sub40={"kmin": 2, "kmax": 30, "mmin": 2, "mmax": 8},
  sub60={"kmin": 2, "kmax": 5000, "mmin": 2, "mmax": 20},
  mau=[{"k": 5, "m": 3}, {"k": 6, "m": 4}, {"k": 8, "m": 3}],
  viec="đếm số giờ đến khi pin về 0",
  chi="Mỗi giờ pin giảm 1, cứ đúng m giờ thì được sạc thêm 1 sau khi đã giảm",
  rule="Mỗi giờ trừ 1 pin rồi tăng số giờ, nếu số giờ chia hết cho m thì cộng lại 1 pin, dừng khi pin không còn",
  vidu="pin 5, cứ 3 giờ được sạc 1, hết pin sau 7 giờ",
  muc="số giờ cho đến khi pin về 0",
  yeu="Pin ban đầu là k. Mỗi giờ pin giảm 1. Ngay sau giờ có số chia hết cho m, pin tăng thêm 1. Tính giờ thứ mấy thì pin về 0.",
  y="Trừ pin từng giờ và cộng lại khi đủ chu kỳ.")

b(id="dongho", cat="mophong", level="de", title="KIM GIỜ", tep="DONGHO", io="hai", tra="so",
  nghia={"h": "giờ ban đầu", "buoc": "số giờ kim nhích"},
  src="""
def solve(h, buoc):
    x = h
    i = 0
    while i < buoc:
        x = x + 1
        if x > 12:
            x = 1
        i = i + 1
    return x
""",
  sub40={"hmin": 1, "hmax": 12, "buocmin": 1, "buocmax": 20},
  sub60={"hmin": 1, "hmax": 12, "buocmin": 1, "buocmax": 1000000},
  mau=[{"h": 8, "buoc": 5}, {"h": 10, "buoc": 4}, {"h": 11, "buoc": 3}],
  viec="xem kim giờ chỉ số mấy sau vài bước",
  chi="Mặt đồng hồ chỉ từ 1 đến 12, qua 12 thì về 1",
  rule="Mỗi bước tăng giờ thêm 1, nếu vượt 12 thì đặt lại thành 1, làm đủ số bước",
  vidu="từ 8 nhích 5 bước thì qua 12 và chỉ vào 1",
  muc="số mà kim giờ đang chỉ",
  yeu="Kim đang chỉ h, với h từ 1 đến 12. Nhích kim thêm buoc lần, mỗi lần tăng 1 và qua 12 thì về 1. In số cuối cùng.",
  y="Tăng giờ và quay về 1 sau 12.")

b(id="botsua", cat="mophong", level="de", title="ĐỔI VỎ CHAI", tep="BOTSUA", io="hai", tra="so",
  nghia={"n": "số chai lúc đầu", "k": "số vỏ đổi được một chai"},
  src="""
def solve(n, k):
    uong = 0
    rong = 0
    while n > 0:
        uong = uong + n
        rong = rong + n
        n = rong // k
        rong = rong % k
    return uong
""",
  sub40={"nmin": 4, "nmax": 40, "kmin": 2, "kmax": 8},
  sub60={"nmin": 4, "nmax": 1000000, "kmin": 2, "kmax": 20},
  mau=[{"n": 9, "k": 3}, {"n": 8, "k": 3}, {"n": 10, "k": 4}],
  viec="đếm số chai uống được khi đổi vỏ",
  chi="Uống hết số chai đang có, cứ đủ k vỏ thì đổi một chai mới",
  rule="Uống hết chai đang cầm, cộng vào tổng, gom vỏ, đủ k vỏ thì đổi một chai và uống tiếp đến khi không còn chai",
  vidu="9 chai, 3 vỏ đổi 1, uống được 13 chai",
  muc="tổng số chai đã uống",
  yeu="Có n chai. Uống hết thì được từng ấy vỏ. Cứ đủ k vỏ đổi được 1 chai mới. Tính tổng số chai uống được cho đến khi không đổi thêm được.",
  y="Uống, gom vỏ, đổi chai mới cho đến khi hết.")

b(id="buocxoay", cat="mophong", level="tb", title="BƯỚC TRÊN VÒNG", tep="BUOCXOAY", io="dayk", tra="so",
  nghia={"n": "số bước", "k": "số ô trên vòng", "a": "độ dài từng bước"},
  src="""
def solve(n, k, a):
    p = 0
    i = 0
    while i < n:
        p = p + a[i]
        while p >= k:
            p = p - k
        i = i + 1
    return p + 1
""",
  sub40={"nmin": 3, "nmax": 10, "kmin": 3, "kmax": 12, "amin": 1, "amax": 10},
  sub60={"nmin": 3, "nmax": 100000, "kmin": 3, "kmax": 1000, "amin": 1, "amax": 20},
  mau=[{"n": 4, "k": 5, "a": [2, 3, 4, 1]}, {"n": 4, "k": 6, "a": [4, 4, 2, 3]}, {"n": 5, "k": 7, "a": [3, 3, 3, 1, 2]}],
  viec="xem dừng ở ô nào sau các bước trên vòng",
  chi="Vòng có các ô 1 đến k, đi quá k thì quay về đầu vòng",
  rule="Bắt đầu trước ô 1, mỗi bước cộng độ dài, nếu vị trí đạt tới k hoặc hơn thì trừ bớt k cho đến khi vào trong vòng, cuối cùng đổi về số ô",
  vidu="vòng 5 ô, các bước 2 3 4 1 thì dừng ở ô 1",
  muc="số ô dừng lại, tính từ 1 đến k",
  yeu="Vòng tròn có k ô đánh số từ 1 đến k. Xuất phát trước ô 1 và đi lần lượt các bước trong dãy. In số ô khi dừng.",
  y="Cộng bước và trừ k khi vượt khỏi vòng.")

b(id="latco", cat="mophong", level="tb", title="LẬT ĐÈN", tep="LATCO", io="day2", tra="so",
  nghia={"n": "số bóng đèn", "a": "trạng thái ban đầu", "b": "những đèn được lật"},
  src="""
def solve(n, a, b):
    d = 0
    i = 0
    while i < n:
        x = a[i]
        if b[i] == 1:
            if x == 0:
                x = 1
            else:
                x = 0
        if x == 1:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 10, "amin": 0, "amax": 1, "bmin": 0, "bmax": 1},
  sub60={"nmin": 3, "nmax": 100000, "amin": 0, "amax": 1, "bmin": 0, "bmax": 1},
  mau=[{"n": 4, "a": [1, 0, 1, 0], "b": [1, 1, 0, 0]}, {"n": 4, "a": [1, 0, 1, 1], "b": [1, 0, 1, 0]}, {"n": 5, "a": [0, 1, 1, 0, 1], "b": [1, 1, 0, 1, 0]}],
  viec="đếm đèn còn sáng sau một lượt lật",
  chi="Số 1 là đèn sáng hoặc là lệnh lật, số 0 là đèn tắt hoặc không lật",
  rule="Với mỗi đèn, nếu lệnh là 1 thì đổi sáng thành tắt và tắt thành sáng, rồi đếm những đèn còn sáng",
  vidu="bốn đèn 1 0 1 0 lật hai đèn đầu thì còn hai đèn sáng",
  muc="số đèn đang sáng sau khi lật",
  yeu="Dãy a ghi đèn, 1 là sáng và 0 là tắt. Dãy b ghi lệnh, 1 là lật đèn đó. Đếm số đèn sáng sau khi làm hết lệnh.",
  y="Đổi trạng thái ở những vị trí được lật rồi đếm số 1.")

b(id="bongdem", cat="mophong", level="tb", title="BÓNG RƠI", tep="BONGDEM", io="mot", tra="nhieu",
  nghia={"h": "độ cao thả bóng"},
  src="""
def solve(h):
    d = 0
    s = h
    while h > 1:
        h = h // 2
        d = d + 1
        s = s + h + h
    return d, s
""",
  sub40={"hmin": 4, "hmax": 40},
  sub60={"hmin": 4, "hmax": 1000000},
  mau=[{"h": 10}, {"h": 20}, {"h": 15}],
  viec="đếm số lần nảy và quãng đường bóng đi",
  chi="Mỗi lần nảy, bóng lên tới một nửa độ cao vừa rơi, lấy phần nguyên",
  rule="Bóng rơi từ độ cao ban đầu, mỗi lần chạm đất thì nảy lên bằng nửa độ cao vừa rơi, cộng cả quãng rơi và quãng nảy, dừng khi độ cao nảy không còn lớn hơn 1",
  vidu="thả từ 10 thì nảy 3 lần và đi tổng 26",
  muc="số lần nảy và tổng quãng đường",
  yeu="Bóng rơi từ độ cao h. Mỗi lần nảy, độ cao mới bằng phần nguyên của một nửa độ cao vừa rơi. Cộng quãng rơi và quãng nảy lên. Dừng khi độ cao nảy không còn lớn hơn 1. In số lần nảy và tổng quãng đường.",
  y="Chia đôi độ cao, cộng cả lượt xuống và lượt lên.")

b(id="mayphan", cat="mophong", level="nc", title="CHIA VIỆC CHO MÁY", tep="MAYPHAN", io="dayk", tra="so",
  nghia={"n": "số việc", "k": "số máy", "a": "thời gian từng việc"},
  src="""
def solve(n, k, a):
    free = []
    i = 0
    while i < k:
        free.append(0)
        i = i + 1
    i = 0
    while i < n:
        j = 1
        chon = 0
        while j < k:
            if free[j] < free[chon]:
                chon = j
            j = j + 1
        free[chon] = free[chon] + a[i]
        i = i + 1
    hi = free[0]
    i = 1
    while i < k:
        if free[i] > hi:
            hi = free[i]
        i = i + 1
    return hi
""",
  sub40={"nmin": 3, "nmax": 12, "kmin": 1, "kmax": 4, "amin": 1, "amax": 10},
  sub60={"nmin": 3, "nmax": 400, "kmin": 1, "kmax": 8, "amin": 1, "amax": 1000},
  mau=[{"n": 4, "k": 2, "a": [3, 1, 4, 2]}, {"n": 5, "k": 3, "a": [2, 2, 2, 2, 2]}, {"n": 4, "k": 2, "a": [5, 1, 1, 1]}],
  viec="chia việc cho máy nào đang rảnh sớm nhất",
  chi="Việc được giao theo thứ tự trong dãy, mỗi máy làm liên tục các việc đã nhận",
  rule="Luôn giao việc kế tiếp cho máy có tổng thời gian hiện tại nhỏ nhất, rồi in thời gian của máy xong sau cùng",
  vidu="bốn việc 3 1 4 2 trên hai máy thì cả hai máy cùng xong ở thời điểm 5",
  muc="thời điểm máy cuối cùng làm xong",
  yeu="Có k máy và n việc theo đúng thứ tự. Mỗi việc giao cho máy đang có tổng thời gian nhỏ nhất. In thời điểm mọi việc đã xong.",
  y="Giao việc cho máy rảnh sớm nhất rồi lấy mốc lớn nhất.")

b(id="ruttien", cat="mophong", level="nc", title="RÚT TIỀN GIỚI HẠN", tep="RUTTIEN", io="bon", tra="so", cho_am=True,
  nghia={"tien": "số tiền cần rút", "a": "số tờ 10 đang có", "b": "số tờ 5 đang có", "c": "số tờ 1 đang có"},
  src="""
def solve(tien, a, b, c):
    d = 0
    lay = tien // 10
    if lay > a:
        lay = a
    tien = tien - lay * 10
    d = d + lay
    lay = tien // 5
    if lay > b:
        lay = b
    tien = tien - lay * 5
    d = d + lay
    if tien <= c:
        return d + tien
    return -1
""",
  sub40={"tienmin": 5, "tienmax": 200, "amin": 0, "amax": 15, "bmin": 0, "bmax": 15, "cmin": 0, "cmax": 20},
  sub60={"tienmin": 5, "tienmax": 1000000, "amin": 0, "amax": 100000, "bmin": 0, "bmax": 100000, "cmin": 0, "cmax": 100000},
  mau=[{"tien": 28, "a": 2, "b": 2, "c": 3}, {"tien": 23, "a": 1, "b": 1, "c": 2}, {"tien": 16, "a": 1, "b": 2, "c": 4}],
  viec="đếm số tờ khi rút, ưu tiên tờ lớn và không vượt số tờ có sẵn",
  chi="Dùng tờ 10 trước, rồi tờ 5, rồi tờ 1, nếu không đủ thì báo không rút được",
  rule="Lấy nhiều tờ 10 nhất có thể mà không vượt số tờ 10 và không vượt số tiền, làm tương tự với tờ 5, phần còn lại phải đủ tờ 1, không đủ thì in -1",
  vidu="rút 28 với 2 tờ 10, 2 tờ 5 và 3 tờ 1 thì dùng 6 tờ",
  muc="số tờ đã dùng, hoặc -1 nếu không rút đủ",
  yeu="Rút đúng số tiền bằng các tờ 10, 5 và 1. Ưu tiên tờ lớn hơn và không dùng quá số tờ đang có. In tổng số tờ. Nếu không rút đủ thì in -1.",
  y="Lấy tối đa từng loại tờ theo thứ tự 10, 5 rồi 1.")


# --- Tham lam ---
b(id="chonmon", cat="thamlam", level="de", title="CHỌN SỐ LỚN DẦN", tep="CHONMON", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số xếp theo thứ tự"},
  src="""
def solve(n, a):
    last = a[0]
    d = 1
    i = 1
    while i < n:
        if a[i] > last:
            last = a[i]
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 3, 2, 5]}, {"n": 4, "a": [5, 1, 2, 3]}, {"n": 5, "a": [4, 1, 2, 8, 3]}],
  viec="chọn số lớn dần từ trái sang",
  chi="Số sau chỉ được lấy khi lớn hơn",
  rule="Lấy số đầu tiên rồi chỉ nhận số nào lớn hơn số vừa nhận",
  vidu="dãy 1 3 2 5 nhận được ba số 1 3 5",
  muc="số lượng số đã chọn",
  yeu="Đi từ trái sang phải. Lấy số đầu tiên. Mỗi số sau chỉ được lấy nếu nó lớn hơn số vừa lấy. Đếm số đã lấy.",
  y="Một lượt lấy số lớn hơn số vừa giữ.")

b(id="ghepthe", cat="thamlam", level="de", title="CỘNG CẶP LỚN", tep="GHEPTHE", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        j = i + 1
        if j < n:
            if a[i] >= a[j]:
                s = s + a[i]
            else:
                s = s + a[j]
            i = j + 1
        else:
            s = s + a[i]
            i = n
    return s
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 40},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [1, 4, 2, 7, 3]}, {"n": 4, "a": [8, 2, 5, 1]}, {"n": 4, "a": [3, 3, 1, 6]}],
  viec="cộng số lớn hơn của từng cặp",
  chi="Hai số liền nhau hợp thành một cặp",
  rule="Mỗi cặp hai số chỉ cộng số lớn hơn và số dư cuối cộng vào",
  vidu="cặp 1 4 và 2 7 và số 3 cộng thành 14",
  muc="tổng các số đã chọn trong từng cặp",
  yeu="Ghép số thứ 1 với số thứ 2, số thứ 3 với số thứ 4, cứ thế. Mỗi cặp chỉ cộng số lớn hơn. Nếu còn một số cuối thì cộng số đó.",
  y="Cộng max của từng cặp liền, số lẻ cuối cộng thêm.")

b(id="lichnghi", cat="thamlam", level="de", title="VIỆC TRƯỚC HẠN", tep="LICHNGHI", io="day2", tra="yn",
  nghia={"n": "số việc", "a": "thời gian làm từng việc", "b": "hạn phải xong việc đó"},
  src="""
def solve(n, a, b):
    s = 0
    i = 0
    while i < n:
        s = s + a[i]
        if s > b[i]:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20, "bmin": 1, "bmax": 80},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000},
  mau=[{"n": 3, "a": [2, 3, 1], "b": [3, 6, 8]}, {"n": 3, "a": [2, 3, 4], "b": [3, 4, 10]}, {"n": 3, "a": [1, 4, 2], "b": [2, 8, 12]}],
  viec="xem việc có xong trước hạn không",
  chi="Làm lần lượt và cộng dồn thời gian",
  rule="Cộng thời gian từng việc, nếu tổng vượt hạn của việc đó thì in NO",
  vidu="việc 2 3 1 với hạn 3 6 8 thì kịp hết",
  muc="YES nếu mọi việc xong không quá hạn, NO nếu có việc trễ",
  yeu="Làm các việc đúng thứ tự đã cho. Sau mỗi việc, thời gian đã trôi qua là tổng thời gian các việc từ đầu đến việc đó. In YES nếu mỗi việc đều xong không muộn hơn hạn của nó. Ngược lại in NO.",
  y="Cộng dồn thời gian và so với hạn từng việc.")

b(id="chia2nhom", cat="thamlam", level="tb", title="HAI NHÓM LỆCH ÍT", tep="CHIA2NHOM", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số cần chia"},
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
        tmp = b[i]
        b[i] = b[m]
        b[m] = tmp
        i = i + 1
    s1 = 0
    s2 = 0
    i = 0
    while i < n:
        if i % 2 == 0:
            s1 = s1 + b[i]
        else:
            s2 = s2 + b[i]
        i = i + 1
    if s1 >= s2:
        return s1 - s2
    return s2 - s1
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 8, 3, 6]}, {"n": 4, "a": [2, 5, 1, 9]}, {"n": 4, "a": [4, 1, 9, 2]}],
  viec="chia số thành hai nhóm lệch ít",
  chi="Xếp tăng rồi chia đều sang hai nhóm",
  rule="Xếp tăng dần, vị trí lẻ cho nhóm một, vị trí chẵn cho nhóm hai",
  vidu="bốn số 1 8 3 6 lệch nhau 4",
  muc="độ lệch giữa tổng hai nhóm",
  yeu="Xếp các số tăng dần. Nhóm một nhận các vị trí 1, 3, 5, ... và nhóm hai nhận các vị trí 2, 4, 6, ... Vị trí tính từ 1. In hiệu hai tổng, lấy số lớn trừ số nhỏ.",
  y="Xếp tăng rồi chia xen kẽ, in độ lệch hai tổng.")

b(id="xepvan", cat="thamlam", level="tb", title="GHÉP ĐỐI XỨNG", tep="XEPVAN", io="xau", tra="yn",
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
        d[k] = d[k] + 1
        i = i + 1
    le = 0
    i = 0
    while i < 26:
        if d[i] % 2 == 1:
            le = le + 1
        i = i + 1
    if le > 1:
        return False
    return True
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 400},
  mau=[{"s": "abba"}, {"s": "abc"}, {"s": "aabbc"}],
  viec="xem chữ có ghép thành đối xứng",
  chi="Mỗi chữ được dùng đúng số lần đang có",
  rule="Đếm số lần mỗi chữ, nhiều nhất một chữ được lẻ lần thì in YES",
  vidu="xâu abba ghép được abba nên in YES",
  muc="YES nếu xếp lại được xâu đối xứng, NO nếu không",
  yeu="Được đảo thứ tự các chữ. In YES nếu xếp được một xâu đọc xuôi và đọc ngược giống nhau. Ngược lại in NO.",
  y="Đếm chữ xuất hiện lẻ lần, nhiều nhất một chữ.")

b(id="catchia", cat="thamlam", level="tb", title="CHỖ CẮT GẦN NHAU", tep="CATCHIA", io="day", tra="nhieu",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        s = s + a[i]
        i = i + 1
    left = 0
    best = s
    trai = a[0]
    phai = s - a[0]
    i = 0
    while i < n - 1:
        left = left + a[i]
        lech = left - (s - left)
        if lech < 0:
            lech = 0 - lech
        if lech < best:
            best = lech
            trai = left
            phai = s - left
        i = i + 1
    return trai, phai
""",
  sub40={"nmin": 3, "nmax": 15, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [1, 3, 2, 6]}, {"n": 4, "a": [2, 5, 1, 3]}, {"n": 4, "a": [4, 1, 1, 8]}],
  ra="In hai số trên một dòng: tổng phần bên trái rồi tổng phần bên phải.",
  viec="cắt dãy thành hai phần gần nhau",
  chi="Phần trái và phần phải đều phải có số",
  rule="Thử mọi chỗ cắt, chọn chỗ hai phần có tổng lệch nhau ít nhất",
  vidu="dãy 1 3 2 6 cắt được hai phần 6 và 6",
  muc="tổng phần trái và tổng phần phải của chỗ cắt lệch ít nhất",
  yeu="Cắt dãy thành một đoạn trái và một đoạn phải, mỗi đoạn có ít nhất một số, đoạn trái đứng trước. Chọn chỗ cắt sao cho hai tổng lệch nhau ít nhất. Nếu nhiều chỗ cùng lệch thì lấy chỗ đầu tiên. In tổng trái rồi tổng phải.",
  y="Tìm chỗ cắt tiền tố có hai tổng gần nhau nhất.")

b(id="thangmay", cat="thamlam", level="nc", title="THANG MÁY CHỞ KHÁCH", tep="THANGMAY", io="dayk", tra="so",
  nghia={"n": "số khách", "k": "số khách một chuyến", "a": "tầng của từng khách theo thứ tự"},
  src="""
def solve(n, k, a):
    i = 0
    t = 0
    while i < n:
        j = i
        dem = 0
        cao = 0
        while j < n and dem < k:
            if a[j] > cao:
                cao = a[j]
            dem = dem + 1
            j = j + 1
        t = t + cao + cao
        i = j
    return t
""",
  sub40={"nmin": 3, "nmax": 12, "kmin": 1, "kmax": 6, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 100000, "kmin": 1, "kmax": 30, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "k": 2, "a": [3, 1, 4, 2, 5]}, {"n": 4, "k": 3, "a": [2, 5, 1, 4]}, {"n": 4, "k": 2, "a": [1, 3, 2, 4]}],
  viec="tính quãng đường thang máy chở khách",
  chi="Mỗi chuyến chở tối đa đúng k khách",
  rule="Xếp khách theo thứ tự, mỗi chuyến lấy tối đa k người và đi tới tầng cao nhất",
  vidu="năm khách 3 1 4 2 5 mỗi lượt hai người hết 24",
  muc="tổng quãng đường thang đã đi",
  yeu="Khách đứng theo thứ tự cho trước. Mỗi chuyến chở tối đa k khách liên tiếp. Thang từ tầng 0 lên tầng cao nhất của chuyến đó rồi quay về tầng 0, quãng đường bằng hai lần tầng cao nhất. Cộng mọi chuyến.",
  y="Chia nhóm k người theo thứ tự, mỗi nhóm đi hai lần tầng cao nhất.")

b(id="chiaviec", cat="thamlam", level="nc", title="CHIA ĐOẠN VIỆC", tep="CHIAVIEC", io="dayk", tra="so",
  nghia={"n": "số việc", "k": "số nhóm", "a": "thời gian từng việc theo thứ tự"},
  src="""
def solve(n, k, a):
    lo = a[0]
    tong = 0
    i = 0
    while i < n:
        tong = tong + a[i]
        if a[i] > lo:
            lo = a[i]
        i = i + 1
    hi = tong
    ans = tong
    while lo <= hi:
        mid = (lo + hi) // 2
        dem = 1
        s = 0
        i = 0
        while i < n:
            if s + a[i] > mid:
                dem = dem + 1
                s = a[i]
            else:
                s = s + a[i]
            i = i + 1
        if dem <= k:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    return ans
""",
  sub40={"nmin": 3, "nmax": 12, "kmin": 1, "kmax": 6, "amin": 1, "amax": 20},
  sub60={"nmin": 3, "nmax": 400, "kmin": 1, "kmax": 400, "amin": 1, "amax": 10000},
  mau=[{"n": 4, "k": 2, "a": [1, 2, 3, 4]}, {"n": 5, "k": 3, "a": [2, 1, 4, 2, 3]}, {"n": 6, "k": 2, "a": [1, 2, 3, 4, 5, 6]}],
  viec="chia việc liên tiếp cho các nhóm",
  chi="Mỗi nhóm chỉ nhận một đoạn việc liền nhau",
  rule="Chia dãy thành k đoạn liền, tìm cách khiến đoạn dài nhất là nhỏ nhất",
  vidu="dãy 1 2 3 4 chia đôi thì mức là 6",
  muc="tổng lớn nhất của một nhóm trong cách chia tốt nhất",
  yeu="Chia dãy thành đúng k đoạn liên tiếp, mỗi đoạn có ít nhất một việc. Tổng một đoạn là tổng thời gian các việc trong đoạn. Hãy chia sao cho tổng lớn nhất trong các đoạn là nhỏ nhất. In tổng lớn nhất đó.",
  y="Tìm mức nhỏ nhất để k đoạn liền có tổng không vượt mức.")

# --- Lưới ---
b(id="demcanh", cat="luoi", level="de", title="CẶP Ô KHÁC SỐ", tep="DEMCANH", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        j = 1
        while j < c:
            if g[i][j] != g[i][j - 1]:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 9},
  sub60={"rmin": 1, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000},
  mau=[{"r": 2, "c": 3, "g": [[1, 2, 2], [3, 3, 1]]}, {"r": 2, "c": 3, "g": [[1, 4, 2], [5, 5, 6]]}, {"r": 2, "c": 3, "g": [[2, 2, 2], [1, 3, 3]]}],
  viec="đếm cặp ô ngang có số khác nhau",
  chi="So hai ô kề nhau trong cùng hàng",
  rule="Trong mỗi hàng, cặp ô đứng cạnh mà khác số thì được tính một lần",
  vidu="hàng 1 2 2 và 3 3 1 có đúng 2 cặp",
  muc="số cặp ô kề ngang mang hai số khác nhau",
  yeu="Đếm số cặp ô đứng cạnh nhau trên cùng một hàng và mang hai số khác nhau.",
  y="Đếm cạnh ngang nối hai ô khác số.")

b(id="cotbang", cat="luoi", level="de", title="CỘT CÙNG SỐ", tep="COTBANG", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    j = 0
    while j < c:
        ok = 1
        i = 1
        while i < r:
            if g[i][j] != g[0][j]:
                ok = 0
            i = i + 1
        d = d + ok
        j = j + 1
    return d
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 9},
  sub60={"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 4, 2], [1, 9, 5], [1, 4, 5]]}, {"r": 3, "c": 3, "g": [[2, 3, 8], [2, 3, 1], [2, 3, 8]]}, {"r": 3, "c": 3, "g": [[4, 4, 4], [4, 1, 4], [4, 4, 4]]}],
  viec="đếm cột có mọi ô bằng nhau",
  chi="Một cột được tính khi các ô bằng nhau",
  rule="Đi từng cột từ trên xuống, cột nào mọi ô cùng một số thì đếm",
  vidu="bảng có một cột toàn số 1 nên đếm được 1",
  muc="số cột mà mọi ô trên cột bằng nhau",
  yeu="Đếm số cột có tất cả các ô bằng nhau.",
  y="Đếm cột không đổi giá trị từ trên xuống.")

b(id="gocbang", cat="luoi", level="de", title="BỐN GÓC BẰNG NHAU", tep="GOCBANG", io="luoi", tra="yn",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    if g[0][0] != g[0][c - 1]:
        return False
    if g[0][0] != g[r - 1][0]:
        return False
    if g[0][0] != g[r - 1][c - 1]:
        return False
    return True
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 9},
  sub60={"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000000},
  mau=[{"r": 3, "c": 3, "g": [[1, 9, 1], [4, 5, 6], [1, 8, 1]]}, {"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 2]]}, {"r": 3, "c": 3, "g": [[5, 1, 5], [2, 2, 2], [5, 3, 5]]}],
  viec="xem bốn góc bảng có bằng nhau",
  chi="Bốn ô góc của bảng phải giống nhau",
  rule="Ba góc còn lại phải bằng ô góc trên bên trái",
  vidu="bảng có bốn góc đều là 1 thì in YES",
  muc="YES nếu bốn ô góc bằng nhau, NO nếu không",
  yeu="In YES nếu ô góc trên trái, góc trên phải, góc dưới trái và góc dưới phải bằng nhau. Ngược lại in NO.",
  y="So bốn ô góc với nhau.")

b(id="hangtong", cat="luoi", level="tb", title="TỔNG TỪNG HÀNG", tep="HANGTONG", io="luoi", tra="hang",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    out = []
    i = 0
    while i < r:
        s = 0
        j = 0
        while j < c:
            s = s + g[i][j]
            j = j + 1
        out.append(s)
        i = i + 1
    return out
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 15},
  sub60={"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000},
  mau=[{"r": 2, "c": 3, "g": [[1, 2, 3], [4, 5, 6]]}, {"r": 2, "c": 3, "g": [[2, 1, 2], [3, 3, 1]]}, {"r": 3, "c": 2, "g": [[1, 4], [2, 2], [5, 1]]}],
  ra="In tổng từng hàng trên một dòng, từ trên xuống dưới, cách nhau bởi một dấu cách.",
  viec="tính tổng từng hàng của bảng số",
  chi="Mỗi hàng cho ra một tổng riêng biệt",
  rule="Cộng ô của từng hàng và ghi tổng từ hàng trên xuống",
  vidu="hai hàng 1 2 3 và 4 5 6 tổng 6 15",
  muc="tổng của từng hàng từ trên xuống dưới",
  yeu="Cộng các ô trên mỗi hàng. In các tổng đó trên một dòng, hàng trên trước.",
  y="Cộng từng hàng rồi ghi lần lượt.")

b(id="hangle", cat="luoi", level="tb", title="HÀNG TỔNG LẺ", tep="HANGLE", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        s = 0
        j = 0
        while j < c:
            s = s + g[i][j]
            j = j + 1
        if s % 2 == 1:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 12},
  sub60={"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000000},
  mau=[{"r": 2, "c": 3, "g": [[1, 2, 3], [4, 5, 6]]}, {"r": 2, "c": 3, "g": [[2, 1, 2], [3, 3, 1]]}, {"r": 3, "c": 2, "g": [[1, 1], [2, 2], [1, 2]]}],
  viec="đếm hàng có tổng là số lẻ",
  chi="Tổng hàng lẻ thì hàng đó được tính",
  rule="Cộng từng hàng, nếu tổng không chia hết cho 2 thì đếm hàng đó",
  vidu="hàng tổng 6 bỏ qua, hàng tổng 15 được tính",
  muc="số hàng có tổng lẻ",
  yeu="Cộng các ô của từng hàng. Đếm số hàng có tổng lẻ.",
  y="Đếm hàng có tổng không chia hết cho 2.")

b(id="cotdinh", cat="luoi", level="tb", title="CỘT CỦA ĐỈNH HÀNG", tep="COTDINH", io="luoi", tra="hang",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    out = []
    i = 0
    while i < r:
        m = 0
        p = 1
        j = 0
        while j < c:
            if j == 0:
                m = j
                p = j + 1
            else:
                if g[i][j] > g[i][m]:
                    m = j
                    p = j + 1
            j = j + 1
        out.append(p)
        i = i + 1
    return out
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 20},
  sub60={"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000000},
  mau=[{"r": 2, "c": 3, "g": [[1, 5, 2], [4, 4, 1]]}, {"r": 2, "c": 3, "g": [[3, 1, 2], [1, 1, 6]]}, {"r": 3, "c": 3, "g": [[2, 8, 2], [7, 7, 1], [1, 3, 3]]}],
  ra="In số thứ tự cột, tính từ 1, của ô lớn nhất mỗi hàng trên một dòng.",
  viec="tìm cột của ô lớn nhất mỗi hàng",
  chi="Nếu hòa thì lấy cột đứng bên trái hơn",
  rule="Mỗi hàng ghi cột ô lớn nhất tính từ 1, hòa thì lấy cột trái",
  vidu="hàng 1 5 2 có đỉnh ở cột 2",
  muc="cột của ô lớn nhất trên từng hàng",
  yeu="Với mỗi hàng, tìm ô lớn nhất. Nếu có nhiều ô cùng lớn thì lấy ô bên trái. In số thứ tự cột của các ô đó, tính từ 1, hàng trên trước.",
  y="Mỗi hàng lấy cột trái nhất của giá trị lớn nhất.")

b(id="vungmax", cat="luoi", level="nc", title="VÙNG SỐ MỘT", tep="VUNGMAX", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "ô 1 là đất và ô 0 là nước"},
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
    best = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            if g[i][j] == 1:
                if seen[i][j] == 0:
                    sr = []
                    sc = []
                    sr.append(i)
                    sc.append(j)
                    seen[i][j] = 1
                    p = 0
                    size = 0
                    while p < len(sr):
                        x = sr[p]
                        y = sc[p]
                        p = p + 1
                        size = size + 1
                        if x > 0:
                            if g[x - 1][y] == 1:
                                if seen[x - 1][y] == 0:
                                    seen[x - 1][y] = 1
                                    sr.append(x - 1)
                                    sc.append(y)
                        if x + 1 < r:
                            if g[x + 1][y] == 1:
                                if seen[x + 1][y] == 0:
                                    seen[x + 1][y] = 1
                                    sr.append(x + 1)
                                    sc.append(y)
                        if y > 0:
                            if g[x][y - 1] == 1:
                                if seen[x][y - 1] == 0:
                                    seen[x][y - 1] = 1
                                    sr.append(x)
                                    sc.append(y - 1)
                        if y + 1 < c:
                            if g[x][y + 1] == 1:
                                if seen[x][y + 1] == 0:
                                    seen[x][y + 1] = 1
                                    sr.append(x)
                                    sc.append(y + 1)
                    if size > best:
                        best = size
            j = j + 1
        i = i + 1
    return best
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 0, "amax": 1},
  sub60={"rmin": 1, "rmax": 25, "cmin": 1, "cmax": 25, "amin": 0, "amax": 1},
  mau=[{"r": 3, "c": 3, "g": [[1, 1, 0], [1, 0, 0], [0, 0, 1]]}, {"r": 3, "c": 3, "g": [[1, 1, 0], [0, 0, 1], [0, 0, 1]]}, {"r": 3, "c": 3, "g": [[1, 0, 1], [1, 0, 0], [0, 1, 1]]}],
  viec="tìm vùng số 1 liền nhau lớn nhất",
  chi="Ô số 1 kề bốn hướng thì cùng vùng",
  rule="Đếm số ô của từng vùng số 1 rồi lấy vùng có nhiều ô nhất",
  vidu="vùng ba ô số 1 lớn hơn vùng một ô",
  muc="số ô của vùng số 1 lớn nhất",
  yeu="Hai ô mang số 1 thuộc cùng một vùng nếu đi được từ ô này sang ô kia bằng các bước lên, xuống, trái, phải qua toàn ô số 1. Tìm số ô của vùng lớn nhất. Bảng không có ô 1 thì kết quả là 0.",
  y="Loang bốn hướng trên ô 1 và giữ kích thước lớn nhất.")

b(id="capkeo", cat="luoi", level="nc", title="CẶP Ô BẰNG NHAU", tep="CAPKEO", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "các ô của bảng"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            if j + 1 < c:
                if g[i][j] == g[i][j + 1]:
                    d = d + 1
            if i + 1 < r:
                if g[i][j] == g[i + 1][j]:
                    d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 0, "amax": 6},
  sub60={"rmin": 1, "rmax": 40, "cmin": 1, "cmax": 40, "amin": 0, "amax": 20},
  mau=[{"r": 2, "c": 3, "g": [[1, 1, 0], [1, 0, 0]]}, {"r": 2, "c": 3, "g": [[1, 1, 2], [1, 1, 2]]}, {"r": 2, "c": 3, "g": [[2, 2, 3], [2, 5, 3]]}],
  viec="đếm cặp ô kề nhau cùng số",
  chi="Ô kề ngang hoặc kề dọc mới được tính",
  rule="Hai ô đứng kề và bằng nhau thì đếm, ô chéo không tính",
  vidu="hai hàng 1 1 0 và 1 0 0 có 4 cặp",
  muc="số cặp ô kề cạnh mang cùng một số",
  yeu="Đếm số cặp ô kề nhau theo chiều ngang hoặc chiều dọc và mang cùng một số. Hai ô chéo nhau không tính. Mỗi cặp chỉ tính một lần.",
  y="Đếm cạnh ngang và dọc nối hai ô bằng nhau.")

# --- Sắp xếp ---
b(id="timdau", cat="sapxep", level="de", title="VỊ TRÍ NHỎ ĐẦU", tep="TIMDAU", io="day", tra="so",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    m = 0
    i = 1
    while i < n:
        if a[i] < a[m]:
            m = i
        i = i + 1
    return m + 1
""",
  sub40={"nmin": 3, "nmax": 20, "amin": 1, "amax": 40},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [4, 1, 7, 1]}, {"n": 4, "a": [3, 5, 2, 8]}, {"n": 4, "a": [6, 6, 1, 4]}],
  viec="tìm vị trí đầu của số nhỏ nhất",
  chi="Vị trí đầu tiên được đánh số là 1",
  rule="Tìm số nhỏ nhất và in vị trí xuất hiện đầu tiên của số đó",
  vidu="dãy 4 1 7 1 gặp số nhỏ nhất ở vị trí 2",
  muc="vị trí đầu tiên của số nhỏ nhất",
  yeu="Tìm số nhỏ nhất trong dãy. In vị trí xuất hiện đầu tiên của số đó, tính từ 1.",
  y="Một lượt giữ vị trí của giá trị nhỏ nhất.")

b(id="tron2", cat="sapxep", level="de", title="XEN HAI NỬA", tep="TRON2", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    mid = (n + 1) // 2
    out = []
    i = 0
    while i < mid:
        out.append(a[i])
        if i + mid < n:
            out.append(a[i + mid])
        i = i + 1
    return out
""",
  sub40={"nmin": 3, "nmax": 16, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 6, "a": [1, 2, 3, 4, 5, 6]}, {"n": 4, "a": [2, 8, 1, 7]}, {"n": 5, "a": [4, 1, 6, 2, 5]}],
  ra="In n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="xen nửa đầu dãy với nửa sau",
  chi="Nếu n lẻ thì nửa đầu dài hơn một",
  rule="Lấy lần lượt một số nửa đầu rồi một số nửa sau cho đến hết",
  vidu="dãy 1 2 3 4 5 6 thành 1 4 2 5 3 6",
  muc="dãy sau khi xen hai nửa",
  yeu="Nửa đầu dài hơn nửa sau đúng một số khi n lẻ, và hai nửa bằng nhau khi n chẵn. Lần lượt lấy một số ở nửa đầu rồi một số ở nửa sau. Hết nửa sau thì ghi tiếp phần còn lại của nửa đầu.",
  y="Xen hai nửa, nửa đầu nhận phần dư nếu n lẻ.")

b(id="daoduoi", cat="sapxep", level="de", title="ĐẢO NỬA SAU", tep="DAODUOI", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    mid = n // 2
    out = []
    i = 0
    while i < mid:
        out.append(a[i])
        i = i + 1
    i = n - 1
    while i >= mid:
        out.append(a[i])
        i = i - 1
    return out
""",
  sub40={"nmin": 3, "nmax": 16, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "a": [1, 2, 3, 4, 5]}, {"n": 4, "a": [2, 8, 1, 7]}, {"n": 6, "a": [3, 1, 4, 8, 2, 6]}],
  ra="In n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="đảo ngược nửa sau của dãy số",
  chi="Nửa đầu giữ nguyên thứ tự từ trái sang",
  rule="Viết nửa đầu như cũ rồi viết nửa sau từ phải sang trái",
  vidu="dãy 1 2 3 4 5 thành 1 2 5 4 3",
  muc="dãy sau khi giữ nửa đầu và đảo nửa sau",
  yeu="Nửa đầu có độ dài bằng n chia nguyên cho 2 và giữ nguyên thứ tự. Nửa sau, gồm cả số giữa nếu n lẻ, được viết lại từ phải sang trái.",
  y="Giữ nửa trái, đảo nửa phải kể cả phần tử giữa.")

b(id="xepcs", cat="sapxep", level="tb", title="XẾP THEO SỐ CHỮ", tep="XEPCS", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số cần xếp"},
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
            sx = 0
            vx = b[j]
            while vx > 0:
                sx = sx + 1
                vx = vx // 10
            sm = 0
            vm = b[m]
            while vm > 0:
                sm = sm + 1
                vm = vm // 10
            if sx < sm:
                m = j
            else:
                if sx == sm:
                    if b[j] < b[m]:
                        m = j
            j = j + 1
        tmp = b[i]
        b[i] = b[m]
        b[m] = tmp
        i = i + 1
    return b
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 200},
  sub60={"nmin": 3, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [10, 3, 25, 7]}, {"n": 4, "a": [8, 40, 2, 15]}, {"n": 4, "a": [100, 5, 20, 8]}],
  ra="In n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="xếp số theo số lượng chữ số",
  chi="Số ít chữ hơn đứng trước số nhiều chữ",
  rule="Ít chữ số hơn thì đứng trước, hòa chữ thì số nhỏ đứng trước",
  vidu="các số 10 3 25 7 xếp thành 3 7 10 25",
  muc="dãy đã xếp theo số chữ số rồi đến giá trị",
  yeu="Xếp các số sao cho số có ít chữ số hơn đứng trước. Nếu hai số có cùng số chữ số thì số nhỏ hơn đứng trước.",
  y="Khóa xếp là số chữ số, hòa thì so giá trị.")

b(id="lechxep", cat="sapxep", level="tb", title="LỆCH SAU KHI XẾP", tep="LECHXEP", io="day", tra="hang",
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
        tmp = b[i]
        b[i] = b[m]
        b[m] = tmp
        i = i + 1
    out = []
    i = 0
    while i < n:
        if a[i] >= b[i]:
            out.append(a[i] - b[i])
        else:
            out.append(b[i] - a[i])
        i = i + 1
    return out
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 40},
  sub60={"nmin": 3, "nmax": 300, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [4, 1, 7, 2]}, {"n": 4, "a": [6, 1, 8, 3]}, {"n": 5, "a": [9, 2, 5, 1, 7]}],
  ra="In n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="xem mỗi số lệch bao nhiêu sau khi xếp",
  chi="Mỗi vị trí so số cũ với số đã xếp",
  rule="Xếp tăng một bản sao và lấy độ lệch từng vị trí với dãy cũ",
  vidu="dãy 4 1 7 2 lệch thành 3 1 3 5",
  muc="độ lệch từng vị trí giữa dãy cũ và dãy đã xếp tăng",
  yeu="Xếp một bản sao của dãy theo thứ tự tăng dần. Với từng vị trí, in độ lệch giữa số ban đầu và số ở cùng vị trí trên bản đã xếp.",
  y="Xếp bản sao rồi lấy trị tuyệt đối từng vị trí.")

b(id="kepxep", cat="sapxep", level="tb", title="CẶP BẰNG SAU XẾP", tep="KEPXEP", io="day", tra="so",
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
        tmp = b[i]
        b[i] = b[m]
        b[m] = tmp
        i = i + 1
    d = 0
    i = 1
    while i < n:
        if b[i] == b[i - 1]:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 12},
  sub60={"nmin": 3, "nmax": 300, "amin": 1, "amax": 30},
  mau=[{"n": 6, "a": [1, 3, 1, 3, 2, 2]}, {"n": 4, "a": [4, 4, 4, 1]}, {"n": 5, "a": [2, 2, 2, 7, 7]}],
  viec="đếm cặp bằng nhau sau khi xếp",
  chi="Chỉ đếm hai số bằng nhau vừa đứng cạnh",
  rule="Xếp tăng dần rồi đếm mỗi chỗ hai số cạnh nhau mà bằng nhau",
  vidu="dãy 1 3 1 3 2 2 có 3 cặp bằng nhau",
  muc="số cặp đứng cạnh bằng nhau sau khi xếp tăng",
  yeu="Xếp dãy tăng dần. Đếm số chỗ mà hai số đứng cạnh nhau bằng nhau.",
  y="Xếp tăng rồi đếm các chỗ kề trùng giá trị.")

b(id="botmot", cat="sapxep", level="nc", title="MỘT LƯỢT NỔI", tep="BOTMOT", io="day", tra="hang",
  nghia={"n": "số phần tử", "a": "các số trong dãy"},
  src="""
def solve(n, a):
    i = 1
    while i < n:
        if a[i] < a[i - 1]:
            tmp = a[i]
            a[i] = a[i - 1]
            a[i - 1] = tmp
        i = i + 1
    return a
""",
  sub40={"nmin": 3, "nmax": 16, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000},
  mau=[{"n": 4, "a": [4, 1, 3, 2]}, {"n": 4, "a": [5, 2, 4, 1]}, {"n": 5, "a": [3, 1, 4, 2, 6]}],
  ra="In n số trên một dòng, cách nhau bởi một dấu cách.",
  viec="đổi chỗ một lượt từ trái sang phải",
  chi="Mỗi cặp kề được so đúng một lần",
  rule="So từng cặp kề từ trái, số sau nhỏ hơn thì đổi chỗ ngay",
  vidu="dãy 4 1 3 2 sau một lượt thành 1 3 2 4",
  muc="dãy sau đúng một lượt so các cặp kề",
  yeu="Đi một lượt từ trái sang phải. Với mỗi cặp hai số đứng cạnh, nếu số bên phải nhỏ hơn số bên trái thì đổi chỗ hai số đó ngay, rồi mới xét cặp kế tiếp trên dãy vừa đổi.",
  y="Đúng một lượt đổi chỗ các cặp nghịch kề.")

b(id="demleq", cat="sapxep", level="nc", title="ĐẾM KHÔNG VƯỢT", tep="DEMLEQ", io="day2", tra="so",
  nghia={"n": "số phần tử mỗi dãy", "a": "dãy thứ nhất", "b": "dãy thứ hai"},
  src="""
def solve(n, a, b):
    s = 0
    i = 0
    while i < n:
        d = 0
        j = 0
        while j < n:
            if a[j] <= b[i]:
                d = d + 1
            j = j + 1
        s = s + d
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20, "bmin": 1, "bmax": 20},
  sub60={"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000},
  mau=[{"n": 3, "a": [1, 4, 2], "b": [3, 1, 5]}, {"n": 3, "a": [2, 2, 6], "b": [2, 7, 1]}, {"n": 4, "a": [3, 1, 4, 2], "b": [2, 5, 3, 1]}],
  viec="cộng số lần số trái không vượt phải",
  chi="Mỗi số của dãy hai so với dãy một",
  rule="Cộng lại, với mỗi số dãy hai, số phần tử dãy một không vượt nó",
  vidu="dãy 1 4 2 gặp 3 1 5 thì đếm được 6",
  muc="tổng số lần một số dãy một không lớn hơn một số dãy hai",
  yeu="Với mỗi số ở dãy thứ hai, đếm có bao nhiêu số ở dãy thứ nhất không lớn hơn nó. Cộng các kết quả đó lại.",
  y="Với mỗi phần tử dãy hai, đếm phần tử dãy một không vượt nó.")

# --- Trò chơi ---
b(id="layxen", cat="trochoi", level="de", title="LẤY MỘT RỒI HAI", tep="LAYXEN", io="mot", tra="so",
  nghia={"n": "số viên đá"},
  src="""
def solve(n):
    p = 1
    lay = 1
    while n > 0:
        if n < lay:
            return p
        n = n - lay
        if n == 0:
            return p
        if p == 1:
            p = 2
        else:
            p = 1
        if lay == 1:
            lay = 2
        else:
            lay = 1
    return p
""",
  sub40={"nmin": 3, "nmax": 1000},
  sub60={"nmin": 3, "nmax": 1000000},
  mau=[{"n": 4}, {"n": 5}, {"n": 8}],
  viec="xem ai lấy viên đá cuối cùng",
  chi="Lấy một viên rồi hai viên rồi lại một",
  rule="Bạn lấy một rồi bạn kia lấy hai, người lấy viên cuối là người thắng",
  vidu="đống 4 viên thì bạn 1 lấy viên cuối",
  muc="1 nếu bạn thứ nhất lấy viên cuối, 2 nếu bạn thứ hai lấy viên cuối",
  yeu="Hai bạn thay phiên lấy đá. Lượt đầu lấy 1 viên, lượt sau lấy 2 viên, rồi lại 1, rồi lại 2. Nếu số đá còn lại ít hơn số định lấy thì lấy hết phần còn. In 1 hoặc 2 là người lấy viên cuối cùng.",
  y="Mô phỏng lượt lấy 1 rồi 2 cho đến viên cuối.")

b(id="xenga", cat="trochoi", level="de", title="XE ĐI MẤY NƯỚC", tep="XENGA", io="bon", tra="so",
  nghia={"a": "hàng ô xuất phát", "b": "cột ô xuất phát", "c": "hàng ô đích", "d": "cột ô đích"},
  src="""
def solve(a, b, c, d):
    if a == c:
        return 1
    if b == d:
        return 1
    return 2
""",
  sub40={"amin": 1, "amax": 20, "bmin": 1, "bmax": 20, "cmin": 1, "cmax": 20, "dmin": 1, "dmax": 20},
  sub60={"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000, "cmin": 1, "cmax": 1000000, "dmin": 1, "dmax": 1000000},
  mau=[{"a": 2, "b": 3, "c": 6, "d": 8}, {"a": 3, "b": 4, "c": 3, "d": 9}, {"a": 5, "b": 2, "c": 8, "d": 2}],
  viec="tính số nước xe đi giữa hai ô",
  chi="Xe đi ngang hoặc dọc bất kỳ bao nhiêu ô",
  rule="In 1 khi cùng hàng hoặc cùng cột, in 2 khi khác cả hai",
  vidu="từ ô 2 3 tới ô 6 8 phải đi hai nước",
  muc="số nước ít nhất để xe đi từ ô này tới ô kia",
  yeu="Quân xe đi ngang hoặc dọc bất kỳ số ô nào trong một nước, và không bị cản. In 1 nếu ô đích cùng hàng hoặc cùng cột với ô xuất phát. In 2 nếu khác hàng và khác cột.",
  y="Cùng hàng hoặc cùng cột thì một nước, khác thì hai.")

b(id="tongxuc", cat="trochoi", level="de", title="TỔNG VÀ MẶT LỚN", tep="TONGXUC", io="day", tra="nhieu",
  nghia={"n": "số lần tung", "a": "mặt xúc xắc từng lần"},
  src="""
def solve(n, a):
    s = 0
    m = a[0]
    i = 0
    while i < n:
        s = s + a[i]
        if a[i] > m:
            m = a[i]
        i = i + 1
    return s, m
""",
  sub40={"nmin": 3, "nmax": 12, "amin": 1, "amax": 6},
  sub60={"nmin": 3, "nmax": 100000, "amin": 1, "amax": 6},
  mau=[{"n": 4, "a": [2, 5, 3, 5]}, {"n": 4, "a": [1, 4, 4, 2]}, {"n": 5, "a": [6, 1, 2, 3, 2]}],
  ra="In hai số trên một dòng: tổng các mặt rồi đến mặt lớn nhất.",
  viec="cộng điểm xúc xắc và tìm mặt lớn",
  chi="Mỗi mặt là một số từ 1 đến 6",
  rule="Cộng mọi mặt đã tung và tìm mặt lớn nhất rồi in cả hai số",
  vidu="mặt 2 5 3 5 cho tổng 15 và lớn nhất 5",
  muc="tổng các mặt và mặt lớn nhất",
  yeu="Cộng mọi mặt xúc xắc đã tung và tìm mặt lớn nhất. In tổng trước, mặt lớn nhất sau.",
  y="Một lượt cộng tổng và giữ mặt lớn nhất.")

b(id="nuocma", cat="trochoi", level="tb", title="MỘT NƯỚC MÃ", tep="NUOCMA", io="bon", tra="yn",
  nghia={"a": "hàng ô xuất phát", "b": "cột ô xuất phát", "c": "hàng ô đích", "d": "cột ô đích"},
  src="""
def solve(a, b, c, d):
    dr = a - c
    if dr < 0:
        dr = 0 - dr
    dc = b - d
    if dc < 0:
        dc = 0 - dc
    if dr == 0:
        return False
    if dc == 0:
        return False
    if dr + dc != 3:
        return False
    if dr == dc:
        return False
    return True
""",
  sub40={"amin": 1, "amax": 12, "bmin": 1, "bmax": 12, "cmin": 1, "cmax": 12, "dmin": 1, "dmax": 12},
  sub60={"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000, "cmin": 1, "cmax": 1000000, "dmin": 1, "dmax": 1000000},
  mau=[{"a": 4, "b": 4, "c": 6, "d": 5}, {"a": 4, "b": 4, "c": 6, "d": 6}, {"a": 2, "b": 3, "c": 3, "d": 5}],
  viec="xem quân mã có đi được một nước",
  chi="Một nước mã là bước lệch 2 và 1",
  rule="In YES khi một chiều lệch 2 ô và chiều kia lệch đúng 1 ô",
  vidu="từ ô 4 4 tới ô 6 5 là một nước mã",
  muc="YES nếu đích cách xuất phát đúng một nước mã, NO nếu không",
  yeu="Quân mã nhảy hình chữ L: một chiều lệch 2 ô và chiều kia lệch 1 ô. In YES nếu ô đích đúng là một nước như vậy kể từ ô xuất phát. Ngược lại in NO.",
  y="Độ lệch hai chiều là 2 và 1, không tính thứ tự.")

b(id="rutduong", cat="trochoi", level="tb", title="RÚT BƯỚC NGƯỢC", tep="RUTDUONG", io="xau", tra="xau", alpha="udlr",
  nghia={"s": "xâu bước đi, u lên, d xuống, l trái, r phải"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        c = s[i]
        huy = 0
        if len(t) > 0:
            z = t[len(t) - 1]
            if z == "u":
                if c == "d":
                    huy = 1
            if z == "d":
                if c == "u":
                    huy = 1
            if z == "l":
                if c == "r":
                    huy = 1
            if z == "r":
                if c == "l":
                    huy = 1
        if huy == 1:
            t = t[0:len(t) - 1]
        else:
            t = t + c
        i = i + 1
    return t
""",
  sub40={"lmin": 2, "lmax": 12},
  sub60={"lmin": 2, "lmax": 400},
  mau=[{"s": "uurl"}, {"s": "lrrd"}, {"s": "rrul"}],
  ra="In xâu các bước còn lại. Nếu không còn bước nào thì in một dòng trống.",
  viec="rút bớt các bước đi ngược nhau",
  chi="Bước ngược hướng vừa đi thì được xóa đi",
  rule="Bước mới ngược bước cuối thì xóa bước cuối, khác thì viết thêm bước",
  vidu="đường uurl còn lại hai bước uu",
  muc="xâu bước còn lại sau khi rút các cặp ngược nhau",
  yeu="Đọc các bước từ trái sang phải. u ngược d, d ngược u, l ngược r và r ngược l. Bước mới ngược đúng bước cuối của phần đang giữ thì xóa bước cuối đó. Không ngược thì viết thêm. In phần còn lại.",
  y="Ngăn xếp bước, ngược đỉnh thì bỏ đỉnh.")

b(id="emrot", cat="trochoi", level="tb", title="BẠN BỊ LOẠI TRƯỚC", tep="EMROT", io="dayk", tra="so",
  nghia={"n": "số bạn", "k": "nhịp đếm", "a": "số của từng bạn theo vòng"},
  src="""
def solve(n, k, a):
    i = 0
    dem = 0
    while dem < k:
        dem = dem + 1
        if dem == k:
            return a[i]
        i = i + 1
        if i == n:
            i = 0
    return a[0]
""",
  sub40={"nmin": 3, "nmax": 12, "kmin": 2, "kmax": 20, "amin": 1, "amax": 30},
  sub60={"nmin": 3, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000},
  mau=[{"n": 5, "k": 3, "a": [4, 8, 6, 2, 9]}, {"n": 4, "k": 6, "a": [7, 2, 9, 5]}, {"n": 6, "k": 8, "a": [3, 5, 1, 8, 2, 4]}],
  viec="tìm bạn bị loại ở lượt đếm đầu",
  chi="Đếm vòng quanh hàng bạn theo đúng k nhịp",
  rule="Từ bạn đầu, đếm vòng đủ k người thì người đó bị loại trước",
  vidu="hàng 4 8 6 2 9 đếm 3 loại số 6",
  muc="số của bạn bị loại ở lượt đếm đầu tiên",
  yeu="Các bạn đứng thành vòng, người đầu dãy được đếm trước. Đếm đủ k người theo vòng, người trúng đúng nhịp thứ k bị loại ngay ở lượt đầu. In số của bạn đó.",
  y="Đếm vòng k bước từ đầu dãy và lấy số của bạn trúng.")

b(id="cachbon", cat="trochoi", level="nc", title="BƯỚC MỘT HAI BỐN", tep="CACHBON", io="mot", tra="so",
  nghia={"n": "số bậc thang"},
  src="""
def solve(n):
    f = []
    f.append(1)
    i = 1
    while i <= n:
        s = 0
        buoc = 1
        while buoc <= 4:
            if buoc != 3:
                if i >= buoc:
                    s = s + f[i - buoc]
            buoc = buoc + 1
        f.append(s)
        i = i + 1
    return f[n]
""",
  sub40={"nmin": 4, "nmax": 16},
  sub60={"nmin": 4, "nmax": 30},
  mau=[{"n": 5}, {"n": 6}, {"n": 7}],
  viec="đếm số cách bước lên hết bậc",
  chi="Mỗi lần được bước một, hai hoặc bốn bậc",
  rule="Bước 1, bước 2 hoặc bước 4, đếm mọi cách để lên đúng n bậc",
  vidu="năm bậc có 10 cách, sáu bậc có 18 cách",
  muc="số cách lên đúng n bậc",
  yeu="Mỗi bước được leo 1 bậc, 2 bậc hoặc 4 bậc, không được leo 3 bậc. Đếm số cách leo đúng n bậc. Hai cách khác nhau về thứ tự các bước được tính là khác nhau.",
  y="Đếm cách tổng bước 1, 2 hoặc 4 bằng n.")

b(id="xephau", cat="trochoi", level="nc", title="HẬU TẤN CÔNG", tep="XEPHAU", io="ba", tra="so",
  nghia={"n": "số hàng và cũng là số cột của bàn", "u": "hàng quân hậu đang đứng", "v": "cột quân hậu đang đứng"},
  src="""
def solve(n, u, v):
    d = 0
    i = 1
    while i <= n:
        j = 1
        while j <= n:
            cung = 0
            if i == u:
                if j == v:
                    cung = 1
            if cung == 0:
                if i == u:
                    d = d + 1
                else:
                    if j == v:
                        d = d + 1
                    else:
                        dr = i - u
                        if dr < 0:
                            dr = 0 - dr
                        dc = j - v
                        if dc < 0:
                            dc = 0 - dc
                        if dr == dc:
                            d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 8, "nmax": 16, "umin": 2, "umax": 6, "vmin": 2, "vmax": 6},
  sub60={"nmin": 8, "nmax": 80, "umin": 2, "umax": 7, "vmin": 2, "vmax": 7},
  mau=[{"n": 9, "u": 3, "v": 3}, {"n": 10, "u": 4, "v": 5}, {"n": 12, "u": 5, "v": 4}],
  viec="đếm số ô quân hậu tấn công được",
  chi="Hậu đi ngang, dọc và chéo trên bàn trống",
  rule="Không tính ô hậu đứng, đếm ô cùng hàng cột hoặc cùng một đường chéo",
  vidu="bàn 9 ô, hậu ở 3 3 tấn công 28 ô",
  muc="số ô hậu tấn công được, không tính ô hậu đang đứng",
  yeu="Bàn cờ có n hàng và n cột, các ô đánh số từ 1. Quân hậu đứng ở hàng u cột v trên bàn trống. Hậu tấn công mọi ô cùng hàng, cùng cột hoặc cùng đường chéo, trừ ô nó đang đứng. Đếm số ô đó.",
  y="Đếm ô cùng hàng, cùng cột hoặc cùng chéo, trừ ô của hậu.")
