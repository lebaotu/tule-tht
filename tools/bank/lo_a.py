"""Bốn dạng đầu: số học, chia hết, đời sống, ngày giờ."""

def S(text):
    lines = text.strip("\n").split("\n")
    pad = min(len(x) - len(x.lstrip(" ")) for x in lines if x.strip())
    return "\n".join(x[pad:] if x.strip() else "" for x in lines) + "\n"

BAI = []

def b(**kw):
    kw["src"] = S(kw["src"])
    BAI.append(kw)

# --- Số học ---
b(id="tongday", cat="sohoc", level="de", title="TỔNG DẢI HỘI", tep="TONGDAI", io="mot", tra="so",
  nghia={"n": "số bạn được phát dải"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        s = s + i
        i = i + 1
    return s
""",
  sub40={"nmin": 1, "nmax": 30}, sub60={"nmin": 1, "nmax": 100000},
  vd=[{"n": 8}, {"n": 6}],
  viec="phát dải hội theo đúng số thứ tự",
  chi="Những dải đỏ nằm sẵn trong hộp gỗ trên bàn",
  quy="Bạn thứ nhất nhận 1 dải, bạn thứ hai nhận 2 dải, bạn thứ ba nhận 3 dải, rồi cứ tăng thêm một cho đến bạn thứ n. Ví dụ có 4 bạn thì lấy 1 cộng 2 cộng 3 cộng 4 được 10 dải.",
  muc="tổng số dải hội cần phát",
  yeu="Tính tổng số dải hội phát cho n bạn theo quy tắc trên.",
  buoc="Cộng lần lượt từ 1 đến {n} được {out}",
  y="Cộng 1 + 2 + ... + n bằng vòng lặp.")

b(id="tongchuso", cat="sohoc", level="de", title="TỔNG CHỮ SỐ", tep="TONGCS", io="mot", tra="so",
  nghia={"n": "số ghi trên thẻ"},
  src="""
def solve(n):
    s = 0
    while n > 0:
        s = s + n % 10
        n = n // 10
    return s
""",
  sub40={"nmin": 1, "nmax": 999}, sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 258}, {"n": 74}],
  viec="cộng các chữ số trên thẻ dự thưởng",
  chi="Mỗi bạn giữ một thẻ giấy ghi một số tự nhiên",
  quy="Lấy lần lượt từng chữ số của n, từ hàng lớn nhất xuống hàng đơn vị, rồi cộng tất cả các chữ số đó lại với nhau. Ví dụ thẻ ghi 258 thì lấy 2 cộng 5 cộng 8 và được 15.",
  muc="tổng các chữ số của n",
  yeu="Tính tổng các chữ số của số n.",
  buoc="Tách các chữ số của {n} rồi cộng lại được {out}",
  y="Lặp lấy n chia 10, cộng phần dư.")

b(id="chusomax", cat="sohoc", level="de", title="CHỮ SỐ LỚN", tep="CSOMAX", io="mot", tra="so",
  nghia={"n": "số cần xem"},
  src="""
def solve(n):
    m = 0
    while n > 0:
        d = n % 10
        if d > m:
            m = d
        n = n // 10
    return m
""",
  sub40={"nmin": 1, "nmax": 999}, sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 274}, {"n": 90}],
  viec="tìm chữ số lớn nhất trên từng thẻ",
  chi="Thẻ được úp xuống, chỉ lật khi đến lượt",
  quy="Xét lần lượt từng chữ số của n và chỉ giữ lại chữ số nào lớn hơn chữ số đang nhớ. Ví dụ số 274 có ba chữ số 2, 7 và 4, chữ số lớn nhất giữ lại là 7.",
  muc="chữ số lớn nhất của n",
  yeu="Tìm chữ số lớn nhất có trong số n.",
  buoc="Trong các chữ số của {n}, chữ số lớn nhất là {out}",
  y="Duyệt các chữ số, giữ max.")

b(id="uocchung", cat="sohoc", level="tb", title="ƯỚC CHUNG LỚN", tep="UOCCHUNG", io="hai", tra="so",
  nghia={"a": "số kẹo của hộp thứ nhất", "b": "số kẹo của hộp thứ hai"},
  src="""
def solve(a, b):
    while b != 0:
        a, b = b, a % b
    return a
""",
  sub40={"amin": 1, "amax": 200, "bmin": 1, "bmax": 200},
  sub60={"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000},
  vd=[{"a": 18, "b": 12}, {"a": 35, "b": 21}],
  viec="chia đều hai hộp kẹo thành các phần bằng nhau",
  chi="Hai hộp kẹo đặt cạnh nhau trên bàn cô giáo",
  quy="Tìm số nguyên lớn nhất mà cả a và b đều chia hết cho số đó, không cần kể số 1 nếu còn số lớn hơn. Ví dụ với 18 và 12 thì số cần tìm là 6, vì cả hai đều chia hết cho 6.",
  muc="ước chung lớn nhất của a và b",
  yeu="Tìm ước chung lớn nhất của hai số a và b.",
  buoc="Với a = {a} và b = {b}, ước chung lớn nhất là {out}",
  y="Thuật toán Euclid.")

b(id="daoso", cat="sohoc", level="tb", title="ĐẢO SỐ", tep="DAOSO", io="mot", tra="so",
  nghia={"n": "số viết trên biển"},
  src="""
def solve(n):
    m = 0
    while n > 0:
        m = m * 10 + n % 10
        n = n // 10
    return m
""",
  sub40={"nmin": 10, "nmax": 999}, sub60={"nmin": 10, "nmax": 1000000},
  vd=[{"n": 258}, {"n": 140}],
  viec="đọc lại số trên biển từ phải sang trái",
  chi="Biển giấy được treo ngược chiều lối đi",
  quy="Viết lại các chữ số của n theo chiều từ phải sang trái, và nếu chữ số 0 rơi xuống đầu thì bỏ đi. Ví dụ biển 140 đọc ngược còn 41, còn số 258 đọc ngược thành 852.",
  muc="số tạo được khi đảo chữ số",
  yeu="Đảo thứ tự các chữ số của n rồi in số mới.",
  buoc="Đảo các chữ số của {n} được {out}",
  y="Ghép chữ số từ phải sang trái.")

b(id="demuoc", cat="sohoc", level="tb", title="ĐẾM ƯỚC", tep="DEMUOC", io="mot", tra="so",
  nghia={"n": "số viên bi trong hộp"},
  src="""
def solve(n):
    c = 0
    i = 1
    while i <= n:
        if n % i == 0:
            c = c + 1
        i = i + 1
    return c
""",
  sub40={"nmin": 2, "nmax": 200}, sub60={"nmin": 2, "nmax": 100000},
  vd=[{"n": 12}, {"n": 16}],
  viec="đếm số cách chia đều hộp bi",
  chi="Hộp bi trong suốt để các bạn nhìn thấy từng viên",
  quy="Đếm có bao nhiêu số nguyên từ 1 đến n mà n chia hết cho số đó, mỗi số như vậy là một ước. Ví dụ n bằng 6 thì có 1, 2, 3 và 6, đếm được 4 ước.",
  muc="số lượng ước của n",
  yeu="Đếm số ước nguyên dương của n.",
  buoc="Đếm các số từ 1 đến {n} mà {n} chia hết, được {out} ước",
  y="Thử từng i từ 1 đến n.")

b(id="languyento", cat="sohoc", level="nc", title="SỐ NGUYÊN TỐ", tep="NGUYENTO", io="mot", tra="yn",
  nghia={"n": "số cần kiểm tra"},
  src="""
def solve(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 1, "nmax": 200}, sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 17}, {"n": 21}],
  viec="kiểm tra số ghi trên thẻ có phải số nguyên tố",
  chi="Thẻ xanh là số nguyên tố, thẻ trắng thì không",
  quy="Số nguyên tố lớn hơn 1 và chỉ chia hết cho 1 và chính nó. Ví dụ 5 là số nguyên tố, còn 6 thì không vì chia hết cho 2.",
  muc="YES nếu n là số nguyên tố, NO nếu không phải",
  yeu="Cho biết n có phải số nguyên tố hay không.",
  ra="In ra YES nếu n là số nguyên tố, in ra NO nếu không phải.",
  buoc="Kiểm tra số {n} theo đúng quy tắc số nguyên tố thì kết quả là {out}",
  y="Thử ước từ 2 đến căn n.")

