/* Kho bài gốc, sinh bởi tools/sinh_kho.py */
SoanDe.dangKyBai({
  id: "chonbe",
  cat: "thamlam",
  level: "de",
  rank: 4,
  title: "CHỌN VỪA TÚI",
  tep: "CHONVUA",
  story: "Tối trung thu, sân khấu đêm Trung thu đông hơn thường lệ. Đạt cùng lớp 3/1 đang chọn món đắt nhất mà vẫn không vượt. Nếu nhiều món cùng giá thì lấy món, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Trong các món có giá không quá k chọn món giá cao nhất và ghi, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các giá 3 12 8 15 với 10 đồng thì chọn 8. Giúp Đạt tìm giá món được chọn và vị trí của món.",
  yeuCau: "In giá và vị trí của món đắt nhất có giá không quá k. Vị trí đếm từ 1. Nếu không có món nào thì in 0 0.",
  inputSpec: "Dòng 1 ghi số nguyên n — số món (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số tiền tối đa (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — giá từng món (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: giá rồi đến vị trí.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 2 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 2 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 15, "kmin": 2, "kmax": 30, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n10\n3 12 8 15\n", output: "8 3", explain: "Dữ liệu vào là 4 , 10 , 3 12 8 15. Làm đúng quy tắc với dữ liệu đã cho thì được 8 3. Kết quả cần in là 8 3." },
    { input: "4\n6\n1 9 4 6\n", output: "6 4", explain: "Dữ liệu vào là 4 , 6 , 1 9 4 6. Làm đúng quy tắc với dữ liệu đã cho thì được 6 4. Kết quả cần in là 6 4." },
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
  let m = 0;
  let v = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = 0;
    v = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]<=k)) {
        if ((a[i]>m)) {
          m = a[i];
          v = ((i)+(1));
        }
      }
      i = ((i)+(1));
    }
    return [m,v];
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
  dapAn: { python: "def solve(n, k, a):\n    m = 0\n    v = 0\n    i = 0\n    while i < n:\n        if a[i] <= k:\n            if a[i] > m:\n                m = a[i]\n                v = i + 1\n        i = i + 1\n    return (m, v)\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)" },
  starter: "def solve(n, k, a):\n    return [0]\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)",
  idea: "Giữ giá lớn nhất không vượt k và vị trí đầu của nó.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xepdon",
  cat: "thamlam",
  level: "de",
  rank: 5,
  title: "XẾP THÙNG",
  tep: "XEPTHUNG",
  story: "Nhân dịp hội khỏe phù đổng, lớp 3/4 nhận một việc ở bến sông Hàn. Bạn Hương xung phong xếp gói vào thùng theo đúng thứ tự. Không được đảo thứ tự gói và không, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Bỏ gói vào thùng đang mở nếu còn chỗ hết chỗ thì mở thùng mới, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các gói 4 3 4 5 5 với thùng chứa 10. Cho biết số thùng cần mở.",
  yeuCau: "Xếp lần lượt các gói vào thùng sức chứa k. Hết chỗ thì mở thùng mới. Tính số thùng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số gói (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — sức chứa một thùng (6 ≤ k ≤ 1000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — khối lượng từng gói (1 ≤ mỗi số ≤ 5).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 6 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 5.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 6 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 5; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 6 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 5.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 6 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 5", limit: {"nmin": 2, "nmax": 12, "kmin": 6, "kmax": 20, "amin": 1, "amax": 5} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 6 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 5", limit: {"nmin": 2, "nmax": 100000, "kmin": 6, "kmax": 1000, "amin": 1, "amax": 5} }
  ],
  examples: [
    { input: "5\n10\n4 3 4 5 5\n", output: "3", explain: "Dữ liệu vào là 5 , 10 , 4 3 4 5 5. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n8\n3 3 3 5\n", output: "2", explain: "Dữ liệu vào là 4 , 8 , 3 3 3 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let con = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 1;
    con = k;
    i = 0;
    while ((i<n)) {
      if ((a[i]<=con)) {
        con = ((con)-(a[i]));
      } else {
        d = ((d)+(1));
        con = ((k)-(a[i]));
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
  dapAn: { python: "def solve(n, k, a):\n    d = 1\n    con = k\n    i = 0\n    while i < n:\n        if a[i] <= con:\n            con = con - a[i]\n        else:\n            d = d + 1\n            con = k - a[i]\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Next-fit: mở thùng mới khi gói không còn vừa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vochai",
  cat: "thamlam",
  level: "de",
  rank: 6,
  title: "VỎ CHAI",
  tep: "VOCHAI",
  story: "Sáng nay gần cầu Rồng thoang thoảng mùi giấy mới. Nam mở vở, cùng lớp 4/2 tính số chai uống được khi đổi vỏ. Cứ 3 vỏ đổi được 1 chai, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Uống hết số chai đang có đổi mỗi 3 vỏ lấy 1 chai rồi uống, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ mua 9 chai thì uống tất cả 13 chai sau khi đổi. Viết kết quả của tổng số chai đã uống.",
  yeuCau: "Bắt đầu có n chai. Cứ đủ 3 vỏ thì đổi 1 chai mới. Tính tổng số chai uống được.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số chai mua lúc đầu (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40", limit: {"nmin": 2, "nmax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "9\n", output: "13", explain: "Dữ liệu vào là 9. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
    { input: "7\n", output: "10", explain: "Dữ liệu vào là 7. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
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
  let uong = 0;
  let vo = 0;
  let moi = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    uong = n;
    vo = n;
    while ((vo>=3)) {
      moi = Math.floor((vo)/(3));
      uong = ((uong)+(moi));
      vo = ((((vo)%(3)))+(moi));
    }
    return uong;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    uong = n\n    vo = n\n    while vo >= 3:\n        moi = vo // 3\n        uong = uong + moi\n        vo = vo % 3 + moi\n    return uong\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đổi vỏ thành chai cho đến khi còn dưới 3 vỏ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "khuyenmai",
  cat: "thamlam",
  level: "tb",
  rank: 4,
  title: "MUA BA GIẢM",
  tep: "MUABAGIAM",
  story: "Cô giáo kéo bảng ở bãi biển Mỹ Khê và gọi Vy. lớp 4/5 im lặng để nghe cách tính tiền khi mỗi món thứ ba theo. Xếp món đắt trước rồi miễn các vị, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Xếp giá từ cao xuống thấp cộng mọi món trừ món đứng ở vị trí, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các giá 5 1 4 2 xếp thành 5 4 2 1. Tìm giúp tổ số tiền phải trả.",
  yeuCau: "Xếp giá giảm dần. Miễn tiền các món ở vị trí 3, 6, 9, ... Tính số tiền các món còn lại.",
  inputSpec: "Dòng 1 ghi số nguyên n — số món (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — giá từng món (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n5 1 4 2\n", output: "10", explain: "Dữ liệu vào là 4 , 5 1 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
    { input: "5\n6 3 3 1 8\n", output: "18", explain: "Dữ liệu vào là 5 , 6 3 3 1 8. Làm đúng quy tắc với dữ liệu đã cho thì được 18. Kết quả cần in là 18." },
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
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      m = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((a[j]>a[m])) {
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
    s = 0;
    i = 0;
    while ((i<n)) {
      if ((((((i)+(1)))%(3))!==0)) {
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] > a[m]:\n                m = j\n            j = j + 1\n        a[i], a[m] = (a[m], a[i])\n        i = i + 1\n    s = 0\n    i = 0\n    while i < n:\n        if (i + 1) % 3 != 0:\n            s = s + a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Sắp giảm dần rồi bỏ vị trí chia hết cho 3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "catkeo",
  cat: "thamlam",
  level: "tb",
  rank: 5,
  title: "ĂN KẸO",
  tep: "ANKEO",
  story: "Sau tiết chào cờ, lớp 5/1 kéo ra chợ Hàn buổi sớm. Phong cầm phấn, bắt đầu cộng số kẹo ăn mỗi ngày. Ngày sau ăn ít hơn ngày trước đúng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng n rồi n bớt một rồi tiếp tục cho đến trước khi còn 1, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bắt đầu 5 thì cộng 5 với 4 với 3 với 2. Báo lại cho cô tổng số kẹo đã ăn.",
  yeuCau: "Ngày đầu ăn n viên, mỗi ngày sau ăn ít hơn một viên, dừng khi còn đúng 1 viên chưa ăn. Tính tổng đã ăn.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số kẹo trong ngày đầu (3 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 40; 60% số test còn lại ứng với 3 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 40", limit: {"nmin": 3, "nmax": 40} },
    { percent: 60, note: "3 ≤ n ≤ 1000000", limit: {"nmin": 3, "nmax": 1000000} }
  ],
  examples: [
    { input: "5\n", output: "14", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được 14. Kết quả cần in là 14." },
    { input: "8\n", output: "35", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 35. Kết quả cần in là 35." },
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
    while ((n>1)) {
      s = ((s)+(n));
      n = ((n)-(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = 0\n    while n > 1:\n        s = s + n\n        n = n - 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng từ n xuống 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongxong",
  cat: "thamlam",
  level: "tb",
  rank: 6,
  title: "XONG VIỆC",
  tep: "XONGVIEC",
  story: "Quỳnh đến bảo tàng Điêu khắc Chăm từ sớm, xếp sẵn đồ dùng. Khi lớp 5/2 vào đủ, cả nhóm làm việc ngắn trước và cộng thời điểm. Một người làm lần lượt hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Làm việc ngắn trước thời điểm xong việc là tổng thời gian các việc đã, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các việc 4 1 3 làm theo thứ tự 1 3 4. Lập kết quả cho tổng thời điểm hoàn thành.",
  yeuCau: "Làm các việc theo thời gian tăng dần. Tính tổng thời điểm hoàn thành của mọi việc.",
  inputSpec: "Dòng 1 ghi số nguyên n — số việc (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — thời gian làm từng việc (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 10; 1 ≤ mỗi số ≤ 15; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 10; 1 ≤ mỗi số ≤ 15", limit: {"nmin": 2, "nmax": 10, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "3\n4 1 3\n", output: "13", explain: "Dữ liệu vào là 3 , 4 1 3. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
    { input: "3\n5 2 2\n", output: "15", explain: "Dữ liệu vào là 3 , 5 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 15. Kết quả cần in là 15." },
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
  let s = 0;
  let t = 0;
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
    s = 0;
    t = 0;
    i = 0;
    while ((i<n)) {
      t = ((t)+(a[i]));
      s = ((s)+(t));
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        a[i], a[m] = (a[m], a[i])\n        i = i + 1\n    s = 0\n    t = 0\n    i = 0\n    while i < n:\n        t = t + a[i]\n        s = s + t\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Sắp tăng rồi cộng các tổng tiền tố.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xephop",
  cat: "thamlam",
  level: "nc",
  rank: 3,
  title: "XẾP HỘP",
  tep: "XEPHOP",
  story: "Trên bàn ở bán đảo Sơn Trà có một tờ giấy ghi quy tắc. Bảo đọc to cho lớp 5/3 rồi cùng xếp món vào ít hộp nhất theo cách. Món nặng được xét trước và mỗi món, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Xét món nặng trước bỏ vào hộp đầu tiên còn đủ chỗ không hộp nào, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bốn món nặng 5 với hộp chứa 10 thì cần 2 hộp. Xác định giúp các bạn số hộp cần dùng.",
  yeuCau: "Xếp các món vào hộp sức chứa k: món nặng trước, mỗi món vào hộp đầu tiên còn chỗ. Tính số hộp.",
  inputSpec: "Dòng 1 ghi số nguyên n — số món (2 ≤ n ≤ 100). Dòng 2 ghi số nguyên k — sức chứa một hộp (6 ≤ k ≤ 100). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — khối lượng từng món (1 ≤ mỗi số ≤ 5).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100; 6 ≤ k ≤ 100; 1 ≤ mỗi số ≤ 5.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 10; 6 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 5; 60% số test còn lại ứng với 2 ≤ n ≤ 100; 6 ≤ k ≤ 100; 1 ≤ mỗi số ≤ 5.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 10; 6 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 5", limit: {"nmin": 2, "nmax": 10, "kmin": 6, "kmax": 20, "amin": 1, "amax": 5} },
    { percent: 60, note: "2 ≤ n ≤ 100; 6 ≤ k ≤ 100; 1 ≤ mỗi số ≤ 5", limit: {"nmin": 2, "nmax": 100, "kmin": 6, "kmax": 100, "amin": 1, "amax": 5} }
  ],
  examples: [
    { input: "4\n10\n5 5 5 5\n", output: "2", explain: "Dữ liệu vào là 4 , 10 , 5 5 5 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n8\n5 4 4 3 3\n", output: "3", explain: "Dữ liệu vào là 5 , 8 , 5 4 4 3 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let hop = 0;
  let da = 0;
  let h = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      m = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((a[j]>a[m])) {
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
    hop = [];
    i = 0;
    while ((i<n)) {
      da = 0;
      h = 0;
      while ((h<(hop).length)) {
        if ((((hop[h])+(a[i]))<=k)) {
          hop[h] = ((hop[h])+(a[i]));
          da = 1;
          break;
        }
        h = ((h)+(1));
      }
      if ((da===0)) {
        hop.push(a[i]);
      }
      i = ((i)+(1));
    }
    return (hop).length;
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
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] > a[m]:\n                m = j\n            j = j + 1\n        a[i], a[m] = (a[m], a[i])\n        i = i + 1\n    hop = []\n    i = 0\n    while i < n:\n        da = 0\n        h = 0\n        while h < len(hop):\n            if hop[h] + a[i] <= k:\n                hop[h] = hop[h] + a[i]\n                da = 1\n                break\n            h = h + 1\n        if da == 0:\n            hop.append(a[i])\n        i = i + 1\n    return len(hop)\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "First-fit giảm dần.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nhaydung",
  cat: "thamlam",
  level: "nc",
  rank: 4,
  title: "NHẢY ĐÚNG Ô",
  tep: "NHAYDUNG",
  story: "Buổi sinh hoạt ở chân núi Ngũ Hành Sơn vừa kết thúc. tổ trực nhật ở lại, nhờ Trang nhảy theo số ghi trên ô. Mỗi ô ghi số bước phải nhảy, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đang ở một ô thì nhảy đúng số ô ghi trên đó đếm số lần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các ô 1 1 1 thì nhảy hai lần là tới ô. Đưa ra số lần nhảy.",
  yeuCau: "Từ ô đầu, mỗi lần nhảy đúng a[i] ô. Đếm số lần nhảy đến khi ra khỏi đoạn đứng trước ô cuối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ô (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — độ dài bước ghi trên từng ô (1 ≤ mỗi số ≤ 10).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 4; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 4", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 4} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10} }
  ],
  examples: [
    { input: "3\n1 1 1\n", output: "2", explain: "Dữ liệu vào là 3 , 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n2 3 1 1 1\n", output: "3", explain: "Dữ liệu vào là 5 , 2 3 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    d = 0;
    while ((i<((n)-(1)))) {
      i = ((i)+(a[i]));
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
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    i = 0\n    d = 0\n    while i < n - 1:\n        i = i + a[i]\n        d = d + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Nhảy i = i + a[i] cho đến hết.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demduong",
  cat: "luoi",
  level: "de",
  rank: 4,
  title: "Ô CÓ SỐ",
  tep: "OCOSO",
  story: "Gió nhẹ ngoài công viên 29 tháng 3. Huy trải các mảnh giấy xuống đất và đội sao đỏ cùng đếm ô có ghi số lớn hơn 0. Ô ghi 0 là ô trống và không, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Đi hết các ô ô nào lớn hơn 0 thì đếm thêm một, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ bảng có các số dương 1 2 3 4 và 5 nên. Hãy tính số ô lớn hơn 0.",
  yeuCau: "Đếm số ô có giá trị lớn hơn 0.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 100). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 100). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9} },
    { percent: 60, note: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 0 2\n0 3 0\n4 0 5\n", output: "5", explain: "Dữ liệu vào là 3 , 3 , 1 0 2 , 0 3 0 , 4 0 5. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "3\n3\n2 0 0\n0 0 1\n3 4 0\n", output: "4", explain: "Dữ liệu vào là 3 , 3 , 2 0 0 , 0 0 1 , 3 4 0. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
        if ((g[i][j]>0)) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if g[i][j] > 0:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm ô dương.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cotmax",
  cat: "luoi",
  level: "de",
  rank: 5,
  title: "CỘT ĐẬM",
  tep: "COTDAM",
  story: "Trong nhà thiếu nhi quận, tiếng cười còn vang. Ngọc vỗ tay ra hiệu, câu lạc bộ tin học bắt đầu tìm tổng lớn nhất của một cột. Mỗi cột được cộng từ trên xuống dưới, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Cộng các ô trong từng cột rồi giữ tổng cột lớn nhất, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ ba cột có tổng 6 5 và 3 nên kết quả. Các bạn cần tìm tổng lớn nhất của một cột.",
  yeuCau: "Tính tổng từng cột và in tổng lớn nhất.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 100). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 100). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9} },
    { percent: 60, note: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000", limit: {"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000} }
  ],
  examples: [
    { input: "3\n3\n1 4 1\n2 0 1\n3 1 1\n", output: "6", explain: "Dữ liệu vào là 3 , 3 , 1 4 1 , 2 0 1 , 3 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "3\n3\n2 1 5\n0 1 6\n1 0 7\n", output: "18", explain: "Dữ liệu vào là 3 , 3 , 2 1 5 , 0 1 6 , 1 0 7. Làm đúng quy tắc với dữ liệu đã cho thì được 18. Kết quả cần in là 18." },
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
  let j = 0;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = 0;
    j = 0;
    while ((j<c)) {
      s = 0;
      i = 0;
      while ((i<r)) {
        s = ((s)+(g[i][j]));
        i = ((i)+(1));
      }
      if ((j===0)) {
        m = s;
      } else if ((s>m)) {
        m = s;
      }
      j = ((j)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    m = 0\n    j = 0\n    while j < c:\n        s = 0\n        i = 0\n        while i < r:\n            s = s + g[i][j]\n            i = i + 1\n        if j == 0:\n            m = s\n        elif s > m:\n            m = s\n        j = j + 1\n    return m\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng theo cột rồi lấy max.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "haicheo",
  cat: "luoi",
  level: "de",
  rank: 6,
  title: "HAI ĐƯỜNG CHÉO",
  tep: "HAICHEO",
  story: "Thầy tổng phụ trách ghé câu lạc bộ cờ vua đúng lúc lớp 3/1 đang rối. Thầy nhờ Long cộng đường chéo chính và đường chéo phụ. Nếu bảng không vuông thì chỉ lấy đoạn, rồi cả lớp đọc nhẩm lại một lần nữa cho từng điều kiện nằm đúng chỗ của nó. Cộng các ô có hai chỉ số bằng nhau và cộng các ô đi, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ bảng 1 đến 9 có hai đường chéo đều bằng 15. Cô nhờ cả lớp xác định tổng chéo chính và tổng chéo phụ.",
  yeuCau: "In tổng đường chéo chính và tổng đường chéo phụ, theo số cột của bảng.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 100). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 100). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra hai số trên một dòng: tổng chéo chính rồi đến tổng chéo phụ.",
  gioiHan: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9} },
    { percent: 60, note: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000", limit: {"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "15 15", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 15 15. Kết quả cần in là 15 15." },
    { input: "3\n3\n1 2 4\n0 3 1\n5 1 2\n", output: "6 12", explain: "Dữ liệu vào là 3 , 3 , 1 2 4 , 0 3 1 , 5 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 6 12. Kết quả cần in là 6 12." },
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
  let s1 = 0;
  let s2 = 0;
  let i = 0;
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s1 = 0;
    s2 = 0;
    i = 0;
    m = r;
    if ((c<m)) {
      m = c;
    }
    while ((i<m)) {
      s1 = ((s1)+(g[i][i]));
      s2 = ((s2)+(g[i][((((c)-(1)))-(i))]));
      i = ((i)+(1));
    }
    return [s1,s2];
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
  dapAn: { python: "def solve(r, c, g):\n    s1 = 0\n    s2 = 0\n    i = 0\n    m = r\n    if c < m:\n        m = c\n    while i < m:\n        s1 = s1 + g[i][i]\n        s2 = s2 + g[i][c - 1 - i]\n        i = i + 1\n    return (s1, s2)\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)" },
  starter: "def solve(r, c, g):\n    return [0]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)",
  idea: "Cộng g[i][i] và g[i][c-1-i].",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demhang",
  cat: "luoi",
  level: "tb",
  rank: 4,
  title: "HÀNG TĂNG",
  tep: "HANGTANG",
  story: "Cuối buổi ở phòng âm nhạc, lớp 3/4 còn một việc chưa xong. Mai ngồi xuống và đếm hàng tăng nghiêm từ trái sang phải. Mỗi ô phải lớn hơn ô đứng ngay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Một hàng được đếm khi mọi ô sau đều lớn hơn ô liền trước, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ hai hàng 1 2 3 và 4 5 6 tăng hàng 1. In ra số hàng tăng nghiêm.",
  yeuCau: "Đếm số hàng mà mỗi ô lớn hơn ô ngay bên trái nó.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 100). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 100). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9} },
    { percent: 60, note: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n1 1 2\n4 5 6\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 1 1 2 , 4 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n3\n1 3 2\n2 4 8\n1 2 2\n", output: "1", explain: "Dữ liệu vào là 3 , 3 , 1 3 2 , 2 4 8 , 1 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
        if ((g[i][j]<=g[i][((j)-(1))])) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        ok = 1\n        j = 1\n        while j < c:\n            if g[i][j] <= g[i][j - 1]:\n                ok = 0\n            j = j + 1\n        d = d + ok\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm hàng tăng chặt.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "omaxhang",
  cat: "luoi",
  level: "tb",
  rank: 5,
  title: "Ô BẰNG ĐỈNH HÀNG",
  tep: "DINHHANG",
  story: "lớp 4/2 tổ chức trò chơi nhỏ tại xưởng gấp giấy. Phần của Khôi là đếm ô bằng số lớn nhất trên chính. Mỗi hàng có một mốc riêng hôm nay, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Với từng hàng tìm số lớn nhất rồi đếm mọi ô của hàng bằng số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ hàng 1 2 9 có một ô bằng 9 hàng 1 1. Giúp Khôi tìm số ô bằng đỉnh của hàng.",
  yeuCau: "Đếm số ô bằng giá trị lớn nhất trên hàng chứa ô đó.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 80). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 80). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 0 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 0 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9} },
    { percent: 60, note: "2 ≤ r ≤ 80; 2 ≤ c ≤ 80; 0 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 80, "cmin": 2, "cmax": 80, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 2 9\n1 1 1\n3 0 3\n", output: "6", explain: "Dữ liệu vào là 3 , 3 , 1 2 9 , 1 1 1 , 3 0 3. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "3\n3\n1 3 3\n2 2 1\n4 0 5\n", output: "5", explain: "Dữ liệu vào là 3 , 3 , 1 3 3 , 2 2 1 , 4 0 5. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let m = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<r)) {
      m = g[i][0];
      j = 1;
      while ((j<c)) {
        if ((g[i][j]>m)) {
          m = g[i][j];
        }
        j = ((j)+(1));
      }
      j = 0;
      while ((j<c)) {
        if ((g[i][j]===m)) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        m = g[i][0]\n        j = 1\n        while j < c:\n            if g[i][j] > m:\n                m = g[i][j]\n            j = j + 1\n        j = 0\n        while j < c:\n            if g[i][j] == m:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Với mỗi hàng, đếm ô bằng max hàng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "banco",
  cat: "luoi",
  level: "tb",
  rank: 6,
  title: "Ô ĐEN",
  tep: "ODEN",
  story: "Một hộp đồ được chuyển tới vườn cây của trường. Na mở nắp, mời lớp 4/5 cùng cộng các ô có tổng hai chỉ số. Chỉ số hàng và cột đều đếm, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Cộng ô khi chỉ số hàng cộng chỉ số cột chia hết cho 2, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ các ô 1 3 5 7 và 9 cộng được 25. Cho biết tổng các ô ở vị trí chẵn.",
  yeuCau: "Tính tổng các ô mà chỉ số hàng cộng chỉ số cột là số chẵn. Chỉ số bắt đầu từ 0.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 100). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 100). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9} },
    { percent: 60, note: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000", limit: {"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "25", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 25. Kết quả cần in là 25." },
    { input: "3\n3\n1 0 2\n3 4 0\n5 1 6\n", output: "18", explain: "Dữ liệu vào là 3 , 3 , 1 0 2 , 3 4 0 , 5 1 6. Làm đúng quy tắc với dữ liệu đã cho thì được 18. Kết quả cần in là 18." },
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
        if ((((((i)+(j)))%(2))===0)) {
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
  dapAn: { python: "def solve(r, c, g):\n    s = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if (i + j) % 2 == 0:\n                s = s + g[i][j]\n            j = j + 1\n        i = i + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng ô có i+j chẵn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vienmax",
  cat: "luoi",
  level: "nc",
  rank: 3,
  title: "VIỀN LỚN",
  tep: "VIENLON",
  story: "Trên sân khấu ao cá phía sau, lớp 5/1 đang tập một tiết mục. Dũng phụ trách tìm số lớn nhất nằm trên viền bảng. Ô ở giữa hôm nay của lớp, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Chỉ xét ô ở hàng đầu hàng cuối cột đầu hoặc cột cuối rồi giữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ viền của bảng có số lớn nhất là 8 ô 9 nằm. Viết kết quả của số lớn nhất trên viền.",
  yeuCau: "Tìm giá trị lớn nhất trong các ô thuộc hàng đầu, hàng cuối, cột đầu hoặc cột cuối.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 100). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 100). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 9", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 9} },
    { percent: 60, note: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 9 5\n6 7 8\n", output: "8", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 9 5 , 6 7 8. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
    { input: "3\n4\n2 2 2 6\n1 8 1 1\n3 3 3 4\n", output: "6", explain: "Dữ liệu vào là 3 , 4 , 2 2 2 6 , 1 8 1 1 , 3 3 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
        if ((((i===0)) || ((i===((r)-(1)))) || ((j===0)) || ((j===((c)-(1)))))) {
          if ((g[i][j]>m)) {
            m = g[i][j];
          }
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
  dapAn: { python: "def solve(r, c, g):\n    m = g[0][0]\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if i == 0 or i == r - 1 or j == 0 or (j == c - 1):\n                if g[i][j] > m:\n                    m = g[i][j]\n            j = j + 1\n        i = i + 1\n    return m\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Max trên biên.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechcheo",
  cat: "luoi",
  level: "nc",
  rank: 4,
  title: "LỆCH CHÉO",
  tep: "LECHCHEO",
  story: "Mưa lất phất ngoài cửa, lớp 5/2 ở lại khu trại hè. Thảo đề nghị cả lớp tính độ lệch giữa hai đường chéo. Độ lệch là hiệu của tổng lớn hơn, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Cộng hai đường chéo rồi lấy tổng lớn trừ tổng nhỏ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hai đường chéo bằng 6 và 12 nên lệch nhau 6. Tìm giúp tổ độ lệch hai đường chéo.",
  yeuCau: "Tính hiệu không âm giữa tổng đường chéo chính và tổng đường chéo phụ.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 100). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 100). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 9", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 9} },
    { percent: 60, note: "2 ≤ r ≤ 100; 2 ≤ c ≤ 100; 0 ≤ mỗi ô ≤ 1000", limit: {"rmin": 2, "rmax": 100, "cmin": 2, "cmax": 100, "amin": 0, "amax": 1000} }
  ],
  examples: [
    { input: "3\n3\n1 2 4\n0 3 1\n5 1 2\n", output: "6", explain: "Dữ liệu vào là 3 , 3 , 1 2 4 , 0 3 1 , 5 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "3\n3\n2 0 1\n3 5 1\n4 2 6\n", output: "3", explain: "Dữ liệu vào là 3 , 3 , 2 0 1 , 3 5 1 , 4 2 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let s1 = 0;
  let s2 = 0;
  let i = 0;
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s1 = 0;
    s2 = 0;
    i = 0;
    m = r;
    if ((c<m)) {
      m = c;
    }
    while ((i<m)) {
      s1 = ((s1)+(g[i][i]));
      s2 = ((s2)+(g[i][((((c)-(1)))-(i))]));
      i = ((i)+(1));
    }
    if ((s1>=s2)) {
      return ((s1)-(s2));
    }
    return ((s2)-(s1));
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
  dapAn: { python: "def solve(r, c, g):\n    s1 = 0\n    s2 = 0\n    i = 0\n    m = r\n    if c < m:\n        m = c\n    while i < m:\n        s1 = s1 + g[i][i]\n        s2 = s2 + g[i][c - 1 - i]\n        i = i + 1\n    if s1 >= s2:\n        return s1 - s2\n    return s2 - s1\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Trị tuyệt đối của hiệu hai đường chéo.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demnho",
  cat: "sapxep",
  level: "de",
  rank: 4,
  title: "NHỎ HƠN K",
  tep: "NHOHONK",
  story: "Sáng thứ bảy, xe buýt đưa đón đông hơn thường lệ. Phúc cùng lớp 5/3 đang đếm số phần tử nhỏ hơn k. Phần tử bằng k không được đếm, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi hết dãy gặp số nhỏ hơn k thì đếm thêm một, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 1 5 3 8 với k bằng 5 thì 1. Báo lại cho cô số phần tử nhỏ hơn k.",
  yeuCau: "Đếm số phần tử nhỏ hơn k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — mốc so sánh (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "kmin": 2, "kmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n5\n1 5 3 8\n", output: "2", explain: "Dữ liệu vào là 4 , 5 , 1 5 3 8. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n4\n1 2 3 4 9\n", output: "3", explain: "Dữ liệu vào là 5 , 4 , 1 2 3 4 9. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      if ((a[i]<k)) {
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
  dapAn: { python: "def solve(n, k, a):\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] < k:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đếm a[i] < k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vitrimax",
  cat: "sapxep",
  level: "de",
  rank: 5,
  title: "VỊ TRÍ LỚN",
  tep: "VITRILON",
  story: "Nhân dịp giờ sinh hoạt sao, tổ trực nhật nhận một việc ở phòng tập nấu ăn. Bạn Giang xung phong tìm số lớn nhất và vị trí đầu. Nếu có nhiều số cùng lớn thì lấy, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đi từ trái sang phải nhớ số lớn hơn số đang nhớ và vị trí, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 2 4 có số lớn 4 đứng đầu ở. Lập kết quả cho số lớn nhất và vị trí của nó.",
  yeuCau: "In số lớn nhất và vị trí đầu tiên của nó, vị trí đếm từ 1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: giá trị lớn nhất rồi đến vị trí.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 4 2 4\n", output: "4 2", explain: "Dữ liệu vào là 4 , 1 4 2 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4 2. Kết quả cần in là 4 2." },
    { input: "4\n3 1 9 2\n", output: "9 3", explain: "Dữ liệu vào là 4 , 3 1 9 2. Làm đúng quy tắc với dữ liệu đã cho thì được 9 3. Kết quả cần in là 9 3." },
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
    m = 0;
    i = 1;
    while ((i<n)) {
      if ((a[i]>a[m])) {
        m = i;
      }
      i = ((i)+(1));
    }
    return [a[m],((m)+(1))];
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
  dapAn: { python: "def solve(n, a):\n    m = 0\n    i = 1\n    while i < n:\n        if a[i] > a[m]:\n            m = i\n        i = i + 1\n    return (a[m], m + 1)\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Giữ chỉ số của phần tử lớn nhất đầu tiên.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giamdan",
  cat: "sapxep",
  level: "de",
  rank: 6,
  title: "XẾP GIẢM",
  tep: "XEPGIAM",
  story: "Sáng nay hội chợ sách thoang thoảng mùi giấy mới. Hiếu mở vở, cùng đội sao đỏ xếp dãy từ lớn xuống nhỏ. Dãy gốc được chép ra rồi mới đổi, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Lần lượt chọn số lớn nhất trong phần còn lại và đưa lên trước, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 1 4 2 xếp lại thành 4 2 1. Xác định giúp các bạn dãy xếp giảm dần.",
  yeuCau: "In dãy sau khi xếp các số từ lớn đến nhỏ.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n1 4 2\n", output: "4 2 1", explain: "Dữ liệu vào là 3 , 1 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 4 2 1. Kết quả cần in là 4 2 1." },
    { input: "4\n3 1 5 2\n", output: "5 3 2 1", explain: "Dữ liệu vào là 4 , 3 1 5 2. Làm đúng quy tắc với dữ liệu đã cho thì được 5 3 2 1. Kết quả cần in là 5 3 2 1." },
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
  let m = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 0;
    while ((i<n)) {
      b.push(a[i]);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      m = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((b[j]>b[m])) {
          m = j;
        }
        j = ((j)+(1));
      }
      var __t3_0 = b[m];
      var __t3_1 = b[i];
      b[i] = __t3_0;
      b[m] = __t3_1;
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] > b[m]:\n                m = j\n            j = j + 1\n        b[i], b[m] = (b[m], b[i])\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Sắp chọn theo chiều giảm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "trungvi",
  cat: "sapxep",
  level: "tb",
  rank: 4,
  title: "SỐ GIỮA",
  tep: "SOGIUA",
  story: "Cô giáo kéo bảng ở sân hội khỏe và gọi Ly. câu lạc bộ tin học im lặng để nghe cách tìm số đứng giữa sau khi xếp tăng. Với số phần tử lẻ thì lấy đúng, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Xếp tăng dần rồi lấy số ở vị trí (n trừ 1) chia 2 vị, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 3 xếp thành 1 3 4 nên số giữa. Đưa ra số đứng giữa của dãy đã xếp.",
  yeuCau: "Xếp dãy tăng dần và in phần tử ở vị trí (n - 1) chia nguyên cho 2, đếm từ 0.",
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
    { input: "3\n4 1 3\n", output: "3", explain: "Dữ liệu vào là 3 , 4 1 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "5\n8 2 5 1 6\n", output: "5", explain: "Dữ liệu vào là 5 , 8 2 5 1 6. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let m = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 0;
    while ((i<n)) {
      b.push(a[i]);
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
      var __t3_0 = b[m];
      var __t3_1 = b[i];
      b[i] = __t3_0;
      b[m] = __t3_1;
      i = ((i)+(1));
    }
    return b[Math.floor((((n)-(1)))/(2))];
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] < b[m]:\n                m = j\n            j = j + 1\n        b[i], b[m] = (b[m], b[i])\n        i = i + 1\n    return b[(n - 1) // 2]\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Sắp tăng rồi lấy phần tử giữa trái.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chendem",
  cat: "sapxep",
  level: "tb",
  rank: 5,
  title: "ĐẾM KHI CHÈN",
  tep: "DEMCHEN",
  story: "Sau tiết chào cờ, lớp 3/1 kéo ra lễ khai giảng. Sơn cầm phấn, bắt đầu đếm số lần đổi chỗ khi đưa từng. Mỗi số được đẩy lùi chừng nào còn, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Lần lượt lấy từng số đổi với số đứng trước nếu nhỏ hơn và đếm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 1 2 đổi hai lần thì thành dãy tăng. Hãy tính số lần đổi chỗ.",
  yeuCau: "Đếm số lần đổi hai phần tử liền kề khi chèn từng phần tử vào phần đã xếp phía trước.",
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
    { input: "3\n3 1 2\n", output: "2", explain: "Dữ liệu vào là 3 , 3 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n4 3 2 1\n", output: "6", explain: "Dữ liệu vào là 4 , 4 3 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((i<n)) {
      j = i;
      while ((j>0)) {
        if ((a[j]<a[((j)-(1))])) {
          t = a[j];
          a[j] = a[((j)-(1))];
          a[((j)-(1))] = t;
          d = ((d)+(1));
          j = ((j)-(1));
        } else {
          j = 0;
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 1\n    while i < n:\n        j = i\n        while j > 0:\n            if a[j] < a[j - 1]:\n                t = a[j]\n                a[j] = a[j - 1]\n                a[j - 1] = t\n                d = d + 1\n                j = j - 1\n            else:\n                j = 0\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đếm đổi chỗ của sắp xếp chèn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giatri",
  cat: "sapxep",
  level: "tb",
  rank: 6,
  title: "NẰM GIỮA",
  tep: "NAMGIUA",
  story: "Trâm đến đêm Trung thu xóm từ sớm, xếp sẵn đồ dùng. Khi lớp 3/4 vào đủ, cả nhóm đếm số nằm chặt giữa số nhỏ nhất. Chính số nhỏ nhất và số lớn nhất, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Tìm số nhỏ nhất và số lớn nhất rồi đếm số lớn hơn số nhỏ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 5 3 có nhỏ nhất 1 và lớn nhất. Các bạn cần tìm số phần tử nằm giữa min và max.",
  yeuCau: "Đếm số phần tử lớn hơn phần tử nhỏ nhất và nhỏ hơn phần tử lớn nhất.",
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
    { input: "4\n1 3 5 3\n", output: "2", explain: "Dữ liệu vào là 4 , 1 3 5 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n2 8 4 9 1\n", output: "3", explain: "Dữ liệu vào là 5 , 2 8 4 9 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let i = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    lo = a[0];
    hi = a[0];
    i = 1;
    while ((i<n)) {
      if ((a[i]<lo)) {
        lo = a[i];
      }
      if ((a[i]>hi)) {
        hi = a[i];
      }
      i = ((i)+(1));
    }
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]>lo)) {
        if ((a[i]<hi)) {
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
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    lo = a[0]\n    hi = a[0]\n    i = 1\n    while i < n:\n        if a[i] < lo:\n            lo = a[i]\n        if a[i] > hi:\n            hi = a[i]\n        i = i + 1\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] > lo:\n            if a[i] < hi:\n                d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đếm giá trị trong khoảng mở (min, max).",
  choAm: false
});

SoanDe.dangKyBai({
  id: "timnp",
  cat: "sapxep",
  level: "nc",
  rank: 3,
  title: "TÌM SAU KHI XẾP",
  tep: "TIMXEP",
  story: "Trên bàn ở nhà văn hóa phường có một tờ giấy ghi quy tắc. cô Hoa đọc to cho lớp 4/2 rồi cùng xếp dãy tăng dần rồi tìm vị trí. Vị trí đếm từ 1 trên dãy đã, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Xếp tăng dần rồi mỗi lần nhìn ô giữa: nhỏ hơn k thì tìm nửa, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 3 xếp thành 1 3 4 số 3 đứng. Cô nhờ cả lớp xác định vị trí của k sau khi xếp, hoặc -1.",
  yeuCau: "Xếp dãy tăng dần rồi tìm vị trí của k, đếm từ 1. Nếu không có thì in -1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi số nguyên k — số cần tìm (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 20, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n4 1 3\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 4 1 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n8\n8 2 5 1\n", output: "4", explain: "Dữ liệu vào là 4 , 8 , 8 2 5 1. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let b = 0;
  let i = 0;
  let m = 0;
  let j = 0;
  let lo = 0;
  let hi = 0;
  let mid = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 0;
    while ((i<n)) {
      b.push(a[i]);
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
      var __t3_0 = b[m];
      var __t3_1 = b[i];
      b[i] = __t3_0;
      b[m] = __t3_1;
      i = ((i)+(1));
    }
    lo = 0;
    hi = ((n)-(1));
    while ((lo<=hi)) {
      mid = Math.floor((((lo)+(hi)))/(2));
      if ((b[mid]===k)) {
        return ((mid)+(1));
      }
      if ((b[mid]<k)) {
        lo = ((mid)+(1));
      } else {
        hi = ((mid)-(1));
      }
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
  dapAn: { python: "def solve(n, k, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] < b[m]:\n                m = j\n            j = j + 1\n        b[i], b[m] = (b[m], b[i])\n        i = i + 1\n    lo = 0\n    hi = n - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if b[mid] == k:\n            return mid + 1\n        if b[mid] < k:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Sắp chọn rồi tìm nhị phân.",
  choAm: true
});

SoanDe.dangKyBai({
  id: "minphai",
  cat: "sapxep",
  level: "nc",
  rank: 4,
  title: "MỐC TỪ PHẢI",
  tep: "MOCPHAI",
  story: "Buổi sinh hoạt ở hiệu sách trên đường Hà Huy Tập vừa kết thúc. lớp 4/5 ở lại, nhờ thầy Nam đếm mốc nhỏ mới khi nhìn từ phải. Số cuối cùng luôn là một mốc, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đi từ cuối về đầu gặp số nhỏ hơn mọi số đã gặp ở bên, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 8 6 4 2 1 nhìn từ phải chỉ có mốc. In ra số mốc nhỏ khi quét từ phải.",
  yeuCau: "Đếm số phần tử nhỏ hơn mọi phần tử đứng bên phải nó, kể cả phần tử cuối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n8 6 4 2 1\n", output: "1", explain: "Dữ liệu vào là 5 , 8 6 4 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let m = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    m = a[((n)-(1))];
    i = ((n)-(1));
    while ((i>=0)) {
      if ((((i===((n)-(1)))) || ((a[i]<m)))) {
        m = a[i];
        d = ((d)+(1));
      }
      i = ((i)-(1));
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    m = a[n - 1]\n    i = n - 1\n    while i >= 0:\n        if i == n - 1 or a[i] < m:\n            m = a[i]\n            d = d + 1\n        i = i - 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Quét từ phải và đếm kỷ lục nhỏ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "diemso",
  cat: "trochoi",
  level: "de",
  rank: 4,
  title: "ĐIỂM BÓNG",
  tep: "DIEMBONG",
  story: "Gió nhẹ ngoài tiệm bánh gần trường. cô Lan trải các mảnh giấy xuống đất và lớp 5/1 cùng tính điểm khi trận thắng được cộng dồn. Trận thắng thứ nhất được 1 điểm, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng 1 2 3 cho đến hết số trận thắng sau đó cộng thêm số, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ thắng 4 và hòa 1 thì được 11 điểm. Giúp cô Lan tìm tổng điểm của đội.",
  yeuCau: "Trận thắng thứ i được i điểm. Mỗi trận hòa được 1 điểm. Tính tổng điểm.",
  inputSpec: "Dòng 1 ghi số nguyên w — số trận thắng (0 ≤ w ≤ 1000000). Dòng 2 ghi số nguyên d — số trận hòa (0 ≤ d ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ w ≤ 1000000; 0 ≤ d ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ w ≤ 12; 0 ≤ d ≤ 12; 60% số test còn lại ứng với 0 ≤ w ≤ 1000000; 0 ≤ d ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ w ≤ 12; 0 ≤ d ≤ 12", limit: {"wmin": 0, "wmax": 12, "dmin": 0, "dmax": 12} },
    { percent: 60, note: "0 ≤ w ≤ 1000000; 0 ≤ d ≤ 1000000", limit: {"wmin": 0, "wmax": 1000000, "dmin": 0, "dmax": 1000000} }
  ],
  examples: [
    { input: "4\n1\n", output: "11", explain: "Dữ liệu vào là 4 , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 11. Kết quả cần in là 11." },
    { input: "5\n2\n", output: "17", explain: "Dữ liệu vào là 5 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 17. Kết quả cần in là 17." },
  ],
  gen: function (rng, limit) {
  return {
    w: rng.int(limit.wmin, limit.wmax),
    d: rng.int(limit.dmin, limit.dmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.w, limit.wmin, limit.wmax) && SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax);
},
  format: function (obj) {
  return String(obj.w) + "\n" + String(obj.d);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    w: parseInt(lines[0], 10),
    d: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const w = o.w;
  const d = o.d;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = d;
    i = 1;
    while ((i<=w)) {
      s = ((s)+(i));
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ w: limit.wmin, d: limit.dmin }, { w: limit.wmax, d: limit.dmax }];
},
  dapAn: { python: "def solve(w, d):\n    s = d\n    i = 1\n    while i <= w:\n        s = s + i\n        i = i + 1\n    return s\n\nw = int(input())\nd = int(input())\nprint(solve(w, d))" },
  starter: "def solve(w, d):\n    return 0\n\nw = int(input())\nd = int(input())\nprint(solve(w, d))",
  idea: "Tổng 1 đến w rồi cộng d.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xucxac",
  cat: "trochoi",
  level: "de",
  rank: 5,
  title: "XÚC XẮC",
  tep: "XUCXAC",
  story: "Trong bưu điện nhỏ, tiếng cười còn vang. bác Tư vỗ tay ra hiệu, lớp 5/2 bắt đầu đếm số lần tung đến khi tổng điểm. Các mặt lần lượt là 1 hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Cộng mặt hiện tại vào tổng tăng số lần tung mặt kế tiếp tăng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đến tổng 10 thì các mặt 1 2 3 4 cộng đủ. Cho biết số lần tung.",
  yeuCau: "Cộng lần lượt các mặt 1, 2, 3, 4, 5, 6, 1, 2, ... Đếm số lần tung đến khi tổng không nhỏ hơn m.",
  inputSpec: "Dòng duy nhất ghi số nguyên m — tổng điểm cần đạt (2 ≤ m ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ m ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ m ≤ 40; 60% số test còn lại ứng với 2 ≤ m ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ m ≤ 40", limit: {"mmin": 2, "mmax": 40} },
    { percent: 60, note: "2 ≤ m ≤ 1000000", limit: {"mmin": 2, "mmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "4", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "3\n", output: "2", explain: "Dữ liệu vào là 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  return {
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    m: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const m = o.m;
  let s = 0;
  let d = 0;
  let f = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    d = 0;
    f = 1;
    while ((s<m)) {
      s = ((s)+(f));
      d = ((d)+(1));
      f = ((f)+(1));
      if ((f===7)) {
        f = 1;
      }
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ m: limit.mmin }, { m: limit.mmax }];
},
  dapAn: { python: "def solve(m):\n    s = 0\n    d = 0\n    f = 1\n    while s < m:\n        s = s + f\n        d = d + 1\n        f = f + 1\n        if f == 7:\n            f = 1\n    return d\n\nm = int(input())\nprint(solve(m))" },
  starter: "def solve(m):\n    return 0\n\nm = int(input())\nprint(solve(m))",
  idea: "Cộng mặt xoay vòng đến khi đủ m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doanso",
  cat: "trochoi",
  level: "de",
  rank: 6,
  title: "ĐOÁN SỐ",
  tep: "DOANSO",
  story: "Thầy tổng phụ trách ghé phòng y tế học đường đúng lúc lớp 5/3 đang rối. Thầy nhờ chú Hải đếm số lần đoán khi luôn đoán ở. Số bí mật nằm trong các số, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Mỗi lần đoán số ở giữa đoạn đang xét đoạn thu về phía còn chứa, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đoạn 1 đến 20 tìm số 3 thì cần 4 lần đoán. Viết kết quả của số lần đoán.",
  yeuCau: "Đếm số lần chọn số ở giữa đoạn để tìm đúng x trong các số từ 1 đến n.",
  inputSpec: "Dòng 1 ghi số nguyên n — cận trên của đoạn (10 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên x — số bí mật (1 ≤ x ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 1000000; 1 ≤ x ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 100; 1 ≤ x ≤ 100; 60% số test còn lại ứng với 10 ≤ n ≤ 1000000; 1 ≤ x ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 100; 1 ≤ x ≤ 100", limit: {"nmin": 10, "nmax": 100, "xmin": 1, "xmax": 100} },
    { percent: 60, note: "10 ≤ n ≤ 1000000; 1 ≤ x ≤ 1000000", limit: {"nmin": 10, "nmax": 1000000, "xmin": 1, "xmax": 1000000} }
  ],
  examples: [
    { input: "20\n3\n", output: "4", explain: "Dữ liệu vào là 20 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "30\n8\n", output: "5", explain: "Dữ liệu vào là 30 , 8. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var x = rng.int(1, n);
  return { n: n, x: x };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.x, 1, obj.n);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.x);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    x: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const x = o.x;
  let lo = 0;
  let hi = 0;
  let d = 0;
  let mid = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    lo = 1;
    hi = n;
    d = 0;
    while ((lo<=hi)) {
      mid = Math.floor((((lo)+(hi)))/(2));
      d = ((d)+(1));
      if ((mid===x)) {
        return d;
      }
      if ((mid<x)) {
        lo = ((mid)+(1));
      } else {
        hi = ((mid)-(1));
      }
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, x: limit.xmin }, { n: limit.nmax, x: limit.xmax }];
},
  dapAn: { python: "def solve(n, x):\n    lo = 1\n    hi = n\n    d = 0\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        d = d + 1\n        if mid == x:\n            return d\n        if mid < x:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return d\n\nn = int(input())\nx = int(input())\nprint(solve(n, x))" },
  starter: "def solve(n, x):\n    return 0\n\nn = int(input())\nx = int(input())\nprint(solve(n, x))",
  idea: "Đếm bước tìm nhị phân trên đoạn 1 đến n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "trudan",
  cat: "trochoi",
  level: "tb",
  rank: 4,
  title: "TRỪ DẦN",
  tep: "TRUDAN",
  story: "Cuối buổi ở vườn rau của lớp, tổ trực nhật còn một việc chưa xong. bà Năm ngồi xuống và đếm số lần trừ số nhỏ khỏi số. Mỗi lượt thay số lớn hơn bằng hiệu, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Khi cả hai còn dương lấy số lớn trừ số nhỏ và đếm một lượt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ cặp 15 và 25 phải trừ 4 lần thì một số về. Tìm giúp tổ số lần trừ.",
  yeuCau: "Lặp lại: trừ số nhỏ hơn khỏi số lớn hơn. Đếm số lần cho đến khi một số về 0.",
  inputSpec: "Dòng 1 ghi số nguyên a — số thứ nhất (2 ≤ a ≤ 1000000). Dòng 2 ghi số nguyên b — số thứ hai (2 ≤ b ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 40; 2 ≤ b ≤ 40; 60% số test còn lại ứng với 2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 40; 2 ≤ b ≤ 40", limit: {"amin": 2, "amax": 40, "bmin": 2, "bmax": 40} },
    { percent: 60, note: "2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000", limit: {"amin": 2, "amax": 1000000, "bmin": 2, "bmax": 1000000} }
  ],
  examples: [
    { input: "15\n25\n", output: "4", explain: "Dữ liệu vào là 15 , 25. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "12\n8\n", output: "3", explain: "Dữ liệu vào là 12 , 8. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((((a>0)) && ((b>0)))) {
      if ((a>b)) {
        a = ((a)-(b));
      } else {
        b = ((b)-(a));
      }
      d = ((d)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin }, { a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(a, b):\n    d = 0\n    while a > 0 and b > 0:\n        if a > b:\n            a = a - b\n        else:\n            b = b - a\n        d = d + 1\n    return d\n\na = int(input())\nb = int(input())\nprint(solve(a, b))" },
  starter: "def solve(a, b):\n    return 0\n\na = int(input())\nb = int(input())\nprint(solve(a, b))",
  idea: "Đếm bước Euclid bằng phép trừ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "oantuti",
  cat: "trochoi",
  level: "tb",
  rank: 5,
  title: "OẲN TÙ TÌ",
  tep: "OANTUTI",
  story: "đội sao đỏ tổ chức trò chơi nhỏ tại bãi biển Xuân Thiều. Phần của ông Bình là xem lượt đầu của bạn thứ nhất. Chỉ nhìn chữ đầu: b là búa, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Búa thắng bao bao thắng kéo kéo thắng búa đúng một trong ba thế, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ chữ đầu b gặp chữ đầu o thì búa thắng bao nên. Báo lại cho cô YES nếu người thứ nhất thắng, NO nếu không thắng.",
  yeuCau: "Chỉ xét ký tự đầu. In YES nếu b thắng o, o thắng k hoặc k thắng b. Các trường hợp khác in NO.",
  inputSpec: "Dòng 1 ghi xâu thứ nhất — lượt của bạn thứ nhất (độ dài từ 1 đến 8). Dòng 2 ghi xâu thứ hai — lượt của bạn thứ hai (độ dài từ 1 đến 8).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "xâu thứ nhất dài 1 đến 8; xâu thứ hai dài 1 đến 8.",
  rangBuoc: "Có 40% số test ứng với xâu thứ nhất dài 1 đến 4; xâu thứ hai dài 1 đến 4; 60% số test còn lại ứng với xâu thứ nhất dài 1 đến 8; xâu thứ hai dài 1 đến 8.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "xâu thứ nhất dài 1 đến 4; xâu thứ hai dài 1 đến 4", limit: {"lmin": 1, "lmax": 4, "l2min": 1, "l2max": 4} },
    { percent: 60, note: "xâu thứ nhất dài 1 đến 8; xâu thứ hai dài 1 đến 8", limit: {"lmin": 1, "lmax": 8, "l2min": 1, "l2max": 8} }
  ],
  examples: [
    { input: "bo\noa\n", output: "YES", explain: "Dữ liệu vào là bo , oa. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "kb\noo\n", output: "NO", explain: "Dữ liệu vào là kb , oo. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  var chars = "bok";
  function mot(lo, hi) {
    var n = rng.int(lo, hi);
    var s = "";
    for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
    return s;
  }
  return { s: mot(limit.lmin, limit.lmax), t: mot(limit.l2min, limit.l2max) };
},
  check: function (obj, limit) {
  var chars = "bok";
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
  let x = 0;
  let y = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    x = s[0];
    y = t[0];
    if ((((x==="b")) && ((y==="o")))) {
      return true;
    }
    if ((((x==="o")) && ((y==="k")))) {
      return true;
    }
    if ((((x==="k")) && ((y==="b")))) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ s: "b".repeat(limit.lmin), t: "b".repeat(limit.l2min) }, { s: "b".repeat(limit.lmax), t: "b".repeat(limit.l2max) }];
},
  dapAn: { python: "def solve(s, t):\n    x = s[0]\n    y = t[0]\n    if x == 'b' and y == 'o':\n        return True\n    if x == 'o' and y == 'k':\n        return True\n    if x == 'k' and y == 'b':\n        return True\n    return False\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s, t):\n    return False\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Ba luật thắng của oẳn tù tì.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "botnua",
  cat: "trochoi",
  level: "tb",
  rank: 6,
  title: "BỚT MỘT NỬA",
  tep: "BOTNUA",
  story: "Một hộp đồ được chuyển tới đồi thông Hòa Bắc. cô Yến mở nắp, mời câu lạc bộ tin học cùng đếm số lượt lấy viên đến khi hết. Số chẵn thì lấy một nửa hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Còn viên thì đếm một lượt: số chẵn chia đôi số lẻ bớt một, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 10 đi qua 5 4 2 1 rồi 0 hết 5. Lập kết quả cho số lượt lấy viên.",
  yeuCau: "Khi n chẵn thì thay n bằng một nửa, khi n lẻ thì bớt 1. Đếm số lần cho đến khi n về 0.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số viên lúc đầu (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40", limit: {"nmin": 2, "nmax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "5", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "6\n", output: "4", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
    while ((n>0)) {
      if ((((n)%(2))===0)) {
        n = Math.floor((n)/(2));
      } else {
        n = ((n)-(1));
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
  dapAn: { python: "def solve(n):\n    d = 0\n    while n > 0:\n        if n % 2 == 0:\n            n = n // 2\n        else:\n            n = n - 1\n        d = d + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Chẵn thì chia đôi, lẻ thì trừ 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "layk",
  cat: "trochoi",
  level: "nc",
  rank: 3,
  title: "LẤY NHIỀU VIÊN",
  tep: "LAYNHIEU",
  story: "Trên sân khấu làng gốm Non Nước, lớp 3/1 đang tập một tiết mục. Minh phụ trách xem người đi trước có cách lấy. Mỗi lượt lấy từ 1 đến k viên, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Một số viên là thắng nếu lấy được một số viên để đối phương rơi, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 4 viên và mỗi lượt lấy tối đa 2 thì người đi. Xác định giúp các bạn YES nếu người đi trước thắng, NO nếu người đi trước thua.",
  yeuCau: "Hai người lần lượt lấy 1 đến k viên. Ai lấy viên cuối thắng. In YES nếu người đi trước có cách thắng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số viên (2 ≤ n ≤ 2000). Dòng 2 ghi số nguyên k — số viên nhiều nhất được lấy trong một lượt (1 ≤ k ≤ 10).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 2000; 1 ≤ k ≤ 10.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ k ≤ 5; 60% số test còn lại ứng với 2 ≤ n ≤ 2000; 1 ≤ k ≤ 10.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ k ≤ 5", limit: {"nmin": 2, "nmax": 30, "kmin": 1, "kmax": 5} },
    { percent: 60, note: "2 ≤ n ≤ 2000; 1 ≤ k ≤ 10", limit: {"nmin": 2, "nmax": 2000, "kmin": 1, "kmax": 10} }
  ],
  examples: [
    { input: "4\n2\n", output: "YES", explain: "Dữ liệu vào là 4 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n2\n", output: "NO", explain: "Dữ liệu vào là 3 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let win = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    win = [];
    i = 0;
    while ((i<=n)) {
      win.push(0);
      i = ((i)+(1));
    }
    i = 1;
    while ((i<=n)) {
      j = 1;
      while ((j<=k)) {
        if ((j<=i)) {
          if ((win[((i)-(j))]===0)) {
            win[i] = 1;
          }
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    if ((win[n]===1)) {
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
  dapAn: { python: "def solve(n, k):\n    win = []\n    i = 0\n    while i <= n:\n        win.append(0)\n        i = i + 1\n    i = 1\n    while i <= n:\n        j = 1\n        while j <= k:\n            if j <= i:\n                if win[i - j] == 0:\n                    win[i] = 1\n            j = j + 1\n        i = i + 1\n    if win[n] == 1:\n        return True\n    return False\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, k):\n    return False\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Quy hoạch: thắng nếu có nước đi sang thế thua.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hangba",
  cat: "trochoi",
  level: "nc",
  rank: 4,
  title: "BA Ô HÀNG",
  tep: "BAOHANG",
  story: "Mưa lất phất ngoài cửa, lớp 3/4 ở lại xưởng đèn lồng. Lan đề nghị cả lớp đếm các đoạn ba ô 1 nằm ngang. Đoạn đếm theo từng cửa sổ ba ô, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Trên mỗi hàng mỗi chỗ có đúng ba ô liên tiếp đều bằng 1, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ hàng 1 1 1 0 có một đoạn và hàng 0 1. Đưa ra số đoạn ba ô 1 nằm ngang.",
  yeuCau: "Đếm số bộ ba ô liên tiếp trên cùng một hàng mà cả ba ô đều bằng 1.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (3 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô, 1 là quân của mình (0 ≤ mỗi số ≤ 1).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 40; 3 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 1.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 5; 3 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1; 60% số test còn lại ứng với 2 ≤ r ≤ 40; 3 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 1.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 5; 3 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 5, "cmin": 3, "cmax": 6, "amin": 0, "amax": 1} },
    { percent: 60, note: "2 ≤ r ≤ 40; 3 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 40, "cmin": 3, "cmax": 40, "amin": 0, "amax": 1} }
  ],
  examples: [
    { input: "3\n4\n1 1 1 0\n0 1 1 1\n1 0 1 0\n", output: "2", explain: "Dữ liệu vào là 3 , 4 , 1 1 1 0 , 0 1 1 1 , 1 0 1 0. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n5\n1 1 1 1 0\n0 1 1 1 1\n1 0 0 0 1\n", output: "4", explain: "Dữ liệu vào là 3 , 5 , 1 1 1 1 0 , 0 1 1 1 1 , 1 0 0 0 1. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
      while ((((j)+(2))<c)) {
        if ((g[i][j]===1)) {
          if ((g[i][((j)+(1))]===1)) {
            if ((g[i][((j)+(2))]===1)) {
              d = ((d)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j + 2 < c:\n            if g[i][j] == 1:\n                if g[i][j + 1] == 1:\n                    if g[i][j + 2] == 1:\n                        d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm cửa sổ ngang ba ô bằng 1.",
  choAm: false
});

