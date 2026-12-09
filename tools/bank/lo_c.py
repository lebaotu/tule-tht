"""Tham lam, lưới, sắp xếp, trò chơi — mỗi bài một thuật toán."""

def S(text):
    lines = text.strip("\n").split("\n")
    pad = min(len(x) - len(x.lstrip(" ")) for x in lines if x.strip())
    return "\n".join(x[pad:] if x.strip() else "" for x in lines) + "\n"

BAI = []

def b(**kw):
    kw["src"] = S(kw["src"])
    BAI.append(kw)

# --- Tham lam ---
b(id="tienle", cat="thamlam", level="de", title="TIỀN LẺ", tep="TIENLE", io="mot", tra="so",
  nghia={"n": "số tiền cần trả, tính bằng nghìn đồng"},
  src="""
def solve(n):
    d = 0
    d = d + n // 10
    n = n % 10
    d = d + n // 5
    n = n % 5
    d = d + n
    return d
""",
  sub40={"nmin": 1, "nmax": 200},
  sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 27}, {"n": 16}],
  viec="trả tiền lẻ bằng ít tờ nhất",
  chi="Quầy chỉ có tờ 10, tờ 5 và tờ 1",
  quy="Ưu tiên lấy càng nhiều tờ 10 càng tốt, phần còn lại ưu tiên tờ 5, cuối cùng mới lấy tờ 1, rồi cộng số tờ đã lấy. Ví dụ 23 nghìn thì lấy 2 tờ 10 và 3 tờ 1, hết 5 tờ.",
  muc="số tờ tiền ít nhất",
  yeu="Tính số tờ ít nhất để trả đúng n nghìn bằng các tờ 10, 5 và 1.",
  buoc="Trả {n} nghìn thì dùng {out} tờ",
  y="Lấy tờ lớn trước.")

b(id="muare", cat="thamlam", level="de", title="MUA RẺ", tep="MUARE", io="dayk", tra="so",
  nghia={"n": "số món", "k": "số tiền đang có", "a": "giá từng món"},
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
        a[i], a[m] = a[m], a[i]
        i = i + 1
    d = 0
    i = 0
    while i < n:
        if a[i] <= k:
            k = k - a[i]
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 20, "kmin": 1, "kmax": 200, "amin": 1, "amax": 50},
  sub60={"nmin": 1, "nmax": 300, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  vd=[{"n": 4, "k": 10, "a": [5, 1, 3, 8]}, {"n": 3, "k": 6, "a": [4, 4, 2]}],
  viec="mua được nhiều món nhất với số tiền đang có",
  chi="Mỗi món có một giá nguyên và chỉ mua cả món",
  quy="Muốn mua được nhiều món nhất thì chọn những món rẻ trước, mua cho đến khi không đủ tiền món kế tiếp. Ví dụ có 10 đồng và giá 5 1 8 thì mua được món 1 và món 5, hết 2 món.",
  muc="số món mua được nhiều nhất",
  yeu="Tính số món nhiều nhất mua được khi luôn chọn món rẻ hơn trước.",
  buoc="Với {k} đồng và giá {a}, mua được {out} món",
  y="Xếp giá tăng dần rồi mua từ rẻ.")

