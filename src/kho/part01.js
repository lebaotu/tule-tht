/* Kho bài gốc, sinh bởi tools/sinh_kho.py */
SoanDe.dangKyBai({
  id: "tongday",
  cat: "sohoc",
  level: "de",
  rank: 1,
  title: "TỔNG DẢI HỘI",
  tep: "TONGDAI",
  story: "Chiều thứ sáu, sân trường Huỳnh Ngọc Huệ đông hơn thường lệ. Minh cùng lớp 3/1 đang phát dải hội theo đúng số thứ tự. Những dải đỏ nằm sẵn trong hộp gỗ trên bàn, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Bạn thứ nhất nhận 1 dải, bạn thứ hai nhận 2 dải, bạn thứ ba nhận 3 dải, rồi cứ tăng thêm một cho đến bạn thứ n. Ví dụ có 4 bạn thì lấy 1 cộng 2 cộng 3 cộng 4 được 10 dải. Hãy tính tổng số dải hội cần phát.",
  yeuCau: "Tính tổng số dải hội phát cho n bạn theo quy tắc trên.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số bạn được phát dải (1 ≤ n ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 30; 60% số test còn lại ứng với 1 ≤ n ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 30", limit: {"nmin": 1, "nmax": 30} },
    { percent: 60, note: "1 ≤ n ≤ 100000", limit: {"nmin": 1, "nmax": 100000} }
  ],
  examples: [
    { input: "8\n", output: "36", explain: "Dữ liệu vào là 8. Cộng lần lượt từ 1 đến 8 được 36. Kết quả cần in là 36." },
    { input: "6\n", output: "21", explain: "Dữ liệu vào là 6. Cộng lần lượt từ 1 đến 6 được 21. Kết quả cần in là 21." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=n)) {
      s = ((s)+(i));
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        s = s + i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng 1 + 2 + ... + n bằng vòng lặp.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongchuso",
  cat: "sohoc",
  level: "de",
  rank: 2,
  title: "TỔNG CHỮ SỐ",
  tep: "TONGCS",
  story: "Nhân dịp hội khỏe phù đổng, lớp 3/4 nhận một việc ở thư viện tầng hai. Bạn Lan xung phong cộng các chữ số trên thẻ dự thưởng. Mỗi bạn giữ một thẻ giấy ghi một số tự nhiên, nên thầy để thêm vài phút cho các bạn đọc kỹ lại từng dòng trên giấy. Lấy lần lượt từng chữ số của n, từ hàng lớn nhất xuống hàng đơn vị, rồi cộng tất cả các chữ số đó lại với nhau. Ví dụ thẻ ghi 258 thì lấy 2 cộng 5 cộng 8 và được 15. Các bạn cần tìm tổng các chữ số của n.",
  yeuCau: "Tính tổng các chữ số của số n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số ghi trên thẻ (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 999; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 999", limit: {"nmin": 1, "nmax": 999} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "258\n", output: "15", explain: "Dữ liệu vào là 258. Tách các chữ số của 258 rồi cộng lại được 15. Kết quả cần in là 15." },
    { input: "74\n", output: "11", explain: "Dữ liệu vào là 74. Tách các chữ số của 74 rồi cộng lại được 11. Kết quả cần in là 11." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  let n = o.n;
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    while ((n>0)) {
      s = ((s)+(((n)%(10))));
      n = Math.floor((n)/(10));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = 0\n    while n > 0:\n        s = s + n % 10\n        n = n // 10\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Lặp lấy n chia 10, cộng phần dư.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chusomax",
  cat: "sohoc",
  level: "de",
  rank: 3,
  title: "CHỮ SỐ LỚN",
  tep: "CSOMAX",
  story: "Sáng nay phòng tin học thoang thoảng mùi giấy mới. Hà mở vở, cùng lớp 4/2 tìm chữ số lớn nhất trên từng thẻ. Thẻ được úp xuống, chỉ lật khi đến lượt, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Xét lần lượt từng chữ số của n và chỉ giữ lại chữ số nào lớn hơn chữ số đang nhớ. Ví dụ số 274 có ba chữ số 2, 7 và 4, chữ số lớn nhất giữ lại là 7. Cô nhờ cả lớp xác định chữ số lớn nhất của n.",
  yeuCau: "Tìm chữ số lớn nhất có trong số n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số cần xem (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 999; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 999", limit: {"nmin": 1, "nmax": 999} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "274\n", output: "7", explain: "Dữ liệu vào là 274. Trong các chữ số của 274, chữ số lớn nhất là 7. Kết quả cần in là 7." },
    { input: "90\n", output: "9", explain: "Dữ liệu vào là 90. Trong các chữ số của 90, chữ số lớn nhất là 9. Kết quả cần in là 9." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  let n = o.n;
  let m = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = 0;
    while ((n>0)) {
      d = ((n)%(10));
      if ((d>m)) {
        m = d;
      }
      n = Math.floor((n)/(10));
    }
    return m;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    m = 0\n    while n > 0:\n        d = n % 10\n        if d > m:\n            m = d\n        n = n // 10\n    return m\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Duyệt các chữ số, giữ max.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uocchung",
  cat: "sohoc",
  level: "tb",
  rank: 1,
  title: "ƯỚC CHUNG LỚN",
  tep: "UOCCHUNG",
  story: "Cô giáo kéo bảng ở hội trường trường và gọi Khoa. lớp 4/5 im lặng để nghe cách chia đều hai hộp kẹo thành các phần bằng nhau. Hai hộp kẹo đặt cạnh nhau trên bàn cô giáo, nên cả lớp thống nhất cách hiểu trước khi ghi kết quả vào phiếu. Tìm số nguyên lớn nhất mà cả a và b đều chia hết cho số đó, không cần kể số 1 nếu còn số lớn hơn. Ví dụ với 18 và 12 thì số cần tìm là 6, vì cả hai đều chia hết cho 6. In ra ước chung lớn nhất của a và b.",
  yeuCau: "Tìm ước chung lớn nhất của hai số a và b.",
  inputSpec: "Dòng 1 ghi số nguyên a — số kẹo của hộp thứ nhất (1 ≤ a ≤ 1000000). Dòng 2 ghi số nguyên b — số kẹo của hộp thứ hai (1 ≤ b ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ a ≤ 200; 1 ≤ b ≤ 200; 60% số test còn lại ứng với 1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ a ≤ 200; 1 ≤ b ≤ 200", limit: {"amin": 1, "amax": 200, "bmin": 1, "bmax": 200} },
    { percent: 60, note: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000", limit: {"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000} }
  ],
  examples: [
    { input: "18\n12\n", output: "6", explain: "Dữ liệu vào là 18 , 12. Với a = 18 và b = 12, ước chung lớn nhất là 6. Kết quả cần in là 6." },
    { input: "35\n21\n", output: "7", explain: "Dữ liệu vào là 35 , 21. Với a = 35 và b = 21, ước chung lớn nhất là 7. Kết quả cần in là 7." },
  ],
  gen: function (rng, limit) {
  return {
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax);
},
  format: function (obj) {
  return String(obj.a) + "\n" + String(obj.b);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    a: parseInt(lines[0], 10),
    b: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  let a = o.a;
  let b = o.b;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    while ((b!==0)) {
      var __t3_0 = b;
      var __t3_1 = ((a)%(b));
      a = __t3_0;
      b = __t3_1;
    }
    return a;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin }, { a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(a, b):\n    while b != 0:\n        a, b = (b, a % b)\n    return a\n\na = int(input())\nb = int(input())\nprint(solve(a, b))" },
  starter: "def solve(a, b):\n    return 0\n\na = int(input())\nb = int(input())\nprint(solve(a, b))",
  idea: "Thuật toán Euclid.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daoso",
  cat: "sohoc",
  level: "tb",
  rank: 2,
  title: "ĐẢO SỐ",
  tep: "DAOSO",
  story: "Sau tiết chào cờ, lớp 5/1 kéo ra sân bóng sau dãy nhà A. My cầm phấn, bắt đầu đọc lại số trên biển từ phải sang trái. Biển giấy được treo ngược chiều lối đi, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Viết lại các chữ số của n theo chiều từ phải sang trái, và nếu chữ số 0 rơi xuống đầu thì bỏ đi. Ví dụ biển 140 đọc ngược còn 41, còn số 258 đọc ngược thành 852. Giúp My tìm số tạo được khi đảo chữ số.",
  yeuCau: "Đảo thứ tự các chữ số của n rồi in số mới.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số viết trên biển (10 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 1000000", limit: {"nmin": 10, "nmax": 1000000} }
  ],
  examples: [
    { input: "258\n", output: "852", explain: "Dữ liệu vào là 258. Đảo các chữ số của 258 được 852. Kết quả cần in là 852." },
    { input: "140\n", output: "41", explain: "Dữ liệu vào là 140. Đảo các chữ số của 140 được 41. Kết quả cần in là 41." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  let n = o.n;
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = 0;
    while ((n>0)) {
      m = ((((m)*(10)))+(((n)%(10))));
      n = Math.floor((n)/(10));
    }
    return m;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    m = 0\n    while n > 0:\n        m = m * 10 + n % 10\n        n = n // 10\n    return m\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Ghép chữ số từ phải sang trái.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demuoc",
  cat: "sohoc",
  level: "tb",
  rank: 3,
  title: "ĐẾM ƯỚC",
  tep: "DEMUOC",
  story: "Tuấn đến vườn hoa cuối sân từ sớm, xếp sẵn đồ dùng. Khi lớp 5/2 vào đủ, cả nhóm đếm số cách chia đều hộp bi. Hộp bi trong suốt để các bạn nhìn thấy từng viên, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đếm có bao nhiêu số nguyên từ 1 đến n mà n chia hết cho số đó, mỗi số như vậy là một ước. Ví dụ n bằng 6 thì có 1, 2, 3 và 6, đếm được 4 ước. Cho biết số lượng ước của n.",
  yeuCau: "Đếm số ước nguyên dương của n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số viên bi trong hộp (2 ≤ n ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 200; 60% số test còn lại ứng với 2 ≤ n ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 200", limit: {"nmin": 2, "nmax": 200} },
    { percent: 60, note: "2 ≤ n ≤ 100000", limit: {"nmin": 2, "nmax": 100000} }
  ],
  examples: [
    { input: "12\n", output: "6", explain: "Dữ liệu vào là 12. Đếm các số từ 1 đến 12 mà 12 chia hết, được 6 ước. Kết quả cần in là 6." },
    { input: "16\n", output: "5", explain: "Dữ liệu vào là 16. Đếm các số từ 1 đến 16 mà 16 chia hết, được 5 ước. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let c = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    c = 0;
    i = 1;
    while ((i<=n)) {
      if ((((n)%(i))===0)) {
        c = ((c)+(1));
      }
      i = ((i)+(1));
    }
    return c;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    c = 0\n    i = 1\n    while i <= n:\n        if n % i == 0:\n            c = c + 1\n        i = i + 1\n    return c\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Thử từng i từ 1 đến n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "languyento",
  cat: "sohoc",
  level: "nc",
  rank: 1,
  title: "SỐ NGUYÊN TỐ",
  tep: "NGUYENTO",
  story: "Trên bàn ở căng tin giờ ra chơi có một tờ giấy ghi quy tắc. An đọc to cho lớp 5/3 rồi cùng kiểm tra số ghi trên thẻ có phải số nguyên tố. Thẻ xanh là số nguyên tố, thẻ trắng thì không, nên thầy viết to các mốc quan trọng lên bảng rồi mới để các bạn bắt đầu tính. Số nguyên tố lớn hơn 1 và chỉ chia hết cho 1 và chính nó. Ví dụ 5 là số nguyên tố, còn 6 thì không vì chia hết cho 2. Viết kết quả của YES nếu n là số nguyên tố, NO nếu không phải.",
  yeuCau: "Cho biết n có phải số nguyên tố hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số cần kiểm tra (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra YES nếu n là số nguyên tố, in ra NO nếu không phải.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 200; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 200", limit: {"nmin": 1, "nmax": 200} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "17\n", output: "YES", explain: "Dữ liệu vào là 17. Kiểm tra số 17 theo đúng quy tắc số nguyên tố thì kết quả là YES. Kết quả cần in là YES." },
    { input: "21\n", output: "NO", explain: "Dữ liệu vào là 21. Kiểm tra số 21 theo đúng quy tắc số nguyên tố thì kết quả là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((n<2)) {
      return false;
    }
    i = 2;
    while ((((i)*(i))<=n)) {
      if ((((n)%(i))===0)) {
        return false;
      }
      i = ((i)+(1));
    }
    return true;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    if n < 2:\n        return False\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Thử ước từ 2 đến căn n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongbinh",
  cat: "sohoc",
  level: "nc",
  rank: 2,
  title: "TỔNG BÌNH PHƯƠNG",
  tep: "TONGBP",
  story: "Buổi sinh hoạt ở nhà xe đạp vừa kết thúc. tổ trực nhật ở lại, nhờ Chi cộng số đèn của các hình vuông từ nhỏ đến lớn. Đèn lồng được xếp thành hình vuông 1, rồi 2, rồi 3, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Hình thứ nhất có 1 đèn, hình thứ hai có 4 đèn, hình thứ ba có 9 đèn, cứ thế đến hình thứ n. Ví dụ n bằng 3 thì 1 cộng 4 cộng 9 được 14 đèn. Tìm giúp tổ tổng số đèn của n hình vuông.",
  yeuCau: "Tính tổng số đèn khi xếp lần lượt các hình vuông cạnh 1 đến n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — cạnh của hình vuông lớn nhất được kể (1 ≤ n ≤ 1000000000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 5000; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 5000", limit: {"nmin": 1, "nmax": 5000} },
    { percent: 60, note: "1 ≤ n ≤ 1000000000000", limit: {"nmin": 1, "nmax": 1000000000000} }
  ],
  examples: [
    { input: "6\n", output: "91", explain: "Dữ liệu vào là 6. Cộng bình phương từ 1 đến 6 được 91. Kết quả cần in là 91." },
    { input: "8\n", output: "204", explain: "Dữ liệu vào là 8. Cộng bình phương từ 1 đến 8 được 204. Kết quả cần in là 204." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function (o) {
  var n = BigInt(o.n);
  return String(n * (n + 1n) * (n + n + 1n) / 6n);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    return n * (n + 1) * (2 * n + 1) // 6\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Dùng tổng bình phương n(n+1)(2n+1)/6. Subtest nhỏ làm được bằng vòng lặp.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chiahetk",
  cat: "chiahet",
  level: "de",
  rank: 1,
  title: "CHIA HẾT",
  tep: "CHIAHET",
  story: "Gió nhẹ ngoài hành lang tầng một. Đạt trải các mảnh giấy xuống đất và đội sao đỏ cùng xem số bánh có chia đều cho cả nhóm. Khay bánh mì mới lấy từ căng tin lên, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Nếu n chia hết cho k thì mỗi bạn nhận số bánh bằng nhau, không thừa. Ví dụ 12 bánh và 4 bạn thì chia đều được, 10 bánh và 4 bạn thì không. Báo lại cho cô YES nếu n chia hết cho k, NO nếu không chia hết.",
  yeuCau: "Cho biết n có chia hết cho k hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bánh (1 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — số bạn trong nhóm (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra YES nếu n chia hết cho k, in ra NO nếu không.",
  gioiHan: "1 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 200; 1 ≤ k ≤ 20; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 200; 1 ≤ k ≤ 20", limit: {"nmin": 1, "nmax": 200, "kmin": 1, "kmax": 20} },
    { percent: 60, note: "1 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "24\n6\n", output: "YES", explain: "Dữ liệu vào là 24 , 6. Lấy 24 chia cho 6 thì kết luận là YES. Kết quả cần in là YES." },
    { input: "25\n4\n", output: "NO", explain: "Dữ liệu vào là 25 , 4. Lấy 25 chia cho 4 thì kết luận là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((((n)%(k))===0)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    if n % k == 0:\n        return True\n    return False\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, k):\n    return False\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Xét n % k == 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demboi",
  cat: "chiahet",
  level: "de",
  rank: 2,
  title: "ĐẾM BỘI",
  tep: "DEMBOI",
  story: "Trong phòng truyền thống, tiếng cười còn vang. Hương vỗ tay ra hiệu, câu lạc bộ tin học bắt đầu đếm các số không vượt quá n và chia hết cho k. Các số được viết thành một hàng trên bảng lớp, nên cô dừng hẳn việc khác và chỉ tập trung vào đúng quy tắc của bài này. Đếm trong các số từ 1 đến n có bao nhiêu số chia hết cho k. Ví dụ từ 1 đến 10 với k bằng 3 thì có 3, 6 và 9, tất cả 3 số. Lập kết quả cho số lượng bội của k không vượt quá n.",
  yeuCau: "Đếm các số từ 1 đến n chia hết cho k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lớn nhất được xét (1 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — bước nhảy (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 50; 1 ≤ k ≤ 10; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 50; 1 ≤ k ≤ 10", limit: {"nmin": 1, "nmax": 50, "kmin": 1, "kmax": 10} },
    { percent: 60, note: "1 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "20\n4\n", output: "5", explain: "Dữ liệu vào là 20 , 4. Từ 1 đến 20, đếm bội của 4 được 5 số. Kết quả cần in là 5." },
    { input: "15\n6\n", output: "2", explain: "Dữ liệu vào là 15 , 6. Từ 1 đến 15, đếm bội của 6 được 2 số. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  let c = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    c = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(k))===0)) {
        c = ((c)+(1));
      }
      i = ((i)+(1));
    }
    return c;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    c = 0\n    i = 1\n    while i <= n:\n        if i % k == 0:\n            c = c + 1\n        i = i + 1\n    return c\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Duyệt i từ 1 đến n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongboi",
  cat: "chiahet",
  level: "de",
  rank: 3,
  title: "TỔNG BỘI",
  tep: "TONGBOI",
  story: "Thầy tổng phụ trách ghé sân khấu đêm Trung thu đúng lúc lớp 3/1 đang rối. Thầy nhờ Nam cộng các số chia hết cho k trong phạm vi cho trước. Phấn màu được dùng để khoanh các bội trên bảng, nên cô đưa thêm một ví dụ nhỏ trên bảng cho dễ hình dung. Cộng mọi số nguyên từ 1 đến n mà chia hết cho k, các số không chia hết thì bỏ qua. Ví dụ đến 10 và k bằng 4 thì chỉ cộng 4 với 8 và được 12. Xác định giúp các bạn tổng các bội của k không vượt quá n.",
  yeuCau: "Tính tổng các số từ 1 đến n chia hết cho k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lớn nhất được xét (1 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — bước nhảy (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 50; 1 ≤ k ≤ 10; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 50; 1 ≤ k ≤ 10", limit: {"nmin": 1, "nmax": 50, "kmin": 1, "kmax": 10} },
    { percent: 60, note: "1 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "12\n3\n", output: "30", explain: "Dữ liệu vào là 12 , 3. Cộng các bội của 3 không quá 12 được 30. Kết quả cần in là 30." },
    { input: "20\n5\n", output: "50", explain: "Dữ liệu vào là 20 , 5. Cộng các bội của 5 không quá 20 được 50. Kết quả cần in là 50." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = k;
    while ((i<=n)) {
      s = ((s)+(i));
      i = ((i)+(k));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    s = 0\n    i = k\n    while i <= n:\n        s = s + i\n        i = i + k\n    return s\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Nhảy bước k từ k đến n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "boichung",
  cat: "chiahet",
  level: "tb",
  rank: 1,
  title: "BỘI CHUNG NHỎ",
  tep: "BOICHUNG",
  story: "Cuối buổi ở bến sông Hàn, lớp 3/4 còn một việc chưa xong. Vy ngồi xuống và tìm lần gần nhất hai nhóm cùng có mặt. Nhóm hát và nhóm múa mỗi nhóm có một chu kỳ riêng, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Tìm số nguyên dương nhỏ nhất khác 0 mà chia hết cho cả a lẫn b. Ví dụ với 4 và 6 thì số nhỏ nhất thỏa là 12, vì 12 chia hết cho cả 4 và 6. Đưa ra bội chung nhỏ nhất của a và b.",
  yeuCau: "Tìm bội chung nhỏ nhất của a và b.",
  inputSpec: "Dòng 1 ghi số nguyên a — chu kỳ của nhóm thứ nhất (1 ≤ a ≤ 10000). Dòng 2 ghi số nguyên b — chu kỳ của nhóm thứ hai (1 ≤ b ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ a ≤ 10000; 1 ≤ b ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ a ≤ 80; 1 ≤ b ≤ 80; 60% số test còn lại ứng với 1 ≤ a ≤ 10000; 1 ≤ b ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ a ≤ 80; 1 ≤ b ≤ 80", limit: {"amin": 1, "amax": 80, "bmin": 1, "bmax": 80} },
    { percent: 60, note: "1 ≤ a ≤ 10000; 1 ≤ b ≤ 10000", limit: {"amin": 1, "amax": 10000, "bmin": 1, "bmax": 10000} }
  ],
  examples: [
    { input: "6\n8\n", output: "24", explain: "Dữ liệu vào là 6 , 8. Với a = 6 và b = 8, bội chung nhỏ nhất là 24. Kết quả cần in là 24." },
    { input: "9\n12\n", output: "36", explain: "Dữ liệu vào là 9 , 12. Với a = 9 và b = 12, bội chung nhỏ nhất là 36. Kết quả cần in là 36." },
  ],
  gen: function (rng, limit) {
  return {
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax);
},
  format: function (obj) {
  return String(obj.a) + "\n" + String(obj.b);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    a: parseInt(lines[0], 10),
    b: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const a = o.a;
  const b = o.b;
  let x = 0;
  let y = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    x = a;
    y = b;
    while ((y!==0)) {
      var __t3_0 = y;
      var __t3_1 = ((x)%(y));
      x = __t3_0;
      y = __t3_1;
    }
    return ((Math.floor((a)/(x)))*(b));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin }, { a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(a, b):\n    x = a\n    y = b\n    while y != 0:\n        x, y = (y, x % y)\n    return a // x * b\n\na = int(input())\nb = int(input())\nprint(solve(a, b))" },
  starter: "def solve(a, b):\n    return 0\n\na = int(input())\nb = int(input())\nprint(solve(a, b))",
  idea: "BCNN bằng a / UCLN * b.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tonguoc",
  cat: "chiahet",
  level: "tb",
  rank: 2,
  title: "TỔNG ƯỚC",
  tep: "TONGUOC",
  story: "lớp 4/2 tổ chức trò chơi nhỏ tại gần cầu Rồng. Phần của Phong là cộng mọi cách chia tập tem. Tem được đóng thành từng tập nhỏ bằng nhau, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng mọi ước nguyên dương của n, tức là cộng hết những số từ 1 đến n mà n chia hết cho số đó, kể cả số 1 và chính n. Ví dụ n bằng 6 thì cộng 1 với 2 với 3 với 6 và được đúng 12. Hãy tính tổng các ước của n.",
  yeuCau: "Tính tổng mọi ước nguyên dương của n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tem trong tập (2 ≤ n ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 200; 60% số test còn lại ứng với 2 ≤ n ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 200", limit: {"nmin": 2, "nmax": 200} },
    { percent: 60, note: "2 ≤ n ≤ 100000", limit: {"nmin": 2, "nmax": 100000} }
  ],
  examples: [
    { input: "12\n", output: "28", explain: "Dữ liệu vào là 12. Cộng các ước của 12 được 28. Kết quả cần in là 28." },
    { input: "18\n", output: "39", explain: "Dữ liệu vào là 18. Cộng các ước của 18 được 39. Kết quả cần in là 39." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=n)) {
      if ((((n)%(i))===0)) {
        s = ((s)+(i));
      }
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        if n % i == 0:\n            s = s + i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng mọi i chia hết n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uocdau",
  cat: "chiahet",
  level: "tb",
  rank: 3,
  title: "ƯỚC LẠ NHỎ",
  tep: "UOCDAU",
  story: "Một hộp đồ được chuyển tới bãi biển Mỹ Khê. Quỳnh mở nắp, mời lớp 4/5 cùng tìm ước lạ nhỏ nhất khác 1. Cô viết số n thật to ở giữa bảng, nên tổ trưởng nhắc lại để bạn nào đến muộn cũng theo kịp. Ước lạ là ước lớn hơn 1, hãy tìm ước lạ nhỏ nhất của n, và nếu không còn ước nào khác chính n thì kết quả chính là n. Ví dụ số 15 có ước lạ nhỏ nhất là 3, còn số 7 thì kết quả chính là 7. Các bạn cần tìm ước nhỏ nhất của n mà lớn hơn 1.",
  yeuCau: "Tìm ước nguyên nhỏ nhất của n trong các ước lớn hơn 1.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số cần tách (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 500; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 500", limit: {"nmin": 2, "nmax": 500} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "35\n", output: "5", explain: "Dữ liệu vào là 35. Ước lạ nhỏ nhất của 35 là 5. Kết quả cần in là 5." },
    { input: "49\n", output: "7", explain: "Dữ liệu vào là 49. Ước lạ nhỏ nhất của 49 là 7. Kết quả cần in là 7." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 2;
    while ((((i)*(i))<=n)) {
      if ((((n)%(i))===0)) {
        return i;
      }
      i = ((i)+(1));
    }
    return n;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return i\n        i = i + 1\n    return n\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Thử từ 2 đến căn n, nếu không có thì n nguyên tố.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demnt",
  cat: "chiahet",
  level: "nc",
  rank: 1,
  title: "ĐẾM SỐ NGUYÊN TỐ",
  tep: "DEMNT",
  story: "Trên sân khấu chợ Hàn buổi sớm, lớp 5/1 đang tập một tiết mục. Bảo phụ trách đếm các số nguyên tố không vượt quá n. Bảng số được kẻ từ 1 đến n trên giấy khổ rộng, nên cô kể chậm lại từ đầu để những bạn vừa chạy vào lớp vẫn nắm được việc. Đếm trong các số từ 2 đến n có bao nhiêu số nguyên tố, số 1 không được tính. Ví dụ n bằng 10 thì có 2, 3, 5 và 7, đếm được 4 số. Cô nhờ cả lớp xác định số lượng số nguyên tố không vượt quá n.",
  yeuCau: "Đếm các số nguyên tố nhỏ hơn hoặc bằng n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — cận trên cần đếm (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 100; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 100", limit: {"nmin": 1, "nmax": 100} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "4", explain: "Dữ liệu vào là 10. Đếm số nguyên tố từ 2 đến 10 được 4. Kết quả cần in là 4." },
    { input: "20\n", output: "8", explain: "Dữ liệu vào là 20. Đếm số nguyên tố từ 2 đến 20 được 8. Kết quả cần in là 8." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let m = 0;
  let i = 0;
  let j = 0;
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((n<2)) {
      return 0;
    }
    m = [];
    i = 0;
    while ((i<=n)) {
      m.push(1);
      i = ((i)+(1));
    }
    m[0] = 0;
    m[1] = 0;
    i = 2;
    while ((((i)*(i))<=n)) {
      if ((m[i]===1)) {
        j = ((i)*(i));
        while ((j<=n)) {
          m[j] = 0;
          j = ((j)+(i));
        }
      }
      i = ((i)+(1));
    }
    c = 0;
    i = 2;
    while ((i<=n)) {
      c = ((c)+(m[i]));
      i = ((i)+(1));
    }
    return c;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    if n < 2:\n        return 0\n    m = []\n    i = 0\n    while i <= n:\n        m.append(1)\n        i = i + 1\n    m[0] = 0\n    m[1] = 0\n    i = 2\n    while i * i <= n:\n        if m[i] == 1:\n            j = i * i\n            while j <= n:\n                m[j] = 0\n                j = j + i\n        i = i + 1\n    c = 0\n    i = 2\n    while i <= n:\n        c = c + m[i]\n        i = i + 1\n    return c\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Sàng Eratosthenes.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chinhphuong",
  cat: "chiahet",
  level: "nc",
  rank: 2,
  title: "SỐ CHÍNH PHƯƠNG",
  tep: "SOCP",
  story: "Mưa lất phất ngoài cửa, lớp 5/2 ở lại bảo tàng Điêu khắc Chăm. Trang đề nghị cả lớp xem số ô có xếp được thành một hình vuông. Các ô giấy màu được trải trên sàn hội trường, nên thầy để thêm vài phút cho các bạn đọc kỹ lại từng dòng trên giấy. Số chính phương là bình phương của một số nguyên, tức là có số nguyên nhân với chính nó ra n. Ví dụ 9 bằng 3 lần 3 nên đúng, còn 8 thì không có số nguyên nào như vậy. In ra YES nếu n là số chính phương, NO nếu không phải.",
  yeuCau: "Cho biết n có phải số chính phương hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số ô vuông đang có (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra YES nếu n là số chính phương, in ra NO nếu không phải.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 500; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 500", limit: {"nmin": 1, "nmax": 500} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "36\n", output: "YES", explain: "Dữ liệu vào là 36. Xét số 36 có phải bình phương một số nguyên hay không, kết quả là YES. Kết quả cần in là YES." },
    { input: "50\n", output: "NO", explain: "Dữ liệu vào là 50. Xét số 50 có phải bình phương một số nguyên hay không, kết quả là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 1;
    while ((((i)*(i))<n)) {
      i = ((i)+(1));
    }
    if ((((i)*(i))===n)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    i = 1\n    while i * i < n:\n        i = i + 1\n    if i * i == n:\n        return True\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Tìm i sao cho i*i = n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongphut",
  cat: "doisong",
  level: "de",
  rank: 1,
  title: "ĐỔI RA PHÚT",
  tep: "TONGPHUT",
  story: "Tối trung thu, bán đảo Sơn Trà đông hơn thường lệ. Huy cùng lớp 5/3 đang đổi thời gian sinh hoạt ra số phút. Đồng hồ treo tường chỉ giờ và phút, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Mỗi giờ có đúng 60 phút, nên muốn đổi h giờ và m phút thì lấy h nhân 60 rồi cộng thêm m. Ví dụ 1 giờ 20 phút đổi thành 60 cộng 20, được 80 phút. Giúp Huy tìm tổng số phút của khoảng thời gian đã cho.",
  yeuCau: "Đổi h giờ m phút thành tổng số phút.",
  inputSpec: "Dòng 1 ghi số nguyên h — số giờ (0 ≤ h ≤ 10000). Dòng 2 ghi số nguyên m — số phút lẻ (0 ≤ m ≤ 59).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ h ≤ 10000; 0 ≤ m ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 5; 0 ≤ m ≤ 59; 60% số test còn lại ứng với 0 ≤ h ≤ 10000; 0 ≤ m ≤ 59.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 5; 0 ≤ m ≤ 59", limit: {"hmin": 0, "hmax": 5, "mmin": 0, "mmax": 59} },
    { percent: 60, note: "0 ≤ h ≤ 10000; 0 ≤ m ≤ 59", limit: {"hmin": 0, "hmax": 10000, "mmin": 0, "mmax": 59} }
  ],
  examples: [
    { input: "2\n15\n", output: "135", explain: "Dữ liệu vào là 2 , 15. 2 giờ 15 phút đổi ra được 135 phút. Kết quả cần in là 135." },
    { input: "1\n40\n", output: "100", explain: "Dữ liệu vào là 1 , 40. 1 giờ 40 phút đổi ra được 100 phút. Kết quả cần in là 100." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const m = o.m;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((((h)*(60)))+(m));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin }, { h: limit.hmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(h, m):\n    return h * 60 + m\n\nh = int(input())\nm = int(input())\nprint(solve(h, m))" },
  starter: "def solve(h, m):\n    return 0\n\nh = int(input())\nm = int(input())\nprint(solve(h, m))",
  idea: "h * 60 + m. Ví dụ tránh h hoặc m bằng biên.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tienthoi",
  cat: "doisong",
  level: "de",
  rank: 2,
  title: "TIỀN THỐI",
  tep: "TIENTHOI",
  story: "Nhân dịp giờ sinh hoạt sao, tổ trực nhật nhận một việc ở chân núi Ngũ Hành Sơn. Bạn Ngọc xung phong tính tiền thối khi mua một món ở căng tin. Bạn đưa tờ tiền và chờ cô bán hàng thối lại, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Tiền thối bằng số tiền bạn đưa trừ đi giá món hàng, và số đưa không nhỏ hơn giá. Ví dụ đưa 20 nghìn, món giá 8 nghìn, thì tiền thối là 12 nghìn. Cho biết số tiền thối lại.",
  yeuCau: "Tính số tiền thối khi đưa tra nghìn và món giá gia nghìn. Biết số đưa không nhỏ hơn giá.",
  inputSpec: "Dòng 1 ghi số nguyên tra — số tiền bạn đưa (2 ≤ tra ≤ 1000000). Dòng 2 ghi số nguyên gia — giá món hàng (1 ≤ gia ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ tra ≤ 1000000; 1 ≤ gia ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ tra ≤ 100; 1 ≤ gia ≤ 99; 60% số test còn lại ứng với 2 ≤ tra ≤ 1000000; 1 ≤ gia ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ tra ≤ 100; 1 ≤ gia ≤ 99", limit: {"tramin": 2, "tramax": 100, "giamin": 1, "giamax": 99} },
    { percent: 60, note: "2 ≤ tra ≤ 1000000; 1 ≤ gia ≤ 1000000", limit: {"tramin": 2, "tramax": 1000000, "giamin": 1, "giamax": 1000000} }
  ],
  examples: [
    { input: "50\n32\n", output: "18", explain: "Dữ liệu vào là 50 , 32. Đưa 50 trừ giá 32 còn thối 18. Kết quả cần in là 18." },
    { input: "20\n7\n", output: "13", explain: "Dữ liệu vào là 20 , 7. Đưa 20 trừ giá 7 còn thối 13. Kết quả cần in là 13." },
  ],
  gen: function (rng, limit) {
  var gia = rng.int(limit.giamin, limit.giamax);
  var lo = gia;
  if (lo < limit.tramin) lo = limit.tramin;
  if (lo > limit.tramax) lo = limit.tramax;
  return { tra: rng.int(lo, limit.tramax), gia: gia };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.tra, limit.tramin, limit.tramax) && SoanDe.soNguyen(obj.gia, limit.giamin, limit.giamax) && obj.tra >= obj.gia;
},
  format: function (obj) {
  return String(obj.tra) + "\n" + String(obj.gia);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    tra: parseInt(lines[0], 10),
    gia: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const tra = o.tra;
  const gia = o.gia;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((tra)-(gia));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ tra: limit.tramin, gia: limit.giamin }, { tra: limit.tramax, gia: limit.giamax }];
},
  dapAn: { python: "def solve(tra, gia):\n    return tra - gia\n\ntra = int(input())\ngia = int(input())\nprint(solve(tra, gia))" },
  starter: "def solve(tra, gia):\n    return 0\n\ntra = int(input())\ngia = int(input())\nprint(solve(tra, gia))",
  idea: "Hiệu hai số. Giới hạn ví dụ chọn số đưa lớn hơn giá.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tienba",
  cat: "doisong",
  level: "de",
  rank: 3,
  title: "BA MÓN HÀNG",
  tep: "TIENBA",
  story: "Sáng nay công viên 29 tháng 3 thoang thoảng mùi giấy mới. Long mở vở, cùng đội sao đỏ cộng tiền ba món đồ dùng học tập. Vở, bút và thước được xếp thành một bộ, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Mỗi món có một giá riêng tính bằng nghìn đồng, tổng tiền là giá vở cộng giá bút rồi cộng giá thước. Ví dụ các giá 3, 4 và 5 thì lấy 3 cộng 4 cộng 5 được 12. Viết kết quả của tổng số tiền của ba món.",
  yeuCau: "Tính tổng số tiền phải trả cho ba món giá a, b và c.",
  inputSpec: "Dòng 1 ghi số nguyên a — giá vở (1 ≤ a ≤ 1000000). Dòng 2 ghi số nguyên b — giá bút (1 ≤ b ≤ 1000000). Dòng 3 ghi số nguyên c — giá thước (1 ≤ c ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ a ≤ 50; 1 ≤ b ≤ 50; 1 ≤ c ≤ 50; 60% số test còn lại ứng với 1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ a ≤ 50; 1 ≤ b ≤ 50; 1 ≤ c ≤ 50", limit: {"amin": 1, "amax": 50, "bmin": 1, "bmax": 50, "cmin": 1, "cmax": 50} },
    { percent: 60, note: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000", limit: {"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000, "cmin": 1, "cmax": 1000000} }
  ],
  examples: [
    { input: "12\n7\n5\n", output: "24", explain: "Dữ liệu vào là 12 , 7 , 5. Cộng 12, 7 và 5 được 24. Kết quả cần in là 24." },
    { input: "8\n9\n4\n", output: "21", explain: "Dữ liệu vào là 8 , 9 , 4. Cộng 8, 9 và 4 được 21. Kết quả cần in là 21." },
  ],
  gen: function (rng, limit) {
  return {
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax),
    c: rng.int(limit.cmin, limit.cmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax);
},
  format: function (obj) {
  return String(obj.a) + "\n" + String(obj.b) + "\n" + String(obj.c);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    a: parseInt(lines[0], 10),
    b: parseInt(lines[1], 10),
    c: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const a = o.a;
  const b = o.b;
  const c = o.c;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((((a)+(b)))+(c));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(a, b, c):\n    return a + b + c\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))" },
  starter: "def solve(a, b, c):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))",
  idea: "Tổng ba số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chiaqua",
  cat: "doisong",
  level: "tb",
  rank: 1,
  title: "CHIA QUÀ",
  tep: "CHIAQUA",
  story: "Cô giáo kéo bảng ở nhà thiếu nhi quận và gọi Mai. câu lạc bộ tin học im lặng để nghe cách chia đều phần quà và xem còn dư bao nhiêu. Các phần quà được bỏ chung vào một thùng carton, và lớp phó ghi tóm tắt lên góc bảng để bạn ngồi xa vẫn đọc rõ. Mỗi bạn nhận số phần bằng nhau, phần dư để lại thùng, cần biết số phần mỗi bạn nhận và số phần còn dư. Ví dụ 14 phần cho 4 bạn thì mỗi bạn 3, dư 2. Tìm giúp tổ số phần mỗi bạn nhận và số phần dư.",
  yeuCau: "Chia n phần quà cho k bạn. In số phần mỗi bạn và số phần còn dư.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần quà (2 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — số bạn (2 ≤ k ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng, cách nhau bởi một dấu cách: số phần mỗi bạn nhận rồi đến số phần dư.",
  gioiHan: "2 ≤ n ≤ 1000000; 2 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 100; 2 ≤ k ≤ 15; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000; 2 ≤ k ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 100; 2 ≤ k ≤ 15", limit: {"nmin": 2, "nmax": 100, "kmin": 2, "kmax": 15} },
    { percent: 60, note: "2 ≤ n ≤ 1000000; 2 ≤ k ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000, "kmin": 2, "kmax": 1000000} }
  ],
  examples: [
    { input: "23\n5\n", output: "4 3", explain: "Dữ liệu vào là 23 , 5. Chia 23 phần cho 5 bạn được 4 3. Kết quả cần in là 4 3." },
    { input: "40\n6\n", output: "6 4", explain: "Dữ liệu vào là 40 , 6. Chia 40 phần cho 6 bạn được 6 4. Kết quả cần in là 6 4." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return [Math.floor((n)/(k)),((n)%(k))];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    return (n // k, n % k)\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)" },
  starter: "def solve(n, k):\n    return [0]\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)",
  idea: "Thương và dư của phép chia nguyên.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "haichang",
  cat: "doisong",
  level: "tb",
  rank: 2,
  title: "HAI CHẶNG ĐƯỜNG",
  tep: "HAICHANG",
  story: "Sau tiết chào cờ, lớp 3/1 kéo ra câu lạc bộ cờ vua. Khôi cầm phấn, bắt đầu tính quãng đường đi hai chặng. Xe đạp của lớp đi từ sân trường ra công viên, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Chặng một đi vận tốc v1 trong t1 giờ, chặng hai đi vận tốc v2 trong t2 giờ, quãng đường mỗi chặng là vận tốc nhân thời gian rồi cộng lại. Ví dụ 3 nhân 2 cộng 4 nhân 1 được 10. Báo lại cho cô tổng quãng đường của hai chặng.",
  yeuCau: "Tính tổng quãng đường khi đi hai chặng, mỗi chặng có vận tốc và thời gian riêng.",
  inputSpec: "Dòng 1 ghi số nguyên v1 — vận tốc chặng một (1 ≤ v1 ≤ 1000). Dòng 2 ghi số nguyên t1 — thời gian chặng một (1 ≤ t1 ≤ 1000). Dòng 3 ghi số nguyên v2 — vận tốc chặng hai (1 ≤ v2 ≤ 1000). Dòng 4 ghi số nguyên t2 — thời gian chặng hai (1 ≤ t2 ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ v1 ≤ 1000; 1 ≤ t1 ≤ 1000; 1 ≤ v2 ≤ 1000; 1 ≤ t2 ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ v1 ≤ 20; 1 ≤ t1 ≤ 10; 1 ≤ v2 ≤ 20; 1 ≤ t2 ≤ 10; 60% số test còn lại ứng với 1 ≤ v1 ≤ 1000; 1 ≤ t1 ≤ 1000; 1 ≤ v2 ≤ 1000; 1 ≤ t2 ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ v1 ≤ 20; 1 ≤ t1 ≤ 10; 1 ≤ v2 ≤ 20; 1 ≤ t2 ≤ 10", limit: {"v1min": 1, "v1max": 20, "t1min": 1, "t1max": 10, "v2min": 1, "v2max": 20, "t2min": 1, "t2max": 10} },
    { percent: 60, note: "1 ≤ v1 ≤ 1000; 1 ≤ t1 ≤ 1000; 1 ≤ v2 ≤ 1000; 1 ≤ t2 ≤ 1000", limit: {"v1min": 1, "v1max": 1000, "t1min": 1, "t1max": 1000, "v2min": 1, "v2max": 1000, "t2min": 1, "t2max": 1000} }
  ],
  examples: [
    { input: "4\n3\n5\n2\n", output: "22", explain: "Dữ liệu vào là 4 , 3 , 5 , 2. Chặng một 4 nhân 3, chặng hai 5 nhân 2, cộng được 22. Kết quả cần in là 22." },
    { input: "6\n2\n3\n4\n", output: "24", explain: "Dữ liệu vào là 6 , 2 , 3 , 4. Chặng một 6 nhân 2, chặng hai 3 nhân 4, cộng được 24. Kết quả cần in là 24." },
  ],
  gen: function (rng, limit) {
  return {
    v1: rng.int(limit.v1min, limit.v1max),
    t1: rng.int(limit.t1min, limit.t1max),
    v2: rng.int(limit.v2min, limit.v2max),
    t2: rng.int(limit.t2min, limit.t2max)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.v1, limit.v1min, limit.v1max) && SoanDe.soNguyen(obj.t1, limit.t1min, limit.t1max) && SoanDe.soNguyen(obj.v2, limit.v2min, limit.v2max) && SoanDe.soNguyen(obj.t2, limit.t2min, limit.t2max);
},
  format: function (obj) {
  return String(obj.v1) + "\n" + String(obj.t1) + "\n" + String(obj.v2) + "\n" + String(obj.t2);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    v1: parseInt(lines[0], 10),
    t1: parseInt(lines[1], 10),
    v2: parseInt(lines[2], 10),
    t2: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  const v1 = o.v1;
  const t1 = o.t1;
  const v2 = o.v2;
  const t2 = o.t2;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((((v1)*(t1)))+(((v2)*(t2))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ v1: limit.v1min, t1: limit.t1min, v2: limit.v2min, t2: limit.t2min }, { v1: limit.v1max, t1: limit.t1max, v2: limit.v2max, t2: limit.t2max }];
},
  dapAn: { python: "def solve(v1, t1, v2, t2):\n    return v1 * t1 + v2 * t2\n\nv1 = int(input())\nt1 = int(input())\nv2 = int(input())\nt2 = int(input())\nprint(solve(v1, t1, v2, t2))" },
  starter: "def solve(v1, t1, v2, t2):\n    return 0\n\nv1 = int(input())\nt1 = int(input())\nv2 = int(input())\nt2 = int(input())\nprint(solve(v1, t1, v2, t2))",
  idea: "v1*t1 + v2*t2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "muaba",
  cat: "doisong",
  level: "tb",
  rank: 3,
  title: "MUA BA TẶNG MỘT",
  tep: "MUABA",
  story: "Na đến phòng âm nhạc từ sớm, xếp sẵn đồ dùng. Khi lớp 3/4 vào đủ, cả nhóm tính tiền sữa khi cửa hàng tặng thêm hộp. Mỗi bốn hộp trên tay thì có một hộp được tặng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cứ 4 hộp mang về thì 1 hộp là quà và chỉ trả tiền 3 hộp, số hộp trả bằng n trừ số hộp tặng. Ví dụ lấy 4 hộp giá 2 thì trả 3 hộp, hết 6. Lập kết quả cho số tiền phải trả.",
  yeuCau: "Tính số tiền mua n hộp, biết cứ 4 hộp thì được tặng 1 hộp trong chính n hộp đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số hộp muốn mang về (1 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên gia — giá một hộp (1 ≤ gia ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000; 1 ≤ gia ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 30; 1 ≤ gia ≤ 20; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000; 1 ≤ gia ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 30; 1 ≤ gia ≤ 20", limit: {"nmin": 1, "nmax": 30, "giamin": 1, "giamax": 20} },
    { percent: 60, note: "1 ≤ n ≤ 1000000; 1 ≤ gia ≤ 1000", limit: {"nmin": 1, "nmax": 1000000, "giamin": 1, "giamax": 1000} }
  ],
  examples: [
    { input: "7\n5\n", output: "30", explain: "Dữ liệu vào là 7 , 5. Với 7 hộp giá 5, số tiền phải trả là 30. Kết quả cần in là 30." },
    { input: "4\n6\n", output: "18", explain: "Dữ liệu vào là 4 , 6. Với 4 hộp giá 6, số tiền phải trả là 18. Kết quả cần in là 18." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    gia: rng.int(limit.giamin, limit.giamax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.gia, limit.giamin, limit.giamax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.gia);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    gia: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const gia = o.gia;
  let tang = 0;
  let tra = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    tang = Math.floor((n)/(4));
    tra = ((n)-(tang));
    return ((tra)*(gia));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, gia: limit.giamin }, { n: limit.nmax, gia: limit.giamax }];
},
  dapAn: { python: "def solve(n, gia):\n    tang = n // 4\n    tra = n - tang\n    return tra * gia\n\nn = int(input())\ngia = int(input())\nprint(solve(n, gia))" },
  starter: "def solve(n, gia):\n    return 0\n\nn = int(input())\ngia = int(input())\nprint(solve(n, gia))",
  idea: "Số hộp tặng là n // 4, trả (n - n // 4) * giá.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giamgia",
  cat: "doisong",
  level: "nc",
  rank: 1,
  title: "GIẢM GIÁ",
  tep: "GIAMGIA",
  story: "Trên bàn ở xưởng gấp giấy có một tờ giấy ghi quy tắc. Dũng đọc to cho lớp 4/2 rồi cùng tính tiền sách khi mua nhiều được bớt. Quầy sách thiếu nhi kê giá niêm yết từng quyển, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Mua dưới 10 quyển thì trả đúng giá, từ 10 quyển trở lên được bớt một phần mười số tiền. Ví dụ 10 quyển giá 10 thì tiền gốc 100, bớt 10, còn 90. Xác định giúp các bạn số tiền phải trả sau khi xét giảm giá.",
  yeuCau: "Tính số tiền mua n quyển giá gia, có bớt một phần mười khi mua từ 10 quyển.",
  inputSpec: "Dòng 1 ghi số nguyên n — số quyển mua (1 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên gia — giá một quyển (1 ≤ gia ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000; 1 ≤ gia ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 30; 1 ≤ gia ≤ 40; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000; 1 ≤ gia ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 30; 1 ≤ gia ≤ 40", limit: {"nmin": 1, "nmax": 30, "giamin": 1, "giamax": 40} },
    { percent: 60, note: "1 ≤ n ≤ 1000000; 1 ≤ gia ≤ 1000", limit: {"nmin": 1, "nmax": 1000000, "giamin": 1, "giamax": 1000} }
  ],
  examples: [
    { input: "12\n10\n", output: "108", explain: "Dữ liệu vào là 12 , 10. Mua 12 quyển giá 10, số tiền cuối là 108. Kết quả cần in là 108." },
    { input: "4\n15\n", output: "60", explain: "Dữ liệu vào là 4 , 15. Mua 4 quyển giá 15, số tiền cuối là 60. Kết quả cần in là 60." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    gia: rng.int(limit.giamin, limit.giamax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.gia, limit.giamin, limit.giamax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.gia);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    gia: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const gia = o.gia;
  let tien = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    tien = ((n)*(gia));
    if ((n>=10)) {
      tien = ((tien)-(Math.floor((tien)/(10))));
    }
    return tien;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, gia: limit.giamin }, { n: limit.nmax, gia: limit.giamax }];
},
  dapAn: { python: "def solve(n, gia):\n    tien = n * gia\n    if n >= 10:\n        tien = tien - tien // 10\n    return tien\n\nn = int(input())\ngia = int(input())\nprint(solve(n, gia))" },
  starter: "def solve(n, gia):\n    return 0\n\nn = int(input())\ngia = int(input())\nprint(solve(n, gia))",
  idea: "Nhân trước, nếu n >= 10 thì trừ tiền // 10.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "taxikm",
  cat: "doisong",
  level: "nc",
  rank: 2,
  title: "TIỀN XE",
  tep: "TIENXE",
  story: "Buổi sinh hoạt ở vườn cây của trường vừa kết thúc. lớp 4/5 ở lại, nhờ Thảo tính tiền xe đưa đón theo số ki-lô-mét. Xe buýt nhỏ của trường tính tiền theo từng cây số, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Hai cây số đầu, mỗi cây số tính 11000 đồng, từ cây số thứ ba trở đi mỗi cây số tính 14000 đồng. Ví dụ đi 3 cây số thì 11000 cộng 11000 cộng 14000 bằng 36000 đồng. Đưa ra số tiền xe phải trả.",
  yeuCau: "Tính tiền xe khi đi km cây số theo giá hai mức ở trên.",
  inputSpec: "Dòng duy nhất ghi số nguyên km — số ki-lô-mét đã đi (1 ≤ km ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ km ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ km ≤ 20; 60% số test còn lại ứng với 1 ≤ km ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ km ≤ 20", limit: {"kmmin": 1, "kmmax": 20} },
    { percent: 60, note: "1 ≤ km ≤ 100000", limit: {"kmmin": 1, "kmmax": 100000} }
  ],
  examples: [
    { input: "5\n", output: "64000", explain: "Dữ liệu vào là 5. Đi 5 cây số thì tiền xe là 64000 đồng. Kết quả cần in là 64000." },
    { input: "2\n", output: "22000", explain: "Dữ liệu vào là 2. Đi 2 cây số thì tiền xe là 22000 đồng. Kết quả cần in là 22000." },
  ],
  gen: function (rng, limit) {
  return {
    km: rng.int(limit.kmmin, limit.kmmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.km, limit.kmmin, limit.kmmax);
},
  format: function (obj) {
  return String(obj.km);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    km: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const km = o.km;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((km<=2)) {
      return ((km)*(11000));
    }
    return ((((2)*(11000)))+(((((km)-(2)))*(14000))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ km: limit.kmmin }, { km: limit.kmmax }];
},
  dapAn: { python: "def solve(km):\n    if km <= 2:\n        return km * 11000\n    return 2 * 11000 + (km - 2) * 14000\n\nkm = int(input())\nprint(solve(km))" },
  starter: "def solve(km):\n    return 0\n\nkm = int(input())\nprint(solve(km))",
  idea: "Hai km đầu một giá, phần dư một giá.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "congphut",
  cat: "ngaygio",
  level: "de",
  rank: 1,
  title: "THÊM PHÚT",
  tep: "CONGPHUT",
  story: "Gió nhẹ ngoài ao cá phía sau. Phúc trải các mảnh giấy xuống đất và lớp 5/1 cùng tính giờ kết thúc sau khi thêm một số phút. Đồng hồ ở phòng sinh hoạt đang chỉ một giờ rõ, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đổi giờ hiện tại ra phút, cộng thêm k phút vừa cho, rồi tách lại thành số giờ và số phút. Ví dụ 1 giờ 50 phút thêm 20 phút thì thành 2 giờ 10 phút. Hãy tính giờ và phút sau khi thêm k phút.",
  yeuCau: "Cho giờ h, phút m và số phút thêm k. In giờ mới và phút mới, không cần đưa về trong một ngày.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ hiện tại (0 ≤ h ≤ 1000). Dòng 2 ghi số nguyên m — phút hiện tại (0 ≤ m ≤ 59). Dòng 3 ghi số nguyên k — số phút cần thêm (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng, cách nhau bởi một dấu cách: số giờ rồi đến số phút.",
  gioiHan: "0 ≤ h ≤ 1000; 0 ≤ m ≤ 59; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 10; 0 ≤ m ≤ 59; 1 ≤ k ≤ 30; 60% số test còn lại ứng với 0 ≤ h ≤ 1000; 0 ≤ m ≤ 59; 1 ≤ k ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 10; 0 ≤ m ≤ 59; 1 ≤ k ≤ 30", limit: {"hmin": 0, "hmax": 10, "mmin": 0, "mmax": 59, "kmin": 1, "kmax": 30} },
    { percent: 60, note: "0 ≤ h ≤ 1000; 0 ≤ m ≤ 59; 1 ≤ k ≤ 1000000", limit: {"hmin": 0, "hmax": 1000, "mmin": 0, "mmax": 59, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "3\n50\n20\n", output: "4 10", explain: "Dữ liệu vào là 3 , 50 , 20. Từ 3 giờ 50 phút thêm 20 phút được 4 10. Kết quả cần in là 4 10." },
    { input: "1\n15\n10\n", output: "1 25", explain: "Dữ liệu vào là 1 , 15 , 10. Từ 1 giờ 15 phút thêm 10 phút được 1 25. Kết quả cần in là 1 25." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    m: rng.int(limit.mmin, limit.mmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.m) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    k: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const m = o.m;
  const k = o.k;
  let tong = 0;
  let gio = 0;
  let phut = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    tong = ((((((h)*(60)))+(m)))+(k));
    gio = Math.floor((tong)/(60));
    phut = ((tong)%(60));
    return [gio,phut];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin, k: limit.kmin }, { h: limit.hmax, m: limit.mmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(h, m, k):\n    tong = h * 60 + m + k\n    gio = tong // 60\n    phut = tong % 60\n    return (gio, phut)\n\nh = int(input())\nm = int(input())\nk = int(input())\nket = solve(h, m, k)\nprint(*ket)" },
  starter: "def solve(h, m, k):\n    return [0]\n\nh = int(input())\nm = int(input())\nk = int(input())\nket = solve(h, m, k)\nprint(*ket)",
  idea: "Cộng vào tổng phút rồi chia 60.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ragio",
  cat: "ngaygio",
  level: "de",
  rank: 2,
  title: "ĐỔI GIÂY",
  tep: "DOIGIAY",
  story: "Trong khu trại hè, tiếng cười còn vang. Giang vỗ tay ra hiệu, lớp 5/2 bắt đầu đổi số giây đếm được thành giờ phút giây. Đồng hồ bấm giờ của tiết thể dục vừa dừng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Mỗi giờ có 3600 giây và mỗi phút có 60 giây, hãy tách n giây thành giờ, phút và giây còn lại. Ví dụ 70 giây là 0 giờ 1 phút 10 giây. Các bạn cần tìm số giờ, số phút và số giây tương ứng.",
  yeuCau: "Đổi n giây thành giờ, phút và giây.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số giây (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra ba số trên một dòng, cách nhau bởi một dấu cách: giờ, phút, giây.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 5000; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 5000", limit: {"nmin": 1, "nmax": 5000} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "3661\n", output: "1 1 1", explain: "Dữ liệu vào là 3661. Đổi 3661 giây được 1 1 1. Kết quả cần in là 1 1 1." },
    { input: "3725\n", output: "1 2 5", explain: "Dữ liệu vào là 3725. Đổi 3725 giây được 1 2 5. Kết quả cần in là 1 2 5." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let h = 0;
  let r = 0;
  let m = 0;
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    h = Math.floor((n)/(3600));
    r = ((n)%(3600));
    m = Math.floor((r)/(60));
    s = ((r)%(60));
    return [h,m,s];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    h = n // 3600\n    r = n % 3600\n    m = r // 60\n    s = r % 60\n    return (h, m, s)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Chia 3600 rồi chia 60.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "sogio",
  cat: "ngaygio",
  level: "de",
  rank: 3,
  title: "KHOẢNG GIỜ",
  tep: "KHOANGGIO",
  story: "Thầy tổng phụ trách ghé xe buýt đưa đón đúng lúc lớp 5/3 đang rối. Thầy nhờ Hiếu tính số phút của một tiết sinh hoạt. Tiết sinh hoạt có giờ vào và giờ ra ghi trên bảng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đổi cả hai mốc sang phút rồi lấy mốc sau trừ mốc trước, mốc sau không đứng trước mốc đầu. Ví dụ từ 8 giờ 0 phút đến 9 giờ 10 phút là 70 phút. Cô nhờ cả lớp xác định số phút từ mốc đầu đến mốc sau.",
  yeuCau: "Tính số phút từ h1 giờ m1 phút đến h2 giờ m2 phút.",
  inputSpec: "Dòng 1 ghi số nguyên h1 — giờ bắt đầu (0 ≤ h1 ≤ 1000). Dòng 2 ghi số nguyên m1 — phút bắt đầu (0 ≤ m1 ≤ 59). Dòng 3 ghi số nguyên h2 — giờ kết thúc (0 ≤ h2 ≤ 2000). Dòng 4 ghi số nguyên m2 — phút kết thúc (0 ≤ m2 ≤ 59).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ h1 ≤ 1000; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 2000; 0 ≤ m2 ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h1 ≤ 8; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 12; 0 ≤ m2 ≤ 59; 60% số test còn lại ứng với 0 ≤ h1 ≤ 1000; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 2000; 0 ≤ m2 ≤ 59.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ h1 ≤ 8; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 12; 0 ≤ m2 ≤ 59", limit: {"h1min": 0, "h1max": 8, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 12, "m2min": 0, "m2max": 59} },
    { percent: 60, note: "0 ≤ h1 ≤ 1000; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 2000; 0 ≤ m2 ≤ 59", limit: {"h1min": 0, "h1max": 1000, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 2000, "m2min": 0, "m2max": 59} }
  ],
  examples: [
    { input: "7\n30\n9\n15\n", output: "105", explain: "Dữ liệu vào là 7 , 30 , 9 , 15. Từ 7 giờ 30 đến 9 giờ 15 là 105 phút. Kết quả cần in là 105." },
    { input: "1\n10\n3\n5\n", output: "115", explain: "Dữ liệu vào là 1 , 10 , 3 , 5. Từ 1 giờ 10 đến 3 giờ 5 là 115 phút. Kết quả cần in là 115." },
  ],
  gen: function (rng, limit) {
  var h1 = rng.int(limit.h1min, limit.h1max);
  var m1 = rng.int(limit.m1min, limit.m1max);
  var h2lo = h1;
  if (h2lo < limit.h2min) h2lo = limit.h2min;
  var h2 = rng.int(h2lo, limit.h2max);
  var m2 = rng.int(limit.m2min, limit.m2max);
  if (h2 === h1 && m2 < m1) m2 = m1;
  return { h1: h1, m1: m1, h2: h2, m2: m2 };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.h1, limit.h1min, limit.h1max)) return false;
  if (!SoanDe.soNguyen(obj.m1, limit.m1min, limit.m1max)) return false;
  if (!SoanDe.soNguyen(obj.h2, limit.h2min, limit.h2max)) return false;
  if (!SoanDe.soNguyen(obj.m2, limit.m2min, limit.m2max)) return false;
  return (obj.h1 * 60 + obj.m1) <= (obj.h2 * 60 + obj.m2);
},
  format: function (obj) {
  return String(obj.h1) + "\n" + String(obj.m1) + "\n" + String(obj.h2) + "\n" + String(obj.m2);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h1: parseInt(lines[0], 10),
    m1: parseInt(lines[1], 10),
    h2: parseInt(lines[2], 10),
    m2: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  const h1 = o.h1;
  const m1 = o.m1;
  const h2 = o.h2;
  const m2 = o.m2;
  let a = 0;
  let b = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = ((((h1)*(60)))+(m1));
    b = ((((h2)*(60)))+(m2));
    return ((b)-(a));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h1: limit.h1min, m1: limit.m1min, h2: limit.h2min, m2: limit.m2min }, { h1: limit.h1max, m1: limit.m1max, h2: limit.h2max, m2: limit.m2max }];
},
  dapAn: { python: "def solve(h1, m1, h2, m2):\n    a = h1 * 60 + m1\n    b = h2 * 60 + m2\n    return b - a\n\nh1 = int(input())\nm1 = int(input())\nh2 = int(input())\nm2 = int(input())\nprint(solve(h1, m1, h2, m2))" },
  starter: "def solve(h1, m1, h2, m2):\n    return 0\n\nh1 = int(input())\nm1 = int(input())\nh2 = int(input())\nm2 = int(input())\nprint(solve(h1, m1, h2, m2))",
  idea: "Hiệu hai tổng phút. Ví dụ chọn mốc sau đứng sau mốc đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ngaythang",
  cat: "ngaygio",
  level: "tb",
  rank: 1,
  title: "SỐ NGÀY TRONG THÁNG",
  tep: "NGAYTHANG",
  story: "Cuối buổi ở phòng tập nấu ăn, tổ trực nhật còn một việc chưa xong. Ly ngồi xuống và xem tháng đó có bao nhiêu ngày. Tờ lịch treo ở phòng truyền thống được lật đúng năm, nên tổ trưởng nhắc lại để bạn nào đến muộn cũng theo kịp. Tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày, tháng 4, 6, 9, 11 có 30 ngày, tháng 2 có 29 ngày khi năm nhuận và 28 ngày khi không. Năm nhuận chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100. In ra số ngày của tháng m năm y.",
  yeuCau: "Cho biết tháng m của năm y có bao nhiêu ngày.",
  inputSpec: "Dòng 1 ghi số nguyên m — tháng (1 ≤ m ≤ 12). Dòng 2 ghi số nguyên y — năm (1 ≤ y ≤ 3000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ m ≤ 12; 1 ≤ y ≤ 3000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ m ≤ 12; 2001 ≤ y ≤ 2030; 60% số test còn lại ứng với 1 ≤ m ≤ 12; 1 ≤ y ≤ 3000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ m ≤ 12; 2001 ≤ y ≤ 2030", limit: {"mmin": 1, "mmax": 12, "ymin": 2001, "ymax": 2030} },
    { percent: 60, note: "1 ≤ m ≤ 12; 1 ≤ y ≤ 3000", limit: {"mmin": 1, "mmax": 12, "ymin": 1, "ymax": 3000} }
  ],
  examples: [
    { input: "2\n2024\n", output: "29", explain: "Dữ liệu vào là 2 , 2024. Tháng 2 năm 2024 có 29 ngày. Kết quả cần in là 29." },
    { input: "4\n2023\n", output: "30", explain: "Dữ liệu vào là 4 , 2023. Tháng 4 năm 2023 có 30 ngày. Kết quả cần in là 30." },
  ],
  gen: function (rng, limit) {
  return {
    m: rng.int(limit.mmin, limit.mmax),
    y: rng.int(limit.ymin, limit.ymax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax);
},
  format: function (obj) {
  return String(obj.m) + "\n" + String(obj.y);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    m: parseInt(lines[0], 10),
    y: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const m = o.m;
  const y = o.y;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((m===2)) {
      if ((((((y)%(400))===0)) || ((((((y)%(4))===0)) && ((((y)%(100))!==0)))))) {
        return 29;
      }
      return 28;
    }
    if ((((m===4)) || ((m===6)) || ((m===9)) || ((m===11)))) {
      return 30;
    }
    return 31;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ m: limit.mmin, y: limit.ymin }, { m: limit.mmax, y: limit.ymax }];
},
  dapAn: { python: "def solve(m, y):\n    if m == 2:\n        if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):\n            return 29\n        return 28\n    if m == 4 or m == 6 or m == 9 or (m == 11):\n        return 30\n    return 31\n\nm = int(input())\ny = int(input())\nprint(solve(m, y))" },
  starter: "def solve(m, y):\n    return 0\n\nm = int(input())\ny = int(input())\nprint(solve(m, y))",
  idea: "Lịch dương, năm nhuận theo quy tắc 4 và 100 và 400.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ngayke",
  cat: "ngaygio",
  level: "tb",
  rank: 2,
  title: "NGÀY KẾ TIẾP",
  tep: "NGAYKE",
  story: "đội sao đỏ tổ chức trò chơi nhỏ tại hội chợ sách. Phần của Sơn là ghi ngày hôm sau vào sổ trực. Sổ trực nhật mở sẵn trang của ngày hôm nay, nên thầy cho thêm một phút yên lặng để mỗi bạn tự nhẩm lại quy tắc vừa được nghe. Ngày hôm sau bằng ngày hiện tại cộng 1, sang tháng sau nếu hết ngày của tháng, và sang năm sau nếu đang cuối tháng 12. Ví dụ ngày 28 tháng 2 năm không nhuận thì hôm sau là ngày 1 tháng 3. Giúp Sơn tìm ngày, tháng và năm của ngày hôm sau.",
  yeuCau: "Cho một ngày hợp lệ. In ngày, tháng, năm của ngày kế tiếp.",
  inputSpec: "Dòng 1 ghi số nguyên d — ngày (1 ≤ d ≤ 31). Dòng 2 ghi số nguyên m — tháng (1 ≤ m ≤ 12). Dòng 3 ghi số nguyên y — năm (1 ≤ y ≤ 2500).",
  outputSpec: "In ra ba số trên một dòng, cách nhau bởi một dấu cách: ngày, tháng, năm.",
  gioiHan: "1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 1 ≤ y ≤ 2500.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ d ≤ 28; 1 ≤ m ≤ 12; 2020 ≤ y ≤ 2026; 60% số test còn lại ứng với 1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 1 ≤ y ≤ 2500.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ d ≤ 28; 1 ≤ m ≤ 12; 2020 ≤ y ≤ 2026", limit: {"dmin": 1, "dmax": 28, "mmin": 1, "mmax": 12, "ymin": 2020, "ymax": 2026} },
    { percent: 60, note: "1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 1 ≤ y ≤ 2500", limit: {"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 1, "ymax": 2500} }
  ],
  examples: [
    { input: "15\n8\n2024\n", output: "16 8 2024", explain: "Dữ liệu vào là 15 , 8 , 2024. Ngày 15 tháng 8 năm 2024 có hôm sau là 16 8 2024. Kết quả cần in là 16 8 2024." },
    { input: "20\n6\n2023\n", output: "21 6 2023", explain: "Dữ liệu vào là 20 , 6 , 2023. Ngày 20 tháng 6 năm 2023 có hôm sau là 21 6 2023. Kết quả cần in là 21 6 2023." },
  ],
  gen: function (rng, limit) {
  var y = rng.int(limit.ymin, limit.ymax);
  var m = rng.int(limit.mmin, limit.mmax);
  var dai = SoanDe.ngayThang(m, y);
  var hi = limit.dmax < dai ? limit.dmax : dai;
  var lo = limit.dmin;
  if (lo > hi) lo = 1;
  return { d: rng.int(lo, hi), m: m, y: y };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax)) return false;
  if (!SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax)) return false;
  if (!SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax)) return false;
  return obj.d <= SoanDe.ngayThang(obj.m, obj.y);
},
  format: function (obj) {
  return String(obj.d) + "\n" + String(obj.m) + "\n" + String(obj.y);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    d: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    y: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  let d = o.d;
  let m = o.m;
  let y = o.y;
  let dai = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dai = 31;
    if ((m===2)) {
      if ((((((y)%(400))===0)) || ((((((y)%(4))===0)) && ((((y)%(100))!==0)))))) {
        dai = 29;
      } else {
        dai = 28;
      }
    }
    if ((((m===4)) || ((m===6)) || ((m===9)) || ((m===11)))) {
      dai = 30;
    }
    d = ((d)+(1));
    if ((d>dai)) {
      d = 1;
      m = ((m)+(1));
      if ((m>12)) {
        m = 1;
        y = ((y)+(1));
      }
    }
    return [d,m,y];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ d: limit.dmin, m: limit.mmin, y: limit.ymin }, { d: limit.dmax, m: limit.mmax, y: limit.ymax }];
},
  dapAn: { python: "def solve(d, m, y):\n    dai = 31\n    if m == 2:\n        if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):\n            dai = 29\n        else:\n            dai = 28\n    if m == 4 or m == 6 or m == 9 or (m == 11):\n        dai = 30\n    d = d + 1\n    if d > dai:\n        d = 1\n        m = m + 1\n        if m > 12:\n            m = 1\n            y = y + 1\n    return (d, m, y)\n\nd = int(input())\nm = int(input())\ny = int(input())\nket = solve(d, m, y)\nprint(*ket)" },
  starter: "def solve(d, m, y):\n    return [0]\n\nd = int(input())\nm = int(input())\ny = int(input())\nket = solve(d, m, y)\nprint(*ket)",
  idea: "Cộng một ngày, sang tháng hoặc sang năm khi cần.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hopngay",
  cat: "ngaygio",
  level: "tb",
  rank: 3,
  title: "NGÀY HỢP LỆ",
  tep: "HOPNGAY",
  story: "Một hộp đồ được chuyển tới sân hội khỏe. Trâm mở nắp, mời câu lạc bộ tin học cùng soát các ngày ghi trong sổ xem có tồn tại. Một vài dòng trong sổ bị ghi nhầm ngày, nên cô dừng hẳn việc khác và chỉ tập trung vào đúng quy tắc của bài này. Ngày hợp lệ khi tháng từ 1 đến 12 và ngày không vượt quá số ngày của tháng đó, kể cả năm nhuận. Ví dụ ngày 31 tháng 4 không tồn tại, còn ngày 29 tháng 2 năm 2024 thì có. Cho biết YES nếu ngày đó tồn tại, NO nếu không tồn tại.",
  yeuCau: "Cho biết bộ ba ngày, tháng, năm có phải một ngày có thật hay không.",
  inputSpec: "Dòng 1 ghi số nguyên d — ngày (1 ≤ d ≤ 31). Dòng 2 ghi số nguyên m — tháng (1 ≤ m ≤ 12). Dòng 3 ghi số nguyên y — năm (1 ≤ y ≤ 3000).",
  outputSpec: "In ra YES nếu ngày tồn tại, in ra NO nếu không tồn tại.",
  gioiHan: "1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 1 ≤ y ≤ 3000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 2020 ≤ y ≤ 2026; 60% số test còn lại ứng với 1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 1 ≤ y ≤ 3000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 2020 ≤ y ≤ 2026", limit: {"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 2020, "ymax": 2026} },
    { percent: 60, note: "1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 1 ≤ y ≤ 3000", limit: {"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 1, "ymax": 3000} }
  ],
  examples: [
    { input: "15\n8\n2024\n", output: "YES", explain: "Dữ liệu vào là 15 , 8 , 2024. Xét ngày 15 tháng 8 năm 2024 thì kết luận là YES. Kết quả cần in là YES." },
    { input: "30\n2\n2023\n", output: "NO", explain: "Dữ liệu vào là 30 , 2 , 2023. Xét ngày 30 tháng 2 năm 2023 thì kết luận là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    d: rng.int(limit.dmin, limit.dmax),
    m: rng.int(limit.mmin, limit.mmax),
    y: rng.int(limit.ymin, limit.ymax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax);
},
  format: function (obj) {
  return String(obj.d) + "\n" + String(obj.m) + "\n" + String(obj.y);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    d: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    y: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const d = o.d;
  const m = o.m;
  const y = o.y;
  let dai = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((((m<1)) || ((m>12)) || ((d<1)))) {
      return false;
    }
    dai = 31;
    if ((m===2)) {
      if ((((((y)%(400))===0)) || ((((((y)%(4))===0)) && ((((y)%(100))!==0)))))) {
        dai = 29;
      } else {
        dai = 28;
      }
    }
    if ((((m===4)) || ((m===6)) || ((m===9)) || ((m===11)))) {
      dai = 30;
    }
    if ((d<=dai)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ d: limit.dmin, m: limit.mmin, y: limit.ymin }, { d: limit.dmax, m: limit.mmax, y: limit.ymax }];
},
  dapAn: { python: "def solve(d, m, y):\n    if m < 1 or m > 12 or d < 1:\n        return False\n    dai = 31\n    if m == 2:\n        if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):\n            dai = 29\n        else:\n            dai = 28\n    if m == 4 or m == 6 or m == 9 or (m == 11):\n        dai = 30\n    if d <= dai:\n        return True\n    return False\n\nd = int(input())\nm = int(input())\ny = int(input())\nket = solve(d, m, y)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(d, m, y):\n    return False\n\nd = int(input())\nm = int(input())\ny = int(input())\nket = solve(d, m, y)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So ngày với độ dài tháng, có xét năm nhuận.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ngaynam",
  cat: "ngaygio",
  level: "nc",
  rank: 1,
  title: "NGÀY THỨ MẤY",
  tep: "NGAYNAM",
  story: "Trên sân khấu lễ khai giảng, lớp 3/1 đang tập một tiết mục. cô Hoa phụ trách tính đây là ngày thứ bao nhiêu trong năm. Lịch treo tường được tính từ ngày đầu năm, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Ngày 1 tháng 1 là ngày thứ 1 trong năm, cộng đủ số ngày của các tháng đứng trước rồi cộng ngày đang xét. Ví dụ ngày 1 tháng 3 của năm không nhuận là ngày thứ 60. Viết kết quả của số thứ tự của ngày trong năm.",
  yeuCau: "Với một ngày hợp lệ, tính đó là ngày thứ bao nhiêu kể từ đầu năm.",
  inputSpec: "Dòng 1 ghi số nguyên d — ngày (1 ≤ d ≤ 31). Dòng 2 ghi số nguyên m — tháng (1 ≤ m ≤ 12). Dòng 3 ghi số nguyên y — năm (1 ≤ y ≤ 3000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 1 ≤ y ≤ 3000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ d ≤ 28; 1 ≤ m ≤ 12; 2020 ≤ y ≤ 2026; 60% số test còn lại ứng với 1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 1 ≤ y ≤ 3000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ d ≤ 28; 1 ≤ m ≤ 12; 2020 ≤ y ≤ 2026", limit: {"dmin": 1, "dmax": 28, "mmin": 1, "mmax": 12, "ymin": 2020, "ymax": 2026} },
    { percent: 60, note: "1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 1 ≤ y ≤ 3000", limit: {"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 1, "ymax": 3000} }
  ],
  examples: [
    { input: "10\n3\n2023\n", output: "69", explain: "Dữ liệu vào là 10 , 3 , 2023. Ngày 10 tháng 3 năm 2023 là ngày thứ 69 trong năm. Kết quả cần in là 69." },
    { input: "15\n5\n2024\n", output: "136", explain: "Dữ liệu vào là 15 , 5 , 2024. Ngày 15 tháng 5 năm 2024 là ngày thứ 136 trong năm. Kết quả cần in là 136." },
  ],
  gen: function (rng, limit) {
  var y = rng.int(limit.ymin, limit.ymax);
  var m = rng.int(limit.mmin, limit.mmax);
  var dai = SoanDe.ngayThang(m, y);
  var hi = limit.dmax < dai ? limit.dmax : dai;
  var lo = limit.dmin;
  if (lo > hi) lo = 1;
  return { d: rng.int(lo, hi), m: m, y: y };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax)) return false;
  if (!SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax)) return false;
  if (!SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax)) return false;
  return obj.d <= SoanDe.ngayThang(obj.m, obj.y);
},
  format: function (obj) {
  return String(obj.d) + "\n" + String(obj.m) + "\n" + String(obj.y);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    d: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    y: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const d = o.d;
  const m = o.m;
  const y = o.y;
  let t = 0;
  let i = 0;
  let dai = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 0;
    i = 1;
    while ((i<m)) {
      dai = 31;
      if ((i===2)) {
        if ((((((y)%(400))===0)) || ((((((y)%(4))===0)) && ((((y)%(100))!==0)))))) {
          dai = 29;
        } else {
          dai = 28;
        }
      }
      if ((((i===4)) || ((i===6)) || ((i===9)) || ((i===11)))) {
        dai = 30;
      }
      t = ((t)+(dai));
      i = ((i)+(1));
    }
    return ((t)+(d));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ d: limit.dmin, m: limit.mmin, y: limit.ymin }, { d: limit.dmax, m: limit.mmax, y: limit.ymax }];
},
  dapAn: { python: "def solve(d, m, y):\n    t = 0\n    i = 1\n    while i < m:\n        dai = 31\n        if i == 2:\n            if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):\n                dai = 29\n            else:\n                dai = 28\n        if i == 4 or i == 6 or i == 9 or (i == 11):\n            dai = 30\n        t = t + dai\n        i = i + 1\n    return t + d\n\nd = int(input())\nm = int(input())\ny = int(input())\nprint(solve(d, m, y))" },
  starter: "def solve(d, m, y):\n    return 0\n\nd = int(input())\nm = int(input())\ny = int(input())\nprint(solve(d, m, y))",
  idea: "Cộng độ dài các tháng trước rồi cộng d.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "congngay",
  cat: "ngaygio",
  level: "nc",
  rank: 2,
  title: "THÊM NGÀY",
  tep: "CONGNGAY",
  story: "Mưa lất phất ngoài cửa, lớp 3/4 ở lại đêm Trung thu xóm. thầy Nam đề nghị cả lớp tính ngày kết thúc sau một chuyến đi dài. Lịch trình ghi rõ ngày xuất phát và số ngày đi, và mọi người im lặng một chút để nhớ đúng điều kiện rồi mới làm tiếp. Từ ngày xuất phát, lần lượt sang ngày hôm sau đúng k lần, có sang tháng và sang năm khi cần. Ví dụ ngày 28 tháng 2 năm 2023 thêm 1 ngày thì đến ngày 1 tháng 3 năm 2023. Tìm giúp tổ ngày, tháng và năm sau khi thêm k ngày.",
  yeuCau: "Cho một ngày hợp lệ và số ngày k. In ngày, tháng, năm sau khi cộng thêm k ngày.",
  inputSpec: "Dòng 1 ghi số nguyên d — ngày xuất phát (1 ≤ d ≤ 31). Dòng 2 ghi số nguyên m — tháng xuất phát (1 ≤ m ≤ 12). Dòng 3 ghi số nguyên y — năm xuất phát (2000 ≤ y ≤ 2035). Dòng 4 ghi số nguyên k — số ngày cần thêm (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra ba số trên một dòng, cách nhau bởi một dấu cách: ngày, tháng, năm.",
  gioiHan: "1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 2000 ≤ y ≤ 2035; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ d ≤ 28; 1 ≤ m ≤ 12; 2020 ≤ y ≤ 2026; 1 ≤ k ≤ 20; 60% số test còn lại ứng với 1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 2000 ≤ y ≤ 2035; 1 ≤ k ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ d ≤ 28; 1 ≤ m ≤ 12; 2020 ≤ y ≤ 2026; 1 ≤ k ≤ 20", limit: {"dmin": 1, "dmax": 28, "mmin": 1, "mmax": 12, "ymin": 2020, "ymax": 2026, "kmin": 1, "kmax": 20} },
    { percent: 60, note: "1 ≤ d ≤ 31; 1 ≤ m ≤ 12; 2000 ≤ y ≤ 2035; 1 ≤ k ≤ 1000000", limit: {"dmin": 1, "dmax": 31, "mmin": 1, "mmax": 12, "ymin": 2000, "ymax": 2035, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "10\n3\n2024\n5\n", output: "15 3 2024", explain: "Dữ liệu vào là 10 , 3 , 2024 , 5. Từ ngày 10 tháng 3 năm 2024 thêm 5 ngày thì đến 15 3 2024. Kết quả cần in là 15 3 2024." },
    { input: "20\n6\n2023\n12\n", output: "2 7 2023", explain: "Dữ liệu vào là 20 , 6 , 2023 , 12. Từ ngày 20 tháng 6 năm 2023 thêm 12 ngày thì đến 2 7 2023. Kết quả cần in là 2 7 2023." },
  ],
  gen: function (rng, limit) {
  var y = rng.int(limit.ymin, limit.ymax);
  var m = rng.int(limit.mmin, limit.mmax);
  var dai = SoanDe.ngayThang(m, y);
  var hi = limit.dmax < dai ? limit.dmax : dai;
  var lo = limit.dmin;
  if (lo > hi) lo = 1;
  return { d: rng.int(lo, hi), m: m, y: y, k: rng.int(limit.kmin, limit.kmax) };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax)) return false;
  if (!SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax)) return false;
  if (!SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  return obj.d <= SoanDe.ngayThang(obj.m, obj.y);
},
  format: function (obj) {
  return String(obj.d) + "\n" + String(obj.m) + "\n" + String(obj.y) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    d: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    y: parseInt(lines[2], 10),
    k: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  let d = o.d;
  let m = o.m;
  let y = o.y;
  const k = o.k;
  let i = 0;
  let dai = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<k)) {
      dai = 31;
      if ((m===2)) {
        if ((((((y)%(400))===0)) || ((((((y)%(4))===0)) && ((((y)%(100))!==0)))))) {
          dai = 29;
        } else {
          dai = 28;
        }
      }
      if ((((m===4)) || ((m===6)) || ((m===9)) || ((m===11)))) {
        dai = 30;
      }
      d = ((d)+(1));
      if ((d>dai)) {
        d = 1;
        m = ((m)+(1));
        if ((m>12)) {
          m = 1;
          y = ((y)+(1));
        }
      }
      i = ((i)+(1));
    }
    return [d,m,y];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ d: limit.dmin, m: limit.mmin, y: limit.ymin, k: limit.kmin }, { d: limit.dmax, m: limit.mmax, y: limit.ymax, k: limit.kmax }];
},
  dapAn: { python: "def solve(d, m, y, k):\n    i = 0\n    while i < k:\n        dai = 31\n        if m == 2:\n            if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):\n                dai = 29\n            else:\n                dai = 28\n        if m == 4 or m == 6 or m == 9 or (m == 11):\n            dai = 30\n        d = d + 1\n        if d > dai:\n            d = 1\n            m = m + 1\n            if m > 12:\n                m = 1\n                y = y + 1\n        i = i + 1\n    return (d, m, y)\n\nd = int(input())\nm = int(input())\ny = int(input())\nk = int(input())\nket = solve(d, m, y, k)\nprint(*ket)" },
  starter: "def solve(d, m, y, k):\n    return [0]\n\nd = int(input())\nm = int(input())\ny = int(input())\nk = int(input())\nket = solve(d, m, y, k)\nprint(*ket)",
  idea: "Lặp k lần sang ngày kế. Subtest lớn vẫn kịp vì k không quá một triệu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongds",
  cat: "dayso",
  level: "de",
  rank: 1,
  title: "TỔNG DÃY SỐ",
  tep: "TONGDS",
  story: "Sáng thứ bảy, nhà văn hóa phường đông hơn thường lệ. cô Lan cùng lớp 4/2 đang cộng điểm các chặng chạy. Mỗi bạn ghi một số điểm lên thẻ giấy, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Lấy hết các số trên dòng thứ hai, cộng từ trái sang phải, không bỏ một số nào. Ví dụ dãy 2 5 1 thì lấy 2 cộng 5 cộng 1 và được 8. Báo lại cho cô tổng các số trong dãy.",
  yeuCau: "Tính tổng tất cả các số trong dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lượng số (1 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số cần cộng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 100; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 1, "nmax": 30, "amin": 1, "amax": 100} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n2 5 3 4\n", output: "14", explain: "Dữ liệu vào là 4 , 2 5 3 4. Cộng các số 2 5 3 4 được 14. Kết quả cần in là 14." },
    { input: "3\n8 1 6\n", output: "15", explain: "Dữ liệu vào là 3 , 8 1 6. Cộng các số 8 1 6 được 15. Kết quả cần in là 15." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng lần lượt từng phần tử.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lonnhat",
  cat: "dayso",
  level: "de",
  rank: 2,
  title: "SỐ LỚN NHẤT",
  tep: "LONNHAT",
  story: "Nhân dịp Tết Trung thu, lớp 4/5 nhận một việc ở hiệu sách trên đường Hà Huy Tập. Bạn bác Tư xung phong tìm điểm cao nhất buổi thi. Các thẻ điểm được xếp thành một hàng, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đi lần lượt từng số và chỉ giữ lại số nào lớn hơn số đang nhớ. Ví dụ dãy 3 8 2 thì số lớn nhất giữ lại là 8. Lập kết quả cho số lớn nhất trong dãy.",
  yeuCau: "Tìm số lớn nhất trong dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn dự thi (1 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — điểm của từng bạn (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 30; 0 ≤ mỗi số ≤ 100; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 30; 0 ≤ mỗi số ≤ 100", limit: {"nmin": 1, "nmax": 30, "amin": 0, "amax": 100} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n3 8 2 5\n", output: "8", explain: "Dữ liệu vào là 4 , 3 8 2 5. Trong dãy 3 8 2 5, số lớn nhất là 8. Kết quả cần in là 8." },
    { input: "3\n4 1 7\n", output: "7", explain: "Dữ liệu vào là 3 , 4 1 7. Trong dãy 4 1 7, số lớn nhất là 7. Kết quả cần in là 7." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let m = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = a[0];
    i = 1;
    while ((i<n)) {
      if ((a[i]>m)) {
        m = a[i];
      }
      i = ((i)+(1));
    }
    return m;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    m = a[0]\n    i = 1\n    while i < n:\n        if a[i] > m:\n            m = a[i]\n        i = i + 1\n    return m\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Duyệt một lượt, giữ giá trị lớn hơn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tangdan",
  cat: "dayso",
  level: "de",
  rank: 3,
  title: "DÃY TĂNG",
  tep: "TANGDAN",
  story: "Sáng nay tiệm bánh gần trường thoang thoảng mùi giấy mới. chú Hải mở vở, cùng lớp 5/1 xem các mốc chiều cao có đi lên đều không. Các mốc được cắm theo đúng thứ tự trong sân, nên thầy khoanh những chỗ dễ nhầm để các bạn khỏi tính lệch kết quả. Dãy được gọi là đi lên nếu mỗi số đứng sau không nhỏ hơn số đứng ngay trước nó, cho phép hai số cạnh nhau bằng nhau. Ví dụ 1 3 3 là đi lên, còn 2 5 4 thì không. Xác định giúp các bạn YES nếu dãy đi lên, NO nếu không.",
  yeuCau: "Cho biết dãy có đi lên theo quy tắc trên hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số mốc chiều cao (1 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — chiều cao từng mốc (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 100; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 1, "nmax": 30, "amin": 1, "amax": 100} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 3 3 8\n", output: "YES", explain: "Dữ liệu vào là 4 , 1 3 3 8. Xét dãy 1 3 3 8 thì kết luận là YES. Kết quả cần in là YES." },
    { input: "4\n2 5 4 9\n", output: "NO", explain: "Dữ liệu vào là 4 , 2 5 4 9. Xét dãy 2 5 4 9 thì kết luận là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 1;
    while ((i<n)) {
      if ((a[i]<a[((i)-(1))])) {
        return false;
      }
      i = ((i)+(1));
    }
    return true;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    i = 1\n    while i < n:\n        if a[i] < a[i - 1]:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So từng cặp cạnh nhau.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demlon",
  cat: "dayso",
  level: "tb",
  rank: 1,
  title: "ĐẾM SỐ LỚN",
  tep: "DEMLON",
  story: "Cô giáo kéo bảng ở bưu điện nhỏ và gọi bà Năm. lớp 5/2 im lặng để nghe cách đếm những quả nặng hơn mốc. Quả nào cũng đã được cân và ghi số, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Chỉ đếm những số lớn hơn đúng k, số bằng k thì không tính. Ví dụ với k bằng 3 và dãy 1 4 3 6 thì có hai số 4 và 6. Đưa ra số lượng số lớn hơn k.",
  yeuCau: "Đếm có bao nhiêu số trong dãy lớn hơn k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số quả cân (1 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — mốc cân cần vượt (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — khối lượng từng quả (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 30; 1 ≤ k ≤ 50; 1 ≤ mỗi số ≤ 100; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 30; 1 ≤ k ≤ 50; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 1, "nmax": 30, "kmin": 1, "kmax": 50, "amin": 1, "amax": 100} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n3\n1 4 3 6 2\n", output: "2", explain: "Dữ liệu vào là 5 , 3 , 1 4 3 6 2. Với k = 3 và dãy 1 4 3 6 2, có 2 số lớn hơn k. Kết quả cần in là 2." },
    { input: "4\n5\n8 5 9 6\n", output: "3", explain: "Dữ liệu vào là 4 , 5 , 8 5 9 6. Với k = 5 và dãy 8 5 9 6, có 3 số lớn hơn k. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var k = rng.int(limit.kmin, limit.kmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var k = parseInt(lines[1], 10);
  var a = lines[2].trim() ? lines[2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, k: k, a: a };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  const a = o.a;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]>k)) {
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] > k:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đếm phần tử lớn hơn k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "minmax",
  cat: "dayso",
  level: "tb",
  rank: 2,
  title: "NHỎ VÀ LỚN",
  tep: "MINMAX",
  story: "Sau tiết chào cờ, lớp 5/3 kéo ra phòng y tế học đường. ông Bình cầm phấn, bắt đầu ghi nhiệt độ thấp nhất và cao nhất. Sổ đo được mở ở trang buổi sáng, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đi một lượt qua cả dãy, nhớ số nhỏ nhất và số lớn nhất, rồi viết số nhỏ trước, số lớn sau. Ví dụ dãy 3 8 2 cho ra 2 8. Hãy tính số nhỏ nhất và số lớn nhất.",
  yeuCau: "Tìm số nhỏ nhất và số lớn nhất, in trên một dòng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số nhiệt độ đã đo (1 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các nhiệt độ (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 30; 0 ≤ mỗi số ≤ 100; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 30; 0 ≤ mỗi số ≤ 100", limit: {"nmin": 1, "nmax": 30, "amin": 0, "amax": 100} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n3 8 2 5\n", output: "2 8", explain: "Dữ liệu vào là 4 , 3 8 2 5. Dãy 3 8 2 5 có nhỏ nhất và lớn nhất là 2 8. Kết quả cần in là 2 8." },
    { input: "3\n6 6 4\n", output: "4 6", explain: "Dữ liệu vào là 3 , 6 6 4. Dãy 6 6 4 có nhỏ nhất và lớn nhất là 4 6. Kết quả cần in là 4 6." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let nho = 0;
  let lon = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    nho = a[0];
    lon = a[0];
    i = 1;
    while ((i<n)) {
      if ((a[i]<nho)) {
        nho = a[i];
      }
      if ((a[i]>lon)) {
        lon = a[i];
      }
      i = ((i)+(1));
    }
    return [nho,lon];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    nho = a[0]\n    lon = a[0]\n    i = 1\n    while i < n:\n        if a[i] < nho:\n            nho = a[i]\n        if a[i] > lon:\n            lon = a[i]\n        i = i + 1\n    return (nho, lon)\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Một lượt vừa lấy min vừa lấy max.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vitri",
  cat: "dayso",
  level: "tb",
  rank: 3,
  title: "VỊ TRÍ ĐẦU",
  tep: "VITRI",
  story: "cô Yến đến vườn rau của lớp từ sớm, xếp sẵn đồ dùng. Khi tổ trực nhật vào đủ, cả nhóm tìm ngăn tủ đầu tiên ghi đúng số. Các ngăn được đánh số từ 1 trở đi, và ai cũng gật đầu khi đã hiểu đúng quy tắc rồi. Dò từ trái sang phải và trả về vị trí đầu tiên có đúng số k, vị trí tính từ 1, còn nếu không có số k thì in -1. Ví dụ tìm 4 trong dãy 1 4 3 thì ra vị trí 2. Các bạn cần tìm vị trí đầu tiên của k, hoặc -1 nếu không có.",
  yeuCau: "Tìm vị trí đầu tiên của k trong dãy. In -1 nếu không thấy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngăn tủ (1 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số cần tìm (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — số ghi trên từng ngăn (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 30; 1 ≤ k ≤ 50; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 30; 1 ≤ k ≤ 50; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 1, "nmax": 30, "kmin": 1, "kmax": 50, "amin": 1, "amax": 50} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n4\n1 4 3 4 2\n", output: "2", explain: "Dữ liệu vào là 5 , 4 , 1 4 3 4 2. Tìm 4 trong dãy 1 4 3 4 2 được vị trí 2. Kết quả cần in là 2." },
    { input: "4\n7\n7 1 2 9\n", output: "1", explain: "Dữ liệu vào là 4 , 7 , 7 1 2 9. Tìm 7 trong dãy 7 1 2 9 được vị trí 1. Kết quả cần in là 1." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var k = rng.int(limit.kmin, limit.kmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var k = parseInt(lines[1], 10);
  var a = lines[2].trim() ? lines[2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, k: k, a: a };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  const a = o.a;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      if ((a[i]===k)) {
        return ((i)+(1));
      }
      i = ((i)+(1));
    }
    return (-(1));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < n:\n        if a[i] == k:\n            return i + 1\n        i = i + 1\n    return -1\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Dò từ trái, trả chỉ số 1-based hoặc -1.",
  choAm: true
});