b(id="tongbinh", cat="sohoc", level="nc", title="TỔNG BÌNH PHƯƠNG", tep="TONGBP", io="mot", tra="so", nhanh=True,
  nghia={"n": "cạnh của hình vuông lớn nhất được kể"},
  src="""
def solve(n):
    return n * (n + 1) * (2 * n + 1) // 6
""",
  js="""function (o) {
  var n = BigInt(o.n);
  return String(n * (n + 1n) * (n + n + 1n) / 6n);
}""",
  sub40={"nmin": 1, "nmax": 5000}, sub60={"nmin": 1, "nmax": 1000000000000},
  vd=[{"n": 6}, {"n": 8}],
  viec="cộng số đèn của các hình vuông từ nhỏ đến lớn",
  chi="Đèn lồng được xếp thành hình vuông 1, rồi 2, rồi 3",
  quy="Hình thứ nhất có 1 đèn, hình thứ hai có 4 đèn, hình thứ ba có 9 đèn, cứ thế đến hình thứ n. Ví dụ n bằng 3 thì 1 cộng 4 cộng 9 được 14 đèn.",
  muc="tổng số đèn của n hình vuông",
  yeu="Tính tổng số đèn khi xếp lần lượt các hình vuông cạnh 1 đến n.",
  buoc="Cộng bình phương từ 1 đến {n} được {out}",
  y="Dùng tổng bình phương n(n+1)(2n+1)/6. Subtest nhỏ làm được bằng vòng lặp.")

# --- Chia hết ---
b(id="chiahetk", cat="chiahet", level="de", title="CHIA HẾT", tep="CHIAHET", io="hai", tra="yn",
  nghia={"n": "số bánh", "k": "số bạn trong nhóm"},
  src="""
def solve(n, k):
    if n % k == 0:
        return True
    return False
""",
  sub40={"nmin": 1, "nmax": 200, "kmin": 1, "kmax": 20},
  sub60={"nmin": 1, "nmax": 1000000, "kmin": 1, "kmax": 1000000},
  vd=[{"n": 24, "k": 6}, {"n": 25, "k": 4}],
  viec="xem số bánh có chia đều cho cả nhóm",
  chi="Khay bánh mì mới lấy từ căng tin lên",
  quy="Nếu n chia hết cho k thì mỗi bạn nhận số bánh bằng nhau, không thừa. Ví dụ 12 bánh và 4 bạn thì chia đều được, 10 bánh và 4 bạn thì không.",
  muc="YES nếu n chia hết cho k, NO nếu không chia hết",
  yeu="Cho biết n có chia hết cho k hay không.",
  ra="In ra YES nếu n chia hết cho k, in ra NO nếu không.",
  buoc="Lấy {n} chia cho {k} thì kết luận là {out}",
  y="Xét n % k == 0.")