b(id="ngaydoc", cat="thamlam", level="de", title="NGÀY ĐỌC", tep="NGAYDOC", io="dayk", tra="so",
  nghia={"n": "số chương", "k": "số trang đọc được mỗi ngày", "a": "số trang của từng chương"},
  src="""
def solve(n, k, a):
    d = 0
    i = 0
    while i < n:
        d = d + (a[i] + k - 1) // k
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 20, "kmin": 1, "kmax": 20, "amin": 1, "amax": 40},
  sub60={"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  vd=[{"n": 3, "k": 4, "a": [5, 4, 7]}, {"n": 2, "k": 3, "a": [3, 5]}],
  viec="tính số ngày để đọc hết các chương",
  chi="Mỗi ngày chỉ đọc một chương và đọc đúng k trang",
  quy="Một chương phải đọc xong mới sang chương khác, nên số ngày của một chương là số lần k trang phủ hết số trang chương đó, cộng số ngày của mọi chương. Ví dụ mỗi ngày 4 trang, chương 5 trang mất 2 ngày.",
  muc="tổng số ngày cần đọc",
  yeu="Tính tổng số ngày để đọc hết n chương, mỗi ngày k trang trong một chương.",
  buoc="Với k = {k} và số trang {a}, cần {out} ngày",
  y="Mỗi chương lấy số ngày riêng rồi cộng.")

b(id="tralai", cat="thamlam", level="tb", title="TRẢ TỜ", tep="TRALAI", io="mot", tra="nhieu",
  nghia={"n": "số tiền cần trả, tính bằng nghìn đồng"},
  src="""
def solve(n):
    x = n // 10
    n = n % 10
    y = n // 5
    z = n % 5
    return x, y, z
""",
  sub40={"nmin": 1, "nmax": 200},
  sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 27}, {"n": 16}],
  viec="liệt kê số tờ 10, tờ 5 và tờ 1",
  chi="Thủ quỹ muốn ghi rõ từng loại tờ, không chỉ tổng số tờ",
  quy="Lấy nhiều tờ 10 nhất có thể, rồi nhiều tờ 5 nhất với phần còn lại, phần cuối là tờ 1, in ba số theo thứ tự tờ 10, tờ 5, tờ 1. Ví dụ 23 thì in 2 0 3.",
  muc="số tờ 10, số tờ 5 và số tờ 1",
  yeu="In ba số trên một dòng: số tờ 10, số tờ 5 và số tờ 1.",
  buoc="Trả {n} nghìn thì các loại tờ là {out}",
  y="Chia lần lượt cho 10 rồi cho 5.")

b(id="catday", cat="thamlam", level="tb", title="CẮT DÂY", tep="CATDAY", io="dayk", tra="so",
  nghia={"n": "số đoạn dây", "k": "độ dài mỗi khúc cần cắt", "a": "độ dài từng đoạn dây"},
  src="""
def solve(n, k, a):
    s = 0
    i = 0
    while i < n:
        s = s + a[i] // k
        i = i + 1
    return s
""",
  sub40={"nmin": 1, "nmax": 20, "kmin": 1, "kmax": 20, "amin": 1, "amax": 50},
  sub60={"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  vd=[{"n": 3, "k": 3, "a": [7, 2, 5]}, {"n": 2, "k": 3, "a": [4, 4]}],
  viec="cắt các đoạn dây thành những khúc dài bằng nhau",
  chi="Mỗi đoạn dây cắt riêng, không nối đoạn này với đoạn khác",
  quy="Từ một đoạn dài a chỉ cắt được một số khúc đúng bằng k, phần dư bỏ đi, cộng số khúc cắt được từ mọi đoạn. Ví dụ k bằng 3 và đoạn dài 7 thì cắt được 2 khúc.",
  muc="tổng số khúc cắt được",
  yeu="Tính tổng số khúc dài k cắt được từ n đoạn dây.",
  buoc="Với khúc dài {k} và các đoạn {a}, cắt được {out} khúc",
  y="Mỗi đoạn lấy phần nguyên khi chia cho k.")

b(id="xepviec", cat="thamlam", level="tb", title="XẾP VIỆC", tep="XEPVIEC", io="day2", tra="so",
  nghia={"n": "số việc", "a": "giờ bắt đầu", "b": "giờ kết thúc"},
  src="""
def solve(n, a, b):
    i = 0
    while i < n:
        m = i
        j = i + 1
        while j < n:
            if b[j] < b[m] or (b[j] == b[m] and a[j] < a[m]):
                m = j
            j = j + 1
        a[i], a[m] = a[m], a[i]
        b[i], b[m] = b[m], b[i]
        i = i + 1
    d = 0
    cuoi = 0
    i = 0
    while i < n:
        if a[i] >= cuoi:
            d = d + 1
            cuoi = b[i]
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 12, "amin": 1, "amax": 20, "bmin": 1, "bmax": 30},
  sub60={"nmin": 1, "nmax": 300, "amin": 1, "amax": 1000, "bmin": 1, "bmax": 100000},
  vd=[{"n": 4, "a": [1, 2, 3, 5], "b": [3, 4, 5, 7]}, {"n": 3, "a": [1, 2, 4], "b": [10, 3, 5]}],
  viec="chọn nhiều việc nhất mà một bạn làm kịp",
  chi="Mỗi việc có giờ bắt đầu và giờ kết thúc, một bạn chỉ làm một việc tại một thời điểm",
  quy="Việc kết thúc sớm được xét trước, một việc nhận được khi giờ bắt đầu không nhỏ hơn giờ kết thúc của việc vừa nhận. Ví dụ việc 1 đến 3 và việc 3 đến 5 làm nối được vì bắt đầu đúng lúc việc trước xong.",
  muc="số việc nhiều nhất làm được",
  yeu="Tìm số việc nhiều nhất một bạn làm được nếu không có hai việc chồng giờ.",
  buoc="Với giờ bắt đầu {a} và giờ kết thúc {b}, chọn được {out} việc",
  y="Xếp theo giờ kết thúc rồi nhận việc không chồng.",
  gen_js="""function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [], b = [];
  for (var i = 0; i < n; i++) {
    var s = rng.int(limit.amin, limit.amax);
    var e = rng.int(s, limit.bmax);
    a.push(s);
    b.push(e);
  }
  return { n: n, a: a, b: b };
}""",
  check_js="""function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!obj.a || !obj.b || obj.a.length !== obj.n || obj.b.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) {
    if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
    if (!SoanDe.soNguyen(obj.b[i], limit.bmin, limit.bmax)) return false;
    if (obj.b[i] < obj.a[i]) return false;
  }
  return true;
}""")

b(id="noiday", cat="thamlam", level="nc", title="NỐI DÂY", tep="NOIDAY", io="day", tra="so",
  nghia={"n": "số đoạn dây", "a": "độ dài từng đoạn"},
  src="""
def solve(n, a):
    b = []
    i = 0
    while i < n:
        b.append(a[i])
        i = i + 1
    con = n
    cost = 0
    while con > 1:
        p1 = -1
        p2 = -1
        i = 0
        while i < n:
            if b[i] < 1000000000:
                if p1 < 0 or b[i] < b[p1]:
                    p2 = p1
                    p1 = i
                else:
                    if p2 < 0 or b[i] < b[p2]:
                        p2 = i
            i = i + 1
        cost = cost + b[p1] + b[p2]
        b[p1] = b[p1] + b[p2]
        b[p2] = 1000000000
        con = con - 1
    return cost
""",
  sub40={"nmin": 2, "nmax": 12, "amin": 1, "amax": 20},
  sub60={"nmin": 2, "nmax": 200, "amin": 1, "amax": 1000},
  vd=[{"n": 3, "a": [2, 3, 4]}, {"n": 4, "a": [1, 2, 3, 4]}],
  viec="nối các đoạn dây thành một đoạn với chi phí nhỏ",
  chi="Mỗi lần chỉ nối đúng hai đoạn, chi phí bằng tổng độ dài hai đoạn đó",
  quy="Đoạn vừa nối được dùng cho những lần sau, muốn tổng chi phí nhỏ thì mỗi lần nối hai đoạn ngắn nhất còn lại. Ví dụ ba đoạn 2, 3 và 6 thì nối 2 với 3 trước, chi phí lần đó là 5.",
  muc="tổng chi phí nối hết các đoạn",
  yeu="Tính tổng chi phí nhỏ nhất để nối n đoạn dây thành một đoạn.",
  buoc="Nối các đoạn {a} tốn tất cả {out}",
  y="Mỗi lượt nối hai đoạn ngắn nhất.")

