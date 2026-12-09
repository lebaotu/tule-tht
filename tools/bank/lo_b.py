"""Dãy số, xâu, đếm, mô phỏng — mỗi bài một thuật toán."""

def S(text):
    lines = text.strip("\n").split("\n")
    pad = min(len(x) - len(x.lstrip(" ")) for x in lines if x.strip())
    return "\n".join(x[pad:] if x.strip() else "" for x in lines) + "\n"

BAI = []

def b(**kw):
    kw["src"] = S(kw["src"])
    BAI.append(kw)

# --- Dãy số ---
b(id="tongds", cat="dayso", level="de", title="TỔNG DÃY SỐ", tep="TONGDS", io="day", tra="so",
  nghia={"n": "số lượng số", "a": "các số cần cộng"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        s = s + a[i]
        i = i + 1
    return s
""",
  sub40={"nmin": 1, "nmax": 30, "amin": 1, "amax": 100},
  sub60={"nmin": 1, "nmax": 100000, "amin": 1, "amax": 1000000},
  vd=[{"n": 4, "a": [2, 5, 3, 4]}, {"n": 3, "a": [8, 1, 6]}],
  viec="cộng điểm các chặng chạy",
  chi="Mỗi bạn ghi một số điểm lên thẻ giấy",
  quy="Lấy hết các số trên dòng thứ hai, cộng từ trái sang phải, không bỏ một số nào. Ví dụ dãy 2 5 1 thì lấy 2 cộng 5 cộng 1 và được 8.",
  muc="tổng các số trong dãy",
  yeu="Tính tổng tất cả các số trong dãy.",
  buoc="Cộng các số {a} được {out}",
  y="Cộng lần lượt từng phần tử.")

b(id="lonnhat", cat="dayso", level="de", title="SỐ LỚN NHẤT", tep="LONNHAT", io="day", tra="so",
  nghia={"n": "số bạn dự thi", "a": "điểm của từng bạn"},
  src="""
def solve(n, a):
    m = a[0]
    i = 1
    while i < n:
        if a[i] > m:
            m = a[i]
        i = i + 1
    return m
""",
  sub40={"nmin": 1, "nmax": 30, "amin": 0, "amax": 100},
  sub60={"nmin": 1, "nmax": 100000, "amin": 0, "amax": 1000000},
  vd=[{"n": 4, "a": [3, 8, 2, 5]}, {"n": 3, "a": [4, 1, 7]}],
  viec="tìm điểm cao nhất buổi thi",
  chi="Các thẻ điểm được xếp thành một hàng",
  quy="Đi lần lượt từng số và chỉ giữ lại số nào lớn hơn số đang nhớ. Ví dụ dãy 3 8 2 thì số lớn nhất giữ lại là 8.",
  muc="số lớn nhất trong dãy",
  yeu="Tìm số lớn nhất trong dãy.",
  buoc="Trong dãy {a}, số lớn nhất là {out}",
  y="Duyệt một lượt, giữ giá trị lớn hơn.")

b(id="tangdan", cat="dayso", level="de", title="DÃY TĂNG", tep="TANGDAN", io="day", tra="yn",
  nghia={"n": "số mốc chiều cao", "a": "chiều cao từng mốc"},
  src="""
def solve(n, a):
    i = 1
    while i < n:
        if a[i] < a[i - 1]:
            return False
        i = i + 1
    return True
""",
  sub40={"nmin": 1, "nmax": 30, "amin": 1, "amax": 100},
  sub60={"nmin": 1, "nmax": 100000, "amin": 1, "amax": 1000000},
  vd=[{"n": 4, "a": [1, 3, 3, 8]}, {"n": 4, "a": [2, 5, 4, 9]}],
  viec="xem các mốc chiều cao có đi lên đều không",
  chi="Các mốc được cắm theo đúng thứ tự trong sân",
  quy="Dãy được gọi là đi lên nếu mỗi số đứng sau không nhỏ hơn số đứng ngay trước nó, cho phép hai số cạnh nhau bằng nhau. Ví dụ 1 3 3 là đi lên, còn 2 5 4 thì không.",
  muc="YES nếu dãy đi lên, NO nếu không",
  yeu="Cho biết dãy có đi lên theo quy tắc trên hay không.",
  buoc="Xét dãy {a} thì kết luận là {out}",
  y="So từng cặp cạnh nhau.")

b(id="demlon", cat="dayso", level="tb", title="ĐẾM SỐ LỚN", tep="DEMLON", io="dayk", tra="so",
  nghia={"n": "số quả cân", "k": "mốc cân cần vượt", "a": "khối lượng từng quả"},
  src="""
def solve(n, k, a):
    d = 0
    i = 0
    while i < n:
        if a[i] > k:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 30, "kmin": 1, "kmax": 50, "amin": 1, "amax": 100},
  sub60={"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  vd=[{"n": 5, "k": 3, "a": [1, 4, 3, 6, 2]}, {"n": 4, "k": 5, "a": [8, 5, 9, 6]}],
  viec="đếm những quả nặng hơn mốc",
  chi="Quả nào cũng đã được cân và ghi số",
  quy="Chỉ đếm những số lớn hơn đúng k, số bằng k thì không tính. Ví dụ với k bằng 3 và dãy 1 4 3 6 thì có hai số 4 và 6.",
  muc="số lượng số lớn hơn k",
  yeu="Đếm có bao nhiêu số trong dãy lớn hơn k.",
  buoc="Với k = {k} và dãy {a}, có {out} số lớn hơn k",
  y="Đếm phần tử lớn hơn k.")

b(id="minmax", cat="dayso", level="tb", title="NHỎ VÀ LỚN", tep="MINMAX", io="day", tra="nhieu",
  nghia={"n": "số nhiệt độ đã đo", "a": "các nhiệt độ"},
  src="""
def solve(n, a):
    nho = a[0]
    lon = a[0]
    i = 1
    while i < n:
        if a[i] < nho:
            nho = a[i]
        if a[i] > lon:
            lon = a[i]
        i = i + 1
    return nho, lon
""",
  sub40={"nmin": 1, "nmax": 30, "amin": 0, "amax": 100},
  sub60={"nmin": 1, "nmax": 100000, "amin": 0, "amax": 1000000},
  vd=[{"n": 4, "a": [3, 8, 2, 5]}, {"n": 3, "a": [6, 6, 4]}],
  viec="ghi nhiệt độ thấp nhất và cao nhất",
  chi="Sổ đo được mở ở trang buổi sáng",
  quy="Đi một lượt qua cả dãy, nhớ số nhỏ nhất và số lớn nhất, rồi viết số nhỏ trước, số lớn sau. Ví dụ dãy 3 8 2 cho ra 2 8.",
  muc="số nhỏ nhất và số lớn nhất",
  yeu="Tìm số nhỏ nhất và số lớn nhất, in trên một dòng.",
  buoc="Dãy {a} có nhỏ nhất và lớn nhất là {out}",
  y="Một lượt vừa lấy min vừa lấy max.")

b(id="vitri", cat="dayso", level="tb", title="VỊ TRÍ ĐẦU", tep="VITRI", io="dayk", tra="so", cho_am=True,
  nghia={"n": "số ngăn tủ", "k": "số cần tìm", "a": "số ghi trên từng ngăn"},
  src="""
def solve(n, k, a):
    i = 0
    while i < n:
        if a[i] == k:
            return i + 1
        i = i + 1
    return -1
""",
  sub40={"nmin": 1, "nmax": 30, "kmin": 1, "kmax": 50, "amin": 1, "amax": 50},
  sub60={"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  vd=[{"n": 5, "k": 4, "a": [1, 4, 3, 4, 2]}, {"n": 4, "k": 7, "a": [7, 1, 2, 9]}],
  viec="tìm ngăn tủ đầu tiên ghi đúng số",
  chi="Các ngăn được đánh số từ 1 trở đi",
  quy="Dò từ trái sang phải và trả về vị trí đầu tiên có đúng số k, vị trí tính từ 1, còn nếu không có số k thì in -1. Ví dụ tìm 4 trong dãy 1 4 3 thì ra vị trí 2.",
  muc="vị trí đầu tiên của k, hoặc -1 nếu không có",
  yeu="Tìm vị trí đầu tiên của k trong dãy. In -1 nếu không thấy.",
  buoc="Tìm {k} trong dãy {a} được vị trí {out}",
  y="Dò từ trái, trả chỉ số 1-based hoặc -1.")

b(id="nghich", cat="dayso", level="nc", title="CẶP NGHỊCH", tep="NGHICH", io="day", tra="so",
  nghia={"n": "số học sinh xếp hàng", "a": "chiều cao từ trái sang"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[i] > a[j]:
                d = d + 1
            j = j + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 2, "nmax": 40, "amin": 1, "amax": 100},
  sub60={"nmin": 2, "nmax": 800, "amin": 1, "amax": 1000000},
  vd=[{"n": 4, "a": [2, 1, 4, 3]}, {"n": 3, "a": [3, 2, 1]}],
  viec="đếm các cặp bạn đứng ngược chiều cao",
  chi="Hàng được xếp từ trái sang phải",
  quy="Một cặp nghịch là hai vị trí i đứng trước j nhưng số ở i lại lớn hơn số ở j, hãy đếm mọi cặp như vậy. Ví dụ dãy 3 1 2 có hai cặp là 3 với 1 và 3 với 2.",
  muc="số cặp nghịch trong dãy",
  yeu="Đếm số cặp đứng trước mà lại cao hơn người đứng sau.",
  buoc="Dãy {a} có {out} cặp nghịch",
  y="Thử mọi cặp i < j.")

b(id="plat", cat="dayso", level="nc", title="DÃY BẰNG NHAU", tep="DAYBANG", io="day", tra="so",
  nghia={"n": "số viên đá", "a": "màu của từng viên, ghi bằng số"},
  src="""
def solve(n, a):
    dai = 1
    cur = 1
    i = 1
    while i < n:
        if a[i] == a[i - 1]:
            cur = cur + 1
            if cur > dai:
                dai = cur
        else:
            cur = 1
        i = i + 1
    return dai
""",
  sub40={"nmin": 1, "nmax": 40, "amin": 1, "amax": 20},
  sub60={"nmin": 1, "nmax": 100000, "amin": 1, "amax": 1000000},
  vd=[{"n": 6, "a": [1, 1, 1, 2, 2, 2]}, {"n": 5, "a": [4, 7, 7, 7, 7]}],
  viec="tìm đoạn đá cùng màu dài nhất",
  chi="Đá được xếp sát nhau thành một hàng",
  quy="Đoạn hợp lệ là một khúc các số đứng liền và bằng nhau, hãy tìm khúc dài nhất rồi in đúng độ dài của khúc đó. Ví dụ dãy 5 5 5 1 1 có đoạn dài nhất là 3.",
  muc="độ dài đoạn số bằng nhau dài nhất",
  yeu="Tìm độ dài lớn nhất của một đoạn các số liên tiếp bằng nhau.",
  buoc="Dãy {a} có đoạn bằng nhau dài nhất là {out}",
  y="Nhớ độ dài khúc đang chạy.")

# --- Xâu ---
b(id="daoxau", cat="xau", level="de", title="ĐẢO XÂU", tep="DAOXAU", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường cần đọc ngược"},
  src="""
def solve(s):
    t = ""
    i = len(s) - 1
    while i >= 0:
        t = t + s[i]
        i = i - 1
    return t
""",
  sub40={"lmin": 1, "lmax": 30},
  sub60={"lmin": 1, "lmax": 2000},
  vd=[{"s": "chao"}, {"s": "hocsinh"}],
  viec="đọc lại dòng chữ từ phải sang trái",
  chi="Dòng chữ được viết trên một băng giấy",
  quy="Viết lại từng ký tự từ ký tự cuối cùng về phía ký tự đầu, giữ nguyên từng chữ và không chèn thêm dấu cách nào. Ví dụ xâu hoc được đọc ngược thành coh.",
  muc="xâu đọc ngược",
  yeu="Đảo thứ tự các ký tự của xâu rồi in xâu mới.",
  buoc="Đảo xâu đã cho được {out}",
  y="Ghép ký tự từ cuối về đầu.")

b(id="demchaa", cat="xau", level="de", title="ĐẾM CHỮ A", tep="DEMCHUA", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    d = 0
    i = 0
    while i < len(s):
        if s[i] == "a":
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 1, "lmax": 40},
  sub60={"lmin": 1, "lmax": 2000},
  vd=[{"s": "banana"}, {"s": "mai"}],
  viec="đếm chữ a trên băng rôn",
  chi="Băng rôn chỉ gồm chữ thường, không dấu cách",
  quy="Đi từ trái sang phải và cộng thêm một mỗi lần gặp đúng chữ a, mọi chữ khác đều bỏ qua không đếm. Ví dụ xâu mama có đúng hai chữ a nằm cách nhau.",
  muc="số lần chữ a xuất hiện",
  yeu="Đếm số ký tự a trong xâu.",
  buoc="Đếm chữ a trong xâu đã cho được {out}",
  y="Đếm ký tự bằng a.")

b(id="daucuoi", cat="xau", level="de", title="ĐẦU VÀ CUỐI", tep="DAUCUOI", io="xau", tra="yn",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    if s[0] == s[len(s) - 1]:
        return True
    return False
""",
  sub40={"lmin": 1, "lmax": 40},
  sub60={"lmin": 1, "lmax": 2000},
  vd=[{"s": "aba"}, {"s": "hoc"}],
  viec="so chữ đầu và chữ cuối của mật hiệu",
  chi="Mỗi tổ nhận một mật hiệu viết thường",
  quy="Chỉ cần nhìn ký tự đầu tiên và ký tự cuối cùng: nếu hai ký tự đó giống nhau thì in YES, nếu khác nhau thì in NO. Ví dụ xâu level có chữ đầu và chữ cuối đều là l nên là YES.",
  muc="YES nếu ký tự đầu trùng ký tự cuối, nếu không thì NO",
  yeu="Cho biết ký tự đầu và ký tự cuối của xâu có giống nhau không.",
  buoc="Xét xâu đã cho thì kết luận là {out}",
  y="So ký tự đầu với ký tự cuối.")

b(id="doixung", cat="xau", level="tb", title="XÂU ĐỐI XỨNG", tep="DOIXUNG", io="xau", tra="yn",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    i = 0
    j = len(s) - 1
    while i < j:
        if s[i] != s[j]:
            return False
        i = i + 1
        j = j - 1
    return True
""",
  sub40={"lmin": 1, "lmax": 40},
  sub60={"lmin": 1, "lmax": 2000},
  vd=[{"s": "radar"}, {"s": "hocba"}],
  viec="kiểm tra mật hiệu đọc xuôi ngược như nhau",
  chi="Mật hiệu được viết trên một hàng chữ",
  quy="Xâu đối xứng khi ký tự thứ nhất trùng ký tự cuối, ký tự thứ hai trùng ký tự áp cuối, và cứ thế vào giữa. Ví dụ aba là đối xứng, còn abc thì không.",
  muc="YES nếu xâu đối xứng, NO nếu không",
  yeu="Cho biết xâu có đọc xuôi và đọc ngược giống nhau hay không.",
  buoc="So hai đầu xâu đã cho thì kết luận là {out}",
  y="Hai con trỏ từ hai đầu.")

b(id="demtu", cat="xau", level="tb", title="ĐẾM TIẾNG", tep="DEMTU", io="xau", tra="so",
  nghia={"s": "câu chữ thường, các tiếng cách nhau bởi dấu cách"},
  alpha="abcdefghijklmnopqrstuvwxyz ",
  src="""
def solve(s):
    d = 0
    i = 0
    trong = 0
    while i < len(s):
        if s[i] == " ":
            trong = 0
        else:
            if trong == 0:
                d = d + 1
                trong = 1
        i = i + 1
    return d
""",
  sub40={"lmin": 1, "lmax": 50},
  sub60={"lmin": 1, "lmax": 2000},
  vd=[{"s": "chao ban"}, {"s": "lop hoc tin"}],
  viec="đếm số tiếng trên dòng khẩu hiệu",
  chi="Khẩu hiệu viết thường, tiếng cách nhau bằng dấu cách",
  quy="Một tiếng là một khúc chữ liên tiếp không chứa dấu cách, và nhiều dấu cách đứng liền nhau vẫn chỉ là một khoảng ngăn. Ví dụ dòng ma ma co có đúng ba tiếng.",
  muc="số tiếng trong dòng",
  yeu="Đếm có bao nhiêu tiếng trong xâu.",
  buoc="Tách các tiếng trong dòng đã cho được {out} tiếng",
  y="Đếm cụm ký tự không phải dấu cách.")

b(id="lapky", cat="xau", level="tb", title="LẶP KÝ TỰ", tep="LAPKY", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        t = t + s[i] + s[i]
        i = i + 1
    return t
""",
  sub40={"lmin": 1, "lmax": 20},
  sub60={"lmin": 1, "lmax": 1000},
  vd=[{"s": "ab"}, {"s": "xyz"}],
  viec="viết mỗi chữ trên biển thành hai lần",
  chi="Biển gỗ chỉ còn một dòng chữ thường",
  quy="Với mỗi ký tự, viết ký tự đó hai lần liền nhau rồi mới sang ký tự sau, giữ đúng thứ tự cũ. Ví dụ xâu ma trở thành mmaa.",
  muc="xâu sau khi nhân đôi từng ký tự",
  yeu="In xâu mới trong đó mỗi ký tự được viết hai lần.",
  buoc="Nhân đôi từng ký tự của xâu đã cho được {out}",
  y="Nối mỗi ký tự với chính nó.")

b(id="demcum", cat="xau", level="nc", title="ĐẾM CỤM", tep="DEMCUM", io="xau", tra="so",
  nghia={"s": "xâu chữ thường"},
  src="""
def solve(s):
    d = 1
    i = 1
    while i < len(s):
        if s[i] != s[i - 1]:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"lmin": 1, "lmax": 40},
  sub60={"lmin": 1, "lmax": 2000},
  vd=[{"s": "aabbb"}, {"s": "abcda"}],
  viec="đếm các cụm chữ giống nhau nằm liền",
  chi="Dây đèn được ghi bằng một xâu chữ",
  quy="Một cụm là khúc dài nhất gồm toàn ký tự giống nhau, hết cụm này mà gặp ký tự khác thì bắt đầu cụm mới. Ví dụ aab có hai cụm, còn ccc chỉ có một cụm.",
  muc="số cụm ký tự giống nhau liên tiếp",
  yeu="Đếm số cụm ký tự giống nhau nằm liền nhau.",
  buoc="Chia xâu đã cho thành các cụm được {out} cụm",
  y="Tăng đếm mỗi khi ký tự đổi.")

