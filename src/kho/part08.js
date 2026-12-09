/* Kho bài gốc, sinh bởi tools/sinh_kho.py */
SoanDe.dangKyBai({
  id: "timdau",
  cat: "sapxep",
  level: "de",
  rank: 16,
  title: "VỊ TRÍ NHỎ ĐẦU",
  tep: "TIMDAU",
  story: "Sáng thứ bảy, sân khấu đêm Trung thu đông hơn thường lệ. Sơn cùng lớp 3/1 đang tìm vị trí đầu của số nhỏ nhất. Vị trí đầu tiên được đánh số, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Tìm số nhỏ nhất và in vị trí xuất hiện đầu tiên của số đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 7 1 gặp số nhỏ nhất ở vị trí. Báo lại cho cô vị trí đầu tiên của số nhỏ nhất.",
  yeuCau: "Tìm số nhỏ nhất trong dãy. In vị trí xuất hiện đầu tiên của số đó, tính từ 1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 40} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n4 1 7 1\n", output: "2", explain: "Dữ liệu vào là 4 , 4 1 7 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n3 5 2 8\n", output: "3", explain: "Dữ liệu vào là 4 , 3 5 2 8. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      if ((a[i]<a[m])) {
        m = i;
      }
      i = ((i)+(1));
    }
    return ((m)+(1));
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
  dapAn: { python: "def solve(n, a):\n    m = 0\n    i = 1\n    while i < n:\n        if a[i] < a[m]:\n            m = i\n        i = i + 1\n    return m + 1\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Một lượt giữ vị trí của giá trị nhỏ nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tron2",
  cat: "sapxep",
  level: "de",
  rank: 17,
  title: "XEN HAI NỬA",
  tep: "TRON2",
  story: "Nhân dịp hội khỏe phù đổng, lớp 3/4 nhận một việc ở bến sông Hàn. Bạn Trâm xung phong xen nửa đầu dãy với nửa sau. Nếu n lẻ thì nửa đầu dài hơn, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Lấy lần lượt một số nửa đầu rồi một số nửa sau cho đến hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 4 5 6 thành 1 4 2 5. Lập kết quả cho dãy sau khi xen hai nửa.",
  yeuCau: "Nửa đầu dài hơn nửa sau đúng một số khi n lẻ, và hai nửa bằng nhau khi n chẵn. Lần lượt lấy một số ở nửa đầu rồi một số ở nửa sau. Hết nửa sau thì ghi tiếp phần còn lại của nửa đầu.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In n số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 16; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 16; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 16, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "6\n1 2 3 4 5 6\n", output: "1 4 2 5 3 6", explain: "Dữ liệu vào là 6 , 1 2 3 4 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 1 4 2 5 3 6. Kết quả cần in là 1 4 2 5 3 6." },
    { input: "4\n2 8 1 7\n", output: "2 1 8 7", explain: "Dữ liệu vào là 4 , 2 8 1 7. Làm đúng quy tắc với dữ liệu đã cho thì được 2 1 8 7. Kết quả cần in là 2 1 8 7." },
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
  let mid = 0;
  let out = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    mid = Math.floor((((n)+(1)))/(2));
    out = [];
    i = 0;
    while ((i<mid)) {
      out.push(a[i]);
      if ((((i)+(mid))<n)) {
        out.push(a[((i)+(mid))]);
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
  dapAn: { python: "def solve(n, a):\n    mid = (n + 1) // 2\n    out = []\n    i = 0\n    while i < mid:\n        out.append(a[i])\n        if i + mid < n:\n            out.append(a[i + mid])\n        i = i + 1\n    return out\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Xen hai nửa, nửa đầu nhận phần dư nếu n lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daoduoi",
  cat: "sapxep",
  level: "de",
  rank: 18,
  title: "ĐẢO NỬA SAU",
  tep: "DAODUOI",
  story: "Sáng nay gần cầu Rồng thoang thoảng mùi giấy mới. cô Hoa mở vở, cùng lớp 4/2 đảo ngược nửa sau của dãy số. Nửa đầu giữ nguyên thứ tự từ trái, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Viết nửa đầu như cũ rồi viết nửa sau từ phải sang trái, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 1 2 3 4 5 thành 1 2 5 4 3. Xác định giúp các bạn dãy sau khi giữ nửa đầu và đảo nửa sau.",
  yeuCau: "Nửa đầu có độ dài bằng n chia nguyên cho 2 và giữ nguyên thứ tự. Nửa sau, gồm cả số giữa nếu n lẻ, được viết lại từ phải sang trái.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In n số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 16; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 16; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 16, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n1 2 3 4 5\n", output: "1 2 5 4 3", explain: "Dữ liệu vào là 5 , 1 2 3 4 5. Làm đúng quy tắc với dữ liệu đã cho thì được 1 2 5 4 3. Kết quả cần in là 1 2 5 4 3." },
    { input: "4\n2 8 1 7\n", output: "2 8 7 1", explain: "Dữ liệu vào là 4 , 2 8 1 7. Làm đúng quy tắc với dữ liệu đã cho thì được 2 8 7 1. Kết quả cần in là 2 8 7 1." },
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
  let mid = 0;
  let out = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    mid = Math.floor((n)/(2));
    out = [];
    i = 0;
    while ((i<mid)) {
      out.push(a[i]);
      i = ((i)+(1));
    }
    i = ((n)-(1));
    while ((i>=mid)) {
      out.push(a[i]);
      i = ((i)-(1));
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
  dapAn: { python: "def solve(n, a):\n    mid = n // 2\n    out = []\n    i = 0\n    while i < mid:\n        out.append(a[i])\n        i = i + 1\n    i = n - 1\n    while i >= mid:\n        out.append(a[i])\n        i = i - 1\n    return out\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Giữ nửa trái, đảo nửa phải kể cả phần tử giữa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xepcs",
  cat: "sapxep",
  level: "tb",
  rank: 16,
  title: "XẾP THEO SỐ CHỮ",
  tep: "XEPCS",
  story: "Cô giáo kéo bảng ở bãi biển Mỹ Khê và gọi thầy Nam. lớp 4/5 im lặng để nghe cách xếp số theo số lượng chữ số. Số ít chữ hơn đứng trước số nhiều, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Ít chữ số hơn thì đứng trước hòa chữ thì số nhỏ đứng trước, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các số 10 3 25 7 xếp thành 3 7 10 25. Đưa ra dãy đã xếp theo số chữ số rồi đến giá trị.",
  yeuCau: "Xếp các số sao cho số có ít chữ số hơn đứng trước. Nếu hai số có cùng số chữ số thì số nhỏ hơn đứng trước.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số cần xếp (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In n số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 200; 60% số test còn lại ứng với 3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 200", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 200} },
    { percent: 60, note: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n10 3 25 7\n", output: "3 7 10 25", explain: "Dữ liệu vào là 4 , 10 3 25 7. Làm đúng quy tắc với dữ liệu đã cho thì được 3 7 10 25. Kết quả cần in là 3 7 10 25." },
    { input: "4\n8 40 2 15\n", output: "2 8 15 40", explain: "Dữ liệu vào là 4 , 8 40 2 15. Làm đúng quy tắc với dữ liệu đã cho thì được 2 8 15 40. Kết quả cần in là 2 8 15 40." },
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
  let sx = 0;
  let vx = 0;
  let sm = 0;
  let vm = 0;
  let tmp = 0;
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
        sx = 0;
        vx = b[j];
        while ((vx>0)) {
          sx = ((sx)+(1));
          vx = Math.floor((vx)/(10));
        }
        sm = 0;
        vm = b[m];
        while ((vm>0)) {
          sm = ((sm)+(1));
          vm = Math.floor((vm)/(10));
        }
        if ((sx<sm)) {
          m = j;
        } else if ((sx===sm)) {
          if ((b[j]<b[m])) {
            m = j;
          }
        }
        j = ((j)+(1));
      }
      tmp = b[i];
      b[i] = b[m];
      b[m] = tmp;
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            sx = 0\n            vx = b[j]\n            while vx > 0:\n                sx = sx + 1\n                vx = vx // 10\n            sm = 0\n            vm = b[m]\n            while vm > 0:\n                sm = sm + 1\n                vm = vm // 10\n            if sx < sm:\n                m = j\n            elif sx == sm:\n                if b[j] < b[m]:\n                    m = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[m]\n        b[m] = tmp\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Khóa xếp là số chữ số, hòa thì so giá trị.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechxep",
  cat: "sapxep",
  level: "tb",
  rank: 17,
  title: "LỆCH SAU KHI XẾP",
  tep: "LECHXEP",
  story: "Sau tiết chào cờ, lớp 5/1 kéo ra chợ Hàn buổi sớm. cô Lan cầm phấn, bắt đầu xem mỗi số lệch bao nhiêu sau. Mỗi vị trí so số cũ với số, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xếp tăng một bản sao và lấy độ lệch từng vị trí với dãy cũ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 7 2 lệch thành 3 1 3 5. Hãy tính độ lệch từng vị trí giữa dãy cũ và dãy đã xếp tăng.",
  yeuCau: "Xếp một bản sao của dãy theo thứ tự tăng dần. Với từng vị trí, in độ lệch giữa số ban đầu và số ở cùng vị trí trên bản đã xếp.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In n số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 40} },
    { percent: 60, note: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n4 1 7 2\n", output: "3 1 3 5", explain: "Dữ liệu vào là 4 , 4 1 7 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3 1 3 5. Kết quả cần in là 3 1 3 5." },
    { input: "4\n6 1 8 3\n", output: "5 2 2 5", explain: "Dữ liệu vào là 4 , 6 1 8 3. Làm đúng quy tắc với dữ liệu đã cho thì được 5 2 2 5. Kết quả cần in là 5 2 2 5." },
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
  let tmp = 0;
  let out = 0;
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
      tmp = b[i];
      b[i] = b[m];
      b[m] = tmp;
      i = ((i)+(1));
    }
    out = [];
    i = 0;
    while ((i<n)) {
      if ((a[i]>=b[i])) {
        out.push(((a[i])-(b[i])));
      } else {
        out.push(((b[i])-(a[i])));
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] < b[m]:\n                m = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[m]\n        b[m] = tmp\n        i = i + 1\n    out = []\n    i = 0\n    while i < n:\n        if a[i] >= b[i]:\n            out.append(a[i] - b[i])\n        else:\n            out.append(b[i] - a[i])\n        i = i + 1\n    return out\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Xếp bản sao rồi lấy trị tuyệt đối từng vị trí.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "kepxep",
  cat: "sapxep",
  level: "tb",
  rank: 18,
  title: "CẶP BẰNG SAU XẾP",
  tep: "KEPXEP",
  story: "bác Tư đến bảo tàng Điêu khắc Chăm từ sớm, xếp sẵn đồ dùng. Khi lớp 5/2 vào đủ, cả nhóm đếm cặp bằng nhau sau khi xếp. Chỉ đếm hai số bằng nhau vừa đứng, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Xếp tăng dần rồi đếm mỗi chỗ hai số cạnh nhau mà bằng nhau, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 1 3 2 2 có 3 cặp bằng nhau. Các bạn cần tìm số cặp đứng cạnh bằng nhau sau khi xếp tăng.",
  yeuCau: "Xếp dãy tăng dần. Đếm số chỗ mà hai số đứng cạnh nhau bằng nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 12; 60% số test còn lại ứng với 3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 12", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 12} },
    { percent: 60, note: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 300, "amin": 1, "amax": 30} }
  ],
  examples: [
    { input: "6\n1 3 1 3 2 2\n", output: "3", explain: "Dữ liệu vào là 6 , 1 3 1 3 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n4 4 4 1\n", output: "2", explain: "Dữ liệu vào là 4 , 4 4 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let tmp = 0;
  let d = 0;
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
      tmp = b[i];
      b[i] = b[m];
      b[m] = tmp;
      i = ((i)+(1));
    }
    d = 0;
    i = 1;
    while ((i<n)) {
      if ((b[i]===b[((i)-(1))])) {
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] < b[m]:\n                m = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[m]\n        b[m] = tmp\n        i = i + 1\n    d = 0\n    i = 1\n    while i < n:\n        if b[i] == b[i - 1]:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Xếp tăng rồi đếm các chỗ kề trùng giá trị.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "botmot",
  cat: "sapxep",
  level: "nc",
  rank: 11,
  title: "MỘT LƯỢT NỔI",
  tep: "BOTMOT",
  story: "Trên bàn ở bán đảo Sơn Trà có một tờ giấy ghi quy tắc. chú Hải đọc to cho lớp 5/3 rồi cùng đổi chỗ một lượt từ trái sang phải. Mỗi cặp kề được so đúng một lần, nên thầy viết to các mốc quan trọng lên bảng rồi mới để các bạn bắt đầu tính. So từng cặp kề từ trái số sau nhỏ hơn thì đổi chỗ ngay, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 3 2 sau một lượt thành 1 3 2. Cô nhờ cả lớp xác định dãy sau đúng một lượt so các cặp kề.",
  yeuCau: "Đi một lượt từ trái sang phải. Với mỗi cặp hai số đứng cạnh, nếu số bên phải nhỏ hơn số bên trái thì đổi chỗ hai số đó ngay, rồi mới xét cặp kế tiếp trên dãy vừa đổi.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In n số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 16; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 16; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 16, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n4 1 3 2\n", output: "1 3 2 4", explain: "Dữ liệu vào là 4 , 4 1 3 2. Làm đúng quy tắc với dữ liệu đã cho thì được 1 3 2 4. Kết quả cần in là 1 3 2 4." },
    { input: "4\n5 2 4 1\n", output: "2 4 1 5", explain: "Dữ liệu vào là 4 , 5 2 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2 4 1 5. Kết quả cần in là 2 4 1 5." },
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
  let tmp = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 1;
    while ((i<n)) {
      if ((a[i]<a[((i)-(1))])) {
        tmp = a[i];
        a[i] = a[((i)-(1))];
        a[((i)-(1))] = tmp;
      }
      i = ((i)+(1));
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
  dapAn: { python: "def solve(n, a):\n    i = 1\n    while i < n:\n        if a[i] < a[i - 1]:\n            tmp = a[i]\n            a[i] = a[i - 1]\n            a[i - 1] = tmp\n        i = i + 1\n    return a\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Đúng một lượt đổi chỗ các cặp nghịch kề.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demleq",
  cat: "sapxep",
  level: "nc",
  rank: 12,
  title: "ĐẾM KHÔNG VƯỢT",
  tep: "DEMLEQ",
  story: "Buổi sinh hoạt ở chân núi Ngũ Hành Sơn vừa kết thúc. tổ trực nhật ở lại, nhờ bà Năm cộng số lần số trái không vượt phải. Mỗi số của dãy hai so với dãy, rồi cô mời cả tổ nhắc lại thành tiếng cho bạn nào ngồi xa vẫn nghe cho kịp. Cộng lại với mỗi số dãy hai số phần tử dãy một không vượt nó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 2 gặp 3 1 5 thì đếm được 6. In ra tổng số lần một số dãy một không lớn hơn một số dãy hai.",
  yeuCau: "Với mỗi số ở dãy thứ hai, đếm có bao nhiêu số ở dãy thứ nhất không lớn hơn nó. Cộng các kết quả đó lại.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử mỗi dãy (2 ≤ n ≤ 300). Dòng 2 ghi n số của dãy thứ nhất (1 ≤ mỗi số ≤ 1000000). Dòng 3 ghi n số của dãy thứ hai (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ số dãy một ≤ 20; 1 ≤ số dãy hai ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ số dãy một ≤ 20; 1 ≤ số dãy hai ≤ 20", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 20, "bmin": 1, "bmax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000} }
  ],
  examples: [
    { input: "3\n1 4 2\n3 1 5\n", output: "6", explain: "Dữ liệu vào là 3 , 1 4 2 , 3 1 5. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "3\n2 2 6\n2 7 1\n", output: "5", explain: "Dữ liệu vào là 3 , 2 2 6 , 2 7 1. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let s = 0;
  let i = 0;
  let d = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      d = 0;
      j = 0;
      while ((j<n)) {
        if ((a[j]<=b[i])) {
          d = ((d)+(1));
        }
        j = ((j)+(1));
      }
      s = ((s)+(d));
      i = ((i)+(1));
    }
    return s;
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
  dapAn: { python: "def solve(n, a, b):\n    s = 0\n    i = 0\n    while i < n:\n        d = 0\n        j = 0\n        while j < n:\n            if a[j] <= b[i]:\n                d = d + 1\n            j = j + 1\n        s = s + d\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))",
  idea: "Với mỗi phần tử dãy hai, đếm phần tử dãy một không vượt nó.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "layxen",
  cat: "trochoi",
  level: "de",
  rank: 16,
  title: "LẤY MỘT RỒI HAI",
  tep: "LAYXEN",
  story: "Gió nhẹ ngoài công viên 29 tháng 3. ông Bình trải các mảnh giấy xuống đất và đội sao đỏ cùng xem ai lấy viên đá cuối cùng. Lấy một viên rồi hai viên rồi lại, và ai cũng gật đầu khi đã hiểu đúng quy tắc rồi. Bạn lấy một rồi bạn kia lấy hai người lấy viên cuối là người thắng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ đống 4 viên thì bạn 1 lấy viên cuối. Giúp ông Bình tìm 1 nếu bạn thứ nhất lấy viên cuối, 2 nếu bạn thứ hai lấy viên cuối.",
  yeuCau: "Hai bạn thay phiên lấy đá. Lượt đầu lấy 1 viên, lượt sau lấy 2 viên, rồi lại 1, rồi lại 2. Nếu số đá còn lại ít hơn số định lấy thì lấy hết phần còn. In 1 hoặc 2 là người lấy viên cuối cùng.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số viên đá (3 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 1000; 60% số test còn lại ứng với 3 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 1000", limit: {"nmin": 3, "nmax": 1000} },
    { percent: 60, note: "3 ≤ n ≤ 1000000", limit: {"nmin": 3, "nmax": 1000000} }
  ],
  examples: [
    { input: "4\n", output: "1", explain: "Dữ liệu vào là 4. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "5\n", output: "2", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let p = 0;
  let lay = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    p = 1;
    lay = 1;
    while ((n>0)) {
      if ((n<lay)) {
        return p;
      }
      n = ((n)-(lay));
      if ((n===0)) {
        return p;
      }
      if ((p===1)) {
        p = 2;
      } else {
        p = 1;
      }
      if ((lay===1)) {
        lay = 2;
      } else {
        lay = 1;
      }
    }
    return p;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    p = 1\n    lay = 1\n    while n > 0:\n        if n < lay:\n            return p\n        n = n - lay\n        if n == 0:\n            return p\n        if p == 1:\n            p = 2\n        else:\n            p = 1\n        if lay == 1:\n            lay = 2\n        else:\n            lay = 1\n    return p\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Mô phỏng lượt lấy 1 rồi 2 cho đến viên cuối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xenga",
  cat: "trochoi",
  level: "de",
  rank: 17,
  title: "XE ĐI MẤY NƯỚC",
  tep: "XENGA",
  story: "Trong nhà thiếu nhi quận, tiếng cười còn vang. cô Yến vỗ tay ra hiệu, câu lạc bộ tin học bắt đầu tính số nước xe đi giữa hai ô. Xe đi ngang hoặc dọc bất kỳ bao, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. In 1 khi cùng hàng hoặc cùng cột in 2 khi khác cả hai, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ ô 2 3 tới ô 6 8 phải đi hai nước. Cho biết số nước ít nhất để xe đi từ ô này tới ô kia.",
  yeuCau: "Quân xe đi ngang hoặc dọc bất kỳ số ô nào trong một nước, và không bị cản. In 1 nếu ô đích cùng hàng hoặc cùng cột với ô xuất phát. In 2 nếu khác hàng và khác cột.",
  inputSpec: "Dòng 1 ghi số nguyên a — hàng ô xuất phát (1 ≤ a ≤ 1000000). Dòng 2 ghi số nguyên b — cột ô xuất phát (1 ≤ b ≤ 1000000). Dòng 3 ghi số nguyên c — hàng ô đích (1 ≤ c ≤ 1000000). Dòng 4 ghi số nguyên d — cột ô đích (1 ≤ d ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000; 1 ≤ d ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ a ≤ 20; 1 ≤ b ≤ 20; 1 ≤ c ≤ 20; 1 ≤ d ≤ 20; 60% số test còn lại ứng với 1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000; 1 ≤ d ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ a ≤ 20; 1 ≤ b ≤ 20; 1 ≤ c ≤ 20; 1 ≤ d ≤ 20", limit: {"amin": 1, "amax": 20, "bmin": 1, "bmax": 20, "cmin": 1, "cmax": 20, "dmin": 1, "dmax": 20} },
    { percent: 60, note: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000; 1 ≤ d ≤ 1000000", limit: {"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000, "cmin": 1, "cmax": 1000000, "dmin": 1, "dmax": 1000000} }
  ],
  examples: [
    { input: "2\n3\n6\n8\n", output: "2", explain: "Dữ liệu vào là 2 , 3 , 6 , 8. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n4\n3\n9\n", output: "1", explain: "Dữ liệu vào là 3 , 4 , 3 , 9. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((a===c)) {
      return 1;
    }
    if ((b===d)) {
      return 1;
    }
    return 2;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin, d: limit.dmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax, d: limit.dmax }];
},
  dapAn: { python: "def solve(a, b, c, d):\n    if a == c:\n        return 1\n    if b == d:\n        return 1\n    return 2\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nprint(solve(a, b, c, d))" },
  starter: "def solve(a, b, c, d):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nprint(solve(a, b, c, d))",
  idea: "Cùng hàng hoặc cùng cột thì một nước, khác thì hai.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongxuc",
  cat: "trochoi",
  level: "de",
  rank: 18,
  title: "TỔNG VÀ MẶT LỚN",
  tep: "TONGXUC",
  story: "Thầy tổng phụ trách ghé câu lạc bộ cờ vua đúng lúc lớp 3/1 đang rối. Thầy nhờ Minh cộng điểm xúc xắc và tìm mặt lớn. Mỗi mặt là một số từ 1, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Cộng mọi mặt đã tung và tìm mặt lớn nhất rồi in cả hai số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ mặt 2 5 3 5 cho tổng 15 và lớn nhất 5. Viết kết quả của tổng các mặt và mặt lớn nhất.",
  yeuCau: "Cộng mọi mặt xúc xắc đã tung và tìm mặt lớn nhất. In tổng trước, mặt lớn nhất sau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lần tung (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — mặt xúc xắc từng lần (1 ≤ mỗi số ≤ 6).",
  outputSpec: "In hai số trên một dòng: tổng các mặt rồi đến mặt lớn nhất.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 6; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 6.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 6", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 6} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 6", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 6} }
  ],
  examples: [
    { input: "4\n2 5 3 5\n", output: "15 5", explain: "Dữ liệu vào là 4 , 2 5 3 5. Làm đúng quy tắc với dữ liệu đã cho thì được 15 5. Kết quả cần in là 15 5." },
    { input: "4\n1 4 4 2\n", output: "11 4", explain: "Dữ liệu vào là 4 , 1 4 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 11 4. Kết quả cần in là 11 4." },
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
  let m = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    m = a[0];
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      if ((a[i]>m)) {
        m = a[i];
      }
      i = ((i)+(1));
    }
    return [s,m];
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    m = a[0]\n    i = 0\n    while i < n:\n        s = s + a[i]\n        if a[i] > m:\n            m = a[i]\n        i = i + 1\n    return (s, m)\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Một lượt cộng tổng và giữ mặt lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nuocma",
  cat: "trochoi",
  level: "tb",
  rank: 16,
  title: "MỘT NƯỚC MÃ",
  tep: "NUOCMA",
  story: "Cuối buổi ở phòng âm nhạc, lớp 3/4 còn một việc chưa xong. Lan ngồi xuống và xem quân mã có đi được một nước. Một nước mã là bước lệch 2, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. In YES khi một chiều lệch 2 ô và chiều kia lệch đúng 1 ô, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ ô 4 4 tới ô 6 5 là một nước mã. Tìm giúp tổ YES nếu đích cách xuất phát đúng một nước mã, NO nếu không.",
  yeuCau: "Quân mã nhảy hình chữ L: một chiều lệch 2 ô và chiều kia lệch 1 ô. In YES nếu ô đích đúng là một nước như vậy kể từ ô xuất phát. Ngược lại in NO.",
  inputSpec: "Dòng 1 ghi số nguyên a — hàng ô xuất phát (1 ≤ a ≤ 1000000). Dòng 2 ghi số nguyên b — cột ô xuất phát (1 ≤ b ≤ 1000000). Dòng 3 ghi số nguyên c — hàng ô đích (1 ≤ c ≤ 1000000). Dòng 4 ghi số nguyên d — cột ô đích (1 ≤ d ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000; 1 ≤ d ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ a ≤ 12; 1 ≤ b ≤ 12; 1 ≤ c ≤ 12; 1 ≤ d ≤ 12; 60% số test còn lại ứng với 1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000; 1 ≤ d ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ a ≤ 12; 1 ≤ b ≤ 12; 1 ≤ c ≤ 12; 1 ≤ d ≤ 12", limit: {"amin": 1, "amax": 12, "bmin": 1, "bmax": 12, "cmin": 1, "cmax": 12, "dmin": 1, "dmax": 12} },
    { percent: 60, note: "1 ≤ a ≤ 1000000; 1 ≤ b ≤ 1000000; 1 ≤ c ≤ 1000000; 1 ≤ d ≤ 1000000", limit: {"amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000, "cmin": 1, "cmax": 1000000, "dmin": 1, "dmax": 1000000} }
  ],
  examples: [
    { input: "4\n4\n6\n5\n", output: "YES", explain: "Dữ liệu vào là 4 , 4 , 6 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "4\n4\n6\n6\n", output: "NO", explain: "Dữ liệu vào là 4 , 4 , 6 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let dr = 0;
  let dc = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dr = ((a)-(c));
    if ((dr<0)) {
      dr = ((0)-(dr));
    }
    dc = ((b)-(d));
    if ((dc<0)) {
      dc = ((0)-(dc));
    }
    if ((dr===0)) {
      return false;
    }
    if ((dc===0)) {
      return false;
    }
    if ((((dr)+(dc))!==3)) {
      return false;
    }
    if ((dr===dc)) {
      return false;
    }
    return true;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin, d: limit.dmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax, d: limit.dmax }];
},
  dapAn: { python: "def solve(a, b, c, d):\n    dr = a - c\n    if dr < 0:\n        dr = 0 - dr\n    dc = b - d\n    if dc < 0:\n        dc = 0 - dc\n    if dr == 0:\n        return False\n    if dc == 0:\n        return False\n    if dr + dc != 3:\n        return False\n    if dr == dc:\n        return False\n    return True\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nket = solve(a, b, c, d)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(a, b, c, d):\n    return False\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nket = solve(a, b, c, d)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Độ lệch hai chiều là 2 và 1, không tính thứ tự.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "rutduong",
  cat: "trochoi",
  level: "tb",
  rank: 17,
  title: "RÚT BƯỚC NGƯỢC",
  tep: "RUTDUONG",
  story: "lớp 4/2 tổ chức trò chơi nhỏ tại xưởng gấp giấy. Phần của Hà là rút bớt các bước đi ngược nhau. Bước ngược hướng vừa đi thì được xóa, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Bước mới ngược bước cuối thì xóa bước cuối khác thì viết thêm bước, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ đường uurl còn lại hai bước uu. Báo lại cho cô xâu bước còn lại sau khi rút các cặp ngược nhau.",
  yeuCau: "Đọc các bước từ trái sang phải. u ngược d, d ngược u, l ngược r và r ngược l. Bước mới ngược đúng bước cuối của phần đang giữ thì xóa bước cuối đó. Không ngược thì viết thêm. In phần còn lại.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu bước đi, u lên, d xuống, l trái, r phải (độ dài từ 2 đến 400).",
  outputSpec: "In xâu các bước còn lại. Nếu không còn bước nào thì in một dòng trống.",
  gioiHan: "độ dài xâu từ 2 đến 400.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 400.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 400", limit: {"lmin": 2, "lmax": 400} }
  ],
  examples: [
    { input: "uurl\n", output: "uu", explain: "Dữ liệu vào là uurl. Làm đúng quy tắc với dữ liệu đã cho thì được uu. Kết quả cần in là uu." },
    { input: "lrrd\n", output: "rd", explain: "Dữ liệu vào là lrrd. Làm đúng quy tắc với dữ liệu đã cho thì được rd. Kết quả cần in là rd." },
  ],
  gen: function (rng, limit) {
  var chars = "udlr";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "udlr";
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
  let huy = 0;
  let z = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    i = 0;
    while ((i<(s).length)) {
      c = s[i];
      huy = 0;
      if (((t).length>0)) {
        z = t[(((t).length)-(1))];
        if ((z==="u")) {
          if ((c==="d")) {
            huy = 1;
          }
        }
        if ((z==="d")) {
          if ((c==="u")) {
            huy = 1;
          }
        }
        if ((z==="l")) {
          if ((c==="r")) {
            huy = 1;
          }
        }
        if ((z==="r")) {
          if ((c==="l")) {
            huy = 1;
          }
        }
      }
      if ((huy===1)) {
        t = t.slice(0,(((t).length)-(1)));
      } else {
        t = ((t)+(c));
      }
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "u".repeat(limit.lmin) }, { s: "u".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        c = s[i]\n        huy = 0\n        if len(t) > 0:\n            z = t[len(t) - 1]\n            if z == 'u':\n                if c == 'd':\n                    huy = 1\n            if z == 'd':\n                if c == 'u':\n                    huy = 1\n            if z == 'l':\n                if c == 'r':\n                    huy = 1\n            if z == 'r':\n                if c == 'l':\n                    huy = 1\n        if huy == 1:\n            t = t[0:len(t) - 1]\n        else:\n            t = t + c\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Ngăn xếp bước, ngược đỉnh thì bỏ đỉnh.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "emrot",
  cat: "trochoi",
  level: "tb",
  rank: 18,
  title: "BẠN BỊ LOẠI TRƯỚC",
  tep: "EMROT",
  story: "Một hộp đồ được chuyển tới vườn cây của trường. Khoa mở nắp, mời lớp 4/5 cùng tìm bạn bị loại ở lượt đếm đầu. Đếm vòng quanh hàng bạn theo đúng k, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Từ bạn đầu đếm vòng đủ k người thì người đó bị loại trước, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hàng 4 8 6 2 9 đếm 3 loại số 6. Lập kết quả cho số của bạn bị loại ở lượt đếm đầu tiên.",
  yeuCau: "Các bạn đứng thành vòng, người đầu dãy được đếm trước. Đếm đủ k người theo vòng, người trúng đúng nhịp thứ k bị loại ngay ở lượt đầu. In số của bạn đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn (3 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — nhịp đếm (2 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — số của từng bạn theo vòng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 12, "kmin": 2, "kmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n3\n4 8 6 2 9\n", output: "6", explain: "Dữ liệu vào là 5 , 3 , 4 8 6 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "4\n6\n7 2 9 5\n", output: "2", explain: "Dữ liệu vào là 4 , 6 , 7 2 9 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let dem = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    dem = 0;
    while ((dem<k)) {
      dem = ((dem)+(1));
      if ((dem===k)) {
        return a[i];
      }
      i = ((i)+(1));
      if ((i===n)) {
        i = 0;
      }
    }
    return a[0];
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
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    dem = 0\n    while dem < k:\n        dem = dem + 1\n        if dem == k:\n            return a[i]\n        i = i + 1\n        if i == n:\n            i = 0\n    return a[0]\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đếm vòng k bước từ đầu dãy và lấy số của bạn trúng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cachbon",
  cat: "trochoi",
  level: "nc",
  rank: 11,
  title: "BƯỚC MỘT HAI BỐN",
  tep: "CACHBON",
  story: "Trên sân khấu ao cá phía sau, lớp 5/1 đang tập một tiết mục. My phụ trách đếm số cách bước lên hết bậc. Mỗi lần được bước một hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Bước 1 bước 2 hoặc bước 4 đếm mọi cách để lên đúng n bậc, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ năm bậc có 10 cách sáu bậc có 18 cách. Xác định giúp các bạn số cách lên đúng n bậc.",
  yeuCau: "Mỗi bước được leo 1 bậc, 2 bậc hoặc 4 bậc, không được leo 3 bậc. Đếm số cách leo đúng n bậc. Hai cách khác nhau về thứ tự các bước được tính là khác nhau.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số bậc thang (4 ≤ n ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 16; 60% số test còn lại ứng với 4 ≤ n ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 16", limit: {"nmin": 4, "nmax": 16} },
    { percent: 60, note: "4 ≤ n ≤ 30", limit: {"nmin": 4, "nmax": 30} }
  ],
  examples: [
    { input: "5\n", output: "10", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
    { input: "6\n", output: "18", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 18. Kết quả cần in là 18." },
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
  let f = 0;
  let i = 0;
  let s = 0;
  let buoc = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    f = [];
    f.push(1);
    i = 1;
    while ((i<=n)) {
      s = 0;
      buoc = 1;
      while ((buoc<=4)) {
        if ((buoc!==3)) {
          if ((i>=buoc)) {
            s = ((s)+(f[((i)-(buoc))]));
          }
        }
        buoc = ((buoc)+(1));
      }
      f.push(s);
      i = ((i)+(1));
    }
    return f[n];
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    f = []\n    f.append(1)\n    i = 1\n    while i <= n:\n        s = 0\n        buoc = 1\n        while buoc <= 4:\n            if buoc != 3:\n                if i >= buoc:\n                    s = s + f[i - buoc]\n            buoc = buoc + 1\n        f.append(s)\n        i = i + 1\n    return f[n]\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm cách tổng bước 1, 2 hoặc 4 bằng n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xephau",
  cat: "trochoi",
  level: "nc",
  rank: 12,
  title: "HẬU TẤN CÔNG",
  tep: "XEPHAU",
  story: "Mưa lất phất ngoài cửa, lớp 5/2 ở lại khu trại hè. Tuấn đề nghị cả lớp đếm số ô quân hậu tấn công được. Hậu đi ngang hôm nay của lớp, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Không tính ô hậu đứng đếm ô cùng hàng cột hoặc cùng một đường chéo, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bàn 9 ô hậu ở 3 3 tấn công 28 ô. Đưa ra số ô hậu tấn công được, không tính ô hậu đang đứng.",
  yeuCau: "Bàn cờ có n hàng và n cột, các ô đánh số từ 1. Quân hậu đứng ở hàng u cột v trên bàn trống. Hậu tấn công mọi ô cùng hàng, cùng cột hoặc cùng đường chéo, trừ ô nó đang đứng. Đếm số ô đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số hàng và cũng là số cột của bàn (8 ≤ n ≤ 80). Dòng 2 ghi số nguyên u — hàng quân hậu đang đứng (2 ≤ u ≤ 7). Dòng 3 ghi số nguyên v — cột quân hậu đang đứng (2 ≤ v ≤ 7).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "8 ≤ n ≤ 80; 2 ≤ u ≤ 7; 2 ≤ v ≤ 7.",
  rangBuoc: "Có 40% số test ứng với 8 ≤ n ≤ 16; 2 ≤ u ≤ 6; 2 ≤ v ≤ 6; 60% số test còn lại ứng với 8 ≤ n ≤ 80; 2 ≤ u ≤ 7; 2 ≤ v ≤ 7.",
  kieu: "so",
  subs: [
    { percent: 40, note: "8 ≤ n ≤ 16; 2 ≤ u ≤ 6; 2 ≤ v ≤ 6", limit: {"nmin": 8, "nmax": 16, "umin": 2, "umax": 6, "vmin": 2, "vmax": 6} },
    { percent: 60, note: "8 ≤ n ≤ 80; 2 ≤ u ≤ 7; 2 ≤ v ≤ 7", limit: {"nmin": 8, "nmax": 80, "umin": 2, "umax": 7, "vmin": 2, "vmax": 7} }
  ],
  examples: [
    { input: "9\n3\n3\n", output: "28", explain: "Dữ liệu vào là 9 , 3 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 28. Kết quả cần in là 28." },
    { input: "10\n4\n5\n", output: "33", explain: "Dữ liệu vào là 10 , 4 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 33. Kết quả cần in là 33." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    u: rng.int(limit.umin, limit.umax),
    v: rng.int(limit.vmin, limit.vmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.u, limit.umin, limit.umax) && SoanDe.soNguyen(obj.v, limit.vmin, limit.vmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.u) + "\n" + String(obj.v);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    u: parseInt(lines[1], 10),
    v: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const u = o.u;
  const v = o.v;
  let d = 0;
  let i = 0;
  let j = 0;
  let cung = 0;
  let dr = 0;
  let dc = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((i<=n)) {
      j = 1;
      while ((j<=n)) {
        cung = 0;
        if ((i===u)) {
          if ((j===v)) {
            cung = 1;
          }
        }
        if ((cung===0)) {
          if ((i===u)) {
            d = ((d)+(1));
          } else if ((j===v)) {
            d = ((d)+(1));
          } else {
            dr = ((i)-(u));
            if ((dr<0)) {
              dr = ((0)-(dr));
            }
            dc = ((j)-(v));
            if ((dc<0)) {
              dc = ((0)-(dc));
            }
            if ((dr===dc)) {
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
  return [{ n: limit.nmin, u: limit.umin, v: limit.vmin }, { n: limit.nmax, u: limit.umax, v: limit.vmax }];
},
  dapAn: { python: "def solve(n, u, v):\n    d = 0\n    i = 1\n    while i <= n:\n        j = 1\n        while j <= n:\n            cung = 0\n            if i == u:\n                if j == v:\n                    cung = 1\n            if cung == 0:\n                if i == u:\n                    d = d + 1\n                elif j == v:\n                    d = d + 1\n                else:\n                    dr = i - u\n                    if dr < 0:\n                        dr = 0 - dr\n                    dc = j - v\n                    if dc < 0:\n                        dc = 0 - dc\n                    if dr == dc:\n                        d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\nu = int(input())\nv = int(input())\nprint(solve(n, u, v))" },
  starter: "def solve(n, u, v):\n    return 0\n\nn = int(input())\nu = int(input())\nv = int(input())\nprint(solve(n, u, v))",
  idea: "Đếm ô cùng hàng, cùng cột hoặc cùng chéo, trừ ô của hậu.",
  choAm: false
});