b(id="nhaymin", cat="thamlam", level="nc", title="NHẢY ÍT", tep="NHAYIT", io="day", tra="so",
  nghia={"n": "số ô", "a": "số ô xa nhất nhảy được khi đang đứng ở ô đó"},
  src="""
def solve(n, a):
    if n == 1:
        return 0
    buoc = 0
    hien = 0
    xa = 0
    i = 0
    while i < n - 1:
        neu = i + a[i]
        if neu > xa:
            xa = neu
        if i == hien:
            buoc = buoc + 1
            hien = xa
        i = i + 1
    return buoc
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 10},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  vd=[{"n": 5, "a": [2, 3, 1, 1, 4]}, {"n": 4, "a": [1, 1, 1, 1]}],
  viec="nhảy qua các ô để tới ô cuối với ít lần nhảy",
  chi="Ô được đánh số từ trái sang, xuất phát ở ô đầu tiên",
  quy="Khi đứng ở một ô, được nhảy tới bất kỳ ô nào phía trước trong tầm ghi trên ô đó, không nhảy lùi, hãy tìm số lần nhảy ít nhất để tới ô cuối. Ví dụ tầm 2 3 1 1 4 thì hai lần nhảy là đủ.",
  muc="số lần nhảy ít nhất",
  yeu="Tìm số lần nhảy ít nhất từ ô đầu đến ô cuối.",
  buoc="Với tầm nhảy {a}, cần ít nhất {out} lần",
  y="Trong mỗi lượt, nhớ ô xa nhất với tới được.")

# --- Lưới ---
b(id="tongluoi", cat="luoi", level="de", title="TỔNG Ô", tep="TONGLUOI", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "số ghi trong từng ô"},
  src="""
def solve(r, c, g):
    s = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            s = s + g[i][j]
            j = j + 1
        i = i + 1
    return s
""",
  sub40={"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 20},
  sub60={"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000},
  vd=[{"r": 2, "c": 2, "g": [[1, 2], [3, 4]]}, {"r": 2, "c": 3, "g": [[5, 1, 1], [1, 1, 2]]}],
  viec="cộng điểm mọi ô trên bảng",
  chi="Bảng được kẻ thành các hàng và các cột",
  quy="Cộng hết số trong mọi ô, đi hết hàng này đến hàng khác, không bỏ một ô nào và không cộng một ô hai lần. Ví dụ bảng hai ô 2 và 5 thì tổng là 7.",
  muc="tổng mọi ô",
  yeu="Tính tổng tất cả các số trên bảng.",
  buoc="Cộng các ô {g} được {out}",
  y="Cộng từng ô.")

b(id="omax", cat="luoi", level="de", title="Ô LỚN NHẤT", tep="OLON", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "số trong từng ô"},
  src="""
def solve(r, c, g):
    m = g[0][0]
    i = 0
    while i < r:
        j = 0
        while j < c:
            if g[i][j] > m:
                m = g[i][j]
            j = j + 1
        i = i + 1
    return m
""",
  sub40={"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 0, "amax": 50},
  sub60={"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 0, "amax": 1000000},
  vd=[{"r": 2, "c": 2, "g": [[1, 7], [3, 4]]}, {"r": 2, "c": 2, "g": [[2, 2], [9, 1]]}],
  viec="tìm ô điểm cao nhất trên bảng",
  chi="Mỗi ô đã được ghi một số không âm",
  quy="Xem lần lượt mọi ô trên bảng và chỉ giữ lại số nào lớn hơn số đang nhớ ở thời điểm đó. Ví dụ các ô 1, 7 và 3 thì số giữ lại là 7.",
  muc="số lớn nhất trên bảng",
  yeu="Tìm số lớn nhất ghi trên bảng.",
  buoc="Trong các ô {g}, số lớn nhất là {out}",
  y="Duyệt mọi ô, giữ max.")

b(id="chanluoi", cat="luoi", level="de", title="Ô CHẴN", tep="OCHAN", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "số trong từng ô"},
  src="""
def solve(r, c, g):
    d = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            if g[i][j] % 2 == 0:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 30},
  sub60={"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000},
  vd=[{"r": 2, "c": 3, "g": [[1, 2, 3], [4, 5, 6]]}, {"r": 2, "c": 2, "g": [[1, 1], [2, 2]]}],
  viec="đếm những ô mang số chẵn",
  chi="Bảng điểm của tổ trực được kẻ ô vuông",
  quy="Đi qua mọi ô của bảng và đếm những ô có số chia hết cho 2, còn ô lẻ thì bỏ qua. Ví dụ ba ô 2, 5 và 8 thì đếm được hai ô chẵn.",
  muc="số ô chẵn",
  yeu="Đếm có bao nhiêu ô ghi số chẵn.",
  buoc="Trong các ô {g} có {out} ô chẵn",
  y="Đếm ô chia hết cho 2.")