b(id="nenxau", cat="xau", level="nc", title="NÉN XÂU", tep="NENXAU", io="xau", tra="xau",
  nghia={"s": "xâu chữ thường cần nén"},
  src="""
def solve(s):
    t = ""
    i = 0
    while i < len(s):
        c = s[i]
        d = 0
        while i < len(s) and s[i] == c:
            d = d + 1
            i = i + 1
        t = t + c + str(d)
    return t
""",
  sub40={"lmin": 1, "lmax": 40},
  sub60={"lmin": 1, "lmax": 2000},
  vd=[{"s": "aabbb"}, {"s": "cc"}],
  viec="ghi gọn từng cụm chữ trên dây đèn",
  chi="Dây đèn được mô tả bằng một xâu chữ thường",
  quy="Mỗi cụm chữ giống nhau được ghi bằng chính chữ đó rồi đến số lần xuất hiện liền nhau, không có dấu cách. Ví dụ xâu aabc được nén thành a2b1c1.",
  muc="xâu đã nén theo từng cụm",
  yeu="Nén xâu bằng cách ghi mỗi cụm ký tự giống nhau cùng với số lần.",
  buoc="Nén xâu đã cho được {out}",
  y="Gom ký tự lặp và ghi số lần.")

# --- Đếm ---
b(id="demchan", cat="dem", level="de", title="ĐẾM SỐ CHẴN", tep="DEMCHAN", io="mot", tra="so",
  nghia={"n": "mốc cuối của dãy số"},
  src="""
def solve(n):
    d = 0
    i = 1
    while i <= n:
        if i % 2 == 0:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 100},
  sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 7}, {"n": 10}],
  viec="đếm số áo chẵn từ 1 đến n",
  chi="Áo được đánh số liên tiếp bắt đầu từ 1",
  quy="Xét mọi số nguyên từ 1 đến n và chỉ đếm những số chia hết cho 2. Ví dụ đến 6 thì các số 2, 4 và 6 được đếm, tất cả là 3 số.",
  muc="số lượng số chẵn từ 1 đến n",
  yeu="Đếm có bao nhiêu số chẵn trong các số từ 1 đến n.",
  buoc="Từ 1 đến {n} có {out} số chẵn",
  y="Đếm i chẵn trong đoạn 1 đến n.")

b(id="chandle", cat="dem", level="de", title="CHẴN VÀ LẺ", tep="CHANDLE", io="mot", tra="nhieu",
  nghia={"n": "số áo cuối cùng"},
  src="""
def solve(n):
    c = 0
    d = 0
    i = 1
    while i <= n:
        if i % 2 == 0:
            c = c + 1
        else:
            d = d + 1
        i = i + 1
    return c, d
""",
  sub40={"nmin": 1, "nmax": 100},
  sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 7}, {"n": 4}],
  viec="đếm riêng áo chẵn và áo lẻ",
  chi="Tủ áo được đánh số từ 1 đến n",
  quy="Đếm số chẵn vào nhóm một, số lẻ vào nhóm hai, rồi in số lượng nhóm chẵn trước và nhóm lẻ sau. Ví dụ đến 5 thì có 2 số chẵn và 3 số lẻ.",
  muc="số lượng số chẵn và số lượng số lẻ",
  yeu="Đếm số chẵn và số lẻ từ 1 đến n, in hai số trên một dòng.",
  buoc="Từ 1 đến {n} có số chẵn và số lẻ là {out}",
  y="Một lượt đếm, tách chẵn và lẻ.")

b(id="tongchan", cat="dem", level="de", title="TỔNG SỐ CHẴN", tep="TONGCHAN", io="mot", tra="so",
  nghia={"n": "mốc cuối"},
  src="""
def solve(n):
    s = 0
    i = 1
    while i <= n:
        if i % 2 == 0:
            s = s + i
        i = i + 1
    return s
""",
  sub40={"nmin": 2, "nmax": 100},
  sub60={"nmin": 2, "nmax": 1000000},
  vd=[{"n": 7}, {"n": 8}],
  viec="cộng các số áo chẵn",
  chi="Chỉ những áo mang số chẵn mới được tính điểm",
  quy="Cộng mọi số chẵn từ 2 cho đến số chẵn lớn nhất không vượt quá n. Ví dụ n bằng 6 thì cộng 2 với 4 với 6 và được 12.",
  muc="tổng các số chẵn từ 1 đến n",
  yeu="Tính tổng mọi số chẵn không vượt quá n.",
  buoc="Cộng các số chẵn không quá {n} được {out}",
  y="Nhảy bước 2 và cộng.")

b(id="demkhac", cat="dem", level="tb", title="ĐẾM KHÁC NHAU", tep="DEMKHAC", io="day", tra="so",
  nghia={"n": "số thẻ", "a": "số ghi trên thẻ"},
  src="""
def solve(n, a):
    d = 0
    i = 0
    while i < n:
        j = 0
        moi = 1
        while j < i:
            if a[j] == a[i]:
                moi = 0
            j = j + 1
        d = d + moi
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 40, "amin": 1, "amax": 50},
  sub60={"nmin": 1, "nmax": 800, "amin": 1, "amax": 1000000},
  vd=[{"n": 4, "a": [5, 1, 5, 2]}, {"n": 6, "a": [7, 7, 8, 8, 9, 1]}],
  viec="đếm có bao nhiêu loại thẻ khác nhau",
  chi="Thẻ được trải thành một hàng trên bàn",
  quy="Hai thẻ ghi cùng một số chỉ tính là một loại, hãy đếm xem có bao nhiêu loại khác nhau trong cả hàng thẻ. Ví dụ dãy 2 2 5 có hai loại là 2 và 5.",
  muc="số giá trị khác nhau trong dãy",
  yeu="Đếm có bao nhiêu số khác nhau xuất hiện trong dãy.",
  buoc="Dãy {a} có {out} giá trị khác nhau",
  y="Với mỗi vị trí, xem đã gặp trước đó chưa.")