b(id="demboi", cat="chiahet", level="de", title="ĐẾM BỘI", tep="DEMBOI", io="hai", tra="so",
  nghia={"n": "số lớn nhất được xét", "k": "bước nhảy"},
  src="""
def solve(n, k):
    c = 0
    i = 1
    while i <= n:
        if i % k == 0:
            c = c + 1
        i = i + 1
    return c
""",
  sub40={"nmin": 1, "nmax": 50, "kmin": 1, "kmax": 10},
  sub60={"nmin": 1, "nmax": 1000000, "kmin": 1, "kmax": 1000000},
  vd=[{"n": 20, "k": 4}, {"n": 15, "k": 6}],
  viec="đếm các số không vượt quá n và chia hết cho k",
  chi="Các số được viết thành một hàng trên bảng lớp",
  quy="Đếm trong các số từ 1 đến n có bao nhiêu số chia hết cho k. Ví dụ từ 1 đến 10 với k bằng 3 thì có 3, 6 và 9, tất cả 3 số.",
  muc="số lượng bội của k không vượt quá n",
  yeu="Đếm các số từ 1 đến n chia hết cho k.",
  buoc="Từ 1 đến {n}, đếm bội của {k} được {out} số",
  y="Duyệt i từ 1 đến n.")

b(id="tongboi", cat="chiahet", level="de", title="TỔNG BỘI", tep="TONGBOI", io="hai", tra="so",
  nghia={"n": "số lớn nhất được xét", "k": "bước nhảy"},
  src="""
def solve(n, k):
    s = 0
    i = k
    while i <= n:
        s = s + i
        i = i + k
    return s
""",
  sub40={"nmin": 1, "nmax": 50, "kmin": 1, "kmax": 10},
  sub60={"nmin": 1, "nmax": 1000000, "kmin": 1, "kmax": 1000000},
  vd=[{"n": 12, "k": 3}, {"n": 20, "k": 5}],
  viec="cộng các số chia hết cho k trong phạm vi cho trước",
  chi="Phấn màu được dùng để khoanh các bội trên bảng",
  quy="Cộng mọi số nguyên từ 1 đến n mà chia hết cho k, các số không chia hết thì bỏ qua. Ví dụ đến 10 và k bằng 4 thì chỉ cộng 4 với 8 và được 12.",
  muc="tổng các bội của k không vượt quá n",
  yeu="Tính tổng các số từ 1 đến n chia hết cho k.",
  buoc="Cộng các bội của {k} không quá {n} được {out}",
  y="Nhảy bước k từ k đến n.")

b(id="boichung", cat="chiahet", level="tb", title="BỘI CHUNG NHỎ", tep="BOICHUNG", io="hai", tra="so",
  nghia={"a": "chu kỳ của nhóm thứ nhất", "b": "chu kỳ của nhóm thứ hai"},
  src="""
def solve(a, b):
    x = a
    y = b
    while y != 0:
        x, y = y, x % y
    return a // x * b
""",
  sub40={"amin": 1, "amax": 80, "bmin": 1, "bmax": 80},
  sub60={"amin": 1, "amax": 10000, "bmin": 1, "bmax": 10000},
  vd=[{"a": 6, "b": 8}, {"a": 9, "b": 12}],
  viec="tìm lần gần nhất hai nhóm cùng có mặt",
  chi="Nhóm hát và nhóm múa mỗi nhóm có một chu kỳ riêng",
  quy="Tìm số nguyên dương nhỏ nhất khác 0 mà chia hết cho cả a lẫn b. Ví dụ với 4 và 6 thì số nhỏ nhất thỏa là 12, vì 12 chia hết cho cả 4 và 6.",
  muc="bội chung nhỏ nhất của a và b",
  yeu="Tìm bội chung nhỏ nhất của a và b.",
  buoc="Với a = {a} và b = {b}, bội chung nhỏ nhất là {out}",
  y="BCNN bằng a / UCLN * b.")

b(id="tonguoc", cat="chiahet", level="tb", title="TỔNG ƯỚC", tep="TONGUOC", io="mot", tra="so",
  nghia={"n": "số tem trong tập"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        if n % i == 0:
            s = s + i
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 200}, sub60={"nmin": 2, "nmax": 100000},
  vd=[{"n": 12}, {"n": 18}],
  viec="cộng mọi cách chia tập tem",
  chi="Tem được đóng thành từng tập nhỏ bằng nhau",
  quy="Cộng mọi ước nguyên dương của n, tức là cộng hết những số từ 1 đến n mà n chia hết cho số đó, kể cả số 1 và chính n. Ví dụ n bằng 6 thì cộng 1 với 2 với 3 với 6 và được đúng 12.",
  muc="tổng các ước của n",
  yeu="Tính tổng mọi ước nguyên dương của n.",
  buoc="Cộng các ước của {n} được {out}",
  y="Cộng mọi i chia hết n.")

b(id="uocdau", cat="chiahet", level="tb", title="ƯỚC LẠ NHỎ", tep="UOCDAU", io="mot", tra="so",
  nghia={"n": "số cần tách"},
  src="""
def solve(n):
    i = 2
    while i * i <= n:
        if n % i == 0:
            return i
        i = i + 1
    return n
""",
  sub40={"nmin": 2, "nmax": 500}, sub60={"nmin": 2, "nmax": 1000000},
  vd=[{"n": 35}, {"n": 49}],
  viec="tìm ước lạ nhỏ nhất khác 1",
  chi="Cô viết số n thật to ở giữa bảng",
  quy="Ước lạ là ước lớn hơn 1, hãy tìm ước lạ nhỏ nhất của n, và nếu không còn ước nào khác chính n thì kết quả chính là n. Ví dụ số 15 có ước lạ nhỏ nhất là 3, còn số 7 thì kết quả chính là 7.",
  muc="ước nhỏ nhất của n mà lớn hơn 1",
  yeu="Tìm ước nguyên nhỏ nhất của n trong các ước lớn hơn 1.",
  buoc="Ước lạ nhỏ nhất của {n} là {out}",
  y="Thử từ 2 đến căn n, nếu không có thì n nguyên tố.")