b(id="tongcheo", cat="luoi", level="tb", title="ĐƯỜNG CHÉO", tep="TONGCHEO", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "số trong từng ô"},
  src="""
def solve(r, c, g):
    s = 0
    i = 0
    m = r
    if c < m:
        m = c
    while i < m:
        s = s + g[i][i]
        i = i + 1
    return s
""",
  sub40={"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 30},
  sub60={"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000},
  vd=[{"r": 2, "c": 3, "g": [[1, 2, 3], [4, 5, 6]]}, {"r": 3, "c": 3, "g": [[2, 1, 1], [1, 3, 1], [1, 1, 4]]}],
  viec="cộng các ô trên đường chéo chính",
  chi="Đường chéo chính gồm những ô có hàng và cột cùng số thứ tự",
  quy="Lấy ô hàng 1 cột 1, rồi hàng 2 cột 2, cứ thế cho đến khi hết hàng hoặc hết cột, cộng các ô đó. Ví dụ bảng có 4 ở góc trên trái và 6 ngay dưới bên phải của nó thì cộng 4 với 6.",
  muc="tổng đường chéo chính",
  yeu="Tính tổng các ô trên đường chéo chính của bảng.",
  buoc="Các ô {g} có tổng đường chéo là {out}",
  y="Cộng g[i][i] đến hết cạnh ngắn.")

b(id="hangmax", cat="luoi", level="tb", title="HÀNG ĐẬM", tep="HANGDAM", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "số trong từng ô"},
  src="""
def solve(r, c, g):
    vi = 0
    best = 0
    i = 0
    while i < r:
        s = 0
        j = 0
        while j < c:
            s = s + g[i][j]
            j = j + 1
        if i == 0 or s > best:
            best = s
            vi = i
        i = i + 1
    return vi + 1
""",
  sub40={"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 20},
  sub60={"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000},
  vd=[{"r": 3, "c": 2, "g": [[1, 2], [9, 1], [3, 3]]}, {"r": 3, "c": 2, "g": [[5, 1], [2, 2], [4, 4]]}],
  viec="tìm hàng có tổng điểm cao nhất",
  chi="Các hàng được đánh số từ 1 từ trên xuống",
  quy="Cộng các ô trong từng hàng, hàng nào có tổng lớn hơn thì được chọn, nếu hai hàng cùng tổng thì lấy hàng nằm trên. Ví dụ hàng tổng 3 và hàng tổng 10 thì chọn hàng của tổng 10.",
  muc="số thứ tự của hàng có tổng lớn nhất",
  yeu="Tìm số thứ tự hàng có tổng lớn nhất. Nếu hòa, lấy hàng phía trên.",
  buoc="Bảng {g} có hàng đậm nhất là hàng {out}",
  y="Tính tổng từng hàng, nhớ hàng lớn nhất.")

b(id="doixungluoi", cat="luoi", level="tb", title="BẢNG ĐỐI XỨNG", tep="BANGDX", io="luoi", tra="yn",
  nghia={"r": "số hàng", "c": "số cột", "g": "số trong từng ô"},
  src="""
def solve(r, c, g):
    i = 0
    while i < r:
        j = 0
        while j < c:
            if g[i][j] != g[i][c - 1 - j]:
                return False
            j = j + 1
        i = i + 1
    return True
""",
  sub40={"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 20},
  sub60={"rmin": 1, "rmax": 100, "cmin": 1, "cmax": 100, "amin": 1, "amax": 1000000},
  vd=[{"r": 2, "c": 3, "g": [[1, 2, 1], [3, 4, 3]]}, {"r": 2, "c": 3, "g": [[1, 2, 3], [4, 5, 6]]}],
  viec="xem bảng có đối xứng qua cột giữa hay không",
  chi="Cô gấp tờ giấy theo chiều dọc và muốn hai nửa trùng nhau",
  quy="Trong mỗi hàng, ô thứ nhất phải bằng ô cuối, ô thứ hai phải bằng ô áp cuối, và cứ thế, mọi hàng đều phải vậy thì mới in YES. Ví dụ hàng 1 2 1 là khớp, hàng 1 2 3 thì không.",
  muc="YES nếu bảng đối xứng trái phải, NO nếu không",
  yeu="Cho biết mỗi hàng của bảng có đối xứng trái phải hay không.",
  buoc="Xét bảng {g} thì kết luận là {out}",
  y="So ô với ô đối diện cùng hàng.")

b(id="dinhluoi", cat="luoi", level="nc", title="ĐỈNH BẢNG", tep="DINHLUOI", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "độ cao từng ô"},
  src="""
def solve(r, c, g):
    d = 0
    i = 1
    while i + 1 < r:
        j = 1
        while j + 1 < c:
            x = g[i][j]
            if x > g[i - 1][j] and x > g[i + 1][j] and x > g[i][j - 1] and x > g[i][j + 1]:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 30},
  sub60={"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000},
  vd=[{"r": 3, "c": 3, "g": [[1, 1, 1], [1, 5, 1], [1, 1, 1]]}, {"r": 3, "c": 5, "g": [[1, 1, 1, 1, 1], [1, 8, 1, 9, 1], [1, 1, 1, 1, 1]]}],
  viec="đếm các ô cao hơn cả bốn ô kề cạnh",
  chi="Ô ở mép bảng không được tính là đỉnh",
  quy="Một đỉnh là ô không nằm trên mép và cao hơn ô ngay trên, ô ngay dưới, ô bên trái và ô bên phải, hãy đếm số đỉnh. Ví dụ ô 5 đứng giữa bốn ô thấp hơn thì là một đỉnh.",
  muc="số đỉnh trong bảng",
  yeu="Đếm số ô cao hơn cả bốn ô kề theo cạnh.",
  buoc="Bảng {g} có {out} đỉnh",
  y="Xét ô trong lòng bảng với bốn hướng.")

b(id="tongvien", cat="luoi", level="nc", title="VIỀN BẢNG", tep="TONGVIEN", io="luoi", tra="so",
  nghia={"r": "số hàng", "c": "số cột", "g": "số trong từng ô"},
  src="""
def solve(r, c, g):
    s = 0
    i = 0
    while i < r:
        j = 0
        while j < c:
            if i == 0 or i == r - 1 or j == 0 or j == c - 1:
                s = s + g[i][j]
            j = j + 1
        i = i + 1
    return s
""",
  sub40={"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 20},
  sub60={"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000},
  vd=[{"r": 2, "c": 3, "g": [[1, 2, 3], [4, 5, 6]]}, {"r": 3, "c": 3, "g": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}],
  viec="cộng các ô nằm trên viền bảng",
  chi="Viền gồm hàng đầu, hàng cuối và hai cột hai bên",
  quy="Cộng mọi ô thuộc hàng trên cùng, hàng dưới cùng hoặc cột trái hay cột phải, ô góc chỉ được cộng một lần. Ví dụ bảng chỉ có một hàng thì cả hàng đó là viền.",
  muc="tổng các ô trên viền",
  yeu="Tính tổng các ô nằm trên viền của bảng.",
  buoc="Viền của bảng {g} cộng lại là {out}",
  y="Cộng ô hàng đầu, hàng cuối hoặc hai cột biên.")

# --- Sắp xếp ---
b(id="sxtang", cat="sapxep", level="de", title="XẾP TĂNG", tep="XEPTANG", io="day", tra="hang",
  nghia={"n": "số thẻ", "a": "số trên từng thẻ"},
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
    return b
""",
  sub40={"nmin": 1, "nmax": 20, "amin": 1, "amax": 50},
  sub60={"nmin": 1, "nmax": 500, "amin": 1, "amax": 1000000},
  vd=[{"n": 3, "a": [3, 1, 2]}, {"n": 3, "a": [4, 1, 4]}],
  viec="xếp lại các thẻ theo số từ nhỏ đến lớn",
  chi="Thẻ đang nằm lộn xộn trên bàn",
  quy="Đổi chỗ các thẻ sao cho mỗi số đứng sau không nhỏ hơn số đứng ngay trước, rồi in cả dãy trên một dòng. Ví dụ 3 1 2 được xếp thành 1 2 3.",
  muc="dãy đã xếp tăng dần",
  yeu="Xếp các số tăng dần và in cả dãy trên một dòng.",
  buoc="Xếp dãy {a} tăng dần được {out}",
  y="Mỗi lượt chọn số nhỏ nhất còn lại.")

b(id="demdoi", cat="sapxep", level="de", title="ĐẾM ĐỔI CHỖ", tep="DEMDOI", io="day", tra="so",
  nghia={"n": "số bạn", "a": "chiều cao đang đứng"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        j = 0
        while j + 1 < n - i:
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 20, "amin": 1, "amax": 50},
  sub60={"nmin": 2, "nmax": 500, "amin": 1, "amax": 1000000},
  vd=[{"n": 3, "a": [3, 1, 2]}, {"n": 4, "a": [4, 3, 2, 1]}],
  viec="đếm số lần hai bạn đứng cạnh đổi chỗ",
  chi="Chỉ hai bạn đứng sát nhau mới được đổi chỗ trong một lượt",
  quy="Lặp lại việc đi từ trái sang phải, hễ hai người cạnh nhau mà người trái cao hơn người phải thì đổi chỗ và đếm một lần, làm đến khi hàng tăng dần. Ví dụ hàng 2 1 chỉ cần đổi một lần.",
  muc="số lần đổi chỗ của các cặp đứng cạnh",
  yeu="Đếm số lần đổi hai phần tử đứng cạnh để dãy trở thành tăng dần.",
  buoc="Đổi chỗ dãy {a} thì mất {out} lần",
  y="Nổi bọt các cặp nghịch cạnh nhau.")

b(id="thuhai", cat="sapxep", level="de", title="NHỎ THỨ HAI", tep="THUHAI", io="day", tra="so",
  nghia={"n": "số quả", "a": "khối lượng từng quả"},
  src="""
def solve(n, a):
    nho = a[0]
    hai = a[1]
    if hai < nho:
        nho, hai = hai, nho
    i = 2
    while i < n:
        if a[i] < nho:
            hai = nho
            nho = a[i]
        else:
            if a[i] < hai:
                hai = a[i]
        i = i + 1
    return hai
""",
  sub40={"nmin": 2, "nmax": 30, "amin": 1, "amax": 50},
  sub60={"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000},
  vd=[{"n": 4, "a": [4, 1, 3, 1]}, {"n": 4, "a": [5, 2, 8, 6]}],
  viec="tìm khối lượng đứng thứ hai từ nhỏ lên",
  chi="Khi xếp từ nhẹ đến nặng, tính cả những quả bằng nhau",
  quy="Xếp các số tăng dần rồi lấy số đứng ở vị trí thứ hai, hai số bằng nhau vẫn chiếm hai vị trí. Ví dụ 4 1 1 xếp thành 1 1 4 nên số thứ hai là 1.",
  muc="số đứng thứ hai sau khi xếp tăng",
  yeu="Tìm số ở vị trí thứ hai khi xếp dãy tăng dần, kể cả số trùng.",
  buoc="Dãy {a} có số nhỏ thứ hai là {out}",
  y="Nhớ số nhỏ nhất và số kế nó.")

b(id="sxduoi", cat="sapxep", level="tb", title="XẾP THEO HÀNG ĐƠN VỊ", tep="XEDUOI", io="day", tra="hang",
  nghia={"n": "số thẻ", "a": "số trên thẻ"},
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
            if b[j] % 10 < b[m] % 10 or (b[j] % 10 == b[m] % 10 and b[j] < b[m]):
                m = j
            j = j + 1
        b[i], b[m] = b[m], b[i]
        i = i + 1
    return b
""",
  sub40={"nmin": 1, "nmax": 20, "amin": 0, "amax": 99},
  sub60={"nmin": 1, "nmax": 500, "amin": 0, "amax": 1000000},
  vd=[{"n": 3, "a": [12, 31, 25]}, {"n": 4, "a": [10, 22, 41, 15]}],
  viec="xếp thẻ theo chữ số hàng đơn vị",
  chi="Chữ số tận cùng được nhìn trước, số nhỏ hơn chỉ dùng khi hàng đơn vị bằng nhau",
  quy="Thẻ có hàng đơn vị nhỏ hơn đứng trước, nếu hai thẻ cùng hàng đơn vị thì thẻ có số nhỏ hơn đứng trước, in cả dãy sau khi xếp. Ví dụ 12 và 31 thì 31 đứng trước vì tận cùng là 1.",
  muc="dãy đã xếp theo hàng đơn vị",
  yeu="Xếp các số theo chữ số hàng đơn vị tăng dần, hòa thì số nhỏ hơn đứng trước.",
  buoc="Xếp dãy {a} theo hàng đơn vị được {out}",
  y="So chữ số tận cùng, rồi so chính số đó.")

b(id="thuk", cat="sapxep", level="tb", title="NHỎ THỨ K", tep="THUK", io="dayk", tra="so",
  nghia={"n": "số thẻ", "k": "vị trí cần lấy sau khi xếp", "a": "số trên thẻ"},
  src="""
def solve(n, k, a):
    i = 0
    while i < n:
        j = 0
        while j + 1 < n - i:
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
            j = j + 1
        i = i + 1
    return a[k - 1]
""",
  sub40={"nmin": 1, "nmax": 20, "kmin": 1, "kmax": 20, "amin": 1, "amax": 50},
  sub60={"nmin": 1, "nmax": 500, "kmin": 1, "kmax": 500, "amin": 1, "amax": 1000000},
  vd=[{"n": 5, "k": 2, "a": [4, 1, 5, 2, 3]}, {"n": 4, "k": 3, "a": [8, 1, 6, 3]}],
  viec="lấy thẻ đứng ở vị trí thứ k sau khi xếp",
  chi="Vị trí được tính từ 1 sau khi các số đã đi từ nhỏ đến lớn",
  quy="Xếp dãy tăng dần, số trùng vẫn giữ chỗ, rồi lấy số ở vị trí k. Ví dụ dãy 4 1 4 và k bằng 2 thì xếp thành 1 4 4 và số cần lấy là 4.",
  muc="số đứng ở vị trí thứ k",
  yeu="Xếp dãy tăng dần rồi in số ở vị trí thứ k, tính từ 1.",
  buoc="Với k = {k} và dãy {a}, số cần lấy là {out}",
  y="Xếp tăng rồi lấy vị trí k.",
  gen_js="""function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var kHi = n;
  if (kHi > limit.kmax) kHi = limit.kmax;
  var k = rng.int(1, kHi);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
}""",
  check_js="""function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, 1, obj.n)) return false;
  if (obj.k > limit.kmax) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
}""")

b(id="hoanvi", cat="sapxep", level="tb", title="ĐỦ MẶT", tep="DUMAT", io="day", tra="yn",
  nghia={"n": "số thẻ", "a": "số ghi trên thẻ"},
  src="""