b(id="cotrung", cat="dem", level="tb", title="CÓ TRÙNG", tep="COTRUNG", io="day", tra="yn",
  nghia={"n": "số vé", "a": "mã trên từng vé"},
  src="""
def solve(n, a):
    i = 0
    while i < n:
        j = i + 1
        while j < n:
            if a[i] == a[j]:
                return True
            j = j + 1
        i = i + 1
    return False
""",
  sub40={"nmin": 1, "nmax": 40, "amin": 1, "amax": 50},
  sub60={"nmin": 1, "nmax": 800, "amin": 1, "amax": 1000000},
  vd=[{"n": 4, "a": [1, 2, 3, 2]}, {"n": 4, "a": [1, 2, 3, 4]}],
  viec="xem có hai vé cùng mã hay không",
  chi="Vé được xếp ngửa trên bàn giám thị",
  quy="Nếu có ít nhất hai vé ghi cùng một số thì in YES, còn nếu mọi số đều khác nhau thì in NO. Ví dụ dãy 4 1 4 là YES vì số 4 xuất hiện hai lần.",
  muc="YES nếu có số bị lặp, NO nếu mọi số khác nhau",
  yeu="Cho biết trong dãy có hai số bằng nhau hay không.",
  buoc="Xét dãy {a} thì kết luận là {out}",
  y="Tìm một cặp bằng nhau.")