b(id="demnt", cat="chiahet", level="nc", title="ĐẾM SỐ NGUYÊN TỐ", tep="DEMNT", io="mot", tra="so",
  nghia={"n": "cận trên cần đếm"},
  src="""
def solve(n):
    if n < 2:
        return 0
    m = []
    i = 0
    while i <= n:
        m.append(1)
        i = i + 1
    m[0] = 0
    m[1] = 0
    i = 2
    while i * i <= n:
        if m[i] == 1:
            j = i * i
            while j <= n:
                m[j] = 0
                j = j + i
        i = i + 1
    c = 0
    i = 2
    while i <= n:
        c = c + m[i]
        i = i + 1
    return c
""",
  sub40={"nmin": 1, "nmax": 100}, sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 10}, {"n": 20}],
  viec="đếm các số nguyên tố không vượt quá n",
  chi="Bảng số được kẻ từ 1 đến n trên giấy khổ rộng",
  quy="Đếm trong các số từ 2 đến n có bao nhiêu số nguyên tố, số 1 không được tính. Ví dụ n bằng 10 thì có 2, 3, 5 và 7, đếm được 4 số.",
  muc="số lượng số nguyên tố không vượt quá n",
  yeu="Đếm các số nguyên tố nhỏ hơn hoặc bằng n.",
  buoc="Đếm số nguyên tố từ 2 đến {n} được {out}",
  y="Sàng Eratosthenes.")

b(id="chinhphuong", cat="chiahet", level="nc", title="SỐ CHÍNH PHƯƠNG", tep="SOCP", io="mot", tra="yn",
  nghia={"n": "số ô vuông đang có"},
  src="""
def solve(n):
    i = 1
    while i * i < n:
        i = i + 1
    if i * i == n:
        return True
    return False
""",
  sub40={"nmin": 1, "nmax": 500}, sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 36}, {"n": 50}],
  viec="xem số ô có xếp được thành một hình vuông",
  chi="Các ô giấy màu được trải trên sàn hội trường",
  quy="Số chính phương là bình phương của một số nguyên, tức là có số nguyên nhân với chính nó ra n. Ví dụ 9 bằng 3 lần 3 nên đúng, còn 8 thì không có số nguyên nào như vậy.",
  muc="YES nếu n là số chính phương, NO nếu không phải",
  yeu="Cho biết n có phải số chính phương hay không.",
  ra="In ra YES nếu n là số chính phương, in ra NO nếu không phải.",
  buoc="Xét số {n} có phải bình phương một số nguyên hay không, kết quả là {out}",
  y="Tìm i sao cho i*i = n.")

# --- Đời sống ---
b(id="tongphut", cat="doisong", level="de", title="ĐỔI RA PHÚT", tep="TONGPHUT", io="hai", tra="so",
  nghia={"h": "số giờ", "m": "số phút lẻ"},
  src="""
def solve(h, m):
    return h * 60 + m
""",
  sub40={"hmin": 0, "hmax": 5, "mmin": 0, "mmax": 59},
  sub60={"hmin": 0, "hmax": 10000, "mmin": 0, "mmax": 59},
  vd=[{"h": 2, "m": 15}, {"h": 1, "m": 40}],
  viec="đổi thời gian sinh hoạt ra số phút",
  chi="Đồng hồ treo tường chỉ giờ và phút",
  quy="Mỗi giờ có đúng 60 phút, nên muốn đổi h giờ và m phút thì lấy h nhân 60 rồi cộng thêm m. Ví dụ 1 giờ 20 phút đổi thành 60 cộng 20, được 80 phút.",
  muc="tổng số phút của khoảng thời gian đã cho",
  yeu="Đổi h giờ m phút thành tổng số phút.",
  buoc="{h} giờ {m} phút đổi ra được {out} phút",
  y="h * 60 + m. Ví dụ tránh h hoặc m bằng biên.")

b(id="tienthoi", cat="doisong", level="de", title="TIỀN THỐI", tep="TIENTHOI", io="hai", tra="so",
  nghia={"tra": "số tiền bạn đưa", "gia": "giá món hàng"},
  src="""
def solve(tra, gia):
    return tra - gia
""",
  sub40={"tramin": 2, "tramax": 100, "giamin": 1, "giamax": 99},
  sub60={"tramin": 2, "tramax": 1000000, "giamin": 1, "giamax": 1000000},
  vd=[{"tra": 50, "gia": 32}, {"tra": 20, "gia": 7}],
  gen_js="""function (rng, limit) {
  var gia = rng.int(limit.giamin, limit.giamax);
  var lo = gia;
  if (lo < limit.tramin) lo = limit.tramin;
  if (lo > limit.tramax) lo = limit.tramax;
  return { tra: rng.int(lo, limit.tramax), gia: gia };
}""",
  check_js="""function (obj, limit) {
  return SoanDe.soNguyen(obj.tra, limit.tramin, limit.tramax) && SoanDe.soNguyen(obj.gia, limit.giamin, limit.giamax) && obj.tra >= obj.gia;
}""",
  viec="tính tiền thối khi mua một món ở căng tin",
  chi="Bạn đưa tờ tiền và chờ cô bán hàng thối lại",
  quy="Tiền thối bằng số tiền bạn đưa trừ đi giá món hàng, và số đưa không nhỏ hơn giá. Ví dụ đưa 20 nghìn, món giá 8 nghìn, thì tiền thối là 12 nghìn.",
  muc="số tiền thối lại",
  yeu="Tính số tiền thối khi đưa tra nghìn và món giá gia nghìn. Biết số đưa không nhỏ hơn giá.",
  buoc="Đưa {tra} trừ giá {gia} còn thối {out}",
  y="Hiệu hai số. Giới hạn ví dụ chọn số đưa lớn hơn giá.")

