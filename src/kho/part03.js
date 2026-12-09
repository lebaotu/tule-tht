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

SoanDe.dangKyBai({
  id: "demchuk",
  cat: "sohoc",
  level: "de",
  rank: 7,
  title: "ĐẾM CHỮ K",
  tep: "DEMCHUK",
  story: "Chiều thứ sáu, sân cầu lông đông hơn thường lệ. Hà cùng lớp 4/2 đang đếm số lần chữ k xuất hiện. Phiếu ghi một số n và một chữ, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Lần lượt lấy chữ số cuối của n gặp đúng k thì đếm thêm, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 252 với k bằng 2 thì đếm được 2 lần. Hãy tính số lần chữ k xuất hiện trong n.",
  yeuCau: "Đếm chữ số k xuất hiện bao nhiêu lần trong số n.",
  inputSpec: "Dòng 1 ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999). Dòng 2 ghi số nguyên k — chữ số cần đếm (0 ≤ k ≤ 9).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 999999; 0 ≤ k ≤ 9.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 0 ≤ k ≤ 9; 60% số test còn lại ứng với 10 ≤ n ≤ 999999; 0 ≤ k ≤ 9.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999; 0 ≤ k ≤ 9", limit: {"nmin": 10, "nmax": 999, "kmin": 0, "kmax": 9} },
    { percent: 60, note: "10 ≤ n ≤ 999999; 0 ≤ k ≤ 9", limit: {"nmin": 10, "nmax": 999999, "kmin": 0, "kmax": 9} }
  ],
  examples: [
    { input: "252\n2\n", output: "2", explain: "Dữ liệu vào là 252 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "222\n2\n", output: "3", explain: "Dữ liệu vào là 222 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((n>0)) {
      if ((((n)%(10))===k)) {
        d = ((d)+(1));
      }
      n = Math.floor((n)/(10));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    d = 0\n    while n > 0:\n        if n % 10 == k:\n            d = d + 1\n        n = n // 10\n    return d\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Đếm chữ số cuối bằng k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongvtc",
  cat: "sohoc",
  level: "de",
  rank: 8,
  title: "VỊ TRÍ CHẴN",
  tep: "TONGVTC",
  story: "Nhân dịp Tết Trung thu, lớp 4/5 nhận một việc ở bể bơi thiếu nhi. Bạn Khoa xung phong cộng các chữ số đứng ở vị trí. Vị trí đếm từ phải sang trái, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Chữ số tận cùng là vị trí 1 cứ sang trái thì vị trí tăng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 1234 thì cộng 3 và 1 được 4. Các bạn cần tìm tổng các chữ số ở vị trí chẵn.",
  yeuCau: "Tính tổng các chữ số đứng ở vị trí chẵn, đếm từ phải sang trái.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "1234\n", output: "4", explain: "Dữ liệu vào là 1234. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "5678\n", output: "12", explain: "Dữ liệu vào là 5678. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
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
  let i = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((n>0)) {
      d = ((n)%(10));
      if ((((i)%(2))===0)) {
        s = ((s)+(d));
      }
      n = Math.floor((n)/(10));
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while n > 0:\n        d = n % 10\n        if i % 2 == 0:\n            s = s + d\n        n = n // 10\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng chữ số khi chỉ số lượt là chẵn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chudau",
  cat: "sohoc",
  level: "de",
  rank: 9,
  title: "CHỮ SỐ ĐẦU",
  tep: "CHUDAU",
  story: "Sáng nay nhà thi đấu quận thoang thoảng mùi giấy mới. My mở vở, cùng lớp 5/1 tìm chữ số đứng đầu của n. Số được viết liền nhau trên phiếu bài, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Cứ bỏ chữ số cuối cho đến khi n chỉ còn một chữ số chữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 307 bỏ hai lần thì còn 3. Cô nhờ cả lớp xác định chữ số đầu tiên của n.",
  yeuCau: "Tìm chữ số đứng đầu của số n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 1000000", limit: {"nmin": 10, "nmax": 1000000} }
  ],
  examples: [
    { input: "25\n", output: "2", explain: "Dữ liệu vào là 25. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "307\n", output: "3", explain: "Dữ liệu vào là 307. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
    while ((n>=10)) {
      n = Math.floor((n)/(10));
    }
    return n;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    while n >= 10:\n        n = n // 10\n    return n\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Bỏ chữ số cuối đến khi còn một chữ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demcuoi0",
  cat: "sohoc",
  level: "tb",
  rank: 7,
  title: "SỐ 0 Ở CUỐI",
  tep: "SOOCUOI",
  story: "Cô giáo kéo bảng ở thư viện lưu động và gọi Tuấn. lớp 5/2 im lặng để nghe cách đếm các chữ số 0 đứng liền ở. Chỉ những số 0 sát mép phải mới, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Chừng nào chữ số cuối còn là 0 thì đếm thêm một và bỏ chữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 100 có hai số 0 ở cuối nên kết quả. In ra số chữ số 0 đứng liền ở cuối n.",
  yeuCau: "Đếm có bao nhiêu chữ số 0 đứng liền nhau ở cuối số n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 9999; 60% số test còn lại ứng với 10 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 9999", limit: {"nmin": 10, "nmax": 9999} },
    { percent: 60, note: "10 ≤ n ≤ 1000000", limit: {"nmin": 10, "nmax": 1000000} }
  ],
  examples: [
    { input: "100\n", output: "2", explain: "Dữ liệu vào là 100. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "12000\n", output: "3", explain: "Dữ liệu vào là 12000. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
    while ((((n)%(10))===0)) {
      d = ((d)+(1));
      n = Math.floor((n)/(10));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    while n % 10 == 0:\n        d = d + 1\n        n = n // 10\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm số lần chia hết cho 10 ở đuôi.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chanhet",
  cat: "sohoc",
  level: "tb",
  rank: 8,
  title: "CHỮ SỐ CHẴN",
  tep: "CHUCHEN",
  story: "Sau tiết chào cờ, lớp 5/3 kéo ra sân đình làng. An cầm phấn, bắt đầu xem mọi chữ số của n có chẵn. Chỉ cần một chữ số lẻ là kết, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xét từng chữ số gặp chữ số lẻ thì kết luận NO nếu đi hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 248 toàn chữ chẵn nên in YES số 258 có chữ. Giúp An tìm YES nếu mọi chữ số đều chẵn, NO nếu không.",
  yeuCau: "Cho biết mọi chữ số của n có đều là chữ số chẵn hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "248\n", output: "YES", explain: "Dữ liệu vào là 248. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "258\n", output: "NO", explain: "Dữ liệu vào là 258. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    while ((n>0)) {
      if ((((((n)%(10)))%(2))!==0)) {
        return false;
      }
      n = Math.floor((n)/(10));
    }
    return true;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    while n > 0:\n        if n % 10 % 2 != 0:\n            return False\n        n = n // 10\n    return True\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Gặp chữ số lẻ thì NO.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongnguoc",
  cat: "sohoc",
  level: "tb",
  rank: 9,
  title: "CỘNG SỐ ĐẢO",
  tep: "CONGDAO",
  story: "Chi đến phòng thí nghiệm nhỏ từ sớm, xếp sẵn đồ dùng. Khi tổ trực nhật vào đủ, cả nhóm cộng số ban đầu với số viết ngược. Số viết ngược giữ nguyên các chữ số, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Viết lại các chữ số của n từ phải sang trái thành một số mới, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 123 viết ngược là 321 cộng lại được 444. Cho biết tổng của n và số viết ngược của n.",
  yeuCau: "Viết số n theo chiều ngược rồi cộng với chính n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên ban đầu (10 ≤ n ≤ 999999).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "123\n", output: "444", explain: "Dữ liệu vào là 123. Làm đúng quy tắc với dữ liệu đã cho thì được 444. Kết quả cần in là 444." },
    { input: "48\n", output: "132", explain: "Dữ liệu vào là 48. Làm đúng quy tắc với dữ liệu đã cho thì được 132. Kết quả cần in là 132." },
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
  let goc = 0;
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    goc = n;
    m = 0;
    while ((n>0)) {
      m = ((((m)*(10)))+(((n)%(10))));
      n = Math.floor((n)/(10));
    }
    return ((goc)+(m));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    goc = n\n    m = 0\n    while n > 0:\n        m = m * 10 + n % 10\n        n = n // 10\n    return goc + m\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Dựng số đảo rồi cộng với n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demthua",
  cat: "sohoc",
  level: "nc",
  rank: 5,
  title: "THỪA SỐ NGUYÊN TỐ",
  tep: "DEMTHUA",
  story: "Trên bàn ở vườn dừa ngoại thành có một tờ giấy ghi quy tắc. Đạt đọc to cho đội sao đỏ rồi cùng đếm số thừa số nguyên tố kể cả. Mỗi lần chia được thì đếm thêm, nên cô yêu cầu mỗi bạn nói lại một ý chính bằng lời của chính mình. Cứ chia được cho một số nguyên tố thì đếm một và chia tiếp làm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 bằng 2 nhân 2 nhân 3 nên đếm được 3. Viết kết quả của số thừa số nguyên tố của n kể cả thừa số lặp.",
  yeuCau: "Đếm số thừa số nguyên tố của n, thừa số lặp vẫn tính.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên lớn hơn 1 (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 500; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 500", limit: {"nmin": 2, "nmax": 500} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "12\n", output: "3", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "16\n", output: "4", explain: "Dữ liệu vào là 16. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((((n)%(2))===0)) {
      d = ((d)+(1));
      n = Math.floor((n)/(2));
    }
    i = 3;
    while ((((i)*(i))<=n)) {
      while ((((n)%(i))===0)) {
        d = ((d)+(1));
        n = Math.floor((n)/(i));
      }
      i = ((i)+(2));
    }
    if ((n>1)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    while n % 2 == 0:\n        d = d + 1\n        n = n // 2\n    i = 3\n    while i * i <= n:\n        while n % i == 0:\n            d = d + 1\n            n = n // i\n        i = i + 2\n    if n > 1:\n        d = d + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Chia dần cho 2 rồi các số lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "khongcp",
  cat: "sohoc",
  level: "nc",
  rank: 6,
  title: "KHÔNG CHIA CHÍNH PHƯƠNG",
  tep: "KHONGCP",
  story: "Buổi sinh hoạt ở bến xe buýt trường vừa kết thúc. câu lạc bộ tin học ở lại, nhờ Hương xem n có bị một số chính phương. Số chính phương 1 không dùng để kết, nên cả lớp thống nhất cách hiểu trước khi ghi kết quả vào phiếu. Thử các số i từ 2 trở đi nếu i nhân i chia hết n, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 chia hết cho 4 nên in NO số 30. Tìm giúp tổ YES nếu không có số chính phương lớn hơn 1 nào chia hết n, NO nếu có.",
  yeuCau: "Cho biết n có tránh được mọi ước là số chính phương lớn hơn 1 hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 400; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 400", limit: {"nmin": 2, "nmax": 400} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "12\n", output: "NO", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
    { input: "30\n", output: "YES", explain: "Dữ liệu vào là 30. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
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
      if ((((n)%(((i)*(i))))===0)) {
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
  dapAn: { python: "def solve(n):\n    i = 2\n    while i * i <= n:\n        if n % (i * i) == 0:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Thấy i nhân i chia hết n thì NO.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongthieu",
  cat: "chiahet",
  level: "de",
  rank: 7,
  title: "TỔNG ƯỚC THIẾU",
  tep: "TONGTHIEU",
  story: "Gió nhẹ ngoài sân trường Huỳnh Ngọc Huệ. Nam trải các mảnh giấy xuống đất và lớp 3/1 cùng cộng các ước của n trừ chính n. Ước phải nhỏ hơn n mới được cộng, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Xét mọi số từ 1 đến n trừ 1 số nào chia hết n, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 6 có các ước 1 2 3 cộng được 6. Báo lại cho cô tổng các ước dương nhỏ hơn n.",
  yeuCau: "Tính tổng các ước dương của n, không tính chính n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (2 ≤ n ≤ 20000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 200; 60% số test còn lại ứng với 2 ≤ n ≤ 20000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 200", limit: {"nmin": 2, "nmax": 200} },
    { percent: 60, note: "2 ≤ n ≤ 20000", limit: {"nmin": 2, "nmax": 20000} }
  ],
  examples: [
    { input: "6\n", output: "6", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "8\n", output: "7", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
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
    while ((i<n)) {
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i < n:\n        if n % i == 0:\n            s = s + i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng mọi i nhỏ hơn n mà n chia hết cho i.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chiachu",
  cat: "chiahet",
  level: "de",
  rank: 8,
  title: "CHIA CHO CHỮ SỐ",
  tep: "CHIACHU",
  story: "Trong thư viện tầng hai, tiếng cười còn vang. Vy vỗ tay ra hiệu, lớp 3/4 bắt đầu xem n có chia hết cho tổng chữ. Tổng chữ số của n luôn lớn hơn, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cộng mọi chữ số của n được một số s n chia hết cho s, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 24 có tổng chữ số 6 và 24 chia hết. Lập kết quả cho YES nếu n chia hết cho tổng chữ số, NO nếu không.",
  yeuCau: "Cho biết n có chia hết cho tổng các chữ số của n hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "24\n", output: "YES", explain: "Dữ liệu vào là 24. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "23\n", output: "NO", explain: "Dữ liệu vào là 23. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    x = n;
    while ((x>0)) {
      s = ((s)+(((x)%(10))));
      x = Math.floor((x)/(10));
    }
    if ((((n)%(s))===0)) {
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
  dapAn: { python: "def solve(n):\n    s = 0\n    x = n\n    while x > 0:\n        s = s + x % 10\n        x = x // 10\n    if n % s == 0:\n        return True\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So phần dư của n cho tổng chữ số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "timboi",
  cat: "chiahet",
  level: "de",
  rank: 9,
  title: "BỘI GẦN NHẤT",
  tep: "TIMBOI",
  story: "Thầy tổng phụ trách ghé phòng tin học đúng lúc lớp 4/2 đang rối. Thầy nhờ Phong tìm số nhỏ nhất không nhỏ hơn n. Được phép giữ nguyên n nếu n đã, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Nếu n chưa chia hết cho k thì tăng n thêm 1 và thử lại, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 10 với k bằng 3 thì số cần tìm là 12. Xác định giúp các bạn số nhỏ nhất không nhỏ hơn n và chia hết cho k.",
  yeuCau: "Tìm số nhỏ nhất, không nhỏ hơn n, chia hết cho k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bắt đầu (2 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — số chia (2 ≤ k ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000; 2 ≤ k ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 200; 2 ≤ k ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000; 2 ≤ k ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 200; 2 ≤ k ≤ 30", limit: {"nmin": 2, "nmax": 200, "kmin": 2, "kmax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 1000000; 2 ≤ k ≤ 100", limit: {"nmin": 2, "nmax": 1000000, "kmin": 2, "kmax": 100} }
  ],
  examples: [
    { input: "10\n3\n", output: "12", explain: "Dữ liệu vào là 10 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
    { input: "14\n5\n", output: "15", explain: "Dữ liệu vào là 14 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 15. Kết quả cần in là 15." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    while ((((n)%(k))!==0)) {
      n = ((n)+(1));
    }
    return n;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    while n % k != 0:\n        n = n + 1\n    return n\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Tăng n cho đến khi chia hết cho k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uocday",
  cat: "chiahet",
  level: "tb",
  rank: 7,
  title: "ƯỚC CỦA CẢ DÃY",
  tep: "UOCDAY",
  story: "Cuối buổi ở hội trường trường, lớp 4/5 còn một việc chưa xong. Quỳnh ngồi xuống và tìm ước chung lớn nhất của cả dãy. Ước chung phải chia hết mọi số, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Lấy ước chung của số đầu với số kế rồi lấy kết quả đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 12 18 30 có ước chung lớn nhất là 6. Đưa ra ước chung lớn nhất của mọi số trong dãy.",
  yeuCau: "Tìm ước chung lớn nhất của n số trên một dòng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lượng số (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 10; 1 ≤ mỗi số ≤ 80; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 10; 1 ≤ mỗi số ≤ 80", limit: {"nmin": 2, "nmax": 10, "amin": 1, "amax": 80} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n12 18 30\n", output: "6", explain: "Dữ liệu vào là 3 , 12 18 30. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "3\n8 12 20\n", output: "4", explain: "Dữ liệu vào là 3 , 8 12 20. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let g = 0;
  let i = 0;
  let x = 0;
  let y = 0;
  let r = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    g = a[0];
    i = 1;
    while ((i<n)) {
      x = g;
      y = a[i];
      while ((y!==0)) {
        r = ((x)%(y));
        x = y;
        y = r;
      }
      g = x;
      i = ((i)+(1));
    }
    return g;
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
  dapAn: { python: "def solve(n, a):\n    g = a[0]\n    i = 1\n    while i < n:\n        x = g\n        y = a[i]\n        while y != 0:\n            r = x % y\n            x = y\n            y = r\n        g = x\n        i = i + 1\n    return g\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Gộp ước chung lần lượt từng số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nguyencung",
  cat: "chiahet",
  level: "tb",
  rank: 8,
  title: "HAI SỐ NGUYÊN CÙNG NHAU",
  tep: "NGUYENCUNG",
  story: "lớp 5/1 tổ chức trò chơi nhỏ tại sân bóng sau dãy nhà A. Phần của Bảo là xem hai số có nguyên cùng nhau không. Hai số nguyên cùng nhau khi ước chung, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Tìm ước chung lớn nhất của a và b nếu ước đó bằng 1, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 8 và 15 có ước chung lớn nhất bằng 1 nên in. Hãy tính YES nếu ước chung lớn nhất là 1, NO nếu lớn hơn.",
  yeuCau: "Cho biết a và b có nguyên cùng nhau hay không.",
  inputSpec: "Dòng 1 ghi số nguyên a — số thứ nhất (2 ≤ a ≤ 1000000). Dòng 2 ghi số nguyên b — số thứ hai (2 ≤ b ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 80; 2 ≤ b ≤ 80; 60% số test còn lại ứng với 2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 80; 2 ≤ b ≤ 80", limit: {"amin": 2, "amax": 80, "bmin": 2, "bmax": 80} },
    { percent: 60, note: "2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000", limit: {"amin": 2, "amax": 1000000, "bmin": 2, "bmax": 1000000} }
  ],
  examples: [
    { input: "8\n15\n", output: "YES", explain: "Dữ liệu vào là 8 , 15. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "8\n12\n", output: "NO", explain: "Dữ liệu vào là 8 , 12. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let r = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    while ((b!==0)) {
      r = ((a)%(b));
      a = b;
      b = r;
    }
    if ((a===1)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin }, { a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(a, b):\n    while b != 0:\n        r = a % b\n        a = b\n        b = r\n    if a == 1:\n        return True\n    return False\n\na = int(input())\nb = int(input())\nket = solve(a, b)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(a, b):\n    return False\n\na = int(input())\nb = int(input())\nket = solve(a, b)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Euclid rồi so với 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tonggcd",
  cat: "chiahet",
  level: "tb",
  rank: 9,
  title: "TỔNG ƯỚC THEO MỐC",
  tep: "TONGGCD",
  story: "Một hộp đồ được chuyển tới vườn hoa cuối sân. Trang mở nắp, mời lớp 5/2 cùng cộng ước chung của từng số từ 1. Mỗi số i lấy ước chung lớn nhất, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Với mỗi i từ 1 đến n tìm ước chung lớn nhất của i, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ với n bằng 4 thì cộng 1 2 1 4 được 8. Các bạn cần tìm tổng ước chung lớn nhất của i và n.",
  yeuCau: "Tính tổng ước chung lớn nhất của i và n, với i chạy từ 1 đến n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (2 ≤ n ≤ 4000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 4000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 4000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30", limit: {"nmin": 2, "nmax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 4000", limit: {"nmin": 2, "nmax": 4000} }
  ],
  examples: [
    { input: "6\n", output: "15", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 15. Kết quả cần in là 15." },
    { input: "4\n", output: "8", explain: "Dữ liệu vào là 4. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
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
  let a = 0;
  let b = 0;
  let r = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=n)) {
      a = i;
      b = n;
      while ((b!==0)) {
        r = ((a)%(b));
        a = b;
        b = r;
      }
      s = ((s)+(a));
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        a = i\n        b = n\n        while b != 0:\n            r = a % b\n            a = b\n            b = r\n        s = s + a\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng gcd(i, n) cho i từ 1 đến n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tichnt",
  cat: "chiahet",
  level: "nc",
  rank: 5,
  title: "TÍCH THỪA SỐ",
  tep: "TICHNT",
  story: "Trên sân khấu căng tin giờ ra chơi, lớp 5/3 đang tập một tiết mục. Huy phụ trách nhân các thừa số nguyên tố khác nhau. Thừa số lặp lại chỉ được lấy, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Phân tích n ra thừa số nguyên tố mỗi thừa số khác nhau chỉ nhân, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 có thừa số 2 và 3 nên tích là 6. Cô nhờ cả lớp xác định tích các thừa số nguyên tố khác nhau của n.",
  yeuCau: "Tính tích các thừa số nguyên tố khác nhau của n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên lớn hơn 1 (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 500; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 500", limit: {"nmin": 2, "nmax": 500} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "12\n", output: "6", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "30\n", output: "30", explain: "Dữ liệu vào là 30. Làm đúng quy tắc với dữ liệu đã cho thì được 30. Kết quả cần in là 30." },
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
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 1;
    if ((((n)%(2))===0)) {
      t = ((t)*(2));
      while ((((n)%(2))===0)) {
        n = Math.floor((n)/(2));
      }
    }
    i = 3;
    while ((((i)*(i))<=n)) {
      if ((((n)%(i))===0)) {
        t = ((t)*(i));
        while ((((n)%(i))===0)) {
          n = Math.floor((n)/(i));
        }
      }
      i = ((i)+(2));
    }
    if ((n>1)) {
      t = ((t)*(n));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    t = 1\n    if n % 2 == 0:\n        t = t * 2\n        while n % 2 == 0:\n            n = n // 2\n    i = 3\n    while i * i <= n:\n        if n % i == 0:\n            t = t * i\n            while n % i == 0:\n                n = n // i\n        i = i + 2\n    if n > 1:\n        t = t * n\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Nhân mỗi ước nguyên tố đúng một lần.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demphi",
  cat: "chiahet",
  level: "nc",
  rank: 6,
  title: "ĐẾM SỐ NGUYÊN CÙNG",
  tep: "DEMPHI",
  story: "Mưa lất phất ngoài cửa, tổ trực nhật ở lại nhà xe đạp. Ngọc đề nghị cả lớp đếm số i từ 1 đến n nguyên. Số i nguyên cùng n khi ước chung, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xét từng i từ 1 đến n nếu ước chung lớn nhất của i, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ với n bằng 8 thì các số 1 3 5 7. In ra số lượng i nguyên cùng nhau với n.",
  yeuCau: "Đếm có bao nhiêu số từ 1 đến n nguyên cùng nhau với n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (2 ≤ n ≤ 3000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 3000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 3000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40", limit: {"nmin": 2, "nmax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 3000", limit: {"nmin": 2, "nmax": 3000} }
  ],
  examples: [
    { input: "8\n", output: "4", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "7\n", output: "6", explain: "Dữ liệu vào là 7. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let a = 0;
  let b = 0;
  let r = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((i<=n)) {
      a = i;
      b = n;
      while ((b!==0)) {
        r = ((a)%(b));
        a = b;
        b = r;
      }
      if ((a===1)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i <= n:\n        a = i\n        b = n\n        while b != 0:\n            r = a % b\n            a = b\n            b = r\n        if a == 1:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm i mà gcd(i, n) bằng 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doito",
  cat: "doisong",
  level: "de",
  rank: 7,
  title: "ĐỔI TỜ HAI MƯƠI",
  tep: "DOITO",
  story: "Tối trung thu, hành lang tầng một đông hơn thường lệ. Long cùng đội sao đỏ đang đổi tiền sang các tờ 20 nghìn. Phần lẻ không đủ một tờ hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cứ đủ 20 thì lấy một tờ và bớt 20 làm đến khi còn dưới, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 50 nghìn đổi được 2 tờ và còn 10. Giúp Long tìm số tờ 20 nghìn và số tiền còn lại.",
  yeuCau: "Đổi n nghìn đồng lấy nhiều tờ 20 nghìn nhất, in số tờ và số tiền còn.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tiền nghìn đồng (21 ≤ n ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: số tờ 20 nghìn và số tiền còn lại.",
  gioiHan: "21 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 21 ≤ n ≤ 200; 60% số test còn lại ứng với 21 ≤ n ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "21 ≤ n ≤ 200", limit: {"nmin": 21, "nmax": 200} },
    { percent: 60, note: "21 ≤ n ≤ 1000000", limit: {"nmin": 21, "nmax": 1000000} }
  ],
  examples: [
    { input: "50\n", output: "2 10", explain: "Dữ liệu vào là 50. Làm đúng quy tắc với dữ liệu đã cho thì được 2 10. Kết quả cần in là 2 10." },
    { input: "73\n", output: "3 13", explain: "Dữ liệu vào là 73. Làm đúng quy tắc với dữ liệu đã cho thì được 3 13. Kết quả cần in là 3 13." },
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
    while ((n>=20)) {
      n = ((n)-(20));
      d = ((d)+(1));
    }
    return [d,n];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    while n >= 20:\n        n = n - 20\n        d = d + 1\n    return (d, n)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Trừ 20 từng lần rồi in số tờ và phần dư.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "thoichay",
  cat: "doisong",
  level: "de",
  rank: 8,
  title: "THỜI GIAN CHẠY",
  tep: "THOICHAY",
  story: "Nhân dịp buổi tổng kết tháng, câu lạc bộ tin học nhận một việc ở phòng truyền thống. Bạn Mai xung phong đổi thời gian chạy ra giờ và phút. Nếu còn dư mét thì tính tròn lên, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Số phút là số lần v mét cần để đi hết s mét làm tròn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đi 300 mét mỗi phút 4 mét thì hết 75 phút tức. Cho biết số giờ và số phút cần để đi hết quãng đường.",
  yeuCau: "Tính thời gian đi s mét, mỗi phút đi v mét, làm tròn lên từng phút, rồi in giờ và phút.",
  inputSpec: "Dòng 1 ghi số nguyên s — quãng đường mét (2 ≤ s ≤ 1000000). Dòng 2 ghi số nguyên v — số mét đi được trong một phút (2 ≤ v ≤ 1000).",
  outputSpec: "In ra hai số trên một dòng: số giờ và số phút.",
  gioiHan: "2 ≤ s ≤ 1000000; 2 ≤ v ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ s ≤ 500; 2 ≤ v ≤ 40; 60% số test còn lại ứng với 2 ≤ s ≤ 1000000; 2 ≤ v ≤ 1000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ s ≤ 500; 2 ≤ v ≤ 40", limit: {"smin": 2, "smax": 500, "vmin": 2, "vmax": 40} },
    { percent: 60, note: "2 ≤ s ≤ 1000000; 2 ≤ v ≤ 1000", limit: {"smin": 2, "smax": 1000000, "vmin": 2, "vmax": 1000} }
  ],
  examples: [
    { input: "300\n4\n", output: "1 15", explain: "Dữ liệu vào là 300 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 1 15. Kết quả cần in là 1 15." },
    { input: "200\n3\n", output: "1 7", explain: "Dữ liệu vào là 200 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 1 7. Kết quả cần in là 1 7." },
  ],
  gen: function (rng, limit) {
  return {
    s: rng.int(limit.smin, limit.smax),
    v: rng.int(limit.vmin, limit.vmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.s, limit.smin, limit.smax) && SoanDe.soNguyen(obj.v, limit.vmin, limit.vmax);
},
  format: function (obj) {
  return String(obj.s) + "\n" + String(obj.v);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    s: parseInt(lines[0], 10),
    v: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const s = o.s;
  const v = o.v;
  let phut = 0;
  let gio = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    phut = Math.floor((((((s)+(v)))-(1)))/(v));
    gio = Math.floor((phut)/(60));
    phut = ((phut)%(60));
    return [gio,phut];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ s: limit.smin, v: limit.vmin }, { s: limit.smax, v: limit.vmax }];
},
  dapAn: { python: "def solve(s, v):\n    phut = (s + v - 1) // v\n    gio = phut // 60\n    phut = phut % 60\n    return (gio, phut)\n\ns = int(input())\nv = int(input())\nket = solve(s, v)\nprint(*ket)" },
  starter: "def solve(s, v):\n    return [0]\n\ns = int(input())\nv = int(input())\nket = solve(s, v)\nprint(*ket)",
  idea: "Làm tròn số phút rồi tách giờ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giave",
  cat: "doisong",
  level: "de",
  rank: 9,
  title: "GIÁ VÉ XE",
  tep: "GIAVE",
  story: "Sáng nay sân khấu đêm Trung thu thoang thoảng mùi giấy mới. Khôi mở vở, cùng lớp 3/1 tính giá vé theo từng ki lô mét. Vé có 5 nghìn mở cửa rồi mỗi, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Bắt đầu từ 5 nghìn mỗi ki lô mét cộng thêm 2 nghìn cộng đủ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đi 4 ki lô mét thì giá vé là 13 nghìn. Viết kết quả của số tiền vé theo nghìn đồng.",
  yeuCau: "Tính giá vé: 5 nghìn lúc lên xe, thêm 2 nghìn mỗi ki lô mét.",
  inputSpec: "Dòng duy nhất ghi số nguyên km — số ki lô mét (1 ≤ km ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ km ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ km ≤ 40; 60% số test còn lại ứng với 1 ≤ km ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ km ≤ 40", limit: {"kmmin": 1, "kmmax": 40} },
    { percent: 60, note: "1 ≤ km ≤ 1000000", limit: {"kmmin": 1, "kmmax": 1000000} }
  ],
  examples: [
    { input: "4\n", output: "13", explain: "Dữ liệu vào là 4. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
    { input: "7\n", output: "19", explain: "Dữ liệu vào là 7. Làm đúng quy tắc với dữ liệu đã cho thì được 19. Kết quả cần in là 19." },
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
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 5;
    i = 0;
    while ((i<km)) {
      t = ((t)+(2));
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ km: limit.kmmin }, { km: limit.kmmax }];
},
  dapAn: { python: "def solve(km):\n    t = 5\n    i = 0\n    while i < km:\n        t = t + 2\n        i = i + 1\n    return t\n\nkm = int(input())\nprint(solve(km))" },
  starter: "def solve(km):\n    return 0\n\nkm = int(input())\nprint(solve(km))",
  idea: "Cộng 2 nghìn cho từng ki lô mét.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tiendien",
  cat: "doisong",
  level: "tb",
  rank: 7,
  title: "TIỀN ĐIỆN",
  tep: "TIENDIEN",
  story: "Cô giáo kéo bảng ở bến sông Hàn và gọi Na. lớp 3/4 im lặng để nghe cách tính tiền điện theo ba bậc. Bậc một đến 50 hôm nay của lớp, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. 50 số đầu giá 3 số tiếp theo đến 100 giá 5 mỗi số vượt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dùng 40 thì tiền là 120 dùng 80 thì tiền là 300. Tìm giúp tổ số tiền điện phải trả.",
  yeuCau: "Tính tiền điện của n ki lô watt giờ theo ba bậc giá 3, 5 và 7.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số ki lô watt giờ (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 200; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 200", limit: {"nmin": 1, "nmax": 200} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "40\n", output: "120", explain: "Dữ liệu vào là 40. Làm đúng quy tắc với dữ liệu đã cho thì được 120. Kết quả cần in là 120." },
    { input: "80\n", output: "300", explain: "Dữ liệu vào là 80. Làm đúng quy tắc với dữ liệu đã cho thì được 300. Kết quả cần in là 300." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((n<=50)) {
      return ((n)*(3));
    }
    if ((n<=100)) {
      return ((150)+(((((n)-(50)))*(5))));
    }
    return ((400)+(((((n)-(100)))*(7))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    if n <= 50:\n        return n * 3\n    if n <= 100:\n        return 150 + (n - 50) * 5\n    return 400 + (n - 100) * 7\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Tách ba bậc rồi nhân đơn giá.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "duoctien",
  cat: "doisong",
  level: "tb",
  rank: 8,
  title: "ĐỦ ĐỂ MUA",
  tep: "DUOCTIEN",
  story: "Sau tiết chào cờ, lớp 4/2 kéo ra gần cầu Rồng. Dũng cầm phấn, bắt đầu xem tiền có đủ mua số vở đã. Mua từ 5 quyển thì được bớt đúng, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Tiền phải trả bằng n nhân a nếu n từ 5 trở lên thì bớt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ mua 6 quyển giá 10 được bớt còn 50 có 55 nên. Báo lại cho cô YES nếu tiền đủ, NO nếu thiếu.",
  yeuCau: "Cho biết m có đủ trả tiền n quyển giá a, được bớt một quyển khi mua từ 5 quyển, hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số quyển vở (1 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên a — giá một quyển (2 ≤ a ≤ 1000). Dòng 3 ghi số nguyên m — số tiền đang có (2 ≤ m ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ n ≤ 1000000; 2 ≤ a ≤ 1000; 2 ≤ m ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 2 ≤ a ≤ 30; 2 ≤ m ≤ 200; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000; 2 ≤ a ≤ 1000; 2 ≤ m ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 2 ≤ a ≤ 30; 2 ≤ m ≤ 200", limit: {"nmin": 1, "nmax": 20, "amin": 2, "amax": 30, "mmin": 2, "mmax": 200} },
    { percent: 60, note: "1 ≤ n ≤ 1000000; 2 ≤ a ≤ 1000; 2 ≤ m ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000, "amin": 2, "amax": 1000, "mmin": 2, "mmax": 1000000} }
  ],
  examples: [
    { input: "6\n10\n55\n", output: "YES", explain: "Dữ liệu vào là 6 , 10 , 55. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "6\n10\n40\n", output: "NO", explain: "Dữ liệu vào là 6 , 10 , 40. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    a: rng.int(limit.amin, limit.amax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.a) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10),
    m: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  const m = o.m;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = ((n)*(a));
    if ((n>=5)) {
      t = ((t)-(a));
    }
    if ((t<=m)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin, a: limit.amin, m: limit.mmin }, { n: limit.nmax, a: limit.amax, m: limit.mmax }];
},
  dapAn: { python: "def solve(n, a, m):\n    t = n * a\n    if n >= 5:\n        t = t - a\n    if t <= m:\n        return True\n    return False\n\nn = int(input())\na = int(input())\nm = int(input())\nket = solve(n, a, m)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a, m):\n    return False\n\nn = int(input())\na = int(input())\nm = int(input())\nket = solve(n, a, m)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Tính tiền sau khi bớt rồi so với m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "diemtb",
  cat: "doisong",
  level: "tb",
  rank: 9,
  title: "ĐIỂM TRUNG BÌNH",
  tep: "DIEMTB",
  story: "Thảo đến bãi biển Mỹ Khê từ sớm, xếp sẵn đồ dùng. Khi lớp 4/5 vào đủ, cả nhóm tính điểm trung bình nguyên của ba bài. Phần lẻ sau khi chia ba thì bỏ, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng ba điểm lại rồi chia cho 3 chỉ lấy phần nguyên của thương, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ba điểm 10 20 30 cộng được 60 chia 3 còn 20. Lập kết quả cho phần nguyên của điểm trung bình ba bài.",
  yeuCau: "Tính phần nguyên khi chia tổng ba điểm cho 3.",
  inputSpec: "Dòng 1 ghi số nguyên a — điểm bài một (1 ≤ a ≤ 1000000). Dòng 2 ghi số nguyên b — điểm bài hai (1 ≤ b ≤ 1000000). Dòng 3 ghi số nguyên c — điểm bài ba (1 ≤ c ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ a ≤ 10; 1 ≤ b ≤ 10; 1 ≤ c ≤ 10; 60% số test còn lại ứng với 1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ a ≤ 10; 1 ≤ b ≤ 10; 1 ≤ c ≤ 10", limit: {"amin": 1, "amax": 10, "bmin": 1, "bmax": 10, "cmin": 1, "cmax": 10} },
    { percent: 60, note: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000", limit: {"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000, "cmin": 1, "cmax": 1000000} }
  ],
  examples: [
    { input: "10\n20\n30\n", output: "20", explain: "Dữ liệu vào là 10 , 20 , 30. Làm đúng quy tắc với dữ liệu đã cho thì được 20. Kết quả cần in là 20." },
    { input: "5\n8\n11\n", output: "8", explain: "Dữ liệu vào là 5 , 8 , 11. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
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
    return Math.floor((((((a)+(b)))+(c)))/(3));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(a, b, c):\n    return (a + b + c) // 3\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))" },
  starter: "def solve(a, b, c):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))",
  idea: "Cộng ba điểm rồi chia nguyên cho 3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ditap",
  cat: "doisong",
  level: "nc",
  rank: 5,
  title: "ĐI VÀ NGHỈ",
  tep: "DITAP",
  story: "Trên bàn ở chợ Hàn buổi sớm có một tờ giấy ghi quy tắc. Phúc đọc to cho lớp 5/1 rồi cùng tính số phút đi bộ có nghỉ giữa. Mỗi lượt đi hết v mét mất t, nên cô cho các bạn xem lại tờ giấy quy tắc thêm một lần cuối cùng. Đi một lượt thì cộng t phút và thêm v mét tới nơi thì dừng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đi 20 mét mỗi lượt 8 mét mất 3 phút thì hết. Xác định giúp các bạn tổng số phút cho đến khi đi đủ quãng đường.",
  yeuCau: "Tính số phút để đi đủ s mét, mỗi lượt đi v mét mất t phút và nghỉ 5 phút nếu chưa tới.",
  inputSpec: "Dòng 1 ghi số nguyên s — quãng đường mét cần đi (2 ≤ s ≤ 1000000). Dòng 2 ghi số nguyên v — số mét đi trong một lượt (2 ≤ v ≤ 1000). Dòng 3 ghi số nguyên t — số phút của một lượt đi (2 ≤ t ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ s ≤ 1000000; 2 ≤ v ≤ 1000; 2 ≤ t ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ s ≤ 80; 2 ≤ v ≤ 20; 2 ≤ t ≤ 15; 60% số test còn lại ứng với 2 ≤ s ≤ 1000000; 2 ≤ v ≤ 1000; 2 ≤ t ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ s ≤ 80; 2 ≤ v ≤ 20; 2 ≤ t ≤ 15", limit: {"smin": 2, "smax": 80, "vmin": 2, "vmax": 20, "tmin": 2, "tmax": 15} },
    { percent: 60, note: "2 ≤ s ≤ 1000000; 2 ≤ v ≤ 1000; 2 ≤ t ≤ 100", limit: {"smin": 2, "smax": 1000000, "vmin": 2, "vmax": 1000, "tmin": 2, "tmax": 100} }
  ],
  examples: [
    { input: "20\n8\n3\n", output: "19", explain: "Dữ liệu vào là 20 , 8 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 19. Kết quả cần in là 19." },
    { input: "10\n6\n4\n", output: "13", explain: "Dữ liệu vào là 10 , 6 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
  ],
  gen: function (rng, limit) {
  return {
    s: rng.int(limit.smin, limit.smax),
    v: rng.int(limit.vmin, limit.vmax),
    t: rng.int(limit.tmin, limit.tmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.s, limit.smin, limit.smax) && SoanDe.soNguyen(obj.v, limit.vmin, limit.vmax) && SoanDe.soNguyen(obj.t, limit.tmin, limit.tmax);
},
  format: function (obj) {
  return String(obj.s) + "\n" + String(obj.v) + "\n" + String(obj.t);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    s: parseInt(lines[0], 10),
    v: parseInt(lines[1], 10),
    t: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const s = o.s;
  const v = o.v;
  const t = o.t;
  let d = 0;
  let tong = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    tong = 0;
    while ((d<s)) {
      d = ((d)+(v));
      tong = ((tong)+(t));
      if ((d>=s)) {
        return tong;
      }
      tong = ((tong)+(5));
    }
    return tong;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: limit.smin, v: limit.vmin, t: limit.tmin }, { s: limit.smax, v: limit.vmax, t: limit.tmax }];
},
  dapAn: { python: "def solve(s, v, t):\n    d = 0\n    tong = 0\n    while d < s:\n        d = d + v\n        tong = tong + t\n        if d >= s:\n            return tong\n        tong = tong + 5\n    return tong\n\ns = int(input())\nv = int(input())\nt = int(input())\nprint(solve(s, v, t))" },
  starter: "def solve(s, v, t):\n    return 0\n\ns = int(input())\nv = int(input())\nt = int(input())\nprint(solve(s, v, t))",
  idea: "Cộng t mỗi lượt và cộng 5 nếu chưa tới.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tienbus",
  cat: "doisong",
  level: "nc",
  rank: 6,
  title: "VÉ XE BUÝT",
  tep: "TIENBUS",
  story: "Buổi sinh hoạt ở bảo tàng Điêu khắc Chăm vừa kết thúc. lớp 5/2 ở lại, nhờ Giang tính tiền xe buýt theo cụm 10 ki. Mỗi cụm 10 ki lô mét giá 8, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cứ đủ 10 ki lô mét thì cộng 8 nghìn và bớt 10 phần còn, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ đi 25 ki lô mét thì tiền là 21 nghìn. Đưa ra số tiền vé xe buýt theo nghìn đồng.",
  yeuCau: "Tính tiền xe: mỗi 10 ki lô mét giá 8 nghìn, số ki lô mét lẻ giá 1 nghìn mỗi ki lô mét.",
  inputSpec: "Dòng duy nhất ghi số nguyên km — số ki lô mét (1 ≤ km ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ km ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ km ≤ 80; 60% số test còn lại ứng với 1 ≤ km ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ km ≤ 80", limit: {"kmmin": 1, "kmmax": 80} },
    { percent: 60, note: "1 ≤ km ≤ 1000000", limit: {"kmmin": 1, "kmmax": 1000000} }
  ],
  examples: [
    { input: "25\n", output: "21", explain: "Dữ liệu vào là 25. Làm đúng quy tắc với dữ liệu đã cho thì được 21. Kết quả cần in là 21." },
    { input: "12\n", output: "10", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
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
  let km = o.km;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 0;
    while ((km>=10)) {
      km = ((km)-(10));
      t = ((t)+(8));
    }
    t = ((t)+(km));
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ km: limit.kmmin }, { km: limit.kmmax }];
},
  dapAn: { python: "def solve(km):\n    t = 0\n    while km >= 10:\n        km = km - 10\n        t = t + 8\n    t = t + km\n    return t\n\nkm = int(input())\nprint(solve(km))" },
  starter: "def solve(km):\n    return 0\n\nkm = int(input())\nprint(solve(km))",
  idea: "Trừ 10 và cộng 8, phần lẻ cộng thẳng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongthang",
  cat: "ngaygio",
  level: "de",
  rank: 7,
  title: "TỔNG THÁNG",
  tep: "TONGTHANG",
  story: "Gió nhẹ ngoài bán đảo Sơn Trà. Hiếu trải các mảnh giấy xuống đất và lớp 5/3 cùng đổi số năm và số tháng lẻ ra. Mỗi năm tính tròn 12 tháng rồi cộng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Bắt đầu từ m tháng mỗi năm cộng thêm 12 tháng cộng đủ y năm, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 3 năm và 5 tháng thì tổng là 41 tháng. Hãy tính tổng số tháng của y năm và m tháng.",
  yeuCau: "Đổi y năm và m tháng lẻ ra tổng số tháng.",
  inputSpec: "Dòng 1 ghi số nguyên y — số năm (1 ≤ y ≤ 1000000). Dòng 2 ghi số nguyên m — số tháng lẻ (1 ≤ m ≤ 12).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ y ≤ 1000000; 1 ≤ m ≤ 12.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ y ≤ 20; 1 ≤ m ≤ 12; 60% số test còn lại ứng với 1 ≤ y ≤ 1000000; 1 ≤ m ≤ 12.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ y ≤ 20; 1 ≤ m ≤ 12", limit: {"ymin": 1, "ymax": 20, "mmin": 1, "mmax": 12} },
    { percent: 60, note: "1 ≤ y ≤ 1000000; 1 ≤ m ≤ 12", limit: {"ymin": 1, "ymax": 1000000, "mmin": 1, "mmax": 12} }
  ],
  examples: [
    { input: "3\n5\n", output: "41", explain: "Dữ liệu vào là 3 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 41. Kết quả cần in là 41." },
    { input: "2\n8\n", output: "32", explain: "Dữ liệu vào là 2 , 8. Làm đúng quy tắc với dữ liệu đã cho thì được 32. Kết quả cần in là 32." },
  ],
  gen: function (rng, limit) {
  return {
    y: rng.int(limit.ymin, limit.ymax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.y) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    y: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const y = o.y;
  const m = o.m;
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = m;
    i = 0;
    while ((i<y)) {
      t = ((t)+(12));
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ y: limit.ymin, m: limit.mmin }, { y: limit.ymax, m: limit.mmax }];
},
  dapAn: { python: "def solve(y, m):\n    t = m\n    i = 0\n    while i < y:\n        t = t + 12\n        i = i + 1\n    return t\n\ny = int(input())\nm = int(input())\nprint(solve(y, m))" },
  starter: "def solve(y, m):\n    return 0\n\ny = int(input())\nm = int(input())\nprint(solve(y, m))",
  idea: "Cộng 12 cho từng năm rồi cộng m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buoisang",
  cat: "ngaygio",
  level: "de",
  rank: 8,
  title: "BUỔI SÁNG",
  tep: "BUOISANG",
  story: "Trong chân núi Ngũ Hành Sơn, tiếng cười còn vang. Ly vỗ tay ra hiệu, tổ trực nhật bắt đầu xem giờ h có thuộc buổi sáng không. Buổi sáng tính từ 5 giờ đến trước, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Nếu giờ từ 5 trở lên và còn nhỏ hơn 12 thì in YES, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 8 giờ là buổi sáng nên in YES 14 giờ in NO. Các bạn cần tìm YES nếu là buổi sáng, NO nếu không.",
  yeuCau: "Cho biết giờ h có nằm trong buổi sáng từ 5 giờ đến trước 12 giờ hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên h — giờ theo đồng hồ 24 giờ (0 ≤ h ≤ 23).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "0 ≤ h ≤ 23.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 15; 60% số test còn lại ứng với 0 ≤ h ≤ 23.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 15", limit: {"hmin": 0, "hmax": 15} },
    { percent: 60, note: "0 ≤ h ≤ 23", limit: {"hmin": 0, "hmax": 23} }
  ],
  examples: [
    { input: "8\n", output: "YES", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "14\n", output: "NO", explain: "Dữ liệu vào là 14. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  const h = o.h;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((h>=5)) {
      if ((h<12)) {
        return true;
      }
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ h: limit.hmin }, { h: limit.hmax }];
},
  dapAn: { python: "def solve(h):\n    if h >= 5:\n        if h < 12:\n            return True\n    return False\n\nh = int(input())\nket = solve(h)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(h):\n    return False\n\nh = int(input())\nket = solve(h)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Đúng khi giờ từ 5 đến 11.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tuanle",
  cat: "ngaygio",
  level: "de",
  rank: 9,
  title: "TUẦN VÀ NGÀY",
  tep: "TUANLE",
  story: "Thầy tổng phụ trách ghé công viên 29 tháng 3 đúng lúc đội sao đỏ đang rối. Thầy nhờ Sơn đổi số ngày ra tuần và ngày lẻ. Một tuần tính đủ 7 ngày hôm nay, và các bạn chép quy tắc vào mép vở trước khi cầm bút tính thử một phép nhỏ. Lấy số tuần là số lần đủ 7 ngày phần ngày chưa đủ một tuần, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 20 ngày là 2 tuần và 6 ngày. Cô nhờ cả lớp xác định số tuần đủ và số ngày còn lẻ.",
  yeuCau: "Đổi n ngày ra số tuần đủ 7 ngày và số ngày còn lại.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — tổng số ngày (8 ≤ n ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: số tuần và số ngày lẻ.",
  gioiHan: "8 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 8 ≤ n ≤ 60; 60% số test còn lại ứng với 8 ≤ n ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "8 ≤ n ≤ 60", limit: {"nmin": 8, "nmax": 60} },
    { percent: 60, note: "8 ≤ n ≤ 1000000", limit: {"nmin": 8, "nmax": 1000000} }
  ],
  examples: [
    { input: "20\n", output: "2 6", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 2 6. Kết quả cần in là 2 6." },
    { input: "30\n", output: "4 2", explain: "Dữ liệu vào là 30. Làm đúng quy tắc với dữ liệu đã cho thì được 4 2. Kết quả cần in là 4 2." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return [Math.floor((n)/(7)),((n)%(7))];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    return (n // 7, n % 7)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Chia cho 7 lấy thương và phần dư.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demthu",
  cat: "ngaygio",
  level: "tb",
  rank: 7,
  title: "ĐẾM THỨ SÁU",
  tep: "DEMTHU",
  story: "Cuối buổi ở nhà thiếu nhi quận, câu lạc bộ tin học còn một việc chưa xong. Trâm ngồi xuống và đếm số ngày thứ Sáu trong n ngày. Thứ được đánh 0 là Chủ nhật, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Ngày đầu có thứ k ngày sau tăng một và quay lại 0 khi tới, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 20 ngày bắt đầu từ thứ 3 thì có 3 ngày thứ. In ra số ngày thứ Sáu trong đoạn n ngày.",
  yeuCau: "Đếm có bao nhiêu ngày thứ Sáu trong n ngày liên tiếp, ngày đầu là thứ k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngày cần xét (1 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — thứ của ngày đầu, 0 là Chủ nhật (0 ≤ k ≤ 6).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000; 0 ≤ k ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 0 ≤ k ≤ 6; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000; 0 ≤ k ≤ 6.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 0 ≤ k ≤ 6", limit: {"nmin": 1, "nmax": 40, "kmin": 0, "kmax": 6} },
    { percent: 60, note: "1 ≤ n ≤ 1000000; 0 ≤ k ≤ 6", limit: {"nmin": 1, "nmax": 1000000, "kmin": 0, "kmax": 6} }
  ],
  examples: [
    { input: "20\n3\n", output: "3", explain: "Dữ liệu vào là 20 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "15\n1\n", output: "2", explain: "Dữ liệu vào là 15 , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((((((k)+(i)))%(7))===5)) {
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
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    d = 0\n    i = 0\n    while i < n:\n        if (k + i) % 7 == 5:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Đếm các ngày có thứ bằng 5.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giochung",
  cat: "ngaygio",
  level: "tb",
  rank: 8,
  title: "GIỜ CÙNG NHAU",
  tep: "GIOCHUNG",
  story: "lớp 3/1 tổ chức trò chơi nhỏ tại câu lạc bộ cờ vua. Phần của cô Hoa là tính số phút hai bạn cùng có mặt. Mỗi bạn có một đoạn phút từ lúc, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Lấy mốc vào muộn hơn và mốc ra sớm hơn nếu mốc ra còn sau, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ một bạn từ phút 10 đến 100 bạn kia từ 40. Giúp cô Hoa tìm số phút hai đoạn thời gian chồng lên nhau.",
  yeuCau: "Tính số phút chung của hai đoạn thời gian, in 0 nếu hai đoạn không chồng nhau.",
  inputSpec: "Dòng 1 ghi số nguyên a — phút bắt đầu của bạn một (0 ≤ a ≤ 1440). Dòng 2 ghi số nguyên b — phút kết thúc của bạn một (0 ≤ b ≤ 1440). Dòng 3 ghi số nguyên c — phút bắt đầu của bạn hai (0 ≤ c ≤ 1440). Dòng 4 ghi số nguyên d — phút kết thúc của bạn hai (0 ≤ d ≤ 1440).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ a ≤ 1440; 0 ≤ b ≤ 1440; 0 ≤ c ≤ 1440; 0 ≤ d ≤ 1440.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ a ≤ 200; 0 ≤ b ≤ 200; 0 ≤ c ≤ 200; 0 ≤ d ≤ 200; 60% số test còn lại ứng với 0 ≤ a ≤ 1440; 0 ≤ b ≤ 1440; 0 ≤ c ≤ 1440; 0 ≤ d ≤ 1440.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ a ≤ 200; 0 ≤ b ≤ 200; 0 ≤ c ≤ 200; 0 ≤ d ≤ 200", limit: {"amin": 0, "amax": 200, "bmin": 0, "bmax": 200, "cmin": 0, "cmax": 200, "dmin": 0, "dmax": 200} },
    { percent: 60, note: "0 ≤ a ≤ 1440; 0 ≤ b ≤ 1440; 0 ≤ c ≤ 1440; 0 ≤ d ≤ 1440", limit: {"amin": 0, "amax": 1440, "bmin": 0, "bmax": 1440, "cmin": 0, "cmax": 1440, "dmin": 0, "dmax": 1440} }
  ],
  examples: [
    { input: "10\n100\n40\n80\n", output: "40", explain: "Dữ liệu vào là 10 , 100 , 40 , 80. Làm đúng quy tắc với dữ liệu đã cho thì được 40. Kết quả cần in là 40." },
    { input: "10\n50\n30\n90\n", output: "20", explain: "Dữ liệu vào là 10 , 50 , 30 , 90. Làm đúng quy tắc với dữ liệu đã cho thì được 20. Kết quả cần in là 20." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    lo = a;
    if ((c>lo)) {
      lo = c;
    }
    hi = b;
    if ((d<hi)) {
      hi = d;
    }
    if ((hi>lo)) {
      return ((hi)-(lo));
    }
    return 0;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin, d: limit.dmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax, d: limit.dmax }];
},
  dapAn: { python: "def solve(a, b, c, d):\n    lo = a\n    if c > lo:\n        lo = c\n    hi = b\n    if d < hi:\n        hi = d\n    if hi > lo:\n        return hi - lo\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nprint(solve(a, b, c, d))" },
  starter: "def solve(a, b, c, d):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nprint(solve(a, b, c, d))",
  idea: "Hiệu của điểm vào muộn và điểm ra sớm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demnghi",
  cat: "ngaygio",
  level: "tb",
  rank: 9,
  title: "NGÀY NGHỈ",
  tep: "DEMNGHI",
  story: "Một hộp đồ được chuyển tới phòng âm nhạc. thầy Nam mở nắp, mời lớp 3/4 cùng đếm số ngày Chủ nhật và thứ Bảy. Thứ 0 là Chủ nhật và thứ 6, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Ngày đầu có thứ k các ngày sau tăng dần và quay về 0 sau, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 14 ngày bắt đầu từ thứ 2 thì có 4 ngày nghỉ. Cho biết số ngày Chủ nhật hoặc thứ Bảy.",
  yeuCau: "Đếm số ngày Chủ nhật và thứ Bảy trong n ngày, ngày đầu là thứ k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngày cần xét (1 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — thứ của ngày đầu, 0 là Chủ nhật (0 ≤ k ≤ 6).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000; 0 ≤ k ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 0 ≤ k ≤ 6; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000; 0 ≤ k ≤ 6.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 0 ≤ k ≤ 6", limit: {"nmin": 1, "nmax": 40, "kmin": 0, "kmax": 6} },
    { percent: 60, note: "1 ≤ n ≤ 1000000; 0 ≤ k ≤ 6", limit: {"nmin": 1, "nmax": 1000000, "kmin": 0, "kmax": 6} }
  ],
  examples: [
    { input: "14\n2\n", output: "4", explain: "Dữ liệu vào là 14 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "10\n1\n", output: "2", explain: "Dữ liệu vào là 10 , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let w = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      w = ((((k)+(i)))%(7));
      if ((w===0)) {
        d = ((d)+(1));
      }
      if ((w===6)) {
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
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    d = 0\n    i = 0\n    while i < n:\n        w = (k + i) % 7\n        if w == 0:\n            d = d + 1\n        if w == 6:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Đếm thứ 0 và thứ 6.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doiphut",
  cat: "ngaygio",
  level: "nc",
  rank: 5,
  title: "ĐỔI PHÚT DÀI",
  tep: "DOIPHUT",
  story: "Trên sân khấu xưởng gấp giấy, lớp 4/2 đang tập một tiết mục. cô Lan phụ trách đổi một số phút lớn ra ngày giờ. Một ngày có 1440 phút và một giờ, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cứ đủ 1440 phút thì tính một ngày và bớt 1440 phần còn cứ đủ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 2000 phút là 1 ngày 9 giờ 20 phút. Viết kết quả của số ngày, số giờ và số phút còn lại.",
  yeuCau: "Đổi p phút ra số ngày, số giờ và số phút còn lại.",
  inputSpec: "Dòng duy nhất ghi số nguyên p — tổng số phút (100 ≤ p ≤ 1000000).",
  outputSpec: "In ra ba số trên một dòng: số ngày, số giờ và số phút.",
  gioiHan: "100 ≤ p ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 100 ≤ p ≤ 5000; 60% số test còn lại ứng với 100 ≤ p ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "100 ≤ p ≤ 5000", limit: {"pmin": 100, "pmax": 5000} },
    { percent: 60, note: "100 ≤ p ≤ 1000000", limit: {"pmin": 100, "pmax": 1000000} }
  ],
  examples: [
    { input: "2000\n", output: "1 9 20", explain: "Dữ liệu vào là 2000. Làm đúng quy tắc với dữ liệu đã cho thì được 1 9 20. Kết quả cần in là 1 9 20." },
    { input: "4000\n", output: "2 18 40", explain: "Dữ liệu vào là 4000. Làm đúng quy tắc với dữ liệu đã cho thì được 2 18 40. Kết quả cần in là 2 18 40." },
  ],
  gen: function (rng, limit) {
  return {
    p: rng.int(limit.pmin, limit.pmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.p, limit.pmin, limit.pmax);
},
  format: function (obj) {
  return String(obj.p);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    p: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  let p = o.p;
  let d = 0;
  let h = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((p>=1440)) {
      p = ((p)-(1440));
      d = ((d)+(1));
    }
    h = 0;
    while ((p>=60)) {
      p = ((p)-(60));
      h = ((h)+(1));
    }
    return [d,h,p];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ p: limit.pmin }, { p: limit.pmax }];
},
  dapAn: { python: "def solve(p):\n    d = 0\n    while p >= 1440:\n        p = p - 1440\n        d = d + 1\n    h = 0\n    while p >= 60:\n        p = p - 60\n        h = h + 1\n    return (d, h, p)\n\np = int(input())\nket = solve(p)\nprint(*ket)" },
  starter: "def solve(p):\n    return [0]\n\np = int(input())\nket = solve(p)\nprint(*ket)",
  idea: "Trừ 1440 từng ngày rồi trừ 60 từng giờ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ngaytoi",
  cat: "ngaygio",
  level: "nc",
  rank: 6,
  title: "ĐẾN ĐÚNG THỨ",
  tep: "NGAYTOI",
  story: "Mưa lất phất ngoài cửa, lớp 4/5 ở lại vườn cây của trường. bác Tư đề nghị cả lớp đếm số ngày phải chờ đến đúng thứ. Nếu hôm nay đã là thứ t, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Mỗi ngày thứ tăng một tới 7 thì quay về 0 đếm số ngày, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ từ thứ 1 đến thứ 5 thì chờ 4 ngày. Tìm giúp tổ số ngày phải chờ.",
  yeuCau: "Đếm phải chờ bao nhiêu ngày để từ thứ k tới đúng thứ t.",
  inputSpec: "Dòng 1 ghi số nguyên k — thứ hôm nay, 0 là Chủ nhật (0 ≤ k ≤ 6). Dòng 2 ghi số nguyên t — thứ cần tới (0 ≤ t ≤ 6).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ k ≤ 6; 0 ≤ t ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ k ≤ 5; 1 ≤ t ≤ 5; 60% số test còn lại ứng với 0 ≤ k ≤ 6; 0 ≤ t ≤ 6.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ k ≤ 5; 1 ≤ t ≤ 5", limit: {"kmin": 1, "kmax": 5, "tmin": 1, "tmax": 5} },
    { percent: 60, note: "0 ≤ k ≤ 6; 0 ≤ t ≤ 6", limit: {"kmin": 0, "kmax": 6, "tmin": 0, "tmax": 6} }
  ],
  examples: [
    { input: "1\n5\n", output: "4", explain: "Dữ liệu vào là 1 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "3\n1\n", output: "5", explain: "Dữ liệu vào là 3 , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  return {
    k: rng.int(limit.kmin, limit.kmax),
    t: rng.int(limit.tmin, limit.tmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax) && SoanDe.soNguyen(obj.t, limit.tmin, limit.tmax);
},
  format: function (obj) {
  return String(obj.k) + "\n" + String(obj.t);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    k: parseInt(lines[0], 10),
    t: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  let k = o.k;
  const t = o.t;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((k!==t)) {
      k = ((k)+(1));
      if ((k===7)) {
        k = 0;
      }
      d = ((d)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ k: limit.kmin, t: limit.tmin }, { k: limit.kmax, t: limit.tmax }];
},
  dapAn: { python: "def solve(k, t):\n    d = 0\n    while k != t:\n        k = k + 1\n        if k == 7:\n            k = 0\n        d = d + 1\n    return d\n\nk = int(input())\nt = int(input())\nprint(solve(k, t))" },
  starter: "def solve(k, t):\n    return 0\n\nk = int(input())\nt = int(input())\nprint(solve(k, t))",
  idea: "Tăng thứ và cuộn ở 7 cho đến khi gặp t.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tonglech",
  cat: "dayso",
  level: "de",
  rank: 7,
  title: "TỔNG VỊ TRÍ LẺ",
  tep: "TONGVILE",
  story: "Sáng thứ bảy, ao cá phía sau đông hơn thường lệ. chú Hải cùng lớp 5/1 đang cộng các số đứng ở vị trí lẻ. Vị trí đếm từ 0 hôm nay, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đi từ trái sang phải vị trí bắt đầu là 0 chỉ cộng phần tử, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 7 2 thì cộng 1 và 2 được 3. Báo lại cho cô tổng các phần tử ở vị trí lẻ.",
  yeuCau: "Tính tổng các phần tử đứng ở vị trí lẻ, vị trí đầu tiên tính là 0.",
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
    { input: "4\n4 1 7 2\n", output: "3", explain: "Dữ liệu vào là 4 , 4 1 7 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "5\n5 3 3 8 1\n", output: "11", explain: "Dữ liệu vào là 5 , 5 3 3 8 1. Làm đúng quy tắc với dữ liệu đã cho thì được 11. Kết quả cần in là 11." },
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
      if ((((i)%(2))!==0)) {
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        if i % 2 != 0:\n            s = s + a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng a[i] khi i lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongtruoc",
  cat: "dayso",
  level: "de",
  rank: 8,
  title: "TỔNG DỒN",
  tep: "TONGDON",
  story: "Nhân dịp ngày Nhà giáo Việt Nam, lớp 5/2 nhận một việc ở khu trại hè. Bạn bà Năm xung phong tính tổng dồn từ đầu dãy đến từng. Số thứ i là tổng của i phần, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đi từ trái sang phải cộng dần từng số và ghi tổng mới ngay sau, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 cho các tổng 1 rồi 3 rồi 6. Lập kết quả cho dãy các tổng dồn.",
  yeuCau: "Với mỗi vị trí, in tổng các phần tử từ đầu dãy đến vị trí đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra n số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "3\n1 2 3\n", output: "1 3 6", explain: "Dữ liệu vào là 3 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 1 3 6. Kết quả cần in là 1 3 6." },
    { input: "4\n2 5 1 4\n", output: "2 7 8 12", explain: "Dữ liệu vào là 4 , 2 5 1 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2 7 8 12. Kết quả cần in là 2 7 8 12." },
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
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      b.push(s);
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i]\n        b.append(s)\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Cộng dồn và ghi từng tổng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lonthu2",
  cat: "dayso",
  level: "de",
  rank: 9,
  title: "LỚN THỨ HAI",
  tep: "LONTHU2",
  story: "Sáng nay xe buýt đưa đón thoang thoảng mùi giấy mới. ông Bình mở vở, cùng lớp 5/3 tìm số lớn thứ hai trong dãy. Hai số bằng nhau vẫn được tính, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Giữ số lớn nhất và số đứng ngay sau nó gặp số lớn hơn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 7 2 có số lớn nhất 7 và số. Xác định giúp các bạn giá trị lớn thứ hai trong dãy.",
  yeuCau: "Tìm giá trị lớn thứ hai trong dãy. Số bằng nhau được tính đủ số lần xuất hiện.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 50} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n4 1 7 2\n", output: "4", explain: "Dữ liệu vào là 4 , 4 1 7 2. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "4\n9 3 8 5\n", output: "8", explain: "Dữ liệu vào là 4 , 9 3 8 5. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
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
  let m1 = 0;
  let m2 = 0;
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m1 = a[0];
    m2 = a[1];
    if ((m2>m1)) {
      t = m1;
      m1 = m2;
      m2 = t;
    }
    i = 2;
    while ((i<n)) {
      if ((a[i]>m1)) {
        m2 = m1;
        m1 = a[i];
      } else if ((a[i]>m2)) {
        m2 = a[i];
      }
      i = ((i)+(1));
    }
    return m2;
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
  dapAn: { python: "def solve(n, a):\n    m1 = a[0]\n    m2 = a[1]\n    if m2 > m1:\n        t = m1\n        m1 = m2\n        m2 = t\n    i = 2\n    while i < n:\n        if a[i] > m1:\n            m2 = m1\n            m1 = a[i]\n        elif a[i] > m2:\n            m2 = a[i]\n        i = i + 1\n    return m2\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Theo dõi giá trị lớn nhất và lớn kế.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongbang",
  cat: "dayso",
  level: "tb",
  rank: 7,
  title: "HAI SỐ THÀNH K",
  tep: "HAITONG",
  story: "Cô giáo kéo bảng ở phòng tập nấu ăn và gọi cô Yến. tổ trực nhật im lặng để nghe cách xem có hai số khác vị trí cộng. Hai số phải đứng ở hai vị trí, rồi cô mời cả tổ nhắc lại thành tiếng cho bạn nào ngồi xa vẫn nghe cho kịp. Thử mọi cặp hai vị trí khác nhau nếu có cặp cộng đúng bằng k, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 5 2 với k bằng 6 có 1 cộng. Đưa ra YES nếu có hai số cộng bằng k, NO nếu không.",
  yeuCau: "Cho biết trong dãy có hai phần tử ở hai vị trí khác nhau cộng lại bằng k hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi số nguyên k — tổng cần đạt (2 ≤ k ≤ 2000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 400; 2 ≤ k ≤ 2000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 2 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 2 ≤ k ≤ 2000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 2 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 40, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 400; 2 ≤ k ≤ 2000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 400, "kmin": 2, "kmax": 2000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n6\n1 4 5 2\n", output: "YES", explain: "Dữ liệu vào là 4 , 6 , 1 4 5 2. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n10\n1 2 3\n", output: "NO", explain: "Dữ liệu vào là 3 , 10 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      while ((j<n)) {
        if ((((a[i])+(a[j]))===k)) {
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
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[i] + a[j] == k:\n                return True\n            j = j + 1\n        i = i + 1\n    return False\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, k, a):\n    return False\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Thử mọi cặp i nhỏ hơn j.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongke",
  cat: "dayso",
  level: "tb",
  rank: 8,
  title: "CẶP KỀ LỚN",
  tep: "CAPKE",
  story: "Sau tiết chào cờ, đội sao đỏ kéo ra hội chợ sách. Minh cầm phấn, bắt đầu tìm tổng lớn nhất của hai số đứng. Chỉ cộng hai ô kề nhau hôm nay, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Cộng từng cặp hai số đứng liền giữ lại tổng lớn nhất trong các cặp, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 5 2 8 có cặp 2 và 8 cộng. Hãy tính tổng lớn nhất của hai phần tử kề nhau.",
  yeuCau: "Tìm tổng lớn nhất của hai phần tử đứng cạnh nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 5 2 8\n", output: "10", explain: "Dữ liệu vào là 4 , 1 5 2 8. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
    { input: "4\n4 1 6 3\n", output: "9", explain: "Dữ liệu vào là 4 , 4 1 6 3. Làm đúng quy tắc với dữ liệu đã cho thì được 9. Kết quả cần in là 9." },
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
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = ((a[0])+(a[1]));
    i = 1;
    while ((i<((n)-(1)))) {
      s = ((a[i])+(a[((i)+(1))]));
      if ((s>m)) {
        m = s;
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
  dapAn: { python: "def solve(n, a):\n    m = a[0] + a[1]\n    i = 1\n    while i < n - 1:\n        s = a[i] + a[i + 1]\n        if s > m:\n            m = s\n        i = i + 1\n    return m\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Giữ tổng kề lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cumtang",
  cat: "dayso",
  level: "tb",
  rank: 9,
  title: "CỤM TĂNG",
  tep: "CUMTANG",
  story: "Lan đến sân hội khỏe từ sớm, xếp sẵn đồ dùng. Khi câu lạc bộ tin học vào đủ, cả nhóm tìm đoạn tăng liên tiếp dài nhất. Đoạn phải gồm các ô đứng liền, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đi từ trái sang phải số sau lớn hơn số trước thì nối dài đoạn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 1 2 có đoạn tăng dài nhất gồm. Các bạn cần tìm độ dài đoạn tăng liên tiếp dài nhất.",
  yeuCau: "Tìm độ dài lớn nhất của một đoạn các số đứng liền, mỗi số lớn hơn số ngay trước.",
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
    { input: "5\n1 2 3 1 2\n", output: "3", explain: "Dữ liệu vào là 5 , 1 2 3 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "7\n4 1 2 1 2 3 4\n", output: "4", explain: "Dữ liệu vào là 7 , 4 1 2 1 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let m = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dai = 1;
    m = 1;
    i = 1;
    while ((i<n)) {
      if ((a[i]>a[((i)-(1))])) {
        dai = ((dai)+(1));
        if ((dai>m)) {
          m = dai;
        }
      } else {
        dai = 1;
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
  dapAn: { python: "def solve(n, a):\n    dai = 1\n    m = 1\n    i = 1\n    while i < n:\n        if a[i] > a[i - 1]:\n            dai = dai + 1\n            if dai > m:\n                m = dai\n        else:\n            dai = 1\n        i = i + 1\n    return m\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Kéo dài khi số sau lớn hơn, không thì đặt lại.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daylech",
  cat: "dayso",
  level: "nc",
  rank: 5,
  title: "ĐỘ LỆCH KỀ",
  tep: "DAYLECH",
  story: "Trên bàn ở lễ khai giảng có một tờ giấy ghi quy tắc. Hà đọc to cho lớp 3/1 rồi cùng ghi độ chênh của từng cặp số đứng. Độ chênh luôn là số không âm, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Với mỗi cặp hai số liền nhau lấy số lớn trừ số nhỏ rồi ghi, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 2 2 cho các độ chênh 3 2 0. Cô nhờ cả lớp xác định dãy các độ chênh của hai phần tử kề nhau.",
  yeuCau: "In độ chênh của từng cặp phần tử đứng cạnh nhau, lấy số lớn trừ số nhỏ.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra n trừ 1 số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 4 2 2\n", output: "3 2 0", explain: "Dữ liệu vào là 4 , 1 4 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3 2 0. Kết quả cần in là 3 2 0." },
    { input: "3\n5 1 8\n", output: "4 7", explain: "Dữ liệu vào là 3 , 5 1 8. Làm đúng quy tắc với dữ liệu đã cho thì được 4 7. Kết quả cần in là 4 7." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 1;
    while ((i<n)) {
      if ((a[i]>=a[((i)-(1))])) {
        b.push(((a[i])-(a[((i)-(1))])));
      } else {
        b.push(((a[((i)-(1))])-(a[i])));
      }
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 1\n    while i < n:\n        if a[i] >= a[i - 1]:\n            b.append(a[i] - a[i - 1])\n        else:\n            b.append(a[i - 1] - a[i])\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Ghi hiệu không âm của từng cặp kề.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daymax",
  cat: "dayso",
  level: "nc",
  rank: 6,
  title: "MỐC TỪ TRÁI",
  tep: "MOCTRAI",
  story: "Buổi sinh hoạt ở đêm Trung thu xóm vừa kết thúc. lớp 3/4 ở lại, nhờ Khoa ghi số lớn nhất đã gặp từ đầu. Ô đầu giữ nguyên hôm nay của lớp, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đi từ trái sang phải mỗi ô ghi số lớn nhất trong các ô, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 2 5 cho dãy mốc 1 3 3 5. In ra dãy số lớn nhất tính đến từng vị trí.",
  yeuCau: "Với mỗi vị trí, in số lớn nhất trong đoạn từ đầu dãy đến vị trí đó.",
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
    { input: "4\n1 3 2 5\n", output: "1 3 3 5", explain: "Dữ liệu vào là 4 , 1 3 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được 1 3 3 5. Kết quả cần in là 1 3 3 5." },
    { input: "4\n4 1 6 6\n", output: "4 4 6 6", explain: "Dữ liệu vào là 4 , 4 1 6 6. Làm đúng quy tắc với dữ liệu đã cho thì được 4 4 6 6. Kết quả cần in là 4 4 6 6." },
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
  let m = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    m = a[0];
    i = 0;
    while ((i<n)) {
      if ((a[i]>m)) {
        m = a[i];
      }
      b.push(m);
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    m = a[0]\n    i = 0\n    while i < n:\n        if a[i] > m:\n            m = a[i]\n        b.append(m)\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Cập nhật mốc lớn và ghi ra từng ô.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demtangx",
  cat: "xau",
  level: "de",
  rank: 7,
  title: "CHỮ TĂNG",
  tep: "CHUTANG",
  story: "Gió nhẹ ngoài nhà văn hóa phường. My trải các mảnh giấy xuống đất và lớp 4/2 cùng đếm chỗ chữ sau đứng sau chữ trước. Chỉ so hai chữ đứng cạnh nhau, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từ trái sang phải chữ sau có thứ tự lớn hơn chữ ngay trước, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu abcde có 4 chỗ chữ sau lớn hơn chữ trước. Giúp My tìm số chỗ hai chữ liền có chữ sau lớn hơn.",
  yeuCau: "Đếm số vị trí mà chữ đứng sau lớn hơn chữ đứng ngay trước trong bảng chữ cái.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 100000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 60% số test còn lại ứng với độ dài xâu từ 2 đến 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20", limit: {"lmin": 2, "lmax": 20} },
    { percent: 60, note: "độ dài xâu từ 2 đến 100000", limit: {"lmin": 2, "lmax": 100000} }
  ],
  examples: [
    { input: "abcde\n", output: "4", explain: "Dữ liệu vào là abcde. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "ace\n", output: "2", explain: "Dữ liệu vào là ace. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
    i = 1;
    while ((i<(s).length)) {
      if (((s[i]).charCodeAt(0)>(s[((i)-(1))]).charCodeAt(0))) {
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
  dapAn: { python: "def solve(s):\n    d = 0\n    i = 1\n    while i < len(s):\n        if ord(s[i]) > ord(s[i - 1]):\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "So mã của hai chữ kề.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nuatruoc",
  cat: "xau",
  level: "de",
  rank: 8,
  title: "NỬA ĐẦU",
  tep: "NUATRUOC",
  story: "Trong hiệu sách trên đường Hà Huy Tập, tiếng cười còn vang. Tuấn vỗ tay ra hiệu, lớp 4/5 bắt đầu lấy nửa đầu của xâu. Nếu số chữ lẻ thì chữ giữa không, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đếm số chữ rồi chỉ giữ một nửa phía trái phần lẻ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự, và không bỏ sót ý. Ví dụ xâu abcdef giữ lại abc. Cho biết nửa đầu của xâu.",
  yeuCau: "In nửa đầu của xâu. Nếu số chữ lẻ thì chữ giữa thuộc nửa sau.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20", limit: {"lmin": 2, "lmax": 20} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000", limit: {"lmin": 2, "lmax": 2000} }
  ],
  examples: [
    { input: "abcdef\n", output: "abc", explain: "Dữ liệu vào là abcdef. Làm đúng quy tắc với dữ liệu đã cho thì được abc. Kết quả cần in là abc." },
    { input: "xyzpq\n", output: "xy", explain: "Dữ liệu vào là xyzpq. Làm đúng quy tắc với dữ liệu đã cho thì được xy. Kết quả cần in là xy." },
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
  let n = 0;
  let t = 0;
  let i = 0;
  let h = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    n = (s).length;
    t = "";
    i = 0;
    h = Math.floor((n)/(2));
    while ((i<h)) {
      t = ((t)+(s[i]));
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
  dapAn: { python: "def solve(s):\n    n = len(s)\n    t = ''\n    i = 0\n    h = n // 2\n    while i < h:\n        t = t + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Ghép các chữ từ đầu đến trước điểm giữa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xennguoc",
  cat: "xau",
  level: "de",
  rank: 9,
  title: "GHÉP NGƯỢC",
  tep: "GHEPNGUOC",
  story: "Thầy tổng phụ trách ghé tiệm bánh gần trường đúng lúc lớp 5/1 đang rối. Thầy nhờ An ghép mỗi chữ với chữ đối xứng phía. Chữ đầu ghép với chữ cuối hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từ trái sang phải mỗi chữ viết ra rồi viết ngay chữ đối diện, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu ab thành a b rồi b a ghép được abba. Viết kết quả của xâu sau khi ghép từng chữ với chữ đối diện.",
  yeuCau: "Với mỗi vị trí i, viết chữ ở vị trí đó rồi viết chữ đối xứng tính từ cuối xâu.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 800).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 800.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 800.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 800", limit: {"lmin": 2, "lmax": 800} }
  ],
  examples: [
    { input: "hello\n", output: "hoelllleoh", explain: "Dữ liệu vào là hello. Làm đúng quy tắc với dữ liệu đã cho thì được hoelllleoh. Kết quả cần in là hoelllleoh." },
    { input: "abcde\n", output: "aebdccdbea", explain: "Dữ liệu vào là abcde. Làm đúng quy tắc với dữ liệu đã cho thì được aebdccdbea. Kết quả cần in là aebdccdbea." },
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
  let n = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    n = (s).length;
    i = 0;
    while ((i<n)) {
      t = ((((t)+(s[i])))+(s[((((n)-(1)))-(i))]));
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
  dapAn: { python: "def solve(s):\n    t = ''\n    n = len(s)\n    i = 0\n    while i < n:\n        t = t + s[i] + s[n - 1 - i]\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Ghép s[i] với s[n-1-i] theo từng i.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "boam",
  cat: "xau",
  level: "tb",
  rank: 7,
  title: "BỎ NGUYÊN ÂM",
  tep: "BOAM",
  story: "Cuối buổi ở bưu điện nhỏ, lớp 5/2 còn một việc chưa xong. Chi ngồi xuống và bỏ các nguyên âm a e i o. Chữ y không tính là nguyên âm, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đi từ trái sang phải gặp a e i o hoặc u thì bỏ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu banana bỏ nguyên âm còn bnn. Tìm giúp tổ xâu sau khi bỏ nguyên âm.",
  yeuCau: "Bỏ mọi chữ a, e, i, o, u trong xâu rồi in các chữ còn lại.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20", limit: {"lmin": 2, "lmax": 20} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000", limit: {"lmin": 2, "lmax": 2000} }
  ],
  examples: [
    { input: "banana\n", output: "bnn", explain: "Dữ liệu vào là banana. Làm đúng quy tắc với dữ liệu đã cho thì được bnn. Kết quả cần in là bnn." },
    { input: "hello\n", output: "hll", explain: "Dữ liệu vào là hello. Làm đúng quy tắc với dữ liệu đã cho thì được hll. Kết quả cần in là hll." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    i = 0;
    while ((i<(s).length)) {
      c = s[i];
      if ((c!=="a")) {
        if ((c!=="e")) {
          if ((c!=="i")) {
            if ((c!=="o")) {
              if ((c!=="u")) {
                t = ((t)+(c));
              }
            }
          }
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
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        c = s[i]\n        if c != 'a':\n            if c != 'e':\n                if c != 'i':\n                    if c != 'o':\n                        if c != 'u':\n                            t = t + c\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Chỉ ghép chữ không phải nguyên âm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xaucon",
  cat: "xau",
  level: "tb",
  rank: 8,
  title: "XÂU CON",
  tep: "XAUCON",
  story: "lớp 5/3 tổ chức trò chơi nhỏ tại phòng y tế học đường. Phần của Đạt là xem các chữ của t có lần lượt. Được phép bỏ bớt chữ của s nhưng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đọc s từ trái sang phải mỗi khi gặp đúng chữ đang cần của t, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ace lấy được từ abcde nên in YES aec thì không. Báo lại cho cô YES nếu t lấy được từ s theo thứ tự, NO nếu không.",
  yeuCau: "Cho biết có thể lấy các chữ của t từ s, giữ đúng thứ tự, bằng cách bỏ bớt một số chữ của s hay không.",
  inputSpec: "Dòng 1 ghi xâu thứ nhất — xâu gốc (độ dài từ 2 đến 100000). Dòng 2 ghi xâu thứ hai — xâu cần kiểm tra (độ dài từ 2 đến 100).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "xâu thứ nhất dài 2 đến 100000; xâu thứ hai dài 2 đến 100.",
  rangBuoc: "Có 40% số test ứng với xâu thứ nhất dài 2 đến 12; xâu thứ hai dài 2 đến 8; 60% số test còn lại ứng với xâu thứ nhất dài 2 đến 100000; xâu thứ hai dài 2 đến 100.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "xâu thứ nhất dài 2 đến 12; xâu thứ hai dài 2 đến 8", limit: {"lmin": 2, "lmax": 12, "l2min": 2, "l2max": 8} },
    { percent: 60, note: "xâu thứ nhất dài 2 đến 100000; xâu thứ hai dài 2 đến 100", limit: {"lmin": 2, "lmax": 100000, "l2min": 2, "l2max": 100} }
  ],
  examples: [
    { input: "abcde\nace\n", output: "YES", explain: "Dữ liệu vào là abcde , ace. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "abcde\naec\n", output: "NO", explain: "Dữ liệu vào là abcde , aec. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    while ((((i<(s).length)) && ((j<(t).length)))) {
      if ((s[i]===t[j])) {
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    if ((j===(t).length)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin), t: "a".repeat(limit.l2min) }, { s: "a".repeat(limit.lmax), t: "a".repeat(limit.l2max) }];
},
  dapAn: { python: "def solve(s, t):\n    i = 0\n    j = 0\n    while i < len(s) and j < len(t):\n        if s[i] == t[j]:\n            j = j + 1\n        i = i + 1\n    if j == len(t):\n        return True\n    return False\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s, t):\n    return False\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Khớp dần từng chữ của t trong s.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demloai",
  cat: "xau",
  level: "tb",
  rank: 9,
  title: "MẤY LOẠI CHỮ",
  tep: "DEMLOAI",
  story: "Một hộp đồ được chuyển tới vườn rau của lớp. Hương mở nắp, mời tổ trực nhật cùng đếm số loại chữ khác nhau trong xâu. Chữ lặp lại nhiều lần vẫn chỉ tính, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đánh dấu mỗi loại chữ đã gặp rồi đếm số loại được đánh dấu, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu hello có bốn loại chữ h e l o. Lập kết quả cho số loại chữ khác nhau.",
  yeuCau: "Đếm trong xâu có bao nhiêu chữ cái khác nhau.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 100000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 30; 60% số test còn lại ứng với độ dài xâu từ 2 đến 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 30", limit: {"lmin": 2, "lmax": 30} },
    { percent: 60, note: "độ dài xâu từ 2 đến 100000", limit: {"lmin": 2, "lmax": 100000} }
  ],
  examples: [
    { input: "hello\n", output: "4", explain: "Dữ liệu vào là hello. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "abcabc\n", output: "3", explain: "Dữ liệu vào là abcabc. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let k = 0;
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = [];
    i = 0;
    while ((i<26)) {
      d.push(0);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<(s).length)) {
      k = (((s[i]).charCodeAt(0))-(("a").charCodeAt(0)));
      d[k] = 1;
      i = ((i)+(1));
    }
    c = 0;
    i = 0;
    while ((i<26)) {
      c = ((c)+(d[i]));
      i = ((i)+(1));
    }
    return c;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    d = []\n    i = 0\n    while i < 26:\n        d.append(0)\n        i = i + 1\n    i = 0\n    while i < len(s):\n        k = ord(s[i]) - ord('a')\n        d[k] = 1\n        i = i + 1\n    c = 0\n    i = 0\n    while i < 26:\n        c = c + d[i]\n        i = i + 1\n    return c\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Đánh dấu 26 ô chữ rồi đếm ô đã gặp.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xoayxau",
  cat: "xau",
  level: "nc",
  rank: 5,
  title: "XOAY XÂU",
  tep: "XOAYXAU",
  story: "Trên sân khấu bãi biển Xuân Thiều, đội sao đỏ đang tập một tiết mục. Nam phụ trách chuyển k chữ đầu của xâu xuống cuối. Nếu k dài hơn xâu thì chỉ chuyển, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cắt k chữ đầu viết phần còn lại trước rồi viết k chữ đã cắt, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu abcdef chuyển 2 chữ thì thành cdefab. Xác định giúp các bạn xâu sau khi chuyển k chữ đầu xuống cuối.",
  yeuCau: "Chuyển k chữ đầu của xâu xuống cuối rồi in xâu mới.",
  inputSpec: "Dòng 1 ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000). Dòng 2 ghi số nguyên k — số chữ chuyển từ đầu ra cuối (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 2000; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 1 ≤ k ≤ 20; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000; 1 ≤ k ≤ 1000000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20; 1 ≤ k ≤ 20", limit: {"lmin": 2, "lmax": 20, "kmin": 1, "kmax": 20} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000; 1 ≤ k ≤ 1000000", limit: {"lmin": 2, "lmax": 2000, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "abcdef\n2\n", output: "cdefab", explain: "Dữ liệu vào là abcdef , 2. Làm đúng quy tắc với dữ liệu đã cho thì được cdefab. Kết quả cần in là cdefab." },
    { input: "hello\n3\n", output: "lohel", explain: "Dữ liệu vào là hello , 3. Làm đúng quy tắc với dữ liệu đã cho thì được lohel. Kết quả cần in là lohel." },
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
  let k = o.k;
  let n = 0;
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    n = (s).length;
    k = ((k)%(n));
    t = "";
    i = k;
    while ((i<n)) {
      t = ((t)+(s[i]));
      i = ((i)+(1));
    }
    i = 0;
    while ((i<k)) {
      t = ((t)+(s[i]));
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
  dapAn: { python: "def solve(s, k):\n    n = len(s)\n    k = k % n\n    t = ''\n    i = k\n    while i < n:\n        t = t + s[i]\n        i = i + 1\n    i = 0\n    while i < k:\n        t = t + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))" },
  starter: "def solve(s, k):\n    return \"\"\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))",
  idea: "Ghép phần sau k rồi ghép k chữ đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dichchu",
  cat: "xau",
  level: "nc",
  rank: 6,
  title: "DỊCH CHỮ",
  tep: "DICHCHU",
  story: "Mưa lất phất ngoài cửa, câu lạc bộ tin học ở lại đồi thông Hòa Bắc. Vy đề nghị cả lớp đổi mỗi chữ sang chữ đứng ngay sau. Chữ z đổi thành chữ a hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Mỗi chữ đổi thành chữ kế tiếp riêng chữ z quay về chữ a giữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu abc đổi thành bcd xâu zoo đổi thành app. Đưa ra xâu sau khi mỗi chữ tiến một bậc.",
  yeuCau: "Đổi mỗi chữ thành chữ đứng ngay sau nó. Chữ z đổi thành chữ a.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20", limit: {"lmin": 2, "lmax": 20} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000", limit: {"lmin": 2, "lmax": 2000} }
  ],
  examples: [
    { input: "abc\n", output: "bcd", explain: "Dữ liệu vào là abc. Làm đúng quy tắc với dữ liệu đã cho thì được bcd. Kết quả cần in là bcd." },
    { input: "zoo\n", output: "app", explain: "Dữ liệu vào là zoo. Làm đúng quy tắc với dữ liệu đã cho thì được app. Kết quả cần in là app." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    i = 0;
    while ((i<(s).length)) {
      c = (((s[i]).charCodeAt(0))-(("a").charCodeAt(0)));
      c = ((c)+(1));
      if ((c===26)) {
        c = 0;
      }
      t = ((t)+(String.fromCharCode(((c)+(("a").charCodeAt(0))))));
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
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        c = ord(s[i]) - ord('a')\n        c = c + 1\n        if c == 26:\n            c = 0\n        t = t + chr(c + ord('a'))\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Tăng mã chữ và quay z về a.",
  choAm: false
});