b(id="dembang", cat="dem", level="tb", title="ĐẾM BẰNG K", tep="DEMBANG", io="dayk", tra="so",
  nghia={"n": "số bi", "k": "màu đang cần đếm", "a": "màu của từng viên bi"},
  src="""
def solve(n, k, a):
    d = 0
    i = 0
    while i < n:
        if a[i] == k:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 40, "kmin": 1, "kmax": 20, "amin": 1, "amax": 20},
  sub60={"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000},
  vd=[{"n": 5, "k": 4, "a": [4, 1, 4, 4, 2]}, {"n": 4, "k": 5, "a": [5, 5, 1, 8]}],
  viec="đếm bi đúng màu k",
  chi="Mỗi viên bi mang một số màu",
  quy="Chỉ đếm những viên bi có số đúng bằng k, viên lớn hơn hoặc nhỏ hơn k đều bỏ qua không tính. Ví dụ khi k bằng 2 và dãy là 2 5 2 thì đếm được đúng 2 viên.",
  muc="số lần k xuất hiện",
  yeu="Đếm có bao nhiêu số trong dãy bằng đúng k.",
  buoc="Với k = {k} và dãy {a}, đếm được {out}",
  y="Đếm phần tử bằng k.")

b(id="tansuat", cat="dem", level="nc", title="GẶP NHIỀU NHẤT", tep="TANSUAT", io="day", tra="so",
  nghia={"n": "số phiếu", "a": "số trên từng phiếu"},
  src="""
def solve(n, a):
    best = 0
    i = 0
    while i < n:
        d = 0
        j = 0
        while j < n:
            if a[j] == a[i]:
                d = d + 1
            j = j + 1
        if d > best:
            best = d
        i = i + 1
    return best
""",
  sub40={"nmin": 1, "nmax": 40, "amin": 1, "amax": 30},
  sub60={"nmin": 1, "nmax": 800, "amin": 1, "amax": 1000000},
  vd=[{"n": 5, "a": [1, 1, 1, 2, 2]}, {"n": 6, "a": [4, 4, 5, 5, 5, 5]}],
  viec="xem một số được bầu nhiều nhất bao nhiêu phiếu",
  chi="Mỗi phiếu ghi một số ứng viên",
  quy="Đếm số lần xuất hiện của từng giá trị rồi lấy số lần lớn nhất, không cần in ra giá trị đó. Ví dụ dãy 7 7 8 7 có số lần lớn nhất là 3.",
  muc="số lần xuất hiện nhiều nhất của một giá trị",
  yeu="Tìm số lần xuất hiện lớn nhất của một số trong dãy.",
  buoc="Dãy {a} có một giá trị lặp nhiều nhất {out} lần",
  y="Với mỗi giá trị, đếm tần suất rồi lấy max.")

b(id="dinhday", cat="dem", level="nc", title="ĐỈNH TRONG DÃY", tep="DINHDAY", io="day", tra="so",
  nghia={"n": "số cột", "a": "chiều cao từng cột"},
  src="""
def solve(n, a):
    d = 0
    i = 1
    while i + 1 < n:
        if a[i] > a[i - 1] and a[i] > a[i + 1]:
            d = d + 1
        i = i + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 40, "amin": 1, "amax": 100},
  sub60={"nmin": 1, "nmax": 100000, "amin": 1, "amax": 1000000},
  vd=[{"n": 5, "a": [1, 3, 1, 4, 1]}, {"n": 7, "a": [1, 4, 2, 6, 5, 8, 1]}],
  viec="đếm các cột cao hơn cả hai cột bên",
  chi="Các cột đứng sát nhau theo một hàng",
  quy="Một đỉnh là cột không nằm ở hai đầu và cao hơn cả cột ngay bên trái lẫn cột ngay bên phải, hãy đếm số đỉnh. Ví dụ dãy 1 5 1 có đúng một đỉnh là số 5.",
  muc="số đỉnh trong dãy",
  yeu="Đếm số vị trí cao hơn cả hai vị trí kề nó.",
  buoc="Dãy {a} có {out} đỉnh",
  y="Xét các vị trí không phải hai đầu.")