b(id="tienba", cat="doisong", level="de", title="BA MÓN HÀNG", tep="TIENBA", io="ba", tra="so",
  nghia={"a": "giá vở", "b": "giá bút", "c": "giá thước"},
  src="""
def solve(a, b, c):
    return a + b + c
""",
  sub40={"amin": 1, "amax": 50, "bmin": 1, "bmax": 50, "cmin": 1, "cmax": 50},
  sub60={"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000, "cmin": 1, "cmax": 1000000},
  vd=[{"a": 12, "b": 7, "c": 5}, {"a": 8, "b": 9, "c": 4}],
  viec="cộng tiền ba món đồ dùng học tập",
  chi="Vở, bút và thước được xếp thành một bộ",
  quy="Mỗi món có một giá riêng tính bằng nghìn đồng, tổng tiền là giá vở cộng giá bút rồi cộng giá thước. Ví dụ các giá 3, 4 và 5 thì lấy 3 cộng 4 cộng 5 được 12.",
  muc="tổng số tiền của ba món",
  yeu="Tính tổng số tiền phải trả cho ba món giá a, b và c.",
  buoc="Cộng {a}, {b} và {c} được {out}",
  y="Tổng ba số.")

b(id="chiaqua", cat="doisong", level="tb", title="CHIA QUÀ", tep="CHIAQUA", io="hai", tra="nhieu",
  nghia={"n": "số phần quà", "k": "số bạn"},
  src="""
def solve(n, k):
    return n // k, n % k
""",
  sub40={"nmin": 2, "nmax": 100, "kmin": 2, "kmax": 15},
  sub60={"nmin": 2, "nmax": 1000000, "kmin": 2, "kmax": 1000000},
  vd=[{"n": 23, "k": 5}, {"n": 40, "k": 6}],
  viec="chia đều phần quà và xem còn dư bao nhiêu",
  chi="Các phần quà được bỏ chung vào một thùng carton",
  quy="Mỗi bạn nhận số phần bằng nhau, phần dư để lại thùng, cần biết số phần mỗi bạn nhận và số phần còn dư. Ví dụ 14 phần cho 4 bạn thì mỗi bạn 3, dư 2.",
  muc="số phần mỗi bạn nhận và số phần dư",
  yeu="Chia n phần quà cho k bạn. In số phần mỗi bạn và số phần còn dư.",
  ra="In ra hai số trên một dòng, cách nhau bởi một dấu cách: số phần mỗi bạn nhận rồi đến số phần dư.",
  buoc="Chia {n} phần cho {k} bạn được {out}",
  y="Thương và dư của phép chia nguyên.")

b(id="haichang", cat="doisong", level="tb", title="HAI CHẶNG ĐƯỜNG", tep="HAICHANG", io="bon", tra="so",
  nghia={"v1": "vận tốc chặng một", "t1": "thời gian chặng một", "v2": "vận tốc chặng hai", "t2": "thời gian chặng hai"},
  src="""
def solve(v1, t1, v2, t2):
    return v1 * t1 + v2 * t2
""",
  sub40={"v1min": 1, "v1max": 20, "t1min": 1, "t1max": 10, "v2min": 1, "v2max": 20, "t2min": 1, "t2max": 10},
  sub60={"v1min": 1, "v1max": 1000, "t1min": 1, "t1max": 1000, "v2min": 1, "v2max": 1000, "t2min": 1, "t2max": 1000},
  vd=[{"v1": 4, "t1": 3, "v2": 5, "t2": 2}, {"v1": 6, "t1": 2, "v2": 3, "t2": 4}],
  viec="tính quãng đường đi hai chặng",
  chi="Xe đạp của lớp đi từ sân trường ra công viên",
  quy="Chặng một đi vận tốc v1 trong t1 giờ, chặng hai đi vận tốc v2 trong t2 giờ, quãng đường mỗi chặng là vận tốc nhân thời gian rồi cộng lại. Ví dụ 3 nhân 2 cộng 4 nhân 1 được 10.",
  muc="tổng quãng đường của hai chặng",
  yeu="Tính tổng quãng đường khi đi hai chặng, mỗi chặng có vận tốc và thời gian riêng.",
  buoc="Chặng một {v1} nhân {t1}, chặng hai {v2} nhân {t2}, cộng được {out}",
  y="v1*t1 + v2*t2.")

b(id="muaba", cat="doisong", level="tb", title="MUA BA TẶNG MỘT", tep="MUABA", io="hai", tra="so",
  nghia={"n": "số hộp muốn mang về", "gia": "giá một hộp"},
  src="""
def solve(n, gia):
    tang = n // 4
    tra = n - tang
    return tra * gia
""",
  sub40={"nmin": 1, "nmax": 30, "giamin": 1, "giamax": 20},
  sub60={"nmin": 1, "nmax": 1000000, "giamin": 1, "giamax": 1000},
  vd=[{"n": 7, "gia": 5}, {"n": 4, "gia": 6}],
  viec="tính tiền sữa khi cửa hàng tặng thêm hộp",
  chi="Mỗi bốn hộp trên tay thì có một hộp được tặng",
  quy="Cứ 4 hộp mang về thì 1 hộp là quà và chỉ trả tiền 3 hộp, số hộp trả bằng n trừ số hộp tặng. Ví dụ lấy 4 hộp giá 2 thì trả 3 hộp, hết 6.",
  muc="số tiền phải trả",
  yeu="Tính số tiền mua n hộp, biết cứ 4 hộp thì được tặng 1 hộp trong chính n hộp đó.",
  buoc="Với {n} hộp giá {gia}, số tiền phải trả là {out}",
  y="Số hộp tặng là n // 4, trả (n - n // 4) * giá.")

b(id="giamgia", cat="doisong", level="nc", title="GIẢM GIÁ", tep="GIAMGIA", io="hai", tra="so",
  nghia={"n": "số quyển mua", "gia": "giá một quyển"},
  src="""
def solve(n, gia):
    tien = n * gia
    if n >= 10:
        tien = tien - tien // 10
    return tien
""",
  sub40={"nmin": 1, "nmax": 30, "giamin": 1, "giamax": 40},
  sub60={"nmin": 1, "nmax": 1000000, "giamin": 1, "giamax": 1000},
  vd=[{"n": 12, "gia": 10}, {"n": 4, "gia": 15}],
  viec="tính tiền sách khi mua nhiều được bớt",
  chi="Quầy sách thiếu nhi kê giá niêm yết từng quyển",
  quy="Mua dưới 10 quyển thì trả đúng giá, từ 10 quyển trở lên được bớt một phần mười số tiền. Ví dụ 10 quyển giá 10 thì tiền gốc 100, bớt 10, còn 90.",
  muc="số tiền phải trả sau khi xét giảm giá",
  yeu="Tính số tiền mua n quyển giá gia, có bớt một phần mười khi mua từ 10 quyển.",
  buoc="Mua {n} quyển giá {gia}, số tiền cuối là {out}",
  y="Nhân trước, nếu n >= 10 thì trừ tiền // 10.")

b(id="taxikm", cat="doisong", level="nc", title="TIỀN XE", tep="TIENXE", io="mot", tra="so",
  nghia={"km": "số ki-lô-mét đã đi"},
  src="""
def solve(km):
    if km <= 2:
        return km * 11000
    return 2 * 11000 + (km - 2) * 14000
""",
  sub40={"kmmin": 1, "kmmax": 20}, sub60={"kmmin": 1, "kmmax": 100000},
  vd=[{"km": 5}, {"km": 2}],
  viec="tính tiền xe đưa đón theo số ki-lô-mét",
  chi="Xe buýt nhỏ của trường tính tiền theo từng cây số",
  quy="Hai cây số đầu, mỗi cây số tính 11000 đồng, từ cây số thứ ba trở đi mỗi cây số tính 14000 đồng. Ví dụ đi 3 cây số thì 11000 cộng 11000 cộng 14000 bằng 36000 đồng.",
  muc="số tiền xe phải trả",
  yeu="Tính tiền xe khi đi km cây số theo giá hai mức ở trên.",
  buoc="Đi {km} cây số thì tiền xe là {out} đồng",
  y="Hai km đầu một giá, phần dư một giá.")

# --- Ngày giờ ---
b(id="congphut", cat="ngaygio", level="de", title="THÊM PHÚT", tep="CONGPHUT", io="ba", tra="nhieu",
  nghia={"h": "giờ hiện tại", "m": "phút hiện tại", "k": "số phút cần thêm"},
  src="""
def solve(h, m, k):
    tong = h * 60 + m + k
    gio = tong // 60
    phut = tong % 60
    return gio, phut
""",
  sub40={"hmin": 0, "hmax": 10, "mmin": 0, "mmax": 59, "kmin": 1, "kmax": 30},
  sub60={"hmin": 0, "hmax": 1000, "mmin": 0, "mmax": 59, "kmin": 1, "kmax": 1000000},
  vd=[{"h": 3, "m": 50, "k": 20}, {"h": 1, "m": 15, "k": 10}],
  viec="tính giờ kết thúc sau khi thêm một số phút",
  chi="Đồng hồ ở phòng sinh hoạt đang chỉ một giờ rõ",
  quy="Đổi giờ hiện tại ra phút, cộng thêm k phút vừa cho, rồi tách lại thành số giờ và số phút. Ví dụ 1 giờ 50 phút thêm 20 phút thì thành 2 giờ 10 phút.",
  muc="giờ và phút sau khi thêm k phút",
  yeu="Cho giờ h, phút m và số phút thêm k. In giờ mới và phút mới, không cần đưa về trong một ngày.",
  ra="In ra hai số trên một dòng, cách nhau bởi một dấu cách: số giờ rồi đến số phút.",
  buoc="Từ {h} giờ {m} phút thêm {k} phút được {out}",
  y="Cộng vào tổng phút rồi chia 60.")

b(id="ragio", cat="ngaygio", level="de", title="ĐỔI GIÂY", tep="DOIGIAY", io="mot", tra="nhieu",
  nghia={"n": "số giây"},
  src="""
def solve(n):
    h = n // 3600
    r = n % 3600
    m = r // 60
    s = r % 60
    return h, m, s
""",
  sub40={"nmin": 1, "nmax": 5000}, sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 3661}, {"n": 3725}],
  viec="đổi số giây đếm được thành giờ phút giây",
  chi="Đồng hồ bấm giờ của tiết thể dục vừa dừng",
  quy="Mỗi giờ có 3600 giây và mỗi phút có 60 giây, hãy tách n giây thành giờ, phút và giây còn lại. Ví dụ 70 giây là 0 giờ 1 phút 10 giây.",
  muc="số giờ, số phút và số giây tương ứng",
  yeu="Đổi n giây thành giờ, phút và giây.",
  ra="In ra ba số trên một dòng, cách nhau bởi một dấu cách: giờ, phút, giây.",
  buoc="Đổi {n} giây được {out}",
  y="Chia 3600 rồi chia 60.")

