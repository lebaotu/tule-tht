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