# --- Mô phỏng ---
b(id="vongtron", cat="mophong", level="de", title="ĐI VÒNG", tep="VONGTRON", io="ba", tra="so",
  nghia={"n": "số mốc trên vòng", "s": "mốc xuất phát", "k": "số bước cần đi"},
  src="""
def solve(n, s, k):
    p = s
    i = 0
    while i < k:
        p = p + 1
        if p > n:
            p = 1
        i = i + 1
    return p
""",
  sub40={"nmin": 2, "nmax": 30, "smin": 1, "smax": 30, "kmin": 1, "kmax": 100},
  sub60={"nmin": 2, "nmax": 1000000, "smin": 1, "smax": 1000000, "kmin": 1, "kmax": 1000000},
  vd=[{"n": 5, "s": 2, "k": 3}, {"n": 8, "s": 7, "k": 4}],
  viec="đi tiếp trên vòng mốc quanh sân",
  chi="Các mốc đánh số từ 1 đến n theo chiều kim đồng hồ",
  quy="Mỗi bước nhảy sang mốc kế tiếp, hết mốc n thì quay về mốc 1, xuất phát ở mốc s rồi đi đúng k bước. Ví dụ n bằng 4, xuất phát ở 3, đi 2 bước thì qua 4 rồi về 1.",
  muc="mốc dừng lại sau k bước",
  yeu="Tính mốc đến được sau khi đi k bước trên vòng.",
  buoc="Từ mốc {s} trên vòng {n} mốc, đi {k} bước thì đến {out}",
  y="Mỗi bước tăng 1, quá n thì về 1.",
  gen_js="""function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var s = rng.int(1, n);
  var k = rng.int(limit.kmin, limit.kmax);
  return { n: n, s: s, k: k };
}""",
  check_js="""function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!SoanDe.soNguyen(obj.s, 1, obj.n)) return false;
  return true;
}""")

