/* Kho bài gốc, sinh bởi tools/sinh_kho.py */
SoanDe.dangKyBai({
  id: "dem05",
  cat: "dem",
  level: "de",
  rank: 7,
  title: "ĐUÔI 0 HOẶC 5",
  tep: "DUOI05",
  story: "Chiều thứ sáu, làng gốm Non Nước đông hơn thường lệ. Phong cùng lớp 3/1 đang đếm các số tận cùng bằng 0 hoặc. Xét mọi số nguyên từ 1 đến n, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Lấy chữ số cuối của từng số nếu là 0 hoặc là 5 thì đếm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 14 có các số 5 và 10 hết 2. Hãy tính số lượng số có chữ số cuối là 0 hoặc 5.",
  yeuCau: "Đếm có bao nhiêu số từ 1 đến n có chữ số cuối là 0 hoặc 5.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (6 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 80; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 80", limit: {"nmin": 6, "nmax": 80} },
    { percent: 60, note: "6 ≤ n ≤ 1000000", limit: {"nmin": 6, "nmax": 1000000} }
  ],
  examples: [
    { input: "14\n", output: "2", explain: "Dữ liệu vào là 14. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "25\n", output: "5", explain: "Dữ liệu vào là 25. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((i<=n)) {
      c = ((i)%(10));
      if ((c===0)) {
        d = ((d)+(1));
      } else if ((c===5)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i <= n:\n        c = i % 10\n        if c == 0:\n            d = d + 1\n        elif c == 5:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm chữ số cuối 0 hoặc 5.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongcuoi",
  cat: "dem",
  level: "de",
  rank: 8,
  title: "TỔNG CHỮ SỐ CUỐI",
  tep: "TONGCUOI",
  story: "Nhân dịp hội khỏe phù đổng, lớp 3/4 nhận một việc ở xưởng đèn lồng. Bạn Quỳnh xung phong cộng chữ số cuối của mọi số. Chỉ lấy chữ số hàng đơn vị, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với mỗi số từ 1 đến n lấy chữ số cuối rồi cộng vào tổng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 5 thì cộng 1 2 3 4 5. Các bạn cần tìm tổng chữ số cuối của các số từ 1 đến n.",
  yeuCau: "Tính tổng chữ số hàng đơn vị của mọi số từ 1 đến n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40", limit: {"nmin": 2, "nmax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "5\n", output: "15", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được 15. Kết quả cần in là 15." },
    { input: "12\n", output: "48", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 48. Kết quả cần in là 48." },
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
      s = ((s)+(((i)%(10))));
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        s = s + i % 10\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng i chia lấy dư cho 10.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doixungds",
  cat: "dem",
  level: "de",
  rank: 9,
  title: "DÃY ĐỐI XỨNG",
  tep: "DXDAY",
  story: "Sáng nay sân cầu lông thoang thoảng mùi giấy mới. Bảo mở vở, cùng lớp 4/2 xem dãy có đọc xuôi ngược như nhau. Ô đầu phải bằng ô cuối hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. So ô đầu với ô cuối rồi tiến vào giữa gặp một cặp khác nhau, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 2 1 đọc xuôi ngược như nhau nên. Cô nhờ cả lớp xác định YES nếu dãy đối xứng, NO nếu không.",
  yeuCau: "Cho biết dãy có đối xứng hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n1 2 3 2 1\n", output: "YES", explain: "Dữ liệu vào là 5 , 1 2 3 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "4\n1 2 3 4\n", output: "NO", explain: "Dữ liệu vào là 4 , 1 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    while ((i<Math.floor((n)/(2)))) {
      if ((a[i]!==a[((((n)-(1)))-(i))])) {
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n // 2:\n        if a[i] != a[n - 1 - i]:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So từng cặp cách đều hai đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dembangnho",
  cat: "dem",
  level: "tb",
  rank: 7,
  title: "BẰNG SỐ NHỎ NHẤT",
  tep: "BANGNHO",
  story: "Cô giáo kéo bảng ở bể bơi thiếu nhi và gọi Trang. lớp 4/5 im lặng để nghe cách đếm số phần tử bằng giá trị nhỏ. Phải tìm số nhỏ nhất trước rồi mới, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Tìm số nhỏ nhất của dãy sau đó đếm có bao nhiêu phần tử đúng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 1 4 1 5 có số nhỏ nhất 1. In ra số lần giá trị nhỏ nhất xuất hiện.",
  yeuCau: "Đếm số phần tử bằng với giá trị nhỏ nhất của dãy.",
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
    { input: "5\n3 1 4 1 5\n", output: "2", explain: "Dữ liệu vào là 5 , 3 1 4 1 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n8 3 3 3 9\n", output: "3", explain: "Dữ liệu vào là 5 , 8 3 3 3 9. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = a[0];
    i = 1;
    while ((i<n)) {
      if ((a[i]<m)) {
        m = a[i];
      }
      i = ((i)+(1));
    }
    d = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]===m)) {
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
  dapAn: { python: "def solve(n, a):\n    m = a[0]\n    i = 1\n    while i < n:\n        if a[i] < m:\n            m = a[i]\n        i = i + 1\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] == m:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Tìm min rồi đếm số phần tử bằng min.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "caplech",
  cat: "dem",
  level: "tb",
  rank: 8,
  title: "CẶP LỆCH MỘT",
  tep: "CAPLECH1",
  story: "Sau tiết chào cờ, lớp 5/1 kéo ra nhà thi đấu quận. Huy cầm phấn, bắt đầu đếm cặp số hơn kém nhau đúng 1. Hai số của một cặp phải ở hai, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xét mọi cặp hai vị trí khác nhau nếu hai giá trị hơn kém đúng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 có hai cặp 1 với 2 và 2. Giúp Huy tìm số cặp hơn kém nhau đúng 1.",
  yeuCau: "Đếm số cặp vị trí khác nhau có hai giá trị hơn kém nhau đúng 1.",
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
    { input: "3\n1 2 3\n", output: "2", explain: "Dữ liệu vào là 3 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n5 4 4 6\n", output: "3", explain: "Dữ liệu vào là 4 , 5 4 4 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
        if ((((a[i])+(1))===a[j])) {
          d = ((d)+(1));
        } else if ((((a[j])+(1))===a[i])) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[i] + 1 == a[j]:\n                d = d + 1\n            elif a[j] + 1 == a[i]:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Thử mọi cặp và so hiệu 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demk",
  cat: "dem",
  level: "tb",
  rank: 9,
  title: "XUẤT HIỆN ĐÚNG K",
  tep: "XUATHIENK",
  story: "Ngọc đến thư viện lưu động từ sớm, xếp sẵn đồ dùng. Khi lớp 5/2 vào đủ, cả nhóm đếm có bao nhiêu giá trị xuất hiện. Các số trong dãy chỉ từ 1, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đếm số lần mỗi giá trị từ 1 đến 20 xuất hiện rồi đếm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 1 2 2 3 3 3 với k bằng 2. Cho biết số giá trị xuất hiện đúng k lần.",
  yeuCau: "Đếm có bao nhiêu giá trị khác nhau xuất hiện đúng k lần.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số lần cần đúng (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số từ 1 đến 20 (1 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 20, "kmin": 1, "kmax": 8, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 100000, "kmin": 1, "kmax": 1000000, "amin": 1, "amax": 20} }
  ],
  examples: [
    { input: "7\n2\n1 1 2 2 3 3 3\n", output: "2", explain: "Dữ liệu vào là 7 , 2 , 1 1 2 2 3 3 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "10\n3\n4 4 4 5 5 5 6 6 6 7\n", output: "3", explain: "Dữ liệu vào là 10 , 3 , 4 4 4 5 5 5 6 6 6 7. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = [];
    i = 0;
    while ((i<=20)) {
      d.push(0);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      d[a[i]] = ((d[a[i]])+(1));
      i = ((i)+(1));
    }
    c = 0;
    i = 1;
    while ((i<=20)) {
      if ((d[i]===k)) {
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
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    d = []\n    i = 0\n    while i <= 20:\n        d.append(0)\n        i = i + 1\n    i = 0\n    while i < n:\n        d[a[i]] = d[a[i]] + 1\n        i = i + 1\n    c = 0\n    i = 1\n    while i <= 20:\n        if d[i] == k:\n            c = c + 1\n        i = i + 1\n    return c\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đếm tần suất rồi đếm giá trị có tần suất k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demchia",
  cat: "dem",
  level: "nc",
  rank: 5,
  title: "ƯỚC TRONG DÃY",
  tep: "UOCDAYSO",
  story: "Trên bàn ở sân đình làng có một tờ giấy ghi quy tắc. Long đọc to cho lớp 5/3 rồi cùng đếm số phần tử là ước của k. Phần tử bằng 1 luôn là ước, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi hết dãy phần tử nào chia hết được vào k thì đếm thêm một, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ với k bằng 12 và dãy 2 5 6 7 thì 2. Viết kết quả của số phần tử là ước của k.",
  yeuCau: "Đếm số phần tử trong dãy là ước của k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số bị chia (2 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số ước thử (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 2 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 2 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 15, "kmin": 2, "kmax": 40, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n12\n2 5 6 7\n", output: "2", explain: "Dữ liệu vào là 4 , 12 , 2 5 6 7. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n10\n1 2 3 4 5\n", output: "3", explain: "Dữ liệu vào là 5 , 10 , 1 2 3 4 5. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      if ((((k)%(a[i]))===0)) {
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
  dapAn: { python: "def solve(n, k, a):\n    d = 0\n    i = 0\n    while i < n:\n        if k % a[i] == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đếm phần tử mà k chia hết.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tichlon",
  cat: "dem",
  level: "nc",
  rank: 6,
  title: "TÍCH LỚN NHẤT",
  tep: "TICHLON",
  story: "Buổi sinh hoạt ở phòng thí nghiệm nhỏ vừa kết thúc. tổ trực nhật ở lại, nhờ Mai tìm tích lớn nhất của hai số khác. Không lấy một số nhân với chính nó, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Thử mọi cặp hai vị trí khác nhau nhân hai giá trị và giữ tích, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 8 3 2 có tích lớn nhất là 8 nhân. Tìm giúp tổ tích lớn nhất của hai phần tử khác vị trí.",
  yeuCau: "Tìm tích lớn nhất của hai phần tử đứng ở hai vị trí khác nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 400, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n1 8 3 2\n", output: "24", explain: "Dữ liệu vào là 4 , 1 8 3 2. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
    { input: "4\n2 2 9 1\n", output: "18", explain: "Dữ liệu vào là 4 , 2 2 9 1. Làm đúng quy tắc với dữ liệu đã cho thì được 18. Kết quả cần in là 18." },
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
  let j = 0;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = ((a[0])*(a[1]));
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      while ((j<n)) {
        t = ((a[i])*(a[j]));
        if ((t>m)) {
          m = t;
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
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    m = a[0] * a[1]\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            t = a[i] * a[j]\n            if t > m:\n                m = t\n            j = j + 1\n        i = i + 1\n    return m\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Thử mọi cặp và giữ tích lớn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chiaba",
  cat: "mophong",
  level: "de",
  rank: 7,
  title: "CHIA BA",
  tep: "CHIABA",
  story: "Gió nhẹ ngoài vườn dừa ngoại thành. Khôi trải các mảnh giấy xuống đất và đội sao đỏ cùng xem còn mấy thẻ sau khi xếp nhóm. Cứ đủ ba thẻ thì xếp thành, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Chừng nào còn hơn 3 thẻ thì bớt đúng 3 thẻ số thẻ còn lại, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 5 thẻ bớt 3 còn 2. Báo lại cho cô số thẻ còn lại khi không còn đủ một nhóm ba.",
  yeuCau: "Cứ bớt 3 thẻ cho đến khi còn không quá 3 thẻ. In số thẻ còn lại.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số thẻ (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40", limit: {"nmin": 1, "nmax": 40} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "5\n", output: "2", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "10\n", output: "1", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
    while ((n>3)) {
      n = ((n)-(3));
    }
    return n;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    while n > 3:\n        n = n - 3\n    return n\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Trừ 3 cho đến khi còn không quá 3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "gapthem",
  cat: "mophong",
  level: "de",
  rank: 8,
  title: "GẤP THÊM MỘT",
  tep: "GAPTHEM",
  story: "Trong bến xe buýt trường, tiếng cười còn vang. Na vỗ tay ra hiệu, câu lạc bộ tin học bắt đầu đếm số lượt gấp đôi rồi thêm. Mỗi lượt số hạt mới bằng hai lần, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Chừng nào số hạt còn nhỏ hơn mốc thì thay bằng hai lần số hạt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 3 hạt đến mốc 10 thì qua 7 rồi 15 hết. Lập kết quả cho số lượt cần để số hạt không còn nhỏ hơn mốc.",
  yeuCau: "Mỗi lượt đổi số hạt x thành 2 nhân x rồi cộng 1. Đếm số lượt để x không còn nhỏ hơn m.",
  inputSpec: "Dòng 1 ghi số nguyên x — số hạt lúc đầu (1 ≤ x ≤ 1000). Dòng 2 ghi số nguyên m — mốc cần đạt (3 ≤ m ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ x ≤ 1000; 3 ≤ m ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ x ≤ 30; 3 ≤ m ≤ 200; 60% số test còn lại ứng với 1 ≤ x ≤ 1000; 3 ≤ m ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ x ≤ 30; 3 ≤ m ≤ 200", limit: {"xmin": 1, "xmax": 30, "mmin": 3, "mmax": 200} },
    { percent: 60, note: "1 ≤ x ≤ 1000; 3 ≤ m ≤ 1000000", limit: {"xmin": 1, "xmax": 1000, "mmin": 3, "mmax": 1000000} }
  ],
  examples: [
    { input: "3\n10\n", output: "2", explain: "Dữ liệu vào là 3 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "2\n30\n", output: "4", explain: "Dữ liệu vào là 2 , 30. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
      x = ((((x)+(x)))+(1));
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
  dapAn: { python: "def solve(x, m):\n    d = 0\n    while x < m:\n        x = x + x + 1\n        d = d + 1\n    return d\n\nx = int(input())\nm = int(input())\nprint(solve(x, m))" },
  starter: "def solve(x, m):\n    return 0\n\nx = int(input())\nm = int(input())\nprint(solve(x, m))",
  idea: "Cộng x với x rồi cộng 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chuong",
  cat: "mophong",
  level: "de",
  rank: 9,
  title: "CHUÔNG ĐỒNG HỒ",
  tep: "CHUONG",
  story: "Thầy tổng phụ trách ghé sân trường Huỳnh Ngọc Huệ đúng lúc lớp 3/1 đang rối. Thầy nhờ Dũng đếm số tiếng chuông từ giờ 1. Giờ thứ i điểm i tiếng và thêm, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Với mỗi giờ i từ 1 đến h cộng thêm i tiếng và thêm 1, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đến giờ 4 thì số tiếng là 2 cộng 3 cộng 4. Xác định giúp các bạn tổng số tiếng chuông.",
  yeuCau: "Tính tổng số tiếng chuông từ giờ 1 đến giờ h. Giờ i điểm i tiếng và thêm 1 tiếng báo.",
  inputSpec: "Dòng duy nhất ghi số nguyên h — số giờ đồng hồ điểm (1 ≤ h ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ h ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ h ≤ 30; 60% số test còn lại ứng với 1 ≤ h ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ h ≤ 30", limit: {"hmin": 1, "hmax": 30} },
    { percent: 60, note: "1 ≤ h ≤ 1000000", limit: {"hmin": 1, "hmax": 1000000} }
  ],
  examples: [
    { input: "4\n", output: "14", explain: "Dữ liệu vào là 4. Làm đúng quy tắc với dữ liệu đã cho thì được 14. Kết quả cần in là 14." },
    { input: "5\n", output: "20", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được 20. Kết quả cần in là 20." },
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
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=h)) {
      s = ((((s)+(i)))+(1));
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin }, { h: limit.hmax }];
},
  dapAn: { python: "def solve(h):\n    s = 0\n    i = 1\n    while i <= h:\n        s = s + i + 1\n        i = i + 1\n    return s\n\nh = int(input())\nprint(solve(h))" },
  starter: "def solve(h):\n    return 0\n\nh = int(input())\nprint(solve(h))",
  idea: "Cộng i cộng 1 cho từng giờ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "muavua",
  cat: "mophong",
  level: "tb",
  rank: 7,
  title: "MUA THEO HÀNG",
  tep: "MUAVUA",
  story: "Cuối buổi ở thư viện tầng hai, lớp 3/4 còn một việc chưa xong. Thảo ngồi xuống và mua lần lượt những món còn đủ tiền. Không được đảo thứ tự quầy và món, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từ trái sang phải món nào giá không quá số tiền còn thì mua, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ có 8 nghìn và giá 4 3 5 2 thì mua. Đưa ra số món mua được.",
  yeuCau: "Đi từ trái sang phải, mua món nào còn đủ tiền và bỏ qua món đắt hơn số tiền còn. Đếm số món mua được.",
  inputSpec: "Dòng 1 ghi số nguyên n — số món (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số tiền đang có (2 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — giá từng món theo thứ tự quầy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 2 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 15; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 2 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 15", limit: {"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 40, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n8\n4 3 5 2\n", output: "2", explain: "Dữ liệu vào là 4 , 8 , 4 3 5 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n6\n2 2 2 10\n", output: "3", explain: "Dữ liệu vào là 4 , 6 , 2 2 2 10. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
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
  dapAn: { python: "def solve(n, k, a):\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] <= k:\n            k = k - a[i]\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Trừ tiền khi giá không vượt số tiền còn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buocchan",
  cat: "mophong",
  level: "tb",
  rank: 8,
  title: "BƯỚC THÊM",
  tep: "BUOCTHEM",
  story: "lớp 4/2 tổ chức trò chơi nhỏ tại phòng tin học. Phần của Phúc là tính vị trí sau các lượt bước. Nếu vừa dừng ở ô chẵn thì bước, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Mỗi lượt cộng số bước đã cho nếu vị trí mới là số chẵn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các lượt 1 1 1 đưa vị trí qua 1 rồi 3. Hãy tính vị trí cuối cùng.",
  yeuCau: "Bắt đầu từ 0. Mỗi lượt cộng số bước, nếu vị trí vừa đến là số chẵn thì bước thêm 1. In vị trí cuối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lượt (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số bước của từng lượt (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 10; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 10", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 10} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n1 1 1\n", output: "5", explain: "Dữ liệu vào là 3 , 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "3\n3 1 2\n", output: "7", explain: "Dữ liệu vào là 3 , 3 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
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
  let x = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    x = 0;
    i = 0;
    while ((i<n)) {
      x = ((x)+(a[i]));
      if ((((x)%(2))===0)) {
        x = ((x)+(1));
      }
      i = ((i)+(1));
    }
    return x;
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
  dapAn: { python: "def solve(n, a):\n    x = 0\n    i = 0\n    while i < n:\n        x = x + a[i]\n        if x % 2 == 0:\n            x = x + 1\n        i = i + 1\n    return x\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng bước rồi cộng 1 nếu vị trí chẵn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bamdeng",
  cat: "mophong",
  level: "tb",
  rank: 9,
  title: "BẤM ĐÈN",
  tep: "BAMDANG",
  story: "Một hộp đồ được chuyển tới hội trường trường. Giang mở nắp, mời lớp 4/5 cùng mô phỏng bấm công tắc đèn. Bấm một công tắc thì đảo đèn đó, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đèn bắt đầu tắt bấm từ trái sang phải mỗi lần bấm đảo đèn tại, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bấm công tắc đầu của ba đèn thì hai đèn đầu sáng. Các bạn cần tìm trạng thái từng đèn sau khi bấm.",
  yeuCau: "Đèn ban đầu đều tắt. Bấm công tắc nào thì đảo đèn đó cùng hai đèn kề. In trạng thái cuối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bóng (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — 1 nếu bấm công tắc đó, 0 nếu không bấm (0 ≤ mỗi số ≤ 1).",
  outputSpec: "In ra n số trên một dòng: 1 là đèn sáng, 0 là đèn tắt.",
  gioiHan: "2 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 0 ≤ mỗi số ≤ 1; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 0 ≤ mỗi số ≤ 1", limit: {"nmin": 2, "nmax": 12, "amin": 0, "amax": 1} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 0 ≤ mỗi số ≤ 1", limit: {"nmin": 2, "nmax": 100000, "amin": 0, "amax": 1} }
  ],
  examples: [
    { input: "3\n1 0 0\n", output: "1 1 0", explain: "Dữ liệu vào là 3 , 1 0 0. Làm đúng quy tắc với dữ liệu đã cho thì được 1 1 0. Kết quả cần in là 1 1 0." },
    { input: "3\n0 1 0\n", output: "1 1 1", explain: "Dữ liệu vào là 3 , 0 1 0. Làm đúng quy tắc với dữ liệu đã cho thì được 1 1 1. Kết quả cần in là 1 1 1." },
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
    i = 0;
    while ((i<n)) {
      b.push(0);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      if ((a[i]===1)) {
        b[i] = ((1)-(b[i]));
        if ((i>0)) {
          b[((i)-(1))] = ((1)-(b[((i)-(1))]));
        }
        if ((((i)+(1))<n)) {
          b[((i)+(1))] = ((1)-(b[((i)+(1))]));
        }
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(0)\n        i = i + 1\n    i = 0\n    while i < n:\n        if a[i] == 1:\n            b[i] = 1 - b[i]\n            if i > 0:\n                b[i - 1] = 1 - b[i - 1]\n            if i + 1 < n:\n                b[i + 1] = 1 - b[i + 1]\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Đảo ô bấm và hai ô kề.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xephang",
  cat: "mophong",
  level: "nc",
  rank: 5,
  title: "XẾP HÀNG MUA",
  tep: "XEPHANG",
  story: "Trên sân khấu sân bóng sau dãy nhà A, lớp 5/1 đang tập một tiết mục. Hiếu phụ trách tính số phút đến khi một bạn mua. Mỗi phút bạn đứng đầu mua một vé, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Mỗi phút người đang đứng đầu nếu còn phải mua thì mua một vé, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hàng 2 1 1 1 và theo dõi bạn số 2. Cô nhờ cả lớp xác định số phút đến khi bạn thứ k mua xong.",
  yeuCau: "Mỗi phút người đầu hàng mua một vé nếu còn thiếu. Tính phút bạn thứ k mua xong vé.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn (2 ≤ n ≤ 5000). Dòng 2 ghi số nguyên k — số thứ tự bạn cần theo dõi, tính từ 1 (1 ≤ k ≤ 5000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — số vé mỗi bạn còn phải mua (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 5000; 1 ≤ k ≤ 5000; 1 ≤ mỗi số ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 8; 1 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 6; 60% số test còn lại ứng với 2 ≤ n ≤ 5000; 1 ≤ k ≤ 5000; 1 ≤ mỗi số ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 8; 1 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 6", limit: {"nmin": 2, "nmax": 8, "kmin": 1, "kmax": 8, "amin": 1, "amax": 6} },
    { percent: 60, note: "2 ≤ n ≤ 5000; 1 ≤ k ≤ 5000; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 2, "nmax": 5000, "kmin": 1, "kmax": 5000, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "4\n2\n2 1 1 1\n", output: "2", explain: "Dữ liệu vào là 4 , 2 , 2 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n3\n3 1 2\n", output: "5", explain: "Dữ liệu vào là 3 , 3 , 3 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var kHi = n;
  if (kHi > limit.kmax) kHi = limit.kmax;
  var kLo = limit.kmin;
  if (kLo > kHi) kLo = kHi;
  var k = rng.int(kLo, kHi);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (obj.k > obj.n) return false;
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
  let t = 0;
  let i = 0;
  let vi = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 0;
    i = 0;
    vi = ((k)-(1));
    while ((a[vi]>0)) {
      if ((a[i]>0)) {
        a[i] = ((a[i])-(1));
        t = ((t)+(1));
      }
      i = ((i)+(1));
      if ((i===n)) {
        i = 0;
      }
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
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    t = 0\n    i = 0\n    vi = k - 1\n    while a[vi] > 0:\n        if a[i] > 0:\n            a[i] = a[i] - 1\n            t = t + 1\n        i = i + 1\n        if i == n:\n            i = 0\n    return t\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Giảm vé của người đang tới lượt cho đến khi bạn k về 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doihen",
  cat: "mophong",
  level: "nc",
  rank: 6,
  title: "ĐỢI GẤP ĐÔI",
  tep: "DOIHEN",
  story: "Mưa lất phất ngoài cửa, lớp 5/2 ở lại vườn hoa cuối sân. Ly đề nghị cả lớp đếm số lần hẹn khi thời gian chờ. Lần đầu chờ 1 phút hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Cộng dần 1 phút rồi 2 rồi 4 và cứ gấp đôi đếm số lần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ để đủ 10 phút thì cộng 1 2 4 rồi 8 hết. In ra số lần chờ.",
  yeuCau: "Thời gian mỗi lần chờ bắt đầu bằng 1 phút và gấp đôi sau mỗi lần. Đếm số lần để tổng thời gian không còn nhỏ hơn n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số phút cần chờ đủ (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 100; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 100", limit: {"nmin": 2, "nmax": 100} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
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
  let w = 0;
  let s = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    w = 1;
    s = 0;
    d = 0;
    while ((s<n)) {
      s = ((s)+(w));
      w = ((w)+(w));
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
  dapAn: { python: "def solve(n):\n    w = 1\n    s = 0\n    d = 0\n    while s < n:\n        s = s + w\n        w = w + w\n        d = d + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng w rồi gấp đôi w cho đến khi đủ n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongk",
  cat: "thamlam",
  level: "de",
  rank: 7,
  title: "TỔNG K SỐ LỚN",
  tep: "TONGKLON",
  story: "Tối trung thu, căng tin giờ ra chơi đông hơn thường lệ. Sơn cùng lớp 5/3 đang cộng k số lớn nhất của dãy. Mỗi số chỉ được lấy một lần, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Chọn ra đúng k số lớn nhất rồi cộng chúng lại, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 1 5 3 4 lấy 2 số lớn nhất là 5. Giúp Sơn tìm tổng k số lớn nhất.",
  yeuCau: "Tính tổng của k số lớn nhất trong dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi số nguyên k — số lượng số được lấy (1 ≤ k ≤ 300). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ k ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ k ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ k ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ k ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ k ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "kmin": 1, "kmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n2\n1 5 3 4\n", output: "9", explain: "Dữ liệu vào là 4 , 2 , 1 5 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 9. Kết quả cần in là 9." },
    { input: "5\n3\n6 1 2 8 3\n", output: "17", explain: "Dữ liệu vào là 5 , 3 , 6 1 2 8 3. Làm đúng quy tắc với dữ liệu đã cho thì được 17. Kết quả cần in là 17." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var kHi = n;
  if (kHi > limit.kmax) kHi = limit.kmax;
  var kLo = limit.kmin;
  if (kLo > kHi) kLo = kHi;
  var k = rng.int(kLo, kHi);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (obj.k > obj.n) return false;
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
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<k)) {
      m = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((a[j]>a[m])) {
          m = j;
        }
        j = ((j)+(1));
      }
      tmp = a[i];
      a[i] = a[m];
      a[m] = tmp;
      i = ((i)+(1));
    }
    s = 0;
    i = 0;
    while ((i<k)) {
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
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < k:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] > a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    s = 0\n    i = 0\n    while i < k:\n        s = s + a[i]\n        i = i + 1\n    return s\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đưa k số lớn lên đầu rồi cộng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doixu",
  cat: "thamlam",
  level: "de",
  rank: 8,
  title: "ĐỔI XU",
  tep: "DOIXU",
  story: "Nhân dịp giờ sinh hoạt sao, tổ trực nhật nhận một việc ở nhà xe đạp. Bạn Trâm xung phong đếm số đồng khi ưu tiên đồng 4. Phần không đủ 4 xu thì mỗi xu, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Lấy nhiều đồng 4 xu nhất mỗi xu còn lại đổi một đồng 1 xu, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 23 xu đổi được 5 đồng 4 xu và 3 đồng 1. Cho biết tổng số đồng cần dùng.",
  yeuCau: "Đổi n xu bằng các đồng 4 xu và 1 xu, dùng ít đồng nhất. In tổng số đồng.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số xu cần đổi (1 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40", limit: {"nmin": 1, "nmax": 40} },
    { percent: 60, note: "1 ≤ n ≤ 1000000", limit: {"nmin": 1, "nmax": 1000000} }
  ],
  examples: [
    { input: "23\n", output: "8", explain: "Dữ liệu vào là 23. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
    { input: "15\n", output: "6", explain: "Dữ liệu vào là 15. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
    return ((Math.floor((n)/(4)))+(((n)%(4))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    return n // 4 + n % 4\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Lấy thương và dư khi chia cho 4.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "laylien",
  cat: "thamlam",
  level: "de",
  rank: 9,
  title: "LẤY LIỀN",
  tep: "LAYLIEN",
  story: "Sáng nay hành lang tầng một thoang thoảng mùi giấy mới. cô Hoa mở vở, cùng đội sao đỏ lấy liên tiếp từ đầu cho. Gặp gói đầu tiên không vừa thì dừng, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Cộng dần từ gói đầu gói nào làm tổng vượt sức chứa thì dừng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ sức chứa 8 và các gói 2 3 4 1 thì lấy. Viết kết quả của số gói lấy được từ đầu dãy.",
  yeuCau: "Lấy các gói từ trái sang phải cho đến khi gói tiếp theo không còn vừa sức chứa. Đếm số gói đã lấy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số gói (2 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — sức chứa (2 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — khối lượng từng gói theo thứ tự (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 2 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 15; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 2 ≤ k ≤ 40; 1 ≤ mỗi số ≤ 15", limit: {"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 40, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 2 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "kmin": 2, "kmax": 1000000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n8\n2 3 4 1\n", output: "2", explain: "Dữ liệu vào là 4 , 8 , 2 3 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n4\n1 1 1 5\n", output: "3", explain: "Dữ liệu vào là 4 , 4 , 1 1 1 5. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      if ((((s)+(a[i]))>k)) {
        return i;
      }
      s = ((s)+(a[i]));
      i = ((i)+(1));
    }
    return i;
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
  dapAn: { python: "def solve(n, k, a):\n    s = 0\n    i = 0\n    while i < n:\n        if s + a[i] > k:\n            return i\n        s = s + a[i]\n        i = i + 1\n    return i\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Dừng ở gói đầu tiên làm tổng vượt k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chiadoi",
  cat: "thamlam",
  level: "tb",
  rank: 7,
  title: "CHIA ĐỀU HAI NHÓM",
  tep: "CHIADOI",
  story: "Cô giáo kéo bảng ở phòng truyền thống và gọi thầy Nam. câu lạc bộ tin học im lặng để nghe cách xem có chia được các phần quà thành. Mỗi phần quà chỉ vào đúng một nhóm, nên cô dừng hẳn việc khác và chỉ tập trung vào đúng quy tắc của bài này. Nếu tổng không chẵn thì in NO nếu chọn được một số phần có tổng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các phần 1 2 3 có tổng 6 và tách được thành. Tìm giúp tổ YES nếu chia được hai nhóm cùng tổng, NO nếu không.",
  yeuCau: "Cho biết có thể tách các số thành hai nhóm có tổng bằng nhau hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần quà (2 ≤ n ≤ 20). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — giá trị từng phần (1 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 8; 1 ≤ mỗi số ≤ 10; 60% số test còn lại ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 8; 1 ≤ mỗi số ≤ 10", limit: {"nmin": 2, "nmax": 8, "amin": 1, "amax": 10} },
    { percent: 60, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 20} }
  ],
  examples: [
    { input: "4\n1 5 5 3\n", output: "NO", explain: "Dữ liệu vào là 4 , 1 5 5 3. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
    { input: "3\n1 2 3\n", output: "YES", explain: "Dữ liệu vào là 3 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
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
  let m = 0;
  let dp = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      i = ((i)+(1));
    }
    if ((((s)%(2))!==0)) {
      return false;
    }
    m = Math.floor((s)/(2));
    dp = [];
    i = 0;
    while ((i<=m)) {
      dp.push(0);
      i = ((i)+(1));
    }
    dp[0] = 1;
    i = 0;
    while ((i<n)) {
      j = m;
      while ((j>=a[i])) {
        if ((dp[((j)-(a[i]))]===1)) {
          dp[j] = 1;
        }
        j = ((j)-(1));
      }
      i = ((i)+(1));
    }
    if ((dp[m]===1)) {
      return true;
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i]\n        i = i + 1\n    if s % 2 != 0:\n        return False\n    m = s // 2\n    dp = []\n    i = 0\n    while i <= m:\n        dp.append(0)\n        i = i + 1\n    dp[0] = 1\n    i = 0\n    while i < n:\n        j = m\n        while j >= a[i]:\n            if dp[j - a[i]] == 1:\n                dp[j] = 1\n            j = j - 1\n        i = i + 1\n    if dp[m] == 1:\n        return True\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Tổng lẻ thì không, không thì thử đạt một nửa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chiabanh",
  cat: "thamlam",
  level: "tb",
  rank: 8,
  title: "CHIA BÁNH",
  tep: "CHIABANH",
  story: "Sau tiết chào cờ, lớp 3/1 kéo ra sân khấu đêm Trung thu. cô Lan cầm phấn, bắt đầu phát bánh cho bạn nào bánh đủ độ. Mỗi bạn nhận nhiều nhất một bánh, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Ưu tiên bạn dễ tính và bánh nhỏ trước bánh nào không nhỏ hơn độ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ độ thèm 1 2 3 và bánh 1 2 3 thì cả. Báo lại cho cô số bạn nhận được bánh.",
  yeuCau: "Mỗi bánh phát cho nhiều nhất một bạn. Bạn nhận bánh nếu kích thước bánh không nhỏ hơn độ thèm. Tìm cách phát để nhiều bạn nhận bánh nhất.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn và cũng là số chiếc bánh (2 ≤ n ≤ 300). Dòng 2 ghi n số của dãy thứ nhất (1 ≤ mỗi số ≤ 1000000). Dòng 3 ghi n số của dãy thứ hai (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 8; 1 ≤ số dãy một ≤ 10; 1 ≤ số dãy hai ≤ 10; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 8; 1 ≤ số dãy một ≤ 10; 1 ≤ số dãy hai ≤ 10", limit: {"nmin": 2, "nmax": 8, "amin": 1, "amax": 10, "bmin": 1, "bmax": 10} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000} }
  ],
  examples: [
    { input: "3\n1 2 3\n1 2 3\n", output: "3", explain: "Dữ liệu vào là 3 , 1 2 3 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "3\n4 5 1\n1 2 3\n", output: "1", explain: "Dữ liệu vào là 3 , 4 5 1 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
    d = 0;
    while ((((i<n)) && ((j<n)))) {
      if ((b[j]>=a[i])) {
        d = ((d)+(1));
        i = ((i)+(1));
      }
      j = ((j)+(1));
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
  dapAn: { python: "def solve(n, a, b):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] < b[m]:\n                m = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[m]\n        b[m] = tmp\n        i = i + 1\n    i = 0\n    j = 0\n    d = 0\n    while i < n and j < n:\n        if b[j] >= a[i]:\n            d = d + 1\n            i = i + 1\n        j = j + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))",
  idea: "Xếp độ thèm và bánh tăng dần rồi ghép.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "laivon",
  cat: "thamlam",
  level: "tb",
  rank: 9,
  title: "LÃI MỘT LẦN",
  tep: "LAIVON",
  story: "bác Tư đến bến sông Hàn từ sớm, xếp sẵn đồ dùng. Khi lớp 3/4 vào đủ, cả nhóm tìm lãi lớn nhất khi mua một lần. Phải mua trước rồi mới bán vào, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đi từ trái sang phải nhớ giá nhỏ nhất đã gặp và lấy hiệu lớn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các giá 3 1 4 8 thì mua ở giá 1. Lập kết quả cho số lãi lớn nhất.",
  yeuCau: "Chọn một ngày mua và một ngày bán sau đó. Tìm lãi lớn nhất. Nếu không có lãi thì in 0.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngày (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — giá mỗi ngày (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n3 1 4 8\n", output: "7", explain: "Dữ liệu vào là 4 , 3 1 4 8. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
    { input: "5\n5 4 6 2 3\n", output: "2", explain: "Dữ liệu vào là 5 , 5 4 6 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let loi = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = a[0];
    loi = 0;
    i = 1;
    while ((i<n)) {
      if ((a[i]<m)) {
        m = a[i];
      } else if ((((a[i])-(m))>loi)) {
        loi = ((a[i])-(m));
      }
      i = ((i)+(1));
    }
    return loi;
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
  dapAn: { python: "def solve(n, a):\n    m = a[0]\n    loi = 0\n    i = 1\n    while i < n:\n        if a[i] < m:\n            m = a[i]\n        elif a[i] - m > loi:\n            loi = a[i] - m\n        i = i + 1\n    return loi\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Giữ giá mua nhỏ nhất và lãi lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "balo",
  cat: "thamlam",
  level: "nc",
  rank: 5,
  title: "BA LÔ",
  tep: "BALO",
  story: "Trên bàn ở gần cầu Rồng có một tờ giấy ghi quy tắc. chú Hải đọc to cho lớp 4/2 rồi cùng chọn đồ cho tổng khối lượng lớn nhất. Mỗi đồ lấy nhiều nhất một lần, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Chọn một số đồ sao cho tổng khối lượng không vượt k và tổng đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ sức chứa 10 và các đồ 6 5 5 thì chọn. Xác định giúp các bạn tổng khối lượng lớn nhất không vượt sức chứa.",
  yeuCau: "Chọn một số đồ, mỗi đồ nhiều nhất một lần, để tổng khối lượng lớn nhất và không vượt k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số đồ (2 ≤ n ≤ 20). Dòng 2 ghi số nguyên k — sức chứa (2 ≤ k ≤ 200). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — khối lượng từng đồ, cũng là giá trị (1 ≤ mỗi số ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 20; 2 ≤ k ≤ 200; 1 ≤ mỗi số ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 8; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 10; 60% số test còn lại ứng với 2 ≤ n ≤ 20; 2 ≤ k ≤ 200; 1 ≤ mỗi số ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 8; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 10", limit: {"nmin": 2, "nmax": 8, "kmin": 2, "kmax": 20, "amin": 1, "amax": 10} },
    { percent: 60, note: "2 ≤ n ≤ 20; 2 ≤ k ≤ 200; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 20, "kmin": 2, "kmax": 200, "amin": 1, "amax": 30} }
  ],
  examples: [
    { input: "3\n10\n6 5 5\n", output: "10", explain: "Dữ liệu vào là 3 , 10 , 6 5 5. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
    { input: "3\n7\n4 4 4\n", output: "4", explain: "Dữ liệu vào là 3 , 7 , 4 4 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let dp = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dp = [];
    i = 0;
    while ((i<=k)) {
      dp.push(0);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      j = k;
      while ((j>=a[i])) {
        if ((((dp[((j)-(a[i]))])+(a[i]))>dp[j])) {
          dp[j] = ((dp[((j)-(a[i]))])+(a[i]));
        }
        j = ((j)-(1));
      }
      i = ((i)+(1));
    }
    return dp[k];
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
  dapAn: { python: "def solve(n, k, a):\n    dp = []\n    i = 0\n    while i <= k:\n        dp.append(0)\n        i = i + 1\n    i = 0\n    while i < n:\n        j = k\n        while j >= a[i]:\n            if dp[j - a[i]] + a[i] > dp[j]:\n                dp[j] = dp[j - a[i]] + a[i]\n            j = j - 1\n        i = i + 1\n    return dp[k]\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Quy hoạch sức chứa từ lớn về nhỏ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nhabao",
  cat: "thamlam",
  level: "nc",
  rank: 6,
  title: "NHÀ KHÔNG KỀ",
  tep: "NHAKHONGKE",
  story: "Buổi sinh hoạt ở bãi biển Mỹ Khê vừa kết thúc. lớp 4/5 ở lại, nhờ bà Năm chọn các nhà không đứng kề để lấy. Không được chọn hai nhà đứng sát nhau, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với mỗi nhà so cách bỏ nhà đó và cách lấy nhà đó cộng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các nhà 4 1 3 8 thì chọn nhà 4 và nhà. Đưa ra tổng quả lớn nhất khi không chọn hai nhà kề nhau.",
  yeuCau: "Chọn một số nhà không có hai nhà nào đứng cạnh nhau sao cho tổng quả là lớn nhất.",
  inputSpec: "Dòng 1 ghi số nguyên n — số nhà (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — số quả ở từng nhà (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n4 1 3 8\n", output: "12", explain: "Dữ liệu vào là 4 , 4 1 3 8. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
    { input: "4\n5 2 2 9\n", output: "14", explain: "Dữ liệu vào là 4 , 5 2 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 14. Kết quả cần in là 14." },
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
  let x = 0;
  let y = 0;
  let i = 0;
  let z = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    x = a[0];
    y = a[0];
    if ((a[1]>y)) {
      y = a[1];
    }
    i = 2;
    while ((i<n)) {
      z = y;
      if ((((x)+(a[i]))>z)) {
        z = ((x)+(a[i]));
      }
      x = y;
      y = z;
      i = ((i)+(1));
    }
    return y;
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
  dapAn: { python: "def solve(n, a):\n    x = a[0]\n    y = a[0]\n    if a[1] > y:\n        y = a[1]\n    i = 2\n    while i < n:\n        z = y\n        if x + a[i] > z:\n            z = x + a[i]\n        x = y\n        y = z\n        i = i + 1\n    return y\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Giữ phương án tốt nhất cách một nhà và cách hai nhà.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongmin",
  cat: "luoi",
  level: "de",
  rank: 7,
  title: "TỔNG HÀNG NHỎ",
  tep: "TONGHANGNHO",
  story: "Gió nhẹ ngoài chợ Hàn buổi sớm. ông Bình trải các mảnh giấy xuống đất và lớp 5/1 cùng cộng số nhỏ nhất của từng hàng. Mỗi hàng chỉ góp đúng một số nhỏ, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Ở mỗi hàng tìm số nhỏ nhất rồi cộng các số nhỏ nhất đó lại, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ba hàng có số nhỏ nhất 1 3 và 2 thì tổng. Hãy tính tổng số nhỏ nhất của các hàng.",
  yeuCau: "Tìm số nhỏ nhất của mỗi hàng rồi tính tổng các số đó.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 50). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 50). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n2 4 1\n5 3 6\n4 2 8\n", output: "6", explain: "Dữ liệu vào là 3 , 3 , 2 4 1 , 5 3 6 , 4 2 8. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "3\n3\n3 1 4\n2 5 2\n6 4 1\n", output: "4", explain: "Dữ liệu vào là 3 , 3 , 3 1 4 , 2 5 2 , 6 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<r)) {
      m = g[i][0];
      j = 1;
      while ((j<c)) {
        if ((g[i][j]<m)) {
          m = g[i][j];
        }
        j = ((j)+(1));
      }
      s = ((s)+(m));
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
  dapAn: { python: "def solve(r, c, g):\n    s = 0\n    i = 0\n    while i < r:\n        m = g[i][0]\n        j = 1\n        while j < c:\n            if g[i][j] < m:\n                m = g[i][j]\n            j = j + 1\n        s = s + m\n        i = i + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng min của từng hàng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cotang",
  cat: "luoi",
  level: "de",
  rank: 8,
  title: "CỘT TĂNG",
  tep: "COTTANG",
  story: "Trong bảo tàng Điêu khắc Chăm, tiếng cười còn vang. cô Yến vỗ tay ra hiệu, lớp 5/2 bắt đầu đếm số cột tăng nghiêm từ trên xuống. Ô dưới phải lớn hơn ô ngay phía, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Xét từng cột nếu từ trên xuống mỗi ô đều lớn hơn ô ngay, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng ba hàng toàn 1 rồi 2 rồi 3 thì cả 3. Các bạn cần tìm số cột tăng nghiêm từ trên xuống.",
  yeuCau: "Đếm số cột mà từ trên xuống dưới mỗi ô đều lớn hơn ô ngay phía trên.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 50). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 50). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 1 1\n2 2 2\n3 3 3\n", output: "3", explain: "Dữ liệu vào là 3 , 3 , 1 1 1 , 2 2 2 , 3 3 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "3\n3\n1 2 3\n2 2 4\n3 1 5\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 2 2 4 , 3 1 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
      i = 1;
      while ((i<r)) {
        if ((g[i][j]<=g[((i)-(1))][j])) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    j = 0\n    while j < c:\n        ok = 1\n        i = 1\n        while i < r:\n            if g[i][j] <= g[i - 1][j]:\n                ok = 0\n            i = i + 1\n        d = d + ok\n        j = j + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm cột tăng nghiêm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hangkhong",
  cat: "luoi",
  level: "de",
  rank: 9,
  title: "HÀNG TRỐNG",
  tep: "HANGTRONG",
  story: "Thầy tổng phụ trách ghé bán đảo Sơn Trà đúng lúc lớp 5/3 đang rối. Thầy nhờ Minh xem có hàng nào toàn số 0 không. Chỉ cần một hàng toàn số 0, nên thầy viết to các mốc quan trọng lên bảng rồi mới để các bạn bắt đầu tính. Cộng các ô của từng hàng gặp hàng có tổng bằng 0 thì in YES, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hàng giữa toàn số 0 thì in YES. Cô nhờ cả lớp xác định YES nếu có một hàng toàn số 0, NO nếu không.",
  yeuCau: "Cho biết bảng có ít nhất một hàng toàn số 0 hay không.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 50). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 50). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 0 ≤ mỗi ô ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 5; 60% số test còn lại ứng với 2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 0 ≤ mỗi ô ≤ 100.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 5", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 5} },
    { percent: 60, note: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 0 ≤ mỗi ô ≤ 100", limit: {"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 0, "amax": 100} }
  ],
  examples: [
    { input: "3\n3\n1 2 0\n0 0 0\n3 1 2\n", output: "YES", explain: "Dữ liệu vào là 3 , 3 , 1 2 0 , 0 0 0 , 3 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n3\n1 0 2\n0 1 0\n4 0 1\n", output: "NO", explain: "Dữ liệu vào là 3 , 3 , 1 0 2 , 0 1 0 , 4 0 1. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let s = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<r)) {
      s = 0;
      j = 0;
      while ((j<c)) {
        s = ((s)+(g[i][j]));
        j = ((j)+(1));
      }
      if ((s===0)) {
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
  dapAn: { python: "def solve(r, c, g):\n    i = 0\n    while i < r:\n        s = 0\n        j = 0\n        while j < c:\n            s = s + g[i][j]\n            j = j + 1\n        if s == 0:\n            return True\n        i = i + 1\n    return False\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(r, c, g):\n    return False\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Hàng có tổng 0 thì YES.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "trenngang",
  cat: "luoi",
  level: "tb",
  rank: 7,
  title: "PHÍA TRÊN ĐƯỜNG CHÉO",
  tep: "TRENCHIEO",
  story: "Cuối buổi ở chân núi Ngũ Hành Sơn, tổ trực nhật còn một việc chưa xong. Lan ngồi xuống và cộng các ô nằm phía trên đường chéo. Ô trên đường chéo và ô phía dưới, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Với mỗi hàng chỉ cộng những ô có số cột lớn hơn số hàng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng 1 đến 9 thì các ô 2 3 và 6 cộng. In ra tổng các ô phía trên đường chéo chính.",
  yeuCau: "Tính tổng các ô có số cột lớn hơn số hàng. Hàng và cột đều đếm từ 0.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 50). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 50). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 0 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 0 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 15", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 15} },
    { percent: 60, note: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 0 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 0, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "11", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 11. Kết quả cần in là 11." },
    { input: "3\n3\n2 1 4\n0 3 1\n5 1 2\n", output: "6", explain: "Dữ liệu vào là 3 , 3 , 2 1 4 , 0 3 1 , 5 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
      j = ((i)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    s = 0\n    i = 0\n    while i < r:\n        j = i + 1\n        while j < c:\n            s = s + g[i][j]\n            j = j + 1\n        i = i + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng ô có cột lớn hơn hàng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lonmin",
  cat: "luoi",
  level: "tb",
  rank: 8,
  title: "NHỎ MÀ LỚN",
  tep: "NHOMAULON",
  story: "đội sao đỏ tổ chức trò chơi nhỏ tại công viên 29 tháng 3. Phần của Hà là tìm số lớn nhất trong các số nhỏ. Mỗi hàng chọn một số nhỏ nhất, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Tìm số nhỏ nhất của từng hàng sau đó lấy số lớn nhất, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ ba hàng có số nhỏ nhất 1 3 và 2 thì số. Giúp Hà tìm số lớn nhất trong các số nhỏ nhất theo hàng.",
  yeuCau: "Tìm số nhỏ nhất của mỗi hàng, rồi chọn số lớn nhất trong các số vừa tìm.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 50). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 50). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n2 4 1\n5 3 6\n4 2 8\n", output: "3", explain: "Dữ liệu vào là 3 , 3 , 2 4 1 , 5 3 6 , 4 2 8. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "3\n3\n5 5 5\n1 9 9\n4 4 2\n", output: "5", explain: "Dữ liệu vào là 3 , 3 , 5 5 5 , 1 9 9 , 4 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let ans = 0;
  let dau = 0;
  let i = 0;
  let m = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    ans = 0;
    dau = 1;
    i = 0;
    while ((i<r)) {
      m = g[i][0];
      j = 1;
      while ((j<c)) {
        if ((g[i][j]<m)) {
          m = g[i][j];
        }
        j = ((j)+(1));
      }
      if ((dau===1)) {
        ans = m;
        dau = 0;
      } else if ((m>ans)) {
        ans = m;
      }
      i = ((i)+(1));
    }
    return ans;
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
  dapAn: { python: "def solve(r, c, g):\n    ans = 0\n    dau = 1\n    i = 0\n    while i < r:\n        m = g[i][0]\n        j = 1\n        while j < c:\n            if g[i][j] < m:\n                m = g[i][j]\n            j = j + 1\n        if dau == 1:\n            ans = m\n            dau = 0\n        elif m > ans:\n            ans = m\n        i = i + 1\n    return ans\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Lấy max của các min theo hàng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doixungbang",
  cat: "luoi",
  level: "tb",
  rank: 9,
  title: "BẢNG ĐỐI QUA CHÉO",
  tep: "DXCHEO",
  story: "Một hộp đồ được chuyển tới nhà thiếu nhi quận. Khoa mở nắp, mời câu lạc bộ tin học cùng xem bảng có đối xứng qua đường chéo. Bảng không vuông thì kết luận NO, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Ô hàng i cột j phải bằng ô hàng j cột i với mọi cặp, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng có hàng 1 2 3 rồi 2 4 5 rồi 3. Cho biết YES nếu đối xứng qua đường chéo chính, NO nếu không.",
  yeuCau: "Cho biết bảng có đối xứng qua đường chéo chính hay không. Bảng không vuông thì in NO.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12; 60% số test còn lại ứng với 2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 12} },
    { percent: 60, note: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n2 4 5\n3 5 6\n", output: "YES", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 2 4 5 , 3 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n3\n1 2 3\n2 4 5\n3 9 6\n", output: "NO", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 2 4 5 , 3 9 6. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    if ((r!==c)) {
      return false;
    }
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((g[i][j]!==g[j][i])) {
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
  dapAn: { python: "def solve(r, c, g):\n    if r != c:\n        return False\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if g[i][j] != g[j][i]:\n                return False\n            j = j + 1\n        i = i + 1\n    return True\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(r, c, g):\n    return False\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So ô i j với ô j i.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demkhoi",
  cat: "luoi",
  level: "nc",
  rank: 5,
  title: "KHỐI HAI NHÂN HAI",
  tep: "KHOI22",
  story: "Trên sân khấu câu lạc bộ cờ vua, lớp 3/1 đang tập một tiết mục. My phụ trách đếm các khối vuông hai nhân hai cùng. Bốn ô của khối phải bằng nhau, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Xét mọi hình vuông hai hàng hai cột nếu cả bốn ô bằng nhau, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ góc trên trái toàn số 1 thì đếm được 1 khối. Viết kết quả của số khối hai nhân hai có bốn ô bằng nhau.",
  yeuCau: "Đếm số hình vuông 2 hàng 2 cột mà bốn ô bằng nhau.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 8; 60% số test còn lại ứng với 2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 8", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 8} },
    { percent: 60, note: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 1 2\n1 1 3\n4 5 6\n", output: "1", explain: "Dữ liệu vào là 3 , 3 , 1 1 2 , 1 1 3 , 4 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "3\n3\n2 2 2\n2 2 2\n7 1 1\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 2 2 2 , 2 2 2 , 7 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
    while ((((i)+(1))<r)) {
      j = 0;
      while ((((j)+(1))<c)) {
        if ((g[i][j]===g[i][((j)+(1))])) {
          if ((g[i][j]===g[((i)+(1))][j])) {
            if ((g[i][j]===g[((i)+(1))][((j)+(1))])) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i + 1 < r:\n        j = 0\n        while j + 1 < c:\n            if g[i][j] == g[i][j + 1]:\n                if g[i][j] == g[i + 1][j]:\n                    if g[i][j] == g[i + 1][j + 1]:\n                        d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Kiểm tra từng khối 2 nhân 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechban",
  cat: "luoi",
  level: "nc",
  rank: 6,
  title: "LỆCH HAI MÀU",
  tep: "LECHMAU",
  story: "Mưa lất phất ngoài cửa, lớp 3/4 ở lại phòng âm nhạc. Tuấn đề nghị cả lớp tính độ lệch giữa hai màu ô cờ. Ô có tổng hàng cộng cột chẵn thuộc, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Cộng riêng hai màu rồi lấy tổng lớn trừ tổng nhỏ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ bảng 1 đến 9 có hai màu 25 và 20 nên độ. Tìm giúp tổ hiệu hai tổng màu.",
  yeuCau: "Tô bảng như bàn cờ. Tính hiệu của tổng hai màu, lấy số lớn trừ số nhỏ.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 50). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 50). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "5", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "3\n3\n1 2 4\n3 3 1\n5 1 2\n", output: "8", explain: "Dữ liệu vào là 3 , 3 , 1 2 4 , 3 3 1 , 5 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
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
  let den = 0;
  let trang = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    den = 0;
    trang = 0;
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((((((i)+(j)))%(2))===0)) {
          den = ((den)+(g[i][j]));
        } else {
          trang = ((trang)+(g[i][j]));
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    if ((den>=trang)) {
      return ((den)-(trang));
    }
    return ((trang)-(den));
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
  dapAn: { python: "def solve(r, c, g):\n    den = 0\n    trang = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if (i + j) % 2 == 0:\n                den = den + g[i][j]\n            else:\n                trang = trang + g[i][j]\n            j = j + 1\n        i = i + 1\n    if den >= trang:\n        return den - trang\n    return trang - den\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng hai màu rồi lấy hiệu không âm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lonthuk",
  cat: "sapxep",
  level: "de",
  rank: 7,
  title: "LỚN THỨ K",
  tep: "LONTHUK",
  story: "Sáng thứ bảy, xưởng gấp giấy đông hơn thường lệ. An cùng lớp 4/2 đang tìm số lớn thứ k. Số lớn nhất là thứ 1 hôm nay, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đưa lần lượt các số lớn nhất lên phía trước đủ k số số đứng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 5 2 thì số lớn thứ 2 là 4. Báo lại cho cô số lớn thứ k.",
  yeuCau: "Tìm số lớn thứ k trong dãy. Số lớn nhất tính là thứ 1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi số nguyên k — thứ hạng cần lấy, tính từ 1 (1 ≤ k ≤ 300). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ k ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ k ≤ 12; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ k ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ k ≤ 12; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 12, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ k ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "kmin": 1, "kmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n2\n4 1 5 2\n", output: "4", explain: "Dữ liệu vào là 4 , 2 , 4 1 5 2. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "5\n3\n8 2 5 1 7\n", output: "5", explain: "Dữ liệu vào là 5 , 3 , 8 2 5 1 7. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  var n = rng.int(limit.nmin, limit.nmax);
  var kHi = n;
  if (kHi > limit.kmax) kHi = limit.kmax;
  var kLo = limit.kmin;
  if (kLo > kHi) kLo = kHi;
  var k = rng.int(kLo, kHi);
  var a = [];
  for (var i = 0; i < n; i++) a.push(rng.int(limit.amin, limit.amax));
  return { n: n, k: k, a: a };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax)) return false;
  if (!SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax)) return false;
  if (obj.k > obj.n) return false;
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<k)) {
      m = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((a[j]>a[m])) {
          m = j;
        }
        j = ((j)+(1));
      }
      tmp = a[i];
      a[i] = a[m];
      a[m] = tmp;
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
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < k:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] > a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    return a[k - 1]\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Đưa k số lớn lên đầu rồi lấy số thứ k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "danggiam",
  cat: "sapxep",
  level: "de",
  rank: 8,
  title: "DÃY GIẢM DẦN",
  tep: "DAYGIAM",
  story: "Nhân dịp Tết Trung thu, lớp 4/5 nhận một việc ở vườn cây của trường. Bạn Chi xung phong xem dãy có giảm dần hoặc đứng yên. Hai số bằng nhau vẫn được chấp nhận, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đi từ trái sang phải gặp số lớn hơn số ngay trước thì in NO, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 5 4 4 1 không có số nào lớn hơn số. Lập kết quả cho YES nếu dãy giảm dần hoặc bằng, NO nếu không.",
  yeuCau: "Cho biết mỗi số có nhỏ hơn hoặc bằng số đứng ngay trước nó hay không.",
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
    { input: "4\n5 4 4 1\n", output: "YES", explain: "Dữ liệu vào là 4 , 5 4 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n5 3 6\n", output: "NO", explain: "Dữ liệu vào là 3 , 5 3 6. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
      if ((a[i]>a[((i)-(1))])) {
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
  dapAn: { python: "def solve(n, a):\n    i = 1\n    while i < n:\n        if a[i] > a[i - 1]:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Gặp số lớn hơn số trước thì NO.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doihai",
  cat: "sapxep",
  level: "de",
  rank: 9,
  title: "ĐỔI HAI ĐẦU",
  tep: "DOIHAIDAU",
  story: "Sáng nay ao cá phía sau thoang thoảng mùi giấy mới. Đạt mở vở, cùng lớp 5/1 đổi chỗ số đầu và số cuối. Các số ở giữa giữ nguyên vị trí, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Hoán đổi phần tử đầu với phần tử cuối rồi in cả dãy, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 1 2 3 4 sau khi đổi thành 4 2 3. Xác định giúp các bạn dãy sau khi đổi hai đầu.",
  yeuCau: "Đổi chỗ phần tử đầu và phần tử cuối rồi in cả dãy.",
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
    { input: "4\n1 2 3 4\n", output: "4 2 3 1", explain: "Dữ liệu vào là 4 , 1 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4 2 3 1. Kết quả cần in là 4 2 3 1." },
    { input: "3\n5 1 8\n", output: "8 1 5", explain: "Dữ liệu vào là 3 , 5 1 8. Làm đúng quy tắc với dữ liệu đã cho thì được 8 1 5. Kết quả cần in là 8 1 5." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = a[0];
    a[0] = a[((n)-(1))];
    a[((n)-(1))] = t;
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
  dapAn: { python: "def solve(n, a):\n    t = a[0]\n    a[0] = a[n - 1]\n    a[n - 1] = t\n    return a\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Hoán đổi a[0] và a[n-1].",
  choAm: false
});

SoanDe.dangKyBai({
  id: "timduoi",
  cat: "sapxep",
  level: "tb",
  rank: 7,
  title: "VỊ TRÍ CHÈN",
  tep: "VITRICHEN",
  story: "Cô giáo kéo bảng ở khu trại hè và gọi Hương. lớp 5/2 im lặng để nghe cách tìm vị trí để đặt k vào dãy. Vị trí đếm từ 1 và có thể, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Xếp dãy tăng dần rồi tìm vị trí đầu tiên của số không nhỏ hơn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 3 xếp thành 1 3 4 số 3 đứng. Đưa ra vị trí chèn của k sau khi xếp tăng, đếm từ 1.",
  yeuCau: "Xếp dãy tăng dần rồi tìm vị trí đầu tiên để đặt k mà không phá thứ tự tăng. Vị trí đếm từ 1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi số nguyên k — số cần chèn (1 ≤ k ≤ 1000000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ k ≤ 1000000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "kmin": 1, "kmax": 30, "amin": 1, "amax": 20} },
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
  let i = 0;
  let m = 0;
  let j = 0;
  let tmp = 0;
  let lo = 0;
  let hi = 0;
  let mid = 0;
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
    hi = n;
    while ((lo<hi)) {
      mid = Math.floor((((lo)+(hi)))/(2));
      if ((a[mid]<k)) {
        lo = ((mid)+(1));
      } else {
        hi = mid;
      }
    }
    return ((lo)+(1));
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
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    lo = 0\n    hi = n\n    while lo < hi:\n        mid = (lo + hi) // 2\n        if a[mid] < k:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo + 1\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Sắp tăng rồi tìm cận dưới.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "khoangmax",
  cat: "sapxep",
  level: "tb",
  rank: 8,
  title: "KHOẢNG CÁCH LỚN",
  tep: "KHOANGMAX",
  story: "Sau tiết chào cờ, lớp 5/3 kéo ra xe buýt đưa đón. Nam cầm phấn, bắt đầu tìm khoảng cách lớn nhất giữa hai số. Phải xếp tăng dần trước rồi mới xét, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xếp các số tăng dần rồi lấy hiệu lớn nhất của hai số đứng liền, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các số 1 10 3 xếp thành 1 3 10 khoảng lớn. Hãy tính hiệu lớn nhất của hai số kề sau khi xếp tăng.",
  yeuCau: "Xếp dãy tăng dần rồi tìm hiệu lớn nhất của hai số đứng cạnh nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n1 10 3\n", output: "7", explain: "Dữ liệu vào là 3 , 1 10 3. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
    { input: "4\n8 1 2 4\n", output: "4", explain: "Dữ liệu vào là 4 , 8 1 2 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let g = 0;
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
    m = 0;
    i = 1;
    while ((i<n)) {
      g = ((a[i])-(a[((i)-(1))]));
      if ((g>m)) {
        m = g;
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    m = 0\n    i = 1\n    while i < n:\n        g = a[i] - a[i - 1]\n        if g > m:\n            m = g\n        i = i + 1\n    return m\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Sắp tăng rồi lấy khoảng kề lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demsai",
  cat: "sapxep",
  level: "tb",
  rank: 9,
  title: "SAI CHỖ",
  tep: "SAICHO",
  story: "Vy đến phòng tập nấu ăn từ sớm, xếp sẵn đồ dùng. Khi tổ trực nhật vào đủ, cả nhóm đếm ô không đúng số thứ tự. Vị trí đầu phải mang số 1, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Ô thứ i tính từ 1 phải mang đúng số i ô nào khác, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 1 3 2 có hai ô sai là ô 2. Các bạn cần tìm số ô không mang đúng số thứ tự.",
  yeuCau: "Vị trí 1 cần số 1, vị trí 2 cần số 2, cứ thế. Đếm số vị trí đang để sai số.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n1 3 2\n", output: "2", explain: "Dữ liệu vào là 3 , 1 3 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n2 1 4 3\n", output: "4", explain: "Dữ liệu vào là 4 , 2 1 4 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
      if ((a[i]!==((i)+(1)))) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] != i + 1:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đếm a[i] khác i cộng 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chantruoc",
  cat: "sapxep",
  level: "nc",
  rank: 5,
  title: "CHẴN ĐỨNG TRƯỚC",
  tep: "CHANTRUOC",
  story: "Trên bàn ở hội chợ sách có một tờ giấy ghi quy tắc. Phong đọc to cho đội sao đỏ rồi cùng đưa các số chẵn lên trước các số. Trong nhóm chẵn và nhóm lẻ vẫn giữ, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Lấy hết số chẵn theo thứ tự cũ rồi lấy hết số lẻ theo thứ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 4 trở thành 2 4 1 3. Cô nhờ cả lớp xác định dãy sau khi các số chẵn đứng trước.",
  yeuCau: "Đưa mọi số chẵn lên trước mọi số lẻ. Trong mỗi nhóm, giữ nguyên thứ tự cũ.",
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
    { input: "4\n1 2 3 4\n", output: "2 4 1 3", explain: "Dữ liệu vào là 4 , 1 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2 4 1 3. Kết quả cần in là 2 4 1 3." },
    { input: "4\n5 1 8 2\n", output: "8 2 5 1", explain: "Dữ liệu vào là 4 , 5 1 8 2. Làm đúng quy tắc với dữ liệu đã cho thì được 8 2 5 1. Kết quả cần in là 8 2 5 1." },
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
    i = 0;
    while ((i<n)) {
      if ((((a[i])%(2))===0)) {
        b.push(a[i]);
      }
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      if ((((a[i])%(2))!==0)) {
        b.push(a[i]);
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        if a[i] % 2 == 0:\n            b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        if a[i] % 2 != 0:\n            b.append(a[i])\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Gom số chẵn trước rồi gom số lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giatrihh",
  cat: "sapxep",
  level: "nc",
  rank: 6,
  title: "SỐ HAY GẶP",
  tep: "SOHAYGAP",
  story: "Buổi sinh hoạt ở sân hội khỏe vừa kết thúc. câu lạc bộ tin học ở lại, nhờ Quỳnh tìm số xuất hiện nhiều lần nhất. Nếu hai số cùng số lần thì giữ, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Xếp tăng dần để các số giống nhau đứng liền rồi chọn số có cụm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 4 2 2 2 thì số 2 xuất hiện nhiều. In ra số xuất hiện nhiều lần nhất.",
  yeuCau: "Tìm giá trị xuất hiện nhiều lần nhất. Nếu hòa thì chọn giá trị nhỏ hơn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 15; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 15", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n4 4 2 2 2\n", output: "2", explain: "Dữ liệu vào là 5 , 4 4 2 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n3 3 3 1 1\n", output: "3", explain: "Dữ liệu vào là 5 , 3 3 3 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let dai = 0;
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
    best = a[0];
    dai = 1;
    m = 1;
    i = 1;
    while ((i<n)) {
      if ((a[i]===a[((i)-(1))])) {
        dai = ((dai)+(1));
        if ((dai>m)) {
          m = dai;
          best = a[i];
        }
      } else {
        dai = 1;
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[m]:\n                m = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[m]\n        a[m] = tmp\n        i = i + 1\n    best = a[0]\n    dai = 1\n    m = 1\n    i = 1\n    while i < n:\n        if a[i] == a[i - 1]:\n            dai = dai + 1\n            if dai > m:\n                m = dai\n                best = a[i]\n        else:\n            dai = 1\n        i = i + 1\n    return best\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Sắp tăng rồi lấy cụm bằng nhau dài nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hangdoc",
  cat: "trochoi",
  level: "de",
  rank: 7,
  title: "BA Ô CỘT",
  tep: "BAOCOT",
  story: "Gió nhẹ ngoài lễ khai giảng. Bảo trải các mảnh giấy xuống đất và lớp 3/1 cùng đếm các bộ ba ô tô đứng liền. Ba ô phải là số 1 và đứng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Ở mỗi cột xét từng chỗ có đủ ba hàng phía dưới nếu cả ba, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ cột toàn 1 ở ba ô đầu và cột bốn số 1. Giúp Bảo tìm số bộ ba ô 1 đứng liền theo cột.",
  yeuCau: "Đếm số bộ ba ô liên tiếp theo chiều dọc mà cả ba ô đều bằng 1.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 30). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 20). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô, 1 là ô được tô (0 ≤ mỗi số ≤ 1).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 30; 1 ≤ c ≤ 20; 0 ≤ mỗi ô ≤ 1.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 8; 1 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1; 60% số test còn lại ứng với 2 ≤ r ≤ 30; 1 ≤ c ≤ 20; 0 ≤ mỗi ô ≤ 1.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 8; 1 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 8, "cmin": 1, "cmax": 6, "amin": 0, "amax": 1} },
    { percent: 60, note: "2 ≤ r ≤ 30; 1 ≤ c ≤ 20; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 30, "cmin": 1, "cmax": 20, "amin": 0, "amax": 1} }
  ],
  examples: [
    { input: "4\n3\n1 1 0\n1 1 0\n1 1 0\n0 1 0\n", output: "3", explain: "Dữ liệu vào là 4 , 3 , 1 1 0 , 1 1 0 , 1 1 0 , 0 1 0. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n2\n1 0\n1 1\n1 1\n0 1\n", output: "2", explain: "Dữ liệu vào là 4 , 2 , 1 0 , 1 1 , 1 1 , 0 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    j = 0;
    while ((j<c)) {
      i = 0;
      while ((((i)+(2))<r)) {
        if ((g[i][j]===1)) {
          if ((g[((i)+(1))][j]===1)) {
            if ((g[((i)+(2))][j]===1)) {
              d = ((d)+(1));
            }
          }
        }
        i = ((i)+(1));
      }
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    j = 0\n    while j < c:\n        i = 0\n        while i + 2 < r:\n            if g[i][j] == 1:\n                if g[i + 1][j] == 1:\n                    if g[i + 2][j] == 1:\n                        d = d + 1\n            i = i + 1\n        j = j + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm bộ ba số 1 theo từng cột.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "seridau",
  cat: "trochoi",
  level: "de",
  rank: 8,
  title: "ĐẤU CẢ CHUỖI",
  tep: "SERIDAU",
  story: "Trong đêm Trung thu xóm, tiếng cười còn vang. Trang vỗ tay ra hiệu, lớp 3/4 bắt đầu chấm cả chuỗi oẳn tù tì. b thắng o hôm nay của lớp, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. So lần lượt từng cặp lá cùng vị trí cho đến hết xâu ngắn hơn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bok gặp okk thì A thắng hai ván đầu và hòa ván. Cho biết số ván A thắng và số ván B thắng.",
  yeuCau: "So từng cặp lá. b thắng o, o thắng k, k thắng b. In số ván A thắng và số ván B thắng.",
  inputSpec: "Dòng 1 ghi xâu thứ nhất — các lá của bạn A (độ dài từ 2 đến 8). Dòng 2 ghi xâu thứ hai — các lá của bạn B (độ dài từ 2 đến 8).",
  outputSpec: "In ra hai số trên một dòng: số ván bạn A thắng và số ván bạn B thắng.",
  gioiHan: "xâu thứ nhất dài 2 đến 8; xâu thứ hai dài 2 đến 8.",
  rangBuoc: "Có 40% số test ứng với xâu thứ nhất dài 2 đến 6; xâu thứ hai dài 2 đến 6; 60% số test còn lại ứng với xâu thứ nhất dài 2 đến 8; xâu thứ hai dài 2 đến 8.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "xâu thứ nhất dài 2 đến 6; xâu thứ hai dài 2 đến 6", limit: {"lmin": 2, "lmax": 6, "l2min": 2, "l2max": 6} },
    { percent: 60, note: "xâu thứ nhất dài 2 đến 8; xâu thứ hai dài 2 đến 8", limit: {"lmin": 2, "lmax": 8, "l2min": 2, "l2max": 8} }
  ],
  examples: [
    { input: "bok\nokk\n", output: "2 0", explain: "Dữ liệu vào là bok , okk. Làm đúng quy tắc với dữ liệu đã cho thì được 2 0. Kết quả cần in là 2 0." },
    { input: "kbk\noob\n", output: "2 1", explain: "Dữ liệu vào là kbk , oob. Làm đúng quy tắc với dữ liệu đã cho thì được 2 1. Kết quả cần in là 2 1." },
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
  let n = 0;
  let A = 0;
  let B = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    n = (s).length;
    if (((t).length<n)) {
      n = (t).length;
    }
    A = 0;
    B = 0;
    i = 0;
    while ((i<n)) {
      if ((((s[i]==="b")) && ((t[i]==="o")))) {
        A = ((A)+(1));
      }
      if ((((s[i]==="o")) && ((t[i]==="k")))) {
        A = ((A)+(1));
      }
      if ((((s[i]==="k")) && ((t[i]==="b")))) {
        A = ((A)+(1));
      }
      if ((((t[i]==="b")) && ((s[i]==="o")))) {
        B = ((B)+(1));
      }
      if ((((t[i]==="o")) && ((s[i]==="k")))) {
        B = ((B)+(1));
      }
      if ((((t[i]==="k")) && ((s[i]==="b")))) {
        B = ((B)+(1));
      }
      i = ((i)+(1));
    }
    return [A,B];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ s: "b".repeat(limit.lmin), t: "b".repeat(limit.l2min) }, { s: "b".repeat(limit.lmax), t: "b".repeat(limit.l2max) }];
},
  dapAn: { python: "def solve(s, t):\n    n = len(s)\n    if len(t) < n:\n        n = len(t)\n    A = 0\n    B = 0\n    i = 0\n    while i < n:\n        if s[i] == 'b' and t[i] == 'o':\n            A = A + 1\n        if s[i] == 'o' and t[i] == 'k':\n            A = A + 1\n        if s[i] == 'k' and t[i] == 'b':\n            A = A + 1\n        if t[i] == 'b' and s[i] == 'o':\n            B = B + 1\n        if t[i] == 'o' and s[i] == 'k':\n            B = B + 1\n        if t[i] == 'k' and s[i] == 'b':\n            B = B + 1\n        i = i + 1\n    return (A, B)\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(*ket)" },
  starter: "def solve(s, t):\n    return [0]\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(*ket)",
  idea: "Đếm thắng của từng bên theo từng vị trí.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buochai",
  cat: "trochoi",
  level: "de",
  rank: 9,
  title: "BƯỚC HAI",
  tep: "BUOCHAI",
  story: "Thầy tổng phụ trách ghé nhà văn hóa phường đúng lúc lớp 4/2 đang rối. Thầy nhờ Huy đếm số bước để đi hết n ô. Mỗi bước thường đi 2 ô hôm nay, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Còn hơn 1 ô thì bớt 2 và đếm một bước nếu còn đúng 1, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ đi 7 ô thì hết 4 bước. Viết kết quả của số bước ít nhất.",
  yeuCau: "Mỗi bước đi được 2 ô, riêng ô cuối nếu còn lẻ thì đi một bước riêng. Đếm số bước để đi hết n ô.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số ô cần đi (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40", limit: {"nmin": 2, "nmax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "7\n", output: "4", explain: "Dữ liệu vào là 7. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "6\n", output: "3", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      n = ((n)-(2));
      d = ((d)+(1));
    }
    if ((n===1)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    while n > 1:\n        n = n - 2\n        d = d + 1\n    if n == 1:\n        d = d + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Trừ 2 cho đến khi còn 0 hoặc 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "sobuoc",
  cat: "trochoi",
  level: "tb",
  rank: 7,
  title: "CÁCH LÊN BẬC",
  tep: "CACHLEN",
  story: "Cuối buổi ở hiệu sách trên đường Hà Huy Tập, lớp 4/5 còn một việc chưa xong. Ngọc ngồi xuống và đếm số cách lên hết cầu thang. Mỗi bước được leo 1 bậc hoặc 2, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Muốn tới bậc n thì bước cuối đến từ bậc n trừ 1 hoặc bậc, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ lên 6 bậc thì có 13 cách. Tìm giúp tổ số cách lên hết n bậc.",
  yeuCau: "Mỗi bước leo 1 hoặc 2 bậc. Đếm số cách khác nhau để lên đúng n bậc.",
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
    { input: "6\n", output: "13", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
    { input: "8\n", output: "34", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 34. Kết quả cần in là 34." },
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
  let b = 0;
  let i = 0;
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = 1;
    b = 1;
    i = 2;
    while ((i<=n)) {
      c = ((a)+(b));
      a = b;
      b = c;
      i = ((i)+(1));
    }
    return b;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    a = 1\n    b = 1\n    i = 2\n    while i <= n:\n        c = a + b\n        a = b\n        b = c\n        i = i + 1\n    return b\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng số cách của hai bậc liền trước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "botcp",
  cat: "trochoi",
  level: "tb",
  rank: 8,
  title: "BỚT CHÍNH PHƯƠNG",
  tep: "BOTCP",
  story: "lớp 5/1 tổ chức trò chơi nhỏ tại tiệm bánh gần trường. Phần của Long là đếm số lần bớt ít nhất để hết. Mỗi lần được bớt một số chính phương, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Với mỗi số viên thử bớt một số chính phương và giữ số lần nhỏ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 13 viên bớt 4 rồi bớt 9 thì hết sau 2 lần. Báo lại cho cô số lần bớt ít nhất.",
  yeuCau: "Mỗi lần bớt một số chính phương. Tìm số lần ít nhất để từ n viên về 0.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số viên lúc đầu (2 ≤ n ≤ 20000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 20000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40", limit: {"nmin": 2, "nmax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 20000", limit: {"nmin": 2, "nmax": 20000} }
  ],
  examples: [
    { input: "13\n", output: "2", explain: "Dữ liệu vào là 13. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "12\n", output: "3", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let dp = 0;
  let i = 0;
  let k = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dp = [];
    i = 0;
    while ((i<=n)) {
      dp.push(i);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<=n)) {
      k = 1;
      while ((((k)*(k))<=i)) {
        if ((((dp[((i)-(((k)*(k))))])+(1))<dp[i])) {
          dp[i] = ((dp[((i)-(((k)*(k))))])+(1));
        }
        k = ((k)+(1));
      }
      i = ((i)+(1));
    }
    return dp[n];
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    dp = []\n    i = 0\n    while i <= n:\n        dp.append(i)\n        i = i + 1\n    i = 0\n    while i <= n:\n        k = 1\n        while k * k <= i:\n            if dp[i - k * k] + 1 < dp[i]:\n                dp[i] = dp[i - k * k] + 1\n            k = k + 1\n        i = i + 1\n    return dp[n]\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Giữ số lần nhỏ nhất sau mỗi lần bớt một số chính phương.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "haixucxac",
  cat: "trochoi",
  level: "tb",
  rank: 9,
  title: "HAI XÚC XẮC",
  tep: "HAIXUCXAC",
  story: "Một hộp đồ được chuyển tới bưu điện nhỏ. Mai mở nắp, mời lớp 5/2 cùng đếm số cách hai xúc xắc ra đúng. Mỗi xúc xắc có mặt từ 1, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Chọn mặt xúc xắc thứ nhất từ 1 đến 6 nếu mặt còn lại cũng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ tổng 7 có 6 cách tổng 10 có 3 cách. Lập kết quả cho số cách gieo được tổng s.",
  yeuCau: "Đếm số cách hai xúc xắc, mỗi xúc xắc từ 1 đến 6, có tổng bằng s.",
  inputSpec: "Dòng duy nhất ghi số nguyên s — tổng hai mặt cần đạt (2 ≤ s ≤ 12).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ s ≤ 12.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ s ≤ 8; 60% số test còn lại ứng với 2 ≤ s ≤ 12.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ s ≤ 8", limit: {"smin": 2, "smax": 8} },
    { percent: 60, note: "2 ≤ s ≤ 12", limit: {"smin": 2, "smax": 12} }
  ],
  examples: [
    { input: "7\n", output: "6", explain: "Dữ liệu vào là 7. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "10\n", output: "3", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
  ],
  gen: function (rng, limit) {
  return {
    s: rng.int(limit.smin, limit.smax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.s, limit.smin, limit.smax);
},
  format: function (obj) {
  return String(obj.s);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    s: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const s = o.s;
  let d = 0;
  let a = 0;
  let b = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    a = 1;
    while ((a<=6)) {
      b = ((s)-(a));
      if ((b>=1)) {
        if ((b<=6)) {
          d = ((d)+(1));
        }
      }
      a = ((a)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: limit.smin }, { s: limit.smax }];
},
  dapAn: { python: "def solve(s):\n    d = 0\n    a = 1\n    while a <= 6:\n        b = s - a\n        if b >= 1:\n            if b <= 6:\n                d = d + 1\n        a = a + 1\n    return d\n\ns = int(input())\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = int(input())\nprint(solve(s))",
  idea: "Thử mặt thứ nhất rồi kiểm tra mặt còn lại.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "duongdi",
  cat: "trochoi",
  level: "nc",
  rank: 5,
  title: "ĐƯỜNG TRÊN LƯỚI",
  tep: "DUONGDI",
  story: "Trên sân khấu phòng y tế học đường, lớp 5/3 đang tập một tiết mục. Khôi phụ trách đếm số đường đi từ ô trên trái. Mỗi bước chỉ được đi sang phải hoặc, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Ô đầu có một cách đứng yên mỗi ô khác bằng số cách, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ lưới 3 hàng 3 cột có 6 đường. Xác định giúp các bạn số đường đi khác nhau.",
  yeuCau: "Từ ô góc trên bên trái, mỗi bước chỉ sang phải hoặc xuống dưới. Đếm số cách tới ô góc dưới bên phải.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 10). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 10).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 10; 1 ≤ c ≤ 10.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 60% số test còn lại ứng với 1 ≤ r ≤ 10; 1 ≤ c ≤ 10.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 1 ≤ c ≤ 6", limit: {"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6} },
    { percent: 60, note: "1 ≤ r ≤ 10; 1 ≤ c ≤ 10", limit: {"rmin": 1, "rmax": 10, "cmin": 1, "cmax": 10} }
  ],
  examples: [
    { input: "3\n3\n", output: "6", explain: "Dữ liệu vào là 3 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "3\n4\n", output: "10", explain: "Dữ liệu vào là 3 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
  ],
  gen: function (rng, limit) {
  return {
    r: rng.int(limit.rmin, limit.rmax),
    c: rng.int(limit.cmin, limit.cmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.r, limit.rmin, limit.rmax) && SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax);
},
  format: function (obj) {
  return String(obj.r) + "\n" + String(obj.c);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    r: parseInt(lines[0], 10),
    c: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const r = o.r;
  const c = o.c;
  let dp = 0;
  let i = 0;
  let row = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dp = [];
    i = 0;
    while ((i<r)) {
      row = [];
      j = 0;
      while ((j<c)) {
        row.push(0);
        j = ((j)+(1));
      }
      dp.push(row);
      i = ((i)+(1));
    }
    dp[0][0] = 1;
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((((i===0)) && ((j===0)))) {
          j = ((j)+(1));
          continue;
        }
        if ((i>0)) {
          dp[i][j] = ((dp[i][j])+(dp[((i)-(1))][j]));
        }
        if ((j>0)) {
          dp[i][j] = ((dp[i][j])+(dp[i][((j)-(1))]));
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return dp[((r)-(1))][((c)-(1))];
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ r: limit.rmin, c: limit.cmin }, { r: limit.rmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(r, c):\n    dp = []\n    i = 0\n    while i < r:\n        row = []\n        j = 0\n        while j < c:\n            row.append(0)\n            j = j + 1\n        dp.append(row)\n        i = i + 1\n    dp[0][0] = 1\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if i == 0 and j == 0:\n                j = j + 1\n                continue\n            if i > 0:\n                dp[i][j] = dp[i][j] + dp[i - 1][j]\n            if j > 0:\n                dp[i][j] = dp[i][j] + dp[i][j - 1]\n            j = j + 1\n        i = i + 1\n    return dp[r - 1][c - 1]\n\nr = int(input())\nc = int(input())\nprint(solve(r, c))" },
  starter: "def solve(r, c):\n    return 0\n\nr = int(input())\nc = int(input())\nprint(solve(r, c))",
  idea: "Cộng số đường từ ô trên và ô trái.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "botchuso",
  cat: "trochoi",
  level: "nc",
  rank: 6,
  title: "BỚT CHỮ SỐ LỚN",
  tep: "BOTCHUSO",
  story: "Mưa lất phất ngoài cửa, tổ trực nhật ở lại vườn rau của lớp. Na đề nghị cả lớp đếm số lần bớt chữ số lớn nhất. Mỗi lần nhìn các chữ số của số, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Tìm chữ số lớn nhất của n rồi trừ đi đếm số lần, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 27 bớt 7 còn 20 bớt 2 còn 18 rồi lần lượt. Đưa ra số lần bớt.",
  yeuCau: "Mỗi lần trừ đi chữ số lớn nhất của số hiện tại. Đếm số lần để số về 0.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số lúc đầu (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 80; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 80", limit: {"nmin": 2, "nmax": 80} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "27\n", output: "5", explain: "Dữ liệu vào là 27. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "10\n", output: "2", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let m = 0;
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((n>0)) {
      m = 0;
      x = n;
      while ((x>0)) {
        if ((((x)%(10))>m)) {
          m = ((x)%(10));
        }
        x = Math.floor((x)/(10));
      }
      n = ((n)-(m));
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
  dapAn: { python: "def solve(n):\n    d = 0\n    while n > 0:\n        m = 0\n        x = n\n        while x > 0:\n            if x % 10 > m:\n                m = x % 10\n            x = x // 10\n        n = n - m\n        d = d + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Trừ chữ số lớn nhất cho đến khi về 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechcs",
  cat: "sohoc",
  level: "de",
  rank: 10,
  title: "CHỮ LỚN VÀ NHỎ",
  tep: "LECHCS",
  story: "Chiều thứ sáu, bãi biển Xuân Thiều đông hơn thường lệ. Dũng cùng đội sao đỏ đang tìm chữ số lớn nhất và nhỏ nhất. Phiếu chỉ ghi một số tự nhiên n, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Xét lần lượt từng chữ số nhớ chữ lớn nhất và chữ nhỏ nhất, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 3142 có chữ lớn nhất là 4 và chữ nhỏ nhất. Hãy tính chữ số lớn nhất và chữ số nhỏ nhất của n.",
  yeuCau: "Tìm chữ số lớn nhất và chữ số nhỏ nhất của n, in trên một dòng.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra hai số trên một dòng: chữ số lớn nhất rồi chữ số nhỏ nhất.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "3142\n", output: "4 1", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 4 1. Kết quả cần in là 4 1." },
    { input: "5826\n", output: "8 2", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 8 2. Kết quả cần in là 8 2." },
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
  let lo = 0;
  let hi = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    lo = ((n)%(10));
    hi = ((n)%(10));
    while ((n>0)) {
      d = ((n)%(10));
      if ((d<lo)) {
        lo = d;
      }
      if ((d>hi)) {
        hi = d;
      }
      n = Math.floor((n)/(10));
    }
    return [hi,lo];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    lo = n % 10\n    hi = n % 10\n    while n > 0:\n        d = n % 10\n        if d < lo:\n            lo = d\n        if d > hi:\n            hi = d\n        n = n // 10\n    return (hi, lo)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Một lượt lấy max và min các chữ số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demchancs",
  cat: "sohoc",
  level: "de",
  rank: 11,
  title: "ĐẾM CHỮ CHẴN",
  tep: "DEMCHANCS",
  story: "Nhân dịp buổi tổng kết tháng, câu lạc bộ tin học nhận một việc ở đồi thông Hòa Bắc. Bạn Thảo xung phong đếm có bao nhiêu chữ số chẵn. Chữ số chẵn là chữ số trừ 2, nên cô kể chậm lại từ đầu để những bạn vừa chạy vào lớp vẫn nắm được việc. Lấy từng chữ số cứ còn lớn hơn 1 thì trừ 2 nếu về đúng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 3142 có hai chữ chẵn là 4 và 2. Các bạn cần tìm số lượng chữ số chẵn trong n.",
  yeuCau: "Đếm số chữ số chẵn có trong n.",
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
    { input: "3142\n", output: "2", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5826\n", output: "3", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let dem = 0;
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dem = 0;
    while ((n>0)) {
      c = ((n)%(10));
      n = Math.floor((n)/(10));
      while ((c>1)) {
        c = ((c)-(2));
      }
      if ((c===0)) {
        dem = ((dem)+(1));
      }
    }
    return dem;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    dem = 0\n    while n > 0:\n        c = n % 10\n        n = n // 10\n        while c > 1:\n            c = c - 2\n        if c == 0:\n            dem = dem + 1\n    return dem\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Trừ 2 đến khi còn 0 hoặc 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tichle",
  cat: "sohoc",
  level: "de",
  rank: 12,
  title: "TÍCH CHỮ LẺ",
  tep: "TICHLE",
  story: "Sáng nay làng gốm Non Nước thoang thoảng mùi giấy mới. Phúc mở vở, cùng lớp 3/1 nhân các chữ số lẻ với nhau. Chỉ những chữ số lẻ mới được đưa, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Đi từ chữ số cuối gặp chữ lẻ thì nhân vào tích nếu không, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 1358 có các chữ lẻ 1 3 và 5 tích. Cô nhờ cả lớp xác định tích các chữ số lẻ của n.",
  yeuCau: "Tính tích các chữ số lẻ của n. Nếu n không có chữ số lẻ thì in 0.",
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
    { input: "1358\n", output: "15", explain: "Dữ liệu vào là 1358. Làm đúng quy tắc với dữ liệu đã cho thì được 15. Kết quả cần in là 15." },
    { input: "2469\n", output: "9", explain: "Dữ liệu vào là 2469. Làm đúng quy tắc với dữ liệu đã cho thì được 9. Kết quả cần in là 9." },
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
  let co = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 1;
    co = 0;
    while ((n>0)) {
      d = ((n)%(10));
      if ((((d)%(2))===1)) {
        t = ((t)*(d));
        co = 1;
      }
      n = Math.floor((n)/(10));
    }
    if ((co===0)) {
      return 0;
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    t = 1\n    co = 0\n    while n > 0:\n        d = n % 10\n        if d % 2 == 1:\n            t = t * d\n            co = 1\n        n = n // 10\n    if co == 0:\n        return 0\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Nhân các chữ lẻ, không có thì 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daucach",
  cat: "sohoc",
  level: "tb",
  rank: 10,
  title: "ĐẦU CÁCH CUỐI",
  tep: "DAUCACH",
  story: "Cô giáo kéo bảng ở xưởng đèn lồng và gọi Giang. lớp 3/4 im lặng để nghe cách tính độ chênh chữ số đầu và cuối. Chữ số đầu là chữ bên trái, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Giữ chữ số cuối bỏ dần các chữ bên phải cho đến khi còn, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 582 có chữ đầu 5 và chữ cuối 2 hiệu. In ra hiệu của chữ số đầu và chữ số cuối.",
  yeuCau: "Tính hiệu giữa chữ số đầu và chữ số cuối của n, lấy số lớn trừ số nhỏ.",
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
    { input: "582\n", output: "3", explain: "Dữ liệu vào là 582. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "1749\n", output: "8", explain: "Dữ liệu vào là 1749. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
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
  let cuoi = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    cuoi = ((n)%(10));
    while ((n>=10)) {
      n = Math.floor((n)/(10));
    }
    if ((n>cuoi)) {
      return ((n)-(cuoi));
    }
    return ((cuoi)-(n));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    cuoi = n % 10\n    while n >= 10:\n        n = n // 10\n    if n > cuoi:\n        return n - cuoi\n    return cuoi - n\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Lấy chữ cuối, rút chữ đầu, trả trị tuyệt đối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demntcs",
  cat: "sohoc",
  level: "tb",
  rank: 11,
  title: "CHỮ SỐ NGUYÊN TỐ",
  tep: "DEMNTCS",
  story: "Sau tiết chào cờ, lớp 4/2 kéo ra sân cầu lông. Hiếu cầm phấn, bắt đầu đếm các chữ số 2 3 5. Trong các chữ số hôm nay của lớp, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Lấy từng chữ số nếu chữ đó là 2 hoặc 3 hoặc 5 hoặc 7, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 2357 có đủ bốn chữ nguyên tố. Giúp Hiếu tìm số lượng chữ số nguyên tố trong n.",
  yeuCau: "Đếm số lần các chữ số 2, 3, 5, 7 xuất hiện trong n.",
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
    { input: "2357\n", output: "4", explain: "Dữ liệu vào là 2357. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "1234\n", output: "2", explain: "Dữ liệu vào là 1234. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((n>0)) {
      c = ((n)%(10));
      if ((c===2)) {
        d = ((d)+(1));
      } else if ((c===3)) {
        d = ((d)+(1));
      } else if ((c===5)) {
        d = ((d)+(1));
      } else if ((c===7)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    while n > 0:\n        c = n % 10\n        if c == 2:\n            d = d + 1\n        elif c == 3:\n            d = d + 1\n        elif c == 5:\n            d = d + 1\n        elif c == 7:\n            d = d + 1\n        n = n // 10\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm chữ thuộc 2, 3, 5, 7.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lapdigit",
  cat: "sohoc",
  level: "tb",
  rank: 12,
  title: "HAI CHỮ LIỀN",
  tep: "LAPDIGIT",
  story: "Ly đến bể bơi thiếu nhi từ sớm, xếp sẵn đồ dùng. Khi lớp 4/5 vào đủ, cả nhóm xem có hai chữ số giống nhau đứng. Hai chữ đứng cạnh nhau trong cách viết, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. So từng chữ số với chữ đứng ngay bên phải nó nếu có một cặp, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 1223 có hai chữ 2 đứng liền nên in YES. Cho biết YES nếu có hai chữ số giống nhau đứng liền, NO nếu không.",
  yeuCau: "Cho biết trong cách viết của n có hai chữ số giống nhau đứng cạnh nhau hay không.",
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
    { input: "1223\n", output: "YES", explain: "Dữ liệu vào là 1223. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "1234\n", output: "NO", explain: "Dữ liệu vào là 1234. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let truoc = 0;
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    truoc = ((n)%(10));
    n = Math.floor((n)/(10));
    while ((n>0)) {
      c = ((n)%(10));
      if ((c===truoc)) {
        return true;
      }
      truoc = c;
      n = Math.floor((n)/(10));
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    truoc = n % 10\n    n = n // 10\n    while n > 0:\n        c = n % 10\n        if c == truoc:\n            return True\n        truoc = c\n        n = n // 10\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So chữ số kề nhau từ phải sang trái.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bpcs",
  cat: "sohoc",
  level: "nc",
  rank: 7,
  title: "BÌNH PHƯƠNG LẶP",
  tep: "BPCS",
  story: "Trên bàn ở nhà thi đấu quận có một tờ giấy ghi quy tắc. Sơn đọc to cho lớp 5/1 rồi cùng lặp việc cộng bình phương các chữ số. Mỗi lượt thay số đang có bằng tổng, và cô đi một vòng xem bạn nào còn thắc mắc ở chỗ nào trong bài. Chừng nào số còn từ 10 trở lên thì tính tổng bình phương các chữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 cho tổng 1 cộng 4 bằng 5 và dừng. Viết kết quả của các tổng bình phương chữ số cho đến khi còn một chữ số.",
  yeuCau: "Lặp việc thay n bằng tổng bình phương các chữ số cho đến khi còn một chữ số. In mọi tổng đã tính.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên ban đầu (11 ≤ n ≤ 999999).",
  outputSpec: "In ra các tổng bình phương chữ số trên một dòng, theo đúng thứ tự từng lượt, cách nhau bởi một dấu cách.",
  gioiHan: "11 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 11 ≤ n ≤ 9999; 60% số test còn lại ứng với 11 ≤ n ≤ 999999.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "11 ≤ n ≤ 9999", limit: {"nmin": 11, "nmax": 9999} },
    { percent: 60, note: "11 ≤ n ≤ 999999", limit: {"nmin": 11, "nmax": 999999} }
  ],
  examples: [
    { input: "12\n", output: "5", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "23\n", output: "13 10 1", explain: "Dữ liệu vào là 23. Làm đúng quy tắc với dữ liệu đã cho thì được 13 10 1. Kết quả cần in là 13 10 1." },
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
  let out = 0;
  let s = 0;
  let x = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    out = [];
    while ((n>=10)) {
      s = 0;
      x = n;
      while ((x>0)) {
        d = ((x)%(10));
        s = ((s)+(((d)*(d))));
        x = Math.floor((x)/(10));
      }
      out.push(s);
      n = s;
    }
    return out;
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    out = []\n    while n >= 10:\n        s = 0\n        x = n\n        while x > 0:\n            d = x % 10\n            s = s + d * d\n            x = x // 10\n        out.append(s)\n        n = s\n    return out\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Lặp tổng bình phương chữ số đến một chữ số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chusoco",
  cat: "sohoc",
  level: "nc",
  rank: 8,
  title: "CHỮ SỐ CÓ MẶT",
  tep: "CHUSOCO",
  story: "Buổi sinh hoạt ở thư viện lưu động vừa kết thúc. lớp 5/2 ở lại, nhờ Trâm liệt kê các chữ số khác nhau. Mỗi chữ số từ 0 đến 9 chỉ, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đánh dấu những chữ số nào thực sự có mặt rồi viết các chữ đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 1123 cho xâu 123 số 8070 cho xâu 078. Tìm giúp tổ xâu các chữ số khác nhau của n xếp tăng dần.",
  yeuCau: "Viết các chữ số khác nhau có trong n, mỗi chữ một lần, theo thứ tự từ nhỏ đến lớn.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra một xâu gồm các chữ số khác nhau của n, xếp từ nhỏ đến lớn, mỗi chữ số chỉ một lần.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 9999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 9999", limit: {"nmin": 10, "nmax": 9999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "1123\n", output: "123", explain: "Dữ liệu vào là 1123. Làm đúng quy tắc với dữ liệu đã cho thì được 123. Kết quả cần in là 123." },
    { input: "8070\n", output: "078", explain: "Dữ liệu vào là 8070. Làm đúng quy tắc với dữ liệu đã cho thì được 078. Kết quả cần in là 078." },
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
  let b = 0;
  let i = 0;
  let x = 0;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 0;
    while ((i<10)) {
      b.push(0);
      i = ((i)+(1));
    }
    x = n;
    while ((x>0)) {
      b[((x)%(10))] = 1;
      x = Math.floor((x)/(10));
    }
    t = "";
    i = 0;
    while ((i<10)) {
      if ((b[i]===1)) {
        t = ((t)+(String(i)));
      }
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    b = []\n    i = 0\n    while i < 10:\n        b.append(0)\n        i = i + 1\n    x = n\n    while x > 0:\n        b[x % 10] = 1\n        x = x // 10\n    t = ''\n    i = 0\n    while i < 10:\n        if b[i] == 1:\n            t = t + str(i)\n        i = i + 1\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return \"\"\n\nn = int(input())\nprint(solve(n))",
  idea: "Đánh dấu 10 chữ số rồi ghép chữ nào có mặt.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uoclon",
  cat: "chiahet",
  level: "de",
  rank: 10,
  title: "ƯỚC LỚN NHẤT",
  tep: "UOCLON",
  story: "Gió nhẹ ngoài sân đình làng. cô Hoa trải các mảnh giấy xuống đất và lớp 5/3 cùng tìm ước lớn nhất nhỏ hơn chính n. Ước phải chia hết n và phải nhỏ, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Thử từ n trừ 1 đi xuống gặp ước đầu tiên thì dừng và in, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 có ước lớn nhất nhỏ hơn nó là 6. Báo lại cho cô ước dương lớn nhất của n mà nhỏ hơn n.",
  yeuCau: "Tìm ước dương lớn nhất của n trong các ước nhỏ hơn n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 20000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 200; 60% số test còn lại ứng với 6 ≤ n ≤ 20000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 200", limit: {"nmin": 6, "nmax": 200} },
    { percent: 60, note: "6 ≤ n ≤ 20000", limit: {"nmin": 6, "nmax": 20000} }
  ],
  examples: [
    { input: "12\n", output: "6", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = ((n)-(1));
    while ((i>1)) {
      if ((((n)%(i))===0)) {
        return i;
      }
      i = ((i)-(1));
    }
    return 1;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    i = n - 1\n    while i > 1:\n        if n % i == 0:\n            return i\n        i = i - 1\n    return 1\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Dò từ n-1 xuống đến khi chia hết.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demcapuoc",
  cat: "chiahet",
  level: "de",
  rank: 11,
  title: "ĐẾM CẶP ƯỚC",
  tep: "DEMCAP",
  story: "Trong phòng thí nghiệm nhỏ, tiếng cười còn vang. thầy Nam vỗ tay ra hiệu, tổ trực nhật bắt đầu đếm số ước dương bằng cách ghép cặp. Mỗi ước i đi cùng ước n chia, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Chỉ thử các i có i nhân i không vượt n mỗi ước tìm, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 12 có sáu ước là 1 2 3 4 6. Lập kết quả cho số lượng ước dương của n.",
  yeuCau: "Đếm số ước dương của n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 500; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 500", limit: {"nmin": 6, "nmax": 500} },
    { percent: 60, note: "6 ≤ n ≤ 1000000", limit: {"nmin": 6, "nmax": 1000000} }
  ],
  examples: [
    { input: "12\n", output: "6", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "30\n", output: "8", explain: "Dữ liệu vào là 30. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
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
      if ((((n)%(i))===0)) {
        d = ((d)+(1));
        if ((((i)*(i))!==n)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i * i <= n:\n        if n % i == 0:\n            d = d + 1\n            if i * i != n:\n                d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Duyệt i đến căn, mỗi ước đếm cả ước cặp.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bac2",
  cat: "chiahet",
  level: "de",
  rank: 12,
  title: "BẬC CỦA HAI",
  tep: "BAC2",
  story: "Thầy tổng phụ trách ghé vườn dừa ngoại thành đúng lúc đội sao đỏ đang rối. Thầy nhờ cô Lan đếm n chia hết cho 2 được mấy. Mỗi lần chia đôi được thì đếm thêm, và các bạn chép quy tắc vào mép vở trước khi cầm bút tính thử một phép nhỏ. Chừng nào n còn chia hết cho 2 thì chia đôi và đếm một lần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 24 chia đôi được ba lần thành 12 rồi 6. Xác định giúp các bạn số lần chia đôi n cho đến khi ra số lẻ.",
  yeuCau: "Đếm số lần chia n cho 2 cho đến khi n không còn chia hết cho 2.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 999; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 999", limit: {"nmin": 6, "nmax": 999} },
    { percent: 60, note: "6 ≤ n ≤ 1000000", limit: {"nmin": 6, "nmax": 1000000} }
  ],
  examples: [
    { input: "24\n", output: "3", explain: "Dữ liệu vào là 24. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "48\n", output: "4", explain: "Dữ liệu vào là 48. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
    while ((((n)%(2))===0)) {
      n = Math.floor((n)/(2));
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
  dapAn: { python: "def solve(n):\n    d = 0\n    while n % 2 == 0:\n        n = n // 2\n        d = d + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm số lần chia hết cho 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tonguoc3",
  cat: "chiahet",
  level: "tb",
  rank: 10,
  title: "ƯỚC CHIA HẾT BA",
  tep: "TONGUOC3",
  story: "Cuối buổi ở bến xe buýt trường, câu lạc bộ tin học còn một việc chưa xong. bác Tư ngồi xuống và cộng các ước chia hết cho 3. Một ước chỉ được cộng khi nó vừa, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Thử mọi số từ 1 đến n nếu số đó là ước của n, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các ước của 12 mà chia hết cho 3 là 3 6. Đưa ra tổng các ước dương của n chia hết cho 3.",
  yeuCau: "Tính tổng các ước dương của n mà bản thân ước đó chia hết cho 3.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 20000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 200; 60% số test còn lại ứng với 6 ≤ n ≤ 20000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 200", limit: {"nmin": 6, "nmax": 200} },
    { percent: 60, note: "6 ≤ n ≤ 20000", limit: {"nmin": 6, "nmax": 20000} }
  ],
  examples: [
    { input: "12\n", output: "21", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 21. Kết quả cần in là 21." },
    { input: "18\n", output: "36", explain: "Dữ liệu vào là 18. Làm đúng quy tắc với dữ liệu đã cho thì được 36. Kết quả cần in là 36." },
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
        if ((((i)%(3))===0)) {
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        if n % i == 0:\n            if i % 3 == 0:\n                s = s + i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng ước i nếu i chia hết cho 3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "boiba",
  cat: "chiahet",
  level: "tb",
  rank: 11,
  title: "BỘI BA SỐ",
  tep: "BOIBA",
  story: "lớp 3/1 tổ chức trò chơi nhỏ tại sân trường Huỳnh Ngọc Huệ. Phần của chú Hải là tìm bội chung nhỏ nhất của ba số. Ba số a hôm nay của lớp, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Bắt đầu từ số lớn nhất trong ba số tăng dần một đơn vị, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ ba số 3 4 và 6 có bội chung nhỏ nhất. Hãy tính bội chung dương nhỏ nhất của a, b và c.",
  yeuCau: "Tìm số dương nhỏ nhất chia hết cho cả a, b và c.",
  inputSpec: "Dòng 1 ghi số nguyên a — số thứ nhất (2 ≤ a ≤ 20). Dòng 2 ghi số nguyên b — số thứ hai (2 ≤ b ≤ 20). Dòng 3 ghi số nguyên c — số thứ ba (2 ≤ c ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ a ≤ 20; 2 ≤ b ≤ 20; 2 ≤ c ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 12; 2 ≤ b ≤ 12; 2 ≤ c ≤ 12; 60% số test còn lại ứng với 2 ≤ a ≤ 20; 2 ≤ b ≤ 20; 2 ≤ c ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 12; 2 ≤ b ≤ 12; 2 ≤ c ≤ 12", limit: {"amin": 2, "amax": 12, "bmin": 2, "bmax": 12, "cmin": 2, "cmax": 12} },
    { percent: 60, note: "2 ≤ a ≤ 20; 2 ≤ b ≤ 20; 2 ≤ c ≤ 20", limit: {"amin": 2, "amax": 20, "bmin": 2, "bmax": 20, "cmin": 2, "cmax": 20} }
  ],
  examples: [
    { input: "3\n4\n6\n", output: "12", explain: "Dữ liệu vào là 3 , 4 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
    { input: "4\n5\n6\n", output: "60", explain: "Dữ liệu vào là 4 , 5 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 60. Kết quả cần in là 60." },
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
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = a;
    if ((b>m)) {
      m = b;
    }
    if ((c>m)) {
      m = c;
    }
    while ((((((m)%(a))!==0)) || ((((m)%(b))!==0)) || ((((m)%(c))!==0)))) {
      m = ((m)+(1));
    }
    return m;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin, c: limit.cmin }, { a: limit.amax, b: limit.bmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(a, b, c):\n    m = a\n    if b > m:\n        m = b\n    if c > m:\n        m = c\n    while m % a != 0 or m % b != 0 or m % c != 0:\n        m = m + 1\n    return m\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))" },
  starter: "def solve(a, b, c):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(a, b, c))",
  idea: "Tăng từ max đến khi chia hết cả ba.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "duuoc",
  cat: "chiahet",
  level: "tb",
  rank: 12,
  title: "DƯ ƯỚC",
  tep: "DUUOC",
  story: "Một hộp đồ được chuyển tới thư viện tầng hai. bà Năm mở nắp, mời lớp 3/4 cùng xem tổng ước thiếu có lớn hơn n. Ước thiếu là ước dương nhỏ hơn chính, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Cộng mọi ước dương nhỏ hơn n nếu tổng lớn hơn n thì in YES, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 có các ước thiếu 1 2 3 4 6 tổng. Các bạn cần tìm YES nếu tổng ước thiếu lớn hơn n, NO nếu không.",
  yeuCau: "Cho biết tổng các ước dương nhỏ hơn n có lớn hơn n hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 20000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "6 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 200; 60% số test còn lại ứng với 6 ≤ n ≤ 20000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 200", limit: {"nmin": 6, "nmax": 200} },
    { percent: 60, note: "6 ≤ n ≤ 20000", limit: {"nmin": 6, "nmax": 20000} }
  ],
  examples: [
    { input: "12\n", output: "YES", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "8\n", output: "NO", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    if ((s>n)) {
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i < n:\n        if n % i == 0:\n            s = s + i\n        i = i + 1\n    if s > n:\n        return True\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Tổng ước thực sự lớn hơn n thì YES.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tichuoc",
  cat: "chiahet",
  level: "nc",
  rank: 7,
  title: "TÍCH ƯỚC THIẾU",
  tep: "TICHUOC",
  story: "Trên sân khấu phòng tin học, lớp 4/2 đang tập một tiết mục. ông Bình phụ trách nhân các ước dương nhỏ hơn n. Chính n không được đưa vào tích, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Thử từ 1 đến n trừ 1 gặp ước thì nhân vào tích tích bắt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các ước thiếu của 12 là 1 2 3 4 6. Cô nhờ cả lớp xác định tích các ước dương của n mà nhỏ hơn n.",
  yeuCau: "Tính tích các ước dương của n, không tính chính n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 40).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 40.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 24; 60% số test còn lại ứng với 6 ≤ n ≤ 40.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 24", limit: {"nmin": 6, "nmax": 24} },
    { percent: 60, note: "6 ≤ n ≤ 40", limit: {"nmin": 6, "nmax": 40} }
  ],
  examples: [
    { input: "12\n", output: "144", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 144. Kết quả cần in là 144." },
    { input: "18\n", output: "324", explain: "Dữ liệu vào là 18. Làm đúng quy tắc với dữ liệu đã cho thì được 324. Kết quả cần in là 324." },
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
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 1;
    i = 1;
    while ((i<n)) {
      if ((((n)%(i))===0)) {
        t = ((t)*(i));
      }
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    t = 1\n    i = 1\n    while i < n:\n        if n % i == 0:\n            t = t * i\n        i = i + 1\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Nhân mọi ước nhỏ hơn n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demgiua",
  cat: "chiahet",
  level: "nc",
  rank: 8,
  title: "SỐ NGUYÊN TỐ TRONG KHOẢNG",
  tep: "DEMGIOI",
  story: "Mưa lất phất ngoài cửa, lớp 4/5 ở lại hội trường trường. cô Yến đề nghị cả lớp đếm số nguyên tố từ a đến b. Khoảng tính cả hai đầu a và b, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với mỗi số x từ a đến b thử các ước từ 2, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ từ 10 đến 20 có bốn số nguyên tố là 11 13. In ra số lượng số nguyên tố trong đoạn từ a đến b.",
  yeuCau: "Đếm có bao nhiêu số nguyên tố từ a đến b, tính cả a và b.",
  inputSpec: "Dòng 1 ghi số nguyên a — đầu khoảng (2 ≤ a ≤ 40). Dòng 2 ghi số nguyên b — cuối khoảng (2 ≤ b ≤ 300).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ a ≤ 40; 2 ≤ b ≤ 300.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 30; 2 ≤ b ≤ 60; 60% số test còn lại ứng với 2 ≤ a ≤ 40; 2 ≤ b ≤ 300.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 30; 2 ≤ b ≤ 60", limit: {"amin": 2, "amax": 30, "bmin": 2, "bmax": 60} },
    { percent: 60, note: "2 ≤ a ≤ 40; 2 ≤ b ≤ 300", limit: {"amin": 2, "amax": 40, "bmin": 2, "bmax": 300} }
  ],
  examples: [
    { input: "10\n20\n", output: "4", explain: "Dữ liệu vào là 10 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "3\n15\n", output: "5", explain: "Dữ liệu vào là 3 , 15. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let x = 0;
  let nt = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    x = a;
    while ((x<=b)) {
      if ((x>1)) {
        nt = 1;
        i = 2;
        while ((((i)*(i))<=x)) {
          if ((((x)%(i))===0)) {
            nt = 0;
          }
          i = ((i)+(1));
        }
        if ((nt===1)) {
          d = ((d)+(1));
        }
      }
      x = ((x)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin }, { a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(a, b):\n    d = 0\n    x = a\n    while x <= b:\n        if x > 1:\n            nt = 1\n            i = 2\n            while i * i <= x:\n                if x % i == 0:\n                    nt = 0\n                i = i + 1\n            if nt == 1:\n                d = d + 1\n        x = x + 1\n    return d\n\na = int(input())\nb = int(input())\nprint(solve(a, b))" },
  starter: "def solve(a, b):\n    return 0\n\na = int(input())\nb = int(input())\nprint(solve(a, b))",
  idea: "Thử nguyên tố từng số trong đoạn, không dừng sớm khi đã thấy ước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongmon",
  cat: "doisong",
  level: "de",
  rank: 10,
  title: "BA MÓN CÓ SỐ LƯỢNG",
  tep: "TONGMON",
  story: "Tối trung thu, sân bóng sau dãy nhà A đông hơn thường lệ. Minh cùng lớp 5/1 đang tính tiền ba món theo số lượng. Mỗi món có một giá và một số, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Tiền mỗi món bằng giá của món đó lấy theo đúng số lượng rồi cộng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ món giá 2 lấy 3 cái món giá 4 lấy 5 cái. Giúp Minh tìm tổng số tiền của ba món.",
  yeuCau: "Tính tổng tiền khi mua ba món, mỗi món có giá và số lượng riêng.",
  inputSpec: "Dòng 1 ghi số nguyên a — giá món một (1 ≤ a ≤ 100). Dòng 2 ghi số nguyên x — số lượng món một (1 ≤ x ≤ 50). Dòng 3 ghi số nguyên b — giá món hai (1 ≤ b ≤ 100). Dòng 4 ghi số nguyên y — số lượng món hai (1 ≤ y ≤ 50). Dòng 5 ghi số nguyên c — giá món ba (1 ≤ c ≤ 100). Dòng 6 ghi số nguyên z — số lượng món ba (1 ≤ z ≤ 50).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ a ≤ 100; 1 ≤ x ≤ 50; 1 ≤ b ≤ 100; 1 ≤ y ≤ 50; 1 ≤ c ≤ 100; 1 ≤ z ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ a ≤ 20; 1 ≤ x ≤ 10; 1 ≤ b ≤ 20; 1 ≤ y ≤ 10; 1 ≤ c ≤ 20; 1 ≤ z ≤ 10; 60% số test còn lại ứng với 1 ≤ a ≤ 100; 1 ≤ x ≤ 50; 1 ≤ b ≤ 100; 1 ≤ y ≤ 50; 1 ≤ c ≤ 100; 1 ≤ z ≤ 50.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ a ≤ 20; 1 ≤ x ≤ 10; 1 ≤ b ≤ 20; 1 ≤ y ≤ 10; 1 ≤ c ≤ 20; 1 ≤ z ≤ 10", limit: {"amin": 1, "amax": 20, "xmin": 1, "xmax": 10, "bmin": 1, "bmax": 20, "ymin": 1, "ymax": 10, "cmin": 1, "cmax": 20, "zmin": 1, "zmax": 10} },
    { percent: 60, note: "1 ≤ a ≤ 100; 1 ≤ x ≤ 50; 1 ≤ b ≤ 100; 1 ≤ y ≤ 50; 1 ≤ c ≤ 100; 1 ≤ z ≤ 50", limit: {"amin": 1, "amax": 100, "xmin": 1, "xmax": 50, "bmin": 1, "bmax": 100, "ymin": 1, "ymax": 50, "cmin": 1, "cmax": 100, "zmin": 1, "zmax": 50} }
  ],
  examples: [
    { input: "2\n3\n4\n5\n2\n6\n", output: "38", explain: "Dữ liệu vào là 2 , 3 , 4 , 5 , 2 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 38. Kết quả cần in là 38." },
    { input: "3\n3\n2\n4\n5\n2\n", output: "27", explain: "Dữ liệu vào là 3 , 3 , 2 , 4 , 5 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 27. Kết quả cần in là 27." },
  ],
  gen: function (rng, limit) {
  return {
    a: rng.int(limit.amin, limit.amax),
    x: rng.int(limit.xmin, limit.xmax),
    b: rng.int(limit.bmin, limit.bmax),
    y: rng.int(limit.ymin, limit.ymax),
    c: rng.int(limit.cmin, limit.cmax),
    z: rng.int(limit.zmin, limit.zmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax) && SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax) && SoanDe.soNguyen(obj.z, limit.zmin, limit.zmax);
},
  format: function (obj) {
  return String(obj.a) + "\n" + String(obj.x) + "\n" + String(obj.b) + "\n" + String(obj.y) + "\n" + String(obj.c) + "\n" + String(obj.z);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    a: parseInt(lines[0], 10),
    x: parseInt(lines[1], 10),
    b: parseInt(lines[2], 10),
    y: parseInt(lines[3], 10),
    c: parseInt(lines[4], 10),
    z: parseInt(lines[5], 10)
  };
},
  solve: function(o) {
  const a = o.a;
  const x = o.x;
  const b = o.b;
  const y = o.y;
  const c = o.c;
  const z = o.z;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((((((a)*(x)))+(((b)*(y)))))+(((c)*(z))));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, x: limit.xmin, b: limit.bmin, y: limit.ymin, c: limit.cmin, z: limit.zmin }, { a: limit.amax, x: limit.xmax, b: limit.bmax, y: limit.ymax, c: limit.cmax, z: limit.zmax }];
},
  dapAn: { python: "def solve(a, x, b, y, c, z):\n    return a * x + b * y + c * z\n\na = int(input())\nx = int(input())\nb = int(input())\ny = int(input())\nc = int(input())\nz = int(input())\nprint(solve(a, x, b, y, c, z))" },
  starter: "def solve(a, x, b, y, c, z):\n    return 0\n\na = int(input())\nx = int(input())\nb = int(input())\ny = int(input())\nc = int(input())\nz = int(input())\nprint(solve(a, x, b, y, c, z))",
  idea: "a*x + b*y + c*z.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tienphong",
  cat: "doisong",
  level: "de",
  rank: 11,
  title: "TIỀN PHÒNG",
  tep: "TIENPHONG",
  story: "Nhân dịp ngày Nhà giáo Việt Nam, lớp 5/2 nhận một việc ở vườn hoa cuối sân. Bạn Lan xung phong tính tiền thuê phòng theo giờ. Giờ đầu có giá riêng hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Lấy giá giờ đầu rồi với mỗi giờ còn lại thì cộng thêm giá giờ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ thuê 4 giờ giờ đầu 10 và mỗi giờ sau 3. Cho biết số tiền thuê phòng trong h giờ.",
  yeuCau: "Tính tiền thuê h giờ, biết giờ đầu giá p và mỗi giờ sau giá q.",
  inputSpec: "Dòng 1 ghi số nguyên h — số giờ thuê (2 ≤ h ≤ 10000). Dòng 2 ghi số nguyên p — giá giờ đầu (1 ≤ p ≤ 1000). Dòng 3 ghi số nguyên q — giá mỗi giờ sau (1 ≤ q ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ h ≤ 10000; 1 ≤ p ≤ 1000; 1 ≤ q ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ h ≤ 12; 1 ≤ p ≤ 30; 1 ≤ q ≤ 20; 60% số test còn lại ứng với 2 ≤ h ≤ 10000; 1 ≤ p ≤ 1000; 1 ≤ q ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ h ≤ 12; 1 ≤ p ≤ 30; 1 ≤ q ≤ 20", limit: {"hmin": 2, "hmax": 12, "pmin": 1, "pmax": 30, "qmin": 1, "qmax": 20} },
    { percent: 60, note: "2 ≤ h ≤ 10000; 1 ≤ p ≤ 1000; 1 ≤ q ≤ 1000", limit: {"hmin": 2, "hmax": 10000, "pmin": 1, "pmax": 1000, "qmin": 1, "qmax": 1000} }
  ],
  examples: [
    { input: "4\n10\n3\n", output: "19", explain: "Dữ liệu vào là 4 , 10 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 19. Kết quả cần in là 19." },
    { input: "3\n8\n5\n", output: "18", explain: "Dữ liệu vào là 3 , 8 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 18. Kết quả cần in là 18." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    p: rng.int(limit.pmin, limit.pmax),
    q: rng.int(limit.qmin, limit.qmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.p, limit.pmin, limit.pmax) && SoanDe.soNguyen(obj.q, limit.qmin, limit.qmax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.p) + "\n" + String(obj.q);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    p: parseInt(lines[1], 10),
    q: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const p = o.p;
  const q = o.q;
  let t = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = p;
    i = 1;
    while ((i<h)) {
      t = ((t)+(q));
      i = ((i)+(1));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin, p: limit.pmin, q: limit.qmin }, { h: limit.hmax, p: limit.pmax, q: limit.qmax }];
},
  dapAn: { python: "def solve(h, p, q):\n    t = p\n    i = 1\n    while i < h:\n        t = t + q\n        i = i + 1\n    return t\n\nh = int(input())\np = int(input())\nq = int(input())\nprint(solve(h, p, q))" },
  starter: "def solve(h, p, q):\n    return 0\n\nh = int(input())\np = int(input())\nq = int(input())\nprint(solve(h, p, q))",
  idea: "Giờ đầu p, mỗi giờ sau cộng q.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "songuoi",
  cat: "doisong",
  level: "de",
  rank: 12,
  title: "XẾP BÀN",
  tep: "SONGUOI",
  story: "Sáng nay căng tin giờ ra chơi thoang thoảng mùi giấy mới. Hà mở vở, cùng lớp 5/3 xếp bạn vào các bàn có cùng số. Mỗi bàn chỉ ngồi đúng k bạn, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cứ còn đủ k bạn thì lấy một bàn và bớt k bạn đếm số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 23 bạn mỗi bàn 5 chỗ thì có 4 bàn và còn. Viết kết quả của số bàn đủ chỗ và số bạn còn dư.",
  yeuCau: "Tính số bàn đủ k chỗ và số bạn còn dư khi có n bạn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn (8 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — số chỗ mỗi bàn (2 ≤ k ≤ 50).",
  outputSpec: "In ra hai số trên một dòng: số bàn đã đủ chỗ và số bạn còn chưa có bàn.",
  gioiHan: "8 ≤ n ≤ 1000000; 2 ≤ k ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 8 ≤ n ≤ 200; 2 ≤ k ≤ 12; 60% số test còn lại ứng với 8 ≤ n ≤ 1000000; 2 ≤ k ≤ 50.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "8 ≤ n ≤ 200; 2 ≤ k ≤ 12", limit: {"nmin": 8, "nmax": 200, "kmin": 2, "kmax": 12} },
    { percent: 60, note: "8 ≤ n ≤ 1000000; 2 ≤ k ≤ 50", limit: {"nmin": 8, "nmax": 1000000, "kmin": 2, "kmax": 50} }
  ],
  examples: [
    { input: "23\n5\n", output: "4 3", explain: "Dữ liệu vào là 23 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 4 3. Kết quả cần in là 4 3." },
    { input: "17\n4\n", output: "4 1", explain: "Dữ liệu vào là 17 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 4 1. Kết quả cần in là 4 1." },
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
  let ban = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    ban = 0;
    while ((n>=k)) {
      n = ((n)-(k));
      ban = ((ban)+(1));
    }
    return [ban,n];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    ban = 0\n    while n >= k:\n        n = n - k\n        ban = ban + 1\n    return (ban, n)\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)" },
  starter: "def solve(n, k):\n    return [0]\n\nn = int(input())\nk = int(input())\nket = solve(n, k)\nprint(*ket)",
  idea: "Trừ dần k bạn cho mỗi bàn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tienve",
  cat: "doisong",
  level: "tb",
  rank: 10,
  title: "VÉ CẢ NHÓM",
  tep: "TIENVE",
  story: "Cô giáo kéo bảng ở nhà xe đạp và gọi Khoa. tổ trực nhật im lặng để nghe cách xem tiền mang theo có đủ mua vé. Nếu cả nhóm mua từ 5 vé trở, và thầy nói chậm từng chữ để số liệu trong quy tắc không bị nghe sai. Tính tiền vé trẻ em và người lớn đủ điều kiện thì bớt 10, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 3 vé trẻ giá 4 và 2 vé lớn giá 6. Tìm giúp tổ YES nếu đủ tiền mua vé sau khi xét giảm, NO nếu không.",
  yeuCau: "Cho biết số tiền m có đủ mua x vé giá a và y vé giá b hay không. Nhóm từ 5 vé và tiền vé từ 10 thì được bớt 10.",
  inputSpec: "Dòng 1 ghi số nguyên x — số vé trẻ em (0 ≤ x ≤ 20). Dòng 2 ghi số nguyên y — số vé người lớn (0 ≤ y ≤ 20). Dòng 3 ghi số nguyên a — giá một vé trẻ em (2 ≤ a ≤ 40). Dòng 4 ghi số nguyên b — giá một vé người lớn (2 ≤ b ≤ 50). Dòng 5 ghi số nguyên m — số tiền đang có (5 ≤ m ≤ 500).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "0 ≤ x ≤ 20; 0 ≤ y ≤ 20; 2 ≤ a ≤ 40; 2 ≤ b ≤ 50; 5 ≤ m ≤ 500.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ x ≤ 8; 0 ≤ y ≤ 8; 2 ≤ a ≤ 15; 2 ≤ b ≤ 20; 5 ≤ m ≤ 80; 60% số test còn lại ứng với 0 ≤ x ≤ 20; 0 ≤ y ≤ 20; 2 ≤ a ≤ 40; 2 ≤ b ≤ 50; 5 ≤ m ≤ 500.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "0 ≤ x ≤ 8; 0 ≤ y ≤ 8; 2 ≤ a ≤ 15; 2 ≤ b ≤ 20; 5 ≤ m ≤ 80", limit: {"xmin": 0, "xmax": 8, "ymin": 0, "ymax": 8, "amin": 2, "amax": 15, "bmin": 2, "bmax": 20, "mmin": 5, "mmax": 80} },
    { percent: 60, note: "0 ≤ x ≤ 20; 0 ≤ y ≤ 20; 2 ≤ a ≤ 40; 2 ≤ b ≤ 50; 5 ≤ m ≤ 500", limit: {"xmin": 0, "xmax": 20, "ymin": 0, "ymax": 20, "amin": 2, "amax": 40, "bmin": 2, "bmax": 50, "mmin": 5, "mmax": 500} }
  ],
  examples: [
    { input: "3\n2\n4\n6\n20\n", output: "YES", explain: "Dữ liệu vào là 3 , 2 , 4 , 6 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "1\n2\n5\n7\n10\n", output: "NO", explain: "Dữ liệu vào là 1 , 2 , 5 , 7 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    x: rng.int(limit.xmin, limit.xmax),
    y: rng.int(limit.ymin, limit.ymax),
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.x, limit.xmin, limit.xmax) && SoanDe.soNguyen(obj.y, limit.ymin, limit.ymax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.x) + "\n" + String(obj.y) + "\n" + String(obj.a) + "\n" + String(obj.b) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    x: parseInt(lines[0], 10),
    y: parseInt(lines[1], 10),
    a: parseInt(lines[2], 10),
    b: parseInt(lines[3], 10),
    m: parseInt(lines[4], 10)
  };
},
  solve: function(o) {
  const x = o.x;
  const y = o.y;
  const a = o.a;
  const b = o.b;
  const m = o.m;
  let t = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = ((((x)*(a)))+(((y)*(b))));
    if ((((x)+(y))>=5)) {
      if ((t>=10)) {
        t = ((t)-(10));
      }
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
  return [{ x: limit.xmin, y: limit.ymin, a: limit.amin, b: limit.bmin, m: limit.mmin }, { x: limit.xmax, y: limit.ymax, a: limit.amax, b: limit.bmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(x, y, a, b, m):\n    t = x * a + y * b\n    if x + y >= 5:\n        if t >= 10:\n            t = t - 10\n    if t <= m:\n        return True\n    return False\n\nx = int(input())\ny = int(input())\na = int(input())\nb = int(input())\nm = int(input())\nket = solve(x, y, a, b, m)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(x, y, a, b, m):\n    return False\n\nx = int(input())\ny = int(input())\na = int(input())\nb = int(input())\nm = int(input())\nket = solve(x, y, a, b, m)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Cộng tiền vé, đủ 5 vé và từ 10 thì bớt 10, so với m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vantb",
  cat: "doisong",
  level: "tb",
  rank: 11,
  title: "VẬN TỐC TRUNG BÌNH",
  tep: "VANTB",
  story: "Sau tiết chào cờ, đội sao đỏ kéo ra hành lang tầng một. My cầm phấn, bắt đầu tính vận tốc trung bình của cả chuyến. Chuyến đi có hai chặng hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Cộng quãng đường hai chặng cộng số giờ hai chặng rồi lấy quãng đường chia, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ chặng 4 km mỗi giờ trong 3 giờ và chặng 5 km. Báo lại cho cô phần nguyên của vận tốc trung bình cả chuyến.",
  yeuCau: "Tính phần nguyên của vận tốc trung bình khi đi hai chặng, mỗi chặng có vận tốc và số giờ riêng.",
  inputSpec: "Dòng 1 ghi số nguyên v — vận tốc chặng một, km mỗi giờ (2 ≤ v ≤ 40). Dòng 2 ghi số nguyên t — số giờ chặng một (2 ≤ t ≤ 20). Dòng 3 ghi số nguyên u — vận tốc chặng hai (2 ≤ u ≤ 40). Dòng 4 ghi số nguyên s — số giờ chặng hai (2 ≤ s ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ v ≤ 40; 2 ≤ t ≤ 20; 2 ≤ u ≤ 40; 2 ≤ s ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ v ≤ 20; 2 ≤ t ≤ 8; 2 ≤ u ≤ 20; 2 ≤ s ≤ 8; 60% số test còn lại ứng với 2 ≤ v ≤ 40; 2 ≤ t ≤ 20; 2 ≤ u ≤ 40; 2 ≤ s ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ v ≤ 20; 2 ≤ t ≤ 8; 2 ≤ u ≤ 20; 2 ≤ s ≤ 8", limit: {"vmin": 2, "vmax": 20, "tmin": 2, "tmax": 8, "umin": 2, "umax": 20, "smin": 2, "smax": 8} },
    { percent: 60, note: "2 ≤ v ≤ 40; 2 ≤ t ≤ 20; 2 ≤ u ≤ 40; 2 ≤ s ≤ 20", limit: {"vmin": 2, "vmax": 40, "tmin": 2, "tmax": 20, "umin": 2, "umax": 40, "smin": 2, "smax": 20} }
  ],
  examples: [
    { input: "4\n3\n5\n3\n", output: "4", explain: "Dữ liệu vào là 4 , 3 , 5 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "6\n3\n8\n4\n", output: "7", explain: "Dữ liệu vào là 6 , 3 , 8 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
  ],
  gen: function (rng, limit) {
  return {
    v: rng.int(limit.vmin, limit.vmax),
    t: rng.int(limit.tmin, limit.tmax),
    u: rng.int(limit.umin, limit.umax),
    s: rng.int(limit.smin, limit.smax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.v, limit.vmin, limit.vmax) && SoanDe.soNguyen(obj.t, limit.tmin, limit.tmax) && SoanDe.soNguyen(obj.u, limit.umin, limit.umax) && SoanDe.soNguyen(obj.s, limit.smin, limit.smax);
},
  format: function (obj) {
  return String(obj.v) + "\n" + String(obj.t) + "\n" + String(obj.u) + "\n" + String(obj.s);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    v: parseInt(lines[0], 10),
    t: parseInt(lines[1], 10),
    u: parseInt(lines[2], 10),
    s: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  const v = o.v;
  const t = o.t;
  const u = o.u;
  const s = o.s;
  let quang = 0;
  let gio = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    quang = ((((v)*(t)))+(((u)*(s))));
    gio = ((t)+(s));
    return Math.floor((quang)/(gio));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ v: limit.vmin, t: limit.tmin, u: limit.umin, s: limit.smin }, { v: limit.vmax, t: limit.tmax, u: limit.umax, s: limit.smax }];
},
  dapAn: { python: "def solve(v, t, u, s):\n    quang = v * t + u * s\n    gio = t + s\n    return quang // gio\n\nv = int(input())\nt = int(input())\nu = int(input())\ns = int(input())\nprint(solve(v, t, u, s))" },
  starter: "def solve(v, t, u, s):\n    return 0\n\nv = int(input())\nt = int(input())\nu = int(input())\ns = int(input())\nprint(solve(v, t, u, s))",
  idea: "Tổng đường chia tổng giờ, lấy phần nguyên.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "muasua",
  cat: "doisong",
  level: "tb",
  rank: 12,
  title: "SỮA CÓ QUÀ",
  tep: "MUASUA",
  story: "Tuấn đến phòng truyền thống từ sớm, xếp sẵn đồ dùng. Khi câu lạc bộ tin học vào đủ, cả nhóm xem có đủ tiền mua sữa. Trong dãy hộp mang về hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đếm những hộp không rơi vào vị trí chia hết cho 4 nhân với giá, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 6 hộp giá 5 thì trả 5 hộp hết 25 với 30. Lập kết quả cho YES nếu đủ tiền, NO nếu không đủ.",
  yeuCau: "Cho biết m có đủ trả tiền n hộp giá a hay không, biết các hộp ở vị trí chia hết cho 4 được tặng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số hộp mang về (4 ≤ n ≤ 200). Dòng 2 ghi số nguyên a — giá một hộp phải trả (2 ≤ a ≤ 30). Dòng 3 ghi số nguyên m — số tiền đang có (8 ≤ m ≤ 500).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "4 ≤ n ≤ 200; 2 ≤ a ≤ 30; 8 ≤ m ≤ 500.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 24; 2 ≤ a ≤ 15; 8 ≤ m ≤ 80; 60% số test còn lại ứng với 4 ≤ n ≤ 200; 2 ≤ a ≤ 30; 8 ≤ m ≤ 500.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 24; 2 ≤ a ≤ 15; 8 ≤ m ≤ 80", limit: {"nmin": 4, "nmax": 24, "amin": 2, "amax": 15, "mmin": 8, "mmax": 80} },
    { percent: 60, note: "4 ≤ n ≤ 200; 2 ≤ a ≤ 30; 8 ≤ m ≤ 500", limit: {"nmin": 4, "nmax": 200, "amin": 2, "amax": 30, "mmin": 8, "mmax": 500} }
  ],
  examples: [
    { input: "6\n5\n30\n", output: "YES", explain: "Dữ liệu vào là 6 , 5 , 30. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "8\n5\n20\n", output: "NO", explain: "Dữ liệu vào là 8 , 5 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let tra = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    tra = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(4))!==0)) {
        tra = ((tra)+(1));
      }
      i = ((i)+(1));
    }
    if ((((tra)*(a))<=m)) {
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
  dapAn: { python: "def solve(n, a, m):\n    tra = 0\n    i = 1\n    while i <= n:\n        if i % 4 != 0:\n            tra = tra + 1\n        i = i + 1\n    if tra * a <= m:\n        return True\n    return False\n\nn = int(input())\na = int(input())\nm = int(input())\nket = solve(n, a, m)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a, m):\n    return False\n\nn = int(input())\na = int(input())\nm = int(input())\nket = solve(n, a, m)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Đếm hộp không chia hết vị trí cho 4 rồi so tiền.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xangxe",
  cat: "doisong",
  level: "nc",
  rank: 7,
  title: "ĐỔ XĂNG",
  tep: "XANGXE",
  story: "Trên bàn ở sân khấu đêm Trung thu có một tờ giấy ghi quy tắc. An đọc to cho lớp 3/1 rồi cùng đếm số lần phải đổ thêm xăng. Xe xuất phát với bình đầy hôm nay, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Đi từng lít một hết lít mà chưa tới nơi thì đổ đầy và đếm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đi 50 km mỗi lít được 5 km bình 4 lít. Xác định giúp các bạn số lần đổ thêm xăng trên đường.",
  yeuCau: "Xe xuất phát với bình đầy b lít, mỗi lít đi k km. Tính số lần phải đổ đầy thêm để đi đủ s km.",
  inputSpec: "Dòng 1 ghi số nguyên s — quãng đường cần đi, tính bằng km (15 ≤ s ≤ 1000000). Dòng 2 ghi số nguyên k — số km đi được với một lít (2 ≤ k ≤ 100). Dòng 3 ghi số nguyên b — số lít bình chứa khi đầy (2 ≤ b ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "15 ≤ s ≤ 1000000; 2 ≤ k ≤ 100; 2 ≤ b ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 15 ≤ s ≤ 300; 2 ≤ k ≤ 20; 2 ≤ b ≤ 12; 60% số test còn lại ứng với 15 ≤ s ≤ 1000000; 2 ≤ k ≤ 100; 2 ≤ b ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "15 ≤ s ≤ 300; 2 ≤ k ≤ 20; 2 ≤ b ≤ 12", limit: {"smin": 15, "smax": 300, "kmin": 2, "kmax": 20, "bmin": 2, "bmax": 12} },
    { percent: 60, note: "15 ≤ s ≤ 1000000; 2 ≤ k ≤ 100; 2 ≤ b ≤ 30", limit: {"smin": 15, "smax": 1000000, "kmin": 2, "kmax": 100, "bmin": 2, "bmax": 30} }
  ],
  examples: [
    { input: "50\n5\n4\n", output: "2", explain: "Dữ liệu vào là 50 , 5 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "40\n10\n3\n", output: "1", explain: "Dữ liệu vào là 40 , 10 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
  ],
  gen: function (rng, limit) {
  return {
    s: rng.int(limit.smin, limit.smax),
    k: rng.int(limit.kmin, limit.kmax),
    b: rng.int(limit.bmin, limit.bmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.s, limit.smin, limit.smax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax);
},
  format: function (obj) {
  return String(obj.s) + "\n" + String(obj.k) + "\n" + String(obj.b);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    s: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10),
    b: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const s = o.s;
  const k = o.k;
  const b = o.b;
  let co = 0;
  let lan = 0;
  let di = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    co = b;
    lan = 0;
    di = 0;
    while ((di<s)) {
      if ((co===0)) {
        co = b;
        lan = ((lan)+(1));
      }
      co = ((co)-(1));
      di = ((di)+(k));
    }
    return lan;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: limit.smin, k: limit.kmin, b: limit.bmin }, { s: limit.smax, k: limit.kmax, b: limit.bmax }];
},
  dapAn: { python: "def solve(s, k, b):\n    co = b\n    lan = 0\n    di = 0\n    while di < s:\n        if co == 0:\n            co = b\n            lan = lan + 1\n        co = co - 1\n        di = di + k\n    return lan\n\ns = int(input())\nk = int(input())\nb = int(input())\nprint(solve(s, k, b))" },
  starter: "def solve(s, k, b):\n    return 0\n\ns = int(input())\nk = int(input())\nb = int(input())\nprint(solve(s, k, b))",
  idea: "Trừ từng lít, hết bình thì đổ đầy và đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tietkiem",
  cat: "doisong",
  level: "nc",
  rank: 8,
  title: "HEO ĐẤT",
  tep: "TIETKIEM",
  story: "Buổi sinh hoạt ở bến sông Hàn vừa kết thúc. lớp 3/4 ở lại, nhờ Chi tính số tiền trong heo đất sau vài. Mỗi tháng bỏ thêm a đồng hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Làm đúng m lần: cộng a vào heo lấy phần nguyên của một phần mười, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bỏ 10 đồng trong 3 tháng thì heo lần lượt thành 11. Đưa ra số tiền trong heo sau m tháng.",
  yeuCau: "Mỗi tháng bỏ thêm a đồng vào heo, sau đó cộng thêm phần nguyên của một phần mười số tiền đang có. Tính số tiền sau m tháng.",
  inputSpec: "Dòng 1 ghi số nguyên m — số tháng bỏ tiền (2 ≤ m ≤ 36). Dòng 2 ghi số nguyên a — số tiền bỏ thêm mỗi tháng (2 ≤ a ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ m ≤ 36; 2 ≤ a ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ m ≤ 8; 2 ≤ a ≤ 30; 60% số test còn lại ứng với 2 ≤ m ≤ 36; 2 ≤ a ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ m ≤ 8; 2 ≤ a ≤ 30", limit: {"mmin": 2, "mmax": 8, "amin": 2, "amax": 30} },
    { percent: 60, note: "2 ≤ m ≤ 36; 2 ≤ a ≤ 1000", limit: {"mmin": 2, "mmax": 36, "amin": 2, "amax": 1000} }
  ],
  examples: [
    { input: "3\n10\n", output: "36", explain: "Dữ liệu vào là 3 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được 36. Kết quả cần in là 36." },
    { input: "4\n5\n", output: "24", explain: "Dữ liệu vào là 4 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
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
  let thuong = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 0;
    i = 0;
    while ((i<m)) {
      t = ((t)+(a));
      thuong = Math.floor((t)/(10));
      t = ((t)+(thuong));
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
  dapAn: { python: "def solve(m, a):\n    t = 0\n    i = 0\n    while i < m:\n        t = t + a\n        thuong = t // 10\n        t = t + thuong\n        i = i + 1\n    return t\n\nm = int(input())\na = int(input())\nprint(solve(m, a))" },
  starter: "def solve(m, a):\n    return 0\n\nm = int(input())\na = int(input())\nprint(solve(m, a))",
  idea: "Mỗi tháng cộng a rồi cộng thêm t // 10.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buoichieu",
  cat: "ngaygio",
  level: "de",
  rank: 10,
  title: "BUỔI CHIỀU",
  tep: "BUOICHIEU",
  story: "Gió nhẹ ngoài gần cầu Rồng. Đạt trải các mảnh giấy xuống đất và lớp 4/2 cùng xem giờ h có thuộc buổi chiều không. Buổi chiều tính từ 12 giờ đến hết, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Nếu giờ từ 12 trở lên và không lớn hơn 17 thì in YES, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 15 giờ là buổi chiều nên in YES 9 giờ in NO. Hãy tính YES nếu là buổi chiều, NO nếu không.",
  yeuCau: "Cho biết giờ h có nằm từ 12 giờ đến 17 giờ hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên h — giờ trong ngày, từ 0 đến 23 (0 ≤ h ≤ 23).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "0 ≤ h ≤ 23.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 20; 60% số test còn lại ứng với 0 ≤ h ≤ 23.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 20", limit: {"hmin": 0, "hmax": 20} },
    { percent: 60, note: "0 ≤ h ≤ 23", limit: {"hmin": 0, "hmax": 23} }
  ],
  examples: [
    { input: "15\n", output: "YES", explain: "Dữ liệu vào là 15. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "9\n", output: "NO", explain: "Dữ liệu vào là 9. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let sang = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    sang = 0;
    if ((h>=12)) {
      sang = 1;
    }
    if ((h>17)) {
      sang = 0;
    }
    if ((sang===1)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ h: limit.hmin }, { h: limit.hmax }];
},
  dapAn: { python: "def solve(h):\n    sang = 0\n    if h >= 12:\n        sang = 1\n    if h > 17:\n        sang = 0\n    if sang == 1:\n        return True\n    return False\n\nh = int(input())\nket = solve(h)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(h):\n    return False\n\nh = int(input())\nket = solve(h)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Đúng khi giờ từ 12 đến 17.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tietnghi",
  cat: "ngaygio",
  level: "de",
  rank: 11,
  title: "PHÚT HỌC VÀ NGHỈ",
  tep: "TIETNGHI",
  story: "Trong bãi biển Mỹ Khê, tiếng cười còn vang. Hương vỗ tay ra hiệu, lớp 4/5 bắt đầu tính số phút học và số phút nghỉ. Mỗi giờ đủ được tách thành lúc học, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Mỗi giờ đủ có 50 phút học và 10 phút nghỉ phần lẻ tính riêng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 80 phút gồm 70 phút học và 10 phút nghỉ. Các bạn cần tìm số phút học và số phút nghỉ.",
  yeuCau: "Trong mỗi giờ đủ 60 phút có 50 phút học và 10 phút nghỉ. Phần chưa đủ một giờ: nếu hơn 50 phút thì 50 phút là học và phần hơn là nghỉ, nếu không hơn 50 thì cả phần đó là học. In số phút học và số phút nghỉ.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — tổng số phút của buổi (40 ≤ n ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: số phút học rồi số phút nghỉ.",
  gioiHan: "40 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 40 ≤ n ≤ 500; 60% số test còn lại ứng với 40 ≤ n ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "40 ≤ n ≤ 500", limit: {"nmin": 40, "nmax": 500} },
    { percent: 60, note: "40 ≤ n ≤ 1000000", limit: {"nmin": 40, "nmax": 1000000} }
  ],
  examples: [
    { input: "80\n", output: "70 10", explain: "Dữ liệu vào là 80. Làm đúng quy tắc với dữ liệu đã cho thì được 70 10. Kết quả cần in là 70 10." },
    { input: "135\n", output: "115 20", explain: "Dữ liệu vào là 135. Làm đúng quy tắc với dữ liệu đã cho thì được 115 20. Kết quả cần in là 115 20." },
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
  let chu = 0;
  let du = 0;
  let hoc = 0;
  let nghi = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    chu = Math.floor((n)/(60));
    du = ((n)%(60));
    if ((du>50)) {
      hoc = ((((chu)*(50)))+(50));
      nghi = ((((chu)*(10)))+(((du)-(50))));
    } else {
      hoc = ((((chu)*(50)))+(du));
      nghi = ((chu)*(10));
    }
    return [hoc,nghi];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    chu = n // 60\n    du = n % 60\n    if du > 50:\n        hoc = chu * 50 + 50\n        nghi = chu * 10 + (du - 50)\n    else:\n        hoc = chu * 50 + du\n        nghi = chu * 10\n    return (hoc, nghi)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Tách mỗi giờ thành 50 phút học và 10 phút nghỉ, phần dư xử lý riêng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "thuqua",
  cat: "ngaygio",
  level: "de",
  rank: 12,
  title: "ĐẾN THỨ BẢY",
  tep: "THUBAY",
  story: "Thầy tổng phụ trách ghé chợ Hàn buổi sớm đúng lúc lớp 5/1 đang rối. Thầy nhờ Nam đếm còn bao nhiêu ngày nữa đến thứ. Thứ 0 là Chủ nhật và thứ 6, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Thứ là phần dư của k khi chia cho 7 đếm đến khi gặp 6, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ k bằng 1 là thứ Hai thì còn 5 ngày đến thứ. Cô nhờ cả lớp xác định số ngày phải chờ để tới thứ Bảy.",
  yeuCau: "k là số ngày đã qua kể từ một ngày Chủ nhật. Thứ của hôm nay bằng phần dư của k khi chia cho 7, với 0 là Chủ nhật và 6 là thứ Bảy. Tính còn bao nhiêu ngày nữa thì đến thứ Bảy. Nếu hôm nay đã là thứ Bảy thì in 0.",
  inputSpec: "Dòng duy nhất ghi số nguyên k — số ngày đã qua kể từ một ngày Chủ nhật (0 ≤ k ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ k ≤ 40; 60% số test còn lại ứng với 0 ≤ k ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ k ≤ 40", limit: {"kmin": 0, "kmax": 40} },
    { percent: 60, note: "0 ≤ k ≤ 1000000", limit: {"kmin": 0, "kmax": 1000000} }
  ],
  examples: [
    { input: "1\n", output: "5", explain: "Dữ liệu vào là 1. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "4\n", output: "2", explain: "Dữ liệu vào là 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  return {
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    k: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const k = o.k;
  let t = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = ((k)%(7));
    d = 0;
    while ((t!==6)) {
      t = ((t)+(1));
      if ((t===7)) {
        t = 0;
      }
      d = ((d)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ k: limit.kmin }, { k: limit.kmax }];
},
  dapAn: { python: "def solve(k):\n    t = k % 7\n    d = 0\n    while t != 6:\n        t = t + 1\n        if t == 7:\n            t = 0\n        d = d + 1\n    return d\n\nk = int(input())\nprint(solve(k))" },
  starter: "def solve(k):\n    return 0\n\nk = int(input())\nprint(solve(k))",
  idea: "Lấy phần dư cho 7 rồi đi tới khi thứ bằng 6.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demcn",
  cat: "ngaygio",
  level: "tb",
  rank: 10,
  title: "ĐẾM CHỦ NHẬT",
  tep: "DEMCN",
  story: "Cuối buổi ở bảo tàng Điêu khắc Chăm, lớp 5/2 còn một việc chưa xong. Vy ngồi xuống và đếm số ngày Chủ nhật trong n ngày. Ngày đầu có thứ k hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Với từng ngày dịch thứ từ ngày đầu đúng số bước của ngày đó gặp, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 10 ngày bắt đầu từ thứ 5 thì có 2 ngày Chủ. In ra số ngày Chủ nhật trong n ngày liên tiếp.",
  yeuCau: "Đếm có bao nhiêu Chủ nhật trong n ngày liên tiếp, ngày đầu là thứ k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngày cần xét (4 ≤ n ≤ 2000). Dòng 2 ghi số nguyên k — thứ của ngày đầu, 0 là Chủ nhật (0 ≤ k ≤ 6).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 2000; 0 ≤ k ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 40; 0 ≤ k ≤ 6; 60% số test còn lại ứng với 4 ≤ n ≤ 2000; 0 ≤ k ≤ 6.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 40; 0 ≤ k ≤ 6", limit: {"nmin": 4, "nmax": 40, "kmin": 0, "kmax": 6} },
    { percent: 60, note: "4 ≤ n ≤ 2000; 0 ≤ k ≤ 6", limit: {"nmin": 4, "nmax": 2000, "kmin": 0, "kmax": 6} }
  ],
  examples: [
    { input: "10\n5\n", output: "2", explain: "Dữ liệu vào là 10 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "9\n4\n", output: "1", explain: "Dữ liệu vào là 9 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let thu = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      thu = k;
      j = 0;
      while ((j<i)) {
        thu = ((thu)+(1));
        if ((thu===7)) {
          thu = 0;
        }
        j = ((j)+(1));
      }
      if ((thu===0)) {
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
  dapAn: { python: "def solve(n, k):\n    d = 0\n    i = 0\n    while i < n:\n        thu = k\n        j = 0\n        while j < i:\n            thu = thu + 1\n            if thu == 7:\n                thu = 0\n            j = j + 1\n        if thu == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Mô phỏng thứ của từng ngày rồi đếm thứ 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giochenh",
  cat: "ngaygio",
  level: "tb",
  rank: 11,
  title: "LỆCH PHÚT",
  tep: "GIOCHENH",
  story: "lớp 5/3 tổ chức trò chơi nhỏ tại bán đảo Sơn Trà. Phần của Phong là tính hai mốc giờ lệch nhau bao nhiêu. Hai mốc cùng một ngày hôm nay, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Đổi mỗi mốc ra số phút tính từ 0 giờ rồi lấy mốc lớn trừ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 8 giờ 15 và 10 giờ 5 lệch nhau 110 phút. Giúp Phong tìm số phút chênh giữa hai mốc giờ.",
  yeuCau: "Tính số phút chênh lệch giữa hai mốc giờ trong cùng một ngày.",
  inputSpec: "Dòng 1 ghi số nguyên h1 — giờ mốc một (0 ≤ h1 ≤ 23). Dòng 2 ghi số nguyên m1 — phút mốc một (0 ≤ m1 ≤ 59). Dòng 3 ghi số nguyên h2 — giờ mốc hai (0 ≤ h2 ≤ 23). Dòng 4 ghi số nguyên m2 — phút mốc hai (0 ≤ m2 ≤ 59).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h1 ≤ 12; 0 ≤ m1 ≤ 30; 0 ≤ h2 ≤ 12; 0 ≤ m2 ≤ 30; 60% số test còn lại ứng với 0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ h1 ≤ 12; 0 ≤ m1 ≤ 30; 0 ≤ h2 ≤ 12; 0 ≤ m2 ≤ 30", limit: {"h1min": 0, "h1max": 12, "m1min": 0, "m1max": 30, "h2min": 0, "h2max": 12, "m2min": 0, "m2max": 30} },
    { percent: 60, note: "0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59", limit: {"h1min": 0, "h1max": 23, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59} }
  ],
  examples: [
    { input: "8\n15\n10\n5\n", output: "110", explain: "Dữ liệu vào là 8 , 15 , 10 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 110. Kết quả cần in là 110." },
    { input: "14\n40\n14\n10\n", output: "30", explain: "Dữ liệu vào là 14 , 40 , 14 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được 30. Kết quả cần in là 30." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = ((((h1)*(60)))+(m1));
    b = ((((h2)*(60)))+(m2));
    if ((a>b)) {
      return ((a)-(b));
    }
    return ((b)-(a));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h1: limit.h1min, m1: limit.m1min, h2: limit.h2min, m2: limit.m2min }, { h1: limit.h1max, m1: limit.m1max, h2: limit.h2max, m2: limit.m2max }];
},
  dapAn: { python: "def solve(h1, m1, h2, m2):\n    a = h1 * 60 + m1\n    b = h2 * 60 + m2\n    if a > b:\n        return a - b\n    return b - a\n\nh1 = int(input())\nm1 = int(input())\nh2 = int(input())\nm2 = int(input())\nprint(solve(h1, m1, h2, m2))" },
  starter: "def solve(h1, m1, h2, m2):\n    return 0\n\nh1 = int(input())\nm1 = int(input())\nh2 = int(input())\nm2 = int(input())\nprint(solve(h1, m1, h2, m2))",
  idea: "Đổi ra phút rồi lấy hiệu dương.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giotrua",
  cat: "ngaygio",
  level: "tb",
  rank: 12,
  title: "ĐẾN GIỜ TRƯA",
  tep: "GIOTRUA",
  story: "Một hộp đồ được chuyển tới chân núi Ngũ Hành Sơn. Quỳnh mở nắp, mời tổ trực nhật cùng tính còn bao nhiêu phút nữa đến 12. Nếu đã qua 12 giờ thì tính, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đổi giờ hiện tại ra phút nếu còn trước hoặc đúng 12 giờ thì lấy, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 10 giờ 30 thì còn 90 phút đến 12 giờ. Cho biết số phút từ bây giờ đến mốc 12 giờ gần nhất phía trước.",
  yeuCau: "Tính số phút từ h giờ m phút đến 12 giờ sắp tới. Nếu đang đúng 12 giờ 0 phút thì in 0.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ hiện tại (0 ≤ h ≤ 23). Dòng 2 ghi số nguyên m — phút hiện tại (0 ≤ m ≤ 59).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ h ≤ 23; 0 ≤ m ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h ≤ 18; 0 ≤ m ≤ 40; 60% số test còn lại ứng với 0 ≤ h ≤ 23; 0 ≤ m ≤ 59.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ h ≤ 18; 0 ≤ m ≤ 40", limit: {"hmin": 0, "hmax": 18, "mmin": 0, "mmax": 40} },
    { percent: 60, note: "0 ≤ h ≤ 23; 0 ≤ m ≤ 59", limit: {"hmin": 0, "hmax": 23, "mmin": 0, "mmax": 59} }
  ],
  examples: [
    { input: "10\n30\n", output: "90", explain: "Dữ liệu vào là 10 , 30. Làm đúng quy tắc với dữ liệu đã cho thì được 90. Kết quả cần in là 90." },
    { input: "13\n15\n", output: "1365", explain: "Dữ liệu vào là 13 , 15. Làm đúng quy tắc với dữ liệu đã cho thì được 1365. Kết quả cần in là 1365." },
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
  let now = 0;
  let moc = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    now = ((((h)*(60)))+(m));
    moc = ((12)*(60));
    if ((now<=moc)) {
      return ((moc)-(now));
    }
    return ((((moc)+(((24)*(60)))))-(now));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin }, { h: limit.hmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(h, m):\n    now = h * 60 + m\n    moc = 12 * 60\n    if now <= moc:\n        return moc - now\n    return moc + 24 * 60 - now\n\nh = int(input())\nm = int(input())\nprint(solve(h, m))" },
  starter: "def solve(h, m):\n    return 0\n\nh = int(input())\nm = int(input())\nprint(solve(h, m))",
  idea: "Phút đến 12 giờ, qua rồi thì cộng 24 giờ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cathoi",
  cat: "ngaygio",
  level: "nc",
  rank: 7,
  title: "TIẾT HỌC",
  tep: "CATHOI",
  story: "Trên sân khấu công viên 29 tháng 3, đội sao đỏ đang tập một tiết mục. Bảo phụ trách xếp các tiết 45 phút và nghỉ 10. Mỗi tiết dài 45 phút hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Còn đủ 45 phút thì mở một tiết nếu sau tiết đó vẫn còn đủ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 50 phút xếp được 1 tiết và còn dư 5 phút. Viết kết quả của số tiết trọn vẹn và số phút còn dư.",
  yeuCau: "Với p phút, xếp tối đa các tiết 45 phút. Giữa hai tiết phải có 10 phút nghỉ. In số tiết và số phút dư.",
  inputSpec: "Dòng duy nhất ghi số nguyên p — số phút còn lại của buổi (40 ≤ p ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: số tiết học trọn vẹn và số phút còn dư.",
  gioiHan: "40 ≤ p ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 40 ≤ p ≤ 300; 60% số test còn lại ứng với 40 ≤ p ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "40 ≤ p ≤ 300", limit: {"pmin": 40, "pmax": 300} },
    { percent: 60, note: "40 ≤ p ≤ 1000000", limit: {"pmin": 40, "pmax": 1000000} }
  ],
  examples: [
    { input: "50\n", output: "1 5", explain: "Dữ liệu vào là 50. Làm đúng quy tắc với dữ liệu đã cho thì được 1 5. Kết quả cần in là 1 5." },
    { input: "110\n", output: "2 10", explain: "Dữ liệu vào là 110. Làm đúng quy tắc với dữ liệu đã cho thì được 2 10. Kết quả cần in là 2 10." },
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
  const p = o.p;
  let d = 0;
  let used = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    used = 0;
    while ((((used)+(45))<=p)) {
      used = ((used)+(45));
      d = ((d)+(1));
      if ((((((used)+(10)))+(45))<=p)) {
        used = ((used)+(10));
      }
    }
    return [d,((p)-(used))];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ p: limit.pmin }, { p: limit.pmax }];
},
  dapAn: { python: "def solve(p):\n    d = 0\n    used = 0\n    while used + 45 <= p:\n        used = used + 45\n        d = d + 1\n        if used + 10 + 45 <= p:\n            used = used + 10\n    return (d, p - used)\n\np = int(input())\nket = solve(p)\nprint(*ket)" },
  starter: "def solve(p):\n    return [0]\n\np = int(input())\nket = solve(p)\nprint(*ket)",
  idea: "Trừ 45 khi đủ tiết, chỉ trừ 10 nếu còn đủ một tiết nữa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demt7",
  cat: "ngaygio",
  level: "nc",
  rank: 8,
  title: "THỨ BẢY LẺ",
  tep: "DEMT7",
  story: "Mưa lất phất ngoài cửa, câu lạc bộ tin học ở lại nhà thiếu nhi quận. Trang đề nghị cả lớp đếm thứ Bảy rơi vào ngày lẻ. Ngày được đánh số từ 1 hôm nay, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Đi lần lượt từng ngày sang ngày thì thứ tăng một gặp thứ Bảy, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 18 ngày bắt đầu từ thứ 4 thì có 2 ngày thứ. Tìm giúp tổ số ngày vừa là thứ Bảy vừa có số thứ tự lẻ.",
  yeuCau: "Trong songay ngày, ngày 1 là thứ k. Đếm số ngày vừa là thứ Bảy vừa mang số thứ tự lẻ.",
  inputSpec: "Dòng 1 ghi số nguyên songay — số ngày của khoảng (8 ≤ songay ≤ 40). Dòng 2 ghi số nguyên k — thứ của ngày số 1, 0 là Chủ nhật (0 ≤ k ≤ 6).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "8 ≤ songay ≤ 40; 0 ≤ k ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 8 ≤ songay ≤ 24; 0 ≤ k ≤ 6; 60% số test còn lại ứng với 8 ≤ songay ≤ 40; 0 ≤ k ≤ 6.",
  kieu: "so",
  subs: [
    { percent: 40, note: "8 ≤ songay ≤ 24; 0 ≤ k ≤ 6", limit: {"songaymin": 8, "songaymax": 24, "kmin": 0, "kmax": 6} },
    { percent: 60, note: "8 ≤ songay ≤ 40; 0 ≤ k ≤ 6", limit: {"songaymin": 8, "songaymax": 40, "kmin": 0, "kmax": 6} }
  ],
  examples: [
    { input: "18\n4\n", output: "2", explain: "Dữ liệu vào là 18 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "15\n1\n", output: "1", explain: "Dữ liệu vào là 15 , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
  ],
  gen: function (rng, limit) {
  return {
    songay: rng.int(limit.songaymin, limit.songaymax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.songay, limit.songaymin, limit.songaymax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.songay) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    songay: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const songay = o.songay;
  const k = o.k;
  let d = 0;
  let ngay = 0;
  let thu = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    ngay = 1;
    thu = k;
    while ((ngay<=songay)) {
      if ((thu===6)) {
        if ((((ngay)%(2))===1)) {
          d = ((d)+(1));
        }
      }
      ngay = ((ngay)+(1));
      thu = ((thu)+(1));
      if ((thu===7)) {
        thu = 0;
      }
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ songay: limit.songaymin, k: limit.kmin }, { songay: limit.songaymax, k: limit.kmax }];
},
  dapAn: { python: "def solve(songay, k):\n    d = 0\n    ngay = 1\n    thu = k\n    while ngay <= songay:\n        if thu == 6:\n            if ngay % 2 == 1:\n                d = d + 1\n        ngay = ngay + 1\n        thu = thu + 1\n        if thu == 7:\n            thu = 0\n    return d\n\nsongay = int(input())\nk = int(input())\nprint(solve(songay, k))" },
  starter: "def solve(songay, k):\n    return 0\n\nsongay = int(input())\nk = int(input())\nprint(solve(songay, k))",
  idea: "Đi từng ngày, thứ Bảy và số ngày lẻ thì đếm.",
  choAm: false
});