def solve(n, a):
    dem = []
    i = 0
    while i <= n:
        dem.append(0)
        i = i + 1
    i = 0
    while i < n:
        if a[i] < 1 or a[i] > n:
            return False
        if dem[a[i]] == 1:
            return False
        dem[a[i]] = 1
        i = i + 1
    return True
""",
  sub40={"nmin": 1, "nmax": 20, "amin": 0, "amax": 30},
  sub60={"nmin": 1, "nmax": 100000, "amin": 0, "amax": 1000000},
  vd=[{"n": 3, "a": [1, 3, 2]}, {"n": 3, "a": [1, 1, 2]}],
  viec="xem bộ thẻ có đủ các số từ 1 đến n hay không",
  chi="Mỗi số từ 1 đến n cần xuất hiện đúng một lần",
  quy="Bộ thẻ hợp lệ khi có đúng n thẻ và các số là một hoán vị của 1 đến n, không thiếu không thừa không lặp, in YES nếu hợp lệ, NO nếu không. Ví dụ 2 1 3 với n bằng 3 là YES.",
  muc="YES nếu dãy là một hoán vị của 1 đến n, NO nếu không",
  yeu="Cho biết dãy có phải là đủ các số từ 1 đến n, mỗi số một lần, hay không.",
  buoc="Xét dãy {a} với n = {n} thì kết luận là {out}",
  y="Đánh dấu các số từ 1 đến n, phát hiện lặp hoặc số lạ.")

b(id="demlech", cat="sapxep", level="nc", title="VỊ TRÍ LỆCH", tep="VILECH", io="day", tra="so",
  nghia={"n": "số bạn", "a": "số thứ tự đang đứng"},
  src="""