b(id="gapdoi", cat="mophong", level="de", title="GẤP ĐÔI", tep="GAPDOI", io="hai", tra="so",
  nghia={"x": "số tem ban đầu", "m": "số tem cần đạt"},
  src="""
def solve(x, m):
    d = 0
    while x < m:
        x = x * 2
        d = d + 1
    return d
""",
  sub40={"xmin": 1, "xmax": 100, "mmin": 2, "mmax": 1000},
  sub60={"xmin": 1, "xmax": 1000000, "mmin": 2, "mmax": 1000000},
  vd=[{"x": 3, "m": 20}, {"x": 3, "m": 10}],
  viec="gấp đôi số tem cho đến khi đủ",
  chi="Hộp tem đang có ít hơn mức cần",
  quy="Mỗi lượt số tem trong hộp được nhân đôi, hãy đếm cần bao nhiêu lượt để số tem không còn nhỏ hơn m. Ví dụ từ 2 gấp đôi đến khi đủ 9 thì qua 4, rồi 8, rồi 16, hết 3 lượt.",
  muc="số lượt gấp đôi",
  yeu="Đếm số lần nhân đôi x cho đến khi x không nhỏ hơn m.",
  buoc="Từ {x} gấp đôi cho đến khi không nhỏ hơn {m} thì mất {out} lượt",
  y="Nhân 2 cho đến khi đủ.",
  gen_js="""function (rng, limit) {
  var m = rng.int(limit.mmin, limit.mmax);
  var hi = m - 1;
  if (hi > limit.xmax) hi = limit.xmax;
  var lo = limit.xmin;
  if (lo > hi) lo = hi;
  return { x: rng.int(lo, hi), m: m };
}""",
  check_js="""function (obj, limit) {
  if (!SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax)) return false;
  if (!SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax)) return false;
  return obj.x < obj.m;
}""")