b(id="sogio", cat="ngaygio", level="de", title="KHOẢNG GIỜ", tep="KHOANGGIO", io="bon", tra="so",
  nghia={"h1": "giờ bắt đầu", "m1": "phút bắt đầu", "h2": "giờ kết thúc", "m2": "phút kết thúc"},
  src="""
def solve(h1, m1, h2, m2):
    a = h1 * 60 + m1
    b = h2 * 60 + m2
    return b - a
""",
  sub40={"h1min": 0, "h1max": 8, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 12, "m2min": 0, "m2max": 59},
  sub60={"h1min": 0, "h1max": 1000, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 2000, "m2min": 0, "m2max": 59},
  vd=[{"h1": 7, "m1": 30, "h2": 9, "m2": 15}, {"h1": 1, "m1": 10, "h2": 3, "m2": 5}],
  gen_js="""function (rng, limit) {
  var h1 = rng.int(limit.h1min, limit.h1max);
  var m1 = rng.int(limit.m1min, limit.m1max);
  var h2lo = h1;
  if (h2lo < limit.h2min) h2lo = limit.h2min;
  var h2 = rng.int(h2lo, limit.h2max);
  var m2 = rng.int(limit.m2min, limit.m2max);
  if (h2 === h1 && m2 < m1) m2 = m1;
  return { h1: h1, m1: m1, h2: h2, m2: m2 };
}""",
  check_js="""function (obj, limit) {
  if (!SoanDe.soNguyen(obj.h1, limit.h1min, limit.h1max)) return false;
  if (!SoanDe.soNguyen(obj.m1, limit.m1min, limit.m1max)) return false;
  if (!SoanDe.soNguyen(obj.h2, limit.h2min, limit.h2max)) return false;
  if (!SoanDe.soNguyen(obj.m2, limit.m2min, limit.m2max)) return false;
  return (obj.h1 * 60 + obj.m1) <= (obj.h2 * 60 + obj.m2);
}""",
  viec="tính số phút của một tiết sinh hoạt",
  chi="Tiết sinh hoạt có giờ vào và giờ ra ghi trên bảng",
  quy="Đổi cả hai mốc sang phút rồi lấy mốc sau trừ mốc trước, mốc sau không đứng trước mốc đầu. Ví dụ từ 8 giờ 0 phút đến 9 giờ 10 phút là 70 phút.",
  muc="số phút từ mốc đầu đến mốc sau",
  yeu="Tính số phút từ h1 giờ m1 phút đến h2 giờ m2 phút.",
  buoc="Từ {h1} giờ {m1} đến {h2} giờ {m2} là {out} phút",
  y="Hiệu hai tổng phút. Ví dụ chọn mốc sau đứng sau mốc đầu.")