def solve(n, a):
    b = []
    i = 0
    while i < n:
        b.append(a[i])
        i = i + 1
    i = 1
    while i < n:
        x = b[i]
        j = i
        while j > 0 and b[j - 1] > x:
            b[j] = b[j - 1]
            j = j - 1
        b[j] = x
        i = i + 1
    d = 0
    i = 0
    while i < n:
        if a[i] != b[i]:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 20, "amin": 1, "amax": 50},
  sub60={"nmin": 1, "nmax": 500, "amin": 1, "amax": 1000000},
  vd=[{"n": 3, "a": [3, 1, 2]}, {"n": 3, "a": [1, 3, 2]}],
  viec="đếm những vị trí chưa đứng đúng sau khi xếp",
  chi="Hàng đúng là hàng được xếp từ thấp đến cao",
  quy="So từng vị trí của hàng hiện tại với hàng đã xếp tăng dần, mỗi vị trí khác số thì đếm một. Ví dụ 1 3 2 so với 1 2 3 thì hai vị trí sau bị lệch.",
  muc="số vị trí khác với dãy đã xếp tăng",
  yeu="Đếm số vị trí mà giá trị hiện tại khác với giá trị sau khi xếp tăng dần.",
  buoc="Dãy {a} lệch ở {out} vị trí",
  y="Xếp một bản sao rồi so từng vị trí.")

b(id="gopday", cat="sapxep", level="nc", title="GỘP HAI DÃY", tep="GOPDAY", io="day2", tra="hang",
  nghia={"n": "độ dài mỗi dãy", "a": "dãy thứ nhất", "b": "dãy thứ hai"},
  src="""
def solve(n, a, b):
    i = 1
    while i < n:
        x = a[i]
        j = i
        while j > 0 and a[j - 1] > x:
            a[j] = a[j - 1]
            j = j - 1
        a[j] = x
        i = i + 1
    i = 1
    while i < n:
        x = b[i]
        j = i
        while j > 0 and b[j - 1] > x:
            b[j] = b[j - 1]
            j = j - 1
        b[j] = x
        i = i + 1
    c = []
    i = 0
    j = 0
    while i < n or j < n:
        lay = 0
        if j >= n:
            lay = 1
        else:
            if i < n and a[i] <= b[j]:
                lay = 1
        if lay == 1:
            c.append(a[i])
            i = i + 1
        else:
            c.append(b[j])
            j = j + 1
    return c
""",
  sub40={"nmin": 1, "nmax": 15, "amin": 1, "amax": 40, "bmin": 1, "bmax": 40},
  sub60={"nmin": 1, "nmax": 400, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000},
  vd=[{"n": 2, "a": [3, 1], "b": [4, 2]}, {"n": 3, "a": [5, 1, 4], "b": [2, 6, 3]}],
  viec="gộp hai nhóm thẻ thành một hàng tăng dần",
  chi="Hai nhóm có cùng số thẻ và đang để lộn xộn",
  quy="Xếp mỗi nhóm tăng dần rồi trộn thành một hàng vẫn tăng dần, số bằng nhau thì lấy ở nhóm thứ nhất trước, in cả hàng mới. Ví dụ nhóm 3 1 và nhóm 2 2 trộn thành 1 2 2 3.",
  muc="dãy gộp đã xếp tăng",
  yeu="Xếp hai dãy tăng dần rồi gộp thành một dãy tăng, in trên một dòng.",
  buoc="Gộp dãy {a} với dãy {b} được {out}",
  y="Xếp từng dãy rồi trộn như hai hàng đã xếp.")