SoanDe.dangKyBai({
  id: "nghich",
  cat: "dayso",
  level: "nc",
  rank: 1,
  title: "CẶP NGHỊCH",
  tep: "NGHICH",
  story: "Trên bàn ở bãi biển Xuân Thiều có một tờ giấy ghi quy tắc. Minh đọc to cho đội sao đỏ rồi cùng đếm các cặp bạn đứng ngược chiều cao. Hàng được xếp từ trái sang phải, và mọi người im lặng một chút để nhớ đúng điều kiện rồi mới làm tiếp. Một cặp nghịch là hai vị trí i đứng trước j nhưng số ở i lại lớn hơn số ở j, hãy đếm mọi cặp như vậy. Ví dụ dãy 3 1 2 có hai cặp là 3 với 1 và 3 với 2. Cô nhờ cả lớp xác định số cặp nghịch trong dãy.",
  yeuCau: "Đếm số cặp đứng trước mà lại cao hơn người đứng sau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số học sinh xếp hàng (2 ≤ n ≤ 800). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — chiều cao từ trái sang (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 100; 60% số test còn lại ứng với 2 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 2, "nmax": 40, "amin": 1, "amax": 100} },
    { percent: 60, note: "2 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 800, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n2 1 4 3\n", output: "2", explain: "Dữ liệu vào là 4 , 2 1 4 3. Dãy 2 1 4 3 có 2 cặp nghịch. Kết quả cần in là 2." },
    { input: "3\n3 2 1\n", output: "3", explain: "Dữ liệu vào là 3 , 3 2 1. Dãy 3 2 1 có 3 cặp nghịch. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let d = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      while ((j<n)) {
        if ((a[i]>a[j])) {
          d = ((d)+(1));
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[i] > a[j]:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Thử mọi cặp i < j.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "plat",
  cat: "dayso",
  level: "nc",
  rank: 2,
  title: "DÃY BẰNG NHAU",
  tep: "DAYBANG",
  story: "Buổi sinh hoạt ở đồi thông Hòa Bắc vừa kết thúc. câu lạc bộ tin học ở lại, nhờ Lan tìm đoạn đá cùng màu dài nhất. Đá được xếp sát nhau thành một hàng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đoạn hợp lệ là một khúc các số đứng liền và bằng nhau, hãy tìm khúc dài nhất rồi in đúng độ dài của khúc đó. Ví dụ dãy 5 5 5 1 1 có đoạn dài nhất là 3. In ra độ dài đoạn số bằng nhau dài nhất.",
  yeuCau: "Tìm độ dài lớn nhất của một đoạn các số liên tiếp bằng nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số viên đá (1 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — màu của từng viên, ghi bằng số (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 1, "nmax": 40, "amin": 1, "amax": 20} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "6\n1 1 1 2 2 2\n", output: "3", explain: "Dữ liệu vào là 6 , 1 1 1 2 2 2. Dãy 1 1 1 2 2 2 có đoạn bằng nhau dài nhất là 3. Kết quả cần in là 3." },
    { input: "5\n4 7 7 7 7\n", output: "4", explain: "Dữ liệu vào là 5 , 4 7 7 7 7. Dãy 4 7 7 7 7 có đoạn bằng nhau dài nhất là 4. Kết quả cần in là 4." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let dai = 0;
  let cur = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dai = 1;
    cur = 1;
    i = 1;
    while ((i<n)) {
      if ((a[i]===a[((i)-(1))])) {
        cur = ((cur)+(1));
        if ((cur>dai)) {
          dai = cur;
        }
      } else {
        cur = 1;
      }
      i = ((i)+(1));
    }
    return dai;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    dai = 1\n    cur = 1\n    i = 1\n    while i < n:\n        if a[i] == a[i - 1]:\n            cur = cur + 1\n            if cur > dai:\n                dai = cur\n        else:\n            cur = 1\n        i = i + 1\n    return dai\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Nhớ độ dài khúc đang chạy.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daoxau",
  cat: "xau",
  level: "de",
  rank: 1,
  title: "ĐẢO XÂU",
  tep: "DAOXAU",
  story: "Gió nhẹ ngoài làng gốm Non Nước. Hà trải các mảnh giấy xuống đất và lớp 3/1 cùng đọc lại dòng chữ từ phải sang trái. Dòng chữ được viết trên một băng giấy, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Viết lại từng ký tự từ ký tự cuối cùng về phía ký tự đầu, giữ nguyên từng chữ và không chèn thêm dấu cách nào. Ví dụ xâu hoc được đọc ngược thành coh. Giúp Hà tìm xâu đọc ngược.",
  yeuCau: "Đảo thứ tự các ký tự của xâu rồi in xâu mới.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường cần đọc ngược (độ dài từ 1 đến 2000).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 1 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 1 đến 30; 60% số test còn lại ứng với độ dài xâu từ 1 đến 2000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 1 đến 30", limit: {"lmin": 1, "lmax": 30} },
    { percent: 60, note: "độ dài xâu từ 1 đến 2000", limit: {"lmin": 1, "lmax": 2000} }
  ],
  examples: [
    { input: "chao\n", output: "oahc", explain: "Dữ liệu vào là chao. Đảo xâu đã cho được oahc. Kết quả cần in là oahc." },
    { input: "hocsinh\n", output: "hniscoh", explain: "Dữ liệu vào là hocsinh. Đảo xâu đã cho được hniscoh. Kết quả cần in là hniscoh." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s;
},
  parse: function (text) {
  return { s: String(text).trim() };
},
  solve: function(o) {
  const s = o.s;
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    i = (((s).length)-(1));
    while ((i>=0)) {
      t = ((t)+(s[i]));
      i = ((i)-(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    t = ''\n    i = len(s) - 1\n    while i >= 0:\n        t = t + s[i]\n        i = i - 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Ghép ký tự từ cuối về đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demchaa",
  cat: "xau",
  level: "de",
  rank: 2,
  title: "ĐẾM CHỮ A",
  tep: "DEMCHUA",
  story: "Trong xưởng đèn lồng, tiếng cười còn vang. Khoa vỗ tay ra hiệu, lớp 3/4 bắt đầu đếm chữ a trên băng rôn. Băng rôn chỉ gồm chữ thường, không dấu cách, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đi từ trái sang phải và cộng thêm một mỗi lần gặp đúng chữ a, mọi chữ khác đều bỏ qua không đếm. Ví dụ xâu mama có đúng hai chữ a nằm cách nhau. Cho biết số lần chữ a xuất hiện.",
  yeuCau: "Đếm số ký tự a trong xâu.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 1 đến 2000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 1 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 1 đến 40; 60% số test còn lại ứng với độ dài xâu từ 1 đến 2000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 1 đến 40", limit: {"lmin": 1, "lmax": 40} },
    { percent: 60, note: "độ dài xâu từ 1 đến 2000", limit: {"lmin": 1, "lmax": 2000} }
  ],
  examples: [
    { input: "banana\n", output: "3", explain: "Dữ liệu vào là banana. Đếm chữ a trong xâu đã cho được 3. Kết quả cần in là 3." },
    { input: "mai\n", output: "1", explain: "Dữ liệu vào là mai. Đếm chữ a trong xâu đã cho được 1. Kết quả cần in là 1." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s;
},
  parse: function (text) {
  return { s: String(text).trim() };
},
  solve: function(o) {
  const s = o.s;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<(s).length)) {
      if ((s[i]==="a")) {
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    d = 0\n    i = 0\n    while i < len(s):\n        if s[i] == 'a':\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Đếm ký tự bằng a.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daucuoi",
  cat: "xau",
  level: "de",
  rank: 3,
  title: "ĐẦU VÀ CUỐI",
  tep: "DAUCUOI",
  story: "Thầy tổng phụ trách ghé sân cầu lông đúng lúc lớp 4/2 đang rối. Thầy nhờ My so chữ đầu và chữ cuối của mật hiệu. Mỗi tổ nhận một mật hiệu viết thường, nên tổ trưởng nhắc lại để bạn nào đến muộn cũng theo kịp. Chỉ cần nhìn ký tự đầu tiên và ký tự cuối cùng: nếu hai ký tự đó giống nhau thì in YES, nếu khác nhau thì in NO. Ví dụ xâu level có chữ đầu và chữ cuối đều là l nên là YES. Viết kết quả của YES nếu ký tự đầu trùng ký tự cuối, nếu không thì NO.",
  yeuCau: "Cho biết ký tự đầu và ký tự cuối của xâu có giống nhau không.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 1 đến 2000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "độ dài xâu từ 1 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 1 đến 40; 60% số test còn lại ứng với độ dài xâu từ 1 đến 2000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "độ dài xâu từ 1 đến 40", limit: {"lmin": 1, "lmax": 40} },
    { percent: 60, note: "độ dài xâu từ 1 đến 2000", limit: {"lmin": 1, "lmax": 2000} }
  ],
  examples: [
    { input: "aba\n", output: "YES", explain: "Dữ liệu vào là aba. Xét xâu đã cho thì kết luận là YES. Kết quả cần in là YES." },
    { input: "hoc\n", output: "NO", explain: "Dữ liệu vào là hoc. Xét xâu đã cho thì kết luận là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s;
},
  parse: function (text) {
  return { s: String(text).trim() };
},
  solve: function(o) {
  const s = o.s;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((s[0]===s[(((s).length)-(1))])) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    if s[0] == s[len(s) - 1]:\n        return True\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s):\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So ký tự đầu với ký tự cuối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doixung",
  cat: "xau",
  level: "tb",
  rank: 1,
  title: "XÂU ĐỐI XỨNG",
  tep: "DOIXUNG",
  story: "Cuối buổi ở bể bơi thiếu nhi, lớp 4/5 còn một việc chưa xong. Tuấn ngồi xuống và kiểm tra mật hiệu đọc xuôi ngược như nhau. Mật hiệu được viết trên một hàng chữ, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xâu đối xứng khi ký tự thứ nhất trùng ký tự cuối, ký tự thứ hai trùng ký tự áp cuối, và cứ thế vào giữa. Ví dụ aba là đối xứng, còn abc thì không. Tìm giúp tổ YES nếu xâu đối xứng, NO nếu không.",
  yeuCau: "Cho biết xâu có đọc xuôi và đọc ngược giống nhau hay không.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 1 đến 2000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "độ dài xâu từ 1 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 1 đến 40; 60% số test còn lại ứng với độ dài xâu từ 1 đến 2000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "độ dài xâu từ 1 đến 40", limit: {"lmin": 1, "lmax": 40} },
    { percent: 60, note: "độ dài xâu từ 1 đến 2000", limit: {"lmin": 1, "lmax": 2000} }
  ],
  examples: [
    { input: "radar\n", output: "YES", explain: "Dữ liệu vào là radar. So hai đầu xâu đã cho thì kết luận là YES. Kết quả cần in là YES." },
    { input: "hocba\n", output: "NO", explain: "Dữ liệu vào là hocba. So hai đầu xâu đã cho thì kết luận là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s;
},
  parse: function (text) {
  return { s: String(text).trim() };
},
  solve: function(o) {
  const s = o.s;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    j = (((s).length)-(1));
    while ((i<j)) {
      if ((s[i]!==s[j])) {
        return false;
      }
      i = ((i)+(1));
      j = ((j)-(1));
    }
    return true;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    i = 0\n    j = len(s) - 1\n    while i < j:\n        if s[i] != s[j]:\n            return False\n        i = i + 1\n        j = j - 1\n    return True\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s):\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Hai con trỏ từ hai đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demtu",
  cat: "xau",
  level: "tb",
  rank: 2,
  title: "ĐẾM TIẾNG",
  tep: "DEMTU",
  story: "lớp 5/1 tổ chức trò chơi nhỏ tại nhà thi đấu quận. Phần của An là đếm số tiếng trên dòng khẩu hiệu. Khẩu hiệu viết thường, tiếng cách nhau bằng dấu cách, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Một tiếng là một khúc chữ liên tiếp không chứa dấu cách, và nhiều dấu cách đứng liền nhau vẫn chỉ là một khoảng ngăn. Ví dụ dòng ma ma co có đúng ba tiếng. Báo lại cho cô số tiếng trong dòng.",
  yeuCau: "Đếm có bao nhiêu tiếng trong xâu.",
  inputSpec: "Dòng duy nhất ghi một xâu — câu chữ thường, các tiếng cách nhau bởi dấu cách (độ dài từ 1 đến 2000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 1 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 1 đến 50; 60% số test còn lại ứng với độ dài xâu từ 1 đến 2000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 1 đến 50", limit: {"lmin": 1, "lmax": 50} },
    { percent: 60, note: "độ dài xâu từ 1 đến 2000", limit: {"lmin": 1, "lmax": 2000} }
  ],
  examples: [
    { input: "chao ban\n", output: "2", explain: "Dữ liệu vào là chao ban. Tách các tiếng trong dòng đã cho được 2 tiếng. Kết quả cần in là 2." },
    { input: "lop hoc tin\n", output: "3", explain: "Dữ liệu vào là lop hoc tin. Tách các tiếng trong dòng đã cho được 3 tiếng. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz ";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz ";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s;
},
  parse: function (text) {
  return { s: String(text).trim() };
},
  solve: function(o) {
  const s = o.s;
  let d = 0;
  let i = 0;
  let trong = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    trong = 0;
    while ((i<(s).length)) {
      if ((s[i]===" ")) {
        trong = 0;
      } else if ((trong===0)) {
        d = ((d)+(1));
        trong = 1;
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    d = 0\n    i = 0\n    trong = 0\n    while i < len(s):\n        if s[i] == ' ':\n            trong = 0\n        elif trong == 0:\n            d = d + 1\n            trong = 1\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Đếm cụm ký tự không phải dấu cách.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lapky",
  cat: "xau",
  level: "tb",
  rank: 3,
  title: "LẶP KÝ TỰ",
  tep: "LAPKY",
  story: "Một hộp đồ được chuyển tới thư viện lưu động. Chi mở nắp, mời lớp 5/2 cùng viết mỗi chữ trên biển thành hai lần. Biển gỗ chỉ còn một dòng chữ thường, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Với mỗi ký tự, viết ký tự đó hai lần liền nhau rồi mới sang ký tự sau, giữ đúng thứ tự cũ. Ví dụ xâu ma trở thành mmaa. Lập kết quả cho xâu sau khi nhân đôi từng ký tự.",
  yeuCau: "In xâu mới trong đó mỗi ký tự được viết hai lần.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 1 đến 1000).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 1 đến 1000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 1 đến 20; 60% số test còn lại ứng với độ dài xâu từ 1 đến 1000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 1 đến 20", limit: {"lmin": 1, "lmax": 20} },
    { percent: 60, note: "độ dài xâu từ 1 đến 1000", limit: {"lmin": 1, "lmax": 1000} }
  ],
  examples: [
    { input: "ab\n", output: "aabb", explain: "Dữ liệu vào là ab. Nhân đôi từng ký tự của xâu đã cho được aabb. Kết quả cần in là aabb." },
    { input: "xyz\n", output: "xxyyzz", explain: "Dữ liệu vào là xyz. Nhân đôi từng ký tự của xâu đã cho được xxyyzz. Kết quả cần in là xxyyzz." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s;
},
  parse: function (text) {
  return { s: String(text).trim() };
},
  solve: function(o) {
  const s = o.s;
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    i = 0;
    while ((i<(s).length)) {
      t = ((((t)+(s[i])))+(s[i]));
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        t = t + s[i] + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Nối mỗi ký tự với chính nó.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demcum",
  cat: "xau",
  level: "nc",
  rank: 1,
  title: "ĐẾM CỤM",
  tep: "DEMCUM",
  story: "Trên sân khấu sân đình làng, lớp 5/3 đang tập một tiết mục. Đạt phụ trách đếm các cụm chữ giống nhau nằm liền. Dây đèn được ghi bằng một xâu chữ, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Một cụm là khúc dài nhất gồm toàn ký tự giống nhau, hết cụm này mà gặp ký tự khác thì bắt đầu cụm mới. Ví dụ aab có hai cụm, còn ccc chỉ có một cụm. Xác định giúp các bạn số cụm ký tự giống nhau liên tiếp.",
  yeuCau: "Đếm số cụm ký tự giống nhau nằm liền nhau.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 1 đến 2000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 1 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 1 đến 40; 60% số test còn lại ứng với độ dài xâu từ 1 đến 2000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 1 đến 40", limit: {"lmin": 1, "lmax": 40} },
    { percent: 60, note: "độ dài xâu từ 1 đến 2000", limit: {"lmin": 1, "lmax": 2000} }
  ],
  examples: [
    { input: "aabbb\n", output: "2", explain: "Dữ liệu vào là aabbb. Chia xâu đã cho thành các cụm được 2 cụm. Kết quả cần in là 2." },
    { input: "abcda\n", output: "5", explain: "Dữ liệu vào là abcda. Chia xâu đã cho thành các cụm được 5 cụm. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s;
},
  parse: function (text) {
  return { s: String(text).trim() };
},
  solve: function(o) {
  const s = o.s;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 1;
    i = 1;
    while ((i<(s).length)) {
      if ((s[i]!==s[((i)-(1))])) {
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    d = 1\n    i = 1\n    while i < len(s):\n        if s[i] != s[i - 1]:\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Tăng đếm mỗi khi ký tự đổi.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nenxau",
  cat: "xau",
  level: "nc",
  rank: 2,
  title: "NÉN XÂU",
  tep: "NENXAU",
  story: "Mưa lất phất ngoài cửa, tổ trực nhật ở lại phòng thí nghiệm nhỏ. Hương đề nghị cả lớp ghi gọn từng cụm chữ trên dây đèn. Dây đèn được mô tả bằng một xâu chữ thường, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Mỗi cụm chữ giống nhau được ghi bằng chính chữ đó rồi đến số lần xuất hiện liền nhau, không có dấu cách. Ví dụ xâu aabc được nén thành a2b1c1. Đưa ra xâu đã nén theo từng cụm.",
  yeuCau: "Nén xâu bằng cách ghi mỗi cụm ký tự giống nhau cùng với số lần.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường cần nén (độ dài từ 1 đến 2000).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 1 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 1 đến 40; 60% số test còn lại ứng với độ dài xâu từ 1 đến 2000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 1 đến 40", limit: {"lmin": 1, "lmax": 40} },
    { percent: 60, note: "độ dài xâu từ 1 đến 2000", limit: {"lmin": 1, "lmax": 2000} }
  ],
  examples: [
    { input: "aabbb\n", output: "a2b3", explain: "Dữ liệu vào là aabbb. Nén xâu đã cho được a2b3. Kết quả cần in là a2b3." },
    { input: "cc\n", output: "c2", explain: "Dữ liệu vào là cc. Nén xâu đã cho được c2. Kết quả cần in là c2." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s;
},
  parse: function (text) {
  return { s: String(text).trim() };
},
  solve: function(o) {
  const s = o.s;
  let t = 0;
  let i = 0;
  let c = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    i = 0;
    while ((i<(s).length)) {
      c = s[i];
      d = 0;
      while ((((i<(s).length)) && ((s[i]===c)))) {
        d = ((d)+(1));
        i = ((i)+(1));
      }
      t = ((((t)+(c)))+(String(d)));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        c = s[i]\n        d = 0\n        while i < len(s) and s[i] == c:\n            d = d + 1\n            i = i + 1\n        t = t + c + str(d)\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Gom ký tự lặp và ghi số lần.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demchan",
  cat: "dem",
  level: "de",
  rank: 1,
  title: "ĐẾM SỐ CHẴN",
  tep: "DEMCHAN",
  story: "Chiều thứ sáu, vườn dừa ngoại thành đông hơn thường lệ. Nam cùng đội sao đỏ đang đếm số áo chẵn từ 1 đến n. Áo được đánh số liên tiếp bắt đầu từ 1, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Xét mọi số nguyên từ 1 đến n và chỉ đếm những số chia hết cho 2. Ví dụ đến 6 thì các số 2, 4 và 6 được đếm, tất cả là 3 số. Hãy tính số lượng số chẵn từ 1 đến n.",
  yeuCau: "Đếm có bao nhiêu số chẵn trong các số từ 1 đến n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối của dãy số (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 100; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 100", limit: {"nmin": 1, "nmax": 100} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "7\n", output: "3", explain: "Dữ liệu vào là 7. Từ 1 đến 7 có 3 số chẵn. Kết quả cần in là 3." },
    { input: "10\n", output: "5", explain: "Dữ liệu vào là 10. Từ 1 đến 10 có 5 số chẵn. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(2))===0)) {
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i <= n:\n        if i % 2 == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm i chẵn trong đoạn 1 đến n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chandle",
  cat: "dem",
  level: "de",
  rank: 2,
  title: "CHẴN VÀ LẺ",
  tep: "CHANDLE",
  story: "Nhân dịp buổi tổng kết tháng, câu lạc bộ tin học nhận một việc ở bến xe buýt trường. Bạn Vy xung phong đếm riêng áo chẵn và áo lẻ. Tủ áo được đánh số từ 1 đến n, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Đếm số chẵn vào nhóm một, số lẻ vào nhóm hai, rồi in số lượng nhóm chẵn trước và nhóm lẻ sau. Ví dụ đến 5 thì có 2 số chẵn và 3 số lẻ. Các bạn cần tìm số lượng số chẵn và số lượng số lẻ.",
  yeuCau: "Đếm số chẵn và số lẻ từ 1 đến n, in hai số trên một dòng.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số áo cuối cùng (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 100; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 100", limit: {"nmin": 1, "nmax": 100} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "7\n", output: "3 4", explain: "Dữ liệu vào là 7. Từ 1 đến 7 có số chẵn và số lẻ là 3 4. Kết quả cần in là 3 4." },
    { input: "4\n", output: "2 2", explain: "Dữ liệu vào là 4. Từ 1 đến 4 có số chẵn và số lẻ là 2 2. Kết quả cần in là 2 2." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let c = 0;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    c = 0;
    d = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(2))===0)) {
        c = ((c)+(1));
      } else {
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    return [c,d];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    c = 0\n    d = 0\n    i = 1\n    while i <= n:\n        if i % 2 == 0:\n            c = c + 1\n        else:\n            d = d + 1\n        i = i + 1\n    return (c, d)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Một lượt đếm, tách chẵn và lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongchan",
  cat: "dem",
  level: "de",
  rank: 3,
  title: "TỔNG SỐ CHẴN",
  tep: "TONGCHAN",
  story: "Sáng nay sân trường Huỳnh Ngọc Huệ thoang thoảng mùi giấy mới. Phong mở vở, cùng lớp 3/1 cộng các số áo chẵn. Chỉ những áo mang số chẵn mới được tính điểm, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng mọi số chẵn từ 2 cho đến số chẵn lớn nhất không vượt quá n. Ví dụ n bằng 6 thì cộng 2 với 4 với 6 và được 12. Cô nhờ cả lớp xác định tổng các số chẵn từ 1 đến n.",
  yeuCau: "Tính tổng mọi số chẵn không vượt quá n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 100; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 100", limit: {"nmin": 2, "nmax": 100} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "7\n", output: "12", explain: "Dữ liệu vào là 7. Cộng các số chẵn không quá 7 được 12. Kết quả cần in là 12." },
    { input: "8\n", output: "20", explain: "Dữ liệu vào là 8. Cộng các số chẵn không quá 8 được 20. Kết quả cần in là 20." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(2))===0)) {
        s = ((s)+(i));
      }
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        if i % 2 == 0:\n            s = s + i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Nhảy bước 2 và cộng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demkhac",
  cat: "dem",
  level: "tb",
  rank: 1,
  title: "ĐẾM KHÁC NHAU",
  tep: "DEMKHAC",
  story: "Cô giáo kéo bảng ở thư viện tầng hai và gọi Quỳnh. lớp 3/4 im lặng để nghe cách đếm có bao nhiêu loại thẻ khác nhau. Thẻ được trải thành một hàng trên bàn, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Hai thẻ ghi cùng một số chỉ tính là một loại, hãy đếm xem có bao nhiêu loại khác nhau trong cả hàng thẻ. Ví dụ dãy 2 2 5 có hai loại là 2 và 5. In ra số giá trị khác nhau trong dãy.",
  yeuCau: "Đếm có bao nhiêu số khác nhau xuất hiện trong dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số thẻ (1 ≤ n ≤ 800). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số ghi trên thẻ (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 1 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 1, "nmax": 40, "amin": 1, "amax": 50} },
    { percent: 60, note: "1 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 800, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n5 1 5 2\n", output: "3", explain: "Dữ liệu vào là 4 , 5 1 5 2. Dãy 5 1 5 2 có 3 giá trị khác nhau. Kết quả cần in là 3." },
    { input: "6\n7 7 8 8 9 1\n", output: "4", explain: "Dữ liệu vào là 6 , 7 7 8 8 9 1. Dãy 7 7 8 8 9 1 có 4 giá trị khác nhau. Kết quả cần in là 4." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let d = 0;
  let i = 0;
  let j = 0;
  let moi = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      j = 0;
      moi = 1;
      while ((j<i)) {
        if ((a[j]===a[i])) {
          moi = 0;
        }
        j = ((j)+(1));
      }
      d = ((d)+(moi));
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = 0\n        moi = 1\n        while j < i:\n            if a[j] == a[i]:\n                moi = 0\n            j = j + 1\n        d = d + moi\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Với mỗi vị trí, xem đã gặp trước đó chưa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cotrung",
  cat: "dem",
  level: "tb",
  rank: 2,
  title: "CÓ TRÙNG",
  tep: "COTRUNG",
  story: "Sau tiết chào cờ, lớp 4/2 kéo ra phòng tin học. Bảo cầm phấn, bắt đầu xem có hai vé cùng mã hay không. Vé được xếp ngửa trên bàn giám thị, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Nếu có ít nhất hai vé ghi cùng một số thì in YES, còn nếu mọi số đều khác nhau thì in NO. Ví dụ dãy 4 1 4 là YES vì số 4 xuất hiện hai lần. Giúp Bảo tìm YES nếu có số bị lặp, NO nếu mọi số khác nhau.",
  yeuCau: "Cho biết trong dãy có hai số bằng nhau hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số vé (1 ≤ n ≤ 800). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — mã trên từng vé (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 1 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 1, "nmax": 40, "amin": 1, "amax": 50} },
    { percent: 60, note: "1 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 800, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 2 3 2\n", output: "YES", explain: "Dữ liệu vào là 4 , 1 2 3 2. Xét dãy 1 2 3 2 thì kết luận là YES. Kết quả cần in là YES." },
    { input: "4\n1 2 3 4\n", output: "NO", explain: "Dữ liệu vào là 4 , 1 2 3 4. Xét dãy 1 2 3 4 thì kết luận là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      while ((j<n)) {
        if ((a[i]===a[j])) {
          return true;
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[i] == a[j]:\n                return True\n            j = j + 1\n        i = i + 1\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Tìm một cặp bằng nhau.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dembang",
  cat: "dem",
  level: "tb",
  rank: 3,
  title: "ĐẾM BẰNG K",
  tep: "DEMBANG",
  story: "Trang đến hội trường trường từ sớm, xếp sẵn đồ dùng. Khi lớp 4/5 vào đủ, cả nhóm đếm bi đúng màu k. Mỗi viên bi mang một số màu, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Chỉ đếm những viên bi có số đúng bằng k, viên lớn hơn hoặc nhỏ hơn k đều bỏ qua không tính. Ví dụ khi k bằng 2 và dãy là 2 5 2 thì đếm được đúng 2 viên. Cho biết số lần k xuất hiện.",
  yeuCau: "Đếm có bao nhiêu số trong dãy bằng đúng k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bi (1 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — màu đang cần đếm (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — màu của từng viên bi (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 1, "nmax": 40, "kmin": 1, "kmax": 20, "amin": 1, "amax": 20} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n4\n4 1 4 4 2\n", output: "3", explain: "Dữ liệu vào là 5 , 4 , 4 1 4 4 2. Với k = 4 và dãy 4 1 4 4 2, đếm được 3. Kết quả cần in là 3." },
    { input: "4\n5\n5 5 1 8\n", output: "2", explain: "Dữ liệu vào là 4 , 5 , 5 5 1 8. Với k = 5 và dãy 5 5 1 8, đếm được 2. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var k = rng.int(limit.kmin, limit.kmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var k = parseInt(lines[1], 10);
  var a = lines[2].trim() ? lines[2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, k: k, a: a };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  const a = o.a;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]===k)) {
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] == k:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đếm phần tử bằng k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tansuat",
  cat: "dem",
  level: "nc",
  rank: 1,
  title: "GẶP NHIỀU NHẤT",
  tep: "TANSUAT",
  story: "Trên bàn ở sân bóng sau dãy nhà A có một tờ giấy ghi quy tắc. Huy đọc to cho lớp 5/1 rồi cùng xem một số được bầu nhiều nhất bao nhiêu phiếu. Mỗi phiếu ghi một số ứng viên, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Đếm số lần xuất hiện của từng giá trị rồi lấy số lần lớn nhất, không cần in ra giá trị đó. Ví dụ dãy 7 7 8 7 có số lần lớn nhất là 3. Viết kết quả của số lần xuất hiện nhiều nhất của một giá trị.",
  yeuCau: "Tìm số lần xuất hiện lớn nhất của một số trong dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phiếu (1 ≤ n ≤ 800). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số trên từng phiếu (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 1 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 1, "nmax": 40, "amin": 1, "amax": 30} },
    { percent: 60, note: "1 ≤ n ≤ 800; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 800, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n1 1 1 2 2\n", output: "3", explain: "Dữ liệu vào là 5 , 1 1 1 2 2. Dãy 1 1 1 2 2 có một giá trị lặp nhiều nhất 3 lần. Kết quả cần in là 3." },
    { input: "6\n4 4 5 5 5 5\n", output: "4", explain: "Dữ liệu vào là 6 , 4 4 5 5 5 5. Dãy 4 4 5 5 5 5 có một giá trị lặp nhiều nhất 4 lần. Kết quả cần in là 4." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let best = 0;
  let i = 0;
  let d = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    best = 0;
    i = 0;
    while ((i<n)) {
      d = 0;
      j = 0;
      while ((j<n)) {
        if ((a[j]===a[i])) {
          d = ((d)+(1));
        }
        j = ((j)+(1));
      }
      if ((d>best)) {
        best = d;
      }
      i = ((i)+(1));
    }
    return best;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    best = 0\n    i = 0\n    while i < n:\n        d = 0\n        j = 0\n        while j < n:\n            if a[j] == a[i]:\n                d = d + 1\n            j = j + 1\n        if d > best:\n            best = d\n        i = i + 1\n    return best\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Với mỗi giá trị, đếm tần suất rồi lấy max.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dinhday",
  cat: "dem",
  level: "nc",
  rank: 2,
  title: "ĐỈNH TRONG DÃY",
  tep: "DINHDAY",
  story: "Buổi sinh hoạt ở vườn hoa cuối sân vừa kết thúc. lớp 5/2 ở lại, nhờ Ngọc đếm các cột cao hơn cả hai cột bên. Các cột đứng sát nhau theo một hàng, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Một đỉnh là cột không nằm ở hai đầu và cao hơn cả cột ngay bên trái lẫn cột ngay bên phải, hãy đếm số đỉnh. Ví dụ dãy 1 5 1 có đúng một đỉnh là số 5. Tìm giúp tổ số đỉnh trong dãy.",
  yeuCau: "Đếm số vị trí cao hơn cả hai vị trí kề nó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số cột (1 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — chiều cao từng cột (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 100; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 1, "nmax": 40, "amin": 1, "amax": 100} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n1 3 1 4 1\n", output: "2", explain: "Dữ liệu vào là 5 , 1 3 1 4 1. Dãy 1 3 1 4 1 có 2 đỉnh. Kết quả cần in là 2." },
    { input: "7\n1 4 2 6 5 8 1\n", output: "3", explain: "Dữ liệu vào là 7 , 1 4 2 6 5 8 1. Dãy 1 4 2 6 5 8 1 có 3 đỉnh. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((((i)+(1))<n)) {
      if ((((a[i]>a[((i)-(1))])) && ((a[i]>a[((i)+(1))])))) {
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 1\n    while i + 1 < n:\n        if a[i] > a[i - 1] and a[i] > a[i + 1]:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Xét các vị trí không phải hai đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vongtron",
  cat: "mophong",
  level: "de",
  rank: 1,
  title: "ĐI VÒNG",
  tep: "VONGTRON",
  story: "Gió nhẹ ngoài căng tin giờ ra chơi. Long trải các mảnh giấy xuống đất và lớp 5/3 cùng đi tiếp trên vòng mốc quanh sân. Các mốc đánh số từ 1 đến n theo chiều kim đồng hồ, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Mỗi bước nhảy sang mốc kế tiếp, hết mốc n thì quay về mốc 1, xuất phát ở mốc s rồi đi đúng k bước. Ví dụ n bằng 4, xuất phát ở 3, đi 2 bước thì qua 4 rồi về 1. Báo lại cho cô mốc dừng lại sau k bước.",
  yeuCau: "Tính mốc đến được sau khi đi k bước trên vòng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số mốc trên vòng (2 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên s — mốc xuất phát (1 ≤ s ≤ 1000000). Dòng 3 ghi số nguyên k — số bước cần đi (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000; 1 ≤ s ≤ 1000000; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ s ≤ 30; 1 ≤ k ≤ 100; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000; 1 ≤ s ≤ 1000000; 1 ≤ k ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ s ≤ 30; 1 ≤ k ≤ 100", limit: {"nmin": 2, "nmax": 30, "smin": 1, "smax": 30, "kmin": 1, "kmax": 100} },
    { percent: 60, note: "2 ≤ n ≤ 1000000; 1 ≤ s ≤ 1000000; 1 ≤ k ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000, "smin": 1, "smax": 1000000, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "5\n2\n3\n", output: "5", explain: "Dữ liệu vào là 5 , 2 , 3. Từ mốc 2 trên vòng 5 mốc, đi 3 bước thì đến 5. Kết quả cần in là 5." },
    { input: "8\n7\n4\n", output: "3", explain: "Dữ liệu vào là 8 , 7 , 4. Từ mốc 7 trên vòng 8 mốc, đi 4 bước thì đến 3. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var s = rng.int(1, n);
  var k = rng.int(limit.kmin, limit.kmax);
  return { n: n, s: s, k: k };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!SoanDe.soNguyen(obj.s, 1, obj.n)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.s) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    s: parseInt(lines[1], 10),
    k: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const s = o.s;
  const k = o.k;
  let p = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    p = s;
    i = 0;
    while ((i<k)) {
      p = ((p)+(1));
      if ((p>n)) {
        p = 1;
      }
      i = ((i)+(1));
    }
    return p;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, s: limit.smin, k: limit.kmin }, { n: limit.nmax, s: limit.smax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, s, k):\n    p = s\n    i = 0\n    while i < k:\n        p = p + 1\n        if p > n:\n            p = 1\n        i = i + 1\n    return p\n\nn = int(input())\ns = int(input())\nk = int(input())\nprint(solve(n, s, k))" },
  starter: "def solve(n, s, k):\n    return 0\n\nn = int(input())\ns = int(input())\nk = int(input())\nprint(solve(n, s, k))",
  idea: "Mỗi bước tăng 1, quá n thì về 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "gapdoi",
  cat: "mophong",
  level: "de",
  rank: 2,
  title: "GẤP ĐÔI",
  tep: "GAPDOI",
  story: "Trong nhà xe đạp, tiếng cười còn vang. Mai vỗ tay ra hiệu, tổ trực nhật bắt đầu gấp đôi số tem cho đến khi đủ. Hộp tem đang có ít hơn mức cần, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Mỗi lượt số tem trong hộp được nhân đôi, hãy đếm cần bao nhiêu lượt để số tem không còn nhỏ hơn m. Ví dụ từ 2 gấp đôi đến khi đủ 9 thì qua 4, rồi 8, rồi 16, hết 3 lượt. Lập kết quả cho số lượt gấp đôi.",
  yeuCau: "Đếm số lần nhân đôi x cho đến khi x không nhỏ hơn m.",
  inputSpec: "Dòng 1 ghi số nguyên x — số tem ban đầu (1 ≤ x ≤ 1000000). Dòng 2 ghi số nguyên m — số tem cần đạt (2 ≤ m ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ x ≤ 1000000; 2 ≤ m ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ x ≤ 100; 2 ≤ m ≤ 1000; 60% số test còn lại ứng với 1 ≤ x ≤ 1000000; 2 ≤ m ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ x ≤ 100; 2 ≤ m ≤ 1000", limit: {"xmin": 1, "xmax": 100, "mmin": 2, "mmax": 1000} },
    { percent: 60, note: "1 ≤ x ≤ 1000000; 2 ≤ m ≤ 1000000", limit: {"xmin": 1, "xmax": 1000000, "mmin": 2, "mmax": 1000000} }
  ],
  examples: [
    { input: "3\n20\n", output: "3", explain: "Dữ liệu vào là 3 , 20. Từ 3 gấp đôi cho đến khi không nhỏ hơn 20 thì mất 3 lượt. Kết quả cần in là 3." },
    { input: "3\n10\n", output: "2", explain: "Dữ liệu vào là 3 , 10. Từ 3 gấp đôi cho đến khi không nhỏ hơn 10 thì mất 2 lượt. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  var m = rng.int(limit.mmin, limit.mmax);
  var hi = m - 1;
  if (hi > limit.xmax) hi = limit.xmax;
  var lo = limit.xmin;
  if (lo > hi) lo = hi;
  return { x: rng.int(lo, hi), m: m };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax)) return false;
  if (!SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax)) return false;
  return obj.x < obj.m;
},
  format: function (obj) {
  return String(obj.x) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    x: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  let x = o.x;
  const m = o.m;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((x<m)) {
      x = ((x)*(2));
      d = ((d)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ x: limit.xmin, m: limit.mmin }, { x: limit.xmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(x, m):\n    d = 0\n    while x < m:\n        x = x * 2\n        d = d + 1\n    return d\n\nx = int(input())\nm = int(input())\nprint(solve(x, m))" },
  starter: "def solve(x, m):\n    return 0\n\nx = int(input())\nm = int(input())\nprint(solve(x, m))",
  idea: "Nhân 2 cho đến khi đủ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "phanle",
  cat: "mophong",
  level: "de",
  rank: 3,
  title: "PHẦN LẺ",
  tep: "PHANLE",
  story: "Thầy tổng phụ trách ghé hành lang tầng một đúng lúc đội sao đỏ đang rối. Thầy nhờ Khôi chia đôi hộp bi cho đến khi còn lẻ. Hộp bi chỉ được tách khi số bi còn chẵn, nên cô yêu cầu mỗi bạn nói lại một ý chính bằng lời của chính mình. Chừng nào số bi còn chia hết cho 2 thì chia đôi và chỉ giữ một nửa, dừng khi số bi trở thành số lẻ rồi in số đó. Ví dụ 12 chia đôi còn 6, rồi còn 3, nên kết quả là 3. Xác định giúp các bạn số lẻ còn lại.",
  yeuCau: "Chia đôi n cho đến khi ra số lẻ rồi in số lẻ đó.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số bi ban đầu (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 200; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 200", limit: {"nmin": 1, "nmax": 200} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "36\n", output: "9", explain: "Dữ liệu vào là 36. Chia đôi 36 cho đến khi lẻ thì còn 9. Kết quả cần in là 9." },
    { input: "20\n", output: "5", explain: "Dữ liệu vào là 20. Chia đôi 20 cho đến khi lẻ thì còn 5. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  let n = o.n;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    while ((((n)%(2))===0)) {
      n = Math.floor((n)/(2));
    }
    return n;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    while n % 2 == 0:\n        n = n // 2\n    return n\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Chia hết cho 2 thì chia đôi.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xepchong",
  cat: "mophong",
  level: "tb",
  rank: 1,
  title: "XẾP CHỒNG",
  tep: "XEPCHONG",
  story: "Cuối buổi ở phòng truyền thống, câu lạc bộ tin học còn một việc chưa xong. Na ngồi xuống và xếp sách lên chồng rồi thỉnh thoảng lấy ra. Số 1 nghĩa là đặt thêm một quyển, số 2 nghĩa là lấy bớt một quyển, nên cô kể chậm lại từ đầu để những bạn vừa chạy vào lớp vẫn nắm được việc. Bắt đầu từ chồng trống, gặp 1 thì thêm một quyển, gặp 2 thì lấy ra một quyển nếu chồng còn sách, còn chồng trống thì bỏ qua. Ví dụ dãy 1 1 2 để lại đúng 1 quyển. Đưa ra số sách còn trên chồng.",
  yeuCau: "Mô phỏng các thao tác và in số sách còn lại.",
  inputSpec: "Dòng 1 ghi số nguyên n — số thao tác (1 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — loại thao tác, 1 là đặt thêm, 2 là lấy bớt (1 ≤ mỗi số ≤ 2).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 2; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 1, "nmax": 40, "amin": 1, "amax": 2} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 1, "nmax": 100000, "amin": 1, "amax": 2} }
  ],
  examples: [
    { input: "4\n1 1 2 1\n", output: "2", explain: "Dữ liệu vào là 4 , 1 1 2 1. Làm các thao tác 1 1 2 1 thì còn 2 quyển. Kết quả cần in là 2." },
    { input: "5\n1 1 1 1 2\n", output: "3", explain: "Dữ liệu vào là 5 , 1 1 1 1 2. Làm các thao tác 1 1 1 1 2 thì còn 3 quyển. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]===1)) {
        s = ((s)+(1));
      } else if ((s>0)) {
        s = ((s)-(1));
      }
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        if a[i] == 1:\n            s = s + 1\n        elif s > 0:\n            s = s - 1\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng 1 khi đặt, trừ 1 khi lấy nếu còn sách.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buoctoi",
  cat: "mophong",
  level: "tb",
  rank: 2,
  title: "BƯỚC TỚI MỐC",
  tep: "BUOCTOI",
  story: "lớp 3/1 tổ chức trò chơi nhỏ tại sân khấu đêm Trung thu. Phần của Dũng là xem có ghép được bước chân tới đúng vạch không. Chỉ được dùng hai loại bước, mỗi loại dùng bao nhiêu lần cũng được. Được đi một số lần bước dài a và một số lần bước dài b, kể cả khi không dùng một loại, hỏi có cách nào để tổng độ dài đúng bằng t hay không. Ví dụ a bằng 2, b bằng 4 và t bằng 6 thì đi được. Hãy tính YES nếu ghép được đúng t, NO nếu không.",
  yeuCau: "Cho biết có ghép các bước a và b thành đúng độ dài t hay không.",
  inputSpec: "Dòng 1 ghi số nguyên t — mốc cần đứng đúng (1 ≤ t ≤ 1000000). Dòng 2 ghi số nguyên a — độ dài bước loại một (1 ≤ a ≤ 1000000). Dòng 3 ghi số nguyên b — độ dài bước loại hai (1 ≤ b ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ t ≤ 1000000; 1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ t ≤ 200; 1 ≤ a ≤ 30; 1 ≤ b ≤ 30; 60% số test còn lại ứng với 1 ≤ t ≤ 1000000; 1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ t ≤ 200; 1 ≤ a ≤ 30; 1 ≤ b ≤ 30", limit: {"tmin": 1, "tmax": 200, "amin": 1, "amax": 30, "bmin": 1, "bmax": 30} },
    { percent: 60, note: "1 ≤ t ≤ 1000000; 1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000", limit: {"tmin": 1, "tmax": 1000000, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000} }
  ],
  examples: [
    { input: "11\n3\n5\n", output: "YES", explain: "Dữ liệu vào là 11 , 3 , 5. Với t = 11, a = 3 và b = 5, kết luận là YES. Kết quả cần in là YES." },
    { input: "7\n3\n5\n", output: "NO", explain: "Dữ liệu vào là 7 , 3 , 5. Với t = 7, a = 3 và b = 5, kết luận là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    t: rng.int(limit.tmin, limit.tmax),
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.t, limit.tmin, limit.tmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax);
},
  format: function (obj) {
  return String(obj.t) + "\n" + String(obj.a) + "\n" + String(obj.b);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    t: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10),
    b: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const t = o.t;
  const a = o.a;
  const b = o.b;
  let i = 0;
  let du = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((((i)*(a))<=t)) {
      du = ((t)-(((i)*(a))));
      if ((((du)%(b))===0)) {
        return true;
      }
      i = ((i)+(1));
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ t: limit.tmin, a: limit.amin, b: limit.bmin }, { t: limit.tmax, a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(t, a, b):\n    i = 0\n    while i * a <= t:\n        du = t - i * a\n        if du % b == 0:\n            return True\n        i = i + 1\n    return False\n\nt = int(input())\na = int(input())\nb = int(input())\nket = solve(t, a, b)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(t, a, b):\n    return False\n\nt = int(input())\na = int(input())\nb = int(input())\nket = solve(t, a, b)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Thử số lần dùng bước a, phần còn lại chia cho b.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "naybong",
  cat: "mophong",
  level: "tb",
  rank: 3,
  title: "NẢY BÓNG",
  tep: "NAYBALL",
  story: "Một hộp đồ được chuyển tới bến sông Hàn. Thảo mở nắp, mời lớp 3/4 cùng theo dõi quả bóng nảy giữa hai đầu thước. Thước có các ô từ 1 đến n, bóng bắt đầu ở ô 1 và đang đi tới, nên cô dừng lại giảng thêm một lượt nữa. Mỗi lần nảy bóng sang ô kế theo hướng hiện tại, và khi chạm ô 1 hoặc ô n thì lập tức đổi hướng cho lần nảy sau. Ví dụ thước 3 ô, nảy 3 lần thì đi 2, rồi 3, rồi 2. Các bạn cần tìm ô bóng đang đứng sau k lần nảy.",
  yeuCau: "Tìm ô của bóng sau đúng k lần nảy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ô trên thước (2 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — số lần nảy (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ k ≤ 100; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ k ≤ 100", limit: {"nmin": 2, "nmax": 30, "kmin": 1, "kmax": 100} },
    { percent: 60, note: "2 ≤ n ≤ 1000000; 1 ≤ k ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "4\n5\n", output: "2", explain: "Dữ liệu vào là 4 , 5. Trên thước 4 ô, sau 5 lần nảy bóng ở ô 2. Kết quả cần in là 2." },
    { input: "5\n3\n", output: "4", explain: "Dữ liệu vào là 5 , 3. Trên thước 5 ô, sau 3 lần nảy bóng ở ô 4. Kết quả cần in là 4." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  let p = 0;
  let huong = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    p = 1;
    huong = 1;
    i = 0;
    while ((i<k)) {
      if ((huong===1)) {
        p = ((p)+(1));
      } else {
        p = ((p)-(1));
      }
      if ((((p===n)) || ((p===1)))) {
        if ((huong===1)) {
          huong = 0;
        } else {
          huong = 1;
        }
      }
      i = ((i)+(1));
    }
    return p;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    p = 1\n    huong = 1\n    i = 0\n    while i < k:\n        if huong == 1:\n            p = p + 1\n        else:\n            p = p - 1\n        if p == n or p == 1:\n            if huong == 1:\n                huong = 0\n            else:\n                huong = 1\n        i = i + 1\n    return p\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Đi tới hoặc lùi, chạm biên thì đổi hướng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vongloai",
  cat: "mophong",
  level: "nc",
  rank: 1,
  title: "VÒNG LOẠI",
  tep: "VONGLOAI",
  story: "Trên sân khấu gần cầu Rồng, lớp 4/2 đang tập một tiết mục. Phúc phụ trách loại dần các bạn đứng thành vòng tròn. Bạn được đánh số từ 1 đến n theo chiều quay. Bắt đầu đếm từ bạn số 1, đếm đủ m bạn còn lại thì bạn đó ra khỏi vòng rồi đếm tiếp từ người kế bên, lặp lại cho đến khi còn một bạn. Ví dụ 5 bạn và đếm 2 thì lần lượt ra 2, 4, 1, 5 và còn bạn 3. Cô nhờ cả lớp xác định số của bạn còn lại cuối cùng.",
  yeuCau: "Tìm số của bạn cuối cùng còn đứng trong vòng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn đứng vòng tròn (2 ≤ n ≤ 2000). Dòng 2 ghi số nguyên m — bước đếm để loại (1 ≤ m ≤ 2000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 2000; 1 ≤ m ≤ 2000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ m ≤ 12; 60% số test còn lại ứng với 2 ≤ n ≤ 2000; 1 ≤ m ≤ 2000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ m ≤ 12", limit: {"nmin": 2, "nmax": 20, "mmin": 1, "mmax": 12} },
    { percent: 60, note: "2 ≤ n ≤ 2000; 1 ≤ m ≤ 2000", limit: {"nmin": 2, "nmax": 2000, "mmin": 1, "mmax": 2000} }
  ],
  examples: [
    { input: "5\n2\n", output: "3", explain: "Dữ liệu vào là 5 , 2. Với 5 bạn và bước đếm 2, bạn còn lại là 3. Kết quả cần in là 3." },
    { input: "6\n3\n", output: "1", explain: "Dữ liệu vào là 6 , 3. Với 6 bạn và bước đếm 3, bạn còn lại là 1. Kết quả cần in là 1." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const m = o.m;
  let a = 0;
  let i = 0;
  let pos = 0;
  let b = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = [];
    i = 0;
    while ((i<n)) {
      a.push(((i)+(1)));
      i = ((i)+(1));
    }
    pos = 0;
    while (((a).length>1)) {
      pos = ((((((pos)+(m)))-(1)))%((a).length));
      b = [];
      j = 0;
      while ((j<(a).length)) {
        if ((j!==pos)) {
          b.push(a[j]);
        }
        j = ((j)+(1));
      }
      a = b;
      if ((pos>=(a).length)) {
        pos = 0;
      }
    }
    return a[0];
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, m: limit.mmin }, { n: limit.nmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(n, m):\n    a = []\n    i = 0\n    while i < n:\n        a.append(i + 1)\n        i = i + 1\n    pos = 0\n    while len(a) > 1:\n        pos = (pos + m - 1) % len(a)\n        b = []\n        j = 0\n        while j < len(a):\n            if j != pos:\n                b.append(a[j])\n            j = j + 1\n        a = b\n        if pos >= len(a):\n            pos = 0\n    return a[0]\n\nn = int(input())\nm = int(input())\nprint(solve(n, m))" },
  starter: "def solve(n, m):\n    return 0\n\nn = int(input())\nm = int(input())\nprint(solve(n, m))",
  idea: "Mô phỏng vòng tròn, mỗi lượt xóa một người.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "collatz",
  cat: "mophong",
  level: "nc",
  rank: 2,
  title: "RÚT VỀ MỘT",
  tep: "RUTVE1",
  story: "Mưa lất phất ngoài cửa, lớp 4/5 ở lại bãi biển Mỹ Khê. Giang đề nghị cả lớp biến số trên bảng cho đến khi còn 1. Cô viết một số tự nhiên lên giữa bảng, nên cả lớp thống nhất cách hiểu trước khi ghi kết quả vào phiếu. Nếu số đang chẵn thì chia hai, nếu số đang lẻ và khác 1 thì nhân ba rồi cộng một, rồi đếm số lần làm vậy cho đến khi số trở thành 1. Ví dụ bắt đầu từ 3 thì đi 10, 5, 16, 8, 4, 2, 1, hết 7 lần. In ra số bước để về 1.",
  yeuCau: "Đếm số bước biến đổi cho đến khi n bằng 1.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số bắt đầu (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 200; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 200", limit: {"nmin": 1, "nmax": 200} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "6\n", output: "8", explain: "Dữ liệu vào là 6. Biến 6 về 1 thì mất 8 bước. Kết quả cần in là 8." },
    { input: "7\n", output: "16", explain: "Dữ liệu vào là 7. Biến 7 về 1 thì mất 16 bước. Kết quả cần in là 16." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  let n = o.n;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((n!==1)) {
      if ((((n)%(2))===0)) {
        n = Math.floor((n)/(2));
      } else {
        n = ((((n)*(3)))+(1));
      }
      d = ((d)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    while n != 1:\n        if n % 2 == 0:\n            n = n // 2\n        else:\n            n = n * 3 + 1\n        d = d + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Chẵn thì chia hai, lẻ thì nhân ba cộng một.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tienle",
  cat: "thamlam",
  level: "de",
  rank: 1,
  title: "TIỀN LẺ",
  tep: "TIENLE",
  story: "Tối trung thu, chợ Hàn buổi sớm đông hơn thường lệ. Hiếu cùng lớp 5/1 đang trả tiền lẻ bằng ít tờ nhất. Quầy chỉ có tờ 10, tờ 5 và tờ 1, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Ưu tiên lấy càng nhiều tờ 10 càng tốt, phần còn lại ưu tiên tờ 5, cuối cùng mới lấy tờ 1, rồi cộng số tờ đã lấy. Ví dụ 23 nghìn thì lấy 2 tờ 10 và 3 tờ 1, hết 5 tờ. Giúp Hiếu tìm số tờ tiền ít nhất.",
  yeuCau: "Tính số tờ ít nhất để trả đúng n nghìn bằng các tờ 10, 5 và 1.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tiền cần trả, tính bằng nghìn đồng (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 200; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 200", limit: {"nmin": 1, "nmax": 200} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "27\n", output: "5", explain: "Dữ liệu vào là 27. Trả 27 nghìn thì dùng 5 tờ. Kết quả cần in là 5." },
    { input: "16\n", output: "3", explain: "Dữ liệu vào là 16. Trả 16 nghìn thì dùng 3 tờ. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  let n = o.n;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    d = ((d)+(Math.floor((n)/(10))));
    n = ((n)%(10));
    d = ((d)+(Math.floor((n)/(5))));
    n = ((n)%(5));
    d = ((d)+(n));
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    d = d + n // 10\n    n = n % 10\n    d = d + n // 5\n    n = n % 5\n    d = d + n\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Lấy tờ lớn trước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "muare",
  cat: "thamlam",
  level: "de",
  rank: 2,
  title: "MUA RẺ",
  tep: "MUARE",
  story: "Nhân dịp ngày Nhà giáo Việt Nam, lớp 5/2 nhận một việc ở bảo tàng Điêu khắc Chăm. Bạn Ly xung phong mua được nhiều món nhất với số tiền đang có. Mỗi món có một giá nguyên và chỉ mua cả món, và không khí trở nên chăm chú hẳn khi quy tắc vừa được nói xong. Muốn mua được nhiều món nhất thì chọn những món rẻ trước, mua cho đến khi không đủ tiền món kế tiếp. Ví dụ có 10 đồng và giá 5 1 8 thì mua được món 1 và món 5, hết 2 món. Cho biết số món mua được nhiều nhất.",
  yeuCau: "Tính số món nhiều nhất mua được khi luôn chọn món rẻ hơn trước.",
  inputSpec: "Dòng 1 ghi số nguyên n — số món (1 ≤ n ≤ 300). Dòng 2 ghi số nguyên k — số tiền đang có (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — giá từng món (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 300; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 1 ≤ k ≤ 200; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 1 ≤ n ≤ 300; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 1 ≤ k ≤ 200; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 1, "nmax": 20, "kmin": 1, "kmax": 200, "amin": 1, "amax": 50} },
    { percent: 60, note: "1 ≤ n ≤ 300; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 300, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n10\n5 1 3 8\n", output: "3", explain: "Dữ liệu vào là 4 , 10 , 5 1 3 8. Với 10 đồng và giá 5 1 3 8, mua được 3 món. Kết quả cần in là 3." },
    { input: "3\n6\n4 4 2\n", output: "2", explain: "Dữ liệu vào là 3 , 6 , 4 4 2. Với 6 đồng và giá 4 4 2, mua được 2 món. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var k = rng.int(limit.kmin, limit.kmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var k = parseInt(lines[1], 10);
  var a = lines[2].trim() ? lines[2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, k: k, a: a };
},
  solve: function(o) {
  const n = o.n;
  let k = o.k;
  const a = o.a;
  let i = 0;
  let m = 0;
  let j = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      m = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((a[j]<a[m])) {
          m = j;
        }
        j = ((j)+(1));
      }
      var __t3_0 = a[m];
      var __t3_1 = a[i];
      a[i] = __t3_0;
      a[m] = __t3_1;
      i = ((i)+(1));
    }
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]<=k)) {
        k = ((k)-(a[i]));
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        a[i], a[m] = (a[m], a[i])\n        i = i + 1\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] <= k:\n            k = k - a[i]\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Xếp giá tăng dần rồi mua từ rẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ngaydoc",
  cat: "thamlam",
  level: "de",
  rank: 3,
  title: "NGÀY ĐỌC",
  tep: "NGAYDOC",
  story: "Sáng nay bán đảo Sơn Trà thoang thoảng mùi giấy mới. Sơn mở vở, cùng lớp 5/3 tính số ngày để đọc hết các chương. Mỗi ngày chỉ đọc một chương và đọc đúng k trang, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Một chương phải đọc xong mới sang chương khác, nên số ngày của một chương là số lần k trang phủ hết số trang chương đó, cộng số ngày của mọi chương. Ví dụ mỗi ngày 4 trang, chương 5 trang mất 2 ngày. Viết kết quả của tổng số ngày cần đọc.",
  yeuCau: "Tính tổng số ngày để đọc hết n chương, mỗi ngày k trang trong một chương.",
  inputSpec: "Dòng 1 ghi số nguyên n — số chương (1 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số trang đọc được mỗi ngày (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — số trang của từng chương (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 1, "nmax": 20, "kmin": 1, "kmax": 20, "amin": 1, "amax": 40} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n4\n5 4 7\n", output: "5", explain: "Dữ liệu vào là 3 , 4 , 5 4 7. Với k = 4 và số trang 5 4 7, cần 5 ngày. Kết quả cần in là 5." },
    { input: "2\n3\n3 5\n", output: "3", explain: "Dữ liệu vào là 2 , 3 , 3 5. Với k = 3 và số trang 3 5, cần 3 ngày. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var k = rng.int(limit.kmin, limit.kmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var k = parseInt(lines[1], 10);
  var a = lines[2].trim() ? lines[2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, k: k, a: a };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  const a = o.a;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      d = ((d)+(Math.floor((((((a[i])+(k)))-(1)))/(k))));
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    d = 0\n    i = 0\n    while i < n:\n        d = d + (a[i] + k - 1) // k\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Mỗi chương lấy số ngày riêng rồi cộng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tralai",
  cat: "thamlam",
  level: "tb",
  rank: 1,
  title: "TRẢ TỜ",
  tep: "TRALAI",
  story: "Cô giáo kéo bảng ở chân núi Ngũ Hành Sơn và gọi Trâm. tổ trực nhật im lặng để nghe cách liệt kê số tờ 10, tờ 5 và tờ 1. Thủ quỹ muốn ghi rõ từng loại tờ, không chỉ tổng số tờ, nên cô dừng lại giảng thêm một lượt nữa. Lấy nhiều tờ 10 nhất có thể, rồi nhiều tờ 5 nhất với phần còn lại, phần cuối là tờ 1, in ba số theo thứ tự tờ 10, tờ 5, tờ 1. Ví dụ 23 thì in 2 0 3. Tìm giúp tổ số tờ 10, số tờ 5 và số tờ 1.",
  yeuCau: "In ba số trên một dòng: số tờ 10, số tờ 5 và số tờ 1.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tiền cần trả, tính bằng nghìn đồng (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 200; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 200", limit: {"nmin": 1, "nmax": 200} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "27\n", output: "2 1 2", explain: "Dữ liệu vào là 27. Trả 27 nghìn thì các loại tờ là 2 1 2. Kết quả cần in là 2 1 2." },
    { input: "16\n", output: "1 1 1", explain: "Dữ liệu vào là 16. Trả 16 nghìn thì các loại tờ là 1 1 1. Kết quả cần in là 1 1 1." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax);
},
  format: function (obj) {
  return String(obj.n);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  let n = o.n;
  let x = 0;
  let y = 0;
  let z = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    x = Math.floor((n)/(10));
    n = ((n)%(10));
    y = Math.floor((n)/(5));
    z = ((n)%(5));
    return [x,y,z];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    x = n // 10\n    n = n % 10\n    y = n // 5\n    z = n % 5\n    return (x, y, z)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Chia lần lượt cho 10 rồi cho 5.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "catday",
  cat: "thamlam",
  level: "tb",
  rank: 2,
  title: "CẮT DÂY",
  tep: "CATDAY",
  story: "Sau tiết chào cờ, đội sao đỏ kéo ra công viên 29 tháng 3. cô Hoa cầm phấn, bắt đầu cắt các đoạn dây thành những khúc dài bằng nhau. Mỗi đoạn dây cắt riêng, không nối đoạn này với đoạn khác, và các bạn chép quy tắc vào mép vở trước khi cầm bút tính thử một phép nhỏ. Từ một đoạn dài a chỉ cắt được một số khúc đúng bằng k, phần dư bỏ đi, cộng số khúc cắt được từ mọi đoạn. Ví dụ k bằng 3 và đoạn dài 7 thì cắt được 2 khúc. Báo lại cho cô tổng số khúc cắt được.",
  yeuCau: "Tính tổng số khúc dài k cắt được từ n đoạn dây.",
  inputSpec: "Dòng 1 ghi số nguyên n — số đoạn dây (1 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — độ dài mỗi khúc cần cắt (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — độ dài từng đoạn dây (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 1, "nmax": 20, "kmin": 1, "kmax": 20, "amin": 1, "amax": 50} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n7 2 5\n", output: "3", explain: "Dữ liệu vào là 3 , 3 , 7 2 5. Với khúc dài 3 và các đoạn 7 2 5, cắt được 3 khúc. Kết quả cần in là 3." },
    { input: "2\n3\n4 4\n", output: "2", explain: "Dữ liệu vào là 2 , 3 , 4 4. Với khúc dài 3 và các đoạn 4 4, cắt được 2 khúc. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var k = rng.int(limit.kmin, limit.kmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var k = parseInt(lines[1], 10);
  var a = lines[2].trim() ? lines[2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, k: k, a: a };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  const a = o.a;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(Math.floor((a[i])/(k))));
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i] // k\n        i = i + 1\n    return s\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Mỗi đoạn lấy phần nguyên khi chia cho k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xepviec",
  cat: "thamlam",
  level: "tb",
  rank: 3,
  title: "XẾP VIỆC",
  tep: "XEPVIEC",
  story: "thầy Nam đến nhà thiếu nhi quận từ sớm, xếp sẵn đồ dùng. Khi câu lạc bộ tin học vào đủ, cả nhóm chọn nhiều việc nhất mà một bạn làm kịp. Mỗi việc có giờ bắt đầu và giờ kết thúc, một bạn chỉ làm một việc tại một thời điểm. Việc kết thúc sớm được xét trước, một việc nhận được khi giờ bắt đầu không nhỏ hơn giờ kết thúc của việc vừa nhận. Ví dụ việc 1 đến 3 và việc 3 đến 5 làm nối được vì bắt đầu đúng lúc việc trước xong. Lập kết quả cho số việc nhiều nhất làm được.",
  yeuCau: "Tìm số việc nhiều nhất một bạn làm được nếu không có hai việc chồng giờ.",
  inputSpec: "Dòng 1 ghi số nguyên n — số việc (1 ≤ n ≤ 300). Dòng 2 ghi n số của dãy thứ nhất (1 ≤ mỗi số ≤ 1000). Dòng 3 ghi n số của dãy thứ hai (1 ≤ mỗi số ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000; 1 ≤ số dãy hai ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 12; 1 ≤ số dãy một ≤ 20; 1 ≤ số dãy hai ≤ 30; 60% số test còn lại ứng với 1 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000; 1 ≤ số dãy hai ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 12; 1 ≤ số dãy một ≤ 20; 1 ≤ số dãy hai ≤ 30", limit: {"nmin": 1, "nmax": 12, "amin": 1, "amax": 20, "bmin": 1, "bmax": 30} },
    { percent: 60, note: "1 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000; 1 ≤ số dãy hai ≤ 100000", limit: {"nmin": 1, "nmax": 300, "amin": 1, "amax": 1000, "bmin": 1, "bmax": 100000} }
  ],
  examples: [
    { input: "4\n1 2 3 5\n3 4 5 7\n", output: "3", explain: "Dữ liệu vào là 4 , 1 2 3 5 , 3 4 5 7. Với giờ bắt đầu 1 2 3 5 và giờ kết thúc 3 4 5 7, chọn được 3 việc. Kết quả cần in là 3." },
    { input: "3\n1 2 4\n10 3 5\n", output: "2", explain: "Dữ liệu vào là 3 , 1 2 4 , 10 3 5. Với giờ bắt đầu 1 2 4 và giờ kết thúc 10 3 5, chọn được 2 việc. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [], b = [];
  for (var i = 0; i < n; i++) {
    var s = rng.int(limit.amin, limit.amax);
    var e = rng.int(s, limit.bmax);
    a.push(s);
    b.push(e);
  }
  return { n: n, a: a, b: b };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!obj.a || !obj.b || obj.a.length !== obj.n || obj.b.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) {
    if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
    if (!SoanDe.soNguyen(obj.b[i], limit.bmin, limit.bmax)) return false;
    if (obj.b[i] < obj.a[i]) return false;
  }
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ") + "\n" + obj.b.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  function tach(s) { return s.trim() ? s.trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : []; }
  return { n: parseInt(lines[0], 10), a: tach(lines[1]), b: tach(lines[2]) };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  const b = o.b;
  let i = 0;
  let m = 0;
  let j = 0;
  let d = 0;
  let cuoi = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      m = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((((b[j]<b[m])) || ((((b[j]===b[m])) && ((a[j]<a[m])))))) {
          m = j;
        }
        j = ((j)+(1));
      }
      var __t3_0 = a[m];
      var __t3_1 = a[i];
      a[i] = __t3_0;
      a[m] = __t3_1;
      var __t3_0 = b[m];
      var __t3_1 = b[i];
      b[i] = __t3_0;
      b[m] = __t3_1;
      i = ((i)+(1));
    }
    d = 0;
    cuoi = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]>=cuoi)) {
        d = ((d)+(1));
        cuoi = b[i];
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var a = [], b = [], a2 = [], b2 = [];
  for (var i = 0; i < limit.nmin; i++) { a.push(limit.amin); b.push(limit.bmin); }
  for (var j = 0; j < limit.nmax; j++) { a2.push(limit.amax); b2.push(limit.bmax); }
  return [{ n: limit.nmin, a: a, b: b }, { n: limit.nmax, a: a2, b: b2 }];
},
  dapAn: { python: "def solve(n, a, b):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] < b[m] or (b[j] == b[m] and a[j] < a[m]):\n                m = j\n            j = j + 1\n        a[i], a[m] = (a[m], a[i])\n        b[i], b[m] = (b[m], b[i])\n        i = i + 1\n    d = 0\n    cuoi = 0\n    i = 0\n    while i < n:\n        if a[i] >= cuoi:\n            d = d + 1\n            cuoi = b[i]\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))",
  idea: "Xếp theo giờ kết thúc rồi nhận việc không chồng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "noiday",
  cat: "thamlam",
  level: "nc",
  rank: 1,
  title: "NỐI DÂY",
  tep: "NOIDAY",
  story: "Trên bàn ở câu lạc bộ cờ vua có một tờ giấy ghi quy tắc. cô Lan đọc to cho lớp 3/1 rồi cùng nối các đoạn dây thành một đoạn với chi phí nhỏ. Mỗi lần chỉ nối đúng hai đoạn, chi phí bằng tổng độ dài hai đoạn đó. Đoạn vừa nối được dùng cho những lần sau, muốn tổng chi phí nhỏ thì mỗi lần nối hai đoạn ngắn nhất còn lại. Ví dụ ba đoạn 2, 3 và 6 thì nối 2 với 3 trước, chi phí lần đó là 5. Xác định giúp các bạn tổng chi phí nối hết các đoạn.",
  yeuCau: "Tính tổng chi phí nhỏ nhất để nối n đoạn dây thành một đoạn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số đoạn dây (2 ≤ n ≤ 200). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — độ dài từng đoạn (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 200; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 200; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 200; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 200, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "3\n2 3 4\n", output: "14", explain: "Dữ liệu vào là 3 , 2 3 4. Nối các đoạn 2 3 4 tốn tất cả 14. Kết quả cần in là 14." },
    { input: "4\n1 2 3 4\n", output: "19", explain: "Dữ liệu vào là 4 , 1 2 3 4. Nối các đoạn 1 2 3 4 tốn tất cả 19. Kết quả cần in là 19." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let b = 0;
  let i = 0;
  let con = 0;
  let cost = 0;
  let p1 = 0;
  let p2 = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 0;
    while ((i<n)) {
      b.push(a[i]);
      i = ((i)+(1));
    }
    con = n;
    cost = 0;
    while ((con>1)) {
      p1 = (-(1));
      p2 = (-(1));
      i = 0;
      while ((i<n)) {
        if ((b[i]<1000000000)) {
          if ((((p1<0)) || ((b[i]<b[p1])))) {
            p2 = p1;
            p1 = i;
          } else if ((((p2<0)) || ((b[i]<b[p2])))) {
            p2 = i;
          }
        }
        i = ((i)+(1));
      }
      cost = ((((cost)+(b[p1])))+(b[p2]));
      b[p1] = ((b[p1])+(b[p2]));
      b[p2] = 1000000000;
      con = ((con)-(1));
    }
    return cost;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    con = n\n    cost = 0\n    while con > 1:\n        p1 = -1\n        p2 = -1\n        i = 0\n        while i < n:\n            if b[i] < 1000000000:\n                if p1 < 0 or b[i] < b[p1]:\n                    p2 = p1\n                    p1 = i\n                elif p2 < 0 or b[i] < b[p2]:\n                    p2 = i\n            i = i + 1\n        cost = cost + b[p1] + b[p2]\n        b[p1] = b[p1] + b[p2]\n        b[p2] = 1000000000\n        con = con - 1\n    return cost\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Mỗi lượt nối hai đoạn ngắn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nhaymin",
  cat: "thamlam",
  level: "nc",
  rank: 2,
  title: "NHẢY ÍT",
  tep: "NHAYIT",
  story: "Buổi sinh hoạt ở phòng âm nhạc vừa kết thúc. lớp 3/4 ở lại, nhờ bác Tư nhảy qua các ô để tới ô cuối với ít lần nhảy. Ô được đánh số từ trái sang, xuất phát ở ô đầu tiên, nên cô dừng lại giảng thêm một lượt nữa. Khi đứng ở một ô, được nhảy tới bất kỳ ô nào phía trước trong tầm ghi trên ô đó, không nhảy lùi, hãy tìm số lần nhảy ít nhất để tới ô cuối. Ví dụ tầm 2 3 1 1 4 thì hai lần nhảy là đủ. Đưa ra số lần nhảy ít nhất.",
  yeuCau: "Tìm số lần nhảy ít nhất từ ô đầu đến ô cuối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ô (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số ô xa nhất nhảy được khi đang đứng ở ô đó (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 10; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 10", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 10} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n2 3 1 1 4\n", output: "2", explain: "Dữ liệu vào là 5 , 2 3 1 1 4. Với tầm nhảy 2 3 1 1 4, cần ít nhất 2 lần. Kết quả cần in là 2." },
    { input: "4\n1 1 1 1\n", output: "3", explain: "Dữ liệu vào là 4 , 1 1 1 1. Với tầm nhảy 1 1 1 1, cần ít nhất 3 lần. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) || !obj.a || obj.a.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
  return true;
},
  format: function (obj) {
  return String(obj.n) + "\n" + obj.a.join(" ");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var n = parseInt(lines[0], 10);
  var a = lines.length > 1 && lines[1].trim() ? lines[1].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }) : [];
  return { n: n, a: a };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let buoc = 0;
  let hien = 0;
  let xa = 0;
  let i = 0;
  let neu = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((n===1)) {
      return 0;
    }
    buoc = 0;
    hien = 0;
    xa = 0;
    i = 0;
    while ((i<((n)-(1)))) {
      neu = ((i)+(a[i]));
      if ((neu>xa)) {
        xa = neu;
      }
      if ((i===hien)) {
        buoc = ((buoc)+(1));
        hien = xa;
      }
      i = ((i)+(1));
    }
    return buoc;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    if n == 1:\n        return 0\n    buoc = 0\n    hien = 0\n    xa = 0\n    i = 0\n    while i < n - 1:\n        neu = i + a[i]\n        if neu > xa:\n            xa = neu\n        if i == hien:\n            buoc = buoc + 1\n            hien = xa\n        i = i + 1\n    return buoc\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Trong mỗi lượt, nhớ ô xa nhất với tới được.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongluoi",
  cat: "luoi",
  level: "de",
  rank: 1,
  title: "TỔNG Ô",
  tep: "TONGLUOI",
  story: "Gió nhẹ ngoài xưởng gấp giấy. chú Hải trải các mảnh giấy xuống đất và lớp 4/2 cùng cộng điểm mọi ô trên bảng. Bảng được kẻ thành các hàng và các cột, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Cộng hết số trong mọi ô, đi hết hàng này đến hàng khác, không bỏ một ô nào và không cộng một ô hai lần. Ví dụ bảng hai ô 2 và 5 thì tổng là 7. Hãy tính tổng mọi ô.",
  yeuCau: "Tính tổng tất cả các số trên bảng.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — số ghi trong từng ô (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 20} },
    { percent: 60, note: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "2\n2\n1 2\n3 4\n", output: "10", explain: "Dữ liệu vào là 2 , 2 , 1 2 , 3 4. Cộng các ô 1 2 ; 3 4 được 10. Kết quả cần in là 10." },
    { input: "2\n3\n5 1 1\n1 1 2\n", output: "11", explain: "Dữ liệu vào là 2 , 3 , 5 1 1 , 1 1 2. Cộng các ô 5 1 1 ; 1 1 2 được 11. Kết quả cần in là 11." },
  ],
  gen: function (rng, limit) {
  var r = rng.int(limit.rmin, limit.rmax);
  var c = rng.int(limit.cmin, limit.cmax);
  var g = [];
  for (var i = 0; i < r; i++) {
    var hang = [];
    for (var j = 0; j < c; j++) hang.push(rng.int(limit.amin, limit.amax));
    g.push(hang);
  }
  return { r: r, c: c, g: g };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax)) return false;
  if (!SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax)) return false;
  if (!obj.g || obj.g.length !== obj.r) return false;
  for (var i = 0; i < obj.r; i++) {
    if (!obj.g[i] || obj.g[i].length !== obj.c) return false;
    for (var j = 0; j < obj.c; j++) if (!SoanDe.soNguyen(obj.g[i][j], limit.amin, limit.amax)) return false;
  }
  return true;
},
  format: function (obj) {
  var lines = [String(obj.r), String(obj.c)];
  for (var i = 0; i < obj.r; i++) lines.push(obj.g[i].join(" "));
  return lines.join("\n");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var r = parseInt(lines[0], 10);
  var c = parseInt(lines[1], 10);
  var g = [];
  for (var i = 0; i < r; i++) {
    g.push(lines[i + 2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }));
  }
  return { r: r, c: c, g: g };
},
  solve: function(o) {
  const r = o.r;
  const c = o.c;
  const g = o.g;
  let s = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        s = ((s)+(g[i][j]));
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  function bang(r, c, v) {
    var g = [];
    for (var i = 0; i < r; i++) {
      var hang = [];
      for (var j = 0; j < c; j++) hang.push(v);
      g.push(hang);
    }
    return { r: r, c: c, g: g };
  }
  return [bang(limit.rmin, limit.cmin, limit.amin), bang(limit.rmax, limit.cmax, limit.amax)];
},
  dapAn: { python: "def solve(r, c, g):\n    s = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            s = s + g[i][j]\n            j = j + 1\n        i = i + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng từng ô.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "omax",
  cat: "luoi",
  level: "de",
  rank: 2,
  title: "Ô LỚN NHẤT",
  tep: "OLON",
  story: "Trong vườn cây của trường, tiếng cười còn vang. bà Năm vỗ tay ra hiệu, lớp 4/5 bắt đầu tìm ô điểm cao nhất trên bảng. Mỗi ô đã được ghi một số không âm, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Xem lần lượt mọi ô trên bảng và chỉ giữ lại số nào lớn hơn số đang nhớ ở thời điểm đó. Ví dụ các ô 1, 7 và 3 thì số giữ lại là 7. Các bạn cần tìm số lớn nhất trên bảng.",
  yeuCau: "Tìm số lớn nhất ghi trên bảng.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — số trong từng ô (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 0 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 0 ≤ mỗi ô ≤ 50; 60% số test còn lại ứng với 1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 0 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 0 ≤ mỗi ô ≤ 50", limit: {"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 0, "amax": 50} },
    { percent: 60, note: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 0 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "2\n2\n1 7\n3 4\n", output: "7", explain: "Dữ liệu vào là 2 , 2 , 1 7 , 3 4. Trong các ô 1 7 ; 3 4, số lớn nhất là 7. Kết quả cần in là 7." },
    { input: "2\n2\n2 2\n9 1\n", output: "9", explain: "Dữ liệu vào là 2 , 2 , 2 2 , 9 1. Trong các ô 2 2 ; 9 1, số lớn nhất là 9. Kết quả cần in là 9." },
  ],
  gen: function (rng, limit) {
  var r = rng.int(limit.rmin, limit.rmax);
  var c = rng.int(limit.cmin, limit.cmax);
  var g = [];
  for (var i = 0; i < r; i++) {
    var hang = [];
    for (var j = 0; j < c; j++) hang.push(rng.int(limit.amin, limit.amax));
    g.push(hang);
  }
  return { r: r, c: c, g: g };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax)) return false;
  if (!SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax)) return false;
  if (!obj.g || obj.g.length !== obj.r) return false;
  for (var i = 0; i < obj.r; i++) {
    if (!obj.g[i] || obj.g[i].length !== obj.c) return false;
    for (var j = 0; j < obj.c; j++) if (!SoanDe.soNguyen(obj.g[i][j], limit.amin, limit.amax)) return false;
  }
  return true;
},
  format: function (obj) {
  var lines = [String(obj.r), String(obj.c)];
  for (var i = 0; i < obj.r; i++) lines.push(obj.g[i].join(" "));
  return lines.join("\n");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var r = parseInt(lines[0], 10);
  var c = parseInt(lines[1], 10);
  var g = [];
  for (var i = 0; i < r; i++) {
    g.push(lines[i + 2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }));
  }
  return { r: r, c: c, g: g };
},
  solve: function(o) {
  const r = o.r;
  const c = o.c;
  const g = o.g;
  let m = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = g[0][0];
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((g[i][j]>m)) {
          m = g[i][j];
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return m;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  function bang(r, c, v) {
    var g = [];
    for (var i = 0; i < r; i++) {
      var hang = [];
      for (var j = 0; j < c; j++) hang.push(v);
      g.push(hang);
    }
    return { r: r, c: c, g: g };
  }
  return [bang(limit.rmin, limit.cmin, limit.amin), bang(limit.rmax, limit.cmax, limit.amax)];
},
  dapAn: { python: "def solve(r, c, g):\n    m = g[0][0]\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if g[i][j] > m:\n                m = g[i][j]\n            j = j + 1\n        i = i + 1\n    return m\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Duyệt mọi ô, giữ max.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chanluoi",
  cat: "luoi",
  level: "de",
  rank: 3,
  title: "Ô CHẴN",
  tep: "OCHAN",
  story: "Thầy tổng phụ trách ghé ao cá phía sau đúng lúc lớp 5/1 đang rối. Thầy nhờ ông Bình đếm những ô mang số chẵn. Bảng điểm của tổ trực được kẻ ô vuông, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi qua mọi ô của bảng và đếm những ô có số chia hết cho 2, còn ô lẻ thì bỏ qua. Ví dụ ba ô 2, 5 và 8 thì đếm được hai ô chẵn. Cô nhờ cả lớp xác định số ô chẵn.",
  yeuCau: "Đếm có bao nhiêu ô ghi số chẵn.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — số trong từng ô (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 30; 60% số test còn lại ứng với 1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 30", limit: {"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 30} },
    { percent: 60, note: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "2\n3\n1 2 3\n4 5 6\n", output: "3", explain: "Dữ liệu vào là 2 , 3 , 1 2 3 , 4 5 6. Trong các ô 1 2 3 ; 4 5 6 có 3 ô chẵn. Kết quả cần in là 3." },
    { input: "2\n2\n1 1\n2 2\n", output: "2", explain: "Dữ liệu vào là 2 , 2 , 1 1 , 2 2. Trong các ô 1 1 ; 2 2 có 2 ô chẵn. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  var r = rng.int(limit.rmin, limit.rmax);
  var c = rng.int(limit.cmin, limit.cmax);
  var g = [];
  for (var i = 0; i < r; i++) {
    var hang = [];
    for (var j = 0; j < c; j++) hang.push(rng.int(limit.amin, limit.amax));
    g.push(hang);
  }
  return { r: r, c: c, g: g };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax)) return false;
  if (!SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax)) return false;
  if (!obj.g || obj.g.length !== obj.r) return false;
  for (var i = 0; i < obj.r; i++) {
    if (!obj.g[i] || obj.g[i].length !== obj.c) return false;
    for (var j = 0; j < obj.c; j++) if (!SoanDe.soNguyen(obj.g[i][j], limit.amin, limit.amax)) return false;
  }
  return true;
},
  format: function (obj) {
  var lines = [String(obj.r), String(obj.c)];
  for (var i = 0; i < obj.r; i++) lines.push(obj.g[i].join(" "));
  return lines.join("\n");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var r = parseInt(lines[0], 10);
  var c = parseInt(lines[1], 10);
  var g = [];
  for (var i = 0; i < r; i++) {
    g.push(lines[i + 2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }));
  }
  return { r: r, c: c, g: g };
},
  solve: function(o) {
  const r = o.r;
  const c = o.c;
  const g = o.g;
  let d = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((((g[i][j])%(2))===0)) {
          d = ((d)+(1));
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  function bang(r, c, v) {
    var g = [];
    for (var i = 0; i < r; i++) {
      var hang = [];
      for (var j = 0; j < c; j++) hang.push(v);
      g.push(hang);
    }
    return { r: r, c: c, g: g };
  }
  return [bang(limit.rmin, limit.cmin, limit.amin), bang(limit.rmax, limit.cmax, limit.amax)];
},
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if g[i][j] % 2 == 0:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm ô chia hết cho 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongcheo",
  cat: "luoi",
  level: "tb",
  rank: 1,
  title: "ĐƯỜNG CHÉO",
  tep: "TONGCHEO",
  story: "Cuối buổi ở khu trại hè, lớp 5/2 còn một việc chưa xong. cô Yến ngồi xuống và cộng các ô trên đường chéo chính. Đường chéo chính gồm những ô có hàng và cột cùng số thứ tự, và lớp phó ghi tóm tắt lên góc bảng để bạn ngồi xa vẫn đọc rõ. Lấy ô hàng 1 cột 1, rồi hàng 2 cột 2, cứ thế cho đến khi hết hàng hoặc hết cột, cộng các ô đó. Ví dụ bảng có 4 ở góc trên trái và 6 ngay dưới bên phải của nó thì cộng 4 với 6. In ra tổng đường chéo chính.",
  yeuCau: "Tính tổng các ô trên đường chéo chính của bảng.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — số trong từng ô (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 30; 60% số test còn lại ứng với 1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 30", limit: {"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 30} },
    { percent: 60, note: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "2\n3\n1 2 3\n4 5 6\n", output: "6", explain: "Dữ liệu vào là 2 , 3 , 1 2 3 , 4 5 6. Các ô 1 2 3 ; 4 5 6 có tổng đường chéo là 6. Kết quả cần in là 6." },
    { input: "3\n3\n2 1 1\n1 3 1\n1 1 4\n", output: "9", explain: "Dữ liệu vào là 3 , 3 , 2 1 1 , 1 3 1 , 1 1 4. Các ô 2 1 1 ; 1 3 1 ; 1 1 4 có tổng đường chéo là 9. Kết quả cần in là 9." },
  ],
  gen: function (rng, limit) {
  var r = rng.int(limit.rmin, limit.rmax);
  var c = rng.int(limit.cmin, limit.cmax);
  var g = [];
  for (var i = 0; i < r; i++) {
    var hang = [];
    for (var j = 0; j < c; j++) hang.push(rng.int(limit.amin, limit.amax));
    g.push(hang);
  }
  return { r: r, c: c, g: g };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax)) return false;
  if (!SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax)) return false;
  if (!obj.g || obj.g.length !== obj.r) return false;
  for (var i = 0; i < obj.r; i++) {
    if (!obj.g[i] || obj.g[i].length !== obj.c) return false;
    for (var j = 0; j < obj.c; j++) if (!SoanDe.soNguyen(obj.g[i][j], limit.amin, limit.amax)) return false;
  }
  return true;
},
  format: function (obj) {
  var lines = [String(obj.r), String(obj.c)];
  for (var i = 0; i < obj.r; i++) lines.push(obj.g[i].join(" "));
  return lines.join("\n");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var r = parseInt(lines[0], 10);
  var c = parseInt(lines[1], 10);
  var g = [];
  for (var i = 0; i < r; i++) {
    g.push(lines[i + 2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }));
  }
  return { r: r, c: c, g: g };
},
  solve: function(o) {
  const r = o.r;
  const c = o.c;
  const g = o.g;
  let s = 0;
  let i = 0;
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    m = r;
    if ((c<m)) {
      m = c;
    }
    while ((i<m)) {
      s = ((s)+(g[i][i]));
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  function bang(r, c, v) {
    var g = [];
    for (var i = 0; i < r; i++) {
      var hang = [];
      for (var j = 0; j < c; j++) hang.push(v);
      g.push(hang);
    }
    return { r: r, c: c, g: g };
  }
  return [bang(limit.rmin, limit.cmin, limit.amin), bang(limit.rmax, limit.cmax, limit.amax)];
},
  dapAn: { python: "def solve(r, c, g):\n    s = 0\n    i = 0\n    m = r\n    if c < m:\n        m = c\n    while i < m:\n        s = s + g[i][i]\n        i = i + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng g[i][i] đến hết cạnh ngắn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hangmax",
  cat: "luoi",
  level: "tb",
  rank: 2,
  title: "HÀNG ĐẬM",
  tep: "HANGDAM",
  story: "lớp 5/3 tổ chức trò chơi nhỏ tại xe buýt đưa đón. Phần của Minh là tìm hàng có tổng điểm cao nhất. Các hàng được đánh số từ 1 từ trên xuống, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cộng các ô trong từng hàng, hàng nào có tổng lớn hơn thì được chọn, nếu hai hàng cùng tổng thì lấy hàng nằm trên. Ví dụ hàng tổng 3 và hàng tổng 10 thì chọn hàng của tổng 10. Giúp Minh tìm số thứ tự của hàng có tổng lớn nhất.",
  yeuCau: "Tìm số thứ tự hàng có tổng lớn nhất. Nếu hòa, lấy hàng phía trên.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — số trong từng ô (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 20} },
    { percent: 60, note: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n2\n1 2\n9 1\n3 3\n", output: "2", explain: "Dữ liệu vào là 3 , 2 , 1 2 , 9 1 , 3 3. Bảng 1 2 ; 9 1 ; 3 3 có hàng đậm nhất là hàng 2. Kết quả cần in là 2." },
    { input: "3\n2\n5 1\n2 2\n4 4\n", output: "3", explain: "Dữ liệu vào là 3 , 2 , 5 1 , 2 2 , 4 4. Bảng 5 1 ; 2 2 ; 4 4 có hàng đậm nhất là hàng 3. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  var r = rng.int(limit.rmin, limit.rmax);
  var c = rng.int(limit.cmin, limit.cmax);
  var g = [];
  for (var i = 0; i < r; i++) {
    var hang = [];
    for (var j = 0; j < c; j++) hang.push(rng.int(limit.amin, limit.amax));
    g.push(hang);
  }
  return { r: r, c: c, g: g };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax)) return false;
  if (!SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax)) return false;
  if (!obj.g || obj.g.length !== obj.r) return false;
  for (var i = 0; i < obj.r; i++) {
    if (!obj.g[i] || obj.g[i].length !== obj.c) return false;
    for (var j = 0; j < obj.c; j++) if (!SoanDe.soNguyen(obj.g[i][j], limit.amin, limit.amax)) return false;
  }
  return true;
},
  format: function (obj) {
  var lines = [String(obj.r), String(obj.c)];
  for (var i = 0; i < obj.r; i++) lines.push(obj.g[i].join(" "));
  return lines.join("\n");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var r = parseInt(lines[0], 10);
  var c = parseInt(lines[1], 10);
  var g = [];
  for (var i = 0; i < r; i++) {
    g.push(lines[i + 2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }));
  }
  return { r: r, c: c, g: g };
},
  solve: function(o) {
  const r = o.r;
  const c = o.c;
  const g = o.g;
  let vi = 0;
  let best = 0;
  let i = 0;
  let s = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    vi = 0;
    best = 0;
    i = 0;
    while ((i<r)) {
      s = 0;
      j = 0;
      while ((j<c)) {
        s = ((s)+(g[i][j]));
        j = ((j)+(1));
      }
      if ((((i===0)) || ((s>best)))) {
        best = s;
        vi = i;
      }
      i = ((i)+(1));
    }
    return ((vi)+(1));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  function bang(r, c, v) {
    var g = [];
    for (var i = 0; i < r; i++) {
      var hang = [];
      for (var j = 0; j < c; j++) hang.push(v);
      g.push(hang);
    }
    return { r: r, c: c, g: g };
  }
  return [bang(limit.rmin, limit.cmin, limit.amin), bang(limit.rmax, limit.cmax, limit.amax)];
},
  dapAn: { python: "def solve(r, c, g):\n    vi = 0\n    best = 0\n    i = 0\n    while i < r:\n        s = 0\n        j = 0\n        while j < c:\n            s = s + g[i][j]\n            j = j + 1\n        if i == 0 or s > best:\n            best = s\n            vi = i\n        i = i + 1\n    return vi + 1\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Tính tổng từng hàng, nhớ hàng lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doixungluoi",
  cat: "luoi",
  level: "tb",
  rank: 3,
  title: "BẢNG ĐỐI XỨNG",
  tep: "BANGDX",
  story: "Một hộp đồ được chuyển tới phòng tập nấu ăn. Lan mở nắp, mời tổ trực nhật cùng xem bảng có đối xứng qua cột giữa hay không. Cô gấp tờ giấy theo chiều dọc và muốn hai nửa trùng nhau, nên cô dừng lại giảng thêm một lượt nữa. Trong mỗi hàng, ô thứ nhất phải bằng ô cuối, ô thứ hai phải bằng ô áp cuối, và cứ thế, mọi hàng đều phải vậy thì mới in YES. Ví dụ hàng 1 2 1 là khớp, hàng 1 2 3 thì không. Cho biết YES nếu bảng đối xứng trái phải, NO nếu không.",
  yeuCau: "Cho biết mỗi hàng của bảng có đối xứng trái phải hay không.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 100). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 100). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — số trong từng ô (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ r ≤ 100; 1 ≤ c ≤ 100; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 1 ≤ r ≤ 100; 1 ≤ c ≤ 100; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 20} },
    { percent: 60, note: "1 ≤ r ≤ 100; 1 ≤ c ≤ 100; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 100, "cmin": 1, "cmax": 100, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "2\n3\n1 2 1\n3 4 3\n", output: "YES", explain: "Dữ liệu vào là 2 , 3 , 1 2 1 , 3 4 3. Xét bảng 1 2 1 ; 3 4 3 thì kết luận là YES. Kết quả cần in là YES." },
    { input: "2\n3\n1 2 3\n4 5 6\n", output: "NO", explain: "Dữ liệu vào là 2 , 3 , 1 2 3 , 4 5 6. Xét bảng 1 2 3 ; 4 5 6 thì kết luận là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  var r = rng.int(limit.rmin, limit.rmax);
  var c = rng.int(limit.cmin, limit.cmax);
  var g = [];
  for (var i = 0; i < r; i++) {
    var hang = [];
    for (var j = 0; j < c; j++) hang.push(rng.int(limit.amin, limit.amax));
    g.push(hang);
  }
  return { r: r, c: c, g: g };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax)) return false;
  if (!SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax)) return false;
  if (!obj.g || obj.g.length !== obj.r) return false;
  for (var i = 0; i < obj.r; i++) {
    if (!obj.g[i] || obj.g[i].length !== obj.c) return false;
    for (var j = 0; j < obj.c; j++) if (!SoanDe.soNguyen(obj.g[i][j], limit.amin, limit.amax)) return false;
  }
  return true;
},
  format: function (obj) {
  var lines = [String(obj.r), String(obj.c)];
  for (var i = 0; i < obj.r; i++) lines.push(obj.g[i].join(" "));
  return lines.join("\n");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var r = parseInt(lines[0], 10);
  var c = parseInt(lines[1], 10);
  var g = [];
  for (var i = 0; i < r; i++) {
    g.push(lines[i + 2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }));
  }
  return { r: r, c: c, g: g };
},
  solve: function(o) {
  const r = o.r;
  const c = o.c;
  const g = o.g;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((g[i][j]!==g[i][((((c)-(1)))-(j))])) {
          return false;
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return true;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  function bang(r, c, v) {
    var g = [];
    for (var i = 0; i < r; i++) {
      var hang = [];
      for (var j = 0; j < c; j++) hang.push(v);
      g.push(hang);
    }
    return { r: r, c: c, g: g };
  }
  return [bang(limit.rmin, limit.cmin, limit.amin), bang(limit.rmax, limit.cmax, limit.amax)];
},
  dapAn: { python: "def solve(r, c, g):\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if g[i][j] != g[i][c - 1 - j]:\n                return False\n            j = j + 1\n        i = i + 1\n    return True\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(r, c, g):\n    return False\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So ô với ô đối diện cùng hàng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dinhluoi",
  cat: "luoi",
  level: "nc",
  rank: 1,
  title: "ĐỈNH BẢNG",
  tep: "DINHLUOI",
  story: "Trên sân khấu hội chợ sách, đội sao đỏ đang tập một tiết mục. Hà phụ trách đếm các ô cao hơn cả bốn ô kề cạnh. Ô ở mép bảng không được tính là đỉnh, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Một đỉnh là ô không nằm trên mép và cao hơn ô ngay trên, ô ngay dưới, ô bên trái và ô bên phải, hãy đếm số đỉnh. Ví dụ ô 5 đứng giữa bốn ô thấp hơn thì là một đỉnh. Viết kết quả của số đỉnh trong bảng.",
  yeuCau: "Đếm số ô cao hơn cả bốn ô kề theo cạnh.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — độ cao từng ô (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 30; 60% số test còn lại ứng với 1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 30", limit: {"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 30} },
    { percent: 60, note: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 1 1\n1 5 1\n1 1 1\n", output: "1", explain: "Dữ liệu vào là 3 , 3 , 1 1 1 , 1 5 1 , 1 1 1. Bảng 1 1 1 ; 1 5 1 ; 1 1 1 có 1 đỉnh. Kết quả cần in là 1." },
    { input: "3\n5\n1 1 1 1 1\n1 8 1 9 1\n1 1 1 1 1\n", output: "2", explain: "Dữ liệu vào là 3 , 5 , 1 1 1 1 1 , 1 8 1 9 1 , 1 1 1 1 1. Bảng 1 1 1 1 1 ; 1 8 1 9 1 ; 1 1 1 1 1 có 2 đỉnh. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  var r = rng.int(limit.rmin, limit.rmax);
  var c = rng.int(limit.cmin, limit.cmax);
  var g = [];
  for (var i = 0; i < r; i++) {
    var hang = [];
    for (var j = 0; j < c; j++) hang.push(rng.int(limit.amin, limit.amax));
    g.push(hang);
  }
  return { r: r, c: c, g: g };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax)) return false;
  if (!SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax)) return false;
  if (!obj.g || obj.g.length !== obj.r) return false;
  for (var i = 0; i < obj.r; i++) {
    if (!obj.g[i] || obj.g[i].length !== obj.c) return false;
    for (var j = 0; j < obj.c; j++) if (!SoanDe.soNguyen(obj.g[i][j], limit.amin, limit.amax)) return false;
  }
  return true;
},
  format: function (obj) {
  var lines = [String(obj.r), String(obj.c)];
  for (var i = 0; i < obj.r; i++) lines.push(obj.g[i].join(" "));
  return lines.join("\n");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var r = parseInt(lines[0], 10);
  var c = parseInt(lines[1], 10);
  var g = [];
  for (var i = 0; i < r; i++) {
    g.push(lines[i + 2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }));
  }
  return { r: r, c: c, g: g };
},
  solve: function(o) {
  const r = o.r;
  const c = o.c;
  const g = o.g;
  let d = 0;
  let i = 0;
  let j = 0;
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((((i)+(1))<r)) {
      j = 1;
      while ((((j)+(1))<c)) {
        x = g[i][j];
        if ((((x>g[((i)-(1))][j])) && ((x>g[((i)+(1))][j])) && ((x>g[i][((j)-(1))])) && ((x>g[i][((j)+(1))])))) {
          d = ((d)+(1));
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  function bang(r, c, v) {
    var g = [];
    for (var i = 0; i < r; i++) {
      var hang = [];
      for (var j = 0; j < c; j++) hang.push(v);
      g.push(hang);
    }
    return { r: r, c: c, g: g };
  }
  return [bang(limit.rmin, limit.cmin, limit.amin), bang(limit.rmax, limit.cmax, limit.amax)];
},
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 1\n    while i + 1 < r:\n        j = 1\n        while j + 1 < c:\n            x = g[i][j]\n            if x > g[i - 1][j] and x > g[i + 1][j] and (x > g[i][j - 1]) and (x > g[i][j + 1]):\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Xét ô trong lòng bảng với bốn hướng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongvien",
  cat: "luoi",
  level: "nc",
  rank: 2,
  title: "VIỀN BẢNG",
  tep: "TONGVIEN",
  story: "Mưa lất phất ngoài cửa, câu lạc bộ tin học ở lại sân hội khỏe. Khoa đề nghị cả lớp cộng các ô nằm trên viền bảng. Viền gồm hàng đầu, hàng cuối và hai cột hai bên, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng mọi ô thuộc hàng trên cùng, hàng dưới cùng hoặc cột trái hay cột phải, ô góc chỉ được cộng một lần. Ví dụ bảng chỉ có một hàng thì cả hàng đó là viền. Tìm giúp tổ tổng các ô trên viền.",
  yeuCau: "Tính tổng các ô nằm trên viền của bảng.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — số trong từng ô (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8, "amin": 1, "amax": 20} },
    { percent: 60, note: "1 ≤ r ≤ 200; 1 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 200, "cmin": 1, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "2\n3\n1 2 3\n4 5 6\n", output: "21", explain: "Dữ liệu vào là 2 , 3 , 1 2 3 , 4 5 6. Viền của bảng 1 2 3 ; 4 5 6 cộng lại là 21. Kết quả cần in là 21." },
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "40", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Viền của bảng 1 2 3 ; 4 5 6 ; 7 8 9 cộng lại là 40. Kết quả cần in là 40." },
  ],
  gen: function (rng, limit) {
  var r = rng.int(limit.rmin, limit.rmax);
  var c = rng.int(limit.cmin, limit.cmax);
  var g = [];
  for (var i = 0; i < r; i++) {
    var hang = [];
    for (var j = 0; j < c; j++) hang.push(rng.int(limit.amin, limit.amax));
    g.push(hang);
  }
  return { r: r, c: c, g: g };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax)) return false;
  if (!SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax)) return false;
  if (!obj.g || obj.g.length !== obj.r) return false;
  for (var i = 0; i < obj.r; i++) {
    if (!obj.g[i] || obj.g[i].length !== obj.c) return false;
    for (var j = 0; j < obj.c; j++) if (!SoanDe.soNguyen(obj.g[i][j], limit.amin, limit.amax)) return false;
  }
  return true;
},
  format: function (obj) {
  var lines = [String(obj.r), String(obj.c)];
  for (var i = 0; i < obj.r; i++) lines.push(obj.g[i].join(" "));
  return lines.join("\n");
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  var r = parseInt(lines[0], 10);
  var c = parseInt(lines[1], 10);
  var g = [];
  for (var i = 0; i < r; i++) {
    g.push(lines[i + 2].trim().split(/\s+/).map(function (x) { return parseInt(x, 10); }));
  }
  return { r: r, c: c, g: g };
},
  solve: function(o) {
  const r = o.r;
  const c = o.c;
  const g = o.g;
  let s = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((((i===0)) || ((i===((r)-(1)))) || ((j===0)) || ((j===((c)-(1)))))) {
          s = ((s)+(g[i][j]));
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  function bang(r, c, v) {
    var g = [];
    for (var i = 0; i < r; i++) {
      var hang = [];
      for (var j = 0; j < c; j++) hang.push(v);
      g.push(hang);
    }
    return { r: r, c: c, g: g };
  }
  return [bang(limit.rmin, limit.cmin, limit.amin), bang(limit.rmax, limit.cmax, limit.amax)];
},
  dapAn: { python: "def solve(r, c, g):\n    s = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if i == 0 or i == r - 1 or j == 0 or (j == c - 1):\n                s = s + g[i][j]\n            j = j + 1\n        i = i + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng ô hàng đầu, hàng cuối hoặc hai cột biên.",
  choAm: false
});

