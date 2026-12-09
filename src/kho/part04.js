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

