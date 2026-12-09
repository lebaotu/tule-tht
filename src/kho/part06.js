/* Kho bài gốc, sinh bởi tools/sinh_kho.py */
SoanDe.dangKyBai({
  id: "xebus",
  cat: "doisong",
  level: "de",
  rank: 13,
  title: "TIỀN XE BUÝT",
  tep: "XEBUS",
  story: "Tối trung thu, sân trường Huỳnh Ngọc Huệ đông hơn thường lệ. Khôi cùng lớp 3/1 đang tính tiền xe buýt theo từng cây số. Cây số thứ 5 hôm nay của lớp, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Cây số đầu tính giá p các cây sau tính giá q riêng cây chia, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đi 6 cây cây đầu 10 và các cây 2 3 4. Giúp Khôi tìm số tiền phải trả.",
  yeuCau: "Tính tiền đi n cây số. Cây đầu giá p, mỗi cây sau giá q. Cây nào chia hết cho 5 thì miễn phí.",
  inputSpec: "Dòng 1 ghi số nguyên n — số cây số đi (2 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên p — tiền cây số đầu (2 ≤ p ≤ 100). Dòng 3 ghi số nguyên q — tiền mỗi cây số sau (1 ≤ q ≤ 50).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000; 2 ≤ p ≤ 100; 1 ≤ q ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 2 ≤ p ≤ 30; 1 ≤ q ≤ 15; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000; 2 ≤ p ≤ 100; 1 ≤ q ≤ 50.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40; 2 ≤ p ≤ 30; 1 ≤ q ≤ 15", limit: {"nmin": 2, "nmax": 40, "pmin": 2, "pmax": 30, "qmin": 1, "qmax": 15} },
    { percent: 60, note: "2 ≤ n ≤ 1000000; 2 ≤ p ≤ 100; 1 ≤ q ≤ 50", limit: {"nmin": 2, "nmax": 1000000, "pmin": 2, "pmax": 100, "qmin": 1, "qmax": 50} }
  ],
  examples: [
    { input: "6\n10\n3\n", output: "22", explain: "Dữ liệu vào là 6 , 10 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 22. Kết quả cần in là 22." },
    { input: "4\n8\n2\n", output: "14", explain: "Dữ liệu vào là 4 , 8 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 14. Kết quả cần in là 14." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    p: rng.int(limit.pmin, limit.pmax),
    q: rng.int(limit.qmin, limit.qmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.p, limit.pmin, limit.pmax) && SoanDe.soNguyen(obj.q, limit.qmin, limit.qmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.p) + "\n" + String(obj.q);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    p: parseInt(lines[1], 10),
    q: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const p = o.p;
  const q = o.q;
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(5))!==0)) {
        if ((i===1)) {
          t = ((t)+(p));
        } else {
          t = ((t)+(q));
        }
      }
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, p: limit.pmin, q: limit.qmin }, { n: limit.nmax, p: limit.pmax, q: limit.qmax }];
},
  dapAn: { python: "def solve(n, p, q):\n    t = 0\n    i = 1\n    while i <= n:\n        if i % 5 != 0:\n            if i == 1:\n                t = t + p\n            else:\n                t = t + q\n        i = i + 1\n    return t\n\nn = int(input())\np = int(input())\nq = int(input())\nprint(solve(n, p, q))" },
  starter: "def solve(n, p, q):\n    return 0\n\nn = int(input())\np = int(input())\nq = int(input())\nprint(solve(n, p, q))",
  idea: "Cộng p cho cây đầu, q cho cây sau, bỏ cây chia hết cho 5.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "luonggio",
  cat: "doisong",
  level: "de",
  rank: 14,
  title: "LƯƠNG THEO GIỜ",
  tep: "LUONGGIO",
  story: "Nhân dịp hội khỏe phù đổng, lớp 3/4 nhận một việc ở thư viện tầng hai. Bạn Na xung phong tách tiền giờ thường và tiền giờ thưởng. Giờ chia hết cho 3 được trả gấp, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Giờ không chia hết cho 3 cộng a vào tiền thường giờ chia hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ làm 4 giờ giá 5 thì tiền thường là 15 và tiền. Cho biết tiền các giờ thường và tiền các giờ được trả gấp đôi.",
  yeuCau: "Giờ thứ 3, 6, 9 được trả gấp đôi. In tiền của các giờ thường và tiền của các giờ được trả gấp đôi.",
  inputSpec: "Dòng 1 ghi số nguyên h — số giờ làm (2 ≤ h ≤ 1000000). Dòng 2 ghi số nguyên a — tiền một giờ thường (2 ≤ a ≤ 100).",
  outputSpec: "In ra hai số trên một dòng: tiền giờ thường rồi tiền giờ thưởng.",
  gioiHan: "2 ≤ h ≤ 1000000; 2 ≤ a ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ h ≤ 30; 2 ≤ a ≤ 20; 60% số test còn lại ứng với 2 ≤ h ≤ 1000000; 2 ≤ a ≤ 100.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ h ≤ 30; 2 ≤ a ≤ 20", limit: {"hmin": 2, "hmax": 30, "amin": 2, "amax": 20} },
    { percent: 60, note: "2 ≤ h ≤ 1000000; 2 ≤ a ≤ 100", limit: {"hmin": 2, "hmax": 1000000, "amin": 2, "amax": 100} }
  ],
  examples: [
    { input: "4\n5\n", output: "15 10", explain: "Dữ liệu vào là 4 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 15 10. Kết quả cần in là 15 10." },
    { input: "5\n4\n", output: "16 8", explain: "Dữ liệu vào là 5 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 16 8. Kết quả cần in là 16 8." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    a: rng.int(limit.amin, limit.amax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.a);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const a = o.a;
  let thuong = 0;
  let bonus = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    thuong = 0;
    bonus = 0;
    i = 1;
    while ((i<=h)) {
      if ((((i)%(3))===0)) {
        bonus = ((((bonus)+(a)))+(a));
      } else {
        thuong = ((thuong)+(a));
      }
      i = ((i)+(1));
    }
    return [thuong,bonus];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ h: limit.hmin, a: limit.amin }, { h: limit.hmax, a: limit.amax }];
},
  dapAn: { python: "def solve(h, a):\n    thuong = 0\n    bonus = 0\n    i = 1\n    while i <= h:\n        if i % 3 == 0:\n            bonus = bonus + a + a\n        else:\n            thuong = thuong + a\n        i = i + 1\n    return (thuong, bonus)\n\nh = int(input())\na = int(input())\nket = solve(h, a)\nprint(*ket)" },
  starter: "def solve(h, a):\n    return [0]\n\nh = int(input())\na = int(input())\nket = solve(h, a)\nprint(*ket)",
  idea: "Tách giờ thường và giờ chia hết cho 3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tiennuoc2",
  cat: "doisong",
  level: "de",
  rank: 15,
  title: "TIỀN NƯỚC HAI MỨC",
  tep: "NUOCHAI",
  story: "Sáng nay phòng tin học thoang thoảng mùi giấy mới. Dũng mở vở, cùng lớp 4/2 tính tiền nước theo hai mức giá. Những khối trong hạn mức tính giá x, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Nếu số khối không quá hạn mức thì nhân với giá x nếu vượt, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 10 khối hạn mức 6 giá 4 và giá vượt 7. Viết kết quả của số tiền nước phải trả.",
  yeuCau: "a khối đầu giá x mỗi khối. Mỗi khối vượt quá a giá y. Tính tiền n khối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số khối nước (2 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên a — số khối tính giá thấp (2 ≤ a ≤ 100). Dòng 3 ghi số nguyên x — giá mỗi khối trong mức thấp (1 ≤ x ≤ 50). Dòng 4 ghi số nguyên y — giá mỗi khối vượt mức (1 ≤ y ≤ 80).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000; 2 ≤ a ≤ 100; 1 ≤ x ≤ 50; 1 ≤ y ≤ 80.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 2 ≤ a ≤ 20; 1 ≤ x ≤ 15; 1 ≤ y ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000; 2 ≤ a ≤ 100; 1 ≤ x ≤ 50; 1 ≤ y ≤ 80.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40; 2 ≤ a ≤ 20; 1 ≤ x ≤ 15; 1 ≤ y ≤ 20", limit: {"nmin": 2, "nmax": 40, "amin": 2, "amax": 20, "xmin": 1, "xmax": 15, "ymin": 1, "ymax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 1000000; 2 ≤ a ≤ 100; 1 ≤ x ≤ 50; 1 ≤ y ≤ 80", limit: {"nmin": 2, "nmax": 1000000, "amin": 2, "amax": 100, "xmin": 1, "xmax": 50, "ymin": 1, "ymax": 80} }
  ],
  examples: [
    { input: "10\n6\n4\n7\n", output: "52", explain: "Dữ liệu vào là 10 , 6 , 4 , 7. Làm đúng quy tắc với dữ liệu đã cho thì được 52. Kết quả cần in là 52." },
    { input: "8\n5\n3\n6\n", output: "33", explain: "Dữ liệu vào là 8 , 5 , 3 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 33. Kết quả cần in là 33." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    a: rng.int(limit.amin, limit.amax),
    x: rng.int(limit.xmin, limit.xmax),
    y: rng.int(limit.ymin, limit.ymax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax) && SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.a) + "\n" + String(obj.x) + "\n" + String(obj.y);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10),
    x: parseInt(lines[2], 10),
    y: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  const x = o.x;
  const y = o.y;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((n<=a)) {
      return ((n)*(x));
    }
    return ((((a)*(x)))+(((((n)-(a)))*(y))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, a: limit.amin, x: limit.xmin, y: limit.ymin }, { n: limit.nmax, a: limit.amax, x: limit.xmax, y: limit.ymax }];
},
  dapAn: { python: "def solve(n, a, x, y):\n    if n <= a:\n        return n * x\n    return a * x + (n - a) * y\n\nn = int(input())\na = int(input())\nx = int(input())\ny = int(input())\nprint(solve(n, a, x, y))" },
  starter: "def solve(n, a, x, y):\n    return 0\n\nn = int(input())\na = int(input())\nx = int(input())\ny = int(input())\nprint(solve(n, a, x, y))",
  idea: "Hạn mức giá x, phần vượt giá y.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "duoive",
  cat: "doisong",
  level: "tb",
  rank: 13,
  title: "VÉ ĐÔNG NGƯỜI",
  tep: "DUOIVE",
  story: "Cô giáo kéo bảng ở hội trường trường và gọi Thảo. lớp 4/5 im lặng để nghe cách xem tiền có đủ mua vé sau. Mua từ k vé trở lên thì mỗi, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Nếu số vé đạt k và giá vé lớn hơn 1 thì mỗi vé bớt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 5 vé giá 4 mốc giảm 4 còn 3 mỗi vé hết. Tìm giúp tổ YES nếu đủ tiền, NO nếu không đủ.",
  yeuCau: "Nếu mua từ k vé trở lên và giá vé lớn hơn 1 thì mỗi vé giảm 1. Cho biết số tiền m có đủ mua n vé hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số vé (1 ≤ n ≤ 40). Dòng 2 ghi số nguyên c — giá một vé (2 ≤ c ≤ 50). Dòng 3 ghi số nguyên k — số vé để được giảm (2 ≤ k ≤ 30). Dòng 4 ghi số nguyên m — số tiền mang theo (5 ≤ m ≤ 500).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ n ≤ 40; 2 ≤ c ≤ 50; 2 ≤ k ≤ 30; 5 ≤ m ≤ 500.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 12; 2 ≤ c ≤ 15; 2 ≤ k ≤ 10; 5 ≤ m ≤ 80; 60% số test còn lại ứng với 1 ≤ n ≤ 40; 2 ≤ c ≤ 50; 2 ≤ k ≤ 30; 5 ≤ m ≤ 500.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 12; 2 ≤ c ≤ 15; 2 ≤ k ≤ 10; 5 ≤ m ≤ 80", limit: {"nmin": 1, "nmax": 12, "cmin": 2, "cmax": 15, "kmin": 2, "kmax": 10, "mmin": 5, "mmax": 80} },
    { percent: 60, note: "1 ≤ n ≤ 40; 2 ≤ c ≤ 50; 2 ≤ k ≤ 30; 5 ≤ m ≤ 500", limit: {"nmin": 1, "nmax": 40, "cmin": 2, "cmax": 50, "kmin": 2, "kmax": 30, "mmin": 5, "mmax": 500} }
  ],
  examples: [
    { input: "5\n4\n4\n20\n", output: "YES", explain: "Dữ liệu vào là 5 , 4 , 4 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n5\n4\n12\n", output: "NO", explain: "Dữ liệu vào là 3 , 5 , 4 , 12. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    c: rng.int(limit.cmin, limit.cmax),
    k: rng.int(limit.kmin, limit.kmax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.c) + "\n" + String(obj.k) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    c: parseInt(lines[1], 10),
    k: parseInt(lines[2], 10),
    m: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const c = o.c;
  const k = o.k;
  const m = o.m;
  let gia = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    gia = c;
    if ((n>=k)) {
      if ((c>1)) {
        gia = ((c)-(1));
      }
    }
    if ((((n)*(gia))<=m)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin, c: limit.cmin, k: limit.kmin, m: limit.mmin }, { n: limit.nmax, c: limit.cmax, k: limit.kmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(n, c, k, m):\n    gia = c\n    if n >= k:\n        if c > 1:\n            gia = c - 1\n    if n * gia <= m:\n        return True\n    return False\n\nn = int(input())\nc = int(input())\nk = int(input())\nm = int(input())\nket = solve(n, c, k, m)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, c, k, m):\n    return False\n\nn = int(input())\nc = int(input())\nk = int(input())\nm = int(input())\nket = solve(n, c, k, m)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Đủ mốc thì giảm 1 mỗi vé rồi so với m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "docsach",
  cat: "doisong",
  level: "tb",
  rank: 14,
  title: "NGÀY ĐỌC SÁCH",
  tep: "DOCSACH",
  story: "Sau tiết chào cờ, lớp 5/1 kéo ra sân bóng sau dãy nhà A. Phúc cầm phấn, bắt đầu tính số ngày để đọc hết số trang. Ngày chia hết cho 4 là ngày nghỉ, nên cô kể chậm lại từ đầu để những bạn vừa chạy vào lớp vẫn nắm được việc. Mỗi ngày cộng một nếu ngày đó không chia hết cho 4 thì đọc thêm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đọc 10 trang mỗi ngày học 3 trang thì xong vào ngày. Báo lại cho cô số ngày tính cả ngày nghỉ cho đến khi đọc đủ.",
  yeuCau: "Mỗi ngày không chia hết cho 4 đọc được a trang. Ngày chia hết cho 4 nghỉ. Tính ngày thứ mấy thì đọc đủ n trang.",
  inputSpec: "Dòng 1 ghi số nguyên n — số trang cần đọc (4 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên a — số trang đọc được trong một ngày học (1 ≤ a ≤ 40).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1000000; 1 ≤ a ≤ 40.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 80; 1 ≤ a ≤ 12; 60% số test còn lại ứng với 4 ≤ n ≤ 1000000; 1 ≤ a ≤ 40.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 80; 1 ≤ a ≤ 12", limit: {"nmin": 4, "nmax": 80, "amin": 1, "amax": 12} },
    { percent: 60, note: "4 ≤ n ≤ 1000000; 1 ≤ a ≤ 40", limit: {"nmin": 4, "nmax": 1000000, "amin": 1, "amax": 40} }
  ],
  examples: [
    { input: "10\n3\n", output: "5", explain: "Dữ liệu vào là 10 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "20\n4\n", output: "6", explain: "Dữ liệu vào là 20 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    a: rng.int(limit.amin, limit.amax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.a);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  let doc = 0;
  let ngay = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    doc = 0;
    ngay = 0;
    while ((doc<n)) {
      ngay = ((ngay)+(1));
      if ((((ngay)%(4))!==0)) {
        doc = ((doc)+(a));
      }
    }
    return ngay;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, a: limit.amin }, { n: limit.nmax, a: limit.amax }];
},
  dapAn: { python: "def solve(n, a):\n    doc = 0\n    ngay = 0\n    while doc < n:\n        ngay = ngay + 1\n        if ngay % 4 != 0:\n            doc = doc + a\n    return ngay\n\nn = int(input())\na = int(input())\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = int(input())\nprint(solve(n, a))",
  idea: "Đọc a trang trừ ngày chia hết cho 4.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cachtra",
  cat: "doisong",
  level: "tb",
  rank: 15,
  title: "CÁCH TRẢ TIỀN",
  tep: "CACHTRA",
  story: "Giang đến vườn hoa cuối sân từ sớm, xếp sẵn đồ dùng. Khi lớp 5/2 vào đủ, cả nhóm đếm số cách trả bằng tờ 5. Mỗi cách là một số tờ 5, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Thử số tờ 5 từ 0 trở lên chừng nào tiền tờ 5 chưa vượt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 10 đồng có 2 cách là không tờ 5 nào hoặc hai. Lập kết quả cho số cách trả đúng n bằng các tờ 5 và tờ 2.",
  yeuCau: "Đếm số cách chọn số tờ 5 sao cho phần tiền còn lại không âm và chia hết cho 2. Thứ tự tờ không phân biệt.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tiền cần trả (4 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 40; 60% số test còn lại ứng với 4 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 40", limit: {"nmin": 4, "nmax": 40} },
    { percent: 60, note: "4 ≤ n ≤ 1000000", limit: {"nmin": 4, "nmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "2", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "20\n", output: "3", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
    i = 0;
    while ((((5)*(i))<=n)) {
      if ((((((n)-(((5)*(i)))))%(2))===0)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 0\n    while 5 * i <= n:\n        if (n - 5 * i) % 2 == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Thử số tờ 5, phần dư phải chẵn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "heocon",
  cat: "doisong",
  level: "nc",
  rank: 9,
  title: "HEO THÊM CHỮ",
  tep: "HEOCON",
  story: "Trên bàn ở căng tin giờ ra chơi có một tờ giấy ghi quy tắc. Hiếu đọc to cho lớp 5/3 rồi cùng tính số tiền trong heo đất sau vài. Mỗi tháng bỏ thêm a rồi được thưởng, và cô đi một vòng xem bạn nào còn thắc mắc ở chỗ nào trong bài. Lặp đủ số tháng: cộng a vào heo rồi cộng thêm chữ số hàng đơn, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ bỏ 4 đồng trong 3 tháng thì heo có 26. Xác định giúp các bạn số tiền trong heo sau m tháng.",
  yeuCau: "Mỗi tháng cộng a vào heo, rồi cộng thêm chữ số hàng đơn vị của số tiền vừa có. Tính sau m tháng.",
  inputSpec: "Dòng 1 ghi số nguyên m — số tháng bỏ tiền (2 ≤ m ≤ 200). Dòng 2 ghi số nguyên a — số tiền bỏ thêm mỗi tháng (2 ≤ a ≤ 50).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ m ≤ 200; 2 ≤ a ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ m ≤ 12; 2 ≤ a ≤ 20; 60% số test còn lại ứng với 2 ≤ m ≤ 200; 2 ≤ a ≤ 50.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ m ≤ 12; 2 ≤ a ≤ 20", limit: {"mmin": 2, "mmax": 12, "amin": 2, "amax": 20} },
    { percent: 60, note: "2 ≤ m ≤ 200; 2 ≤ a ≤ 50", limit: {"mmin": 2, "mmax": 200, "amin": 2, "amax": 50} }
  ],
  examples: [
    { input: "3\n4\n", output: "26", explain: "Dữ liệu vào là 3 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 26. Kết quả cần in là 26." },
    { input: "4\n5\n", output: "40", explain: "Dữ liệu vào là 4 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 40. Kết quả cần in là 40." },
  ],
  gen: function (rng, limit) {
  return {
    m: rng.int(limit.mmin, limit.mmax),
    a: rng.int(limit.amin, limit.amax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax);
},
  format: function (obj) {
  return String(obj.m) + "\n" + String(obj.a);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    m: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const m = o.m;
  const a = o.a;
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 0;
    i = 0;
    while ((i<m)) {
      t = ((t)+(a));
      t = ((t)+(((t)%(10))));
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ m: limit.mmin, a: limit.amin }, { m: limit.mmax, a: limit.amax }];
},
  dapAn: { python: "def solve(m, a):\n    t = 0\n    i = 0\n    while i < m:\n        t = t + a\n        t = t + t % 10\n        i = i + 1\n    return t\n\nm = int(input())\na = int(input())\nprint(solve(m, a))" },
  starter: "def solve(m, a):\n    return 0\n\nm = int(input())\na = int(input())\nprint(solve(m, a))",
  idea: "Cộng a rồi cộng chữ số cuối, lặp m lần.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "taxicho",
  cat: "doisong",
  level: "nc",
  rank: 10,
  title: "XE CÓ PHÚT CHỜ",
  tep: "TAXICHO",
  story: "Buổi sinh hoạt ở nhà xe đạp vừa kết thúc. tổ trực nhật ở lại, nhờ Ly tính tiền taxi và số cây được tính. Tiền mở cửa đã gồm cây số đầu, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Số cây tính thêm bằng số cây đi bớt 1 nếu có đi tiền bằng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đi 5 cây đơn giá 3 mở cửa 10 chờ 4 phút. Đưa ra số tiền taxi và số cây số được tính thêm ngoài cây đầu.",
  yeuCau: "Tiền mở cửa đã gồm cây số đầu. Mỗi cây sau giá q, mỗi phút chờ giá r. In số tiền và số cây được tính thêm.",
  inputSpec: "Dòng 1 ghi số nguyên s — số cây số (1 ≤ s ≤ 100000). Dòng 2 ghi số nguyên q — tiền mỗi cây số tính thêm (1 ≤ q ≤ 50). Dòng 3 ghi số nguyên p — tiền mở cửa (2 ≤ p ≤ 100). Dòng 4 ghi số nguyên w — số phút chờ (1 ≤ w ≤ 1000). Dòng 5 ghi số nguyên r — tiền mỗi phút chờ (1 ≤ r ≤ 20).",
  outputSpec: "In ra hai số trên một dòng: số tiền rồi số cây số được tính thêm.",
  gioiHan: "1 ≤ s ≤ 100000; 1 ≤ q ≤ 50; 2 ≤ p ≤ 100; 1 ≤ w ≤ 1000; 1 ≤ r ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ s ≤ 20; 1 ≤ q ≤ 12; 2 ≤ p ≤ 20; 1 ≤ w ≤ 20; 1 ≤ r ≤ 8; 60% số test còn lại ứng với 1 ≤ s ≤ 100000; 1 ≤ q ≤ 50; 2 ≤ p ≤ 100; 1 ≤ w ≤ 1000; 1 ≤ r ≤ 20.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ s ≤ 20; 1 ≤ q ≤ 12; 2 ≤ p ≤ 20; 1 ≤ w ≤ 20; 1 ≤ r ≤ 8", limit: {"smin": 1, "smax": 20, "qmin": 1, "qmax": 12, "pmin": 2, "pmax": 20, "wmin": 1, "wmax": 20, "rmin": 1, "rmax": 8} },
    { percent: 60, note: "1 ≤ s ≤ 100000; 1 ≤ q ≤ 50; 2 ≤ p ≤ 100; 1 ≤ w ≤ 1000; 1 ≤ r ≤ 20", limit: {"smin": 1, "smax": 100000, "qmin": 1, "qmax": 50, "pmin": 2, "pmax": 100, "wmin": 1, "wmax": 1000, "rmin": 1, "rmax": 20} }
  ],
  examples: [
    { input: "5\n3\n10\n4\n2\n", output: "30 4", explain: "Dữ liệu vào là 5 , 3 , 10 , 4 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 30 4. Kết quả cần in là 30 4." },
    { input: "3\n4\n8\n2\n5\n", output: "26 2", explain: "Dữ liệu vào là 3 , 4 , 8 , 2 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 26 2. Kết quả cần in là 26 2." },
  ],
  gen: function (rng, limit) {
  return {
    s: rng.int(limit.smin, limit.smax),
    q: rng.int(limit.qmin, limit.qmax),
    p: rng.int(limit.pmin, limit.pmax),
    w: rng.int(limit.wmin, limit.wmax),
    r: rng.int(limit.rmin, limit.rmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.s, limit.smin, limit.smax) && SoanDe.soNguyen(obj.q, limit.qmin, limit.qmax) && SoanDe.soNguyen(obj.p, limit.pmin, limit.pmax) && SoanDe.soNguyen(obj.w, limit.wmin, limit.wmax) && SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax);
},
  format: function (obj) {
  return String(obj.s) + "\n" + String(obj.q) + "\n" + String(obj.p) + "\n" + String(obj.w) + "\n" + String(obj.r);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    s: parseInt(lines[0], 10),
    q: parseInt(lines[1], 10),
    p: parseInt(lines[2], 10),
    w: parseInt(lines[3], 10),
    r: parseInt(lines[4], 10)
  };
},
  solve: function(o) {
  const s = o.s;
  const q = o.q;
  const p = o.p;
  const w = o.w;
  const r = o.r;
  let km = 0;
  let tien = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    km = 0;
    if ((s>0)) {
      km = ((s)-(1));
    }
    tien = ((((p)+(((km)*(q)))))+(((w)*(r))));
    return [tien,km];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ s: limit.smin, q: limit.qmin, p: limit.pmin, w: limit.wmin, r: limit.rmin }, { s: limit.smax, q: limit.qmax, p: limit.pmax, w: limit.wmax, r: limit.rmax }];
},
  dapAn: { python: "def solve(s, q, p, w, r):\n    km = 0\n    if s > 0:\n        km = s - 1\n    tien = p + km * q + w * r\n    return (tien, km)\n\ns = int(input())\nq = int(input())\np = int(input())\nw = int(input())\nr = int(input())\nket = solve(s, q, p, w, r)\nprint(*ket)" },
  starter: "def solve(s, q, p, w, r):\n    return [0]\n\ns = int(input())\nq = int(input())\np = int(input())\nw = int(input())\nr = int(input())\nket = solve(s, q, p, w, r)\nprint(*ket)",
  idea: "Mở cửa cộng các cây sau và tiền chờ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "sommuoi",
  cat: "ngaygio",
  level: "de",
  rank: 13,
  title: "TRƯỚC MƯỜI GIỜ",
  tep: "SOMMUOI",
  story: "Gió nhẹ ngoài hành lang tầng một. Sơn trải các mảnh giấy xuống đất và đội sao đỏ cùng xem mốc giờ có trước 10 giờ không. Mốc đúng 10 giờ 0 phút không tính, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Giờ nhỏ hơn 10 thì in YES giờ từ 10 trở lên thì in NO, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 9 giờ 30 phút còn trước 10 giờ nên in YES. Hãy tính YES nếu mốc sớm hơn 10 giờ 0 phút, NO nếu không.",
  yeuCau: "Cho biết mốc h giờ m phút có sớm hơn 10 giờ 0 phút hay không.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ (0 ≤ h ≤ 23). Dòng 2 ghi số nguyên m — phút (0 ≤ m ≤ 59).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "0 ≤ h ≤ 23; 0 ≤ m ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 20; 0 ≤ m ≤ 59; 60% số test còn lại ứng với 0 ≤ h ≤ 23; 0 ≤ m ≤ 59.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 20; 0 ≤ m ≤ 59", limit: {"hmin": 0, "hmax": 20, "mmin": 0, "mmax": 59} },
    { percent: 60, note: "0 ≤ h ≤ 23; 0 ≤ m ≤ 59", limit: {"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59} }
  ],
  examples: [
    { input: "9\n30\n", output: "YES", explain: "Dữ liệu vào là 9 , 30. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "11\n20\n", output: "NO", explain: "Dữ liệu vào là 11 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    if ((h<10)) {
      return true;
    }
    if ((h>10)) {
      return false;
    }
    if ((m===0)) {
      return false;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin }, { h: limit.hmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(h, m):\n    if h < 10:\n        return True\n    if h > 10:\n        return False\n    if m == 0:\n        return False\n    return False\n\nh = int(input())\nm = int(input())\nket = solve(h, m)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(h, m):\n    return False\n\nh = int(input())\nm = int(input())\nket = solve(h, m)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Đúng khi giờ nhỏ hơn 10.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "matdong",
  cat: "ngaygio",
  level: "de",
  rank: 14,
  title: "GIỜ TRÊN MẶT ĐỒNG HỒ",
  tep: "MATDONG",
  story: "Trong phòng truyền thống, tiếng cười còn vang. Trâm vỗ tay ra hiệu, câu lạc bộ tin học bắt đầu đọc giờ trên mặt đồng hồ 12 số. Khi kim giờ chỉ đúng số 12, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Tách số giờ và số phút giờ chia lấy dư cho 12 nếu dư 0, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 135 phút là 2 giờ 15 phút trên mặt đồng hồ. Các bạn cần tìm giờ từ 1 đến 12 và số phút.",
  yeuCau: "Đổi n phút sau nửa đêm ra giờ trên mặt đồng hồ 12 số và số phút. Khi kim chỉ số 12 thì in 12.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số phút đã qua kể từ nửa đêm (40 ≤ n ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: giờ trên mặt đồng hồ 12 giờ rồi số phút.",
  gioiHan: "40 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 40 ≤ n ≤ 800; 60% số test còn lại ứng với 40 ≤ n ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "40 ≤ n ≤ 800", limit: {"nmin": 40, "nmax": 800} },
    { percent: 60, note: "40 ≤ n ≤ 1000000", limit: {"nmin": 40, "nmax": 1000000} }
  ],
  examples: [
    { input: "135\n", output: "2 15", explain: "Dữ liệu vào là 135. Làm đúng quy tắc với dữ liệu đã cho thì được 2 15. Kết quả cần in là 2 15." },
    { input: "90\n", output: "1 30", explain: "Dữ liệu vào là 90. Làm đúng quy tắc với dữ liệu đã cho thì được 1 30. Kết quả cần in là 1 30." },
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
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    h = ((Math.floor((n)/(60)))%(12));
    m = ((n)%(60));
    if ((h===0)) {
      h = 12;
    }
    return [h,m];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    h = n // 60 % 12\n    m = n % 60\n    if h == 0:\n        h = 12\n    return (h, m)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Lấy giờ mod 12, dư 0 thì thành 12.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demgio",
  cat: "ngaygio",
  level: "de",
  rank: 15,
  title: "GIỜ CHẴN TRONG KHOẢNG",
  tep: "DEMGIO",
  story: "Thầy tổng phụ trách ghé sân khấu đêm Trung thu đúng lúc lớp 3/1 đang rối. Thầy nhờ cô Hoa đếm các mốc giờ chẵn trong khoảng. Tính cả giờ bắt đầu và giờ kết, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Đi từ giờ a đến giờ b mỗi giờ chẵn thì đếm thêm một, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 giờ đến 9 giờ có các mốc chẵn 2 4. Cô nhờ cả lớp xác định số mốc giờ chẵn từ a đến b.",
  yeuCau: "Đếm số giờ chẵn trong các mốc từ a đến b, tính cả hai đầu. Biết a không lớn hơn b.",
  inputSpec: "Dòng 1 ghi số nguyên a — giờ bắt đầu (0 ≤ a ≤ 22). Dòng 2 ghi số nguyên b — giờ kết thúc (0 ≤ b ≤ 23).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ a ≤ 22; 0 ≤ b ≤ 23.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ a ≤ 16; 0 ≤ b ≤ 18; 60% số test còn lại ứng với 0 ≤ a ≤ 22; 0 ≤ b ≤ 23.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ a ≤ 16; 0 ≤ b ≤ 18", limit: {"amin": 0, "amax": 16, "bmin": 0, "bmax": 18} },
    { percent: 60, note: "0 ≤ a ≤ 22; 0 ≤ b ≤ 23", limit: {"amin": 0, "amax": 22, "bmin": 0, "bmax": 23} }
  ],
  examples: [
    { input: "1\n9\n", output: "4", explain: "Dữ liệu vào là 1 , 9. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "2\n11\n", output: "5", explain: "Dữ liệu vào là 2 , 11. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  var a = rng.int(limit.amin, limit.amax);
  var lo = a;
  if (lo < limit.bmin) lo = limit.bmin;
  var b = rng.int(lo, limit.bmax);
  return { a: a, b: b };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && obj.a <= obj.b;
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
  let d = 0;
  let h = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    h = a;
    while ((h<=b)) {
      if ((((h)%(2))===0)) {
        d = ((d)+(1));
      }
      h = ((h)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin }, { a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(a, b):\n    d = 0\n    h = a\n    while h <= b:\n        if h % 2 == 0:\n            d = d + 1\n        h = h + 1\n    return d\n\na = int(input())\nb = int(input())\nprint(solve(a, b))" },
  starter: "def solve(a, b):\n    return 0\n\na = int(input())\nb = int(input())\nprint(solve(a, b))",
  idea: "Đếm giờ chẵn trên đoạn đóng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "choxe",
  cat: "ngaygio",
  level: "tb",
  rank: 13,
  title: "CHỜ XE BUÝT",
  tep: "CHOXE",
  story: "Cuối buổi ở bến sông Hàn, lớp 3/4 còn một việc chưa xong. thầy Nam ngồi xuống và tính số phút phải chờ chuyến xe. Xe chạy các phút chia hết cho k, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Còn chưa đúng phút chia hết cho k thì chờ thêm một phút nếu tới, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đến phút 10 và xe chạy mỗi 15 phút thì chờ. In ra số phút phải chờ.",
  yeuCau: "Xe đến vào các phút chia hết cho k trong một giờ. Bạn đến vào phút m. Tính số phút phải chờ. Qua phút 59 thì phút kế tiếp là phút 0.",
  inputSpec: "Dòng 1 ghi số nguyên m — phút trong giờ lúc đến trạm (0 ≤ m ≤ 59). Dòng 2 ghi số nguyên k — số phút giữa hai chuyến (2 ≤ k ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ m ≤ 59; 2 ≤ k ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ m ≤ 50; 2 ≤ k ≤ 15; 60% số test còn lại ứng với 0 ≤ m ≤ 59; 2 ≤ k ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ m ≤ 50; 2 ≤ k ≤ 15", limit: {"mmin": 0, "mmax": 50, "kmin": 2, "kmax": 15} },
    { percent: 60, note: "0 ≤ m ≤ 59; 2 ≤ k ≤ 20", limit: {"mmin": 0, "mmax": 59, "kmin": 2, "kmax": 20} }
  ],
  examples: [
    { input: "10\n15\n", output: "5", explain: "Dữ liệu vào là 10 , 15. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "7\n5\n", output: "3", explain: "Dữ liệu vào là 7 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  return {
    m: rng.int(limit.mmin, limit.mmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.m) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    m: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  let m = o.m;
  const k = o.k;
  let w = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    w = 0;
    while ((((m)%(k))!==0)) {
      m = ((m)+(1));
      w = ((w)+(1));
      if ((m===60)) {
        m = 0;
      }
    }
    return w;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ m: limit.mmin, k: limit.kmin }, { m: limit.mmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(m, k):\n    w = 0\n    while m % k != 0:\n        m = m + 1\n        w = w + 1\n        if m == 60:\n            m = 0\n    return w\n\nm = int(input())\nk = int(input())\nprint(solve(m, k))" },
  starter: "def solve(m, k):\n    return 0\n\nm = int(input())\nk = int(input())\nprint(solve(m, k))",
  idea: "Tăng phút đến khi chia hết cho k, qua 60 thì về 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ngaylam",
  cat: "ngaygio",
  level: "tb",
  rank: 14,
  title: "NGÀY ĐI HỌC",
  tep: "NGAYLAM",
  story: "lớp 4/2 tổ chức trò chơi nhỏ tại gần cầu Rồng. Phần của cô Lan là đếm số ngày đi học từ thứ Hai. Chủ nhật và thứ Bảy không tính, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi lần lượt n ngày thứ nào từ 1 đến 5 thì đếm thứ 0, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 10 ngày bắt đầu từ thứ Hai thì có 8 ngày đi. Giúp cô Lan tìm số ngày có thứ từ Hai đến Sáu.",
  yeuCau: "Trong n ngày liên tiếp, ngày đầu có thứ k. Đếm số ngày có thứ từ 1 đến 5. Thứ 0 là Chủ nhật, thứ 6 là thứ Bảy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngày cần xét (4 ≤ n ≤ 2000). Dòng 2 ghi số nguyên k — thứ của ngày đầu, 0 là Chủ nhật và 6 là thứ Bảy (0 ≤ k ≤ 6).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 2000; 0 ≤ k ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 30; 0 ≤ k ≤ 6; 60% số test còn lại ứng với 4 ≤ n ≤ 2000; 0 ≤ k ≤ 6.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 30; 0 ≤ k ≤ 6", limit: {"nmin": 4, "nmax": 30, "kmin": 0, "kmax": 6} },
    { percent: 60, note: "4 ≤ n ≤ 2000; 0 ≤ k ≤ 6", limit: {"nmin": 4, "nmax": 2000, "kmin": 0, "kmax": 6} }
  ],
  examples: [
    { input: "10\n1\n", output: "8", explain: "Dữ liệu vào là 10 , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
    { input: "9\n4\n", output: "7", explain: "Dữ liệu vào là 9 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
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
  let d = 0;
  let i = 0;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      t = ((k)+(i));
      while ((t>=7)) {
        t = ((t)-(7));
      }
      if ((t>=1)) {
        if ((t<=5)) {
          d = ((d)+(1));
        }
      }
      i = ((i)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    d = 0\n    i = 0\n    while i < n:\n        t = k + i\n        while t >= 7:\n            t = t - 7\n        if t >= 1:\n            if t <= 5:\n                d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Đếm ngày có thứ từ 1 đến 5.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "kipgio",
  cat: "ngaygio",
  level: "tb",
  rank: 15,
  title: "KỊP GIỜ HỌC",
  tep: "KIPGIO",
  story: "Một hộp đồ được chuyển tới bãi biển Mỹ Khê. bác Tư mở nắp, mời lớp 4/5 cùng xem bạn có tới lớp trước giờ vào. Tới đúng giờ vào lớp vẫn được tính, nên thầy cho thêm một phút yên lặng để mỗi bạn tự nhẩm lại quy tắc vừa được nghe. Cộng số phút đi đường vào lúc xuất phát rồi so với giờ vào lớp, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 7 giờ 40 đi 30 phút thì tới 8 giờ 10 lớp. Cho biết YES nếu tới không muộn hơn giờ vào lớp, NO nếu muộn.",
  yeuCau: "Bạn xuất phát lúc a giờ b phút và đi mất k phút. Lớp vào học lúc h giờ m phút. Cho biết bạn có tới không muộn hơn giờ vào học hay không.",
  inputSpec: "Dòng 1 ghi số nguyên a — giờ lúc xuất phát (0 ≤ a ≤ 18). Dòng 2 ghi số nguyên b — phút lúc xuất phát (0 ≤ b ≤ 59). Dòng 3 ghi số nguyên k — số phút đi đường (5 ≤ k ≤ 180). Dòng 4 ghi số nguyên h — giờ vào lớp (6 ≤ h ≤ 20). Dòng 5 ghi số nguyên m — phút vào lớp (0 ≤ m ≤ 59).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "0 ≤ a ≤ 18; 0 ≤ b ≤ 59; 5 ≤ k ≤ 180; 6 ≤ h ≤ 20; 0 ≤ m ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ a ≤ 12; 0 ≤ b ≤ 40; 5 ≤ k ≤ 40; 6 ≤ h ≤ 16; 0 ≤ m ≤ 40; 60% số test còn lại ứng với 0 ≤ a ≤ 18; 0 ≤ b ≤ 59; 5 ≤ k ≤ 180; 6 ≤ h ≤ 20; 0 ≤ m ≤ 59.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "0 ≤ a ≤ 12; 0 ≤ b ≤ 40; 5 ≤ k ≤ 40; 6 ≤ h ≤ 16; 0 ≤ m ≤ 40", limit: {"amin": 0, "amax": 12, "bmin": 0, "bmax": 40, "kmin": 5, "kmax": 40, "hmin": 6, "hmax": 16, "mmin": 0, "mmax": 40} },
    { percent: 60, note: "0 ≤ a ≤ 18; 0 ≤ b ≤ 59; 5 ≤ k ≤ 180; 6 ≤ h ≤ 20; 0 ≤ m ≤ 59", limit: {"amin": 0, "amax": 18, "bmin": 0, "bmax": 59, "kmin": 5, "kmax": 180, "hmin": 6, "hmax": 20, "mmin": 0, "mmax": 59} }
  ],
  examples: [
    { input: "7\n40\n30\n8\n20\n", output: "YES", explain: "Dữ liệu vào là 7 , 40 , 30 , 8 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "8\n10\n20\n8\n15\n", output: "NO", explain: "Dữ liệu vào là 8 , 10 , 20 , 8 , 15. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax),
    k: rng.int(limit.kmin, limit.kmax),
    h: rng.int(limit.hmin, limit.hmax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax) && SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.a) + "\n" + String(obj.b) + "\n" + String(obj.k) + "\n" + String(obj.h) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    a: parseInt(lines[0], 10),
    b: parseInt(lines[1], 10),
    k: parseInt(lines[2], 10),
    h: parseInt(lines[3], 10),
    m: parseInt(lines[4], 10)
  };
},
  solve: function(o) {
  const a = o.a;
  const b = o.b;
  const k = o.k;
  const h = o.h;
  const m = o.m;
  let den = 0;
  let mo = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    den = ((((((a)*(60)))+(b)))+(k));
    mo = ((((h)*(60)))+(m));
    if ((den<=mo)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, k: limit.kmin, h: limit.hmin, m: limit.mmin }, { a: limit.amax, b: limit.bmax, k: limit.kmax, h: limit.hmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(a, b, k, h, m):\n    den = a * 60 + b + k\n    mo = h * 60 + m\n    if den <= mo:\n        return True\n    return False\n\na = int(input())\nb = int(input())\nk = int(input())\nh = int(input())\nm = int(input())\nket = solve(a, b, k, h, m)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(a, b, k, h, m):\n    return False\n\na = int(input())\nb = int(input())\nk = int(input())\nh = int(input())\nm = int(input())\nket = solve(a, b, k, h, m)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So thời điểm đến với giờ vào lớp.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "t7dau",
  cat: "ngaygio",
  level: "nc",
  rank: 9,
  title: "THỨ BẢY ĐẦU THÁNG",
  tep: "T7DAU",
  story: "Trên sân khấu chợ Hàn buổi sớm, lớp 5/1 đang tập một tiết mục. chú Hải phụ trách tìm thứ Bảy đầu tiên và đếm thứ. Tháng 2 tính 28 ngày hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Tìm ngày nhỏ nhất có thứ 6 rồi nhảy thêm 7 cho đến hết tháng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ tháng 3 ngày 1 là thứ Hai thì thứ Bảy đầu. Viết kết quả của ngày của thứ Bảy đầu tiên và số thứ Bảy trong tháng.",
  yeuCau: "Tháng m không nhuận. Ngày 1 có thứ k. In ngày của thứ Bảy đầu tiên và số thứ Bảy trong tháng.",
  inputSpec: "Dòng 1 ghi số nguyên m — tháng, từ 1 đến 12, tháng 2 có 28 ngày (1 ≤ m ≤ 12). Dòng 2 ghi số nguyên k — thứ của ngày 1, 0 là Chủ nhật và 6 là thứ Bảy (0 ≤ k ≤ 6).",
  outputSpec: "In ra hai số trên một dòng: ngày của thứ Bảy đầu tiên rồi số thứ Bảy trong tháng.",
  gioiHan: "1 ≤ m ≤ 12; 0 ≤ k ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ m ≤ 12; 0 ≤ k ≤ 6; 60% số test còn lại ứng với 1 ≤ m ≤ 12; 0 ≤ k ≤ 6.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ m ≤ 12; 0 ≤ k ≤ 6", limit: {"mmin": 1, "mmax": 12, "kmin": 0, "kmax": 6} },
    { percent: 60, note: "1 ≤ m ≤ 12; 0 ≤ k ≤ 6", limit: {"mmin": 1, "mmax": 12, "kmin": 0, "kmax": 6} }
  ],
  examples: [
    { input: "3\n1\n", output: "6 4", explain: "Dữ liệu vào là 3 , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 6 4. Kết quả cần in là 6 4." },
    { input: "4\n3\n", output: "4 4", explain: "Dữ liệu vào là 4 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4 4. Kết quả cần in là 4 4." },
  ],
  gen: function (rng, limit) {
  return {
    m: rng.int(limit.mmin, limit.mmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.m) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    m: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const m = o.m;
  let k = o.k;
  let dmax = 0;
  let ngay = 0;
  let dem = 0;
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((m===2)) {
      dmax = 28;
    } else if ((m===4)) {
      dmax = 30;
    } else if ((m===6)) {
      dmax = 30;
    } else if ((m===9)) {
      dmax = 30;
    } else if ((m===11)) {
      dmax = 30;
    } else {
      dmax = 31;
    }
    ngay = 1;
    while ((((((k)+(ngay)))-(1))>=7)) {
      k = ((k)-(7));
    }
    while ((((((((k)+(ngay)))-(1)))%(7))!==6)) {
      ngay = ((ngay)+(1));
    }
    dem = 0;
    x = ngay;
    while ((x<=dmax)) {
      dem = ((dem)+(1));
      x = ((x)+(7));
    }
    return [ngay,dem];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ m: limit.mmin, k: limit.kmin }, { m: limit.mmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(m, k):\n    if m == 2:\n        dmax = 28\n    elif m == 4:\n        dmax = 30\n    elif m == 6:\n        dmax = 30\n    elif m == 9:\n        dmax = 30\n    elif m == 11:\n        dmax = 30\n    else:\n        dmax = 31\n    ngay = 1\n    while k + ngay - 1 >= 7:\n        k = k - 7\n    while (k + ngay - 1) % 7 != 6:\n        ngay = ngay + 1\n    dem = 0\n    x = ngay\n    while x <= dmax:\n        dem = dem + 1\n        x = x + 7\n    return (ngay, dem)\n\nm = int(input())\nk = int(input())\nket = solve(m, k)\nprint(*ket)" },
  starter: "def solve(m, k):\n    return [0]\n\nm = int(input())\nk = int(input())\nket = solve(m, k)\nprint(*ket)",
  idea: "Tìm ngày thứ 6 đầu tiên rồi đếm bước 7.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giaoqua",
  cat: "ngaygio",
  level: "nc",
  rank: 10,
  title: "PHÚT TRÙNG",
  tep: "GIAOQUA",
  story: "Mưa lất phất ngoài cửa, lớp 5/2 ở lại bảo tàng Điêu khắc Chăm. bà Năm đề nghị cả lớp đếm số phút có mặt trong cả hai. Mỗi ca tính cả phút bắt đầu, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xét từng phút từ mốc sớm hơn đến mốc muộn hơn phút nào nằm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ca 10 đến 40 và ca 25 đến 50 trùng các phút. Tìm giúp tổ số phút thuộc cả hai ca.",
  yeuCau: "Ca một gồm các phút từ a đến b, ca hai từ c đến d, kể cả hai đầu. Đếm số phút thuộc cả hai ca.",
  inputSpec: "Dòng 1 ghi số nguyên a — phút bắt đầu của ca một (0 ≤ a ≤ 200). Dòng 2 ghi số nguyên b — phút kết thúc của ca một (0 ≤ b ≤ 400). Dòng 3 ghi số nguyên c — phút bắt đầu của ca hai (0 ≤ c ≤ 200). Dòng 4 ghi số nguyên d — phút kết thúc của ca hai (0 ≤ d ≤ 500).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ a ≤ 200; 0 ≤ b ≤ 400; 0 ≤ c ≤ 200; 0 ≤ d ≤ 500.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ a ≤ 40; 0 ≤ b ≤ 50; 0 ≤ c ≤ 40; 0 ≤ d ≤ 60; 60% số test còn lại ứng với 0 ≤ a ≤ 200; 0 ≤ b ≤ 400; 0 ≤ c ≤ 200; 0 ≤ d ≤ 500.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ a ≤ 40; 0 ≤ b ≤ 50; 0 ≤ c ≤ 40; 0 ≤ d ≤ 60", limit: {"amin": 0, "amax": 40, "bmin": 0, "bmax": 50, "cmin": 0, "cmax": 40, "dmin": 0, "dmax": 60} },
    { percent: 60, note: "0 ≤ a ≤ 200; 0 ≤ b ≤ 400; 0 ≤ c ≤ 200; 0 ≤ d ≤ 500", limit: {"amin": 0, "amax": 200, "bmin": 0, "bmax": 400, "cmin": 0, "cmax": 200, "dmin": 0, "dmax": 500} }
  ],
  examples: [
    { input: "10\n40\n25\n50\n", output: "16", explain: "Dữ liệu vào là 10 , 40 , 25 , 50. Làm đúng quy tắc với dữ liệu đã cho thì được 16. Kết quả cần in là 16." },
    { input: "5\n30\n10\n20\n", output: "11", explain: "Dữ liệu vào là 5 , 30 , 10 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được 11. Kết quả cần in là 11." },
  ],
  gen: function (rng, limit) {
  return {
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax),
    c: rng.int(limit.cmin, limit.cmax),
    d: rng.int(limit.dmin, limit.dmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax) && SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax);
},
  format: function (obj) {
  return String(obj.a) + "\n" + String(obj.b) + "\n" + String(obj.c) + "\n" + String(obj.d);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    a: parseInt(lines[0], 10),
    b: parseInt(lines[1], 10),
    c: parseInt(lines[2], 10),
    d: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  const a = o.a;
  const b = o.b;
  const c = o.c;
  const d = o.d;
  let lo = 0;
  let hi = 0;
  let dem = 0;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    lo = a;
    if ((c<lo)) {
      lo = c;
    }
    hi = b;
    if ((d>hi)) {
      hi = d;
    }
    dem = 0;
    t = lo;
    while ((t<=hi)) {
      if ((((t>=a)) && ((t<=b)) && ((t>=c)) && ((t<=d)))) {
        dem = ((dem)+(1));
      }
      t = ((t)+(1));
    }
    return dem;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin, d: limit.dmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax, d: limit.dmax }];
},
  dapAn: { python: "def solve(a, b, c, d):\n    lo = a\n    if c < lo:\n        lo = c\n    hi = b\n    if d > hi:\n        hi = d\n    dem = 0\n    t = lo\n    while t <= hi:\n        if t >= a and t <= b and (t >= c) and (t <= d):\n            dem = dem + 1\n        t = t + 1\n    return dem\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nprint(solve(a, b, c, d))" },
  starter: "def solve(a, b, c, d):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nprint(solve(a, b, c, d))",
  idea: "Đếm phút nằm trong cả hai đoạn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tonggiua",
  cat: "dayso",
  level: "de",
  rank: 13,
  title: "SỐ NẰM GIỮA",
  tep: "TONGGIUA",
  story: "Sáng thứ bảy, bán đảo Sơn Trà đông hơn thường lệ. ông Bình cùng lớp 5/3 đang cộng số nằm giữa hai hướng tăng hoặc. Chỉ xét số không đứng ở hai đầu, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Số đang xét lớn hơn số trước và nhỏ hơn số sau hoặc nhỏ hơn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 5 7 4 6 chỉ có số 5 nằm giữa. Báo lại cho cô tổng các số nằm đúng giữa hai số kề theo một hướng.",
  yeuCau: "Cộng những phần tử không ở hai đầu, nếu nó lớn hơn số trước và nhỏ hơn số sau, hoặc nhỏ hơn số trước và lớn hơn số sau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n2 5 7 4 6\n", output: "5", explain: "Dữ liệu vào là 5 , 2 5 7 4 6. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "5\n1 4 6 2 8\n", output: "4", explain: "Dữ liệu vào là 5 , 1 4 6 2 8. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
    i = 1;
    while ((((i)+(1))<n)) {
      if ((((a[i]>a[((i)-(1))])) && ((a[i]<a[((i)+(1))])))) {
        s = ((s)+(a[i]));
      } else if ((((a[i]<a[((i)-(1))])) && ((a[i]>a[((i)+(1))])))) {
        s = ((s)+(a[i]));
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 1\n    while i + 1 < n:\n        if a[i] > a[i - 1] and a[i] < a[i + 1]:\n            s = s + a[i]\n        elif a[i] < a[i - 1] and a[i] > a[i + 1]:\n            s = s + a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng phần tử nằm giữa một bộ ba đơn điệu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tanghet",
  cat: "dayso",
  level: "de",
  rank: 14,
  title: "DÃY TĂNG HẾT",
  tep: "TANGHET",
  story: "Nhân dịp giờ sinh hoạt sao, tổ trực nhật nhận một việc ở chân núi Ngũ Hành Sơn. Bạn cô Yến xung phong xem dãy có tăng nghiêm ngặt không. Mỗi số phải lớn hơn số đứng ngay, nên cô dừng hẳn việc khác và chỉ tập trung vào đúng quy tắc của bài này. Đi từ số thứ hai gặp số không lớn hơn số trước thì in NO, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 1 3 5 8 tăng đều nên in YES. Lập kết quả cho YES nếu dãy tăng nghiêm ngặt, NO nếu không.",
  yeuCau: "Cho biết dãy có tăng nghiêm ngặt từ trái sang phải hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 3 5 8\n", output: "YES", explain: "Dữ liệu vào là 4 , 1 3 5 8. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "4\n1 4 4 6\n", output: "NO", explain: "Dữ liệu vào là 4 , 1 4 4 6. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
      if ((a[i]<=a[((i)-(1))])) {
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
  dapAn: { python: "def solve(n, a):\n    i = 1\n    while i < n:\n        if a[i] <= a[i - 1]:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Kiểm tra từng số lớn hơn số trước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "levi",
  cat: "dayso",
  level: "de",
  rank: 15,
  title: "VỊ TRÍ LẺ",
  tep: "LEVI",
  story: "Sáng nay công viên 29 tháng 3 thoang thoảng mùi giấy mới. Minh mở vở, cùng đội sao đỏ lấy các số ở vị trí lẻ. Vị trí đếm từ 1 hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Giữ số ở vị trí 1 3 5 và cứ thế bỏ các vị trí, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 5 7 4 giữ số ở vị trí 1. Xác định giúp các bạn các số đứng ở vị trí lẻ, tính từ 1.",
  yeuCau: "Liệt kê các phần tử đứng ở vị trí lẻ. Vị trí bắt đầu từ 1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In các số trên một dòng, theo thứ tự trong dãy.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n2 5 7 4\n", output: "2 7", explain: "Dữ liệu vào là 4 , 2 5 7 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2 7. Kết quả cần in là 2 7." },
    { input: "5\n3 1 8 2 9\n", output: "3 8 9", explain: "Dữ liệu vào là 5 , 3 1 8 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 3 8 9. Kết quả cần in là 3 8 9." },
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
  let out = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    out = [];
    i = 0;
    while ((i<n)) {
      if ((((i)%(2))===0)) {
        out.push(a[i]);
      }
      i = ((i)+(1));
    }
    return out;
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
  dapAn: { python: "def solve(n, a):\n    out = []\n    i = 0\n    while i < n:\n        if i % 2 == 0:\n            out.append(a[i])\n        i = i + 1\n    return out\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Lấy phần tử chỉ số chẵn khi đếm từ 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongcap",
  cat: "dayso",
  level: "tb",
  rank: 13,
  title: "CẶP LIỀN LỚN",
  tep: "TONGCAP",
  story: "Cô giáo kéo bảng ở nhà thiếu nhi quận và gọi Lan. câu lạc bộ tin học im lặng để nghe cách tìm tổng lớn nhất của hai số liền. Chỉ cộng hai số đứng cạnh nhau, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Tính tổng từng cặp liền giữ tổng lớn nhất, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 2 5 7 4 có các tổng 7 12 và 11. Đưa ra tổng lớn nhất của hai phần tử đứng liền.",
  yeuCau: "Tìm tổng lớn nhất của hai phần tử đứng cạnh nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n2 5 7 4\n", output: "12", explain: "Dữ liệu vào là 4 , 2 5 7 4. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
    { input: "5\n3 1 8 2 9\n", output: "11", explain: "Dữ liệu vào là 5 , 3 1 8 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 11. Kết quả cần in là 11." },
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
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = ((a[0])+(a[1]));
    i = 2;
    while ((i<n)) {
      t = ((a[((i)-(1))])+(a[i]));
      if ((t>m)) {
        m = t;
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
  dapAn: { python: "def solve(n, a):\n    m = a[0] + a[1]\n    i = 2\n    while i < n:\n        t = a[i - 1] + a[i]\n        if t > m:\n            m = t\n        i = i + 1\n    return m\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Giữ max của các tổng liền kề.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tienmin",
  cat: "dayso",
  level: "tb",
  rank: 14,
  title: "NHỎ NHẤT DỒN",
  tep: "TIENMIN",
  story: "Sau tiết chào cờ, lớp 3/1 kéo ra câu lạc bộ cờ vua. Hà cầm phấn, bắt đầu ghi số nhỏ nhất tính đến từng vị. Đi từ trái sang phải và nhớ số, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Với mỗi vị trí ghi số nhỏ nhất trong đoạn từ đầu dãy đến vị, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 1 4 2 cho các mức 3 1 1. Hãy tính dãy số nhỏ nhất dồn từ đầu đến từng vị trí.",
  yeuCau: "Với mỗi vị trí, in số nhỏ nhất trong đoạn từ phần tử đầu đến vị trí đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In n số trên một dòng: số nhỏ nhất kể từ đầu dãy đến từng vị trí.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n3 1 4 2\n", output: "3 1 1 1", explain: "Dữ liệu vào là 4 , 3 1 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3 1 1 1. Kết quả cần in là 3 1 1 1." },
    { input: "5\n5 4 6 2 8\n", output: "5 4 4 2 2", explain: "Dữ liệu vào là 5 , 5 4 6 2 8. Làm đúng quy tắc với dữ liệu đã cho thì được 5 4 4 2 2. Kết quả cần in là 5 4 4 2 2." },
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
  let out = 0;
  let m = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    out = [];
    m = a[0];
    i = 0;
    while ((i<n)) {
      if ((a[i]<m)) {
        m = a[i];
      }
      out.push(m);
      i = ((i)+(1));
    }
    return out;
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
  dapAn: { python: "def solve(n, a):\n    out = []\n    m = a[0]\n    i = 0\n    while i < n:\n        if a[i] < m:\n            m = a[i]\n        out.append(m)\n        i = i + 1\n    return out\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Đi một lượt và giữ min.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capkep",
  cat: "dayso",
  level: "tb",
  rank: 15,
  title: "HAI SỐ KỀ NHAU",
  tep: "CAPKEP",
  story: "Khoa đến phòng âm nhạc từ sớm, xếp sẵn đồ dùng. Khi lớp 3/4 vào đủ, cả nhóm xem có hai số giống nhau đứng liền. Chỉ cần một cặp đứng cạnh nhau, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Đi từ số thứ hai gặp số bằng đúng số ngay trước thì in YES, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 4 6 có hai số 4 đứng liền nên. Các bạn cần tìm YES nếu có hai phần tử liền bằng nhau, NO nếu không.",
  yeuCau: "Cho biết dãy có hai phần tử đứng cạnh nhau mà bằng nhau hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 4 4 6\n", output: "YES", explain: "Dữ liệu vào là 4 , 1 4 4 6. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "4\n1 3 5 8\n", output: "NO", explain: "Dữ liệu vào là 4 , 1 3 5 8. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
      if ((a[i]===a[((i)-(1))])) {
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
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    i = 1\n    while i < n:\n        if a[i] == a[i - 1]:\n            return True\n        i = i + 1\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Thấy hai số liền bằng nhau thì YES.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tangcon",
  cat: "dayso",
  level: "nc",
  rank: 9,
  title: "ĐOẠN TĂNG",
  tep: "TANGCON",
  story: "Trên bàn ở xưởng gấp giấy có một tờ giấy ghi quy tắc. My đọc to cho lớp 4/2 rồi cùng đếm đoạn con tăng nghiêm ngặt dài. Đoạn phải gồm các số liền nhau, nên cô yêu cầu mỗi bạn nói lại một ý chính bằng lời của chính mình. Với mỗi vị trí bắt đầu kéo sang phải chừng nào còn tăng mỗi đoạn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 4 3 có ba đoạn tăng là 1 2. Cô nhờ cả lớp xác định số đoạn con liên tiếp tăng nghiêm ngặt có ít nhất hai phần tử.",
  yeuCau: "Đếm số đoạn con liên tiếp, dài ít nhất hai phần tử, mà các số tăng nghiêm ngặt.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n1 2 4 3\n", output: "3", explain: "Dữ liệu vào là 4 , 1 2 4 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "5\n1 3 5 2 4\n", output: "4", explain: "Dữ liệu vào là 5 , 1 3 5 2 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
        if ((a[j]>a[((j)-(1))])) {
          d = ((d)+(1));
          j = ((j)+(1));
        } else {
          j = n;
        }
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[j] > a[j - 1]:\n                d = d + 1\n                j = j + 1\n            else:\n                j = n\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Từ mỗi vị trí kéo đoạn tăng rồi đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demmin",
  cat: "dayso",
  level: "nc",
  rank: 10,
  title: "SỐ NHỎ VÀ SỐ LẦN",
  tep: "DEMMIN",
  story: "Buổi sinh hoạt ở vườn cây của trường vừa kết thúc. lớp 4/5 ở lại, nhờ Tuấn tìm số nhỏ nhất và đếm số lần. Đi một lượt hôm nay của lớp, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Nhớ số nhỏ nhất gặp đúng số đó thì tăng số lần gặp số nhỏ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 1 4 1 5 có số nhỏ nhất là 1. In ra số nhỏ nhất và số lần xuất hiện của nó.",
  yeuCau: "Tìm số nhỏ nhất trong dãy và đếm số lần số đó xuất hiện.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: số nhỏ nhất rồi số lần nó xuất hiện.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n3 1 4 1 5\n", output: "1 2", explain: "Dữ liệu vào là 5 , 3 1 4 1 5. Làm đúng quy tắc với dữ liệu đã cho thì được 1 2. Kết quả cần in là 1 2." },
    { input: "5\n4 4 2 2 2\n", output: "2 3", explain: "Dữ liệu vào là 5 , 4 4 2 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2 3. Kết quả cần in là 2 3." },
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
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = a[0];
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]<m)) {
        m = a[i];
        d = 1;
      } else if ((a[i]===m)) {
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    return [m,d];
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
  dapAn: { python: "def solve(n, a):\n    m = a[0]\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] < m:\n            m = a[i]\n            d = 1\n        elif a[i] == m:\n            d = d + 1\n        i = i + 1\n    return (m, d)\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Một lượt lấy min và đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demxyz",
  cat: "xau",
  level: "de",
  rank: 13,
  title: "BA CHỮ CUỐI",
  tep: "DEMXYZ",
  story: "Gió nhẹ ngoài ao cá phía sau. An trải các mảnh giấy xuống đất và lớp 5/1 cùng đếm các chữ x y và z. Chỉ ba chữ x hôm nay của lớp, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đọc từng chữ gặp x hoặc y hoặc z thì đếm thêm một, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự, và không bỏ sót ý. Ví dụ xâu xyzab có ba chữ được tính. Giúp An tìm số lần xuất hiện của x, y hoặc z.",
  yeuCau: "Đếm tổng số chữ x, chữ y và chữ z trong xâu.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 1000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 60% số test còn lại ứng với độ dài xâu từ 2 đến 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20", limit: {"lmin": 2, "lmax": 20} },
    { percent: 60, note: "độ dài xâu từ 2 đến 1000", limit: {"lmin": 2, "lmax": 1000} }
  ],
  examples: [
    { input: "xyzab\n", output: "3", explain: "Dữ liệu vào là xyzab. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "xylo\n", output: "2", explain: "Dữ liệu vào là xylo. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<(s).length)) {
      c = s[i];
      if ((c==="x")) {
        d = ((d)+(1));
      }
      if ((c==="y")) {
        d = ((d)+(1));
      }
      if ((c==="z")) {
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
  dapAn: { python: "def solve(s):\n    d = 0\n    i = 0\n    while i < len(s):\n        c = s[i]\n        if c == 'x':\n            d = d + 1\n        if c == 'y':\n            d = d + 1\n        if c == 'z':\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Đếm chữ thuộc x, y, z.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "coam",
  cat: "xau",
  level: "de",
  rank: 14,
  title: "CÓ NGUYÊN ÂM",
  tep: "COAM",
  story: "Trong khu trại hè, tiếng cười còn vang. Chi vỗ tay ra hiệu, lớp 5/2 bắt đầu xem xâu có nguyên âm nào không. Nguyên âm ở đây là a hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đọc từng chữ gặp a hoặc e hoặc i hoặc o hoặc u thì in, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu cat có chữ a nên in YES. Cho biết YES nếu có ít nhất một nguyên âm, NO nếu không.",
  yeuCau: "Cho biết xâu có chứa ít nhất một chữ a, e, i, o hoặc u hay không.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 1000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "độ dài xâu từ 2 đến 1000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 60% số test còn lại ứng với độ dài xâu từ 2 đến 1000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20", limit: {"lmin": 2, "lmax": 20} },
    { percent: 60, note: "độ dài xâu từ 2 đến 1000", limit: {"lmin": 2, "lmax": 1000} }
  ],
  examples: [
    { input: "cat\n", output: "YES", explain: "Dữ liệu vào là cat. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "xyz\n", output: "NO", explain: "Dữ liệu vào là xyz. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<(s).length)) {
      c = s[i];
      if ((((c==="a")) || ((c==="e")) || ((c==="i")) || ((c==="o")) || ((c==="u")))) {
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
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    i = 0\n    while i < len(s):\n        c = s[i]\n        if c == 'a' or c == 'e' or c == 'i' or (c == 'o') or (c == 'u'):\n            return True\n        i = i + 1\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s):\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Gặp nguyên âm thì YES.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doicap",
  cat: "xau",
  level: "de",
  rank: 15,
  title: "ĐỔI CẶP CHỮ",
  tep: "DOIKY",
  story: "Thầy tổng phụ trách ghé xe buýt đưa đón đúng lúc lớp 5/3 đang rối. Thầy nhờ Đạt đổi chỗ hai chữ đứng cạnh nhau. Đi từng cặp từ trái sang phải, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Lấy từng cặp hai chữ viết chữ sau trước rồi đến chữ trước nếu còn, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu cat đổi cặp đầu thành act. Viết kết quả của xâu sau khi đổi từng cặp chữ.",
  yeuCau: "Đổi chỗ từng cặp ký tự đứng cạnh nhau, từ trái sang phải. Nếu còn một ký tự cuối thì giữ nguyên.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 1000).",
  outputSpec: "In xâu mới, không có dấu cách.",
  gioiHan: "độ dài xâu từ 2 đến 1000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 1000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 1000", limit: {"lmin": 2, "lmax": 1000} }
  ],
  examples: [
    { input: "cat\n", output: "act", explain: "Dữ liệu vào là cat. Làm đúng quy tắc với dữ liệu đã cho thì được act. Kết quả cần in là act." },
    { input: "book\n", output: "obko", explain: "Dữ liệu vào là book. Làm đúng quy tắc với dữ liệu đã cho thì được obko. Kết quả cần in là obko." },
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
      if ((((i)+(1))<(s).length)) {
        t = ((((t)+(s[((i)+(1))])))+(s[i]));
        i = ((i)+(2));
      } else {
        t = ((t)+(s[i]));
        i = ((i)+(1));
      }
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        if i + 1 < len(s):\n            t = t + s[i + 1] + s[i]\n            i = i + 2\n        else:\n            t = t + s[i]\n            i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Đổi chỗ từng cặp hai ký tự.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "motlan",
  cat: "xau",
  level: "tb",
  rank: 13,
  title: "CHỮ MỘT LẦN",
  tep: "MOTLAN",
  story: "Cuối buổi ở phòng tập nấu ăn, tổ trực nhật còn một việc chưa xong. Hương ngồi xuống và đếm chữ chỉ xuất hiện đúng một lần. Chữ lặp lại nhiều lần thì không, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Đếm số lần mỗi chữ rồi đếm có bao nhiêu chữ có số lần đúng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu banana chỉ có chữ b xuất hiện một lần. Tìm giúp tổ số chữ cái khác nhau xuất hiện đúng một lần.",
  yeuCau: "Đếm có bao nhiêu chữ cái khác nhau xuất hiện đúng một lần trong xâu.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20", limit: {"lmin": 2, "lmax": 20} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000", limit: {"lmin": 2, "lmax": 2000} }
  ],
  examples: [
    { input: "banana\n", output: "1", explain: "Dữ liệu vào là banana. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "school\n", output: "4", explain: "Dữ liệu vào là school. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let co = 0;
  let i = 0;
  let v = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    co = [];
    i = 0;
    while ((i<26)) {
      co.push(0);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<(s).length)) {
      v = (((s[i]).charCodeAt(0))-(("a").charCodeAt(0)));
      co[v] = ((co[v])+(1));
      i = ((i)+(1));
    }
    d = 0;
    i = 0;
    while ((i<26)) {
      if ((co[i]===1)) {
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
  dapAn: { python: "def solve(s):\n    co = []\n    i = 0\n    while i < 26:\n        co.append(0)\n        i = i + 1\n    i = 0\n    while i < len(s):\n        v = ord(s[i]) - ord('a')\n        co[v] = co[v] + 1\n        i = i + 1\n    d = 0\n    i = 0\n    while i < 26:\n        if co[i] == 1:\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Đếm tần suất rồi đếm chữ có tần suất 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bochu",
  cat: "xau",
  level: "tb",
  rank: 14,
  title: "BỎ MỘT CHỮ",
  tep: "BOCHU",
  story: "đội sao đỏ tổ chức trò chơi nhỏ tại hội chợ sách. Phần của Nam là bỏ hết một loại chữ khỏi xâu. k bằng 0 là chữ a hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đọc từng chữ chữ nào khác chữ được chỉ thì giữ lại theo đúng thứ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu banana bỏ chữ b còn anana. Báo lại cho cô xâu sau khi xóa mọi ký tự tương ứng với k.",
  yeuCau: "Xóa mọi ký tự có số thứ tự k, với 0 là a và 1 là b. Giữ nguyên thứ tự các chữ còn lại.",
  inputSpec: "Dòng 1 ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000). Dòng 2 ghi số nguyên k — số thứ tự của chữ cần bỏ, 0 là a (0 ≤ k ≤ 25).",
  outputSpec: "In xâu sau khi bỏ chữ. Nếu không còn chữ nào thì để dòng trống.",
  gioiHan: "độ dài xâu từ 2 đến 2000; 0 ≤ k ≤ 25.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 0 ≤ k ≤ 15; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000; 0 ≤ k ≤ 25.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20; 0 ≤ k ≤ 15", limit: {"lmin": 2, "lmax": 20, "kmin": 0, "kmax": 15} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000; 0 ≤ k ≤ 25", limit: {"lmin": 2, "lmax": 2000, "kmin": 0, "kmax": 25} }
  ],
  examples: [
    { input: "banana\n1\n", output: "anana", explain: "Dữ liệu vào là banana , 1. Làm đúng quy tắc với dữ liệu đã cho thì được anana. Kết quả cần in là anana." },
    { input: "banana\n13\n", output: "baaa", explain: "Dữ liệu vào là banana , 13. Làm đúng quy tắc với dữ liệu đã cho thì được baaa. Kết quả cần in là baaa." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s, k: rng.int(limit.kmin, limit.kmax) };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return { s: (lines[0] || "").trim(), k: parseInt(lines[1], 10) };
},
  solve: function(o) {
  const s = o.s;
  const k = o.k;
  let ch = 0;
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    ch = String.fromCharCode(((("a").charCodeAt(0))+(k)));
    t = "";
    i = 0;
    while ((i<(s).length)) {
      if ((s[i]!==ch)) {
        t = ((t)+(s[i]));
      }
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin), k: limit.kmin }, { s: "a".repeat(limit.lmax), k: limit.kmax }];
},
  dapAn: { python: "def solve(s, k):\n    ch = chr(ord('a') + k)\n    t = ''\n    i = 0\n    while i < len(s):\n        if s[i] != ch:\n            t = t + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))" },
  starter: "def solve(s, k):\n    return \"\"\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))",
  idea: "Nối những chữ khác chr(a+k).",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vitriz",
  cat: "xau",
  level: "tb",
  rank: 15,
  title: "VỊ TRÍ MỘT CHỮ",
  tep: "VITRIZ",
  story: "Một hộp đồ được chuyển tới sân hội khỏe. Vy mở nắp, mời câu lạc bộ tin học cùng liệt kê vị trí của một chữ. Vị trí chữ bên trái nhất là 1, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đọc từ trái sang phải gặp đúng chữ cần tìm thì ghi vị trí, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu banana có chữ b ở vị trí 1. Lập kết quả cho các vị trí của chữ tương ứng với k.",
  yeuCau: "Liệt kê vị trí của chữ có số thứ tự k, với 0 là a. Vị trí bắt đầu từ 1.",
  inputSpec: "Dòng 1 ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000). Dòng 2 ghi số nguyên k — số thứ tự của chữ cần tìm, 0 là a (0 ≤ k ≤ 25).",
  outputSpec: "In các vị trí trên một dòng, tính từ 1. Nếu không có chữ đó thì để dòng trống.",
  gioiHan: "độ dài xâu từ 2 đến 2000; 0 ≤ k ≤ 25.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 0 ≤ k ≤ 15; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000; 0 ≤ k ≤ 25.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20; 0 ≤ k ≤ 15", limit: {"lmin": 2, "lmax": 20, "kmin": 0, "kmax": 15} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000; 0 ≤ k ≤ 25", limit: {"lmin": 2, "lmax": 2000, "kmin": 0, "kmax": 25} }
  ],
  examples: [
    { input: "banana\n1\n", output: "1", explain: "Dữ liệu vào là banana , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "banana\n13\n", output: "3 5", explain: "Dữ liệu vào là banana , 13. Làm đúng quy tắc với dữ liệu đã cho thì được 3 5. Kết quả cần in là 3 5." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s, k: rng.int(limit.kmin, limit.kmax) };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  if (typeof obj.s !== "string") return false;
  if (obj.s.length < limit.lmin || obj.s.length > limit.lmax) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  for (var i = 0; i < obj.s.length; i++) if (chars.indexOf(obj.s.charAt(i)) < 0) return false;
  return true;
},
  format: function (obj) {
  return obj.s + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return { s: (lines[0] || "").trim(), k: parseInt(lines[1], 10) };
},
  solve: function(o) {
  const s = o.s;
  const k = o.k;
  let ch = 0;
  let out = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    ch = String.fromCharCode(((("a").charCodeAt(0))+(k)));
    out = [];
    i = 0;
    while ((i<(s).length)) {
      if ((s[i]===ch)) {
        out.push(((i)+(1)));
      }
      i = ((i)+(1));
    }
    return out;
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin), k: limit.kmin }, { s: "a".repeat(limit.lmax), k: limit.kmax }];
},
  dapAn: { python: "def solve(s, k):\n    ch = chr(ord('a') + k)\n    out = []\n    i = 0\n    while i < len(s):\n        if s[i] == ch:\n            out.append(i + 1)\n        i = i + 1\n    return out\n\ns = input().strip()\nk = int(input())\nket = solve(s, k)\nprint(*ket)" },
  starter: "def solve(s, k):\n    return [0]\n\ns = input().strip()\nk = int(input())\nket = solve(s, k)\nprint(*ket)",
  idea: "Ghi vị trí 1-based của chữ cần tìm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xeptu",
  cat: "xau",
  level: "nc",
  rank: 9,
  title: "XẾP CHỮ",
  tep: "XEPTU",
  story: "Trên sân khấu lễ khai giảng, lớp 3/1 đang tập một tiết mục. Phong phụ trách xếp các chữ theo thứ tự bảng chữ. Chữ a đứng trước chữ b hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Lần lượt chọn chữ nhỏ nhất còn lại và viết sang xâu mới, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự, và không bỏ sót ý. Ví dụ xâu dcab xếp thành abcd. Xác định giúp các bạn xâu các chữ được xếp tăng dần.",
  yeuCau: "Sắp các ký tự của xâu theo thứ tự từ a đến z. Chữ giống nhau giữ đủ số lần.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 400).",
  outputSpec: "In xâu sau khi xếp, không có dấu cách.",
  gioiHan: "độ dài xâu từ 2 đến 400.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 10; 60% số test còn lại ứng với độ dài xâu từ 2 đến 400.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 10", limit: {"lmin": 2, "lmax": 10} },
    { percent: 60, note: "độ dài xâu từ 2 đến 400", limit: {"lmin": 2, "lmax": 400} }
  ],
  examples: [
    { input: "dcab\n", output: "abcd", explain: "Dữ liệu vào là dcab. Làm đúng quy tắc với dữ liệu đã cho thì được abcd. Kết quả cần in là abcd." },
    { input: "zoo\n", output: "ooz", explain: "Dữ liệu vào là zoo. Làm đúng quy tắc với dữ liệu đã cho thì được ooz. Kết quả cần in là ooz." },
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
  let b = 0;
  let i = 0;
  let m = 0;
  let j = 0;
  let tmp = 0;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 0;
    while ((i<(s).length)) {
      b.push(s[i]);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<(b).length)) {
      m = i;
      j = ((i)+(1));
      while ((j<(b).length)) {
        if (((b[j]).charCodeAt(0)<(b[m]).charCodeAt(0))) {
          m = j;
        }
        j = ((j)+(1));
      }
      tmp = b[i];
      b[i] = b[m];
      b[m] = tmp;
      i = ((i)+(1));
    }
    t = "";
    i = 0;
    while ((i<(b).length)) {
      t = ((t)+(b[i]));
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
  dapAn: { python: "def solve(s):\n    b = []\n    i = 0\n    while i < len(s):\n        b.append(s[i])\n        i = i + 1\n    i = 0\n    while i < len(b):\n        m = i\n        j = i + 1\n        while j < len(b):\n            if ord(b[j]) < ord(b[m]):\n                m = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[m]\n        b[m] = tmp\n        i = i + 1\n    t = ''\n    i = 0\n    while i < len(b):\n        t = t + b[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Chọn dần chữ có mã nhỏ nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "conxau",
  cat: "xau",
  level: "nc",
  rank: 10,
  title: "XÂU CON THƯA",
  tep: "CONXAU",
  story: "Mưa lất phất ngoài cửa, lớp 3/4 ở lại đêm Trung thu xóm. Quỳnh đề nghị cả lớp xem xâu thứ nhất có rút ra. Các chữ không cần đứng liền nhưng phải, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Dò xâu gốc từ trái sang phải mỗi lần gặp đúng chữ đang cần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ace lấy được từ abcde còn aec thì chữ e đứng trước. Đưa ra YES nếu s là một dãy con không cần liền của t, NO nếu không.",
  yeuCau: "Cho biết có thể xóa bớt một số chữ của t, không đổi thứ tự các chữ còn lại, để được đúng s hay không.",
  inputSpec: "Dòng 1 ghi xâu thứ nhất — xâu cần tìm (độ dài từ 2 đến 200). Dòng 2 ghi xâu thứ hai — xâu gốc (độ dài từ 2 đến 100000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "xâu thứ nhất dài 2 đến 200; xâu thứ hai dài 2 đến 100000.",
  rangBuoc: "Có 40% số test ứng với xâu thứ nhất dài 2 đến 8; xâu thứ hai dài 2 đến 12; 60% số test còn lại ứng với xâu thứ nhất dài 2 đến 200; xâu thứ hai dài 2 đến 100000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "xâu thứ nhất dài 2 đến 8; xâu thứ hai dài 2 đến 12", limit: {"lmin": 2, "lmax": 8, "l2min": 2, "l2max": 12} },
    { percent: 60, note: "xâu thứ nhất dài 2 đến 200; xâu thứ hai dài 2 đến 100000", limit: {"lmin": 2, "lmax": 200, "l2min": 2, "l2max": 100000} }
  ],
  examples: [
    { input: "ace\nabcde\n", output: "YES", explain: "Dữ liệu vào là ace , abcde. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "aec\nabcde\n", output: "NO", explain: "Dữ liệu vào là aec , abcde. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  function mot(lo, hi) {
    var n = rng.int(lo, hi);
    var s = "";
    for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
    return s;
  }
  return { s: mot(limit.lmin, limit.lmax), t: mot(limit.l2min, limit.l2max) };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  function ok(s, lo, hi) {
    if (typeof s !== "string" || s.length < lo || s.length > hi) return false;
    for (var i = 0; i < s.length; i++) if (chars.indexOf(s.charAt(i)) < 0) return false;
    return true;
  }
  return ok(obj.s, limit.lmin, limit.lmax) && ok(obj.t, limit.l2min, limit.l2max);
},
  format: function (obj) {
  return obj.s + "\n" + obj.t;
},
  parse: function (text) {
  var lines = String(text).replace(/\n$/, "").split(/\n/);
  return { s: (lines[0] || "").trim(), t: (lines[1] || "").trim() };
},
  solve: function(o) {
  const s = o.s;
  const t = o.t;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    j = 0;
    while ((i<(s).length)) {
      if ((j>=(t).length)) {
        return false;
      }
      if ((s[i]===t[j])) {
        i = ((i)+(1));
      }
      j = ((j)+(1));
    }
    return true;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin), t: "a".repeat(limit.l2min) }, { s: "a".repeat(limit.lmax), t: "a".repeat(limit.l2max) }];
},
  dapAn: { python: "def solve(s, t):\n    i = 0\n    j = 0\n    while i < len(s):\n        if j >= len(t):\n            return False\n        if s[i] == t[j]:\n            i = i + 1\n        j = j + 1\n    return True\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s, t):\n    return False\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Khớp dần từng chữ của s trong t.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongdu1",
  cat: "dem",
  level: "de",
  rank: 13,
  title: "TỔNG ĐUÔI MỘT",
  tep: "TONGDU1",
  story: "Chiều thứ sáu, nhà văn hóa phường đông hơn thường lệ. Bảo cùng lớp 4/2 đang cộng các số có chữ số cuối. Chỉ những số tận cùng bằng 1 mới, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Đi từ 1 đến n số nào có chữ số hàng đơn vị bằng 1, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 15 có 1 và 11 tổng là 12. Hãy tính tổng các số từ 1 đến n tận cùng bằng 1.",
  yeuCau: "Tính tổng các số từ 1 đến n có chữ số hàng đơn vị bằng 1.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (5 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "5 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 5 ≤ n ≤ 80; 60% số test còn lại ứng với 5 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "5 ≤ n ≤ 80", limit: {"nmin": 5, "nmax": 80} },
    { percent: 60, note: "5 ≤ n ≤ 1000000", limit: {"nmin": 5, "nmax": 1000000} }
  ],
  examples: [
    { input: "15\n", output: "12", explain: "Dữ liệu vào là 15. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
    { input: "25\n", output: "33", explain: "Dữ liệu vào là 25. Làm đúng quy tắc với dữ liệu đã cho thì được 33. Kết quả cần in là 33." },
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
  let moc = 0;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    moc = 1;
    s = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(10))===moc)) {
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
  dapAn: { python: "def solve(n):\n    moc = 1\n    s = 0\n    i = 1\n    while i <= n:\n        if i % 10 == moc:\n            s = s + i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng i nếu i chia 10 dư 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demmu2",
  cat: "dem",
  level: "de",
  rank: 14,
  title: "ĐẾM LŨY THỪA",
  tep: "DEMMU2",
  story: "Nhân dịp Tết Trung thu, lớp 4/5 nhận một việc ở hiệu sách trên đường Hà Huy Tập. Bạn Trang xung phong đếm các lũy thừa của 2 không vượt. Bắt đầu từ 1 hôm nay của lớp, và các bạn chép quy tắc vào mép vở trước khi cầm bút tính thử một phép nhỏ. Lấy 1 rồi gấp đôi liên tiếp đếm chừng nào số đó còn không lớn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ với n bằng 10 thì đếm được 1 2 4 và 8. Các bạn cần tìm số lũy thừa của 2 từ 1 đến n.",
  yeuCau: "Đếm có bao nhiêu số trong dãy 1, 2, 4, 8, ... mà không lớn hơn n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (4 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 80; 60% số test còn lại ứng với 4 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 80", limit: {"nmin": 4, "nmax": 80} },
    { percent: 60, note: "4 ≤ n ≤ 1000000", limit: {"nmin": 4, "nmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "4", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "20\n", output: "5", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    x = 1;
    while ((x<=n)) {
      d = ((d)+(1));
      x = ((x)+(x));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    x = 1\n    while x <= n:\n        d = d + 1\n        x = x + x\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Gấp đôi cho đến khi vượt n và đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dem23",
  cat: "dem",
  level: "de",
  rank: 15,
  title: "KHÔNG CHIA HAI HAY BA",
  tep: "DEM23",
  story: "Sáng nay tiệm bánh gần trường thoang thoảng mùi giấy mới. Huy mở vở, cùng lớp 5/1 đếm số không chia hết cho 2. Số chia hết cho 2 hoặc cho 3, và cô đi một vòng xem bạn nào còn thắc mắc ở chỗ nào trong bài. Đi từ 1 đến n số nào không chia hết cho 2 và cũng không, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 10 còn 1 5 và 7 nên đếm. Cô nhờ cả lớp xác định số lượng số từ 1 đến n không chia hết cho 2 và không chia hết cho 3.",
  yeuCau: "Đếm các số từ 1 đến n không chia hết cho 2 và cũng không chia hết cho 3.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (4 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 80; 60% số test còn lại ứng với 4 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 80", limit: {"nmin": 4, "nmax": 80} },
    { percent: 60, note: "4 ≤ n ≤ 1000000", limit: {"nmin": 4, "nmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "3", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "15\n", output: "5", explain: "Dữ liệu vào là 15. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
      if ((((i)%(2))!==0)) {
        if ((((i)%(3))!==0)) {
          d = ((d)+(1));
        }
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i <= n:\n        if i % 2 != 0:\n            if i % 3 != 0:\n                d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm số lẻ không chia hết cho 3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demntmang",
  cat: "dem",
  level: "tb",
  rank: 13,
  title: "SỐ NGUYÊN TỐ TRONG DÃY",
  tep: "DEMNTDAY",
  story: "Cô giáo kéo bảng ở bưu điện nhỏ và gọi Ngọc. lớp 5/2 im lặng để nghe cách đếm số nguyên tố trong dãy. Số 1 không phải số nguyên tố, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Với từng số thử chia cho các số từ 2 đến hết căn không chia, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 4 5 9 7 có ba số nguyên tố. In ra số lượng số nguyên tố trong dãy.",
  yeuCau: "Đếm có bao nhiêu số nguyên tố trong dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 50} },
    { percent: 60, note: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "5\n2 4 5 9 7\n", output: "3", explain: "Dữ liệu vào là 5 , 2 4 5 9 7. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n8 9 10 11\n", output: "1", explain: "Dữ liệu vào là 4 , 8 9 10 11. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let x = 0;
  let nt = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      x = a[i];
      nt = 1;
      if ((x<2)) {
        nt = 0;
      }
      j = 2;
      while ((((j)*(j))<=x)) {
        if ((((x)%(j))===0)) {
          nt = 0;
        }
        j = ((j)+(1));
      }
      d = ((d)+(nt));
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        x = a[i]\n        nt = 1\n        if x < 2:\n            nt = 0\n        j = 2\n        while j * j <= x:\n            if x % j == 0:\n                nt = 0\n            j = j + 1\n        d = d + nt\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Thử chia từng phần tử.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "khacnhau",
  cat: "dem",
  level: "tb",
  rank: 14,
  title: "KHÔNG TRÙNG",
  tep: "KHACNHAU",
  story: "Sau tiết chào cờ, lớp 5/3 kéo ra phòng y tế học đường. Long cầm phấn, bắt đầu xem các số trong dãy có khác nhau. Chỉ cần hai vị trí cùng một số, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. So mọi cặp hai vị trí khác nhau gặp hai số bằng nhau thì in, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 2 5 không có số nào lặp nên in. Giúp Long tìm YES nếu mọi phần tử khác nhau, NO nếu có số lặp.",
  yeuCau: "Cho biết mọi phần tử trong dãy có đôi một khác nhau hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n1 4 2 5\n", output: "YES", explain: "Dữ liệu vào là 4 , 1 4 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "4\n1 4 2 4\n", output: "NO", explain: "Dữ liệu vào là 4 , 1 4 2 4. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[i] == a[j]:\n                return False\n            j = j + 1\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So mọi cặp vị trí.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capbang",
  cat: "dem",
  level: "tb",
  rank: 15,
  title: "CẶP CỘNG ĐÚNG",
  tep: "CAPBANG",
  story: "Mai đến vườn rau của lớp từ sớm, xếp sẵn đồ dùng. Khi tổ trực nhật vào đủ, cả nhóm đếm cặp có tổng đúng bằng k. Hai số trong cặp không cần đứng liền, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Xét mọi cặp hai vị trí i nhỏ hơn j nếu tổng hai số bằng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 5 2 4 với k bằng 6 có hai cặp. Cho biết số cặp vị trí i nhỏ hơn j có tổng hai phần tử bằng k.",
  yeuCau: "Đếm số cặp vị trí i < j sao cho tổng hai phần tử bằng k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi số nguyên k — tổng cần đạt (3 ≤ k ≤ 2000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 400; 3 ≤ k ≤ 2000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 3 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 3 ≤ k ≤ 2000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 3 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 15, "kmin": 3, "kmax": 40, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 400; 3 ≤ k ≤ 2000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 400, "kmin": 3, "kmax": 2000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n6\n1 5 2 4\n", output: "2", explain: "Dữ liệu vào là 4 , 6 , 1 5 2 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "6\n7\n1 6 2 5 3 4\n", output: "3", explain: "Dữ liệu vào là 6 , 7 , 1 6 2 5 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      while ((j<n)) {
        if ((((a[i])+(a[j]))===k)) {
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
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[i] + a[j] == k:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đếm cặp có tổng bằng k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doankhac",
  cat: "dem",
  level: "nc",
  rank: 9,
  title: "ĐOẠN KHÁC NHAU",
  tep: "DOANKHAC",
  story: "Trên bàn ở bãi biển Xuân Thiều có một tờ giấy ghi quy tắc. Khôi đọc to cho đội sao đỏ rồi cùng đếm đoạn con có các số đôi. Đoạn gồm các phần tử đứng liền, nên thầy cho thêm một phút yên lặng để mỗi bạn tự nhẩm lại quy tắc vừa được nghe. Với mỗi đoạn kiểm tra không có số nào lặp đoạn nào đạt thì đếm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 1 có năm đoạn khác nhau hết là ba. Viết kết quả của số đoạn con liên tiếp không có phần tử lặp.",
  yeuCau: "Đếm số đoạn con liên tiếp mà các phần tử trong đoạn đôi một khác nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 80). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 80; 1 ≤ mỗi số ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 8; 60% số test còn lại ứng với 2 ≤ n ≤ 80; 1 ≤ mỗi số ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 8", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 8} },
    { percent: 60, note: "2 ≤ n ≤ 80; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 80, "amin": 1, "amax": 20} }
  ],
  examples: [
    { input: "3\n1 2 1\n", output: "5", explain: "Dữ liệu vào là 3 , 1 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "3\n2 2 3\n", output: "4", explain: "Dữ liệu vào là 3 , 2 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let ok = 0;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      j = i;
      ok = 1;
      while ((j<n)) {
        t = i;
        while ((t<j)) {
          if ((a[t]===a[j])) {
            ok = 0;
          }
          t = ((t)+(1));
        }
        if ((ok===0)) {
          j = n;
        } else {
          d = ((d)+(1));
          j = ((j)+(1));
        }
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = i\n        ok = 1\n        while j < n:\n            t = i\n            while t < j:\n                if a[t] == a[j]:\n                    ok = 0\n                t = t + 1\n            if ok == 0:\n                j = n\n            else:\n                d = d + 1\n                j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Mọi đoạn, dừng khi gặp số đã có.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demmuc",
  cat: "dem",
  level: "nc",
  rank: 10,
  title: "ĐẾM TỪNG MỨC",
  tep: "DEMMUC",
  story: "Buổi sinh hoạt ở đồi thông Hòa Bắc vừa kết thúc. câu lạc bộ tin học ở lại, nhờ Na đếm số lần gặp từng mức từ 1. Số lớn hơn k không được tính vào, nên cô kể chậm lại từ đầu để những bạn vừa chạy vào lớp vẫn nắm được việc. Với từng mức từ 1 đến k đếm số phần tử bằng đúng mức đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 1 2 1 với k bằng 3 thì số. Tìm giúp tổ số lần xuất hiện của từng giá trị từ 1 đến k.",
  yeuCau: "Với mỗi giá trị từ 1 đến k, đếm số lần giá trị đó xuất hiện trong dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi số nguyên k — mức lớn nhất cần đếm (2 ≤ k ≤ 50). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 50).",
  outputSpec: "In k số trên một dòng: số lần gặp 1, số lần gặp 2, rồi tiếp đến k.",
  gioiHan: "2 ≤ n ≤ 400; 2 ≤ k ≤ 50; 1 ≤ mỗi số ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 2 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 8; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 2 ≤ k ≤ 50; 1 ≤ mỗi số ≤ 50.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 2 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 8", limit: {"nmin": 2, "nmax": 15, "kmin": 2, "kmax": 8, "amin": 1, "amax": 8} },
    { percent: 60, note: "2 ≤ n ≤ 400; 2 ≤ k ≤ 50; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 2, "nmax": 400, "kmin": 2, "kmax": 50, "amin": 1, "amax": 50} }
  ],
  examples: [
    { input: "5\n3\n1 3 1 2 1\n", output: "3 1 1", explain: "Dữ liệu vào là 5 , 3 , 1 3 1 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3 1 1. Kết quả cần in là 3 1 1." },
    { input: "5\n3\n2 1 2 3 1\n", output: "2 2 1", explain: "Dữ liệu vào là 5 , 3 , 2 1 2 3 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2 2 1. Kết quả cần in là 2 2 1." },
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
  let out = 0;
  let v = 0;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    out = [];
    v = 1;
    while ((v<=k)) {
      d = 0;
      i = 0;
      while ((i<n)) {
        if ((a[i]===v)) {
          d = ((d)+(1));
        }
        i = ((i)+(1));
      }
      out.push(d);
      v = ((v)+(1));
    }
    return out;
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    out = []\n    v = 1\n    while v <= k:\n        d = 0\n        i = 0\n        while i < n:\n            if a[i] == v:\n                d = d + 1\n            i = i + 1\n        out.append(d)\n        v = v + 1\n    return out\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)" },
  starter: "def solve(n, k, a):\n    return [0]\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)",
  idea: "Đếm tần suất của 1..k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dongho2",
  cat: "mophong",
  level: "de",
  rank: 13,
  title: "ĐẾM THEO VÒNG",
  tep: "VONGDEM",
  story: "Gió nhẹ ngoài làng gốm Non Nước. Dũng trải các mảnh giấy xuống đất và lớp 3/1 cùng bấm một bộ đếm có mốc quay vòng. Bộ đếm bắt đầu từ 0 hôm nay, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Bấm đủ n lần mỗi lần tăng một khi giá trị chạm k thì đặt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bấm 10 lần với mốc 4 thì đang chỉ 2 và đã. Báo lại cho cô giá trị sau n lần bấm và số lần bộ đếm quay về 0.",
  yeuCau: "Bộ đếm bắt đầu từ 0. Mỗi lần bấm tăng 1. Khi giá trị bằng k thì đặt về 0. Sau n lần bấm, in giá trị đang chỉ và số lần đã về 0.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lần bấm (2 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — mốc quay về 0 (2 ≤ k ≤ 100).",
  outputSpec: "In ra hai số trên một dòng: số đang chỉ rồi số lần đã quay về 0.",
  gioiHan: "2 ≤ n ≤ 1000000; 2 ≤ k ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 2 ≤ k ≤ 12; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000; 2 ≤ k ≤ 100.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40; 2 ≤ k ≤ 12", limit: {"nmin": 2, "nmax": 40, "kmin": 2, "kmax": 12} },
    { percent: 60, note: "2 ≤ n ≤ 1000000; 2 ≤ k ≤ 100", limit: {"nmin": 2, "nmax": 1000000, "kmin": 2, "kmax": 100} }
  ],
  examples: [
    { input: "10\n4\n", output: "2 2", explain: "Dữ liệu vào là 10 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2 2. Kết quả cần in là 2 2." },
    { input: "7\n3\n", output: "1 2", explain: "Dữ liệu vào là 7 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 1 2. Kết quả cần in là 1 2." },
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
  let v = 0;
  let w = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    v = 0;
    w = 0;
    i = 0;
    while ((i<n)) {
      v = ((v)+(1));
      if ((v===k)) {
        v = 0;
        w = ((w)+(1));
      }
      i = ((i)+(1));
    }
    return [v,w];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    v = 0\n    w = 0\n    i = 0\n    while i < n:\n        v = v + 1\n        if v == k:\n            v = 0\n            w = w + 1\n        i = i + 1\n    return (v, w)\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)" },
  starter: "def solve(n, k):\n    return [0]\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)",
  idea: "Tăng đến k thì về 0 và đếm vòng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "toin47",
  cat: "mophong",
  level: "de",
  rank: 14,
  title: "GHÉP BỐN VÀ BẢY",
  tep: "TOIN47",
  story: "Trong xưởng đèn lồng, tiếng cười còn vang. Thảo vỗ tay ra hiệu, lớp 3/4 bắt đầu xem có ghép được n từ các số. Mỗi số 4 hoặc 7 được dùng bao, và không khí trở nên chăm chú hẳn khi quy tắc vừa được nói xong. Thử số lần dùng 4 phần còn lại chia hết cho 7 thì in YES, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 11 bằng 4 cộng 7 nên in YES 5 thì không ghép. Lập kết quả cho YES nếu n là tổng của một số số 4 và một số số 7, NO nếu không.",
  yeuCau: "Cho biết n có viết được thành tổng của một số hạng bằng 4 và một số hạng bằng 7 hay không. Số hạng có thể bằng 0.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số cần ghép (3 ≤ n ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "3 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 80; 60% số test còn lại ứng với 3 ≤ n ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 80", limit: {"nmin": 3, "nmax": 80} },
    { percent: 60, note: "3 ≤ n ≤ 1000000", limit: {"nmin": 3, "nmax": 1000000} }
  ],
  examples: [
    { input: "11\n", output: "YES", explain: "Dữ liệu vào là 11. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "5\n", output: "NO", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let du = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((((4)*(i))<=n)) {
      du = ((n)-(((4)*(i))));
      if ((((du)%(7))===0)) {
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
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    i = 0\n    while 4 * i <= n:\n        du = n - 4 * i\n        if du % 7 == 0:\n            return True\n        i = i + 1\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Thử số lần cộng 4, phần còn chia hết cho 7.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cualat",
  cat: "mophong",
  level: "de",
  rank: 15,
  title: "CỬA LẬT",
  tep: "CUALAT",
  story: "Thầy tổng phụ trách ghé sân cầu lông đúng lúc lớp 4/2 đang rối. Thầy nhờ Phúc đếm cửa đang mở sau đủ các lượt. Lúc đầu mọi cửa đều đóng hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Lượt thứ i lật mọi cửa có số chia hết cho i làm từ lượt, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ với 5 cửa sau đủ lượt còn 2 cửa mở. Xác định giúp các bạn số cửa đang mở.",
  yeuCau: "Có n cửa ban đầu đóng, đánh số từ 1 đến n. Ở lượt i, lật mọi cửa chia hết cho i. Sau n lượt, đếm số cửa đang mở.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số cửa (3 ≤ n ≤ 20000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 40; 60% số test còn lại ứng với 3 ≤ n ≤ 20000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 40", limit: {"nmin": 3, "nmax": 40} },
    { percent: 60, note: "3 ≤ n ≤ 20000", limit: {"nmin": 3, "nmax": 20000} }
  ],
  examples: [
    { input: "5\n", output: "2", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "10\n", output: "3", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let a = 0;
  let i = 0;
  let j = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = [];
    i = 0;
    while ((i<n)) {
      a.push(0);
      i = ((i)+(1));
    }
    i = 1;
    while ((i<=n)) {
      j = i;
      while ((j<=n)) {
        if ((a[((j)-(1))]===0)) {
          a[((j)-(1))] = 1;
        } else {
          a[((j)-(1))] = 0;
        }
        j = ((j)+(i));
      }
      i = ((i)+(1));
    }
    d = 0;
    i = 0;
    while ((i<n)) {
      d = ((d)+(a[i]));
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
  dapAn: { python: "def solve(n):\n    a = []\n    i = 0\n    while i < n:\n        a.append(0)\n        i = i + 1\n    i = 1\n    while i <= n:\n        j = i\n        while j <= n:\n            if a[j - 1] == 0:\n                a[j - 1] = 1\n            else:\n                a[j - 1] = 0\n            j = j + i\n        i = i + 1\n    d = 0\n    i = 0\n    while i < n:\n        d = d + a[i]\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Lật bội của từng lượt rồi đếm cửa mở.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "huongdi",
  cat: "mophong",
  level: "tb",
  rank: 13,
  title: "HƯỚNG QUAY",
  tep: "HUONGDI",
  story: "Cuối buổi ở bể bơi thiếu nhi, lớp 4/5 còn một việc chưa xong. Giang ngồi xuống và tìm hướng sau một chuỗi lệnh quay. Bắt đầu nhìn hướng 0 hôm nay, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Lệnh 1 thì tăng hướng lệnh khác thì giảm hướng hướng 4 quay về 0, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ ba lệnh quay phải đưa hướng từ 0 đến 3. Đưa ra hướng cuối, một số từ 0 đến 3.",
  yeuCau: "Bắt đầu ở hướng 0. Lệnh 1 quay phải, lệnh 2 quay trái. Hướng tăng hoặc giảm 1. Qua 3 theo chiều phải thì về 0, qua 0 theo chiều trái thì về 3. In hướng cuối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lệnh (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — lệnh, 1 là quay phải và 2 là quay trái (1 ≤ mỗi số ≤ 2).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 2; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 2} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 2} }
  ],
  examples: [
    { input: "3\n1 1 1\n", output: "3", explain: "Dữ liệu vào là 3 , 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n1 1 2 1\n", output: "2", explain: "Dữ liệu vào là 4 , 1 1 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
    i = 0;
    while ((i<n)) {
      if ((a[i]===1)) {
        d = ((d)+(1));
      } else {
        d = ((d)-(1));
      }
      if ((d===4)) {
        d = 0;
      }
      if ((d<0)) {
        d = 3;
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] == 1:\n            d = d + 1\n        else:\n            d = d - 1\n        if d == 4:\n            d = 0\n        if d < 0:\n            d = 3\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng 1 hoặc trừ 1 rồi kéo về 0..3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bongnay",
  cat: "mophong",
  level: "tb",
  rank: 14,
  title: "BÓNG NẢY",
  tep: "BONGNAY",
  story: "lớp 5/1 tổ chức trò chơi nhỏ tại nhà thi đấu quận. Phần của Hiếu là đếm lần nảy cho đến khi bóng nằm. Mỗi lần nảy hôm nay của lớp, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Còn độ cao lớn hơn 0 thì nhớ độ cao đó rồi thay bằng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ cao 20 đi qua 10 5 2 1 rồi 0 hết 5. Hãy tính số lần lấy một nửa và độ cao dương cuối cùng.",
  yeuCau: "Độ cao mới bằng phần nguyên của một nửa độ cao cũ. Đếm số lần cho đến khi độ cao về 0 và in độ cao dương cuối cùng.",
  inputSpec: "Dòng duy nhất ghi số nguyên h — độ cao ban đầu (4 ≤ h ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: số lần nảy rồi độ cao dương cuối cùng.",
  gioiHan: "4 ≤ h ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ h ≤ 80; 60% số test còn lại ứng với 4 ≤ h ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "4 ≤ h ≤ 80", limit: {"hmin": 4, "hmax": 80} },
    { percent: 60, note: "4 ≤ h ≤ 1000000", limit: {"hmin": 4, "hmax": 1000000} }
  ],
  examples: [
    { input: "20\n", output: "5 1", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 5 1. Kết quả cần in là 5 1." },
    { input: "13\n", output: "4 1", explain: "Dữ liệu vào là 13. Làm đúng quy tắc với dữ liệu đã cho thì được 4 1. Kết quả cần in là 4 1." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax);
},
  format: function (obj) {
  return String(obj.h);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  let h = o.h;
  let c = 0;
  let truoc = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    c = 0;
    truoc = h;
    while ((h>0)) {
      truoc = h;
      h = Math.floor((h)/(2));
      c = ((c)+(1));
    }
    return [c,truoc];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ h: limit.hmin }, { h: limit.hmax }];
},
  dapAn: { python: "def solve(h):\n    c = 0\n    truoc = h\n    while h > 0:\n        truoc = h\n        h = h // 2\n        c = c + 1\n    return (c, truoc)\n\nh = int(input())\nket = solve(h)\nprint(*ket)" },
  starter: "def solve(h):\n    return [0]\n\nh = int(input())\nket = solve(h)\nprint(*ket)",
  idea: "Chia đôi cho đến 0, nhớ mức dương cuối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vedich",
  cat: "mophong",
  level: "tb",
  rank: 15,
  title: "TỚI Ô CUỐI",
  tep: "VEDICH",
  story: "Một hộp đồ được chuyển tới thư viện lưu động. Ly mở nắp, mời lớp 5/2 cùng xem có nhảy tới được ô cuối không. Từ ô i được nhảy sang một ô, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đi từ trái sang phải nhớ ô xa nhất đã với tới nếu gặp ô, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 0 1 với tới hết các ô nên in YES. Các bạn cần tìm YES nếu tới được ô cuối, NO nếu không.",
  yeuCau: "Ô đánh số từ 0. Đứng ở ô i thì được nhảy tối đa a[i] ô về phía sau. Cho biết có thể tới ô cuối cùng hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ô (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số ô được nhảy từ ô đó (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 0 ≤ mỗi số ≤ 8; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 0 ≤ mỗi số ≤ 8", limit: {"nmin": 2, "nmax": 15, "amin": 0, "amax": 8} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n2 0 1\n", output: "YES", explain: "Dữ liệu vào là 3 , 2 0 1. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n1 0 2\n", output: "NO", explain: "Dữ liệu vào là 3 , 1 0 2. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let far = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    far = 0;
    i = 0;
    while ((i<n)) {
      if ((i>far)) {
        return false;
      }
      if ((((i)+(a[i]))>far)) {
        far = ((i)+(a[i]));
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
  dapAn: { python: "def solve(n, a):\n    far = 0\n    i = 0\n    while i < n:\n        if i > far:\n            return False\n        if i + a[i] > far:\n            far = i + a[i]\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Nhớ vị trí xa nhất với tới.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "octang",
  cat: "mophong",
  level: "nc",
  rank: 9,
  title: "ỐC LEO MẠNH DẦN",
  tep: "OCTANG",
  story: "Trên sân khấu sân đình làng, lớp 5/3 đang tập một tiết mục. Sơn phụ trách tính số ngày ốc leo tới miệng giếng. Mỗi ngày sau leo nhiều hơn ngày trước, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Ban ngày cộng số mét của ngày đó nếu đã tới miệng giếng thì dừng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ giếng cao 10 ngày đầu leo 3 và đêm trượt 2. Cô nhờ cả lớp xác định ngày ốc chạm độ cao h.",
  yeuCau: "Ngày đầu ốc leo u mét. Mỗi ngày sau leo nhiều hơn ngày trước 1 mét. Cuối ngày nếu chưa tới h thì trượt xuống d mét, nhưng không thấp hơn 0. Tìm ngày ốc chạm độ cao h.",
  inputSpec: "Dòng 1 ghi số nguyên h — độ cao cần tới (6 ≤ h ≤ 500). Dòng 2 ghi số nguyên u — số mét leo trong ngày đầu (2 ≤ u ≤ 30). Dòng 3 ghi số nguyên d — số mét trượt mỗi đêm (0 ≤ d ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ h ≤ 500; 2 ≤ u ≤ 30; 0 ≤ d ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ h ≤ 40; 2 ≤ u ≤ 10; 0 ≤ d ≤ 8; 60% số test còn lại ứng với 6 ≤ h ≤ 500; 2 ≤ u ≤ 30; 0 ≤ d ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ h ≤ 40; 2 ≤ u ≤ 10; 0 ≤ d ≤ 8", limit: {"hmin": 6, "hmax": 40, "umin": 2, "umax": 10, "dmin": 0, "dmax": 8} },
    { percent: 60, note: "6 ≤ h ≤ 500; 2 ≤ u ≤ 30; 0 ≤ d ≤ 20", limit: {"hmin": 6, "hmax": 500, "umin": 2, "umax": 30, "dmin": 0, "dmax": 20} }
  ],
  examples: [
    { input: "10\n3\n2\n", output: "4", explain: "Dữ liệu vào là 10 , 3 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "15\n4\n3\n", output: "5", explain: "Dữ liệu vào là 15 , 4 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    u: rng.int(limit.umin, limit.umax),
    d: rng.int(limit.dmin, limit.dmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.u, limit.umin, limit.umax) && SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.u) + "\n" + String(obj.d);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    u: parseInt(lines[1], 10),
    d: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const u = o.u;
  const d = o.d;
  let cao = 0;
  let ngay = 0;
  let buoc = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    cao = 0;
    ngay = 0;
    buoc = u;
    while ((cao<h)) {
      ngay = ((ngay)+(1));
      cao = ((cao)+(buoc));
      if ((cao>=h)) {
        return ngay;
      }
      cao = ((cao)-(d));
      if ((cao<0)) {
        cao = 0;
      }
      buoc = ((buoc)+(1));
    }
    return ngay;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin, u: limit.umin, d: limit.dmin }, { h: limit.hmax, u: limit.umax, d: limit.dmax }];
},
  dapAn: { python: "def solve(h, u, d):\n    cao = 0\n    ngay = 0\n    buoc = u\n    while cao < h:\n        ngay = ngay + 1\n        cao = cao + buoc\n        if cao >= h:\n            return ngay\n        cao = cao - d\n        if cao < 0:\n            cao = 0\n        buoc = buoc + 1\n    return ngay\n\nh = int(input())\nu = int(input())\nd = int(input())\nprint(solve(h, u, d))" },
  starter: "def solve(h, u, d):\n    return 0\n\nh = int(input())\nu = int(input())\nd = int(input())\nprint(solve(h, u, d))",
  idea: "Leo tăng dần, đêm trượt, dừng khi chạm đỉnh trong ngày.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tungxuc",
  cat: "mophong",
  level: "nc",
  rank: 10,
  title: "TUNG CHO ĐỦ",
  tep: "TUNGXUC",
  story: "Mưa lất phất ngoài cửa, tổ trực nhật ở lại phòng thí nghiệm nhỏ. Trâm đề nghị cả lớp cộng các mặt xúc xắc cho. Cộng từ trái sang phải và dừng, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Còn chưa đủ k và còn mặt chưa cộng thì cộng mặt kế tiếp, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các mặt 1 3 2 6 với mức 6 thì cộng ba. In ra số mặt đã cộng và tổng sau khi dừng.",
  yeuCau: "Cộng các số từ trái sang phải cho đến khi tổng lớn hơn hoặc bằng k, hoặc đã hết dãy. In số phần tử đã cộng và tổng đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lần tung đã ghi (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — tổng cần đạt (3 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các mặt xúc xắc theo thứ tự (1 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra hai số trên một dòng: số lần đã cộng rồi tổng đạt được.",
  gioiHan: "2 ≤ n ≤ 100000; 3 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 3 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 8; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 3 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 20.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 3 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 8", limit: {"nmin": 2, "nmax": 12, "kmin": 3, "kmax": 30, "amin": 1, "amax": 8} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 3 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 100000, "kmin": 3, "kmax": 1000000, "amin": 1, "amax": 20} }
  ],
  examples: [
    { input: "4\n6\n1 3 2 6\n", output: "3 6", explain: "Dữ liệu vào là 4 , 6 , 1 3 2 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3 6. Kết quả cần in là 3 6." },
    { input: "4\n9\n2 2 2 5\n", output: "4 11", explain: "Dữ liệu vào là 4 , 9 , 2 2 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được 4 11. Kết quả cần in là 4 11." },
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
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((s>=k)) {
        i = n;
      } else {
        s = ((s)+(a[i]));
        d = ((d)+(1));
        i = ((i)+(1));
      }
    }
    return [d,s];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    s = 0\n    d = 0\n    i = 0\n    while i < n:\n        if s >= k:\n            i = n\n        else:\n            s = s + a[i]\n            d = d + 1\n            i = i + 1\n    return (d, s)\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)" },
  starter: "def solve(n, k, a):\n    return [0]\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)",
  idea: "Cộng đến khi đủ k hoặc hết dãy.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "thuyen",
  cat: "thamlam",
  level: "de",
  rank: 13,
  title: "ÍT THUYỀN",
  tep: "THUYEN",
  story: "Tối trung thu, vườn dừa ngoại thành đông hơn thường lệ. cô Hoa cùng đội sao đỏ đang tính số thuyền ít nhất để chở hết. Mỗi thuyền chở được nhiều nhất hai bạn, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Xếp bạn từ nhẹ đến nặng ghép nhẹ nhất với nặng nhất khi tổng còn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bạn nặng 1 2 3 4 và thuyền sức 9 thì cần. Giúp cô Hoa tìm số thuyền ít nhất.",
  yeuCau: "Mỗi thuyền chở một hoặc hai bạn, tổng cân nặng không quá k. Tính số thuyền ít nhất để chở hết.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn (2 ≤ n ≤ 400). Dòng 2 ghi số nguyên k — sức chở của một thuyền (8 ≤ k ≤ 30). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — cân nặng từng bạn (1 ≤ mỗi số ≤ 5).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 400; 8 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 5.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 8 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 5; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 8 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 5.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 8 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 5", limit: {"nmin": 2, "nmax": 12, "kmin": 8, "kmax": 20, "amin": 1, "amax": 5} },
    { percent: 60, note: "2 ≤ n ≤ 400; 8 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 5", limit: {"nmin": 2, "nmax": 400, "kmin": 8, "kmax": 30, "amin": 1, "amax": 5} }
  ],
  examples: [
    { input: "4\n9\n1 2 3 4\n", output: "2", explain: "Dữ liệu vào là 4 , 9 , 1 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n9\n5 5 5 5\n", output: "4", explain: "Dữ liệu vào là 4 , 9 , 5 5 5 5. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let m = 0;
  let j = 0;
  let tmp = 0;
  let lo = 0;
  let hi = 0;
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
      tmp = a[i];
      a[i] = a[m];
      a[m] = tmp;
      i = ((i)+(1));
    }
    lo = 0;
    hi = ((n)-(1));
    d = 0;
    while ((lo<=hi)) {
      if ((((a[lo])+(a[hi]))<=k)) {
        lo = ((lo)+(1));
      }
      hi = ((hi)-(1));
      d = ((d)+(1));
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
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    lo = 0\n    hi = n - 1\n    d = 0\n    while lo <= hi:\n        if a[lo] + a[hi] <= k:\n            lo = lo + 1\n        hi = hi - 1\n        d = d + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Xếp tăng rồi ghép hai đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "haidau",
  cat: "thamlam",
  level: "de",
  rank: 14,
  title: "LẤY HAI ĐẦU",
  tep: "HAIDAU",
  story: "Nhân dịp buổi tổng kết tháng, câu lạc bộ tin học nhận một việc ở bến xe buýt trường. Bạn thầy Nam xung phong tính số kẹo bạn đi trước lấy được. Mỗi lượt chỉ được lấy một trong hai, nên cô kể chậm lại từ đầu để những bạn vừa chạy vào lớp vẫn nắm được việc. Hai bạn lần lượt lấy đầu đang nhiều kẹo hơn bạn đi trước lấy, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 4 2 9 1 thì bạn đi trước lấy 4. Cho biết tổng kẹo của bạn đi trước.",
  yeuCau: "Hai bạn lần lượt lấy viên ở một trong hai đầu, luôn chọn đầu nhiều hơn. Tính tổng bạn đi trước lấy được.",
  inputSpec: "Dòng 1 ghi số nguyên n — số viên kẹo (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số kẹo từng vị trí (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n4 2 9 1\n", output: "13", explain: "Dữ liệu vào là 4 , 4 2 9 1. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
    { input: "4\n6 1 4 2\n", output: "10", explain: "Dữ liệu vào là 4 , 6 1 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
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
  let lo = 0;
  let hi = 0;
  let s = 0;
  let luot = 0;
  let lay = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    lo = 0;
    hi = ((n)-(1));
    s = 0;
    luot = 0;
    while ((lo<=hi)) {
      if ((a[lo]>=a[hi])) {
        lay = a[lo];
        lo = ((lo)+(1));
      } else {
        lay = a[hi];
        hi = ((hi)-(1));
      }
      if ((luot===0)) {
        s = ((s)+(lay));
        luot = 1;
      } else {
        luot = 0;
      }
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
  dapAn: { python: "def solve(n, a):\n    lo = 0\n    hi = n - 1\n    s = 0\n    luot = 0\n    while lo <= hi:\n        if a[lo] >= a[hi]:\n            lay = a[lo]\n            lo = lo + 1\n        else:\n            lay = a[hi]\n            hi = hi - 1\n        if luot == 0:\n            s = s + lay\n            luot = 1\n        else:\n            luot = 0\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Mỗi lượt lấy đầu lớn hơn, cộng lượt của bạn trước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bantra",
  cat: "thamlam",
  level: "de",
  rank: 15,
  title: "BÁN TRÀ",
  tep: "BANTRA",
  story: "Sáng nay sân trường Huỳnh Ngọc Huệ thoang thoảng mùi giấy mới. cô Lan mở vở, cùng lớp 3/1 xem có thối được tiền cho mọi khách. Ly trà giá 5 hôm nay của lớp, rồi cả lớp đọc nhẩm lại một lần nữa cho từng điều kiện nằm đúng chỗ của nó. Tờ 5 thì giữ lại tờ 10 cần thối một tờ 5 tờ 20 cần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ khách đưa 5 5 5 10 20 thì thối được hết. Viết kết quả của YES nếu thối được cho mọi khách theo đúng thứ tự, NO nếu không.",
  yeuCau: "Mỗi ly giá 5. Khách đưa tờ 5, 10 hoặc 20. Tờ khác thì không bán được. Cho biết có thối đúng cho mọi khách hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số khách (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — mệnh giá tờ tiền của từng khách (5 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 100000; 5 ≤ mỗi số ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 5 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 5 ≤ mỗi số ≤ 20.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 5 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "amin": 5, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 5 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 100000, "amin": 5, "amax": 20} }
  ],
  examples: [
    { input: "5\n5 5 5 10 20\n", output: "YES", explain: "Dữ liệu vào là 5 , 5 5 5 10 20. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "5\n5 5 10 10 20\n", output: "NO", explain: "Dữ liệu vào là 5 , 5 5 10 10 20. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let nam = 0;
  let muoi = 0;
  let hai = 0;
  let ba = 0;
  let c5 = 0;
  let c10 = 0;
  let i = 0;
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    nam = 5;
    muoi = 10;
    hai = 20;
    ba = 3;
    c5 = 0;
    c10 = 0;
    i = 0;
    while ((i<n)) {
      x = a[i];
      if ((x===nam)) {
        c5 = ((c5)+(1));
      } else if ((x===muoi)) {
        if ((c5===0)) {
          return false;
        }
        c5 = ((c5)-(1));
        c10 = ((c10)+(1));
      } else if ((x===hai)) {
        if ((((c10>0)) && ((c5>0)))) {
          c10 = ((c10)-(1));
          c5 = ((c5)-(1));
        } else if ((c5>=ba)) {
          c5 = ((c5)-(ba));
        } else {
          return false;
        }
      } else {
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
  dapAn: { python: "def solve(n, a):\n    nam = 5\n    muoi = 10\n    hai = 20\n    ba = 3\n    c5 = 0\n    c10 = 0\n    i = 0\n    while i < n:\n        x = a[i]\n        if x == nam:\n            c5 = c5 + 1\n        elif x == muoi:\n            if c5 == 0:\n                return False\n            c5 = c5 - 1\n            c10 = c10 + 1\n        elif x == hai:\n            if c10 > 0 and c5 > 0:\n                c10 = c10 - 1\n                c5 = c5 - 1\n            elif c5 >= ba:\n                c5 = c5 - ba\n            else:\n                return False\n        else:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Giữ số tờ 5 và tờ 10 để thối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "laingay",
  cat: "thamlam",
  level: "tb",
  rank: 13,
  title: "LÃI NHIỀU NGÀY",
  tep: "LAINGAY",
  story: "Cô giáo kéo bảng ở thư viện tầng hai và gọi bác Tư. lớp 3/4 im lặng để nghe cách cộng mọi đoạn giá tăng của sổ tay. Được mua rồi bán nhiều lần hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đi từ trái sang phải hễ giá hôm sau cao hơn hôm trước thì cộng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ giá 1 3 2 5 cộng được 2 và 3 nên lãi. Tìm giúp tổ tổng phần giá tăng của các ngày liền nhau.",
  yeuCau: "Cộng mọi chỗ giá ngày sau lớn hơn giá ngày ngay trước. Đó là lãi khi bán hết các đoạn tăng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngày (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — giá mỗi ngày (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 3 2 5\n", output: "5", explain: "Dữ liệu vào là 4 , 1 3 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "5\n4 1 5 2 6\n", output: "8", explain: "Dữ liệu vào là 5 , 4 1 5 2 6. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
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
    i = 1;
    while ((i<n)) {
      if ((a[i]>a[((i)-(1))])) {
        s = ((((s)+(a[i])))-(a[((i)-(1))]));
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 1\n    while i < n:\n        if a[i] > a[i - 1]:\n            s = s + a[i] - a[i - 1]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng các bước tăng liền kề.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "kipviec",
  cat: "thamlam",
  level: "tb",
  rank: 14,
  title: "VIỆC KỊP GIỜ",
  tep: "KIPVIEC",
  story: "Sau tiết chào cờ, lớp 4/2 kéo ra phòng tin học. chú Hải cầm phấn, bắt đầu đếm việc xong đúng hạn khi làm việc. Làm liên tục hôm nay của lớp, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Làm việc ít giờ trước hai việc cùng giờ thì làm việc có hạn sớm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ việc 2 giờ hạn 3 việc 1 giờ hạn 2 và việc. Báo lại cho cô số việc xong không muộn hạn.",
  yeuCau: "Luôn làm việc ngắn hơn trước. Cùng số giờ thì làm việc có hạn sớm hơn. Đếm số việc có giờ xong không vượt hạn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số việc (2 ≤ n ≤ 300). Dòng 2 ghi n số của dãy thứ nhất (1 ≤ mỗi số ≤ 1000). Dòng 3 ghi n số của dãy thứ hai (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000; 1 ≤ số dãy hai ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 10; 1 ≤ số dãy một ≤ 15; 1 ≤ số dãy hai ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000; 1 ≤ số dãy hai ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 10; 1 ≤ số dãy một ≤ 15; 1 ≤ số dãy hai ≤ 40", limit: {"nmin": 2, "nmax": 10, "amin": 1, "amax": 15, "bmin": 1, "bmax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000; 1 ≤ số dãy hai ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000, "bmin": 1, "bmax": 1000000} }
  ],
  examples: [
    { input: "3\n2 1 4\n3 2 10\n", output: "3", explain: "Dữ liệu vào là 3 , 2 1 4 , 3 2 10. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n3 1 2 5\n4 2 3 6\n", output: "2", explain: "Dữ liệu vào là 4 , 3 1 2 5 , 4 2 3 6. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var a = [];
  var b = [];
  for (var i = 0; i < n; i++) {
    a.push(rng.int(limit.amin, limit.amax));
    b.push(rng.int(limit.bmin, limit.bmax));
  }
  return { n: n, a: a, b: b };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!obj.a || !obj.b || obj.a.length !== obj.n || obj.b.length !== obj.n) return false;
  for (var i = 0; i < obj.n; i++) {
    if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
    if (!SoanDe.soNguyen(obj.b[i], limit.bmin, limit.bmax)) return false;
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
  let tmp = 0;
  let t = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      m = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((((a[j]<a[m])) || ((((a[j]===a[m])) && ((b[j]<b[m])))))) {
          m = j;
        }
        j = ((j)+(1));
      }
      tmp = a[i];
      a[i] = a[m];
      a[m] = tmp;
      tmp = b[i];
      b[i] = b[m];
      b[m] = tmp;
      i = ((i)+(1));
    }
    t = 0;
    d = 0;
    i = 0;
    while ((i<n)) {
      t = ((t)+(a[i]));
      if ((t<=b[i])) {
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
  var a = [], b = [], a2 = [], b2 = [];
  for (var i = 0; i < limit.nmin; i++) { a.push(limit.amin); b.push(limit.bmin); }
  for (var j = 0; j < limit.nmax; j++) { a2.push(limit.amax); b2.push(limit.bmax); }
  return [{ n: limit.nmin, a: a, b: b }, { n: limit.nmax, a: a2, b: b2 }];
},
  dapAn: { python: "def solve(n, a, b):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m] or (a[j] == a[m] and b[j] < b[m]):\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        tmp = b[i]\n        b[i] = b[m]\n        b[m] = tmp\n        i = i + 1\n    t = 0\n    d = 0\n    i = 0\n    while i < n:\n        t = t + a[i]\n        if t <= b[i]:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))",
  idea: "Xếp theo số giờ rồi đếm việc còn trong hạn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nuocmua",
  cat: "thamlam",
  level: "tb",
  rank: 15,
  title: "NƯỚC TRONG KHE",
  tep: "NUOCMUA",
  story: "bà Năm đến hội trường trường từ sớm, xếp sẵn đồ dùng. Khi lớp 4/5 vào đủ, cả nhóm đếm ô trống chứa được nước giữa. Nước đọng tới mức thấp hơn trong hai, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Với mỗi cột lấy mức cao nhất bên trái và bên phải phần nước, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các cột 1 3 1 2 1 3 chứa được 5 ô. Lập kết quả cho tổng số ô nước đọng lại.",
  yeuCau: "Mỗi cột là một chồng ô. Nước đọng trên một cột bằng chỗ thấp hơn của đỉnh cao nhất bên trái và bên phải, trừ chính độ cao cột. Tính tổng ô nước.",
  inputSpec: "Dòng 1 ghi số nguyên n — số cột gạch (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — độ cao từng cột (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "6\n1 3 1 2 1 3\n", output: "5", explain: "Dữ liệu vào là 6 , 1 3 1 2 1 3. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "5\n4 1 3 1 4\n", output: "7", explain: "Dữ liệu vào là 5 , 4 1 3 1 4. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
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
  let trai = 0;
  let phai = 0;
  let i = 0;
  let s = 0;
  let h = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    trai = [];
    phai = [];
    i = 0;
    while ((i<n)) {
      trai.push(0);
      phai.push(0);
      i = ((i)+(1));
    }
    trai[0] = a[0];
    i = 1;
    while ((i<n)) {
      trai[i] = trai[((i)-(1))];
      if ((a[i]>trai[i])) {
        trai[i] = a[i];
      }
      i = ((i)+(1));
    }
    phai[((n)-(1))] = a[((n)-(1))];
    i = ((n)-(2));
    while ((i>=0)) {
      phai[i] = phai[((i)+(1))];
      if ((a[i]>phai[i])) {
        phai[i] = a[i];
      }
      i = ((i)-(1));
    }
    s = 0;
    i = 0;
    while ((i<n)) {
      h = trai[i];
      if ((phai[i]<h)) {
        h = phai[i];
      }
      if ((h>a[i])) {
        s = ((((s)+(h)))-(a[i]));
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
  dapAn: { python: "def solve(n, a):\n    trai = []\n    phai = []\n    i = 0\n    while i < n:\n        trai.append(0)\n        phai.append(0)\n        i = i + 1\n    trai[0] = a[0]\n    i = 1\n    while i < n:\n        trai[i] = trai[i - 1]\n        if a[i] > trai[i]:\n            trai[i] = a[i]\n        i = i + 1\n    phai[n - 1] = a[n - 1]\n    i = n - 2\n    while i >= 0:\n        phai[i] = phai[i + 1]\n        if a[i] > phai[i]:\n            phai[i] = a[i]\n        i = i - 1\n    s = 0\n    i = 0\n    while i < n:\n        h = trai[i]\n        if phai[i] < h:\n            h = phai[i]\n        if h > a[i]:\n            s = s + h - a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Lấy min của đỉnh trái và đỉnh phải rồi trừ chiều cao.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daytang",
  cat: "thamlam",
  level: "nc",
  rank: 9,
  title: "DÃY CON DÀI",
  tep: "DAYTANG",
  story: "Trên bàn ở sân bóng sau dãy nhà A có một tờ giấy ghi quy tắc. ông Bình đọc to cho lớp 5/1 rồi cùng tìm dãy con tăng dài nhất không cần. Được bỏ bớt số hôm nay của lớp, nên thầy khoanh những chỗ dễ nhầm để các bạn khỏi tính lệch kết quả. Với mỗi vị trí nối vào dãy con tăng dài nhất kết thúc ở, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 5 1 4 2 3 giữ được 1 2 3 nên. Xác định giúp các bạn độ dài dãy con tăng nghiêm ngặt dài nhất.",
  yeuCau: "Chọn một số phần tử, giữ đúng thứ tự trong dãy, sao cho số sau luôn lớn hơn số trước. Tìm cách chọn dài nhất.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 2 3 4\n", output: "4", explain: "Dữ liệu vào là 4 , 1 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "5\n5 1 4 2 3\n", output: "3", explain: "Dữ liệu vào là 5 , 5 1 4 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = [];
    i = 0;
    while ((i<n)) {
      d.push(1);
      i = ((i)+(1));
    }
    i = 1;
    while ((i<n)) {
      j = 0;
      while ((j<i)) {
        if ((a[j]<a[i])) {
          if ((((d[j])+(1))>d[i])) {
            d[i] = ((d[j])+(1));
          }
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    m = d[0];
    i = 1;
    while ((i<n)) {
      if ((d[i]>m)) {
        m = d[i];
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
  dapAn: { python: "def solve(n, a):\n    d = []\n    i = 0\n    while i < n:\n        d.append(1)\n        i = i + 1\n    i = 1\n    while i < n:\n        j = 0\n        while j < i:\n            if a[j] < a[i]:\n                if d[j] + 1 > d[i]:\n                    d[i] = d[j] + 1\n            j = j + 1\n        i = i + 1\n    m = d[0]\n    i = 1\n    while i < n:\n        if d[i] > m:\n            m = d[i]\n        i = i + 1\n    return m\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Với mỗi vị trí nối vào dãy tăng dài nhất phía trước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "phonghop",
  cat: "thamlam",
  level: "nc",
  rank: 10,
  title: "SỐ PHÒNG HỌP",
  tep: "PHONGHOP",
  story: "Buổi sinh hoạt ở vườn hoa cuối sân vừa kết thúc. lớp 5/2 ở lại, nhờ cô Yến tính số phòng ít nhất để các buổi. Buổi kết thúc đúng giờ buổi khác bắt, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xếp giờ bắt đầu và giờ kết thúc riêng gặp giờ bắt đầu trước giờ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ ba buổi 1-2 3-6 và 5-7 cần 2 phòng. Đưa ra số phòng ít nhất.",
  yeuCau: "Mỗi buổi có giờ bắt đầu nhỏ hơn giờ kết thúc. Tính số phòng ít nhất để không có hai buổi trùng giờ phải dùng chung một phòng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số buổi (2 ≤ n ≤ 300). Dòng 2 ghi n số của dãy thứ nhất (1 ≤ mỗi số ≤ 80). Dòng 3 ghi n số của dãy thứ hai (2 ≤ mỗi số ≤ 300).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 80; 2 ≤ số dãy hai ≤ 300.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 10; 1 ≤ số dãy một ≤ 15; 2 ≤ số dãy hai ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 80; 2 ≤ số dãy hai ≤ 300.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 10; 1 ≤ số dãy một ≤ 15; 2 ≤ số dãy hai ≤ 40", limit: {"nmin": 2, "nmax": 10, "amin": 1, "amax": 15, "bmin": 2, "bmax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 80; 2 ≤ số dãy hai ≤ 300", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 80, "bmin": 2, "bmax": 300} }
  ],
  examples: [
    { input: "3\n1 3 5\n2 6 7\n", output: "2", explain: "Dữ liệu vào là 3 , 1 3 5 , 2 6 7. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n1 2 3\n4 5 6\n", output: "3", explain: "Dữ liệu vào là 3 , 1 2 3 , 4 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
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
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!obj.a || !obj.b || obj.a.length !== obj.n || obj.b.length !== obj.n) return false;
  var i;
  for (i = 0; i < obj.n; i++) {
    if (!SoanDe.soNguyen(obj.a[i], limit.amin, limit.amax)) return false;
    if (!SoanDe.soNguyen(obj.b[i], limit.bmin, limit.bmax)) return false;
    if (obj.a[i] >= obj.b[i]) return false;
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
  let tmp = 0;
  let cur = 0;
  let ans = 0;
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
      tmp = a[i];
      a[i] = a[m];
      a[m] = tmp;
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      m = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((b[j]<b[m])) {
          m = j;
        }
        j = ((j)+(1));
      }
      tmp = b[i];
      b[i] = b[m];
      b[m] = tmp;
      i = ((i)+(1));
    }
    i = 0;
    j = 0;
    cur = 0;
    ans = 0;
    while ((((i<n)) && ((j<n)))) {
      if ((a[i]<b[j])) {
        cur = ((cur)+(1));
        i = ((i)+(1));
        if ((cur>ans)) {
          ans = cur;
        }
      } else {
        cur = ((cur)-(1));
        j = ((j)+(1));
      }
    }
    return ans;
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
  dapAn: { python: "def solve(n, a, b):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] < b[m]:\n                m = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[m]\n        b[m] = tmp\n        i = i + 1\n    i = 0\n    j = 0\n    cur = 0\n    ans = 0\n    while i < n and j < n:\n        if a[i] < b[j]:\n            cur = cur + 1\n            i = i + 1\n            if cur > ans:\n                ans = cur\n        else:\n            cur = cur - 1\n            j = j + 1\n    return ans\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))",
  idea: "Xếp giờ vào và giờ ra rồi đếm số buổi đang mở.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daucot",
  cat: "luoi",
  level: "de",
  rank: 13,
  title: "ĐẦU CUỐI CỘT",
  tep: "DAUCOT",
  story: "Gió nhẹ ngoài căng tin giờ ra chơi. Minh trải các mảnh giấy xuống đất và lớp 5/3 cùng tìm cột có ô trên cùng bằng ô. Chỉ so hai ô ở hai đầu mỗi, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từ cột trái sang cột phải cột nào ô hàng đầu bằng ô hàng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ cột 1 4 1 và cột 3 6 3 khớp nên in. Hãy tính các số thứ tự cột có hai đầu bằng nhau.",
  yeuCau: "Liệt kê số thứ tự các cột, tính từ 1, mà ô trên cùng bằng ô dưới cùng.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In số thứ tự các cột, bắt đầu từ 1, trên một dòng. Nếu không có cột nào thì in một dòng trống.",
  gioiHan: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12; 60% số test còn lại ứng với 2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 12} },
    { percent: 60, note: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n1 8 3\n", output: "1 3", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 1 8 3. Làm đúng quy tắc với dữ liệu đã cho thì được 1 3. Kết quả cần in là 1 3." },
    { input: "3\n3\n4 1 2\n5 6 7\n4 8 9\n", output: "1", explain: "Dữ liệu vào là 3 , 3 , 4 1 2 , 5 6 7 , 4 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let out = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    out = [];
    j = 0;
    while ((j<c)) {
      if ((g[0][j]===g[((r)-(1))][j])) {
        out.push(((j)+(1)));
      }
      j = ((j)+(1));
    }
    return out;
  }
  const __r = __chay();
  return __r.join(" ");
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
  dapAn: { python: "def solve(r, c, g):\n    out = []\n    j = 0\n    while j < c:\n        if g[0][j] == g[r - 1][j]:\n            out.append(j + 1)\n        j = j + 1\n    return out\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)" },
  starter: "def solve(r, c, g):\n    return [0]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)",
  idea: "So ô đầu và ô cuối từng cột.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hangchan",
  cat: "luoi",
  level: "de",
  rank: 14,
  title: "HÀNG CHẴN",
  tep: "HANGCHAN",
  story: "Trong nhà xe đạp, tiếng cười còn vang. Lan vỗ tay ra hiệu, tổ trực nhật bắt đầu cộng các hàng đánh số chẵn. Hàng trên cùng là hàng 0 hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cộng hết ô của hàng 0 hàng 2 hàng 4 và cứ thế bỏ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ bảng 1 đến 9 thì hàng 0 và hàng 2 cộng. Các bạn cần tìm tổng các ô thuộc hàng có số thứ tự chẵn.",
  yeuCau: "Đánh số hàng từ 0. Cộng mọi ô nằm trên hàng 0, hàng 2, hàng 4 và các hàng chẵn tiếp theo.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 10000", limit: {"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "30", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 30. Kết quả cần in là 30." },
    { input: "3\n3\n2 1 4\n3 3 3\n5 6 1\n", output: "19", explain: "Dữ liệu vào là 3 , 3 , 2 1 4 , 3 3 3 , 5 6 1. Làm đúng quy tắc với dữ liệu đã cho thì được 19. Kết quả cần in là 19." },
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
  let buoc = 0;
  let s = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    buoc = 2;
    s = 0;
    i = 0;
    while ((i<r)) {
      if ((((i)%(buoc))===0)) {
        j = 0;
        while ((j<c)) {
          s = ((s)+(g[i][j]));
          j = ((j)+(1));
        }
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
  dapAn: { python: "def solve(r, c, g):\n    buoc = 2\n    s = 0\n    i = 0\n    while i < r:\n        if i % buoc == 0:\n            j = 0\n            while j < c:\n                s = s + g[i][j]\n                j = j + 1\n        i = i + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng các hàng có chỉ số chia hết cho 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dinhngang",
  cat: "luoi",
  level: "de",
  rank: 15,
  title: "ĐỈNH TRONG HÀNG",
  tep: "DINHNGANG",
  story: "Thầy tổng phụ trách ghé hành lang tầng một đúng lúc đội sao đỏ đang rối. Thầy nhờ Hà đếm ô cao hơn cả hai ô kề. Ô sát mép trái hoặc mép phải không, và mọi người im lặng một chút để nhớ đúng điều kiện rồi mới làm tiếp. Trong mỗi hàng xét ô không phải hai đầu ô nào lớn hơn cả ô, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hàng 1 3 2 có một đỉnh là ô 3. Cô nhờ cả lớp xác định số ô lớn hơn cả hai ô đứng kề trong cùng hàng.",
  yeuCau: "Đếm số ô không nằm ở hai đầu hàng và lớn hơn cả ô ngay bên trái lẫn ô ngay bên phải.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 3 2\n2 1 4\n1 2 1\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 1 3 2 , 2 1 4 , 1 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n4\n1 4 1 2\n2 3 2 5\n1 1 3 1\n", output: "3", explain: "Dữ liệu vào là 3 , 4 , 1 4 1 2 , 2 3 2 5 , 1 1 3 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      j = 1;
      while ((((j)+(1))<c)) {
        if ((((g[i][j]>g[i][((j)-(1))])) && ((g[i][j]>g[i][((j)+(1))])))) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        j = 1\n        while j + 1 < c:\n            if g[i][j] > g[i][j - 1] and g[i][j] > g[i][j + 1]:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Trong mỗi hàng đếm đỉnh nằm giữa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "banghang",
  cat: "luoi",
  level: "tb",
  rank: 13,
  title: "CÁC HÀNG NHƯ NHAU",
  tep: "BANGHANG",
  story: "Cuối buổi ở phòng truyền thống, câu lạc bộ tin học còn một việc chưa xong. Khoa ngồi xuống và xem mọi hàng của bảng có giống hệt. Từng ô phải khớp với ô cùng cột, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. So từng hàng với hàng đầu tiên gặp một ô khác thì in NO hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ ba hàng đều là 1 2 3 thì in YES. In ra YES nếu mọi hàng giống hàng đầu, NO nếu không.",
  yeuCau: "Cho biết mọi hàng của bảng có giống hệt hàng đầu tiên hay không.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 80). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 80). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 8; 60% số test còn lại ứng với 2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 8", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 8} },
    { percent: 60, note: "2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 80, "cmin": 2, "cmax": 80, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n1 2 3\n1 2 3\n", output: "YES", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 1 2 3 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n3\n1 2 3\n1 2 4\n1 2 3\n", output: "NO", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 1 2 4 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    i = 1;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((g[i][j]!==g[0][j])) {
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
  dapAn: { python: "def solve(r, c, g):\n    i = 1\n    while i < r:\n        j = 0\n        while j < c:\n            if g[i][j] != g[0][j]:\n                return False\n            j = j + 1\n        i = i + 1\n    return True\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(r, c, g):\n    return False\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So từng hàng với hàng đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechcot",
  cat: "luoi",
  level: "tb",
  rank: 14,
  title: "LỆCH TỔNG CỘT",
  tep: "LECHCOT",
  story: "lớp 3/1 tổ chức trò chơi nhỏ tại sân khấu đêm Trung thu. Phần của My là tìm tổng cột lớn nhất và tổng cột. Mỗi cột được cộng riêng từ trên xuống, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng từng cột giữ tổng lớn nhất và tổng nhỏ nhất rồi in hai số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ba cột tổng 6 7 và 8 thì in 8 6. Giúp My tìm tổng cột lớn nhất và tổng cột nhỏ nhất.",
  yeuCau: "Cộng các ô theo từng cột. In tổng lớn nhất và tổng nhỏ nhất trong các cột đó.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In hai số trên một dòng: tổng cột lớn nhất rồi tổng cột nhỏ nhất.",
  gioiHan: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000", limit: {"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "3\n3\n1 4 2\n3 1 5\n2 2 1\n", output: "8 6", explain: "Dữ liệu vào là 3 , 3 , 1 4 2 , 3 1 5 , 2 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 8 6. Kết quả cần in là 8 6." },
    { input: "3\n3\n5 1 1\n1 1 4\n1 1 1\n", output: "7 3", explain: "Dữ liệu vào là 3 , 3 , 5 1 1 , 1 1 4 , 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 7 3. Kết quả cần in là 7 3." },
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
  let j = 0;
  let lo = 0;
  let hi = 0;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    j = 0;
    lo = 0;
    hi = 0;
    while ((j<c)) {
      s = 0;
      i = 0;
      while ((i<r)) {
        s = ((s)+(g[i][j]));
        i = ((i)+(1));
      }
      if ((j===0)) {
        lo = s;
        hi = s;
      } else {
        if ((s>hi)) {
          hi = s;
        }
        if ((s<lo)) {
          lo = s;
        }
      }
      j = ((j)+(1));
    }
    return [hi,lo];
  }
  const __r = __chay();
  return __r.join(" ");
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
  dapAn: { python: "def solve(r, c, g):\n    j = 0\n    lo = 0\n    hi = 0\n    while j < c:\n        s = 0\n        i = 0\n        while i < r:\n            s = s + g[i][j]\n            i = i + 1\n        if j == 0:\n            lo = s\n            hi = s\n        else:\n            if s > hi:\n                hi = s\n            if s < lo:\n                lo = s\n        j = j + 1\n    return (hi, lo)\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)" },
  starter: "def solve(r, c, g):\n    return [0]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)",
  idea: "Lấy max và min của tổng từng cột.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tangdoc",
  cat: "luoi",
  level: "tb",
  rank: 15,
  title: "Ô CAO HƠN",
  tep: "TANGDOC",
  story: "Một hộp đồ được chuyển tới bến sông Hàn. Tuấn mở nắp, mời lớp 3/4 cùng đếm ô lớn hơn ô ngay phía trên. Hàng trên cùng không có ô phía, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Từ hàng thứ hai trở xuống ô nào lớn hơn ô cùng cột ở hàng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng có hàng 1 4 2 rồi 3 1 5 thì hai. Cho biết số ô lớn hơn ô ngay phía trên.",
  yeuCau: "Đếm số ô có hàng lớn hơn 0 và lớn hơn ô cùng cột ở hàng ngay phía trên.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 4 2\n3 1 5\n2 2 1\n", output: "3", explain: "Dữ liệu vào là 3 , 3 , 1 4 2 , 3 1 5 , 2 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "3\n3\n2 2 2\n1 3 2\n4 3 1\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 2 2 2 , 1 3 2 , 4 3 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
    i = 1;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((g[i][j]>g[((i)-(1))][j])) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 1\n    while i < r:\n        j = 0\n        while j < c:\n            if g[i][j] > g[i - 1][j]:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "So mỗi ô với ô ngay trên nó.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechhang",
  cat: "luoi",
  level: "nc",
  rank: 9,
  title: "ĐỘ LỆCH HÀNG",
  tep: "LECHHANG",
  story: "Trên sân khấu gần cầu Rồng, lớp 4/2 đang tập một tiết mục. An phụ trách cộng độ chênh của từng hàng. Độ chênh một hàng là số lớn nhất, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Với mỗi hàng lấy số lớn nhất trừ số nhỏ nhất rồi cộng các hiệu, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ba hàng lệch 3 4 và 1 nên tổng là 8. Viết kết quả của tổng độ chênh của mọi hàng.",
  yeuCau: "Với mỗi hàng, tính số lớn nhất trừ số nhỏ nhất. Cộng các hiệu đó lại.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 200). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 200). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ r ≤ 200; 2 ≤ c ≤ 200; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 200, "cmin": 2, "cmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 4 2\n3 1 5\n2 2 1\n", output: "8", explain: "Dữ liệu vào là 3 , 3 , 1 4 2 , 3 1 5 , 2 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
    { input: "3\n3\n5 1 1\n1 1 4\n2 6 2\n", output: "11", explain: "Dữ liệu vào là 3 , 3 , 5 1 1 , 1 1 4 , 2 6 2. Làm đúng quy tắc với dữ liệu đã cho thì được 11. Kết quả cần in là 11." },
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
  let hi = 0;
  let lo = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<r)) {
      hi = g[i][0];
      lo = g[i][0];
      j = 1;
      while ((j<c)) {
        if ((g[i][j]>hi)) {
          hi = g[i][j];
        }
        if ((g[i][j]<lo)) {
          lo = g[i][j];
        }
        j = ((j)+(1));
      }
      s = ((((s)+(hi)))-(lo));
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
  dapAn: { python: "def solve(r, c, g):\n    s = 0\n    i = 0\n    while i < r:\n        hi = g[i][0]\n        lo = g[i][0]\n        j = 1\n        while j < c:\n            if g[i][j] > hi:\n                hi = g[i][j]\n            if g[i][j] < lo:\n                lo = g[i][j]\n            j = j + 1\n        s = s + hi - lo\n        i = i + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Mỗi hàng lấy max trừ min rồi cộng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cotdx",
  cat: "luoi",
  level: "nc",
  rank: 10,
  title: "CỘT ĐỐI XỨNG",
  tep: "COTDX",
  story: "Mưa lất phất ngoài cửa, lớp 4/5 ở lại bãi biển Mỹ Khê. Chi đề nghị cả lớp đếm cột đọc từ trên xuống giống. Ô trên cùng phải bằng ô dưới cùng, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Với mỗi cột so ô phía trên với ô đối xứng phía dưới cột nào, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ cột 1 3 1 và cột 1 3 1 ở hai bên. Tìm giúp tổ số cột đối xứng.",
  yeuCau: "Đếm số cột mà dãy ô đọc từ trên xuống giống đọc từ dưới lên.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 80). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 80). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12; 60% số test còn lại ứng với 2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 12} },
    { percent: 60, note: "2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 80, "cmin": 2, "cmax": 80, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 2 1\n3 4 3\n1 5 1\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 1 2 1 , 3 4 3 , 1 5 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n3\n2 1 2\n3 4 3\n5 1 5\n", output: "1", explain: "Dữ liệu vào là 3 , 3 , 2 1 2 , 3 4 3 , 5 1 5. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let j = 0;
  let ok = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    j = 0;
    while ((j<c)) {
      ok = 1;
      i = 0;
      while ((i<Math.floor((r)/(2)))) {
        if ((g[i][j]!==g[((((r)-(1)))-(i))][j])) {
          ok = 0;
        }
        i = ((i)+(1));
      }
      d = ((d)+(ok));
      j = ((j)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    j = 0\n    while j < c:\n        ok = 1\n        i = 0\n        while i < r // 2:\n            if g[i][j] != g[r - 1 - i][j]:\n                ok = 0\n            i = i + 1\n        d = d + ok\n        j = j + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Mỗi cột so đối xứng theo chiều dọc rồi đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vitrimin",
  cat: "sapxep",
  level: "de",
  rank: 13,
  title: "VỊ TRÍ NHỎ",
  tep: "VITRIMIN",
  story: "Sáng thứ bảy, chợ Hàn buổi sớm đông hơn thường lệ. Đạt cùng lớp 5/1 đang ghi mọi vị trí của số nhỏ nhất. Vị trí đầu tiên trong dãy được đánh, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Nhớ số nhỏ nhất gặp số nhỏ hơn thì xóa các vị trí cũ gặp, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 1 4 1 5 có số nhỏ nhất 1 ở. Báo lại cho cô các vị trí của số nhỏ nhất.",
  yeuCau: "Tìm số nhỏ nhất và in mọi vị trí của số đó, tính từ 1, theo thứ tự từ trái sang phải.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In các vị trí, tính từ 1, trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n3 1 4 1 5\n", output: "2 4", explain: "Dữ liệu vào là 5 , 3 1 4 1 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2 4. Kết quả cần in là 2 4." },
    { input: "5\n5 4 6 2 8\n", output: "4", explain: "Dữ liệu vào là 5 , 5 4 6 2 8. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let out = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = a[0];
    out = [];
    out.push(1);
    i = 1;
    while ((i<n)) {
      if ((a[i]<m)) {
        m = a[i];
        out = [];
        out.push(((i)+(1)));
      } else if ((a[i]===m)) {
        out.push(((i)+(1)));
      }
      i = ((i)+(1));
    }
    return out;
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
  dapAn: { python: "def solve(n, a):\n    m = a[0]\n    out = []\n    out.append(1)\n    i = 1\n    while i < n:\n        if a[i] < m:\n            m = a[i]\n            out = []\n            out.append(i + 1)\n        elif a[i] == m:\n            out.append(i + 1)\n        i = i + 1\n    return out\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Một lượt giữ min và ghi vị trí.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "socuoi",
  cat: "sapxep",
  level: "de",
  rank: 14,
  title: "GIỐNG SỐ CUỐI",
  tep: "SOCUOI",
  story: "Nhân dịp ngày Nhà giáo Việt Nam, lớp 5/2 nhận một việc ở bảo tàng Điêu khắc Chăm. Bạn Hương xung phong đếm số phần tử bằng phần tử cuối. Phần tử cuối cũng được tính vào số, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Lấy số ở cuối dãy rồi đếm mọi vị trí có đúng số đó kể, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 2 3 có số cuối 3 và gặp đúng. Lập kết quả cho số lần xuất hiện của phần tử cuối.",
  yeuCau: "Đếm số phần tử bằng đúng phần tử đứng cuối dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 3 2 3\n", output: "2", explain: "Dữ liệu vào là 4 , 1 3 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n4 4 4 1\n", output: "1", explain: "Dữ liệu vào là 4 , 4 4 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let moc = 0;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    moc = a[((n)-(1))];
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]===moc)) {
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
  dapAn: { python: "def solve(n, a):\n    moc = a[n - 1]\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] == moc:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Nhớ phần tử cuối rồi đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xepdoi",
  cat: "sapxep",
  level: "de",
  rank: 15,
  title: "CHIA HẾT ĐỨNG TRƯỚC",
  tep: "XEPDOI",
  story: "Sáng nay bán đảo Sơn Trà thoang thoảng mùi giấy mới. Nam mở vở, cùng lớp 5/3 đưa số chia hết cho 3 lên trước. Trong mỗi nhóm vẫn giữ thứ tự ban, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Lấy các số chia hết cho 3 theo thứ tự cũ rồi lấy các số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 2 6 4 trở thành 3 6 1 2. Xác định giúp các bạn dãy sau khi số chia hết cho 3 đứng trước.",
  yeuCau: "Đưa mọi số chia hết cho 3 lên trước các số còn lại. Trong mỗi nhóm, giữ nguyên thứ tự cũ.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra n số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n1 3 2 6 4\n", output: "3 6 1 2 4", explain: "Dữ liệu vào là 5 , 1 3 2 6 4. Làm đúng quy tắc với dữ liệu đã cho thì được 3 6 1 2 4. Kết quả cần in là 3 6 1 2 4." },
    { input: "4\n4 9 1 3\n", output: "9 3 4 1", explain: "Dữ liệu vào là 4 , 4 9 1 3. Làm đúng quy tắc với dữ liệu đã cho thì được 9 3 4 1. Kết quả cần in là 9 3 4 1." },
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
  let moc = 0;
  let b = 0;
  let c = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    moc = 3;
    b = [];
    c = [];
    i = 0;
    while ((i<n)) {
      if ((((a[i])%(moc))===0)) {
        b.push(a[i]);
      } else {
        c.push(a[i]);
      }
      i = ((i)+(1));
    }
    i = 0;
    while ((i<(c).length)) {
      b.push(c[i]);
      i = ((i)+(1));
    }
    return b;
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
  dapAn: { python: "def solve(n, a):\n    moc = 3\n    b = []\n    c = []\n    i = 0\n    while i < n:\n        if a[i] % moc == 0:\n            b.append(a[i])\n        else:\n            c.append(a[i])\n        i = i + 1\n    i = 0\n    while i < len(c):\n        b.append(c[i])\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Gom số chia hết cho 3 rồi gom số còn lại.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "timcuoi",
  cat: "sapxep",
  level: "tb",
  rank: 13,
  title: "LẦN CUỐI GẶP",
  tep: "TIMCUOI",
  story: "Cô giáo kéo bảng ở chân núi Ngũ Hành Sơn và gọi Vy. tổ trực nhật im lặng để nghe cách tìm lần cuối số k xuất hiện. Vị trí được đánh từ 1 theo thứ, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi một lượt mỗi lần gặp đúng k thì nhớ vị trí mới nếu không, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 7 1 7 với số 7 thì lần cuối. Đưa ra vị trí cuối cùng của k, hoặc -1 nếu không có.",
  yeuCau: "Tìm vị trí cuối cùng của số k trong dãy, tính từ 1. Nếu k không xuất hiện thì in -1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số cần tìm (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 20, "kmin": 1, "kmax": 20, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n7\n4 1 7 1 7\n", output: "5", explain: "Dữ liệu vào là 5 , 7 , 4 1 7 1 7. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "5\n2\n5 2 8 2 6\n", output: "4", explain: "Dữ liệu vào là 5 , 2 , 5 2 8 2 6. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let vi = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    vi = (-(1));
    i = 0;
    while ((i<n)) {
      if ((a[i]===k)) {
        vi = ((i)+(1));
      }
      i = ((i)+(1));
    }
    return vi;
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
  dapAn: { python: "def solve(n, k, a):\n    vi = -1\n    i = 0\n    while i < n:\n        if a[i] == k:\n            vi = i + 1\n        i = i + 1\n    return vi\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Nhớ vị trí mỗi lần gặp k.",
  choAm: true
});

SoanDe.dangKyBai({
  id: "loainhau",
  cat: "sapxep",
  level: "tb",
  rank: 14,
  title: "MẤY LOẠI SỐ",
  tep: "LOAINHAU",
  story: "Sau tiết chào cờ, đội sao đỏ kéo ra công viên 29 tháng 3. Phong cầm phấn, bắt đầu đếm có bao nhiêu giá trị khác nhau. Hai số bằng nhau chỉ được tính, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Xếp các số từ nhỏ đến lớn rồi đếm mỗi chỗ số khác số đứng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 1 2 chỉ có hai giá trị khác nhau. Hãy tính số giá trị khác nhau trong dãy.",
  yeuCau: "Đếm số lượng các giá trị khác nhau xuất hiện trong dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 2 1 2\n", output: "2", explain: "Dữ liệu vào là 4 , 1 2 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n3 1 2 3 4\n", output: "4", explain: "Dữ liệu vào là 5 , 3 1 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let m = 0;
  let j = 0;
  let tmp = 0;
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
      tmp = a[i];
      a[i] = a[m];
      a[m] = tmp;
      i = ((i)+(1));
    }
    d = 1;
    i = 1;
    while ((i<n)) {
      if ((a[i]!==a[((i)-(1))])) {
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    d = 1\n    i = 1\n    while i < n:\n        if a[i] != a[i - 1]:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Xếp tăng rồi đếm chỗ giá trị đổi.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daonua",
  cat: "sapxep",
  level: "tb",
  rank: 15,
  title: "ĐẢO NỬA ĐẦU",
  tep: "DAONUA",
  story: "Quỳnh đến nhà thiếu nhi quận từ sớm, xếp sẵn đồ dùng. Khi câu lạc bộ tin học vào đủ, cả nhóm đảo ngược nửa đứng phía trước của dãy. Nếu số phần tử lẻ thì phần tử, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Chỉ đảo các phần tử thuộc nửa trước nửa sau và phần tử giữa, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 4 5 đảo hai số đầu thành 2. Các bạn cần tìm dãy sau khi đảo ngược nửa đầu.",
  yeuCau: "Đảo ngược nửa đầu của dãy. Nửa đầu có số phần tử bằng một nửa n, bỏ phần lẻ. Nửa sau giữ nguyên.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra n số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n1 2 3 4 5\n", output: "2 1 3 4 5", explain: "Dữ liệu vào là 5 , 1 2 3 4 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2 1 3 4 5. Kết quả cần in là 2 1 3 4 5." },
    { input: "4\n6 5 4 3\n", output: "5 6 4 3", explain: "Dữ liệu vào là 4 , 6 5 4 3. Làm đúng quy tắc với dữ liệu đã cho thì được 5 6 4 3. Kết quả cần in là 5 6 4 3." },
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
  let tmp = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    j = ((Math.floor((n)/(2)))-(1));
    while ((i<j)) {
      tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
      i = ((i)+(1));
      j = ((j)-(1));
    }
    return a;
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    j = n // 2 - 1\n    while i < j:\n        tmp = a[i]\n        a[i] = a[j]\n        a[j] = tmp\n        i = i + 1\n        j = j - 1\n    return a\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Đảo các vị trí thuộc nửa đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daylien",
  cat: "sapxep",
  level: "nc",
  rank: 9,
  title: "DÃY LIỀN SỐ",
  tep: "DAYLIEN",
  story: "Trên bàn ở câu lạc bộ cờ vua có một tờ giấy ghi quy tắc. Bảo đọc to cho lớp 3/1 rồi cùng tìm chuỗi số liên tiếp dài nhất. Hai số cách nhau đúng 1 hôm nay, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Xếp số từ nhỏ đến lớn bỏ qua số trùng kéo dài cụm khi số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các số 1 3 2 4 xếp lại thành 1 2 3. Cô nhờ cả lớp xác định độ dài lớn nhất của một cụm số liên tiếp.",
  yeuCau: "Sau khi gom các giá trị, tìm cụm dài nhất gồm các số liên tiếp, số sau hơn số trước đúng 1. Số xuất hiện nhiều lần chỉ tính một.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 3 2 4\n", output: "4", explain: "Dữ liệu vào là 4 , 1 3 2 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "5\n8 1 3 2 9\n", output: "3", explain: "Dữ liệu vào là 5 , 8 1 3 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let m = 0;
  let j = 0;
  let tmp = 0;
  let best = 0;
  let cur = 0;
  let ke = 0;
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
      tmp = a[i];
      a[i] = a[m];
      a[m] = tmp;
      i = ((i)+(1));
    }
    best = 1;
    cur = 1;
    i = 1;
    while ((i<n)) {
      if ((a[i]===a[((i)-(1))])) {
        i = ((i)+(1));
      } else {
        ke = ((a[((i)-(1))])+(1));
        if ((a[i]===ke)) {
          cur = ((cur)+(1));
          if ((cur>best)) {
            best = cur;
          }
        } else {
          cur = 1;
        }
        i = ((i)+(1));
      }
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    best = 1\n    cur = 1\n    i = 1\n    while i < n:\n        if a[i] == a[i - 1]:\n            i = i + 1\n        else:\n            ke = a[i - 1] + 1\n            if a[i] == ke:\n                cur = cur + 1\n                if cur > best:\n                    best = cur\n            else:\n                cur = 1\n            i = i + 1\n    return best\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Xếp tăng, bỏ trùng, kéo cụm số liền nhau.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capgan",
  cat: "sapxep",
  level: "nc",
  rank: 10,
  title: "CẶP GẦN NHAU",
  tep: "CAPGAN",
  story: "Buổi sinh hoạt ở phòng âm nhạc vừa kết thúc. lớp 3/4 ở lại, nhờ Trang tìm hai vị trí có hai số gần. Nếu nhiều cặp cùng độ lệch thì lấy, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Xét mọi cặp vị trí giữ cặp có hiệu tuyệt đối nhỏ nhất hòa, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 5 3 8 có cặp 1 và 3 ở vị. In ra hai vị trí của cặp có độ lệch nhỏ nhất.",
  yeuCau: "Tìm hai vị trí khác nhau có hai số lệch nhau ít nhất. In hai vị trí đó, tính từ 1, số nhỏ hơn đứng trước. Nếu có nhiều cặp, chọn cặp có vị trí trái nhỏ hơn, rồi đến vị trí phải nhỏ hơn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 200). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In hai vị trí trên một dòng, tính từ 1, vị trí trái trước.",
  gioiHan: "2 ≤ n ≤ 200; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 200; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 200; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 200, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 5 3 8\n", output: "1 3", explain: "Dữ liệu vào là 4 , 1 5 3 8. Làm đúng quy tắc với dữ liệu đã cho thì được 1 3. Kết quả cần in là 1 3." },
    { input: "5\n4 1 6 2 9\n", output: "2 4", explain: "Dữ liệu vào là 5 , 4 1 6 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 2 4. Kết quả cần in là 2 4." },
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
  let bi = 0;
  let bj = 0;
  let diff = 0;
  let i = 0;
  let j = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    bi = 0;
    bj = 1;
    diff = ((a[0])-(a[1]));
    if ((diff<0)) {
      diff = ((0)-(diff));
    }
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      while ((j<n)) {
        d = ((a[i])-(a[j]));
        if ((d<0)) {
          d = ((0)-(d));
        }
        if ((d<diff)) {
          diff = d;
          bi = i;
          bj = j;
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return [((bi)+(1)),((bj)+(1))];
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
  dapAn: { python: "def solve(n, a):\n    bi = 0\n    bj = 1\n    diff = a[0] - a[1]\n    if diff < 0:\n        diff = 0 - diff\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            d = a[i] - a[j]\n            if d < 0:\n                d = 0 - d\n            if d < diff:\n                diff = d\n                bi = i\n                bj = j\n            j = j + 1\n        i = i + 1\n    return (bi + 1, bj + 1)\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Duyệt mọi cặp và giữ độ lệch nhỏ nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "setbong",
  cat: "trochoi",
  level: "de",
  rank: 13,
  title: "SET BÓNG",
  tep: "SETBONG",
  story: "Gió nhẹ ngoài xưởng gấp giấy. Huy trải các mảnh giấy xuống đất và lớp 4/2 cùng xem ai chạm 4 điểm trước. Số 1 là điểm của bạn A, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cộng điểm lần lượt dừng khi một bạn đủ 4 điểm bạn nào nhiều điểm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ chuỗi 1 1 2 1 1 thì bạn A có 4 điểm. Giúp Huy tìm 1 nếu A nhiều điểm hơn, 2 nếu B nhiều điểm hơn, 0 nếu hòa.",
  yeuCau: "Đọc lần lượt các điểm. Số 1 cộng cho A, số khác cộng cho B. Dừng khi một bạn đủ 4 điểm. In 1 nếu A hơn, 2 nếu B hơn, 0 nếu hòa.",
  inputSpec: "Dòng 1 ghi số nguyên n — số điểm đã ghi (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — người ghi điểm, 1 là bạn A và số khác là bạn B (1 ≤ mỗi số ≤ 2).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 2; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 2} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 2} }
  ],
  examples: [
    { input: "5\n1 1 2 1 1\n", output: "1", explain: "Dữ liệu vào là 5 , 1 1 2 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "5\n2 2 1 2 2\n", output: "2", explain: "Dữ liệu vào là 5 , 2 2 1 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let moc = 0;
  let ban = 0;
  let p = 0;
  let q = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    moc = 4;
    ban = 1;
    p = 0;
    q = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]===ban)) {
        p = ((p)+(1));
      } else {
        q = ((q)+(1));
      }
      if ((((p>=moc)) || ((q>=moc)))) {
        i = n;
      } else {
        i = ((i)+(1));
      }
    }
    if ((p>q)) {
      return 1;
    }
    if ((q>p)) {
      return 2;
    }
    return 0;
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
  dapAn: { python: "def solve(n, a):\n    moc = 4\n    ban = 1\n    p = 0\n    q = 0\n    i = 0\n    while i < n:\n        if a[i] == ban:\n            p = p + 1\n        else:\n            q = q + 1\n        if p >= moc or q >= moc:\n            i = n\n        else:\n            i = i + 1\n    if p > q:\n        return 1\n    if q > p:\n        return 2\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng điểm và dừng khi một bạn đủ 4.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "latbai",
  cat: "trochoi",
  level: "de",
  rank: 14,
  title: "LẬT BÀI",
  tep: "LATBAI",
  story: "Trong vườn cây của trường, tiếng cười còn vang. Ngọc vỗ tay ra hiệu, lớp 4/5 bắt đầu đếm quân bài đang nằm ngửa sau. Mỗi quân bắt đầu úp hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Lần lượt lật đúng quân được chỉ quân đang úp thành ngửa và quân đang, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ lật 1 2 1 3 thì quân 2 và quân 3 còn. Cho biết số quân đang ngửa.",
  yeuCau: "Có k quân bài đánh số từ 1 đến k, ban đầu đều úp. Mỗi số trong dãy là một lần lật quân đó. Đếm số quân đang ngửa khi xong.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lần lật (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số quân bài (2 ≤ k ≤ 100000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — số thứ tự quân được lật mỗi lần (1 ≤ mỗi số ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 100000; 1 ≤ mỗi số ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 2 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 8; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 2 ≤ k ≤ 100000; 1 ≤ mỗi số ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 2 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 8", limit: {"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 8, "amin": 1, "amax": 8} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 100000; 1 ≤ mỗi số ≤ 100000", limit: {"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 100000, "amin": 1, "amax": 100000} }
  ],
  examples: [
    { input: "4\n4\n1 2 1 3\n", output: "2", explain: "Dữ liệu vào là 4 , 4 , 1 2 1 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n5\n2 2 4 5 4\n", output: "1", explain: "Dữ liệu vào là 5 , 5 , 2 2 4 5 4. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var k = rng.int(limit.kmin, limit.kmax);
  var a = [];
  var i;
  for (i = 0; i < n; i++) a.push(rng.int(1, k));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (!obj.a || obj.a.length !== obj.n) return false;
  var i;
  for (i = 0; i < obj.n; i++) {
    if (!SoanDe.soNguyen(obj.a[i], 1, obj.k)) return false;
  }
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
  let b = 0;
  let i = 0;
  let v = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 0;
    while ((i<=k)) {
      b.push(0);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      v = a[i];
      if ((b[v]===0)) {
        b[v] = 1;
      } else {
        b[v] = 0;
      }
      i = ((i)+(1));
    }
    d = 0;
    i = 1;
    while ((i<=k)) {
      d = ((d)+(b[i]));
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
  dapAn: { python: "def solve(n, k, a):\n    b = []\n    i = 0\n    while i <= k:\n        b.append(0)\n        i = i + 1\n    i = 0\n    while i < n:\n        v = a[i]\n        if b[v] == 0:\n            b[v] = 1\n        else:\n            b[v] = 0\n        i = i + 1\n    d = 0\n    i = 1\n    while i <= k:\n        d = d + b[i]\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Lật đúng quân được chỉ rồi đếm mặt ngửa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "anmax",
  cat: "trochoi",
  level: "de",
  rank: 15,
  title: "ĂN NHIỀU NHẤT",
  tep: "ANMAX",
  story: "Thầy tổng phụ trách ghé ao cá phía sau đúng lúc lớp 5/1 đang rối. Thầy nhờ Long tính số kẹo bạn đi trước ăn được. Mỗi lượt lấy đúng k viên hôm nay, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Hai bạn thay phiên luôn lấy nhiều nhất có thể cộng những viên của bạn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đĩa 10 viên và mỗi lượt lấy 3 thì bạn đi trước. Viết kết quả của số kẹo bạn đi trước lấy được.",
  yeuCau: "Đĩa có n viên. Mỗi lượt lấy đúng k viên, nếu còn ít hơn thì lấy hết. Hai bạn thay phiên và bạn A đi trước. Tính số kẹo A lấy được.",
  inputSpec: "Dòng 1 ghi số nguyên n — số kẹo trong đĩa (4 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — số kẹo nhiều nhất một lượt được lấy (2 ≤ k ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1000000; 2 ≤ k ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 40; 2 ≤ k ≤ 8; 60% số test còn lại ứng với 4 ≤ n ≤ 1000000; 2 ≤ k ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 40; 2 ≤ k ≤ 8", limit: {"nmin": 4, "nmax": 40, "kmin": 2, "kmax": 8} },
    { percent: 60, note: "4 ≤ n ≤ 1000000; 2 ≤ k ≤ 30", limit: {"nmin": 4, "nmax": 1000000, "kmin": 2, "kmax": 30} }
  ],
  examples: [
    { input: "10\n3\n", output: "6", explain: "Dữ liệu vào là 10 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "11\n4\n", output: "7", explain: "Dữ liệu vào là 11 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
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
  let n = o.n;
  const k = o.k;
  let s = 0;
  let luot = 0;
  let lay = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    luot = 0;
    while ((n>0)) {
      lay = k;
      if ((lay>n)) {
        lay = n;
      }
      if ((luot===0)) {
        s = ((s)+(lay));
        luot = 1;
      } else {
        luot = 0;
      }
      n = ((n)-(lay));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    s = 0\n    luot = 0\n    while n > 0:\n        lay = k\n        if lay > n:\n            lay = n\n        if luot == 0:\n            s = s + lay\n            luot = 1\n        else:\n            luot = 0\n        n = n - lay\n    return s\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Mỗi lượt lấy min của k và số còn, cộng lượt của A.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hangdeu",
  cat: "trochoi",
  level: "tb",
  rank: 13,
  title: "HÀNG ĐỒNG SỐ",
  tep: "HANGDEU",
  story: "Cuối buổi ở khu trại hè, lớp 5/2 còn một việc chưa xong. Mai ngồi xuống và đếm hàng có mọi ô bằng nhau. Cả hàng chỉ cần giống ô đầu, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Với mỗi hàng so các ô còn lại với ô đầu hàng hàng nào khớp, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ hai hàng 1 1 1 và 2 2 2 thì đếm. Tìm giúp tổ số hàng có các ô bằng nhau.",
  yeuCau: "Đếm số hàng mà mọi ô trên hàng đó bằng nhau.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 80). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 80). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 8; 60% số test còn lại ứng với 2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 8", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 8} },
    { percent: 60, note: "2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 80, "cmin": 2, "cmax": 80, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 1 1\n2 2 2\n3 3 4\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 1 1 1 , 2 2 2 , 3 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n3\n1 2 1\n3 3 3\n4 5 6\n", output: "1", explain: "Dữ liệu vào là 3 , 3 , 1 2 1 , 3 3 3 , 4 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let ok = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<r)) {
      ok = 1;
      j = 1;
      while ((j<c)) {
        if ((g[i][j]!==g[i][0])) {
          ok = 0;
        }
        j = ((j)+(1));
      }
      d = ((d)+(ok));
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        ok = 1\n        j = 1\n        while j < c:\n            if g[i][j] != g[i][0]:\n                ok = 0\n            j = j + 1\n        d = d + ok\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Mỗi hàng so với ô đầu hàng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cach123",
  cat: "trochoi",
  level: "tb",
  rank: 14,
  title: "BƯỚC MỘT HAI BA",
  tep: "CACH123",
  story: "lớp 5/3 tổ chức trò chơi nhỏ tại xe buýt đưa đón. Phần của Khôi là đếm số cách bước lên hết bậc thang. Mỗi bước được đi 1 bậc hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Muốn tới bậc n thì bước cuối có thể xuất phát từ bậc n trừ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ lên 4 bậc thì có 7 cách. Báo lại cho cô số cách lên hết n bậc.",
  yeuCau: "Mỗi bước đi 1, 2 hoặc 3 bậc. Đếm số cách đi để tổng số bậc đúng bằng n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số bậc thang (3 ≤ n ≤ 40).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 40.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 60% số test còn lại ứng với 3 ≤ n ≤ 40.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12", limit: {"nmin": 3, "nmax": 12} },
    { percent: 60, note: "3 ≤ n ≤ 40", limit: {"nmin": 3, "nmax": 40} }
  ],
  examples: [
    { input: "4\n", output: "7", explain: "Dữ liệu vào là 4. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
    { input: "6\n", output: "24", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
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
  let x = 0;
  let y = 0;
  let z = 0;
  let i = 0;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    x = 1;
    y = 2;
    z = 4;
    i = 3;
    while ((i<n)) {
      t = ((((x)+(y)))+(z));
      x = y;
      y = z;
      z = t;
      i = ((i)+(1));
    }
    return z;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    x = 1\n    y = 2\n    z = 4\n    i = 3\n    while i < n:\n        t = x + y + z\n        x = y\n        y = z\n        z = t\n        i = i + 1\n    return z\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cách tới bậc này bằng tổng ba bậc liền trước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "diempha",
  cat: "trochoi",
  level: "tb",
  rank: 15,
  title: "CÁCH BIỆT LỚN",
  tep: "DIEMPHA",
  story: "Một hộp đồ được chuyển tới phòng tập nấu ăn. Na mở nắp, mời tổ trực nhật cùng tìm cách biệt điểm lớn nhất trong trận. Số 1 là điểm của đội A, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Cộng dần tỉ số sau mỗi điểm lấy hiệu hai đội và giữ hiệu lớn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ chuỗi 1 1 2 1 1 có cách biệt lớn nhất. Lập kết quả cho cách biệt lớn nhất từng xuất hiện.",
  yeuCau: "Đọc lần lượt các điểm. Số 1 cộng cho đội A, số khác cộng cho đội B. Tìm cách biệt lớn nhất sau mỗi điểm.",
  inputSpec: "Dòng 1 ghi số nguyên n — số điểm đã ghi (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — người ghi điểm, 1 là đội A và số khác là đội B (1 ≤ mỗi số ≤ 2).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 2; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 2} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 2} }
  ],
  examples: [
    { input: "5\n1 1 2 1 1\n", output: "3", explain: "Dữ liệu vào là 5 , 1 1 2 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "6\n2 1 2 1 2 1\n", output: "1", explain: "Dữ liệu vào là 6 , 2 1 2 1 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let ban = 0;
  let p = 0;
  let q = 0;
  let m = 0;
  let i = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    ban = 1;
    p = 0;
    q = 0;
    m = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]===ban)) {
        p = ((p)+(1));
      } else {
        q = ((q)+(1));
      }
      d = ((p)-(q));
      if ((d<0)) {
        d = ((q)-(p));
      }
      if ((d>m)) {
        m = d;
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
  dapAn: { python: "def solve(n, a):\n    ban = 1\n    p = 0\n    q = 0\n    m = 0\n    i = 0\n    while i < n:\n        if a[i] == ban:\n            p = p + 1\n        else:\n            q = q + 1\n        d = p - q\n        if d < 0:\n            d = q - p\n        if d > m:\n            m = d\n        i = i + 1\n    return m\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Vừa cộng điểm vừa giữ hiệu lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "suaxau",
  cat: "trochoi",
  level: "nc",
  rank: 9,
  title: "SỬA THÀNH XÂU",
  tep: "SUAXAU",
  story: "Trên sân khấu hội chợ sách, đội sao đỏ đang tập một tiết mục. Dũng phụ trách đếm ít lần sửa nhất để biến xâu. Một lần sửa được đổi một chữ, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Sửa dần từng chữ nếu hai chữ đang xét giống nhau thì không tốn lượt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu cat thành dog phải đổi cả ba chữ nên cần 3. Xác định giúp các bạn số lần sửa ít nhất.",
  yeuCau: "Mỗi lần được đổi một chữ, xóa một chữ hoặc chèn một chữ. Tìm số lần ít nhất để biến xâu thứ nhất thành xâu thứ hai.",
  inputSpec: "Dòng 1 ghi xâu thứ nhất — xâu đang có (độ dài từ 2 đến 30). Dòng 2 ghi xâu thứ hai — xâu cần đạt (độ dài từ 2 đến 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "xâu thứ nhất dài 2 đến 30; xâu thứ hai dài 2 đến 30.",
  rangBuoc: "Có 40% số test ứng với xâu thứ nhất dài 2 đến 6; xâu thứ hai dài 2 đến 6; 60% số test còn lại ứng với xâu thứ nhất dài 2 đến 30; xâu thứ hai dài 2 đến 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "xâu thứ nhất dài 2 đến 6; xâu thứ hai dài 2 đến 6", limit: {"lmin": 2, "lmax": 6, "l2min": 2, "l2max": 6} },
    { percent: 60, note: "xâu thứ nhất dài 2 đến 30; xâu thứ hai dài 2 đến 30", limit: {"lmin": 2, "lmax": 30, "l2min": 2, "l2max": 30} }
  ],
  examples: [
    { input: "cat\ndog\n", output: "3", explain: "Dữ liệu vào là cat , dog. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "book\nback\n", output: "2", explain: "Dữ liệu vào là book , back. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  function mot(lo, hi) {
    var n = rng.int(lo, hi);
    var s = "";
    for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
    return s;
  }
  return { s: mot(limit.lmin, limit.lmax), t: mot(limit.l2min, limit.l2max) };
},
  check: function (obj, limit) {
  var chars = "abcdefghijklmnopqrstuvwxyz";
  function ok(s, lo, hi) {
    if (typeof s !== "string" || s.length < lo || s.length > hi) return false;
    for (var i = 0; i < s.length; i++) if (chars.indexOf(s.charAt(i)) < 0) return false;
    return true;
  }
  return ok(obj.s, limit.lmin, limit.lmax) && ok(obj.t, limit.l2min, limit.l2max);
},
  format: function (obj) {
  return obj.s + "\n" + obj.t;
},
  parse: function (text) {
  var lines = String(text).replace(/\n$/, "").split(/\n/);
  return { s: (lines[0] || "").trim(), t: (lines[1] || "").trim() };
},
  solve: function(o) {
  const s = o.s;
  const t = o.t;
  let n = 0;
  let m = 0;
  let dp = 0;
  let i = 0;
  let row = 0;
  let j = 0;
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    n = (s).length;
    m = (t).length;
    dp = [];
    i = 0;
    while ((i<=n)) {
      row = [];
      j = 0;
      while ((j<=m)) {
        row.push(0);
        j = ((j)+(1));
      }
      dp.push(row);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<=n)) {
      dp[i][0] = i;
      i = ((i)+(1));
    }
    j = 0;
    while ((j<=m)) {
      dp[0][j] = j;
      j = ((j)+(1));
    }
    i = 1;
    while ((i<=n)) {
      j = 1;
      while ((j<=m)) {
        if ((s[((i)-(1))]===t[((j)-(1))])) {
          dp[i][j] = dp[((i)-(1))][((j)-(1))];
        } else {
          x = dp[((i)-(1))][j];
          if ((dp[i][((j)-(1))]<x)) {
            x = dp[i][((j)-(1))];
          }
          if ((dp[((i)-(1))][((j)-(1))]<x)) {
            x = dp[((i)-(1))][((j)-(1))];
          }
          dp[i][j] = ((x)+(1));
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return dp[n][m];
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin), t: "a".repeat(limit.l2min) }, { s: "a".repeat(limit.lmax), t: "a".repeat(limit.l2max) }];
},
  dapAn: { python: "def solve(s, t):\n    n = len(s)\n    m = len(t)\n    dp = []\n    i = 0\n    while i <= n:\n        row = []\n        j = 0\n        while j <= m:\n            row.append(0)\n            j = j + 1\n        dp.append(row)\n        i = i + 1\n    i = 0\n    while i <= n:\n        dp[i][0] = i\n        i = i + 1\n    j = 0\n    while j <= m:\n        dp[0][j] = j\n        j = j + 1\n    i = 1\n    while i <= n:\n        j = 1\n        while j <= m:\n            if s[i - 1] == t[j - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n            else:\n                x = dp[i - 1][j]\n                if dp[i][j - 1] < x:\n                    x = dp[i][j - 1]\n                if dp[i - 1][j - 1] < x:\n                    x = dp[i - 1][j - 1]\n                dp[i][j] = x + 1\n            j = j + 1\n        i = i + 1\n    return dp[n][m]\n\ns = input().strip()\nt = input().strip()\nprint(solve(s, t))" },
  starter: "def solve(s, t):\n    return 0\n\ns = input().strip()\nt = input().strip()\nprint(solve(s, t))",
  idea: "Bảng các cách sửa tiền tố, lấy cách ít lần nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demdao",
  cat: "trochoi",
  level: "nc",
  rank: 10,
  title: "ĐẾM HÒN ĐẢO",
  tep: "DEMDAO",
  story: "Mưa lất phất ngoài cửa, câu lạc bộ tin học ở lại sân hội khỏe. Thảo đề nghị cả lớp đếm số hòn đảo trên bản đồ. Ô dương là đất hôm nay của lớp, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Gặp ô đất chưa thăm thì đếm một đảo mới rồi loang sang các ô, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng có cụm một ô cụm hai ô bên phải và cụm. Đưa ra số hòn đảo.",
  yeuCau: "Ô lớn hơn 0 là đất, ô 0 là nước. Hai ô đất kề cạnh trên, dưới, trái hoặc phải thuộc cùng một đảo. Đếm số đảo.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 15). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 15). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — ô, số dương là đất và 0 là nước (0 ≤ mỗi số ≤ 1).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 15; 2 ≤ c ≤ 15; 0 ≤ mỗi ô ≤ 1.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1; 60% số test còn lại ứng với 2 ≤ r ≤ 15; 2 ≤ c ≤ 15; 0 ≤ mỗi ô ≤ 1.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 1} },
    { percent: 60, note: "2 ≤ r ≤ 15; 2 ≤ c ≤ 15; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 15, "cmin": 2, "cmax": 15, "amin": 0, "amax": 1} }
  ],
  examples: [
    { input: "3\n3\n1 0 1\n0 0 1\n1 1 0\n", output: "3", explain: "Dữ liệu vào là 3 , 3 , 1 0 1 , 0 0 1 , 1 1 0. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "3\n4\n1 1 0 1\n0 0 0 0\n1 0 1 1\n", output: "4", explain: "Dữ liệu vào là 3 , 4 , 1 1 0 1 , 0 0 0 0 , 1 0 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let seen = 0;
  let i = 0;
  let row = 0;
  let j = 0;
  let d = 0;
  let st = 0;
  let dau = 0;
  let x = 0;
  let y = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    seen = [];
    i = 0;
    while ((i<r)) {
      row = [];
      j = 0;
      while ((j<c)) {
        row.push(0);
        j = ((j)+(1));
      }
      seen.push(row);
      i = ((i)+(1));
    }
    d = 0;
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((((g[i][j]>0)) && ((seen[i][j]===0)))) {
          d = ((d)+(1));
          st = [];
          st.push(i);
          st.push(j);
          seen[i][j] = 1;
          dau = 0;
          while ((dau<(st).length)) {
            x = st[dau];
            y = st[((dau)+(1))];
            dau = ((dau)+(2));
            if ((x>0)) {
              if ((((g[((x)-(1))][y]>0)) && ((seen[((x)-(1))][y]===0)))) {
                seen[((x)-(1))][y] = 1;
                st.push(((x)-(1)));
                st.push(y);
              }
            }
            if ((((x)+(1))<r)) {
              if ((((g[((x)+(1))][y]>0)) && ((seen[((x)+(1))][y]===0)))) {
                seen[((x)+(1))][y] = 1;
                st.push(((x)+(1)));
                st.push(y);
              }
            }
            if ((y>0)) {
              if ((((g[x][((y)-(1))]>0)) && ((seen[x][((y)-(1))]===0)))) {
                seen[x][((y)-(1))] = 1;
                st.push(x);
                st.push(((y)-(1)));
              }
            }
            if ((((y)+(1))<c)) {
              if ((((g[x][((y)+(1))]>0)) && ((seen[x][((y)+(1))]===0)))) {
                seen[x][((y)+(1))] = 1;
                st.push(x);
                st.push(((y)+(1)));
              }
            }
          }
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
  dapAn: { python: "def solve(r, c, g):\n    seen = []\n    i = 0\n    while i < r:\n        row = []\n        j = 0\n        while j < c:\n            row.append(0)\n            j = j + 1\n        seen.append(row)\n        i = i + 1\n    d = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if g[i][j] > 0 and seen[i][j] == 0:\n                d = d + 1\n                st = []\n                st.append(i)\n                st.append(j)\n                seen[i][j] = 1\n                dau = 0\n                while dau < len(st):\n                    x = st[dau]\n                    y = st[dau + 1]\n                    dau = dau + 2\n                    if x > 0:\n                        if g[x - 1][y] > 0 and seen[x - 1][y] == 0:\n                            seen[x - 1][y] = 1\n                            st.append(x - 1)\n                            st.append(y)\n                    if x + 1 < r:\n                        if g[x + 1][y] > 0 and seen[x + 1][y] == 0:\n                            seen[x + 1][y] = 1\n                            st.append(x + 1)\n                            st.append(y)\n                    if y > 0:\n                        if g[x][y - 1] > 0 and seen[x][y - 1] == 0:\n                            seen[x][y - 1] = 1\n                            st.append(x)\n                            st.append(y - 1)\n                    if y + 1 < c:\n                        if g[x][y + 1] > 0 and seen[x][y + 1] == 0:\n                            seen[x][y + 1] = 1\n                            st.append(x)\n                            st.append(y + 1)\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Mỗi ô đất chưa thăm là một đảo, loang bốn hướng.",
  choAm: false
});