b(id="phanle", cat="mophong", level="de", title="PHẦN LẺ", tep="PHANLE", io="mot", tra="so",
  nghia={"n": "số bi ban đầu"},
  src="""
def solve(n):
    while n % 2 == 0:
        n = n // 2
    return n
""",
  sub40={"nmin": 1, "nmax": 200},
  sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 36}, {"n": 20}],
  viec="chia đôi hộp bi cho đến khi còn lẻ",
  chi="Hộp bi chỉ được tách khi số bi còn chẵn",
  quy="Chừng nào số bi còn chia hết cho 2 thì chia đôi và chỉ giữ một nửa, dừng khi số bi trở thành số lẻ rồi in số đó. Ví dụ 12 chia đôi còn 6, rồi còn 3, nên kết quả là 3.",
  muc="số lẻ còn lại",
  yeu="Chia đôi n cho đến khi ra số lẻ rồi in số lẻ đó.",
  buoc="Chia đôi {n} cho đến khi lẻ thì còn {out}",
  y="Chia hết cho 2 thì chia đôi.")

b(id="xepchong", cat="mophong", level="tb", title="XẾP CHỒNG", tep="XEPCHONG", io="day", tra="so",
  nghia={"n": "số thao tác", "a": "loại thao tác, 1 là đặt thêm, 2 là lấy bớt"},
  src="""
def solve(n, a):
    s = 0
    i = 0
    while i < n:
        if a[i] == 1:
            s = s + 1
        else:
            if s > 0:
                s = s - 1
        i = i + 1
    return s
""",
  sub40={"nmin": 1, "nmax": 40, "amin": 1, "amax": 2},
  sub60={"nmin": 1, "nmax": 100000, "amin": 1, "amax": 2},
  vd=[{"n": 4, "a": [1, 1, 2, 1]}, {"n": 5, "a": [1, 1, 1, 1, 2]}],
  viec="xếp sách lên chồng rồi thỉnh thoảng lấy ra",
  chi="Số 1 nghĩa là đặt thêm một quyển, số 2 nghĩa là lấy bớt một quyển",
  quy="Bắt đầu từ chồng trống, gặp 1 thì thêm một quyển, gặp 2 thì lấy ra một quyển nếu chồng còn sách, còn chồng trống thì bỏ qua. Ví dụ dãy 1 1 2 để lại đúng 1 quyển.",
  muc="số sách còn trên chồng",
  yeu="Mô phỏng các thao tác và in số sách còn lại.",
  buoc="Làm các thao tác {a} thì còn {out} quyển",
  y="Cộng 1 khi đặt, trừ 1 khi lấy nếu còn sách.")