# --- Trò chơi ---
b(id="layda", cat="trochoi", level="de", title="LẤY ĐÁ", tep="LAYDA", io="mot", tra="yn",
  nghia={"n": "số viên đá trong đống"},
  src="""
def solve(n):
    a = []
    a.append(0)
    i = 1
    while i <= n:
        thang = 0
        if a[i - 1] == 0:
            thang = 1
        if i >= 2:
            if a[i - 2] == 0:
                thang = 1
        a.append(thang)
        i = i + 1
    return a[n] == 1
""",
  sub40={"nmin": 1, "nmax": 40},
  sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 4}, {"n": 3}],
  viec="xem người đi trước có thắng trò lấy đá không",
  chi="Hai bạn chơi rất giỏi và luôn chọn nước có lợi cho mình",
  quy="Mỗi lượt được lấy 1 hoặc 2 viên, người lấy viên cuối cùng thì thắng, hãy cho biết người đi trước có thắng hay không khi cả hai đều chơi hết sức. Ví dụ đống 1 viên thì người đi trước lấy luôn và thắng.",
  muc="YES nếu người đi trước thắng, NO nếu người đi sau thắng",
  yeu="Cho biết người đi trước có thắng khi cả hai chơi tối ưu hay không.",
  buoc="Với đống {n} viên, kết luận là {out}",
  y="Một thế thắng nếu lấy 1 hoặc 2 viên để lại thế thua.")

b(id="aive", cat="trochoi", level="de", title="AI VỀ TRƯỚC", tep="AIVE", io="ba", tra="so",
  nghia={"l": "độ dài đường", "v": "số mét bạn thứ nhất đi mỗi lượt", "u": "số mét bạn thứ hai đi mỗi lượt"},
  src="""
def solve(l, v, u):
    t1 = 0
    d1 = 0
    while d1 < l:
        d1 = d1 + v
        t1 = t1 + 1
    t2 = 0
    d2 = 0
    while d2 < l:
        d2 = d2 + u
        t2 = t2 + 1
    if t1 < t2:
        return 1
    if t2 < t1:
        return 2
    return 3
""",
  sub40={"lmin": 1, "lmax": 200, "vmin": 1, "vmax": 30, "umin": 1, "umax": 30},
  sub60={"lmin": 1, "lmax": 1000000, "vmin": 1, "vmax": 1000000, "umin": 1, "umax": 1000000},
  vd=[{"l": 10, "v": 3, "u": 2}, {"l": 9, "v": 2, "u": 5}],
  viec="xem bạn nào chạy tới đích trước",
  chi="Hai bạn xuất phát cùng lúc và mỗi lượt đi một đoạn cố định",
  quy="Đếm số lượt mỗi bạn cần để quãng đường đã đi không còn nhỏ hơn l, ai ít lượt hơn thì thắng: in 1 nếu bạn một thắng, in 2 nếu bạn hai thắng, in 3 nếu hòa. Ví dụ đường 5 mét, bạn đi 3 mét mỗi lượt thì mất 2 lượt.",
  muc="1, 2 hoặc 3 tùy người về trước",
  yeu="In 1 nếu bạn thứ nhất về trước, 2 nếu bạn thứ hai về trước, 3 nếu hòa.",
  buoc="Đường {l} mét, bước {v} và {u}, kết quả là {out}",
  y="Đếm số bước mỗi bạn cần rồi so.")

b(id="diemtran", cat="trochoi", level="de", title="ĐIỂM TRẬN", tep="DIEMTRAN", io="day2", tra="nhieu",
  nghia={"n": "số ván", "a": "điểm của bạn An", "b": "điểm của bạn Bình"},
  src="""
def solve(n, a, b):
    x = 0
    y = 0
    i = 0
    while i < n:
        if a[i] > b[i]:
            x = x + 1
        else:
            if b[i] > a[i]:
                y = y + 1
        i = i + 1
    return x, y
""",
  sub40={"nmin": 1, "nmax": 20, "amin": 0, "amax": 20, "bmin": 0, "bmax": 20},
  sub60={"nmin": 1, "nmax": 100000, "amin": 0, "amax": 1000000, "bmin": 0, "bmax": 1000000},
  vd=[{"n": 4, "a": [8, 1, 2, 3], "b": [4, 5, 2, 9]}, {"n": 3, "a": [5, 6, 1], "b": [2, 3, 4]}],
  viec="đếm số ván mỗi bạn thắng",
  chi="Mỗi ván ai có điểm cao hơn thì thắng ván đó, điểm bằng nhau thì hòa",
  quy="Đếm số ván An cao điểm hơn và số ván Bình cao điểm hơn, bỏ qua ván hòa, in số ván của An trước, của Bình sau. Ví dụ một ván 5 với 2 thì An được một ván.",
  muc="số ván An thắng và số ván Bình thắng",
  yeu="Đếm số ván mỗi bạn thắng và in hai số trên một dòng.",
  buoc="Điểm {a} gặp {b} thì số ván thắng là {out}",
  y="So từng ván, bỏ qua ván hòa.")

b(id="baox", cat="trochoi", level="tb", title="BA Ô LIỀN", tep="BAOX", io="xau", tra="yn",
  nghia={"s": "hàng ô, x là quân của An và o là ô trống hoặc quân khác"},
  alpha="xo",
  src="""
def solve(s):
    i = 0
    while i + 2 < len(s):
        if s[i] == "x" and s[i + 1] == "x" and s[i + 2] == "x":
            return True
        i = i + 1
    return False
""",
  sub40={"lmin": 1, "lmax": 40},
  sub60={"lmin": 1, "lmax": 2000},
  vd=[{"s": "oxxxo"}, {"s": "xoxox"}],
  viec="xem An đã có ba quân liền nhau chưa",
  chi="Hàng ô chỉ gồm chữ x và chữ o",
  quy="An thắng nếu trên hàng có ít nhất ba chữ x đứng liền nhau, không cần kín cả bàn mà chỉ cần một chỗ có ba quân liền. Ví dụ oxxx là thắng, còn xoxx thì chưa.",
  muc="YES nếu có ba chữ x liền nhau, NO nếu không",
  yeu="Cho biết trong hàng ô có ba chữ x đứng liền nhau hay không.",
  buoc="Xét hàng đã cho thì kết luận là {out}",
  y="Trượt cửa sổ ba ô.")

