/* Kho bài gốc, sinh bởi tools/sinh_kho.py */
SoanDe.dangKyBai({
  id: "sxtang",
  cat: "sapxep",
  level: "de",
  rank: 1,
  title: "XẾP TĂNG",
  tep: "XEPTANG",
  story: "Sáng thứ bảy, lễ khai giảng đông hơn thường lệ. My cùng lớp 3/1 đang xếp lại các thẻ theo số từ nhỏ đến lớn. Thẻ đang nằm lộn xộn trên bàn, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đổi chỗ các thẻ sao cho mỗi số đứng sau không nhỏ hơn số đứng ngay trước, rồi in cả dãy trên một dòng. Ví dụ 3 1 2 được xếp thành 1 2 3. Báo lại cho cô dãy đã xếp tăng dần.",
  yeuCau: "Xếp các số tăng dần và in cả dãy trên một dòng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số thẻ (1 ≤ n ≤ 500). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số trên từng thẻ (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ n ≤ 500; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 1 ≤ n ≤ 500; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 1, "nmax": 20, "amin": 1, "amax": 50} },
    { percent: 60, note: "1 ≤ n ≤ 500; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 500, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3 1 2\n", output: "1 2 3", explain: "Dữ liệu vào là 3 , 3 1 2. Xếp dãy 3 1 2 tăng dần được 1 2 3. Kết quả cần in là 1 2 3." },
    { input: "3\n4 1 4\n", output: "1 4 4", explain: "Dữ liệu vào là 3 , 4 1 4. Xếp dãy 4 1 4 tăng dần được 1 4 4. Kết quả cần in là 1 4 4." },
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] < b[m]:\n                m = j\n            j = j + 1\n        b[i], b[m] = (b[m], b[i])\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Mỗi lượt chọn số nhỏ nhất còn lại.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demdoi",
  cat: "sapxep",
  level: "de",
  rank: 2,
  title: "ĐẾM ĐỔI CHỖ",
  tep: "DEMDOI",
  story: "Nhân dịp hội khỏe phù đổng, lớp 3/4 nhận một việc ở đêm Trung thu xóm. Bạn Tuấn xung phong đếm số lần hai bạn đứng cạnh đổi chỗ. Chỉ hai bạn đứng sát nhau mới được đổi chỗ trong một lượt, và thầy nhắc các bạn đi chậm từng bước một. Lặp lại việc đi từ trái sang phải, hễ hai người cạnh nhau mà người trái cao hơn người phải thì đổi chỗ và đếm một lần, làm đến khi hàng tăng dần. Ví dụ hàng 2 1 chỉ cần đổi một lần. Lập kết quả cho số lần đổi chỗ của các cặp đứng cạnh.",
  yeuCau: "Đếm số lần đổi hai phần tử đứng cạnh để dãy trở thành tăng dần.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn (2 ≤ n ≤ 500). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — chiều cao đang đứng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 500; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 2 ≤ n ≤ 500; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 50} },
    { percent: 60, note: "2 ≤ n ≤ 500; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 500, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3 1 2\n", output: "2", explain: "Dữ liệu vào là 3 , 3 1 2. Đổi chỗ dãy 3 1 2 thì mất 2 lần. Kết quả cần in là 2." },
    { input: "4\n4 3 2 1\n", output: "6", explain: "Dữ liệu vào là 4 , 4 3 2 1. Đổi chỗ dãy 4 3 2 1 thì mất 6 lần. Kết quả cần in là 6." },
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
      j = 0;
      while ((((j)+(1))<((n)-(i)))) {
        if ((a[j]>a[((j)+(1))])) {
          var __t5_0 = a[((j)+(1))];
          var __t5_1 = a[j];
          a[j] = __t5_0;
          a[((j)+(1))] = __t5_1;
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = 0\n        while j + 1 < n - i:\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = (a[j + 1], a[j])\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Nổi bọt các cặp nghịch cạnh nhau.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "thuhai",
  cat: "sapxep",
  level: "de",
  rank: 3,
  title: "NHỎ THỨ HAI",
  tep: "THUHAI",
  story: "Sáng nay nhà văn hóa phường thoang thoảng mùi giấy mới. An mở vở, cùng lớp 4/2 tìm khối lượng đứng thứ hai từ nhỏ lên. Khi xếp từ nhẹ đến nặng, tính cả những quả bằng nhau, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Xếp các số tăng dần rồi lấy số đứng ở vị trí thứ hai, hai số bằng nhau vẫn chiếm hai vị trí. Ví dụ 4 1 1 xếp thành 1 1 4 nên số thứ hai là 1. Xác định giúp các bạn số đứng thứ hai sau khi xếp tăng.",
  yeuCau: "Tìm số ở vị trí thứ hai khi xếp dãy tăng dần, kể cả số trùng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số quả (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — khối lượng từng quả (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 50} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n4 1 3 1\n", output: "1", explain: "Dữ liệu vào là 4 , 4 1 3 1. Dãy 4 1 3 1 có số nhỏ thứ hai là 1. Kết quả cần in là 1." },
    { input: "4\n5 2 8 6\n", output: "5", explain: "Dữ liệu vào là 4 , 5 2 8 6. Dãy 5 2 8 6 có số nhỏ thứ hai là 5. Kết quả cần in là 5." },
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
  let hai = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    nho = a[0];
    hai = a[1];
    if ((hai<nho)) {
      var __t3_0 = hai;
      var __t3_1 = nho;
      nho = __t3_0;
      hai = __t3_1;
    }
    i = 2;
    while ((i<n)) {
      if ((a[i]<nho)) {
        hai = nho;
        nho = a[i];
      } else if ((a[i]<hai)) {
        hai = a[i];
      }
      i = ((i)+(1));
    }
    return hai;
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
  dapAn: { python: "def solve(n, a):\n    nho = a[0]\n    hai = a[1]\n    if hai < nho:\n        nho, hai = (hai, nho)\n    i = 2\n    while i < n:\n        if a[i] < nho:\n            hai = nho\n            nho = a[i]\n        elif a[i] < hai:\n            hai = a[i]\n        i = i + 1\n    return hai\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Nhớ số nhỏ nhất và số kế nó.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "sxduoi",
  cat: "sapxep",
  level: "tb",
  rank: 1,
  title: "XẾP THEO HÀNG ĐƠN VỊ",
  tep: "XEDUOI",
  story: "Cô giáo kéo bảng ở hiệu sách trên đường Hà Huy Tập và gọi Chi. lớp 4/5 im lặng để nghe cách xếp thẻ theo chữ số hàng đơn vị. Chữ số tận cùng được nhìn trước, số nhỏ hơn chỉ dùng khi hàng đơn vị bằng nhau. Thẻ có hàng đơn vị nhỏ hơn đứng trước, nếu hai thẻ cùng hàng đơn vị thì thẻ có số nhỏ hơn đứng trước, in cả dãy sau khi xếp. Ví dụ 12 và 31 thì 31 đứng trước vì tận cùng là 1. Đưa ra dãy đã xếp theo hàng đơn vị.",
  yeuCau: "Xếp các số theo chữ số hàng đơn vị tăng dần, hòa thì số nhỏ hơn đứng trước.",
  inputSpec: "Dòng 1 ghi số nguyên n — số thẻ (1 ≤ n ≤ 500). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số trên thẻ (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ n ≤ 500; 0 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 0 ≤ mỗi số ≤ 99; 60% số test còn lại ứng với 1 ≤ n ≤ 500; 0 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 0 ≤ mỗi số ≤ 99", limit: {"nmin": 1, "nmax": 20, "amin": 0, "amax": 99} },
    { percent: 60, note: "1 ≤ n ≤ 500; 0 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 500, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n12 31 25\n", output: "31 12 25", explain: "Dữ liệu vào là 3 , 12 31 25. Xếp dãy 12 31 25 theo hàng đơn vị được 31 12 25. Kết quả cần in là 31 12 25." },
    { input: "4\n10 22 41 15\n", output: "10 41 22 15", explain: "Dữ liệu vào là 4 , 10 22 41 15. Xếp dãy 10 22 41 15 theo hàng đơn vị được 10 41 22 15. Kết quả cần in là 10 41 22 15." },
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
        if ((((((b[j])%(10))<((b[m])%(10)))) || ((((((b[j])%(10))===((b[m])%(10)))) && ((b[j]<b[m])))))) {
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] % 10 < b[m] % 10 or (b[j] % 10 == b[m] % 10 and b[j] < b[m]):\n                m = j\n            j = j + 1\n        b[i], b[m] = (b[m], b[i])\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "So chữ số tận cùng, rồi so chính số đó.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "thuk",
  cat: "sapxep",
  level: "tb",
  rank: 2,
  title: "NHỎ THỨ K",
  tep: "THUK",
  story: "Sau tiết chào cờ, lớp 5/1 kéo ra tiệm bánh gần trường. Đạt cầm phấn, bắt đầu lấy thẻ đứng ở vị trí thứ k sau khi xếp. Vị trí được tính từ 1 sau khi các số đã đi từ nhỏ đến lớn, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Xếp dãy tăng dần, số trùng vẫn giữ chỗ, rồi lấy số ở vị trí k. Ví dụ dãy 4 1 4 và k bằng 2 thì xếp thành 1 4 4 và số cần lấy là 4. Hãy tính số đứng ở vị trí thứ k.",
  yeuCau: "Xếp dãy tăng dần rồi in số ở vị trí thứ k, tính từ 1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số thẻ (1 ≤ n ≤ 500). Dòng 2 ghi số nguyên k — vị trí cần lấy sau khi xếp (1 ≤ k ≤ 500). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — số trên thẻ (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 500; 1 ≤ k ≤ 500; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 1 ≤ n ≤ 500; 1 ≤ k ≤ 500; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 1 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 1, "nmax": 20, "kmin": 1, "kmax": 20, "amin": 1, "amax": 50} },
    { percent: 60, note: "1 ≤ n ≤ 500; 1 ≤ k ≤ 500; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 500, "kmin": 1, "kmax": 500, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n2\n4 1 5 2 3\n", output: "2", explain: "Dữ liệu vào là 5 , 2 , 4 1 5 2 3. Với k = 2 và dãy 4 1 5 2 3, số cần lấy là 2. Kết quả cần in là 2." },
    { input: "4\n3\n8 1 6 3\n", output: "6", explain: "Dữ liệu vào là 4 , 3 , 8 1 6 3. Với k = 3 và dãy 8 1 6 3, số cần lấy là 6. Kết quả cần in là 6." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var kHi = n;
  if (kHi > limit.kmax) kHi = limit.kmax;
  var k = rng.int(1, kHi);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, 1, obj.n)) return false;
  if (obj.k > limit.kmax) return false;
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
      j = 0;
      while ((((j)+(1))<((n)-(i)))) {
        if ((a[j]>a[((j)+(1))])) {
          var __t5_0 = a[((j)+(1))];
          var __t5_1 = a[j];
          a[j] = __t5_0;
          a[((j)+(1))] = __t5_1;
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return a[((k)-(1))];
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
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < n:\n        j = 0\n        while j + 1 < n - i:\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = (a[j + 1], a[j])\n            j = j + 1\n        i = i + 1\n    return a[k - 1]\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Xếp tăng rồi lấy vị trí k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hoanvi",
  cat: "sapxep",
  level: "tb",
  rank: 3,
  title: "ĐỦ MẶT",
  tep: "DUMAT",
  story: "Hương đến bưu điện nhỏ từ sớm, xếp sẵn đồ dùng. Khi lớp 5/2 vào đủ, cả nhóm xem bộ thẻ có đủ các số từ 1 đến n hay không. Mỗi số từ 1 đến n cần xuất hiện đúng một lần. Bộ thẻ hợp lệ khi có đúng n thẻ và các số là một hoán vị của 1 đến n, không thiếu không thừa không lặp, in YES nếu hợp lệ, NO nếu không. Ví dụ 2 1 3 với n bằng 3 là YES. Các bạn cần tìm YES nếu dãy là một hoán vị của 1 đến n, NO nếu không.",
  yeuCau: "Cho biết dãy có phải là đủ các số từ 1 đến n, mỗi số một lần, hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số thẻ (1 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số ghi trên thẻ (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 0 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 0 ≤ mỗi số ≤ 30", limit: {"nmin": 1, "nmax": 20, "amin": 0, "amax": 30} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n1 3 2\n", output: "YES", explain: "Dữ liệu vào là 3 , 1 3 2. Xét dãy 1 3 2 với n = 3 thì kết luận là YES. Kết quả cần in là YES." },
    { input: "3\n1 1 2\n", output: "NO", explain: "Dữ liệu vào là 3 , 1 1 2. Xét dãy 1 1 2 với n = 3 thì kết luận là NO. Kết quả cần in là NO." },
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
  let dem = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dem = [];
    i = 0;
    while ((i<=n)) {
      dem.push(0);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      if ((((a[i]<1)) || ((a[i]>n)))) {
        return false;
      }
      if ((dem[a[i]]===1)) {
        return false;
      }
      dem[a[i]] = 1;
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
  dapAn: { python: "def solve(n, a):\n    dem = []\n    i = 0\n    while i <= n:\n        dem.append(0)\n        i = i + 1\n    i = 0\n    while i < n:\n        if a[i] < 1 or a[i] > n:\n            return False\n        if dem[a[i]] == 1:\n            return False\n        dem[a[i]] = 1\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Đánh dấu các số từ 1 đến n, phát hiện lặp hoặc số lạ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demlech",
  cat: "sapxep",
  level: "nc",
  rank: 1,
  title: "VỊ TRÍ LỆCH",
  tep: "VILECH",
  story: "Trên bàn ở phòng y tế học đường có một tờ giấy ghi quy tắc. Nam đọc to cho lớp 5/3 rồi cùng đếm những vị trí chưa đứng đúng sau khi xếp. Hàng đúng là hàng được xếp từ thấp đến cao, và không ai được bỏ sót một ý nhỏ. So từng vị trí của hàng hiện tại với hàng đã xếp tăng dần, mỗi vị trí khác số thì đếm một. Ví dụ 1 3 2 so với 1 2 3 thì hai vị trí sau bị lệch. Cô nhờ cả lớp xác định số vị trí khác với dãy đã xếp tăng.",
  yeuCau: "Đếm số vị trí mà giá trị hiện tại khác với giá trị sau khi xếp tăng dần.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn (1 ≤ n ≤ 500). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số thứ tự đang đứng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 500; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 1 ≤ n ≤ 500; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 1, "nmax": 20, "amin": 1, "amax": 50} },
    { percent: 60, note: "1 ≤ n ≤ 500; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 1, "nmax": 500, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3 1 2\n", output: "3", explain: "Dữ liệu vào là 3 , 3 1 2. Dãy 3 1 2 lệch ở 3 vị trí. Kết quả cần in là 3." },
    { input: "3\n1 3 2\n", output: "2", explain: "Dữ liệu vào là 3 , 1 3 2. Dãy 1 3 2 lệch ở 2 vị trí. Kết quả cần in là 2." },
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
  let x = 0;
  let j = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 0;
    while ((i<n)) {
      b.push(a[i]);
      i = ((i)+(1));
    }
    i = 1;
    while ((i<n)) {
      x = b[i];
      j = i;
      while ((((j>0)) && ((b[((j)-(1))]>x)))) {
        b[j] = b[((j)-(1))];
        j = ((j)-(1));
      }
      b[j] = x;
      i = ((i)+(1));
    }
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]!==b[i])) {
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 1\n    while i < n:\n        x = b[i]\n        j = i\n        while j > 0 and b[j - 1] > x:\n            b[j] = b[j - 1]\n            j = j - 1\n        b[j] = x\n        i = i + 1\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] != b[i]:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Xếp một bản sao rồi so từng vị trí.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "gopday",
  cat: "sapxep",
  level: "nc",
  rank: 2,
  title: "GỘP HAI DÃY",
  tep: "GOPDAY",
  story: "Buổi sinh hoạt ở vườn rau của lớp vừa kết thúc. tổ trực nhật ở lại, nhờ Vy gộp hai nhóm thẻ thành một hàng tăng dần. Hai nhóm có cùng số thẻ và đang để lộn xộn, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Xếp mỗi nhóm tăng dần rồi trộn thành một hàng vẫn tăng dần, số bằng nhau thì lấy ở nhóm thứ nhất trước, in cả hàng mới. Ví dụ nhóm 3 1 và nhóm 2 2 trộn thành 1 2 2 3. In ra dãy gộp đã xếp tăng.",
  yeuCau: "Xếp hai dãy tăng dần rồi gộp thành một dãy tăng, in trên một dòng.",
  inputSpec: "Dòng 1 ghi số nguyên n — độ dài mỗi dãy (1 ≤ n ≤ 400). Dòng 2 ghi n số của dãy thứ nhất (1 ≤ mỗi số ≤ 1000000). Dòng 3 ghi n số của dãy thứ hai (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ n ≤ 400; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 15; 1 ≤ số dãy một ≤ 40; 1 ≤ số dãy hai ≤ 40; 60% số test còn lại ứng với 1 ≤ n ≤ 400; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 15; 1 ≤ số dãy một ≤ 40; 1 ≤ số dãy hai ≤ 40", limit: {"nmin": 1, "nmax": 15, "amin": 1, "amax": 40, "bmin": 1, "bmax": 40} },
    { percent: 60, note: "1 ≤ n ≤ 400; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000", limit: {"nmin": 1, "nmax": 400, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000} }
  ],
  examples: [
    { input: "2\n3 1\n4 2\n", output: "1 2 3 4", explain: "Dữ liệu vào là 2 , 3 1 , 4 2. Gộp dãy 3 1 với dãy 4 2 được 1 2 3 4. Kết quả cần in là 1 2 3 4." },
    { input: "3\n5 1 4\n2 6 3\n", output: "1 2 3 4 5 6", explain: "Dữ liệu vào là 3 , 5 1 4 , 2 6 3. Gộp dãy 5 1 4 với dãy 2 6 3 được 1 2 3 4 5 6. Kết quả cần in là 1 2 3 4 5 6." },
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
  let x = 0;
  let j = 0;
  let c = 0;
  let lay = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 1;
    while ((i<n)) {
      x = a[i];
      j = i;
      while ((((j>0)) && ((a[((j)-(1))]>x)))) {
        a[j] = a[((j)-(1))];
        j = ((j)-(1));
      }
      a[j] = x;
      i = ((i)+(1));
    }
    i = 1;
    while ((i<n)) {
      x = b[i];
      j = i;
      while ((((j>0)) && ((b[((j)-(1))]>x)))) {
        b[j] = b[((j)-(1))];
        j = ((j)-(1));
      }
      b[j] = x;
      i = ((i)+(1));
    }
    c = [];
    i = 0;
    j = 0;
    while ((((i<n)) || ((j<n)))) {
      lay = 0;
      if ((j>=n)) {
        lay = 1;
      } else if ((((i<n)) && ((a[i]<=b[j])))) {
        lay = 1;
      }
      if ((lay===1)) {
        c.push(a[i]);
        i = ((i)+(1));
      } else {
        c.push(b[j]);
        j = ((j)+(1));
      }
    }
    return c;
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  var a = [], b = [], a2 = [], b2 = [];
  for (var i = 0; i < limit.nmin; i++) { a.push(limit.amin); b.push(limit.bmin); }
  for (var j = 0; j < limit.nmax; j++) { a2.push(limit.amax); b2.push(limit.bmax); }
  return [{ n: limit.nmin, a: a, b: b }, { n: limit.nmax, a: a2, b: b2 }];
},
  dapAn: { python: "def solve(n, a, b):\n    i = 1\n    while i < n:\n        x = a[i]\n        j = i\n        while j > 0 and a[j - 1] > x:\n            a[j] = a[j - 1]\n            j = j - 1\n        a[j] = x\n        i = i + 1\n    i = 1\n    while i < n:\n        x = b[i]\n        j = i\n        while j > 0 and b[j - 1] > x:\n            b[j] = b[j - 1]\n            j = j - 1\n        b[j] = x\n        i = i + 1\n    c = []\n    i = 0\n    j = 0\n    while i < n or j < n:\n        lay = 0\n        if j >= n:\n            lay = 1\n        elif i < n and a[i] <= b[j]:\n            lay = 1\n        if lay == 1:\n            c.append(a[i])\n            i = i + 1\n        else:\n            c.append(b[j])\n            j = j + 1\n    return c\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nket = solve(n, a, b)\nprint(*ket)" },
  starter: "def solve(n, a, b):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nket = solve(n, a, b)\nprint(*ket)",
  idea: "Xếp từng dãy rồi trộn như hai hàng đã xếp.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "layda",
  cat: "trochoi",
  level: "de",
  rank: 1,
  title: "LẤY ĐÁ",
  tep: "LAYDA",
  story: "Gió nhẹ ngoài bãi biển Xuân Thiều. Phong trải các mảnh giấy xuống đất và đội sao đỏ cùng xem người đi trước có thắng trò lấy đá không. Hai bạn chơi rất giỏi và luôn chọn nước có lợi cho mình. Mỗi lượt được lấy 1 hoặc 2 viên, người lấy viên cuối cùng thì thắng, hãy cho biết người đi trước có thắng hay không khi cả hai đều chơi hết sức. Ví dụ đống 1 viên thì người đi trước lấy luôn và thắng. Giúp Phong tìm YES nếu người đi trước thắng, NO nếu người đi sau thắng.",
  yeuCau: "Cho biết người đi trước có thắng khi cả hai chơi tối ưu hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số viên đá trong đống (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40", limit: {"nmin": 1, "nmax": 40} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "4\n", output: "YES", explain: "Dữ liệu vào là 4. Với đống 4 viên, kết luận là YES. Kết quả cần in là YES." },
    { input: "3\n", output: "NO", explain: "Dữ liệu vào là 3. Với đống 3 viên, kết luận là NO. Kết quả cần in là NO." },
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
  let thang = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = [];
    a.push(0);
    i = 1;
    while ((i<=n)) {
      thang = 0;
      if ((a[((i)-(1))]===0)) {
        thang = 1;
      }
      if ((i>=2)) {
        if ((a[((i)-(2))]===0)) {
          thang = 1;
        }
      }
      a.push(thang);
      i = ((i)+(1));
    }
    return (a[n]===1);
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    a = []\n    a.append(0)\n    i = 1\n    while i <= n:\n        thang = 0\n        if a[i - 1] == 0:\n            thang = 1\n        if i >= 2:\n            if a[i - 2] == 0:\n                thang = 1\n        a.append(thang)\n        i = i + 1\n    return a[n] == 1\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Một thế thắng nếu lấy 1 hoặc 2 viên để lại thế thua.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "aive",
  cat: "trochoi",
  level: "de",
  rank: 2,
  title: "AI VỀ TRƯỚC",
  tep: "AIVE",
  story: "Trong đồi thông Hòa Bắc, tiếng cười còn vang. Quỳnh vỗ tay ra hiệu, câu lạc bộ tin học bắt đầu xem bạn nào chạy tới đích trước. Hai bạn xuất phát cùng lúc và mỗi lượt đi một đoạn cố định. Đếm số lượt mỗi bạn cần để quãng đường đã đi không còn nhỏ hơn l, ai ít lượt hơn thì thắng: in 1 nếu bạn một thắng, in 2 nếu bạn hai thắng, in 3 nếu hòa. Ví dụ đường 5 mét, bạn đi 3 mét mỗi lượt thì mất 2 lượt. Cho biết 1, 2 hoặc 3 tùy người về trước.",
  yeuCau: "In 1 nếu bạn thứ nhất về trước, 2 nếu bạn thứ hai về trước, 3 nếu hòa.",
  inputSpec: "Dòng 1 ghi số nguyên l — độ dài đường (1 ≤ l ≤ 1000000). Dòng 2 ghi số nguyên v — số mét bạn thứ nhất đi mỗi lượt (1 ≤ v ≤ 1000000). Dòng 3 ghi số nguyên u — số mét bạn thứ hai đi mỗi lượt (1 ≤ u ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ l ≤ 1000000; 1 ≤ v ≤ 1000000; 1 ≤ u ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ l ≤ 200; 1 ≤ v ≤ 30; 1 ≤ u ≤ 30; 60% số test còn lại ứng với 1 ≤ l ≤ 1000000; 1 ≤ v ≤ 1000000; 1 ≤ u ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ l ≤ 200; 1 ≤ v ≤ 30; 1 ≤ u ≤ 30", limit: {"lmin": 1, "lmax": 200, "vmin": 1, "vmax": 30, "umin": 1, "umax": 30} },
    { percent: 60, note: "1 ≤ l ≤ 1000000; 1 ≤ v ≤ 1000000; 1 ≤ u ≤ 1000000", limit: {"lmin": 1, "lmax": 1000000, "vmin": 1, "vmax": 1000000, "umin": 1, "umax": 1000000} }
  ],
  examples: [
    { input: "10\n3\n2\n", output: "1", explain: "Dữ liệu vào là 10 , 3 , 2. Đường 10 mét, bước 3 và 2, kết quả là 1. Kết quả cần in là 1." },
    { input: "9\n2\n5\n", output: "2", explain: "Dữ liệu vào là 9 , 2 , 5. Đường 9 mét, bước 2 và 5, kết quả là 2. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  return {
    l: rng.int(limit.lmin, limit.lmax),
    v: rng.int(limit.vmin, limit.vmax),
    u: rng.int(limit.umin, limit.umax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.l, limit.lmin, limit.lmax) && SoanDe.soNguyen(obj.v, limit.vmin, limit.vmax) && SoanDe.soNguyen(obj.u, limit.umin, limit.umax);
},
  format: function (obj) {
  return String(obj.l) + "\n" + String(obj.v) + "\n" + String(obj.u);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    l: parseInt(lines[0], 10),
    v: parseInt(lines[1], 10),
    u: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const l = o.l;
  const v = o.v;
  const u = o.u;
  let t1 = 0;
  let d1 = 0;
  let t2 = 0;
  let d2 = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t1 = 0;
    d1 = 0;
    while ((d1<l)) {
      d1 = ((d1)+(v));
      t1 = ((t1)+(1));
    }
    t2 = 0;
    d2 = 0;
    while ((d2<l)) {
      d2 = ((d2)+(u));
      t2 = ((t2)+(1));
    }
    if ((t1<t2)) {
      return 1;
    }
    if ((t2<t1)) {
      return 2;
    }
    return 3;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ l: limit.lmin, v: limit.vmin, u: limit.umin }, { l: limit.lmax, v: limit.vmax, u: limit.umax }];
},
  dapAn: { python: "def solve(l, v, u):\n    t1 = 0\n    d1 = 0\n    while d1 < l:\n        d1 = d1 + v\n        t1 = t1 + 1\n    t2 = 0\n    d2 = 0\n    while d2 < l:\n        d2 = d2 + u\n        t2 = t2 + 1\n    if t1 < t2:\n        return 1\n    if t2 < t1:\n        return 2\n    return 3\n\nl = int(input())\nv = int(input())\nu = int(input())\nprint(solve(l, v, u))" },
  starter: "def solve(l, v, u):\n    return 0\n\nl = int(input())\nv = int(input())\nu = int(input())\nprint(solve(l, v, u))",
  idea: "Đếm số bước mỗi bạn cần rồi so.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "diemtran",
  cat: "trochoi",
  level: "de",
  rank: 3,
  title: "ĐIỂM TRẬN",
  tep: "DIEMTRAN",
  story: "Thầy tổng phụ trách ghé làng gốm Non Nước đúng lúc lớp 3/1 đang rối. Thầy nhờ Bảo đếm số ván mỗi bạn thắng. Mỗi ván ai có điểm cao hơn thì thắng ván đó, điểm bằng nhau thì hòa, và thầy nói chậm từng chữ để số liệu trong quy tắc không bị nghe sai. Đếm số ván An cao điểm hơn và số ván Bình cao điểm hơn, bỏ qua ván hòa, in số ván của An trước, của Bình sau. Ví dụ một ván 5 với 2 thì An được một ván. Viết kết quả của số ván An thắng và số ván Bình thắng.",
  yeuCau: "Đếm số ván mỗi bạn thắng và in hai số trên một dòng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ván (1 ≤ n ≤ 100000). Dòng 2 ghi n số của dãy thứ nhất (0 ≤ mỗi số ≤ 1000000). Dòng 3 ghi n số của dãy thứ hai (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ n ≤ 100000; 0 ≤ số dãy một ≤ 1000000; 0 ≤ số dãy hai ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 0 ≤ số dãy một ≤ 20; 0 ≤ số dãy hai ≤ 20; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 0 ≤ số dãy một ≤ 1000000; 0 ≤ số dãy hai ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 0 ≤ số dãy một ≤ 20; 0 ≤ số dãy hai ≤ 20", limit: {"nmin": 1, "nmax": 20, "amin": 0, "amax": 20, "bmin": 0, "bmax": 20} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 0 ≤ số dãy một ≤ 1000000; 0 ≤ số dãy hai ≤ 1000000", limit: {"nmin": 1, "nmax": 100000, "amin": 0, "amax": 1000000, "bmin": 0, "bmax": 1000000} }
  ],
  examples: [
    { input: "4\n8 1 2 3\n4 5 2 9\n", output: "1 2", explain: "Dữ liệu vào là 4 , 8 1 2 3 , 4 5 2 9. Điểm 8 1 2 3 gặp 4 5 2 9 thì số ván thắng là 1 2. Kết quả cần in là 1 2." },
    { input: "3\n5 6 1\n2 3 4\n", output: "2 1", explain: "Dữ liệu vào là 3 , 5 6 1 , 2 3 4. Điểm 5 6 1 gặp 2 3 4 thì số ván thắng là 2 1. Kết quả cần in là 2 1." },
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
  let x = 0;
  let y = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    x = 0;
    y = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]>b[i])) {
        x = ((x)+(1));
      } else if ((b[i]>a[i])) {
        y = ((y)+(1));
      }
      i = ((i)+(1));
    }
    return [x,y];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  var a = [], b = [], a2 = [], b2 = [];
  for (var i = 0; i < limit.nmin; i++) { a.push(limit.amin); b.push(limit.bmin); }
  for (var j = 0; j < limit.nmax; j++) { a2.push(limit.amax); b2.push(limit.bmax); }
  return [{ n: limit.nmin, a: a, b: b }, { n: limit.nmax, a: a2, b: b2 }];
},
  dapAn: { python: "def solve(n, a, b):\n    x = 0\n    y = 0\n    i = 0\n    while i < n:\n        if a[i] > b[i]:\n            x = x + 1\n        elif b[i] > a[i]:\n            y = y + 1\n        i = i + 1\n    return (x, y)\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nket = solve(n, a, b)\nprint(*ket)" },
  starter: "def solve(n, a, b):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nket = solve(n, a, b)\nprint(*ket)",
  idea: "So từng ván, bỏ qua ván hòa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "baox",
  cat: "trochoi",
  level: "tb",
  rank: 1,
  title: "BA Ô LIỀN",
  tep: "BAOX",
  story: "Cuối buổi ở xưởng đèn lồng, lớp 3/4 còn một việc chưa xong. Trang ngồi xuống và xem An đã có ba quân liền nhau chưa. Hàng ô chỉ gồm chữ x và chữ o, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. An thắng nếu trên hàng có ít nhất ba chữ x đứng liền nhau, không cần kín cả bàn mà chỉ cần một chỗ có ba quân liền. Ví dụ oxxx là thắng, còn xoxx thì chưa. Tìm giúp tổ YES nếu có ba chữ x liền nhau, NO nếu không.",
  yeuCau: "Cho biết trong hàng ô có ba chữ x đứng liền nhau hay không.",
  inputSpec: "Dòng duy nhất ghi một xâu — hàng ô, x là quân của An và o là ô trống hoặc quân khác (độ dài từ 1 đến 2000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "độ dài xâu từ 1 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 1 đến 40; 60% số test còn lại ứng với độ dài xâu từ 1 đến 2000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "độ dài xâu từ 1 đến 40", limit: {"lmin": 1, "lmax": 40} },
    { percent: 60, note: "độ dài xâu từ 1 đến 2000", limit: {"lmin": 1, "lmax": 2000} }
  ],
  examples: [
    { input: "oxxxo\n", output: "YES", explain: "Dữ liệu vào là oxxxo. Xét hàng đã cho thì kết luận là YES. Kết quả cần in là YES." },
    { input: "xoxox\n", output: "NO", explain: "Dữ liệu vào là xoxox. Xét hàng đã cho thì kết luận là NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  var chars = "xo";
  var n = rng.int(limit.lmin, limit.lmax);
  var s = "";
  for (var i = 0; i < n; i++) s += chars.charAt(rng.int(0, chars.length - 1));
  return { s: s };
},
  check: function (obj, limit) {
  var chars = "xo";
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((((i)+(2))<(s).length)) {
      if ((((s[i]==="x")) && ((s[((i)+(1))]==="x")) && ((s[((i)+(2))]==="x")))) {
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
  return [{ s: "x".repeat(limit.lmin) }, { s: "x".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    i = 0\n    while i + 2 < len(s):\n        if s[i] == 'x' and s[i + 1] == 'x' and (s[i + 2] == 'x'):\n            return True\n        i = i + 1\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s):\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Trượt cửa sổ ba ô.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ransuc",
  cat: "trochoi",
  level: "tb",
  rank: 2,
  title: "RẮN SÚC",
  tep: "RANSUC",
  story: "lớp 4/2 tổ chức trò chơi nhỏ tại sân cầu lông. Phần của Huy là đi trên bàn cờ theo các lần gieo xúc xắc. Quân xuất phát ở ô 0 và mỗi lần gieo thì tiến đúng số chấm, rồi cô mời cả tổ nhắc lại thành tiếng cho bạn nào ngồi xa vẫn nghe cho kịp. Sau mỗi lần tiến, nếu ô đang đứng chia hết cho 5 và quân đã rời ô 0 thì lùi lại 2 ô, in ô cuối cùng. Ví dụ gieo 5 thì tiến tới 5 rồi lùi về 3. Báo lại cho cô ô quân đứng sau hết các lần gieo.",
  yeuCau: "Mô phỏng các lần gieo và in ô cuối cùng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lần gieo (1 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số chấm từng lần gieo (1 ≤ mỗi số ≤ 6).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 6; 60% số test còn lại ứng với 1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 6.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 6", limit: {"nmin": 1, "nmax": 20, "amin": 1, "amax": 6} },
    { percent: 60, note: "1 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 6", limit: {"nmin": 1, "nmax": 100000, "amin": 1, "amax": 6} }
  ],
  examples: [
    { input: "3\n3 2 4\n", output: "7", explain: "Dữ liệu vào là 3 , 3 2 4. Gieo 3 2 4 thì dừng ở ô 7. Kết quả cần in là 7." },
    { input: "2\n2 3\n", output: "3", explain: "Dữ liệu vào là 2 , 2 3. Gieo 2 3 thì dừng ở ô 3. Kết quả cần in là 3." },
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
  let p = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    p = 0;
    i = 0;
    while ((i<n)) {
      p = ((p)+(a[i]));
      if ((((p)%(5))===0)) {
        if ((p>=2)) {
          p = ((p)-(2));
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
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    p = 0\n    i = 0\n    while i < n:\n        p = p + a[i]\n        if p % 5 == 0:\n            if p >= 2:\n                p = p - 2\n        i = i + 1\n    return p\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng mặt xúc xắc, gặp bội của 5 thì lùi 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vongdau",
  cat: "trochoi",
  level: "tb",
  rank: 3,
  title: "VÒNG ĐẤU",
  tep: "VONGDAU",
  story: "Một hộp đồ được chuyển tới bể bơi thiếu nhi. Ngọc mở nắp, mời lớp 4/5 cùng đếm số vòng để còn một đội vô địch. Mỗi vòng, các đội bắt cặp thi đấu, đội lẻ được đi tiếp không phải đấu. Mỗi vòng số đội giảm còn một nửa, nếu số đội đang lẻ thì đội thừa cũng đi tiếp nên số đội mới là nửa làm tròn lên, đếm số vòng cho đến khi còn đúng một đội. Ví dụ 4 đội thì sau một vòng còn 2, thêm một vòng nữa còn 1, hết 2 vòng. Lập kết quả cho số vòng đấu.",
  yeuCau: "Đếm số vòng cần chơi để từ n đội còn một đội.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số đội lúc đầu (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 100; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 100", limit: {"nmin": 2, "nmax": 100} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "5\n", output: "3", explain: "Dữ liệu vào là 5. Với 5 đội thì đấu 3 vòng. Kết quả cần in là 3." },
    { input: "9\n", output: "4", explain: "Dữ liệu vào là 9. Với 9 đội thì đấu 4 vòng. Kết quả cần in là 4." },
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
    while ((n>1)) {
      d = ((d)+(1));
      n = ((Math.floor((n)/(2)))+(((n)%(2))));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    while n > 1:\n        d = d + 1\n        n = n // 2 + n % 2\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Mỗi vòng giữ số đội làm tròn lên một nửa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "laycp",
  cat: "trochoi",
  level: "nc",
  rank: 1,
  title: "LẤY SỐ CHÍNH PHƯƠNG",
  tep: "LAYCP",
  story: "Trên sân khấu nhà thi đấu quận, lớp 5/1 đang tập một tiết mục. Long phụ trách xem người đi trước có thắng khi chỉ được lấy một số chính phương. Hai bạn đều chơi tối ưu, người lấy viên cuối thì thắng. Mỗi lượt được lấy đúng 1, 4, 9, 16 viên hoặc một số chính phương khác, miễn là không lấy quá số đá còn lại, hãy cho biết người đi trước có cách thắng chắc hay không. Ví dụ đống 1 viên thì lấy 1 và thắng. Xác định giúp các bạn YES nếu người đi trước thắng, NO nếu không.",
  yeuCau: "Cho biết người đi trước có thắng khi mỗi lượt lấy một số chính phương hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số viên đá (1 ≤ n ≤ 20000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 80; 60% số test còn lại ứng với 1 ≤ n ≤ 20000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 80", limit: {"nmin": 1, "nmax": 80} },
    { percent: 60, note: "1 ≤ n ≤ 20000", limit: {"nmin": 1, "nmax": 20000} }
  ],
  examples: [
    { input: "2\n", output: "NO", explain: "Dữ liệu vào là 2. Với đống 2 viên, kết luận là NO. Kết quả cần in là NO." },
    { input: "4\n", output: "YES", explain: "Dữ liệu vào là 4. Với đống 4 viên, kết luận là YES. Kết quả cần in là YES." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = [];
    i = 0;
    while ((i<=n)) {
      a.push(0);
      i = ((i)+(1));
    }
    i = 1;
    while ((i<=n)) {
      j = 1;
      while ((((j)*(j))<=i)) {
        if ((a[((i)-(((j)*(j))))]===0)) {
          a[i] = 1;
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return (a[n]===1);
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    a = []\n    i = 0\n    while i <= n:\n        a.append(0)\n        i = i + 1\n    i = 1\n    while i <= n:\n        j = 1\n        while j * j <= i:\n            if a[i - j * j] == 0:\n                a[i] = 1\n            j = j + 1\n        i = i + 1\n    return a[n] == 1\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Thế thắng nếu lấy một số chính phương để lại thế thua.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vuadi",
  cat: "trochoi",
  level: "nc",
  rank: 2,
  title: "VUA ĐI",
  tep: "VUADI",
  story: "Mưa lất phất ngoài cửa, lớp 5/2 ở lại thư viện lưu động. Mai đề nghị cả lớp đếm số bước ít nhất để quân vua tới ô đích. Mỗi bước vua đi được một ô theo hàng, theo cột hoặc theo đường chéo, nên cả lớp thống nhất cách hiểu trước khi ghi kết quả vào phiếu. Bàn không có quân cản, vua muốn tới đúng ô đích với ít bước nhất. Ví dụ từ ô hàng 1 cột 1 tới ô hàng 2 cột 3 thì một bước chưa tới vì lệch hai cột, phải mất 2 bước. Đưa ra số bước ít nhất của quân vua.",
  yeuCau: "Tính số bước ít nhất để vua đi từ ô xuất phát tới ô đích.",
  inputSpec: "Dòng 1 ghi số nguyên r1 — hàng xuất phát (1 ≤ r1 ≤ 1000000). Dòng 2 ghi số nguyên c1 — cột xuất phát (1 ≤ c1 ≤ 1000000). Dòng 3 ghi số nguyên r2 — hàng đích (1 ≤ r2 ≤ 1000000). Dòng 4 ghi số nguyên c2 — cột đích (1 ≤ c2 ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r1 ≤ 1000000; 1 ≤ c1 ≤ 1000000; 1 ≤ r2 ≤ 1000000; 1 ≤ c2 ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r1 ≤ 30; 1 ≤ c1 ≤ 30; 1 ≤ r2 ≤ 30; 1 ≤ c2 ≤ 30; 60% số test còn lại ứng với 1 ≤ r1 ≤ 1000000; 1 ≤ c1 ≤ 1000000; 1 ≤ r2 ≤ 1000000; 1 ≤ c2 ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r1 ≤ 30; 1 ≤ c1 ≤ 30; 1 ≤ r2 ≤ 30; 1 ≤ c2 ≤ 30", limit: {"r1min": 1, "r1max": 30, "c1min": 1, "c1max": 30, "r2min": 1, "r2max": 30, "c2min": 1, "c2max": 30} },
    { percent: 60, note: "1 ≤ r1 ≤ 1000000; 1 ≤ c1 ≤ 1000000; 1 ≤ r2 ≤ 1000000; 1 ≤ c2 ≤ 1000000", limit: {"r1min": 1, "r1max": 1000000, "c1min": 1, "c1max": 1000000, "r2min": 1, "r2max": 1000000, "c2min": 1, "c2max": 1000000} }
  ],
  examples: [
    { input: "3\n5\n8\n2\n", output: "5", explain: "Dữ liệu vào là 3 , 5 , 8 , 2. Từ ô 3 5 tới ô 8 2 mất 5 bước. Kết quả cần in là 5." },
    { input: "2\n2\n5\n6\n", output: "4", explain: "Dữ liệu vào là 2 , 2 , 5 , 6. Từ ô 2 2 tới ô 5 6 mất 4 bước. Kết quả cần in là 4." },
  ],
  gen: function (rng, limit) {
  return {
    r1: rng.int(limit.r1min, limit.r1max),
    c1: rng.int(limit.c1min, limit.c1max),
    r2: rng.int(limit.r2min, limit.r2max),
    c2: rng.int(limit.c2min, limit.c2max)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.r1, limit.r1min, limit.r1max) && SoanDe.soNguyen(obj.c1, limit.c1min, limit.c1max) && SoanDe.soNguyen(obj.r2, limit.r2min, limit.r2max) && SoanDe.soNguyen(obj.c2, limit.c2min, limit.c2max);
},
  format: function (obj) {
  return String(obj.r1) + "\n" + String(obj.c1) + "\n" + String(obj.r2) + "\n" + String(obj.c2);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    r1: parseInt(lines[0], 10),
    c1: parseInt(lines[1], 10),
    r2: parseInt(lines[2], 10),
    c2: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  let r1 = o.r1;
  let c1 = o.c1;
  const r2 = o.r2;
  const c2 = o.c2;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((((r1!==r2)) || ((c1!==c2)))) {
      if ((r1<r2)) {
        r1 = ((r1)+(1));
      } else if ((r1>r2)) {
        r1 = ((r1)-(1));
      }
      if ((c1<c2)) {
        c1 = ((c1)+(1));
      } else if ((c1>c2)) {
        c1 = ((c1)-(1));
      }
      d = ((d)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ r1: limit.r1min, c1: limit.c1min, r2: limit.r2min, c2: limit.c2min }, { r1: limit.r1max, c1: limit.c1max, r2: limit.r2max, c2: limit.c2max }];
},
  dapAn: { python: "def solve(r1, c1, r2, c2):\n    d = 0\n    while r1 != r2 or c1 != c2:\n        if r1 < r2:\n            r1 = r1 + 1\n        elif r1 > r2:\n            r1 = r1 - 1\n        if c1 < c2:\n            c1 = c1 + 1\n        elif c1 > c2:\n            c1 = c1 - 1\n        d = d + 1\n    return d\n\nr1 = int(input())\nc1 = int(input())\nr2 = int(input())\nc2 = int(input())\nprint(solve(r1, c1, r2, c2))" },
  starter: "def solve(r1, c1, r2, c2):\n    return 0\n\nr1 = int(input())\nc1 = int(input())\nr2 = int(input())\nc2 = int(input())\nprint(solve(r1, c1, r2, c2))",
  idea: "Mỗi bước kéo gần cả hàng lẫn cột nếu còn lệch.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tichcs",
  cat: "sohoc",
  level: "de",
  rank: 4,
  title: "TÍCH CHỮ SỐ",
  tep: "TICHCS",
  story: "Chiều thứ sáu, sân đình làng đông hơn thường lệ. Khôi cùng lớp 5/3 đang tính tích các chữ số của một số. Số được viết liền nhau trên phiếu, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Lần lượt lấy từng chữ số của n rồi nhân chúng với nhau, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 25 thì lấy 2 nhân 5 được 10. Hãy tính tích các chữ số của n.",
  yeuCau: "Tính tích mọi chữ số của số n.",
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
    { input: "25\n", output: "10", explain: "Dữ liệu vào là 25. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
    { input: "36\n", output: "18", explain: "Dữ liệu vào là 36. Làm đúng quy tắc với dữ liệu đã cho thì được 18. Kết quả cần in là 18." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 1;
    while ((n>0)) {
      t = ((t)*(((n)%(10))));
      n = Math.floor((n)/(10));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    t = 1\n    while n > 0:\n        t = t * (n % 10)\n        n = n // 10\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Nhân lần lượt từng chữ số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demcs",
  cat: "sohoc",
  level: "de",
  rank: 5,
  title: "ĐẾM CHỮ SỐ",
  tep: "DEMCS",
  story: "Nhân dịp giờ sinh hoạt sao, tổ trực nhật nhận một việc ở phòng thí nghiệm nhỏ. Bạn Na xung phong đếm xem số n có mấy chữ số. Phiếu chỉ ghi một số nguyên dương, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cứ bỏ đi chữ số cuối thì đếm thêm một làm đến khi số về, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 100 bỏ ba lần thì có 3 chữ số. Các bạn cần tìm số lượng chữ số của n.",
  yeuCau: "Đếm số chữ số của số tự nhiên n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần đếm chữ số (10 ≤ n ≤ 1000000).",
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
    { input: "100\n", output: "3", explain: "Dữ liệu vào là 100. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  dapAn: { python: "def solve(n):\n    d = 0\n    while n > 0:\n        d = d + 1\n        n = n // 10\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Chia nguyên cho 10 và đếm lần chia.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "csmin",
  cat: "sohoc",
  level: "de",
  rank: 6,
  title: "CHỮ SỐ NHỎ",
  tep: "CSMIN",
  story: "Sáng nay vườn dừa ngoại thành thoang thoảng mùi giấy mới. Dũng mở vở, cùng đội sao đỏ tìm chữ số nhỏ nhất trong số n. Từng chữ số được đọc từ phải sang, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Xét hết các chữ số và giữ lại chữ số nhỏ hơn chữ số đang, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 38 có chữ số 3 và 8 nên chữ số nhỏ. Cô nhờ cả lớp xác định chữ số nhỏ nhất của n.",
  yeuCau: "Tìm chữ số nhỏ nhất xuất hiện trong n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần tìm chữ số nhỏ nhất (10 ≤ n ≤ 1000000).",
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
    { input: "38\n", output: "3", explain: "Dữ liệu vào là 38. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = 9;
    while ((n>0)) {
      c = ((n)%(10));
      if ((c<m)) {
        m = c;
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
  dapAn: { python: "def solve(n):\n    m = 9\n    while n > 0:\n        c = n % 10\n        if c < m:\n            m = c\n        n = n // 10\n    return m\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Giữ chữ số nhỏ hơn khi quét.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongcsbp",
  cat: "sohoc",
  level: "tb",
  rank: 4,
  title: "BÌNH PHƯƠNG CHỮ SỐ",
  tep: "CSBP",
  story: "Cô giáo kéo bảng ở bến xe buýt trường và gọi Thảo. câu lạc bộ tin học im lặng để nghe cách cộng bình phương từng chữ số của n. Mỗi chữ số được nhân với chính nó, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Lấy từng chữ số nhân chữ số đó với chính nó rồi cộng vào tổng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 25 thì 2 nhân 2 cộng 5 nhân 5 được 29. In ra tổng bình phương các chữ số.",
  yeuCau: "Tính tổng bình phương các chữ số của n.",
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
    { input: "25\n", output: "29", explain: "Dữ liệu vào là 25. Làm đúng quy tắc với dữ liệu đã cho thì được 29. Kết quả cần in là 29." },
    { input: "38\n", output: "73", explain: "Dữ liệu vào là 38. Làm đúng quy tắc với dữ liệu đã cho thì được 73. Kết quả cần in là 73." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    while ((n>0)) {
      c = ((n)%(10));
      s = ((s)+(((c)*(c))));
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
  dapAn: { python: "def solve(n):\n    s = 0\n    while n > 0:\n        c = n % 10\n        s = s + c * c\n        n = n // 10\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng bình phương từng chữ số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongcsle",
  cat: "sohoc",
  level: "tb",
  rank: 5,
  title: "CHỮ SỐ LẺ",
  tep: "CSLE",
  story: "Sau tiết chào cờ, lớp 3/1 kéo ra sân trường Huỳnh Ngọc Huệ. Phúc cầm phấn, bắt đầu cộng các chữ số lẻ của n. Chữ số chẵn được bỏ qua không cộng, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Chỉ cộng những chữ số không chia hết cho 2 chữ số chẵn bỏ qua, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 25 chỉ lấy chữ số 5 nên tổng là 5. Giúp Phúc tìm tổng các chữ số lẻ.",
  yeuCau: "Tính tổng các chữ số lẻ của n.",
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
    { input: "25\n", output: "5", explain: "Dữ liệu vào là 25. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "38\n", output: "3", explain: "Dữ liệu vào là 38. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    while ((n>0)) {
      c = ((n)%(10));
      if ((((c)%(2))!==0)) {
        s = ((s)+(c));
      }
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
  dapAn: { python: "def solve(n):\n    s = 0\n    while n > 0:\n        c = n % 10\n        if c % 2 != 0:\n            s = s + c\n        n = n // 10\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng chữ số lẻ khi tách.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "soixung",
  cat: "sohoc",
  level: "tb",
  rank: 6,
  title: "SỐ ĐỐI XỨNG",
  tep: "SOIXUNG",
  story: "Giang đến thư viện tầng hai từ sớm, xếp sẵn đồ dùng. Khi lớp 3/4 vào đủ, cả nhóm xem số n đọc xuôi và đọc ngược. Số được giữ nguyên để so với bản, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Dựng số đọc ngược rồi so với số ban đầu giống nhau thì in YES, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 121 đọc ngược vẫn là 121 nên in YES. Cho biết YES nếu số đối xứng, NO nếu không.",
  yeuCau: "In YES nếu n đọc xuôi và đọc ngược giống nhau, in NO nếu khác.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần kiểm tra (10 ≤ n ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "10 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 1000000", limit: {"nmin": 10, "nmax": 1000000} }
  ],
  examples: [
    { input: "121\n", output: "YES", explain: "Dữ liệu vào là 121. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "123\n", output: "NO", explain: "Dữ liệu vào là 123. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let dao = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    goc = n;
    dao = 0;
    while ((n>0)) {
      dao = ((((dao)*(10)))+(((n)%(10))));
      n = Math.floor((n)/(10));
    }
    if ((dao===goc)) {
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
  dapAn: { python: "def solve(n):\n    goc = n\n    dao = 0\n    while n > 0:\n        dao = dao * 10 + n % 10\n        n = n // 10\n    if dao == goc:\n        return True\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Dựng số đảo rồi so sánh.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "digroot",
  cat: "sohoc",
  level: "nc",
  rank: 3,
  title: "RÚT CHỮ SỐ",
  tep: "RUTCS",
  story: "Trên bàn ở phòng tin học có một tờ giấy ghi quy tắc. Hiếu đọc to cho lớp 4/2 rồi cùng cộng chữ số lặp lại đến khi còn. Mỗi lượt thay số bằng tổng chữ số, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Còn từ hai chữ số trở lên thì thay bằng tổng chữ số và làm, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 38 thành 11 rồi thành 2. Viết kết quả của chữ số còn lại sau khi rút.",
  yeuCau: "Lặp lại việc cộng chữ số cho đến khi còn đúng một chữ số.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên ban đầu (10 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 1000000", limit: {"nmin": 10, "nmax": 1000000} }
  ],
  examples: [
    { input: "38\n", output: "2", explain: "Dữ liệu vào là 38. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "99\n", output: "9", explain: "Dữ liệu vào là 99. Làm đúng quy tắc với dữ liệu đã cho thì được 9. Kết quả cần in là 9." },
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
    while ((n>9)) {
      s = 0;
      while ((n>0)) {
        s = ((s)+(((n)%(10))));
        n = Math.floor((n)/(10));
      }
      n = s;
    }
    return n;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    while n > 9:\n        s = 0\n        while n > 0:\n            s = s + n % 10\n            n = n // 10\n        n = s\n    return n\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Lặp tổng chữ số đến khi còn một chữ số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "canbp",
  cat: "sohoc",
  level: "nc",
  rank: 4,
  title: "CĂN NGUYÊN",
  tep: "CANNGUYEN",
  story: "Buổi sinh hoạt ở hội trường trường vừa kết thúc. lớp 4/5 ở lại, nhờ Ly tìm số nguyên k lớn nhất mà k. Thử lần lượt các số nguyên từ nhỏ, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Tăng k thêm một chừng nào k nhân k vẫn không vượt quá n, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ với 20 thì 4 nhân 4 bằng 16 còn 5 nhân 5. Tìm giúp tổ số nguyên k lớn nhất thỏa k nhân k không vượt n.",
  yeuCau: "Tìm số nguyên k lớn nhất sao cho k nhân k không vượt quá n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần tìm căn (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 5000; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 5000", limit: {"nmin": 2, "nmax": 5000} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "20\n", output: "4", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "50\n", output: "7", explain: "Dữ liệu vào là 50. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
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
  let k = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    k = 0;
    while ((((((k)+(1)))*(((k)+(1))))<=n)) {
      k = ((k)+(1));
    }
    return k;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    k = 0\n    while (k + 1) * (k + 1) <= n:\n        k = k + 1\n    return k\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Tăng k đến khi bình phương vượt n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demuocle",
  cat: "chiahet",
  level: "de",
  rank: 4,
  title: "ƯỚC LẺ",
  tep: "UOCLE",
  story: "Gió nhẹ ngoài sân bóng sau dãy nhà A. Sơn trải các mảnh giấy xuống đất và lớp 5/1 cùng đếm các ước lẻ của n. Ước chẵn không được tính vào kết quả, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Xét mọi số từ 1 đến n ước nào không chia hết cho 2, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 có ước lẻ 1 và 3 nên đếm được 2. Báo lại cho cô số lượng ước lẻ của n.",
  yeuCau: "Đếm có bao nhiêu ước lẻ của n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần đếm ước (2 ≤ n ≤ 20000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 200; 60% số test còn lại ứng với 2 ≤ n ≤ 20000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 200", limit: {"nmin": 2, "nmax": 200} },
    { percent: 60, note: "2 ≤ n ≤ 20000", limit: {"nmin": 2, "nmax": 20000} }
  ],
  examples: [
    { input: "12\n", output: "2", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "18\n", output: "3", explain: "Dữ liệu vào là 18. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      if ((((n)%(i))===0)) {
        if ((((i)%(2))!==0)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i <= n:\n        if n % i == 0:\n            if i % 2 != 0:\n                d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm ước không chẵn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "luythua2",
  cat: "chiahet",
  level: "de",
  rank: 5,
  title: "LŨY THỪA HAI",
  tep: "LUYTHUA2",
  story: "Trong vườn hoa cuối sân, tiếng cười còn vang. Trâm vỗ tay ra hiệu, lớp 5/2 bắt đầu tìm lũy thừa của 2 lớn nhất không. Bắt đầu từ 1 rồi gấp đôi nhiều, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Gấp đôi số đang có chừng nào lần gấp đôi tiếp theo vẫn không vượt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ với 20 thì gấp đôi được 16 vì 32 đã vượt. Lập kết quả cho lũy thừa của 2 lớn nhất không vượt n.",
  yeuCau: "Tìm lũy thừa của 2 lớn nhất mà không vượt quá n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc lớn nhất được phép (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 200; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 200", limit: {"nmin": 2, "nmax": 200} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "20\n", output: "16", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 16. Kết quả cần in là 16." },
    { input: "50\n", output: "32", explain: "Dữ liệu vào là 50. Làm đúng quy tắc với dữ liệu đã cho thì được 32. Kết quả cần in là 32." },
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
  let p = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    p = 1;
    while ((((p)*(2))<=n)) {
      p = ((p)*(2));
    }
    return p;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    p = 1\n    while p * 2 <= n:\n        p = p * 2\n    return p\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Nhân đôi đến sát n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dembit",
  cat: "chiahet",
  level: "de",
  rank: 6,
  title: "SỐ MỘT NHỊ PHÂN",
  tep: "DEMBIT",
  story: "Thầy tổng phụ trách ghé căng tin giờ ra chơi đúng lúc lớp 5/3 đang rối. Thầy nhờ cô Hoa đếm số chữ số 1 khi viết n. Mỗi lượt xét phần dư khi chia, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Chia n cho 2 nhiều lần mỗi lần dư 1 thì đếm thêm một, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 13 chia lần lượt dư 1 0 1 1 nên. Xác định giúp các bạn số chữ số 1 trong dạng nhị phân.",
  yeuCau: "Đếm có bao nhiêu chữ số 1 khi viết n ở hệ cơ số 2.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần đổi (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 200; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 200", limit: {"nmin": 2, "nmax": 200} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "13\n", output: "3", explain: "Dữ liệu vào là 13. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "15\n", output: "4", explain: "Dữ liệu vào là 15. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
      if ((((n)%(2))!==0)) {
        d = ((d)+(1));
      }
      n = Math.floor((n)/(2));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    while n > 0:\n        if n % 2 != 0:\n            d = d + 1\n        n = n // 2\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm số lần dư 1 khi chia đôi.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demchung",
  cat: "chiahet",
  level: "tb",
  rank: 4,
  title: "ƯỚC CHUNG",
  tep: "DEMCHUNG",
  story: "Cuối buổi ở nhà xe đạp, tổ trực nhật còn một việc chưa xong. thầy Nam ngồi xuống và đếm số ước chung của hai số. Một số phải chia hết cả hai số, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Lấy số nhỏ hơn làm mốc rồi đếm những số chia hết cả a lẫn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 12 và 18 có ước chung 1 2 3 và 6 nên. Đưa ra số lượng ước chung của a và b.",
  yeuCau: "Đếm có bao nhiêu số là ước của cả a và b.",
  inputSpec: "Dòng 1 ghi số nguyên a — số thứ nhất (2 ≤ a ≤ 20000). Dòng 2 ghi số nguyên b — số thứ hai (2 ≤ b ≤ 20000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ a ≤ 20000; 2 ≤ b ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 80; 2 ≤ b ≤ 80; 60% số test còn lại ứng với 2 ≤ a ≤ 20000; 2 ≤ b ≤ 20000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 80; 2 ≤ b ≤ 80", limit: {"amin": 2, "amax": 80, "bmin": 2, "bmax": 80} },
    { percent: 60, note: "2 ≤ a ≤ 20000; 2 ≤ b ≤ 20000", limit: {"amin": 2, "amax": 20000, "bmin": 2, "bmax": 20000} }
  ],
  examples: [
    { input: "12\n18\n", output: "4", explain: "Dữ liệu vào là 12 , 18. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "15\n25\n", output: "2", explain: "Dữ liệu vào là 15 , 25. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let d = 0;
  let i = 0;
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    m = a;
    if ((b<m)) {
      m = b;
    }
    while ((i<=m)) {
      if ((((a)%(i))===0)) {
        if ((((b)%(i))===0)) {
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
  return [{ a: limit.amin, b: limit.bmin }, { a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(a, b):\n    d = 0\n    i = 1\n    m = a\n    if b < m:\n        m = b\n    while i <= m:\n        if a % i == 0:\n            if b % i == 0:\n                d = d + 1\n        i = i + 1\n    return d\n\na = int(input())\nb = int(input())\nprint(solve(a, b))" },
  starter: "def solve(a, b):\n    return 0\n\na = int(input())\nb = int(input())\nprint(solve(a, b))",
  idea: "Đếm i chia hết cả hai số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hoanthien",
  cat: "chiahet",
  level: "tb",
  rank: 5,
  title: "SỐ HOÀN THIỆN",
  tep: "HOANTHIEN",
  story: "đội sao đỏ tổ chức trò chơi nhỏ tại hành lang tầng một. Phần của cô Lan là xem tổng các ước nhỏ hơn n. Ước bằng n không được cộng vào tổng, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Cộng mọi ước nhỏ hơn n tổng bằng n thì in YES còn không, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 6 có ước nhỏ hơn là 1 2 và 3 cộng. Hãy tính YES nếu n là số hoàn thiện, NO nếu không.",
  yeuCau: "In YES nếu tổng các ước dương nhỏ hơn n bằng đúng n, in NO nếu khác.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần kiểm tra (2 ≤ n ≤ 20000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 200; 60% số test còn lại ứng với 2 ≤ n ≤ 20000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 200", limit: {"nmin": 2, "nmax": 200} },
    { percent: 60, note: "2 ≤ n ≤ 20000", limit: {"nmin": 2, "nmax": 20000} }
  ],
  examples: [
    { input: "6\n", output: "YES", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "10\n", output: "NO", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    if ((s===n)) {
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i < n:\n        if n % i == 0:\n            s = s + i\n        i = i + 1\n    if s == n:\n        return True\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Tổng ước thực sự rồi so với n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uocba",
  cat: "chiahet",
  level: "tb",
  rank: 6,
  title: "ƯỚC BA SỐ",
  tep: "UOCBA",
  story: "Một hộp đồ được chuyển tới phòng truyền thống. bác Tư mở nắp, mời câu lạc bộ tin học cùng tìm ước chung lớn nhất của ba số. Làm hai lượt hôm nay của lớp, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Tìm ước chung của hai số đầu rồi tìm ước chung của kết quả đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 12 với 18 được 6 6 với 30 vẫn là 6. Các bạn cần tìm ước chung lớn nhất của ba số.",
  yeuCau: "Tìm ước chung lớn nhất của ba số a, b và c.",
  inputSpec: "Dòng 1 ghi số nguyên a — số thứ nhất (2 ≤ a ≤ 1000000). Dòng 2 ghi số nguyên b — số thứ hai (2 ≤ b ≤ 1000000). Dòng 3 ghi số nguyên c — số thứ ba (2 ≤ c ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000; 2 ≤ c ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 80; 2 ≤ b ≤ 80; 2 ≤ c ≤ 80; 60% số test còn lại ứng với 2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000; 2 ≤ c ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 80; 2 ≤ b ≤ 80; 2 ≤ c ≤ 80", limit: {"amin": 2, "amax": 80, "bmin": 2, "bmax": 80, "cmin": 2, "cmax": 80} },
    { percent: 60, note: "2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000; 2 ≤ c ≤ 1000000", limit: {"amin": 2, "amax": 1000000, "bmin": 2, "bmax": 1000000, "cmin": 2, "cmax": 1000000} }
  ],
  examples: [
    { input: "12\n18\n30\n", output: "6", explain: "Dữ liệu vào là 12 , 18 , 30. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "15\n25\n40\n", output: "5", explain: "Dữ liệu vào là 15 , 25 , 40. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let a = o.a;
  let b = o.b;
  let c = o.c;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    while ((b!==0)) {
      t = ((a)%(b));
      a = b;
      b = t;
    }
    while ((c!==0)) {
      t = ((a)%(c));
      a = c;
      c = t;
    }
    return a;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(a, b, c):\n    while b != 0:\n        t = a % b\n        a = b\n        b = t\n    while c != 0:\n        t = a % c\n        a = c\n        c = t\n    return a\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))" },
  starter: "def solve(a, b, c):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))",
  idea: "Hai lượt Euclid.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tonguocle",
  cat: "chiahet",
  level: "nc",
  rank: 3,
  title: "TỔNG ƯỚC LẺ",
  tep: "TONGUOCLE",
  story: "Trên sân khấu sân khấu đêm Trung thu, lớp 3/1 đang tập một tiết mục. chú Hải phụ trách cộng các ước lẻ của n. Ước chẵn bị bỏ ra ngoài phép cộng, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Cộng những ước không chia hết cho 2 ước chẵn không đưa vào tổng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 có ước lẻ 1 và 3 nên tổng là 4. Cô nhờ cả lớp xác định tổng các ước lẻ của n.",
  yeuCau: "Tính tổng mọi ước lẻ của n.",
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
    { input: "12\n", output: "4", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "18\n", output: "13", explain: "Dữ liệu vào là 18. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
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
        if ((((i)%(2))!==0)) {
          s = ((s)+(i));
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
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        if n % i == 0:\n            if i % 2 != 0:\n                s = s + i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng ước lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demcp",
  cat: "chiahet",
  level: "nc",
  rank: 4,
  title: "ƯỚC CHÍNH PHƯƠNG",
  tep: "UOCCP",
  story: "Mưa lất phất ngoài cửa, lớp 3/4 ở lại bến sông Hàn. bà Năm đề nghị cả lớp đếm các ước là số chính phương. Chỉ xét những số bằng một số nhân, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Với mỗi i mà i nhân i không vượt n nếu i nhân i, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 36 nhận các ước chính phương 1 4 9 và 36. In ra số lượng ước chính phương.",
  yeuCau: "Đếm có bao nhiêu ước của n là số chính phương.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 500; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 500", limit: {"nmin": 2, "nmax": 500} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "36\n", output: "4", explain: "Dữ liệu vào là 36. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "12\n", output: "2", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
    while ((((i)*(i))<=n)) {
      if ((((n)%(((i)*(i))))===0)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i * i <= n:\n        if n % (i * i) == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm i*i chia hết n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tienmua",
  cat: "doisong",
  level: "de",
  rank: 4,
  title: "TIỀN MUA",
  tep: "TIENMUA",
  story: "Tối trung thu, gần cầu Rồng đông hơn thường lệ. ông Bình cùng lớp 4/2 đang tính tiền vở cộng thêm tiền bọc. Mỗi quyển cùng một giá và bọc tính, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Tiền vở là số quyển nhân giá một quyển sau đó cộng thêm tiền bọc, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 4 quyển giá 5 và bọc 3 thì được 23. Giúp ông Bình tìm tổng số tiền phải trả.",
  yeuCau: "Tính số tiền mua a quyển, mỗi quyển giá b, rồi cộng thêm c tiền bọc.",
  inputSpec: "Dòng 1 ghi số nguyên a — số quyển vở (2 ≤ a ≤ 10000). Dòng 2 ghi số nguyên b — giá một quyển (2 ≤ b ≤ 10000). Dòng 3 ghi số nguyên c — tiền bọc vở (2 ≤ c ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ a ≤ 10000; 2 ≤ b ≤ 10000; 2 ≤ c ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 20; 2 ≤ b ≤ 20; 2 ≤ c ≤ 20; 60% số test còn lại ứng với 2 ≤ a ≤ 10000; 2 ≤ b ≤ 10000; 2 ≤ c ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 20; 2 ≤ b ≤ 20; 2 ≤ c ≤ 20", limit: {"amin": 2, "amax": 20, "bmin": 2, "bmax": 20, "cmin": 2, "cmax": 20} },
    { percent: 60, note: "2 ≤ a ≤ 10000; 2 ≤ b ≤ 10000; 2 ≤ c ≤ 1000000", limit: {"amin": 2, "amax": 10000, "bmin": 2, "bmax": 10000, "cmin": 2, "cmax": 1000000} }
  ],
  examples: [
    { input: "4\n5\n3\n", output: "23", explain: "Dữ liệu vào là 4 , 5 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 23. Kết quả cần in là 23." },
    { input: "8\n4\n5\n", output: "37", explain: "Dữ liệu vào là 8 , 4 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 37. Kết quả cần in là 37." },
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
    return ((((a)*(b)))+(c));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(a, b, c):\n    return a * b + c\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))" },
  starter: "def solve(a, b, c):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))",
  idea: "a nhân b rồi cộng c.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chianhom",
  cat: "doisong",
  level: "de",
  rank: 5,
  title: "CHIA NHÓM",
  tep: "CHIANHOM",
  story: "Nhân dịp Tết Trung thu, lớp 4/5 nhận một việc ở bãi biển Mỹ Khê. Bạn cô Yến xung phong tách kẹo thành các phần bằng nhau. Chỉ ghép những phần đúng k chiếc, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Số kẹo đã chia đều là bội của k sát n nhất số còn lại, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 20 kẹo mỗi phần 6 thì chia đều 18 và còn dư. Cho biết số kẹo đã chia đều và số kẹo còn dư.",
  yeuCau: "In hai số: số kẹo nằm trong các phần đủ k chiếc, và số kẹo còn dư.",
  inputSpec: "Dòng 1 ghi số nguyên n — số kẹo (5 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — số kẹo trong một phần đều (2 ≤ k ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "5 ≤ n ≤ 1000000; 2 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 5 ≤ n ≤ 80; 2 ≤ k ≤ 15; 60% số test còn lại ứng với 5 ≤ n ≤ 1000000; 2 ≤ k ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "5 ≤ n ≤ 80; 2 ≤ k ≤ 15", limit: {"nmin": 5, "nmax": 80, "kmin": 2, "kmax": 15} },
    { percent: 60, note: "5 ≤ n ≤ 1000000; 2 ≤ k ≤ 1000000", limit: {"nmin": 5, "nmax": 1000000, "kmin": 2, "kmax": 1000000} }
  ],
  examples: [
    { input: "20\n6\n", output: "18 2", explain: "Dữ liệu vào là 20 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 18 2. Kết quả cần in là 18 2." },
    { input: "23\n5\n", output: "20 3", explain: "Dữ liệu vào là 23 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 20 3. Kết quả cần in là 20 3." },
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
  let q = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    q = Math.floor((n)/(k));
    return [((q)*(k)),((n)%(k))];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    q = n // k\n    return (q * k, n % k)\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)" },
  starter: "def solve(n, k):\n    return [0]\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)",
  idea: "Lấy bội của k không vượt n và phần dư.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tocdo",
  cat: "doisong",
  level: "de",
  rank: 6,
  title: "SỐ GIỜ ĐI",
  tep: "SOGIODI",
  story: "Sáng nay chợ Hàn buổi sớm thoang thoảng mùi giấy mới. Minh mở vở, cùng lớp 5/1 tính số giờ ít nhất để đi hết. Một giờ chưa đủ một quãng vẫn tính, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Nếu còn dư đường thì phải tính thêm một giờ cho phần dư đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đi 20 cây số mỗi giờ 6 cây số thì cần 4. Viết kết quả của số giờ ít nhất cần đi.",
  yeuCau: "Tính số giờ ít nhất để đi hết s ki-lô-mét khi mỗi giờ đi được v ki-lô-mét.",
  inputSpec: "Dòng 1 ghi số nguyên s — quãng đường cần đi, tính bằng ki-lô-mét (2 ≤ s ≤ 1000000). Dòng 2 ghi số nguyên v — số ki-lô-mét đi được mỗi giờ (2 ≤ v ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ s ≤ 1000000; 2 ≤ v ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ s ≤ 100; 2 ≤ v ≤ 20; 60% số test còn lại ứng với 2 ≤ s ≤ 1000000; 2 ≤ v ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ s ≤ 100; 2 ≤ v ≤ 20", limit: {"smin": 2, "smax": 100, "vmin": 2, "vmax": 20} },
    { percent: 60, note: "2 ≤ s ≤ 1000000; 2 ≤ v ≤ 1000000", limit: {"smin": 2, "smax": 1000000, "vmin": 2, "vmax": 1000000} }
  ],
  examples: [
    { input: "20\n6\n", output: "4", explain: "Dữ liệu vào là 20 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "23\n5\n", output: "5", explain: "Dữ liệu vào là 23 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return Math.floor((((((s)+(v)))-(1)))/(v));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: limit.smin, v: limit.vmin }, { s: limit.smax, v: limit.vmax }];
},
  dapAn: { python: "def solve(s, v):\n    return (s + v - 1) // v\n\ns = int(input())\nv = int(input())\nprint(solve(s, v))" },
  starter: "def solve(s, v):\n    return 0\n\ns = int(input())\nv = int(input())\nprint(solve(s, v))",
  idea: "Làm tròn lên phép chia s cho v.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tiennuoc",
  cat: "doisong",
  level: "tb",
  rank: 4,
  title: "TIỀN NƯỚC",
  tep: "TIENNUOC",
  story: "Cô giáo kéo bảng ở bảo tàng Điêu khắc Chăm và gọi Lan. lớp 5/2 im lặng để nghe cách tính tiền nước theo hai mức giá. Mười khối đầu một giá hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Từ 10 khối trở xuống mỗi khối 3 nghìn phần vượt mỗi khối 5 nghìn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dùng 8 khối thì trả 8 nhân 3 bằng 24 nghìn. Tìm giúp tổ số tiền nước phải trả.",
  yeuCau: "Tính tiền nước khi 10 khối đầu giá 3 nghìn một khối và mỗi khối vượt giá 5 nghìn.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số khối nước đã dùng (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40", limit: {"nmin": 2, "nmax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "8\n", output: "24", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
    { input: "12\n", output: "40", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 40. Kết quả cần in là 40." },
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
    if ((n<=10)) {
      return ((n)*(3));
    }
    return ((30)+(((((n)-(10)))*(5))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    if n <= 10:\n        return n * 3\n    return 30 + (n - 10) * 5\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Hai mức 3 và 5.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "rehon",
  cat: "doisong",
  level: "tb",
  rank: 5,
  title: "MUA RẺ HƠN",
  tep: "REHON",
  story: "Sau tiết chào cờ, lớp 5/3 kéo ra bán đảo Sơn Trà. Hà cầm phấn, bắt đầu xem quầy thứ nhất có rẻ hơn quầy. Mỗi quầy bán một số gói hôm nay, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Tính tiền từng quầy bằng số gói nhân giá quầy một nhỏ hơn thì in, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 4 gói giá 5 là 20 3 gói giá 8 là 24. Báo lại cho cô YES nếu quầy một rẻ hơn, NO nếu không rẻ hơn.",
  yeuCau: "In YES nếu tiền quầy một nhỏ hơn tiền quầy hai, in NO trong các trường hợp còn lại.",
  inputSpec: "Dòng 1 ghi số nguyên a — số gói ở quầy một (2 ≤ a ≤ 10000). Dòng 2 ghi số nguyên x — giá một gói ở quầy một (2 ≤ x ≤ 10000). Dòng 3 ghi số nguyên b — số gói ở quầy hai (2 ≤ b ≤ 10000). Dòng 4 ghi số nguyên y — giá một gói ở quầy hai (2 ≤ y ≤ 10000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ a ≤ 10000; 2 ≤ x ≤ 10000; 2 ≤ b ≤ 10000; 2 ≤ y ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 20; 2 ≤ x ≤ 20; 2 ≤ b ≤ 20; 2 ≤ y ≤ 20; 60% số test còn lại ứng với 2 ≤ a ≤ 10000; 2 ≤ x ≤ 10000; 2 ≤ b ≤ 10000; 2 ≤ y ≤ 10000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 20; 2 ≤ x ≤ 20; 2 ≤ b ≤ 20; 2 ≤ y ≤ 20", limit: {"amin": 2, "amax": 20, "xmin": 2, "xmax": 20, "bmin": 2, "bmax": 20, "ymin": 2, "ymax": 20} },
    { percent: 60, note: "2 ≤ a ≤ 10000; 2 ≤ x ≤ 10000; 2 ≤ b ≤ 10000; 2 ≤ y ≤ 10000", limit: {"amin": 2, "amax": 10000, "xmin": 2, "xmax": 10000, "bmin": 2, "bmax": 10000, "ymin": 2, "ymax": 10000} }
  ],
  examples: [
    { input: "4\n5\n3\n8\n", output: "YES", explain: "Dữ liệu vào là 4 , 5 , 3 , 8. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "6\n5\n4\n6\n", output: "NO", explain: "Dữ liệu vào là 6 , 5 , 4 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    a: rng.int(limit.amin, limit.amax),
    x: rng.int(limit.xmin, limit.xmax),
    b: rng.int(limit.bmin, limit.bmax),
    y: rng.int(limit.ymin, limit.ymax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax);
},
  format: function (obj) {
  return String(obj.a) + "\n" + String(obj.x) + "\n" + String(obj.b) + "\n" + String(obj.y);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    a: parseInt(lines[0], 10),
    x: parseInt(lines[1], 10),
    b: parseInt(lines[2], 10),
    y: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  const a = o.a;
  const x = o.x;
  const b = o.b;
  const y = o.y;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((((a)*(x))<((b)*(y)))) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ a: limit.amin, x: limit.xmin, b: limit.bmin, y: limit.ymin }, { a: limit.amax, x: limit.xmax, b: limit.bmax, y: limit.ymax }];
},
  dapAn: { python: "def solve(a, x, b, y):\n    if a * x < b * y:\n        return True\n    return False\n\na = int(input())\nx = int(input())\nb = int(input())\ny = int(input())\nket = solve(a, x, b, y)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(a, x, b, y):\n    return False\n\na = int(input())\nx = int(input())\nb = int(input())\ny = int(input())\nket = solve(a, x, b, y)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So sánh a*x với b*y.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "conlai",
  cat: "doisong",
  level: "tb",
  rank: 6,
  title: "ĐỦ TIỀN",
  tep: "DUTIEN",
  story: "Khoa đến chân núi Ngũ Hành Sơn từ sớm, xếp sẵn đồ dùng. Khi tổ trực nhật vào đủ, cả nhóm xem số tiền đang có có mua đủ. Mỗi món cùng một giá và phải mua, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Nhân giá một món với số món tiền đó không vượt số tiền đang, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ có 20 đồng món giá 3 mua 4 món hết 12 nên. Lập kết quả cho YES nếu đủ tiền mua, NO nếu không đủ.",
  yeuCau: "In YES nếu mua được đúng k món giá a bằng số tiền n, in NO nếu thiếu.",
  inputSpec: "Dòng 1 ghi số nguyên n — số tiền đang có (5 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên a — giá một món (2 ≤ a ≤ 10000). Dòng 3 ghi số nguyên k — số món muốn mua (2 ≤ k ≤ 10000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "5 ≤ n ≤ 1000000; 2 ≤ a ≤ 10000; 2 ≤ k ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 5 ≤ n ≤ 100; 2 ≤ a ≤ 20; 2 ≤ k ≤ 10; 60% số test còn lại ứng với 5 ≤ n ≤ 1000000; 2 ≤ a ≤ 10000; 2 ≤ k ≤ 10000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "5 ≤ n ≤ 100; 2 ≤ a ≤ 20; 2 ≤ k ≤ 10", limit: {"nmin": 5, "nmax": 100, "amin": 2, "amax": 20, "kmin": 2, "kmax": 10} },
    { percent: 60, note: "5 ≤ n ≤ 1000000; 2 ≤ a ≤ 10000; 2 ≤ k ≤ 10000", limit: {"nmin": 5, "nmax": 1000000, "amin": 2, "amax": 10000, "kmin": 2, "kmax": 10000} }
  ],
  examples: [
    { input: "20\n3\n4\n", output: "YES", explain: "Dữ liệu vào là 20 , 3 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "15\n4\n5\n", output: "NO", explain: "Dữ liệu vào là 15 , 4 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    a: rng.int(limit.amin, limit.amax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.a) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10),
    k: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  const k = o.k;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((((a)*(k))<=n)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin, a: limit.amin, k: limit.kmin }, { n: limit.nmax, a: limit.amax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, a, k):\n    if a * k <= n:\n        return True\n    return False\n\nn = int(input())\na = int(input())\nk = int(input())\nket = solve(n, a, k)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a, k):\n    return False\n\nn = int(input())\na = int(input())\nk = int(input())\nket = solve(n, a, k)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So sánh a*k với n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "taxin",
  cat: "doisong",
  level: "nc",
  rank: 3,
  title: "CƯỚC TAXI",
  tep: "CUOCTAXI",
  story: "Trên bàn ở công viên 29 tháng 3 có một tờ giấy ghi quy tắc. My đọc to cho đội sao đỏ rồi cùng tính cước taxi theo từng cây số. Hai cây số đầu một giá hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cây số thứ nhất và thứ hai mỗi cây 10 nghìn từ cây số thứ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đi 5 cây số thì 10 cộng 10 cộng 8 cộng 8. Xác định giúp các bạn tổng số tiền cước.",
  yeuCau: "Tính cước khi hai ki-lô-mét đầu giá 10 nghìn và mỗi ki-lô-mét sau giá 8 nghìn.",
  inputSpec: "Dòng duy nhất ghi số nguyên km — số ki-lô-mét đã đi (2 ≤ km ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ km ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ km ≤ 30; 60% số test còn lại ứng với 2 ≤ km ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ km ≤ 30", limit: {"kmmin": 2, "kmmax": 30} },
    { percent: 60, note: "2 ≤ km ≤ 1000000", limit: {"kmmin": 2, "kmmax": 1000000} }
  ],
  examples: [
    { input: "5\n", output: "44", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được 44. Kết quả cần in là 44." },
    { input: "8\n", output: "68", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 68. Kết quả cần in là 68." },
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
  let tien = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    tien = 0;
    i = 1;
    while ((i<=km)) {
      if ((i<=2)) {
        tien = ((tien)+(10));
      } else {
        tien = ((tien)+(8));
      }
      i = ((i)+(1));
    }
    return tien;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ km: limit.kmmin }, { km: limit.kmmax }];
},
  dapAn: { python: "def solve(km):\n    tien = 0\n    i = 1\n    while i <= km:\n        if i <= 2:\n            tien = tien + 10\n        else:\n            tien = tien + 8\n        i = i + 1\n    return tien\n\nkm = int(input())\nprint(solve(km))" },
  starter: "def solve(km):\n    return 0\n\nkm = int(input())\nprint(solve(km))",
  idea: "Cộng từng cây số theo mức.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buoiban",
  cat: "doisong",
  level: "nc",
  rank: 4,
  title: "HAI BUỔI BÁN",
  tep: "HAIBUOI",
  story: "Buổi sinh hoạt ở nhà thiếu nhi quận vừa kết thúc. câu lạc bộ tin học ở lại, nhờ Tuấn tính tiền bán cùng một số phần. Buổi sáng và buổi chiều khác giá nhưng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Tiền mỗi buổi là số phần nhân giá buổi đó rồi cộng tiền hai buổi, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 4 phần sáng giá 5 và chiều giá 2 thì được 28. Đưa ra tổng tiền hai buổi.",
  yeuCau: "Tính tổng tiền khi bán a phần buổi sáng giá b và a phần buổi chiều giá c.",
  inputSpec: "Dòng 1 ghi số nguyên a — số phần bán mỗi buổi (2 ≤ a ≤ 10000). Dòng 2 ghi số nguyên b — giá buổi sáng (2 ≤ b ≤ 10000). Dòng 3 ghi số nguyên c — giá buổi chiều (2 ≤ c ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ a ≤ 10000; 2 ≤ b ≤ 10000; 2 ≤ c ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 20; 2 ≤ b ≤ 20; 2 ≤ c ≤ 20; 60% số test còn lại ứng với 2 ≤ a ≤ 10000; 2 ≤ b ≤ 10000; 2 ≤ c ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 20; 2 ≤ b ≤ 20; 2 ≤ c ≤ 20", limit: {"amin": 2, "amax": 20, "bmin": 2, "bmax": 20, "cmin": 2, "cmax": 20} },
    { percent: 60, note: "2 ≤ a ≤ 10000; 2 ≤ b ≤ 10000; 2 ≤ c ≤ 10000", limit: {"amin": 2, "amax": 10000, "bmin": 2, "bmax": 10000, "cmin": 2, "cmax": 10000} }
  ],
  examples: [
    { input: "4\n5\n3\n", output: "32", explain: "Dữ liệu vào là 4 , 5 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 32. Kết quả cần in là 32." },
    { input: "3\n6\n4\n", output: "30", explain: "Dữ liệu vào là 3 , 6 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 30. Kết quả cần in là 30." },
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
    return ((((a)*(b)))+(((a)*(c))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(a, b, c):\n    return a * b + a * c\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))" },
  starter: "def solve(a, b, c):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))",
  idea: "a*b cộng a*c.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "themgio",
  cat: "ngaygio",
  level: "de",
  rank: 4,
  title: "THÊM GIỜ",
  tep: "THEMGIO",
  story: "Gió nhẹ ngoài câu lạc bộ cờ vua. An trải các mảnh giấy xuống đất và lớp 3/1 cùng cộng thêm một số phút rồi đọc giờ. Đồng hồ chỉ còn trong một ngày 24, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Đổi ra tổng số phút tách giờ và phút giờ thì lấy phần dư, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 10 giờ 20 phút cộng 50 phút thành 11 giờ 10 phút. Hãy tính giờ và phút sau khi cộng.",
  yeuCau: "Cộng k phút vào mốc h giờ m phút và in giờ, phút trong một ngày.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ lúc đầu (0 ≤ h ≤ 23). Dòng 2 ghi số nguyên m — phút lúc đầu (0 ≤ m ≤ 59). Dòng 3 ghi số nguyên k — số phút cần cộng thêm (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: giờ rồi đến phút.",
  gioiHan: "0 ≤ h ≤ 23; 0 ≤ m ≤ 59; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 23; 0 ≤ m ≤ 59; 1 ≤ k ≤ 180; 60% số test còn lại ứng với 0 ≤ h ≤ 23; 0 ≤ m ≤ 59; 1 ≤ k ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 23; 0 ≤ m ≤ 59; 1 ≤ k ≤ 180", limit: {"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59, "kmin": 1, "kmax": 180} },
    { percent: 60, note: "0 ≤ h ≤ 23; 0 ≤ m ≤ 59; 1 ≤ k ≤ 1000000", limit: {"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "10\n20\n50\n", output: "11 10", explain: "Dữ liệu vào là 10 , 20 , 50. Làm đúng quy tắc với dữ liệu đã cho thì được 11 10. Kết quả cần in là 11 10." },
    { input: "8\n15\n100\n", output: "9 55", explain: "Dữ liệu vào là 8 , 15 , 100. Làm đúng quy tắc với dữ liệu đã cho thì được 9 55. Kết quả cần in là 9 55." },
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
  let phut = 0;
  let gio = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    tong = ((((((h)*(60)))+(m)))+(k));
    phut = ((tong)%(60));
    gio = ((Math.floor((tong)/(60)))%(24));
    return [gio,phut];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin, k: limit.kmin }, { h: limit.hmax, m: limit.mmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(h, m, k):\n    tong = h * 60 + m + k\n    phut = tong % 60\n    gio = tong // 60 % 24\n    return (gio, phut)\n\nh = int(input())\nm = int(input())\nk = int(input())\nket = solve(h, m, k)\nprint(*ket)" },
  starter: "def solve(h, m, k):\n    return [0]\n\nh = int(input())\nm = int(input())\nk = int(input())\nket = solve(h, m, k)\nprint(*ket)",
  idea: "Tổng phút rồi chia 24 và 60.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hopgio",
  cat: "ngaygio",
  level: "de",
  rank: 5,
  title: "GIỜ HỢP LỆ",
  tep: "HOPGIO",
  story: "Trong phòng âm nhạc, tiếng cười còn vang. Chi vỗ tay ra hiệu, lớp 3/4 bắt đầu xem cặp giờ và phút có đúng. Giờ chỉ được từ 0 đến 23, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cả giờ không quá 23 và phút không quá 59 thì in YES thiếu, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 10 giờ 20 phút nằm trong ngày nên in YES. Các bạn cần tìm YES nếu là giờ hợp lệ, NO nếu không hợp lệ.",
  yeuCau: "In YES nếu h từ 0 đến 23 và m từ 0 đến 59, in NO nếu ngoài khoảng đó.",
  inputSpec: "Dòng 1 ghi số nguyên h — số giờ trên phiếu (0 ≤ h ≤ 40). Dòng 2 ghi số nguyên m — số phút trên phiếu (0 ≤ m ≤ 80).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "0 ≤ h ≤ 40; 0 ≤ m ≤ 80.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 30; 0 ≤ m ≤ 70; 60% số test còn lại ứng với 0 ≤ h ≤ 40; 0 ≤ m ≤ 80.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 30; 0 ≤ m ≤ 70", limit: {"hmin": 0, "hmax": 30, "mmin": 0, "mmax": 70} },
    { percent: 60, note: "0 ≤ h ≤ 40; 0 ≤ m ≤ 80", limit: {"hmin": 0, "hmax": 40, "mmin": 0, "mmax": 80} }
  ],
  examples: [
    { input: "10\n20\n", output: "YES", explain: "Dữ liệu vào là 10 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "25\n10\n", output: "NO", explain: "Dữ liệu vào là 25 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    if ((h<=23)) {
      if ((m<=59)) {
        return true;
      }
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin }, { h: limit.hmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(h, m):\n    if h <= 23:\n        if m <= 59:\n            return True\n    return False\n\nh = int(input())\nm = int(input())\nket = solve(h, m)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(h, m):\n    return False\n\nh = int(input())\nm = int(input())\nket = solve(h, m)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Kiểm tra hai cận giờ và phút.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giaytong",
  cat: "ngaygio",
  level: "de",
  rank: 6,
  title: "ĐỔI RA GIÂY",
  tep: "DOIRAGIAY",
  story: "Thầy tổng phụ trách ghé xưởng gấp giấy đúng lúc lớp 4/2 đang rối. Thầy nhờ Đạt đổi một khoảng giờ phút giây ra tổng. Mỗi giờ có 3600 giây và mỗi phút, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Nhân số giờ với 3600 nhân số phút với 60 rồi cộng thêm số giây, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 1 giờ 2 phút 3 giây đổi được 3723 giây. Cô nhờ cả lớp xác định tổng số giây.",
  yeuCau: "Đổi h giờ m phút s giây ra tổng số giây.",
  inputSpec: "Dòng 1 ghi số nguyên h — số giờ (0 ≤ h ≤ 200). Dòng 2 ghi số nguyên m — số phút (0 ≤ m ≤ 59). Dòng 3 ghi số nguyên s — số giây (0 ≤ s ≤ 59).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ h ≤ 200; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 5; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59; 60% số test còn lại ứng với 0 ≤ h ≤ 200; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 5; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59", limit: {"hmin": 0, "hmax": 5, "mmin": 0, "mmax": 59, "smin": 0, "smax": 59} },
    { percent: 60, note: "0 ≤ h ≤ 200; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59", limit: {"hmin": 0, "hmax": 200, "mmin": 0, "mmax": 59, "smin": 0, "smax": 59} }
  ],
  examples: [
    { input: "1\n2\n3\n", output: "3723", explain: "Dữ liệu vào là 1 , 2 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3723. Kết quả cần in là 3723." },
    { input: "2\n1\n4\n", output: "7264", explain: "Dữ liệu vào là 2 , 1 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 7264. Kết quả cần in là 7264." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    m: rng.int(limit.mmin, limit.mmax),
    s: rng.int(limit.smin, limit.smax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.s, limit.smin, limit.smax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.m) + "\n" + String(obj.s);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    s: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const m = o.m;
  const s = o.s;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((((((h)*(3600)))+(((m)*(60)))))+(s));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin, s: limit.smin }, { h: limit.hmax, m: limit.mmax, s: limit.smax }];
},
  dapAn: { python: "def solve(h, m, s):\n    return h * 3600 + m * 60 + s\n\nh = int(input())\nm = int(input())\ns = int(input())\nprint(solve(h, m, s))" },
  starter: "def solve(h, m, s):\n    return 0\n\nh = int(input())\nm = int(input())\ns = int(input())\nprint(solve(h, m, s))",
  idea: "3600*h + 60*m + s.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechgio",
  cat: "ngaygio",
  level: "tb",
  rank: 4,
  title: "LỆCH GIỜ",
  tep: "LECHGIO",
  story: "Cuối buổi ở vườn cây của trường, lớp 4/5 còn một việc chưa xong. Hương ngồi xuống và tính độ lệch giữa hai mốc giờ. Không biết mốc nào đến trước nên lấy, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đổi mỗi mốc ra phút lấy hiệu không âm rồi tách thành giờ và phút, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 8 giờ 15 đến 10 giờ 5 lệch 1 giờ 50. In ra số giờ và số phút lệch nhau.",
  yeuCau: "In độ lệch giữa hai mốc giờ dưới dạng số giờ và số phút.",
  inputSpec: "Dòng 1 ghi số nguyên h1 — giờ mốc thứ nhất (0 ≤ h1 ≤ 23). Dòng 2 ghi số nguyên m1 — phút mốc thứ nhất (0 ≤ m1 ≤ 59). Dòng 3 ghi số nguyên h2 — giờ mốc thứ hai (0 ≤ h2 ≤ 23). Dòng 4 ghi số nguyên m2 — phút mốc thứ hai (0 ≤ m2 ≤ 59).",
  outputSpec: "In ra hai số trên một dòng: số giờ lệch rồi đến số phút lệch.",
  gioiHan: "0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h1 ≤ 12; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 12; 0 ≤ m2 ≤ 59; 60% số test còn lại ứng với 0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "0 ≤ h1 ≤ 12; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 12; 0 ≤ m2 ≤ 59", limit: {"h1min": 0, "h1max": 12, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 12, "m2min": 0, "m2max": 59} },
    { percent: 60, note: "0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59", limit: {"h1min": 0, "h1max": 23, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59} }
  ],
  examples: [
    { input: "8\n15\n10\n5\n", output: "1 50", explain: "Dữ liệu vào là 8 , 15 , 10 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 1 50. Kết quả cần in là 1 50." },
    { input: "2\n40\n1\n10\n", output: "1 30", explain: "Dữ liệu vào là 2 , 40 , 1 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được 1 30. Kết quả cần in là 1 30." },
  ],
  gen: function (rng, limit) {
  return {
    h1: rng.int(limit.h1min, limit.h1max),
    m1: rng.int(limit.m1min, limit.m1max),
    h2: rng.int(limit.h2min, limit.h2max),
    m2: rng.int(limit.m2min, limit.m2max)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h1, limit.h1min, limit.h1max) && SoanDe.soNguyen(obj.m1, limit.m1min, limit.m1max) && SoanDe.soNguyen(obj.h2, limit.h2min, limit.h2max) && SoanDe.soNguyen(obj.m2, limit.m2min, limit.m2max);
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
  let t = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = ((((h1)*(60)))+(m1));
    b = ((((h2)*(60)))+(m2));
    if ((b<a)) {
      t = a;
      a = b;
      b = t;
    }
    d = ((b)-(a));
    return [Math.floor((d)/(60)),((d)%(60))];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ h1: limit.h1min, m1: limit.m1min, h2: limit.h2min, m2: limit.m2min }, { h1: limit.h1max, m1: limit.m1max, h2: limit.h2max, m2: limit.m2max }];
},
  dapAn: { python: "def solve(h1, m1, h2, m2):\n    a = h1 * 60 + m1\n    b = h2 * 60 + m2\n    if b < a:\n        t = a\n        a = b\n        b = t\n    d = b - a\n    return (d // 60, d % 60)\n\nh1 = int(input())\nm1 = int(input())\nh2 = int(input())\nm2 = int(input())\nket = solve(h1, m1, h2, m2)\nprint(*ket)" },
  starter: "def solve(h1, m1, h2, m2):\n    return [0]\n\nh1 = int(input())\nm1 = int(input())\nh2 = int(input())\nm2 = int(input())\nket = solve(h1, m1, h2, m2)\nprint(*ket)",
  idea: "Hiệu phút rồi tách giờ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demnhuan",
  cat: "ngaygio",
  level: "tb",
  rank: 5,
  title: "NĂM NHUẬN",
  tep: "NAMNHUAN",
  story: "lớp 5/1 tổ chức trò chơi nhỏ tại ao cá phía sau. Phần của Nam là đếm số năm nhuận trong một đoạn năm. Hai đầu đoạn đều được tính nếu năm, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Năm chia hết cho 400 thì nhuận năm chia hết cho 4 nhưng không chia, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 2020 đến 2024 có hai năm nhuận là 2020 và 2024. Giúp Nam tìm số năm nhuận trong đoạn.",
  yeuCau: "Đếm số năm nhuận từ năm y1 đến năm y2, tính cả hai đầu.",
  inputSpec: "Dòng 1 ghi số nguyên y1 — năm đầu (1900 ≤ y1 ≤ 2090). Dòng 2 ghi số nguyên y2 — năm cuối (1900 ≤ y2 ≤ 2100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1900 ≤ y1 ≤ 2090; 1900 ≤ y2 ≤ 2100.",
  rangBuoc: "Có 40% số test ứng với 2010 ≤ y1 ≤ 2030; 2010 ≤ y2 ≤ 2035; 60% số test còn lại ứng với 1900 ≤ y1 ≤ 2090; 1900 ≤ y2 ≤ 2100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2010 ≤ y1 ≤ 2030; 2010 ≤ y2 ≤ 2035", limit: {"y1min": 2010, "y1max": 2030, "y2min": 2010, "y2max": 2035} },
    { percent: 60, note: "1900 ≤ y1 ≤ 2090; 1900 ≤ y2 ≤ 2100", limit: {"y1min": 1900, "y1max": 2090, "y2min": 1900, "y2max": 2100} }
  ],
  examples: [
    { input: "2020\n2024\n", output: "2", explain: "Dữ liệu vào là 2020 , 2024. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "2018\n2021\n", output: "1", explain: "Dữ liệu vào là 2018 , 2021. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
  ],
  gen: function (rng, limit) {
  return {
    y1: rng.int(limit.y1min, limit.y1max),
    y2: rng.int(limit.y2min, limit.y2max)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.y1, limit.y1min, limit.y1max) && SoanDe.soNguyen(obj.y2, limit.y2min, limit.y2max);
},
  format: function (obj) {
  return String(obj.y1) + "\n" + String(obj.y2);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    y1: parseInt(lines[0], 10),
    y2: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  let y1 = o.y1;
  let y2 = o.y2;
  let t = 0;
  let d = 0;
  let y = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((y2<y1)) {
      t = y1;
      y1 = y2;
      y2 = t;
    }
    d = 0;
    y = y1;
    while ((y<=y2)) {
      if ((((y)%(400))===0)) {
        d = ((d)+(1));
      } else if ((((y)%(4))===0)) {
        if ((((y)%(100))!==0)) {
          d = ((d)+(1));
        }
      }
      y = ((y)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ y1: limit.y1min, y2: limit.y2min }, { y1: limit.y1max, y2: limit.y2max }];
},
  dapAn: { python: "def solve(y1, y2):\n    if y2 < y1:\n        t = y1\n        y1 = y2\n        y2 = t\n    d = 0\n    y = y1\n    while y <= y2:\n        if y % 400 == 0:\n            d = d + 1\n        elif y % 4 == 0:\n            if y % 100 != 0:\n                d = d + 1\n        y = y + 1\n    return d\n\ny1 = int(input())\ny2 = int(input())\nprint(solve(y1, y2))" },
  starter: "def solve(y1, y2):\n    return 0\n\ny1 = int(input())\ny2 = int(input())\nprint(solve(y1, y2))",
  idea: "Đếm năm theo quy tắc 400, 100 và 4.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buadem",
  cat: "ngaygio",
  level: "tb",
  rank: 6,
  title: "QUA NỬA ĐÊM",
  tep: "QUANUADEM",
  story: "Một hộp đồ được chuyển tới khu trại hè. Vy mở nắp, mời lớp 5/2 cùng đếm số lần đồng hồ đi qua nửa. Mỗi lần đủ 24 giờ thì tính, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Cộng từng giờ một mỗi lần kim giờ chạm 24 thì đếm một và đưa, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 10 giờ cộng 20 giờ thì chỉ qua nửa đêm. Cho biết số lần qua nửa đêm.",
  yeuCau: "Đếm xem sau k giờ nữa thì đã đi qua nửa đêm bao nhiêu lần.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ lúc bắt đầu (0 ≤ h ≤ 23). Dòng 2 ghi số nguyên k — số giờ trôi qua (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ h ≤ 23; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 23; 1 ≤ k ≤ 80; 60% số test còn lại ứng với 0 ≤ h ≤ 23; 1 ≤ k ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 23; 1 ≤ k ≤ 80", limit: {"hmin": 0, "hmax": 23, "kmin": 1, "kmax": 80} },
    { percent: 60, note: "0 ≤ h ≤ 23; 1 ≤ k ≤ 1000000", limit: {"hmin": 0, "hmax": 23, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "10\n20\n", output: "1", explain: "Dữ liệu vào là 10 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "20\n30\n", output: "2", explain: "Dữ liệu vào là 20 , 30. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  let h = o.h;
  const k = o.k;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<k)) {
      h = ((h)+(1));
      if ((h===24)) {
        h = 0;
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
  return [{ h: limit.hmin, k: limit.kmin }, { h: limit.hmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(h, k):\n    d = 0\n    i = 0\n    while i < k:\n        h = h + 1\n        if h == 24:\n            h = 0\n            d = d + 1\n        i = i + 1\n    return d\n\nh = int(input())\nk = int(input())\nprint(solve(h, k))" },
  starter: "def solve(h, k):\n    return 0\n\nh = int(input())\nk = int(input())\nprint(solve(h, k))",
  idea: "Tăng giờ và đếm lần chạm 24.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dennua",
  cat: "ngaygio",
  level: "nc",
  rank: 3,
  title: "ĐẾN NỬA ĐÊM",
  tep: "DENNUADEM",
  story: "Trên sân khấu xe buýt đưa đón, lớp 5/3 đang tập một tiết mục. Phong phụ trách tính số giây còn lại cho đến nửa. Một ngày có 86400 giây tính từ 0, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Đổi mốc hiện tại ra giây rồi lấy 86400 trừ đi số giây đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 10 giờ 20 phút 30 giây còn lại 49170 giây. Viết kết quả của số giây còn lại đến nửa đêm.",
  yeuCau: "Tính số giây từ mốc h giờ m phút s giây cho đến 24 giờ cùng ngày.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ hiện tại (0 ≤ h ≤ 23). Dòng 2 ghi số nguyên m — phút hiện tại (0 ≤ m ≤ 59). Dòng 3 ghi số nguyên s — giây hiện tại (0 ≤ s ≤ 59).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ h ≤ 23; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 12; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59; 60% số test còn lại ứng với 0 ≤ h ≤ 23; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 12; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59", limit: {"hmin": 0, "hmax": 12, "mmin": 0, "mmax": 59, "smin": 0, "smax": 59} },
    { percent: 60, note: "0 ≤ h ≤ 23; 0 ≤ m ≤ 59; 0 ≤ s ≤ 59", limit: {"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59, "smin": 0, "smax": 59} }
  ],
  examples: [
    { input: "10\n20\n30\n", output: "49170", explain: "Dữ liệu vào là 10 , 20 , 30. Làm đúng quy tắc với dữ liệu đã cho thì được 49170. Kết quả cần in là 49170." },
    { input: "8\n15\n5\n", output: "56695", explain: "Dữ liệu vào là 8 , 15 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 56695. Kết quả cần in là 56695." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    m: rng.int(limit.mmin, limit.mmax),
    s: rng.int(limit.smin, limit.smax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.s, limit.smin, limit.smax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.m) + "\n" + String(obj.s);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    s: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const m = o.m;
  const s = o.s;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((86400)-(((((((h)*(3600)))+(((m)*(60)))))+(s))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin, s: limit.smin }, { h: limit.hmax, m: limit.mmax, s: limit.smax }];
},
  dapAn: { python: "def solve(h, m, s):\n    return 86400 - (h * 3600 + m * 60 + s)\n\nh = int(input())\nm = int(input())\ns = int(input())\nprint(solve(h, m, s))" },
  starter: "def solve(h, m, s):\n    return 0\n\nh = int(input())\nm = int(input())\ns = int(input())\nprint(solve(h, m, s))",
  idea: "86400 trừ số giây đã qua.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giohoc",
  cat: "ngaygio",
  level: "nc",
  rank: 4,
  title: "GIỜ HỌC",
  tep: "GIOHOC",
  story: "Mưa lất phất ngoài cửa, tổ trực nhật ở lại phòng tập nấu ăn. Quỳnh đề nghị cả lớp tính tổng phút của các tiết. Giữa hai tiết liên tiếp có đúng 10, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Mỗi tiết dài d phút số lần ra chơi là số tiết bớt, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 4 tiết mỗi tiết 35 phút thì học 140 phút và ra. Tìm giúp tổ tổng số phút từ tiết đầu đến hết tiết cuối.",
  yeuCau: "Tính tổng phút của n tiết, mỗi tiết d phút, và 10 phút ra chơi giữa hai tiết kề nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số tiết học (2 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên d — số phút của một tiết (1 ≤ d ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000; 1 ≤ d ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 8; 20 ≤ d ≤ 50; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000; 1 ≤ d ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 8; 20 ≤ d ≤ 50", limit: {"nmin": 2, "nmax": 8, "dmin": 20, "dmax": 50} },
    { percent: 60, note: "2 ≤ n ≤ 1000000; 1 ≤ d ≤ 1000", limit: {"nmin": 2, "nmax": 1000000, "dmin": 1, "dmax": 1000} }
  ],
  examples: [
    { input: "4\n35\n", output: "170", explain: "Dữ liệu vào là 4 , 35. Làm đúng quy tắc với dữ liệu đã cho thì được 170. Kết quả cần in là 170." },
    { input: "5\n40\n", output: "240", explain: "Dữ liệu vào là 5 , 40. Làm đúng quy tắc với dữ liệu đã cho thì được 240. Kết quả cần in là 240." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    d: rng.int(limit.dmin, limit.dmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.d);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    d: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const d = o.d;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((((n)*(d)))+(((((n)-(1)))*(10))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, d: limit.dmin }, { n: limit.nmax, d: limit.dmax }];
},
  dapAn: { python: "def solve(n, d):\n    return n * d + (n - 1) * 10\n\nn = int(input())\nd = int(input())\nprint(solve(n, d))" },
  starter: "def solve(n, d):\n    return 0\n\nn = int(input())\nd = int(input())\nprint(solve(n, d))",
  idea: "n*d cộng (n-1)*10.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongchanvi",
  cat: "dayso",
  level: "de",
  rank: 4,
  title: "TỔNG SỐ CHẴN",
  tep: "TONGCHANVI",
  story: "Sáng thứ bảy, hội chợ sách đông hơn thường lệ. Bảo cùng đội sao đỏ đang cộng những số chẵn trong dãy. Số lẻ đứng xen nhưng không được cộng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từ đầu dãy đến cuối gặp số chẵn thì cộng số đó vào tổng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 6 3 thì cộng 4 với 6 được 10. Báo lại cho cô tổng các số chẵn trong dãy.",
  yeuCau: "Tính tổng mọi số chẵn trong dãy a.",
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
    { input: "4\n1 4 6 3\n", output: "10", explain: "Dữ liệu vào là 4 , 1 4 6 3. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
    { input: "4\n2 9 2 9\n", output: "4", explain: "Dữ liệu vào là 4 , 2 9 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
      if ((((a[i])%(2))===0)) {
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        if a[i] % 2 == 0:\n            s = s + a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng phần tử chẵn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demgiam",
  cat: "dayso",
  level: "de",
  rank: 5,
  title: "BƯỚC GIẢM",
  tep: "BUOCGIAM",
  story: "Nhân dịp buổi tổng kết tháng, câu lạc bộ tin học nhận một việc ở sân hội khỏe. Bạn Trang xung phong đếm chỗ số sau nhỏ hơn số liền. Chỉ so hai số đứng cạnh nhau, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với mỗi vị trí từ thứ hai nếu số đó nhỏ hơn số đứng ngay, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 5 3 4 1 giảm ở 3 và ở 1 nên. Lập kết quả cho số lần số sau nhỏ hơn số trước.",
  yeuCau: "Đếm số vị trí mà phần tử lớn hơn phần tử đứng ngay trước nó về phía giảm.",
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
    { input: "4\n5 3 4 1\n", output: "2", explain: "Dữ liệu vào là 4 , 5 3 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n8 7 6 9 2\n", output: "3", explain: "Dữ liệu vào là 5 , 8 7 6 9 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
    while ((i<n)) {
      if ((a[i]<a[((i)-(1))])) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 1\n    while i < n:\n        if a[i] < a[i - 1]:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đếm cặp liền kề giảm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daoday",
  cat: "dayso",
  level: "de",
  rank: 6,
  title: "ĐẢO DÃY",
  tep: "DAODAY",
  story: "Sáng nay lễ khai giảng thoang thoảng mùi giấy mới. Huy mở vở, cùng lớp 3/1 viết lại dãy từ phần tử cuối về. Thứ tự mới bắt đầu bằng số đang, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Lấy số cuối trước rồi số áp cuối cứ thế đến số đứng đầu, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 6 3 viết lại thành 3 6 4 1. Xác định giúp các bạn dãy số viết ngược.",
  yeuCau: "In dãy a theo thứ tự từ cuối về đầu, trên một dòng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 2000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "2 ≤ n ≤ 2000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 2000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 2000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 2000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 4 6 3\n", output: "3 6 4 1", explain: "Dữ liệu vào là 4 , 1 4 6 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3 6 4 1. Kết quả cần in là 3 6 4 1." },
    { input: "5\n2 9 2 9 5\n", output: "5 9 2 9 2", explain: "Dữ liệu vào là 5 , 2 9 2 9 5. Làm đúng quy tắc với dữ liệu đã cho thì được 5 9 2 9 2. Kết quả cần in là 5 9 2 9 2." },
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
    i = ((n)-(1));
    while ((i>=0)) {
      b.push(a[i]);
      i = ((i)-(1));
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = n - 1\n    while i >= 0:\n        b.append(a[i])\n        i = i - 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Ghép từ chỉ số cuối lùi về 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vitrile",
  cat: "dayso",
  level: "tb",
  rank: 4,
  title: "VỊ TRÍ CUỐI",
  tep: "VITRICUOI",
  story: "Cô giáo kéo bảng ở đêm Trung thu xóm và gọi Ngọc. lớp 3/4 im lặng để nghe cách tìm lần xuất hiện cuối của số k. Vị trí được đếm từ 1 bắt đầu, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đi từ cuối dãy về đầu gặp đúng k thì dừng và trả vị trí, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 4 với k bằng 4 thì lần cuối ở. Đưa ra vị trí cuối của k, hoặc -1 nếu không có.",
  yeuCau: "Tìm vị trí cuối cùng của k trong dãy, tính từ 1. Nếu không có thì in -1.",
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
    { input: "3\n4\n1 4 4\n", output: "3", explain: "Dữ liệu vào là 3 , 4 , 1 4 4. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n9\n2 9 2 9\n", output: "4", explain: "Dữ liệu vào là 4 , 9 , 2 9 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
    i = ((n)-(1));
    while ((i>=0)) {
      if ((a[i]===k)) {
        return ((i)+(1));
      }
      i = ((i)-(1));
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
  dapAn: { python: "def solve(n, k, a):\n    i = n - 1\n    while i >= 0:\n        if a[i] == k:\n            return i + 1\n        i = i - 1\n    return -1\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Quét lùi và trả chỉ số cộng 1.",
  choAm: true
});

SoanDe.dangKyBai({
  id: "tichday",
  cat: "dayso",
  level: "tb",
  rank: 5,
  title: "TÍCH DÃY",
  tep: "TICHDAY",
  story: "Sau tiết chào cờ, lớp 4/2 kéo ra nhà văn hóa phường. Long cầm phấn, bắt đầu nhân lần lượt mọi số trong dãy. Dãy ngắn và mỗi số chỉ từ 1, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Bắt đầu từ 1 rồi nhân dần với từng số trong dãy từ trái sang, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 3 4 thì 2 nhân 3 nhân 4 được 24. Hãy tính tích mọi số trong dãy.",
  yeuCau: "Tính tích tất cả các số trong dãy a.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 8). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 9).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 8; 1 ≤ mỗi số ≤ 9.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 6; 1 ≤ mỗi số ≤ 9; 60% số test còn lại ứng với 2 ≤ n ≤ 8; 1 ≤ mỗi số ≤ 9.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 6; 1 ≤ mỗi số ≤ 9", limit: {"nmin": 2, "nmax": 6, "amin": 1, "amax": 9} },
    { percent: 60, note: "2 ≤ n ≤ 8; 1 ≤ mỗi số ≤ 9", limit: {"nmin": 2, "nmax": 8, "amin": 1, "amax": 9} }
  ],
  examples: [
    { input: "3\n2 3 4\n", output: "24", explain: "Dữ liệu vào là 3 , 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
    { input: "4\n1 5 2 2\n", output: "20", explain: "Dữ liệu vào là 4 , 1 5 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 20. Kết quả cần in là 20." },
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
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 1;
    i = 0;
    while ((i<n)) {
      t = ((t)*(a[i]));
      i = ((i)+(1));
    }
    return t;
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
  dapAn: { python: "def solve(n, a):\n    t = 1\n    i = 0\n    while i < n:\n        t = t * a[i]\n        i = i + 1\n    return t\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Nhân lần lượt các phần tử.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongdoi",
  cat: "dayso",
  level: "tb",
  rank: 6,
  title: "TỔNG ĐỘ LỆCH",
  tep: "TONGLECH",
  story: "Mai đến hiệu sách trên đường Hà Huy Tập từ sớm, xếp sẵn đồ dùng. Khi lớp 4/5 vào đủ, cả nhóm cộng độ chênh giữa các số đứng cạnh. Chênh luôn lấy số lớn trừ số nhỏ, nên thầy cho thêm một phút yên lặng để mỗi bạn tự nhẩm lại quy tắc vừa được nghe. Với hai số cạnh nhau cộng hiệu của số lớn hơn và số nhỏ hơn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 2 6 có các chênh 3 2 và 4. Các bạn cần tìm tổng độ chênh của các cặp liền kề.",
  yeuCau: "Tính tổng độ chênh giữa các cặp số đứng cạnh nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "4\n1 4 2 6\n", output: "9", explain: "Dữ liệu vào là 4 , 1 4 2 6. Làm đúng quy tắc với dữ liệu đã cho thì được 9. Kết quả cần in là 9." },
    { input: "5\n5 3 8 1 1\n", output: "14", explain: "Dữ liệu vào là 5 , 5 3 8 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 14. Kết quả cần in là 14." },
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
      if ((a[i]>=a[((i)-(1))])) {
        s = ((((s)+(a[i])))-(a[((i)-(1))]));
      } else {
        s = ((((s)+(a[((i)-(1))])))-(a[i]));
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 1\n    while i < n:\n        if a[i] >= a[i - 1]:\n            s = s + a[i] - a[i - 1]\n        else:\n            s = s + a[i - 1] - a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng trị tuyệt đối của hiệu liền kề.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capnhat",
  cat: "dayso",
  level: "nc",
  rank: 3,
  title: "MỐC MỚI",
  tep: "MOCMOI",
  story: "Trên bàn ở tiệm bánh gần trường có một tờ giấy ghi quy tắc. Khôi đọc to cho lớp 5/1 rồi cùng đếm số lần xuất hiện một mốc lớn. Số đầu tiên luôn được tính hôm nay, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Đi từ trái sang phải gặp số lớn hơn mọi số đã gặp thì đếm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 1 4 4 5 có các mốc mới 3 4. Cô nhờ cả lớp xác định số mốc lớn mới.",
  yeuCau: "Đếm số phần tử lớn hơn mọi phần tử đứng trước nó, kể cả phần tử đầu.",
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
    { input: "5\n3 1 4 4 5\n", output: "3", explain: "Dữ liệu vào là 5 , 3 1 4 4 5. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n2 2 1 8\n", output: "2", explain: "Dữ liệu vào là 4 , 2 2 1 8. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
    m = 0;
    i = 0;
    while ((i<n)) {
      if ((i===0)) {
        m = a[i];
        d = ((d)+(1));
      } else if ((a[i]>m)) {
        m = a[i];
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    m = 0\n    i = 0\n    while i < n:\n        if i == 0:\n            m = a[i]\n            d = d + 1\n        elif a[i] > m:\n            m = a[i]\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đếm lần lập kỷ lục lớn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xoaytrai",
  cat: "dayso",
  level: "nc",
  rank: 4,
  title: "XOAY TRÁI",
  tep: "XOAYTRAI",
  story: "Buổi sinh hoạt ở bưu điện nhỏ vừa kết thúc. lớp 5/2 ở lại, nhờ Na đưa số đầu xuống cuối dãy. Các số còn lại giữ nguyên thứ tự, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Bỏ số đầu ra sau cùng mọi số khác dịch lên một vị trí, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 4 6 3 sau một lần xoay thành 4 6. In ra dãy sau khi xoay trái một vị trí.",
  yeuCau: "In dãy sau khi chuyển phần tử đầu tiên xuống cuối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 4 6 3\n", output: "4 6 3 1", explain: "Dữ liệu vào là 4 , 1 4 6 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4 6 3 1. Kết quả cần in là 4 6 3 1." },
    { input: "5\n2 9 2 9 5\n", output: "9 2 9 5 2", explain: "Dữ liệu vào là 5 , 2 9 2 9 5. Làm đúng quy tắc với dữ liệu đã cho thì được 9 2 9 5 2. Kết quả cần in là 9 2 9 5 2." },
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
      b.push(a[i]);
      i = ((i)+(1));
    }
    b.push(a[0]);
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 1\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    b.append(a[0])\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Chép từ vị trí 1 rồi thêm phần tử đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demnguyenam",
  cat: "xau",
  level: "de",
  rank: 4,
  title: "NGUYÊN ÂM",
  tep: "NGUYENAM",
  story: "Gió nhẹ ngoài phòng y tế học đường. Dũng trải các mảnh giấy xuống đất và lớp 5/3 cùng đếm các nguyên âm a e i o. Chỉ xét chữ thường và năm nguyên âm, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từng ký tự gặp a hoặc e hoặc i hoặc o hoặc u, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu banana có ba chữ a nên đếm được 3. Giúp Dũng tìm số nguyên âm trong xâu.",
  yeuCau: "Đếm số lần xuất hiện các chữ a, e, i, o, u trong xâu s.",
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
    { input: "banana\n", output: "3", explain: "Dữ liệu vào là banana. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "school\n", output: "2", explain: "Dữ liệu vào là school. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
      if ((((c==="a")) || ((c==="e")) || ((c==="i")) || ((c==="o")) || ((c==="u")))) {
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
  dapAn: { python: "def solve(s):\n    d = 0\n    i = 0\n    while i < len(s):\n        c = s[i]\n        if c == 'a' or c == 'e' or c == 'i' or (c == 'o') or (c == 'u'):\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Đếm năm nguyên âm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "catduoi",
  cat: "xau",
  level: "de",
  rank: 5,
  title: "BỎ CHỮ CUỐI",
  tep: "BOCUOI",
  story: "Trong vườn rau của lớp, tiếng cười còn vang. Thảo vỗ tay ra hiệu, tổ trực nhật bắt đầu bỏ ký tự đứng cuối của xâu. Phần đầu xâu được giữ nguyên thứ tự, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Chép mọi ký tự trừ ký tự cuối cùng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự, và không bỏ sót ý. Ví dụ xâu banana bỏ chữ a cuối thì còn banan. Cho biết xâu sau khi bỏ ký tự cuối.",
  yeuCau: "In xâu s sau khi xóa ký tự cuối cùng.",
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
    { input: "banana\n", output: "banan", explain: "Dữ liệu vào là banana. Làm đúng quy tắc với dữ liệu đã cho thì được banan. Kết quả cần in là banan." },
    { input: "school\n", output: "schoo", explain: "Dữ liệu vào là school. Làm đúng quy tắc với dữ liệu đã cho thì được schoo. Kết quả cần in là schoo." },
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
    while ((i<(((s).length)-(1)))) {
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
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s) - 1:\n        t = t + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Chép đến trước ký tự cuối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cunghet",
  cat: "xau",
  level: "de",
  rank: 6,
  title: "CÙNG MỘT CHỮ",
  tep: "CUNGCHU",
  story: "Thầy tổng phụ trách ghé bãi biển Xuân Thiều đúng lúc đội sao đỏ đang rối. Thầy nhờ Phúc xem mọi ký tự trong xâu có giống. Chỉ cần một ký tự khác là không, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. So từng ký tự với ký tự đầu khác thì in NO giống hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu aaa mọi chữ đều là a nên in YES. Viết kết quả của YES nếu mọi ký tự giống nhau, NO nếu không.",
  yeuCau: "In YES nếu mọi ký tự của s giống nhau, in NO nếu có ký tự khác.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 100000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "độ dài xâu từ 2 đến 100000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 60% số test còn lại ứng với độ dài xâu từ 2 đến 100000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20", limit: {"lmin": 2, "lmax": 20} },
    { percent: 60, note: "độ dài xâu từ 2 đến 100000", limit: {"lmin": 2, "lmax": 100000} }
  ],
  examples: [
    { input: "aaa\n", output: "YES", explain: "Dữ liệu vào là aaa. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "aab\n", output: "NO", explain: "Dữ liệu vào là aab. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 1;
    while ((i<(s).length)) {
      if ((s[i]!==s[0])) {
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
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    i = 1\n    while i < len(s):\n        if s[i] != s[0]:\n            return False\n        i = i + 1\n    return True\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s):\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So mọi ký tự với ký tự đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demsau",
  cat: "xau",
  level: "tb",
  rank: 4,
  title: "CHỮ SAU M",
  tep: "CHUSAUM",
  story: "Cuối buổi ở đồi thông Hòa Bắc, câu lạc bộ tin học còn một việc chưa xong. Giang ngồi xuống và đếm chữ đứng sau chữ m trong bảng. Chữ m và các chữ đứng trước m, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đếm ký tự có thứ tự bảng chữ lớn hơn chữ m, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu banana có hai chữ n đứng sau m nên được 2. Tìm giúp tổ số chữ đứng sau m.",
  yeuCau: "Đếm số ký tự trong s đứng sau chữ m trong bảng chữ cái.",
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
    { input: "banana\n", output: "2", explain: "Dữ liệu vào là banana. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "school\n", output: "3", explain: "Dữ liệu vào là school. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      if (((s[i]).charCodeAt(0)>("m").charCodeAt(0))) {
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
  dapAn: { python: "def solve(s):\n    d = 0\n    i = 0\n    while i < len(s):\n        if ord(s[i]) > ord('m'):\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Đếm ký tự có mã lớn hơn m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xenke",
  cat: "xau",
  level: "tb",
  rank: 5,
  title: "CHỮ VỊ TRÍ CHẴN",
  tep: "VITRICHAN",
  story: "lớp 3/1 tổ chức trò chơi nhỏ tại làng gốm Non Nước. Phần của Hiếu là ghép các chữ ở vị trí chẵn. Vị trí được đếm từ 0 ở chữ, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Giữ chữ ở vị trí 0 2 4 và các vị trí chẵn tiếp theo, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu banana giữ b n và n nên thành bnn. Báo lại cho cô xâu gồm các ký tự ở vị trí chẵn.",
  yeuCau: "In xâu tạo bởi các ký tự ở vị trí chẵn, vị trí bắt đầu từ 0.",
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
    { input: "school\n", output: "sho", explain: "Dữ liệu vào là school. Làm đúng quy tắc với dữ liệu đã cho thì được sho. Kết quả cần in là sho." },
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
      if ((((i)%(2))===0)) {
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
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        if i % 2 == 0:\n            t = t + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Lấy ký tự có chỉ số chẵn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "latcap",
  cat: "xau",
  level: "tb",
  rank: 6,
  title: "ĐỔI CẶP",
  tep: "DOICAP",
  story: "Một hộp đồ được chuyển tới xưởng đèn lồng. Ly mở nắp, mời lớp 3/4 cùng đổi chỗ hai chữ trong từng cặp liền. Nếu còn một chữ lẻ ở cuối, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Lấy từng cặp hai chữ viết chữ sau trước rồi chữ trước sau, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự, và không bỏ sót ý. Ví dụ xâu banana đổi cặp thành abanan. Lập kết quả cho xâu sau khi đổi từng cặp.",
  yeuCau: "Đổi chỗ hai ký tự trong mỗi cặp liền nhau và in xâu mới.",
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
    { input: "banana\n", output: "abanan", explain: "Dữ liệu vào là banana. Làm đúng quy tắc với dữ liệu đã cho thì được abanan. Kết quả cần in là abanan." },
    { input: "school\n", output: "csohlo", explain: "Dữ liệu vào là school. Làm đúng quy tắc với dữ liệu đã cho thì được csohlo. Kết quả cần in là csohlo." },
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
    while ((((i)+(1))<(s).length)) {
      t = ((t)+(s[((i)+(1))]));
      t = ((t)+(s[i]));
      i = ((i)+(2));
    }
    if ((i<(s).length)) {
      t = ((t)+(s[i]));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i + 1 < len(s):\n        t = t + s[i + 1]\n        t = t + s[i]\n        i = i + 2\n    if i < len(s):\n        t = t + s[i]\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Hoán vị từng cặp chỉ số chẵn lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cumdai",
  cat: "xau",
  level: "nc",
  rank: 3,
  title: "CỤM DÀI",
  tep: "CUMDAI",
  story: "Trên sân khấu sân cầu lông, lớp 4/2 đang tập một tiết mục. Sơn phụ trách tìm đoạn chữ giống nhau dài nhất. Chỉ các chữ đứng liền và cùng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từ trái sang phải kéo dài cụm khi chữ giống chữ trước nhớ cụm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu aabbbb có cụm bốn chữ b nên kết quả là 4. Xác định giúp các bạn độ dài cụm ký tự giống nhau dài nhất.",
  yeuCau: "Tìm độ dài lớn nhất của một đoạn ký tự giống nhau đứng liền nhau.",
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
    { input: "aabbbb\n", output: "4", explain: "Dữ liệu vào là aabbbb. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "xyzzz\n", output: "3", explain: "Dữ liệu vào là xyzzz. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let dai = 0;
  let cur = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dai = 1;
    cur = 1;
    i = 1;
    while ((i<(s).length)) {
      if ((s[i]===s[((i)-(1))])) {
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
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    dai = 1\n    cur = 1\n    i = 1\n    while i < len(s):\n        if s[i] == s[i - 1]:\n            cur = cur + 1\n            if cur > dai:\n                dai = cur\n        else:\n            cur = 1\n        i = i + 1\n    return dai\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Quét và nhớ độ dài cụm đang chạy.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xoavitri",
  cat: "xau",
  level: "nc",
  rank: 4,
  title: "XÓA MỘT VỊ TRÍ",
  tep: "XOAVITRI",
  story: "Mưa lất phất ngoài cửa, lớp 4/5 ở lại bể bơi thiếu nhi. Trâm đề nghị cả lớp xóa đúng một vị trí trong xâu. Vị trí đếm từ 1 hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Chép mọi ký tự trừ ký tự có số thứ tự đúng bằng k, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu banana xóa vị trí 3 thì mất chữ n và còn. Đưa ra xâu sau khi xóa vị trí k.",
  yeuCau: "Xóa ký tự ở vị trí k, đếm từ 1. Nếu k lớn hơn độ dài xâu thì in nguyên xâu.",
  inputSpec: "Dòng 1 ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000). Dòng 2 ghi số nguyên k — vị trí cần xóa, đếm từ 1 (1 ≤ k ≤ 2000).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 2000; 1 ≤ k ≤ 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 1 ≤ k ≤ 8; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000; 1 ≤ k ≤ 2000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12; 1 ≤ k ≤ 8", limit: {"lmin": 2, "lmax": 12, "kmin": 1, "kmax": 8} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000; 1 ≤ k ≤ 2000", limit: {"lmin": 2, "lmax": 2000, "kmin": 1, "kmax": 2000} }
  ],
  examples: [
    { input: "banana\n3\n", output: "baana", explain: "Dữ liệu vào là banana , 3. Làm đúng quy tắc với dữ liệu đã cho thì được baana. Kết quả cần in là baana." },
    { input: "school\n2\n", output: "shool", explain: "Dữ liệu vào là school , 2. Làm đúng quy tắc với dữ liệu đã cho thì được shool. Kết quả cần in là shool." },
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
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    i = 0;
    while ((i<(s).length)) {
      if ((((i)+(1))!==k)) {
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
  dapAn: { python: "def solve(s, k):\n    t = ''\n    i = 0\n    while i < len(s):\n        if i + 1 != k:\n            t = t + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))" },
  starter: "def solve(s, k):\n    return \"\"\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))",
  idea: "Bỏ ký tự có chỉ số k-1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demso0",
  cat: "dem",
  level: "de",
  rank: 4,
  title: "ĐẾM CHỮ SỐ 0",
  tep: "DEMSO0",
  story: "Chiều thứ sáu, nhà thi đấu quận đông hơn thường lệ. cô Hoa cùng lớp 5/1 đang đếm chữ số 0 có trong n. Số 0 đứng đầu không xuất hiện vì, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Tách từng chữ số mỗi lần gặp chữ số 0 thì đếm thêm một, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 1010 có hai chữ số 0 nên kết quả là 2. Hãy tính số chữ số 0 trong n.",
  yeuCau: "Đếm số chữ số 0 trong cách viết thập phân của n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 999; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 999", limit: {"nmin": 1, "nmax": 999} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "1010\n", output: "2", explain: "Dữ liệu vào là 1010. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "2000\n", output: "3", explain: "Dữ liệu vào là 2000. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
    if ((n===0)) {
      return 1;
    }
    while ((n>0)) {
      if ((((n)%(10))===0)) {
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
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    if n == 0:\n        return 1\n    while n > 0:\n        if n % 10 == 0:\n            d = d + 1\n        n = n // 10\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm chữ số 0 khi tách.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demso1",
  cat: "dem",
  level: "de",
  rank: 5,
  title: "SỐ CÓ CHỮ 1",
  tep: "SOCO1",
  story: "Nhân dịp ngày Nhà giáo Việt Nam, lớp 5/2 nhận một việc ở thư viện lưu động. Bạn thầy Nam xung phong đếm các số từ 1 đến n. Mỗi số chỉ được đếm một lần dù, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Xét từng số từ 1 đến n nếu trong các chữ số của nó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đến 12 thì các số 1 10 11 và 12 được đếm. Các bạn cần tìm số lượng số có chứa chữ số 1.",
  yeuCau: "Đếm có bao nhiêu số từ 1 đến n có ít nhất một chữ số 1.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (2 ≤ n ≤ 20000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 100; 60% số test còn lại ứng với 2 ≤ n ≤ 20000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 100", limit: {"nmin": 2, "nmax": 100} },
    { percent: 60, note: "2 ≤ n ≤ 20000", limit: {"nmin": 2, "nmax": 20000} }
  ],
  examples: [
    { input: "12\n", output: "4", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "25\n", output: "12", explain: "Dữ liệu vào là 25. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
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
  let x = 0;
  let co = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((i<=n)) {
      x = i;
      co = 0;
      while ((x>0)) {
        if ((((x)%(10))===1)) {
          co = 1;
        }
        x = Math.floor((x)/(10));
      }
      d = ((d)+(co));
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i <= n:\n        x = i\n        co = 0\n        while x > 0:\n            if x % 10 == 1:\n                co = 1\n            x = x // 10\n        d = d + co\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Với mỗi i, tìm chữ số 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demtongchan",
  cat: "dem",
  level: "de",
  rank: 6,
  title: "TỔNG CHỮ SỐ CHẴN",
  tep: "TONGCSCHAN",
  story: "Sáng nay sân đình làng thoang thoảng mùi giấy mới. cô Lan mở vở, cùng lớp 5/3 đếm các số có tổng chữ số. Xét mọi số nguyên từ 1 đến n, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với mỗi số cộng các chữ số của nó tổng chẵn thì đếm số đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ trong các số đến 6 thì 2 4 và 6 có tổng. Cô nhờ cả lớp xác định số lượng số có tổng chữ số chẵn.",
  yeuCau: "Đếm có bao nhiêu số từ 1 đến n có tổng chữ số là số chẵn.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (2 ≤ n ≤ 5000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 5000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 80; 60% số test còn lại ứng với 2 ≤ n ≤ 5000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 80", limit: {"nmin": 2, "nmax": 80} },
    { percent: 60, note: "2 ≤ n ≤ 5000", limit: {"nmin": 2, "nmax": 5000} }
  ],
  examples: [
    { input: "12\n", output: "5", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "20\n", output: "10", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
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
  let x = 0;
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((i<=n)) {
      x = i;
      s = 0;
      while ((x>0)) {
        s = ((s)+(((x)%(10))));
        x = Math.floor((x)/(10));
      }
      if ((((s)%(2))===0)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i <= n:\n        x = i\n        s = 0\n        while x > 0:\n            s = s + x % 10\n            x = x // 10\n        if s % 2 == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm i có tổng chữ số chẵn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongbp",
  cat: "dem",
  level: "tb",
  rank: 4,
  title: "TỔNG BÌNH",
  tep: "TONGBINHDAY",
  story: "Cô giáo kéo bảng ở phòng thí nghiệm nhỏ và gọi bác Tư. tổ trực nhật im lặng để nghe cách cộng bình phương từng số trong dãy. Mỗi số được nhân với chính nó trước, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Với mỗi số trong dãy nhân số đó với chính nó rồi cộng vào tổng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 3 4 thì 4 cộng 9 cộng 16 được 29. In ra tổng bình phương các số.",
  yeuCau: "Tính tổng bình phương mọi số trong dãy a.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "3\n2 3 4\n", output: "29", explain: "Dữ liệu vào là 3 , 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 29. Kết quả cần in là 29." },
    { input: "3\n1 5 2\n", output: "30", explain: "Dữ liệu vào là 3 , 1 5 2. Làm đúng quy tắc với dữ liệu đã cho thì được 30. Kết quả cần in là 30." },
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
      s = ((s)+(((a[i])*(a[i]))));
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i] * a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng bình phương từng phần tử.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bangdau",
  cat: "dem",
  level: "tb",
  rank: 5,
  title: "GIỐNG SỐ ĐẦU",
  tep: "GIONGDAU",
  story: "Sau tiết chào cờ, đội sao đỏ kéo ra vườn dừa ngoại thành. chú Hải cầm phấn, bắt đầu đếm số phần tử bằng phần tử đứng. Phần tử đầu cũng được tính một lần, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Lấy số đứng đầu làm mốc rồi đếm mọi vị trí có đúng số đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 4 2 có hai số 4 nên kết quả. Giúp chú Hải tìm số phần tử bằng phần tử đầu.",
  yeuCau: "Đếm số phần tử bằng phần tử đầu tiên của dãy.",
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
    { input: "4\n4 1 4 2\n", output: "2", explain: "Dữ liệu vào là 4 , 4 1 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n7 7 1 7 7\n", output: "4", explain: "Dữ liệu vào là 5 , 7 7 1 7 7. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
      if ((a[i]===a[0])) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] == a[0]:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đếm phần tử bằng a[0].",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tatca",
  cat: "dem",
  level: "tb",
  rank: 6,
  title: "TOÀN SỐ CHẴN",
  tep: "TOANCHAN",
  story: "bà Năm đến bến xe buýt trường từ sớm, xếp sẵn đồ dùng. Khi câu lạc bộ tin học vào đủ, cả nhóm xem mọi số trong dãy có đều. Chỉ một số lẻ cũng làm cả dãy, nên cô kể chậm lại từ đầu để những bạn vừa chạy vào lớp vẫn nắm được việc. Gặp số không chia hết cho 2 thì in NO đi hết dãy mà không, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 4 6 8 toàn số chẵn nên in YES. Cho biết YES nếu mọi số đều chẵn, NO nếu có số lẻ.",
  yeuCau: "In YES nếu mọi số trong dãy là số chẵn, in NO nếu có số lẻ.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n2 4 6 8\n", output: "YES", explain: "Dữ liệu vào là 4 , 2 4 6 8. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "4\n2 4 5 8\n", output: "NO", explain: "Dữ liệu vào là 4 , 2 4 5 8. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    i = 0;
    while ((i<n)) {
      if ((((a[i])%(2))!==0)) {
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n:\n        if a[i] % 2 != 0:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Trả NO ngay khi gặp số lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capchan",
  cat: "dem",
  level: "nc",
  rank: 3,
  title: "CẶP CÙNG TÍNH",
  tep: "CAPCHANTINH",
  story: "Trên bàn ở sân trường Huỳnh Ngọc Huệ có một tờ giấy ghi quy tắc. ông Bình đọc to cho lớp 3/1 rồi cùng đếm các cặp số cùng là chẵn hoặc. Mỗi cặp lấy hai vị trí khác nhau, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với hai vị trí i nhỏ hơn j nếu hai số cùng chẵn hoặc cùng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 4 có cặp 1 với 3 và cặp. Viết kết quả của số cặp cùng tính chẵn lẻ.",
  yeuCau: "Đếm số cặp chỉ số i nhỏ hơn j mà hai phần tử cùng chẵn hoặc cùng lẻ.",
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
    { input: "4\n1 2 3 4\n", output: "2", explain: "Dữ liệu vào là 4 , 1 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n2 4 6 1 3\n", output: "4", explain: "Dữ liệu vào là 5 , 2 4 6 1 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
        if ((((a[i])%(2))===((a[j])%(2)))) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[i] % 2 == a[j] % 2:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đếm cặp i < j cùng phần dư 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chiak",
  cat: "dem",
  level: "nc",
  rank: 4,
  title: "CHIA HẾT CHO K",
  tep: "CHIAHETK",
  story: "Buổi sinh hoạt ở thư viện tầng hai vừa kết thúc. lớp 3/4 ở lại, nhờ cô Yến đếm số phần tử chia hết cho k. k luôn từ 2 trở lên nên không, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đi hết dãy phần tử nào chia hết cho k thì đếm thêm một, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 3 4 6 7 với k bằng 3 thì 3. Tìm giúp tổ số phần tử chia hết cho k.",
  yeuCau: "Đếm số phần tử trong dãy chia hết cho k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số chia (2 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 2 ≤ k ≤ 10; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 2 ≤ k ≤ 10; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "kmin": 2, "kmax": 10, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n3\n3 4 6 7\n", output: "2", explain: "Dữ liệu vào là 4 , 3 , 3 4 6 7. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n3\n1 3 6 4 9\n", output: "3", explain: "Dữ liệu vào là 5 , 3 , 1 3 6 4 9. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      if ((((a[i])%(k))===0)) {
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
  dapAn: { python: "def solve(n, k, a):\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] % k == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đếm a[i] chia hết cho k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "kimdong",
  cat: "mophong",
  level: "de",
  rank: 4,
  title: "KIM GIỜ",
  tep: "KIMGIO",
  story: "Gió nhẹ ngoài phòng tin học. Minh trải các mảnh giấy xuống đất và lớp 4/2 cùng xem kim giờ chỉ số mấy sau k. Kim giờ quay vòng trong 24 giờ, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Mỗi giờ kim tăng một khi đến 24 thì đưa về 0 rồi chạy tiếp, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ từ 22 giờ chạy 5 giờ thì kim chỉ 3. Báo lại cho cô giờ kim chỉ sau khi chạy.",
  yeuCau: "Tính giờ trên đồng hồ 24 giờ sau khi cộng thêm k giờ.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ lúc đầu (0 ≤ h ≤ 23). Dòng 2 ghi số nguyên k — số giờ kim chạy thêm (1 ≤ k ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ h ≤ 23; 1 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 23; 1 ≤ k ≤ 40; 60% số test còn lại ứng với 0 ≤ h ≤ 23; 1 ≤ k ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 23; 1 ≤ k ≤ 40", limit: {"hmin": 0, "hmax": 23, "kmin": 1, "kmax": 40} },
    { percent: 60, note: "0 ≤ h ≤ 23; 1 ≤ k ≤ 1000000", limit: {"hmin": 0, "hmax": 23, "kmin": 1, "kmax": 1000000} }
  ],
  examples: [
    { input: "22\n5\n", output: "3", explain: "Dữ liệu vào là 22 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "10\n6\n", output: "16", explain: "Dữ liệu vào là 10 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 16. Kết quả cần in là 16." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  let h = o.h;
  const k = o.k;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<k)) {
      h = ((h)+(1));
      if ((h===24)) {
        h = 0;
      }
      i = ((i)+(1));
    }
    return h;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin, k: limit.kmin }, { h: limit.hmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(h, k):\n    i = 0\n    while i < k:\n        h = h + 1\n        if h == 24:\n            h = 0\n        i = i + 1\n    return h\n\nh = int(input())\nk = int(input())\nprint(solve(h, k))" },
  starter: "def solve(h, k):\n    return 0\n\nh = int(input())\nk = int(input())\nprint(solve(h, k))",
  idea: "Cộng từng giờ và cuộn ở 24.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "gapba",
  cat: "mophong",
  level: "de",
  rank: 5,
  title: "GẤP BA",
  tep: "GAPBA",
  story: "Trong hội trường trường, tiếng cười còn vang. Lan vỗ tay ra hiệu, lớp 4/5 bắt đầu gấp ba số viên cho đến khi đạt. Mỗi lượt số viên mới bằng ba lần, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Chừng nào số viên còn nhỏ hơn mốc thì thay bằng tổng của ba lần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 2 viên đến mốc 20 thì qua 6 18 rồi 54. Lập kết quả cho số lượt gấp và số viên lúc dừng.",
  yeuCau: "In số lượt gấp ba và số viên sau lượt cuối, khi số viên đã không nhỏ hơn m.",
  inputSpec: "Dòng 1 ghi số nguyên x — số viên ban đầu (1 ≤ x ≤ 1000). Dòng 2 ghi số nguyên m — mốc cần đạt (3 ≤ m ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: số lượt rồi đến số viên.",
  gioiHan: "1 ≤ x ≤ 1000; 3 ≤ m ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ x ≤ 30; 3 ≤ m ≤ 200; 60% số test còn lại ứng với 1 ≤ x ≤ 1000; 3 ≤ m ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ x ≤ 30; 3 ≤ m ≤ 200", limit: {"xmin": 1, "xmax": 30, "mmin": 3, "mmax": 200} },
    { percent: 60, note: "1 ≤ x ≤ 1000; 3 ≤ m ≤ 1000000", limit: {"xmin": 1, "xmax": 1000, "mmin": 3, "mmax": 1000000} }
  ],
  examples: [
    { input: "2\n20\n", output: "3 54", explain: "Dữ liệu vào là 2 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được 3 54. Kết quả cần in là 3 54." },
    { input: "5\n100\n", output: "3 135", explain: "Dữ liệu vào là 5 , 100. Làm đúng quy tắc với dữ liệu đã cho thì được 3 135. Kết quả cần in là 3 135." },
  ],
  gen: function (rng, limit) {
  var m = rng.int(limit.mmin, limit.mmax);
  var hi = m - 1;
  if (hi > limit.xmax) hi = limit.xmax;
  var lo = limit.xmin;
  if (lo > hi) lo = hi;
  var x = rng.int(lo, hi);
  return { x: x, m: m };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && obj.x < obj.m;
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
      x = ((((x)+(x)))+(x));
      d = ((d)+(1));
    }
    return [d,x];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ x: limit.xmin, m: limit.mmin }, { x: limit.xmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(x, m):\n    d = 0\n    while x < m:\n        x = x + x + x\n        d = d + 1\n    return (d, x)\n\nx = int(input())\nm = int(input())\nket = solve(x, m)\nprint(*ket)" },
  starter: "def solve(x, m):\n    return [0]\n\nx = int(input())\nm = int(input())\nket = solve(x, m)\nprint(*ket)",
  idea: "Cộng x+x+x và đếm bước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chaingay",
  cat: "mophong",
  level: "de",
  rank: 6,
  title: "CHAI NƯỚC",
  tep: "CHAINUOC",
  story: "Thầy tổng phụ trách ghé sân bóng sau dãy nhà A đúng lúc lớp 5/1 đang rối. Thầy nhờ Hà xem còn bao nhiêu chai sau n ngày. Mỗi ngày nhận thêm a chai và uống, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng a chai mỗi ngày nếu đang có không ít hơn b thì bớt đúng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 4 ngày nhận 3 và bớt 5 khi đủ thì cuối cùng. Xác định giúp các bạn số chai còn lại.",
  yeuCau: "Tính số chai còn sau n ngày, mỗi ngày cộng a và trừ b khi số chai đang có không nhỏ hơn b.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngày (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên a — số chai nhận mỗi ngày (1 ≤ a ≤ 1000). Dòng 3 ghi số nguyên b — số chai uống được thì bớt (2 ≤ b ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ a ≤ 1000; 2 ≤ b ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ a ≤ 10; 2 ≤ b ≤ 15; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ a ≤ 1000; 2 ≤ b ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ a ≤ 10; 2 ≤ b ≤ 15", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 10, "bmin": 2, "bmax": 15} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ a ≤ 1000; 2 ≤ b ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000, "bmin": 2, "bmax": 1000000} }
  ],
  examples: [
    { input: "4\n3\n5\n", output: "2", explain: "Dữ liệu vào là 4 , 3 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n5\n4\n", output: "3", explain: "Dữ liệu vào là 3 , 5 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.a) + "\n" + String(obj.b);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10),
    b: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const a = o.a;
  const b = o.b;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(a));
      if ((s>=b)) {
        s = ((s)-(b));
      }
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, a: limit.amin, b: limit.bmin }, { n: limit.nmax, a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(n, a, b):\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a\n        if s >= b:\n            s = s - b\n        i = i + 1\n    return s\n\nn = int(input())\na = int(input())\nb = int(input())\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = int(input())\nb = int(input())\nprint(solve(n, a, b))",
  idea: "Cộng a rồi trừ b nếu đủ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bongden",
  cat: "mophong",
  level: "tb",
  rank: 4,
  title: "BẬT ĐÈN",
  tep: "BATDEN",
  story: "Cuối buổi ở vườn hoa cuối sân, lớp 5/2 còn một việc chưa xong. Khoa ngồi xuống và đếm bóng còn sáng sau khi mọi người. Lúc đầu mọi bóng đều tắt hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Người thứ p đổi trạng thái mọi bóng có số thứ tự chia hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 5 bóng và 5 người thì cuối cùng còn 2 bóng sáng. Đưa ra số bóng đang sáng.",
  yeuCau: "Có n bóng tắt. Người thứ p đổi trạng thái các bóng p, 2p, 3p, ... Đếm số bóng sáng sau k người.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bóng đèn (2 ≤ n ≤ 2000). Dòng 2 ghi số nguyên k — số người đi qua (1 ≤ k ≤ 2000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 2000; 1 ≤ k ≤ 2000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ k ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 2000; 1 ≤ k ≤ 2000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ k ≤ 20", limit: {"nmin": 2, "nmax": 20, "kmin": 1, "kmax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 2000; 1 ≤ k ≤ 2000", limit: {"nmin": 2, "nmax": 2000, "kmin": 1, "kmax": 2000} }
  ],
  examples: [
    { input: "5\n5\n", output: "2", explain: "Dữ liệu vào là 5 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "10\n10\n", output: "3", explain: "Dữ liệu vào là 10 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let den = 0;
  let i = 0;
  let p = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    den = [];
    i = 0;
    while ((i<n)) {
      den.push(0);
      i = ((i)+(1));
    }
    p = 1;
    while ((p<=k)) {
      i = p;
      while ((i<=n)) {
        if ((den[((i)-(1))]===0)) {
          den[((i)-(1))] = 1;
        } else {
          den[((i)-(1))] = 0;
        }
        i = ((i)+(p));
      }
      p = ((p)+(1));
    }
    d = 0;
    i = 0;
    while ((i<n)) {
      d = ((d)+(den[i]));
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
  dapAn: { python: "def solve(n, k):\n    den = []\n    i = 0\n    while i < n:\n        den.append(0)\n        i = i + 1\n    p = 1\n    while p <= k:\n        i = p\n        while i <= n:\n            if den[i - 1] == 0:\n                den[i - 1] = 1\n            else:\n                den[i - 1] = 0\n            i = i + p\n        p = p + 1\n    d = 0\n    i = 0\n    while i < n:\n        d = d + den[i]\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Đảo bóng là bội của từng người.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doihop",
  cat: "mophong",
  level: "tb",
  rank: 5,
  title: "ĐỔI HỘP",
  tep: "DOIHOP",
  story: "lớp 5/3 tổ chức trò chơi nhỏ tại căng tin giờ ra chơi. Phần của My là đổi nắp chai lấy hộp mới. Cứ đủ 3 nắp thì đổi hôm nay, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Cộng nắp từng lần mỗi khi đang có từ 3 nắp thì đổi một hộp, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bỏ 1 1 1 1 thì đủ 3 một lần và còn. Hãy tính số hộp đổi được.",
  yeuCau: "Mỗi lần cộng thêm một số nắp. Cứ đủ 3 nắp thì đổi một hộp. Tính số hộp đổi được.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lần bỏ thêm (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số nắp bỏ thêm mỗi lần (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 8; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 8", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 8} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "4\n1 1 1 1\n", output: "1", explain: "Dữ liệu vào là 4 , 1 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "3\n2 2 2\n", output: "2", explain: "Dữ liệu vào là 3 , 2 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    d = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      while ((s>=3)) {
        s = ((s)-(3));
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    d = 0\n    i = 0\n    while i < n:\n        s = s + a[i]\n        while s >= 3:\n            s = s - 3\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Trừ 3 mỗi khi tổng nắp đạt 3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hainguoi",
  cat: "mophong",
  level: "tb",
  rank: 6,
  title: "HAI NGƯỜI CHẠY",
  tep: "HAICHAY",
  story: "Một hộp đồ được chuyển tới nhà xe đạp. Tuấn mở nắp, mời tổ trực nhật cùng đếm số bước đến khi một người chạm. Mỗi bước người một tiến 2 và người, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Lặp lại chừng nào cả hai còn chưa tới m mỗi lần cả hai cùng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 và 1 tới vạch 10 thì sau 3 bước người. Các bạn cần tìm số bước cho đến khi có người tới đích.",
  yeuCau: "Mỗi bước người đang ở x tiến thêm 2, người đang ở y tiến thêm 3. Đếm số bước đến khi một người không còn nhỏ hơn m.",
  inputSpec: "Dòng 1 ghi số nguyên x — vị trí người thứ nhất (1 ≤ x ≤ 1000). Dòng 2 ghi số nguyên y — vị trí người thứ hai (1 ≤ y ≤ 1000). Dòng 3 ghi số nguyên m — vạch đích (5 ≤ m ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ x ≤ 1000; 1 ≤ y ≤ 1000; 5 ≤ m ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ x ≤ 15; 1 ≤ y ≤ 15; 5 ≤ m ≤ 40; 60% số test còn lại ứng với 1 ≤ x ≤ 1000; 1 ≤ y ≤ 1000; 5 ≤ m ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ x ≤ 15; 1 ≤ y ≤ 15; 5 ≤ m ≤ 40", limit: {"xmin": 1, "xmax": 15, "ymin": 1, "ymax": 15, "mmin": 5, "mmax": 40} },
    { percent: 60, note: "1 ≤ x ≤ 1000; 1 ≤ y ≤ 1000; 5 ≤ m ≤ 1000000", limit: {"xmin": 1, "xmax": 1000, "ymin": 1, "ymax": 1000, "mmin": 5, "mmax": 1000000} }
  ],
  examples: [
    { input: "2\n2\n10\n", output: "3", explain: "Dữ liệu vào là 2 , 2 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "3\n4\n20\n", output: "6", explain: "Dữ liệu vào là 3 , 4 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
  ],
  gen: function (rng, limit) {
  return {
    x: rng.int(limit.xmin, limit.xmax),
    y: rng.int(limit.ymin, limit.ymax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax) && SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.x) + "\n" + String(obj.y) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    x: parseInt(lines[0], 10),
    y: parseInt(lines[1], 10),
    m: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  let x = o.x;
  let y = o.y;
  const m = o.m;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((((x<m)) && ((y<m)))) {
      x = ((x)+(2));
      y = ((y)+(3));
      d = ((d)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ x: limit.xmin, y: limit.ymin, m: limit.mmin }, { x: limit.xmax, y: limit.ymax, m: limit.mmax }];
},
  dapAn: { python: "def solve(x, y, m):\n    d = 0\n    while x < m and y < m:\n        x = x + 2\n        y = y + 3\n        d = d + 1\n    return d\n\nx = int(input())\ny = int(input())\nm = int(input())\nprint(solve(x, y, m))" },
  starter: "def solve(x, y, m):\n    return 0\n\nx = int(input())\ny = int(input())\nm = int(input())\nprint(solve(x, y, m))",
  idea: "Cộng 2 và 3 cho đến khi một người tới m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xoayvong",
  cat: "mophong",
  level: "nc",
  rank: 3,
  title: "XOAY VÒNG",
  tep: "XOAYVONG",
  story: "Trên sân khấu hành lang tầng một, đội sao đỏ đang tập một tiết mục. An phụ trách chuyển người đứng đầu vòng ra sau cùng. Bạn được đánh số từ 1 đến n, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Mỗi lần lấy người đầu đưa xuống cuối làm đúng k lần rồi đọc cả, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 5 bạn chuyển 2 lần thì hàng thành 3 4 5 1. Cô nhờ cả lớp xác định thứ tự hàng sau k lần chuyển.",
  yeuCau: "In hàng bạn sau khi k lần đưa người đứng đầu xuống cuối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn đứng vòng (2 ≤ n ≤ 200). Dòng 2 ghi số nguyên k — số lần chuyển người đầu ra cuối (1 ≤ k ≤ 200).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "2 ≤ n ≤ 200; 1 ≤ k ≤ 200.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ k ≤ 12; 60% số test còn lại ứng với 2 ≤ n ≤ 200; 1 ≤ k ≤ 200.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ k ≤ 12", limit: {"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 12} },
    { percent: 60, note: "2 ≤ n ≤ 200; 1 ≤ k ≤ 200", limit: {"nmin": 2, "nmax": 200, "kmin": 1, "kmax": 200} }
  ],
  examples: [
    { input: "5\n2\n", output: "3 4 5 1 2", explain: "Dữ liệu vào là 5 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3 4 5 1 2. Kết quả cần in là 3 4 5 1 2." },
    { input: "6\n3\n", output: "4 5 6 1 2 3", explain: "Dữ liệu vào là 6 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4 5 6 1 2 3. Kết quả cần in là 4 5 6 1 2 3." },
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
  let q = 0;
  let i = 0;
  let t = 0;
  let x = 0;
  let b = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    q = [];
    i = 1;
    while ((i<=n)) {
      q.push(i);
      i = ((i)+(1));
    }
    t = 0;
    while ((t<k)) {
      x = q[0];
      b = [];
      j = 1;
      while ((j<(q).length)) {
        b.push(q[j]);
        j = ((j)+(1));
      }
      b.push(x);
      q = b;
      t = ((t)+(1));
    }
    return q;
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    q = []\n    i = 1\n    while i <= n:\n        q.append(i)\n        i = i + 1\n    t = 0\n    while t < k:\n        x = q[0]\n        b = []\n        j = 1\n        while j < len(q):\n            b.append(q[j])\n            j = j + 1\n        b.append(x)\n        q = b\n        t = t + 1\n    return q\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)" },
  starter: "def solve(n, k):\n    return [0]\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)",
  idea: "Đưa phần tử đầu ra cuối k lần.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ocsen",
  cat: "mophong",
  level: "nc",
  rank: 4,
  title: "ỐC LEO",
  tep: "OCLEO",
  story: "Mưa lất phất ngoài cửa, câu lạc bộ tin học ở lại phòng truyền thống. Chi đề nghị cả lớp tính số ngày ốc leo tới miệng giếng. Ban ngày ốc leo 3 mét hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Mỗi ngày cộng 3 mét và đếm một ngày nếu đã tới miệng thì dừng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ giếng cao 10 mét thì ốc tới đích vào ngày thứ 5. In ra số ngày ốc leo tới miệng giếng.",
  yeuCau: "Ốc ngày leo 3 mét, đêm tuột 1 mét, riêng ngày chạm độ cao m thì không tuột. Tính số ngày.",
  inputSpec: "Dòng duy nhất ghi số nguyên m — độ cao cần leo, tính bằng mét (2 ≤ m ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ m ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ m ≤ 40; 60% số test còn lại ứng với 2 ≤ m ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ m ≤ 40", limit: {"mmin": 2, "mmax": 40} },
    { percent: 60, note: "2 ≤ m ≤ 1000000", limit: {"mmin": 2, "mmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "5", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "8\n", output: "4", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let h = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    h = 0;
    d = 0;
    while ((h<m)) {
      h = ((h)+(3));
      d = ((d)+(1));
      if ((h>=m)) {
        return d;
      }
      h = ((h)-(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ m: limit.mmin }, { m: limit.mmax }];
},
  dapAn: { python: "def solve(m):\n    h = 0\n    d = 0\n    while h < m:\n        h = h + 3\n        d = d + 1\n        if h >= m:\n            return d\n        h = h - 1\n    return d\n\nm = int(input())\nprint(solve(m))" },
  starter: "def solve(m):\n    return 0\n\nm = int(input())\nprint(solve(m))",
  idea: "Cộng 3, nếu chưa đủ thì trừ 1.",
  choAm: false
});