b(id="buoctoi", cat="mophong", level="tb", title="BƯỚC TỚI MỐC", tep="BUOCTOI", io="ba", tra="yn",
  nghia={"t": "mốc cần đứng đúng", "a": "độ dài bước loại một", "b": "độ dài bước loại hai"},
  src="""
def solve(t, a, b):
    i = 0
    while i * a <= t:
        du = t - i * a
        if du % b == 0:
            return True
        i = i + 1
    return False
""",
  sub40={"tmin": 1, "tmax": 200, "amin": 1, "amax": 30, "bmin": 1, "bmax": 30},
  sub60={"tmin": 1, "tmax": 1000000, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000},
  vd=[{"t": 11, "a": 3, "b": 5}, {"t": 7, "a": 3, "b": 5}],
  viec="xem có ghép được bước chân tới đúng vạch không",
  chi="Chỉ được dùng hai loại bước, mỗi loại dùng bao nhiêu lần cũng được",
  quy="Được đi một số lần bước dài a và một số lần bước dài b, kể cả khi không dùng một loại, hỏi có cách nào để tổng độ dài đúng bằng t hay không. Ví dụ a bằng 2, b bằng 4 và t bằng 6 thì đi được.",
  muc="YES nếu ghép được đúng t, NO nếu không",
  yeu="Cho biết có ghép các bước a và b thành đúng độ dài t hay không.",
  buoc="Với t = {t}, a = {a} và b = {b}, kết luận là {out}",
  y="Thử số lần dùng bước a, phần còn lại chia cho b.")

b(id="naybong", cat="mophong", level="tb", title="NẢY BÓNG", tep="NAYBALL", io="hai", tra="so",
  nghia={"n": "số ô trên thước", "k": "số lần nảy"},
  src="""
def solve(n, k):
    p = 1
    huong = 1
    i = 0
    while i < k:
        if huong == 1:
            p = p + 1
        else:
            p = p - 1
        if p == n or p == 1:
            if huong == 1:
                huong = 0
            else:
                huong = 1
        i = i + 1
    return p
""",
  sub40={"nmin": 2, "nmax": 30, "kmin": 1, "kmax": 100},
  sub60={"nmin": 2, "nmax": 1000000, "kmin": 1, "kmax": 1000000},
  vd=[{"n": 4, "k": 5}, {"n": 5, "k": 3}],
  viec="theo dõi quả bóng nảy giữa hai đầu thước",
  chi="Thước có các ô từ 1 đến n, bóng bắt đầu ở ô 1 và đang đi tới",
  quy="Mỗi lần nảy bóng sang ô kế theo hướng hiện tại, và khi chạm ô 1 hoặc ô n thì lập tức đổi hướng cho lần nảy sau. Ví dụ thước 3 ô, nảy 3 lần thì đi 2, rồi 3, rồi 2.",
  muc="ô bóng đang đứng sau k lần nảy",
  yeu="Tìm ô của bóng sau đúng k lần nảy.",
  buoc="Trên thước {n} ô, sau {k} lần nảy bóng ở ô {out}",
  y="Đi tới hoặc lùi, chạm biên thì đổi hướng.")

b(id="vongloai", cat="mophong", level="nc", title="VÒNG LOẠI", tep="VONGLOAI", io="hai", tra="so",
  nghia={"n": "số bạn đứng vòng tròn", "m": "bước đếm để loại"},
  src="""
def solve(n, m):
    a = []
    i = 0
    while i < n:
        a.append(i + 1)
        i = i + 1
    pos = 0
    while len(a) > 1:
        pos = (pos + m - 1) % len(a)
        b = []
        j = 0
        while j < len(a):
            if j != pos:
                b.append(a[j])
            j = j + 1
        a = b
        if pos >= len(a):
            pos = 0
    return a[0]
""",
  sub40={"nmin": 2, "nmax": 20, "mmin": 1, "mmax": 12},
  sub60={"nmin": 2, "nmax": 2000, "mmin": 1, "mmax": 2000},
  vd=[{"n": 5, "m": 2}, {"n": 6, "m": 3}],
  viec="loại dần các bạn đứng thành vòng tròn",
  chi="Bạn được đánh số từ 1 đến n theo chiều quay",
  quy="Bắt đầu đếm từ bạn số 1, đếm đủ m bạn còn lại thì bạn đó ra khỏi vòng rồi đếm tiếp từ người kế bên, lặp lại cho đến khi còn một bạn. Ví dụ 5 bạn và đếm 2 thì lần lượt ra 2, 4, 1, 5 và còn bạn 3.",
  muc="số của bạn còn lại cuối cùng",
  yeu="Tìm số của bạn cuối cùng còn đứng trong vòng.",
  buoc="Với {n} bạn và bước đếm {m}, bạn còn lại là {out}",
  y="Mô phỏng vòng tròn, mỗi lượt xóa một người.")

b(id="collatz", cat="mophong", level="nc", title="RÚT VỀ MỘT", tep="RUTVE1", io="mot", tra="so",
  nghia={"n": "số bắt đầu"},
  src="""
def solve(n):
    d = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = n * 3 + 1
        d = d + 1
    return d
""",
  sub40={"nmin": 1, "nmax": 200},
  sub60={"nmin": 1, "nmax": 1000000},
  vd=[{"n": 6}, {"n": 7}],
  viec="biến số trên bảng cho đến khi còn 1",
  chi="Cô viết một số tự nhiên lên giữa bảng",
  quy="Nếu số đang chẵn thì chia hai, nếu số đang lẻ và khác 1 thì nhân ba rồi cộng một, rồi đếm số lần làm vậy cho đến khi số trở thành 1. Ví dụ bắt đầu từ 3 thì đi 10, 5, 16, 8, 4, 2, 1, hết 7 lần.",
  muc="số bước để về 1",
  yeu="Đếm số bước biến đổi cho đến khi n bằng 1.",
  buoc="Biến {n} về 1 thì mất {out} bước",
  y="Chẵn thì chia hai, lẻ thì nhân ba cộng một.")