b(id="ngaythang", cat="ngaygio", level="tb", title="SỐ NGÀY TRONG THÁNG", tep="NGAYTHANG", io="hai", tra="so",
  nghia={"m": "tháng", "y": "năm"},
  src="""
def solve(m, y):
    if m == 2:
        if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):
            return 29
        return 28
    if m == 4 or m == 6 or m == 9 or m == 11:
        return 30
    return 31
""",
  sub40={"mmin": 1, "mmax": 12, "ymin": 2001, "ymax": 2030},
  sub60={"mmin": 1, "mmax": 12, "ymin": 1, "ymax": 3000},
  vd=[{"m": 2, "y": 2024}, {"m": 4, "y": 2023}],
  viec="xem tháng đó có bao nhiêu ngày",
  chi="Tờ lịch treo ở phòng truyền thống được lật đúng năm",
  quy="Tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày, tháng 4, 6, 9, 11 có 30 ngày, tháng 2 có 29 ngày khi năm nhuận và 28 ngày khi không. Năm nhuận chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100.",
  muc="số ngày của tháng m năm y",
  yeu="Cho biết tháng m của năm y có bao nhiêu ngày.",
  buoc="Tháng {m} năm {y} có {out} ngày",
  y="Lịch dương, năm nhuận theo quy tắc 4 và 100 và 400.")