b(id="ransuc", cat="trochoi", level="tb", title="RẮN SÚC", tep="RANSUC", io="day", tra="so",
  nghia={"n": "số lần gieo", "a": "số chấm từng lần gieo"},
  src="""
def solve(n, a):
    p = 0
    i = 0
    while i < n:
        p = p + a[i]
        if p % 5 == 0:
            if p >= 2:
                p = p - 2
        i = i + 1
    return p
""",
  sub40={"nmin": 1, "nmax": 20, "amin": 1, "amax": 6},
  sub60={"nmin": 1, "nmax": 100000, "amin": 1, "amax": 6},
  vd=[{"n": 3, "a": [3, 2, 4]}, {"n": 2, "a": [2, 3]}],
  viec="đi trên bàn cờ theo các lần gieo xúc xắc",
  chi="Quân xuất phát ở ô 0 và mỗi lần gieo thì tiến đúng số chấm",
  quy="Sau mỗi lần tiến, nếu ô đang đứng chia hết cho 5 và quân đã rời ô 0 thì lùi lại 2 ô, in ô cuối cùng. Ví dụ gieo 5 thì tiến tới 5 rồi lùi về 3.",
  muc="ô quân đứng sau hết các lần gieo",
  yeu="Mô phỏng các lần gieo và in ô cuối cùng.",
  buoc="Gieo {a} thì dừng ở ô {out}",
  y="Cộng mặt xúc xắc, gặp bội của 5 thì lùi 2.")

b(id="vongdau", cat="trochoi", level="tb", title="VÒNG ĐẤU", tep="VONGDAU", io="mot", tra="so",
  nghia={"n": "số đội lúc đầu"},
  src="""
def solve(n):
    d = 0
    while n > 1:
        d = d + 1
        n = n // 2 + n % 2
    return d
""",
  sub40={"nmin": 2, "nmax": 100},
  sub60={"nmin": 2, "nmax": 1000000},
  vd=[{"n": 5}, {"n": 9}],
  viec="đếm số vòng để còn một đội vô địch",
  chi="Mỗi vòng, các đội bắt cặp thi đấu, đội lẻ được đi tiếp không phải đấu",
  quy="Mỗi vòng số đội giảm còn một nửa, nếu số đội đang lẻ thì đội thừa cũng đi tiếp nên số đội mới là nửa làm tròn lên, đếm số vòng cho đến khi còn đúng một đội. Ví dụ 4 đội thì sau một vòng còn 2, thêm một vòng nữa còn 1, hết 2 vòng.",
  muc="số vòng đấu",
  yeu="Đếm số vòng cần chơi để từ n đội còn một đội.",
  buoc="Với {n} đội thì đấu {out} vòng",
  y="Mỗi vòng giữ số đội làm tròn lên một nửa.")

b(id="laycp", cat="trochoi", level="nc", title="LẤY SỐ CHÍNH PHƯƠNG", tep="LAYCP", io="mot", tra="yn",
  nghia={"n": "số viên đá"},
  src="""
def solve(n):
    a = []
    i = 0
    while i <= n:
        a.append(0)
        i = i + 1
    i = 1
    while i <= n:
        j = 1
        while j * j <= i:
            if a[i - j * j] == 0:
                a[i] = 1
            j = j + 1
        i = i + 1
    return a[n] == 1
""",
  sub40={"nmin": 1, "nmax": 80},
  sub60={"nmin": 1, "nmax": 20000},
  vd=[{"n": 2}, {"n": 4}],
  viec="xem người đi trước có thắng khi chỉ được lấy một số chính phương",
  chi="Hai bạn đều chơi tối ưu, người lấy viên cuối thì thắng",
  quy="Mỗi lượt được lấy đúng 1, 4, 9, 16 viên hoặc một số chính phương khác, miễn là không lấy quá số đá còn lại, hãy cho biết người đi trước có cách thắng chắc hay không. Ví dụ đống 1 viên thì lấy 1 và thắng.",
  muc="YES nếu người đi trước thắng, NO nếu không",
  yeu="Cho biết người đi trước có thắng khi mỗi lượt lấy một số chính phương hay không.",
  buoc="Với đống {n} viên, kết luận là {out}",
  y="Thế thắng nếu lấy một số chính phương để lại thế thua.")

b(id="vuadi", cat="trochoi", level="nc", title="VUA ĐI", tep="VUADI", io="bon", tra="so",
  nghia={"r1": "hàng xuất phát", "c1": "cột xuất phát", "r2": "hàng đích", "c2": "cột đích"},
  src="""
def solve(r1, c1, r2, c2):
    d = 0
    while r1 != r2 or c1 != c2:
        if r1 < r2:
            r1 = r1 + 1
        else:
            if r1 > r2:
                r1 = r1 - 1
        if c1 < c2:
            c1 = c1 + 1
        else:
            if c1 > c2:
                c1 = c1 - 1
        d = d + 1
    return d
""",
  sub40={"r1min": 1, "r1max": 30, "c1min": 1, "c1max": 30, "r2min": 1, "r2max": 30, "c2min": 1, "c2max": 30},
  sub60={"r1min": 1, "r1max": 1000000, "c1min": 1, "c1max": 1000000, "r2min": 1, "r2max": 1000000, "c2min": 1, "c2max": 1000000},
  vd=[{"r1": 3, "c1": 5, "r2": 8, "c2": 2}, {"r1": 2, "c1": 2, "r2": 5, "c2": 6}],
  viec="đếm số bước ít nhất để quân vua tới ô đích",
  chi="Mỗi bước vua đi được một ô theo hàng, theo cột hoặc theo đường chéo",
  quy="Bàn không có quân cản, vua muốn tới đúng ô đích với ít bước nhất. Ví dụ từ ô hàng 1 cột 1 tới ô hàng 2 cột 3 thì một bước chưa tới vì lệch hai cột, phải mất 2 bước.",
  muc="số bước ít nhất của quân vua",
  yeu="Tính số bước ít nhất để vua đi từ ô xuất phát tới ô đích.",
  buoc="Từ ô {r1} {c1} tới ô {r2} {c2} mất {out} bước",
  y="Mỗi bước kéo gần cả hàng lẫn cột nếu còn lệch.")