b(id="ngayke", cat="ngaygio", level="tb", title="NGÀY KẾ TIẾP", tep="NGAYKE", io="ba", tra="nhieu",
  nghia={"d": "ngày", "m": "tháng", "y": "năm"},
  src="""
def solve(d, m, y):
    dai = 31
    if m == 2:
        if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):
            dai = 29
        else:
            dai = 28
    if m == 4 or m == 6 or m == 9 or m == 11:
        dai = 30
    d = d + 1
    if d > dai:
        d = 1
        m = m + 1
        if m > 12:
            m = 1
            y = y + 1
    return d, m, y
""",
  sub40={"dmin": 1, "dmax": 28, "mmin": 1, "mmax": 12, "ymin": 2020, "ymax": 2026},
  sub60={"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 1, "ymax": 2500},
  vd=[{"d": 15, "m": 8, "y": 2024}, {"d": 20, "m": 6, "y": 2023}],
  viec="ghi ngày hôm sau vào sổ trực",
  chi="Sổ trực nhật mở sẵn trang của ngày hôm nay",
  quy="Ngày hôm sau bằng ngày hiện tại cộng 1, sang tháng sau nếu hết ngày của tháng, và sang năm sau nếu đang cuối tháng 12. Ví dụ ngày 28 tháng 2 năm không nhuận thì hôm sau là ngày 1 tháng 3.",
  muc="ngày, tháng và năm của ngày hôm sau",
  yeu="Cho một ngày hợp lệ. In ngày, tháng, năm của ngày kế tiếp.",
  ra="In ra ba số trên một dòng, cách nhau bởi một dấu cách: ngày, tháng, năm.",
  buoc="Ngày {d} tháng {m} năm {y} có hôm sau là {out}",
  y="Cộng một ngày, sang tháng hoặc sang năm khi cần.",
  gen_js="""function (rng, limit) {
  var y = rng.int(limit.ymin, limit.ymax);
  var m = rng.int(limit.mmin, limit.mmax);
  var dai = SoanDe.ngayThang(m, y);
  var hi = limit.dmax < dai ? limit.dmax : dai;
  var lo = limit.dmin;
  if (lo > hi) lo = 1;
  return { d: rng.int(lo, hi), m: m, y: y };
}""",
  check_js="""function (obj, limit) {
  if (!SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax)) return false;
  if (!SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax)) return false;
  if (!SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax)) return false;
  return obj.d <= SoanDe.ngayThang(obj.m, obj.y);
}""")

b(id="hopngay", cat="ngaygio", level="tb", title="NGÀY HỢP LỆ", tep="HOPNGAY", io="ba", tra="yn",
  nghia={"d": "ngày", "m": "tháng", "y": "năm"},
  src="""
def solve(d, m, y):
    if m < 1 or m > 12 or d < 1:
        return False
    dai = 31
    if m == 2:
        if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):
            dai = 29
        else:
            dai = 28
    if m == 4 or m == 6 or m == 9 or m == 11:
        dai = 30
    if d <= dai:
        return True
    return False
""",
  sub40={"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 2020, "ymax": 2026},
  sub60={"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 1, "ymax": 3000},
  vd=[{"d": 15, "m": 8, "y": 2024}, {"d": 30, "m": 2, "y": 2023}],
  viec="soát các ngày ghi trong sổ xem có tồn tại",
  chi="Một vài dòng trong sổ bị ghi nhầm ngày",
  quy="Ngày hợp lệ khi tháng từ 1 đến 12 và ngày không vượt quá số ngày của tháng đó, kể cả năm nhuận. Ví dụ ngày 31 tháng 4 không tồn tại, còn ngày 29 tháng 2 năm 2024 thì có.",
  muc="YES nếu ngày đó tồn tại, NO nếu không tồn tại",
  yeu="Cho biết bộ ba ngày, tháng, năm có phải một ngày có thật hay không.",
  ra="In ra YES nếu ngày tồn tại, in ra NO nếu không tồn tại.",
  buoc="Xét ngày {d} tháng {m} năm {y} thì kết luận là {out}",
  y="So ngày với độ dài tháng, có xét năm nhuận.")

b(id="ngaynam", cat="ngaygio", level="nc", title="NGÀY THỨ MẤY", tep="NGAYNAM", io="ba", tra="so",
  nghia={"d": "ngày", "m": "tháng", "y": "năm"},
  src="""
def solve(d, m, y):
    t = 0
    i = 1
    while i < m:
        dai = 31
        if i == 2:
            if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):
                dai = 29
            else:
                dai = 28
        if i == 4 or i == 6 or i == 9 or i == 11:
            dai = 30
        t = t + dai
        i = i + 1
    return t + d
""",
  sub40={"dmin": 1, "dmax": 28, "mmin": 1, "mmax": 12, "ymin": 2020, "ymax": 2026},
  sub60={"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 1, "ymax": 3000},
  vd=[{"d": 10, "m": 3, "y": 2023}, {"d": 15, "m": 5, "y": 2024}],
  viec="tính đây là ngày thứ bao nhiêu trong năm",
  chi="Lịch treo tường được tính từ ngày đầu năm",
  quy="Ngày 1 tháng 1 là ngày thứ 1 trong năm, cộng đủ số ngày của các tháng đứng trước rồi cộng ngày đang xét. Ví dụ ngày 1 tháng 3 của năm không nhuận là ngày thứ 60.",
  muc="số thứ tự của ngày trong năm",
  yeu="Với một ngày hợp lệ, tính đó là ngày thứ bao nhiêu kể từ đầu năm.",
  buoc="Ngày {d} tháng {m} năm {y} là ngày thứ {out} trong năm",
  y="Cộng độ dài các tháng trước rồi cộng d.",
  gen_js="""function (rng, limit) {
  var y = rng.int(limit.ymin, limit.ymax);
  var m = rng.int(limit.mmin, limit.mmax);
  var dai = SoanDe.ngayThang(m, y);
  var hi = limit.dmax < dai ? limit.dmax : dai;
  var lo = limit.dmin;
  if (lo > hi) lo = 1;
  return { d: rng.int(lo, hi), m: m, y: y };
}""",
  check_js="""function (obj, limit) {
  if (!SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax)) return false;
  if (!SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax)) return false;
  if (!SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax)) return false;
  return obj.d <= SoanDe.ngayThang(obj.m, obj.y);
}""")

b(id="congngay", cat="ngaygio", level="nc", title="THÊM NGÀY", tep="CONGNGAY", io="bon", tra="nhieu",
  nghia={"d": "ngày xuất phát", "m": "tháng xuất phát", "y": "năm xuất phát", "k": "số ngày cần thêm"},
  src="""
def solve(d, m, y, k):
    i = 0
    while i < k:
        dai = 31
        if m == 2:
            if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):
                dai = 29
            else:
                dai = 28
        if m == 4 or m == 6 or m == 9 or m == 11:
            dai = 30
        d = d + 1
        if d > dai:
            d = 1
            m = m + 1
            if m > 12:
                m = 1
                y = y + 1
        i = i + 1
    return d, m, y
""",
  sub40={"dmin": 1, "dmax": 28, "mmin": 1, "mmax": 12, "ymin": 2020, "ymax": 2026, "kmin": 1, "kmax": 20},
  sub60={"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 2000, "ymax": 2035, "kmin": 1, "kmax": 1000000},
  vd=[{"d": 10, "m": 3, "y": 2024, "k": 5}, {"d": 20, "m": 6, "y": 2023, "k": 12}],
  viec="tính ngày kết thúc sau một chuyến đi dài",
  chi="Lịch trình ghi rõ ngày xuất phát và số ngày đi",
  quy="Từ ngày xuất phát, lần lượt sang ngày hôm sau đúng k lần, có sang tháng và sang năm khi cần. Ví dụ ngày 28 tháng 2 năm 2023 thêm 1 ngày thì đến ngày 1 tháng 3 năm 2023.",
  muc="ngày, tháng và năm sau khi thêm k ngày",
  yeu="Cho một ngày hợp lệ và số ngày k. In ngày, tháng, năm sau khi cộng thêm k ngày.",
  ra="In ra ba số trên một dòng, cách nhau bởi một dấu cách: ngày, tháng, năm.",
  buoc="Từ ngày {d} tháng {m} năm {y} thêm {k} ngày thì đến {out}",
  y="Lặp k lần sang ngày kế. Subtest lớn vẫn kịp vì k không quá một triệu.",
  gen_js="""function (rng, limit) {
  var y = rng.int(limit.ymin, limit.ymax);
  var m = rng.int(limit.mmin, limit.mmax);
  var dai = SoanDe.ngayThang(m, y);
  var hi = limit.dmax < dai ? limit.dmax : dai;
  var lo = limit.dmin;
  if (lo > hi) lo = 1;
  return { d: rng.int(lo, hi), m: m, y: y, k: rng.int(limit.kmin, limit.kmax) };
}""",
  check_js="""function (obj, limit) {
  if (!SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax)) return false;
  if (!SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax)) return false;
  if (!SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  return obj.d <= SoanDe.ngayThang(obj.m, obj.y);
}""")
