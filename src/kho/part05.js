/* Kho bài gốc, sinh bởi tools/sinh_kho.py */
SoanDe.dangKyBai({
  id: "giua",
  cat: "dayso",
  level: "de",
  rank: 10,
  title: "BỎ HAI ĐẦU",
  tep: "GIUA",
  story: "Sáng thứ bảy, câu lạc bộ cờ vua đông hơn thường lệ. Huy cùng lớp 3/1 đang giữ lại các số không đứng ở hai. Phần tử đầu và phần tử cuối bị, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từ phần tử thứ hai đến sát phần tử cuối ghi lần lượt, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 2 5 7 4 còn lại 5 và 7. Báo lại cho cô các số ở giữa dãy, bỏ số đầu và số cuối.",
  yeuCau: "In các phần tử của dãy trừ phần tử đầu tiên và phần tử cuối cùng, giữ nguyên thứ tự.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra các số ở giữa trên một dòng, giữ nguyên thứ tự, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "4\n2 5 7 4\n", output: "5 7", explain: "Dữ liệu vào là 4 , 2 5 7 4. Làm đúng quy tắc với dữ liệu đã cho thì được 5 7. Kết quả cần in là 5 7." },
    { input: "5\n3 1 8 2 9\n", output: "1 8 2", explain: "Dữ liệu vào là 5 , 3 1 8 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 1 8 2. Kết quả cần in là 1 8 2." },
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
    while ((i<((n)-(1)))) {
      b.push(a[i]);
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 1\n    while i < n - 1:\n        b.append(a[i])\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Lấy a[1] đến a[n-2].",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bangnhau",
  cat: "dayso",
  level: "de",
  rank: 11,
  title: "CẢ DÃY BẰNG NHAU",
  tep: "BANGNHAU",
  story: "Nhân dịp hội khỏe phù đổng, lớp 3/4 nhận một việc ở phòng âm nhạc. Bạn Ngọc xung phong xem mọi số trong dãy có bằng nhau. Chỉ cần một số khác số đầu tiên, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. So từng số phía sau với số đứng đầu gặp số khác thì in NO, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 4 4 in YES dãy 4 4 5 in NO. Lập kết quả cho YES nếu mọi phần tử bằng nhau, NO nếu không.",
  yeuCau: "Cho biết mọi phần tử trong dãy có bằng nhau hay không.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "3\n4 4 4\n", output: "YES", explain: "Dữ liệu vào là 3 , 4 4 4. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n4 4 5\n", output: "NO", explain: "Dữ liệu vào là 3 , 4 4 5. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
      if ((a[i]!==a[0])) {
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
  dapAn: { python: "def solve(n, a):\n    i = 1\n    while i < n:\n        if a[i] != a[0]:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So với phần tử đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tonghai",
  cat: "dayso",
  level: "de",
  rank: 12,
  title: "HAI ĐẦU CỘNG",
  tep: "TONGHAI",
  story: "Sáng nay xưởng gấp giấy thoang thoảng mùi giấy mới. Long mở vở, cùng lớp 4/2 cộng số đứng đầu với số đứng cuối. Chỉ hai vị trí đầu và cuối, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Lấy phần tử đầu tiên cộng với phần tử cuối cùng rồi in tổng đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 5 7 4 có tổng hai đầu là 6. Xác định giúp các bạn tổng của phần tử đầu và phần tử cuối.",
  yeuCau: "Tính tổng phần tử đầu tiên và phần tử cuối cùng của dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 50} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "4\n2 5 7 4\n", output: "6", explain: "Dữ liệu vào là 4 , 2 5 7 4. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "5\n3 1 8 2 9\n", output: "12", explain: "Dữ liệu vào là 5 , 3 1 8 2 9. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((a[0])+(a[((n)-(1))]));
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
  dapAn: { python: "def solve(n, a):\n    return a[0] + a[n - 1]\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "a[0] + a[n-1].",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capdoi",
  cat: "dayso",
  level: "tb",
  rank: 10,
  title: "CẶP GẤP ĐÔI",
  tep: "CAPDOI",
  story: "Cô giáo kéo bảng ở vườn cây của trường và gọi Mai. lớp 4/5 im lặng để nghe cách đếm cặp đứng cạnh mà số sau gấp. Chỉ xét hai phần tử đứng sát nhau, nên thầy cho thêm một phút yên lặng để mỗi bạn tự nhẩm lại quy tắc vừa được nghe. Đi từ phần tử thứ hai nếu số đó bằng số ngay trước cộng số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 4 8 3 có hai cặp gấp đôi là 2. Đưa ra số cặp đứng cạnh mà số sau gấp đôi số trước.",
  yeuCau: "Đếm số vị trí mà phần tử đúng bằng phần tử đứng ngay trước cộng với chính phần tử đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 3, "nmax": 30, "amin": 1, "amax": 40} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "4\n2 4 8 3\n", output: "2", explain: "Dữ liệu vào là 4 , 2 4 8 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "5\n1 2 4 7 14\n", output: "3", explain: "Dữ liệu vào là 5 , 1 2 4 7 14. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      if ((a[i]===((a[((i)-(1))])+(a[((i)-(1))])))) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 1\n    while i < n:\n        if a[i] == a[i - 1] + a[i - 1]:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "a[i] bằng a[i-1] cộng a[i-1].",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vuotb",
  cat: "dayso",
  level: "tb",
  rank: 11,
  title: "VƯỢT MỨC",
  tep: "VUOTTB",
  story: "Sau tiết chào cờ, lớp 5/1 kéo ra ao cá phía sau. Khôi cầm phấn, bắt đầu lấy các số lớn hơn mức trung bình. Mức trung bình là tổng chia số phần, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng cả dãy rồi chia cho số phần tử lấy phần nguyên sau đó ghi, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 6 có tổng 12 mức 3 nên chỉ. Hãy tính các phần tử lớn hơn phần nguyên của trung bình cộng.",
  yeuCau: "Tính phần nguyên của trung bình cộng, rồi in các phần tử lớn hơn mức đó, giữ nguyên thứ tự.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra các số lớn hơn phần nguyên của trung bình, giữ thứ tự ban đầu, trên một dòng.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n1 2 3 6\n", output: "6", explain: "Dữ liệu vào là 4 , 1 2 3 6. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "4\n2 2 5 9\n", output: "5 9", explain: "Dữ liệu vào là 4 , 2 2 5 9. Làm đúng quy tắc với dữ liệu đã cho thì được 5 9. Kết quả cần in là 5 9." },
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
  let tb = 0;
  let b = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      i = ((i)+(1));
    }
    tb = Math.floor((s)/(n));
    b = [];
    i = 0;
    while ((i<n)) {
      if ((a[i]>tb)) {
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i]\n        i = i + 1\n    tb = s // n\n    b = []\n    i = 0\n    while i < n:\n        if a[i] > tb:\n            b.append(a[i])\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Hai lượt: lấy trung bình nguyên rồi liệt kê số lớn hơn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chenhday",
  cat: "dayso",
  level: "tb",
  rank: 12,
  title: "CHÊNH DÃY",
  tep: "CHENHDAY",
  story: "Na đến khu trại hè từ sớm, xếp sẵn đồ dùng. Khi lớp 5/2 vào đủ, cả nhóm tính chênh giữa số lớn nhất và số. Đi một lượt để nhớ cả số nhỏ, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Vừa đi vừa cập nhật số nhỏ và số lớn cuối cùng lấy số lớn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 8 2 5 có số lớn 8 và số nhỏ. Các bạn cần tìm hiệu giữa phần tử lớn nhất và phần tử nhỏ nhất.",
  yeuCau: "Tính hiệu giữa số lớn nhất và số nhỏ nhất trong dãy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 50; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 2, "nmax": 30, "amin": 1, "amax": 50} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "4\n3 8 2 5\n", output: "6", explain: "Dữ liệu vào là 4 , 3 8 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "5\n4 4 7 1 9\n", output: "8", explain: "Dữ liệu vào là 5 , 4 4 7 1 9. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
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
    return ((hi)-(lo));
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
  dapAn: { python: "def solve(n, a):\n    lo = a[0]\n    hi = a[0]\n    i = 1\n    while i < n:\n        if a[i] < lo:\n            lo = a[i]\n        if a[i] > hi:\n            hi = a[i]\n        i = i + 1\n    return hi - lo\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Một lượt lấy max và min rồi trừ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demdoan",
  cat: "dayso",
  level: "nc",
  rank: 7,
  title: "ĐOẠN CHIA HẾT BA",
  tep: "DEMDOAN",
  story: "Trên bàn ở xe buýt đưa đón có một tờ giấy ghi quy tắc. Dũng đọc to cho lớp 5/3 rồi cùng đếm đoạn liên tiếp có tổng chia hết. Một đoạn là một khúc liên tiếp gồm, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Với mỗi vị trí bắt đầu cộng dần sang phải mỗi lần tổng chia hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 có ba đoạn là 1 2 cả dãy. Cô nhờ cả lớp xác định số đoạn liên tiếp có tổng chia hết cho 3.",
  yeuCau: "Đếm số đoạn con liên tiếp có tổng chia hết cho 3.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 50).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 15; 60% số test còn lại ứng với 3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 50.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 15", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 15} },
    { percent: 60, note: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 3, "nmax": 400, "amin": 1, "amax": 50} }
  ],
  examples: [
    { input: "4\n1 2 4 5\n", output: "4", explain: "Dữ liệu vào là 4 , 1 2 4 5. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "4\n3 1 2 3\n", output: "6", explain: "Dữ liệu vào là 4 , 3 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let s = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      s = 0;
      j = i;
      while ((j<n)) {
        s = ((s)+(a[j]));
        if ((((s)%(3))===0)) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        s = 0\n        j = i\n        while j < n:\n            s = s + a[j]\n            if s % 3 == 0:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Mọi đoạn con, đếm tổng chia hết cho 3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "listang",
  cat: "dayso",
  level: "nc",
  rank: 8,
  title: "DÃY CON TĂNG DÀI",
  tep: "LISTANG",
  story: "Buổi sinh hoạt ở phòng tập nấu ăn vừa kết thúc. tổ trực nhật ở lại, nhờ Thảo tìm dãy con tăng nghiêm ngặt dài nhất. Dãy con không cần đứng liền hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Với mỗi vị trí tìm cách nối sau một số nhỏ hơn đứng trước sao, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 2 5 4 6 chọn được 1 3 5. In ra độ dài dãy con tăng nghiêm ngặt dài nhất.",
  yeuCau: "Tìm độ dài lớn nhất của một dãy con tăng nghiêm ngặt, không cần các số đứng liền nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 15, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 3, "nmax": 400, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "6\n1 3 2 5 4 6\n", output: "4", explain: "Dữ liệu vào là 6 , 1 3 2 5 4 6. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "4\n4 1 2 3\n", output: "3", explain: "Dữ liệu vào là 4 , 4 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let dp = 0;
  let i = 0;
  let best = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dp = [];
    i = 0;
    while ((i<n)) {
      dp.push(1);
      i = ((i)+(1));
    }
    best = 1;
    i = 1;
    while ((i<n)) {
      j = 0;
      while ((j<i)) {
        if ((a[j]<a[i])) {
          if ((((dp[j])+(1))>dp[i])) {
            dp[i] = ((dp[j])+(1));
          }
        }
        j = ((j)+(1));
      }
      if ((dp[i]>best)) {
        best = dp[i];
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
  dapAn: { python: "def solve(n, a):\n    dp = []\n    i = 0\n    while i < n:\n        dp.append(1)\n        i = i + 1\n    best = 1\n    i = 1\n    while i < n:\n        j = 0\n        while j < i:\n            if a[j] < a[i]:\n                if dp[j] + 1 > dp[i]:\n                    dp[i] = dp[j] + 1\n            j = j + 1\n        if dp[i] > best:\n            best = dp[i]\n        i = i + 1\n    return best\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Quy hoạch mỗi vị trí nối sau một số nhỏ hơn bên trái.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chucuoi",
  cat: "xau",
  level: "de",
  rank: 10,
  title: "CHỮ CUỐI",
  tep: "CHUCUOI",
  story: "Gió nhẹ ngoài hội chợ sách. Phúc trải các mảnh giấy xuống đất và đội sao đỏ cùng lấy chữ đứng ở cuối xâu. Xâu chỉ gồm chữ thường và có ít, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Đếm số chữ rồi lấy đúng chữ ở vị trí cuối cùng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự, và không bỏ sót ý. Ví dụ xâu hello có chữ cuối là o. Giúp Phúc tìm chữ cuối cùng của xâu.",
  yeuCau: "In chữ cuối cùng của xâu s.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 100).",
  outputSpec: "In ra đúng một chữ, là chữ cuối của xâu.",
  gioiHan: "độ dài xâu từ 2 đến 100.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 100.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 100", limit: {"lmin": 2, "lmax": 100} }
  ],
  examples: [
    { input: "hello\n", output: "o", explain: "Dữ liệu vào là hello. Làm đúng quy tắc với dữ liệu đã cho thì được o. Kết quả cần in là o." },
    { input: "python\n", output: "n", explain: "Dữ liệu vào là python. Làm đúng quy tắc với dữ liệu đã cho thì được n. Kết quả cần in là n." },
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
    return s[(((s).length)-(1))];
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    return s[len(s) - 1]\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Lấy ký tự cuối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demmot",
  cat: "xau",
  level: "de",
  rank: 11,
  title: "ĐẾM MỘT CHỮ",
  tep: "DEMMOT",
  story: "Trong sân hội khỏe, tiếng cười còn vang. Giang vỗ tay ra hiệu, câu lạc bộ tin học bắt đầu đếm một chữ cái được chỉ định. Số k cho biết chữ cần đếm, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đổi k thành đúng một chữ cái rồi đi hết xâu gặp chữ đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu banana với k bằng 1 thì chữ b xuất hiện 1. Cho biết số lần chữ cái thứ k xuất hiện trong xâu.",
  yeuCau: "Đếm số lần chữ cái tương ứng với k xuất hiện trong s. k bằng 0 là a, k bằng 1 là b, cứ thế.",
  inputSpec: "Dòng 1 ghi một xâu — xâu chữ thường (độ dài từ 2 đến 1000). Dòng 2 ghi số nguyên k — số thứ tự của chữ trong bảng, 0 là a (0 ≤ k ≤ 25).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 1000; 0 ≤ k ≤ 25.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 20; 0 ≤ k ≤ 10; 60% số test còn lại ứng với độ dài xâu từ 2 đến 1000; 0 ≤ k ≤ 25.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 20; 0 ≤ k ≤ 10", limit: {"lmin": 2, "lmax": 20, "kmin": 0, "kmax": 10} },
    { percent: 60, note: "độ dài xâu từ 2 đến 1000; 0 ≤ k ≤ 25", limit: {"lmin": 2, "lmax": 1000, "kmin": 0, "kmax": 25} }
  ],
  examples: [
    { input: "banana\n1\n", output: "1", explain: "Dữ liệu vào là banana , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "banana\n13\n", output: "2", explain: "Dữ liệu vào là banana , 13. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    ch = String.fromCharCode(((("a").charCodeAt(0))+(k)));
    d = 0;
    i = 0;
    while ((i<(s).length)) {
      if ((s[i]===ch)) {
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
  return [{ s: "a".repeat(limit.lmin), k: limit.kmin }, { s: "a".repeat(limit.lmax), k: limit.kmax }];
},
  dapAn: { python: "def solve(s, k):\n    ch = chr(ord('a') + k)\n    d = 0\n    i = 0\n    while i < len(s):\n        if s[i] == ch:\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))" },
  starter: "def solve(s, k):\n    return 0\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))",
  idea: "Đổi k thành chữ rồi đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "diemchu",
  cat: "xau",
  level: "de",
  rank: 12,
  title: "ĐIỂM CHỮ",
  tep: "DIEMCHU",
  story: "Thầy tổng phụ trách ghé lễ khai giảng đúng lúc lớp 3/1 đang rối. Thầy nhờ Hiếu tính điểm của các chữ b và d. Chữ b được 1 điểm hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi hết xâu gặp b thì cộng 1 gặp d thì cộng 2 các chữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu bad có b và d nên được 3 điểm. Viết kết quả của tổng điểm của các chữ b và d trong xâu.",
  yeuCau: "Tính điểm của xâu, biết chữ b được 1 điểm và chữ d được 2 điểm.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 1000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 1000", limit: {"lmin": 2, "lmax": 1000} }
  ],
  examples: [
    { input: "bad\n", output: "3", explain: "Dữ liệu vào là bad. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "ddb\n", output: "5", explain: "Dữ liệu vào là ddb. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
      if ((s[i]==="b")) {
        d = ((d)+(1));
      }
      if ((s[i]==="d")) {
        d = ((d)+(2));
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
  dapAn: { python: "def solve(s):\n    d = 0\n    i = 0\n    while i < len(s):\n        if s[i] == 'b':\n            d = d + 1\n        if s[i] == 'd':\n            d = d + 2\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "b cộng 1, d cộng 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xenhai",
  cat: "xau",
  level: "tb",
  rank: 10,
  title: "XEN HAI XÂU",
  tep: "XENHAI",
  story: "Cuối buổi ở đêm Trung thu xóm, lớp 3/4 còn một việc chưa xong. Ly ngồi xuống và ghép xen kẽ chữ của hai xâu. Lần lượt lấy một chữ của xâu trước, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Ở mỗi vị trí nếu xâu nào còn chữ thì viết chữ đó xâu hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ ghép abc với wxyz được awbxcyz. Tìm giúp tổ xâu ghép xen từ hai xâu đã cho.",
  yeuCau: "Ghép hai xâu bằng cách lần lượt lấy một chữ mỗi xâu. Xâu nào còn chữ thì viết tiếp.",
  inputSpec: "Dòng 1 ghi xâu thứ nhất — xâu thứ nhất (độ dài từ 2 đến 200). Dòng 2 ghi xâu thứ hai — xâu thứ hai (độ dài từ 2 đến 200).",
  outputSpec: "In ra một xâu là kết quả đã ghép xen.",
  gioiHan: "xâu thứ nhất dài 2 đến 200; xâu thứ hai dài 2 đến 200.",
  rangBuoc: "Có 40% số test ứng với xâu thứ nhất dài 2 đến 8; xâu thứ hai dài 2 đến 8; 60% số test còn lại ứng với xâu thứ nhất dài 2 đến 200; xâu thứ hai dài 2 đến 200.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "xâu thứ nhất dài 2 đến 8; xâu thứ hai dài 2 đến 8", limit: {"lmin": 2, "lmax": 8, "l2min": 2, "l2max": 8} },
    { percent: 60, note: "xâu thứ nhất dài 2 đến 200; xâu thứ hai dài 2 đến 200", limit: {"lmin": 2, "lmax": 200, "l2min": 2, "l2max": 200} }
  ],
  examples: [
    { input: "abc\nwxyz\n", output: "awbxcyz", explain: "Dữ liệu vào là abc , wxyz. Làm đúng quy tắc với dữ liệu đã cho thì được awbxcyz. Kết quả cần in là awbxcyz." },
    { input: "home\ncat\n", output: "hcoamte", explain: "Dữ liệu vào là home , cat. Làm đúng quy tắc với dữ liệu đã cho thì được hcoamte. Kết quả cần in là hcoamte." },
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
  let r = 0;
  let i = 0;
  let n = 0;
  let m = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    r = "";
    i = 0;
    n = (s).length;
    m = (t).length;
    while ((((i<n)) || ((i<m)))) {
      if ((i<n)) {
        r = ((r)+(s[i]));
      }
      if ((i<m)) {
        r = ((r)+(t[i]));
      }
      i = ((i)+(1));
    }
    return r;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin), t: "a".repeat(limit.l2min) }, { s: "a".repeat(limit.lmax), t: "a".repeat(limit.l2max) }];
},
  dapAn: { python: "def solve(s, t):\n    r = ''\n    i = 0\n    n = len(s)\n    m = len(t)\n    while i < n or i < m:\n        if i < n:\n            r = r + s[i]\n        if i < m:\n            r = r + t[i]\n        i = i + 1\n    return r\n\ns = input().strip()\nt = input().strip()\nprint(solve(s, t))" },
  starter: "def solve(s, t):\n    return \"\"\n\ns = input().strip()\nt = input().strip()\nprint(solve(s, t))",
  idea: "Lần lượt lấy ký tự cùng vị trí của hai xâu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doichu",
  cat: "xau",
  level: "tb",
  rank: 11,
  title: "ĐỔI CHỮ A",
  tep: "DOICHU",
  story: "lớp 4/2 tổ chức trò chơi nhỏ tại nhà văn hóa phường. Phần của Sơn là đổi mọi chữ a thành chữ b. Các chữ khác chữ a được giữ nguyên, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đi từ trái sang phải gặp a thì viết b gặp chữ khác thì viết, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu banana sau khi đổi thành bbnbnb. Báo lại cho cô xâu mới sau khi mọi chữ a đã thành chữ b.",
  yeuCau: "Tạo xâu mới bằng cách đổi mọi chữ a trong s thành chữ b, các chữ khác giữ nguyên.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000).",
  outputSpec: "In ra xâu mới sau khi đổi chữ.",
  gioiHan: "độ dài xâu từ 2 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000", limit: {"lmin": 2, "lmax": 2000} }
  ],
  examples: [
    { input: "banana\n", output: "bbnbnb", explain: "Dữ liệu vào là banana. Làm đúng quy tắc với dữ liệu đã cho thì được bbnbnb. Kết quả cần in là bbnbnb." },
    { input: "mama\n", output: "mbmb", explain: "Dữ liệu vào là mama. Làm đúng quy tắc với dữ liệu đã cho thì được mbmb. Kết quả cần in là mbmb." },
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
      if ((s[i]==="a")) {
        t = ((t)+("b"));
      } else {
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
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        if s[i] == 'a':\n            t = t + 'b'\n        else:\n            t = t + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Thay a bằng b khi ghép xâu mới.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xaukhac",
  cat: "xau",
  level: "tb",
  rank: 12,
  title: "CHỮ KHÁC NHAU",
  tep: "XAUKHAC",
  story: "Một hộp đồ được chuyển tới hiệu sách trên đường Hà Huy Tập. Trâm mở nắp, mời lớp 4/5 cùng xem các chữ trong xâu có khác nhau. Mỗi chữ cái chỉ được xuất hiện nhiều, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đánh dấu từng chữ đã gặp nếu một chữ bị gặp lần thứ hai, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu abc in YES xâu abca in NO vì chữ a lặp. Lập kết quả cho YES nếu mọi chữ khác nhau, NO nếu có chữ lặp.",
  yeuCau: "Cho biết trong xâu có hai vị trí cùng một chữ cái hay không. In YES nếu mọi chữ đều khác nhau.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 26).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "độ dài xâu từ 2 đến 26.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 26.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 26", limit: {"lmin": 2, "lmax": 26} }
  ],
  examples: [
    { input: "abc\n", output: "YES", explain: "Dữ liệu vào là abc. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "abca\n", output: "NO", explain: "Dữ liệu vào là abca. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let v = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    i = 0;
    while ((i<26)) {
      b.push(0);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<(s).length)) {
      v = (((s[i]).charCodeAt(0))-(("a").charCodeAt(0)));
      b[v] = ((b[v])+(1));
      if ((b[v]>1)) {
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
  dapAn: { python: "def solve(s):\n    b = []\n    i = 0\n    while i < 26:\n        b.append(0)\n        i = i + 1\n    i = 0\n    while i < len(s):\n        v = ord(s[i]) - ord('a')\n        b[v] = b[v] + 1\n        if b[v] > 1:\n            return False\n        i = i + 1\n    return True\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s):\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Mảng 26 ô, gặp lần hai thì NO.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "stackxoa",
  cat: "xau",
  level: "nc",
  rank: 7,
  title: "XÓA CẶP GIỐNG",
  tep: "STACKXOA",
  story: "Trên sân khấu tiệm bánh gần trường, lớp 5/1 đang tập một tiết mục. cô Hoa phụ trách xóa ngay hai chữ giống nhau vừa đứng. Mỗi lần chữ mới giống chữ đang ở, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Đọc từ trái sang phải nếu chữ mới khác chữ cuối của phần đang giữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu abbaca lần lượt còn a ab a rỗng c rồi ca. Xác định giúp các bạn xâu còn lại sau khi xóa hết các cặp giống nhau vừa kề.",
  yeuCau: "Đọc xâu từ trái sang phải. Chữ mới trùng chữ cuối của phần đang giữ thì xóa chữ cuối đó, khác thì viết thêm. In phần còn lại.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 2000).",
  outputSpec: "In ra xâu còn lại. Nếu không còn chữ nào thì in một dòng trống.",
  gioiHan: "độ dài xâu từ 2 đến 2000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 2000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 2000", limit: {"lmin": 2, "lmax": 2000} }
  ],
  examples: [
    { input: "abbaca\n", output: "ca", explain: "Dữ liệu vào là abbaca. Làm đúng quy tắc với dữ liệu đã cho thì được ca. Kết quả cần in là ca." },
    { input: "aabbc\n", output: "c", explain: "Dữ liệu vào là aabbc. Làm đúng quy tắc với dữ liệu đã cho thì được c. Kết quả cần in là c." },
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
  let n = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    i = 0;
    while ((i<(s).length)) {
      n = (t).length;
      if ((n>0)) {
        if ((t[((n)-(1))]===s[i])) {
          t = t.slice(0,((n)-(1)));
        } else {
          t = ((t)+(s[i]));
        }
      } else {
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
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        n = len(t)\n        if n > 0:\n            if t[n - 1] == s[i]:\n                t = t[0:n - 1]\n            else:\n                t = t + s[i]\n        else:\n            t = t + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Ngăn xếp chữ, trùng đỉnh thì bỏ đỉnh.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demmau",
  cat: "xau",
  level: "nc",
  rank: 8,
  title: "ĐẾM MẪU",
  tep: "DEMMAU",
  story: "Mưa lất phất ngoài cửa, lớp 5/2 ở lại bưu điện nhỏ. thầy Nam đề nghị cả lớp đếm số lần xâu mẫu xuất hiện. Mẫu có thể chồng lên nhau hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với mỗi chỗ bắt đầu còn đủ chỗ cho mẫu so từng chữ khớp hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ mẫu aba trong ababab xuất hiện ở hai chỗ bắt đầu. Đưa ra số vị trí mà xâu mẫu xuất hiện trong xâu lớn.",
  yeuCau: "Đếm số vị trí bắt đầu mà xâu t xuất hiện liền nhau trong xâu s. Hai lần xuất hiện có thể chồng lên nhau.",
  inputSpec: "Dòng 1 ghi xâu thứ nhất — xâu lớn (độ dài từ 2 đến 100000). Dòng 2 ghi xâu thứ hai — xâu mẫu cần tìm (độ dài từ 1 đến 15).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "xâu thứ nhất dài 2 đến 100000; xâu thứ hai dài 1 đến 15.",
  rangBuoc: "Có 40% số test ứng với xâu thứ nhất dài 2 đến 20; xâu thứ hai dài 1 đến 4; 60% số test còn lại ứng với xâu thứ nhất dài 2 đến 100000; xâu thứ hai dài 1 đến 15.",
  kieu: "so",
  subs: [
    { percent: 40, note: "xâu thứ nhất dài 2 đến 20; xâu thứ hai dài 1 đến 4", limit: {"lmin": 2, "lmax": 20, "l2min": 1, "l2max": 4} },
    { percent: 60, note: "xâu thứ nhất dài 2 đến 100000; xâu thứ hai dài 1 đến 15", limit: {"lmin": 2, "lmax": 100000, "l2min": 1, "l2max": 15} }
  ],
  examples: [
    { input: "ababab\naba\n", output: "2", explain: "Dữ liệu vào là ababab , aba. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "aaaa\naa\n", output: "3", explain: "Dữ liệu vào là aaaa , aa. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let d = 0;
  let i = 0;
  let j = 0;
  let khop = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    n = (s).length;
    m = (t).length;
    d = 0;
    i = 0;
    while ((((i)+(m))<=n)) {
      j = 0;
      khop = 1;
      while ((j<m)) {
        if ((s[((i)+(j))]!==t[j])) {
          khop = 0;
        }
        j = ((j)+(1));
      }
      if ((khop===1)) {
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
  return [{ s: "a".repeat(limit.lmin), t: "a".repeat(limit.l2min) }, { s: "a".repeat(limit.lmax), t: "a".repeat(limit.l2max) }];
},
  dapAn: { python: "def solve(s, t):\n    n = len(s)\n    m = len(t)\n    d = 0\n    i = 0\n    while i + m <= n:\n        j = 0\n        khop = 1\n        while j < m:\n            if s[i + j] != t[j]:\n                khop = 0\n            j = j + 1\n        if khop == 1:\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nt = input().strip()\nprint(solve(s, t))" },
  starter: "def solve(s, t):\n    return 0\n\ns = input().strip()\nt = input().strip()\nprint(solve(s, t))",
  idea: "So mẫu tại mọi vị trí bắt đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demkhong3",
  cat: "dem",
  level: "de",
  rank: 10,
  title: "KHÔNG CHIA BA",
  tep: "KHONG3",
  story: "Chiều thứ sáu, phòng y tế học đường đông hơn thường lệ. cô Lan cùng lớp 5/3 đang đếm các số từ 1 đến n không. Số 1 cũng được xét hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từ 1 đến n số nào không chia hết cho 3 thì đếm thêm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 10 có 7 số không chia hết cho 3. Hãy tính số lượng số từ 1 đến n không chia hết cho 3.",
  yeuCau: "Đếm có bao nhiêu số từ 1 đến n không chia hết cho 3.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên (4 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 100; 60% số test còn lại ứng với 4 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 100", limit: {"nmin": 4, "nmax": 100} },
    { percent: 60, note: "4 ≤ n ≤ 1000000", limit: {"nmin": 4, "nmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "7", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
    { input: "7\n", output: "5", explain: "Dữ liệu vào là 7. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
      if ((((i)%(3))!==0)) {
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
  dapAn: { python: "def solve(n):\n    d = 0\n    i = 1\n    while i <= n:\n        if i % 3 != 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm i từ 1 đến n nếu không chia hết cho 3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongbp5",
  cat: "dem",
  level: "de",
  rank: 11,
  title: "BÌNH PHƯƠNG BỎ BỘI",
  tep: "TONGBP5",
  story: "Nhân dịp giờ sinh hoạt sao, tổ trực nhật nhận một việc ở vườn rau của lớp. Bạn bác Tư xung phong cộng bình phương các số không chia hết. Những số chia hết cho 5 bị bỏ, nên tổ trưởng nhắc lại để bạn nào đến muộn cũng theo kịp. Đi từ 1 đến n nếu số không chia hết cho 5 thì cộng bình, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 6 bỏ số 5 tổng bình phương còn lại. Các bạn cần tìm tổng bình phương các số từ 1 đến n không chia hết cho 5.",
  yeuCau: "Tính tổng bình phương của các số từ 1 đến n, trừ các số chia hết cho 5.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên (4 ≤ n ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 40; 60% số test còn lại ứng với 4 ≤ n ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 40", limit: {"nmin": 4, "nmax": 40} },
    { percent: 60, note: "4 ≤ n ≤ 100000", limit: {"nmin": 4, "nmax": 100000} }
  ],
  examples: [
    { input: "6\n", output: "66", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 66. Kết quả cần in là 66." },
    { input: "8\n", output: "179", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 179. Kết quả cần in là 179." },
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
      if ((((i)%(5))!==0)) {
        s = ((s)+(((i)*(i))));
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        if i % 5 != 0:\n            s = s + i * i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng i*i nếu i không chia hết cho 5.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capsochan",
  cat: "dem",
  level: "de",
  rank: 12,
  title: "CẶP SỐ CHẴN",
  tep: "CAPCHAN",
  story: "Sáng nay bãi biển Xuân Thiều thoang thoảng mùi giấy mới. chú Hải mở vở, cùng đội sao đỏ đếm số cách chọn hai số chẵn. Hai số được chọn không cần đứng cạnh, và các bạn chép quy tắc vào mép vở trước khi cầm bút tính thử một phép nhỏ. Đếm có bao nhiêu số chẵn rồi tính số cách ghép hai số chẵn khác, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 4 6 8 có 4 số chẵn và ghép. Cô nhờ cả lớp xác định số cặp hai phần tử cùng chẵn, không tính thứ tự.",
  yeuCau: "Đếm số cách chọn hai phần tử khác nhau mà cả hai đều là số chẵn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "4\n2 4 6 8\n", output: "6", explain: "Dữ liệu vào là 4 , 2 4 6 8. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "5\n2 1 4 3 6\n", output: "3", explain: "Dữ liệu vào là 5 , 2 1 4 3 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let c = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    c = 0;
    i = 0;
    while ((i<n)) {
      if ((((a[i])%(2))===0)) {
        c = ((c)+(1));
      }
      i = ((i)+(1));
    }
    return Math.floor((((c)*(((c)-(1)))))/(2));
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
  dapAn: { python: "def solve(n, a):\n    c = 0\n    i = 0\n    while i < n:\n        if a[i] % 2 == 0:\n            c = c + 1\n        i = i + 1\n    return c * (c - 1) // 2\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đếm số chẵn rồi lấy tổ hợp chập 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demcsb",
  cat: "dem",
  level: "tb",
  rank: 10,
  title: "TỔNG CHỮ CHẴN",
  tep: "DEMCSB",
  story: "Cô giáo kéo bảng ở đồi thông Hòa Bắc và gọi bà Năm. câu lạc bộ tin học im lặng để nghe cách đếm số có tổng chữ số là số. Với từng số hôm nay của lớp, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Với mỗi số trong dãy cộng các chữ số của nó nếu tổng đó chẵn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ trong 12 13 và 7 chỉ số 13 có tổng chữ số. In ra số phần tử có tổng các chữ số là số chẵn.",
  yeuCau: "Đếm có bao nhiêu số trong dãy mà tổng các chữ số của nó là số chẵn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 100; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 100} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "3\n12 13 7\n", output: "1", explain: "Dữ liệu vào là 3 , 12 13 7. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "4\n22 10 5 8\n", output: "2", explain: "Dữ liệu vào là 4 , 22 10 5 8. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      x = a[i];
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
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        x = a[i]\n        s = 0\n        while x > 0:\n            s = s + x % 10\n            x = x // 10\n        if s % 2 == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Tổng chữ số chẵn thì đếm phần tử.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capuoc",
  cat: "dem",
  level: "tb",
  rank: 11,
  title: "CẶP CHIA HẾT",
  tep: "CAPUOC",
  story: "Sau tiết chào cờ, lớp 3/1 kéo ra làng gốm Non Nước. ông Bình cầm phấn, bắt đầu đếm cặp số mà số này chia hết. Mỗi cặp gồm hai vị trí khác nhau, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Xét mọi cặp hai vị trí nếu số này chia hết cho số kia hoặc, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 4 8 có ba cặp và cặp nào cũng chia. Giúp ông Bình tìm số cặp hai phần tử mà một số chia hết cho số còn lại.",
  yeuCau: "Đếm số cặp hai phần tử khác nhau sao cho một số chia hết cho số kia.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 2, "nmax": 400, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "3\n2 4 8\n", output: "3", explain: "Dữ liệu vào là 3 , 2 4 8. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n2 3 6 5\n", output: "2", explain: "Dữ liệu vào là 4 , 2 3 6 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
        if ((((((a[i])%(a[j]))===0)) || ((((a[j])%(a[i]))===0)))) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[i] % a[j] == 0 or a[j] % a[i] == 0:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Mọi cặp, một số chia hết cho số kia.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uocchia",
  cat: "dem",
  level: "tb",
  rank: 12,
  title: "CHIA CHO SỐ ĐẦU",
  tep: "UOCCHIA",
  story: "cô Yến đến xưởng đèn lồng từ sớm, xếp sẵn đồ dùng. Khi lớp 3/4 vào đủ, cả nhóm đếm số phía sau chia hết cho số. Số đứng đầu là mốc chia hôm nay, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Đi từ phần tử thứ hai đến hết nếu phần tử chia hết cho phần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy bắt đầu bằng 2 có ba số phía sau chia hết. Cho biết số phần tử đứng sau chia hết cho phần tử đầu.",
  yeuCau: "Đếm có bao nhiêu phần tử từ vị trí thứ hai trở đi chia hết cho phần tử đầu tiên.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 30; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 3, "nmax": 30, "amin": 1, "amax": 40} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "6\n2 3 4 5 6 8\n", output: "3", explain: "Dữ liệu vào là 6 , 2 3 4 5 6 8. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "5\n4 5 8 9 12\n", output: "2", explain: "Dữ liệu vào là 5 , 4 5 8 9 12. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
      if ((((a[i])%(a[0]))===0)) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 1\n    while i < n:\n        if a[i] % a[0] == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đếm a[i] chia hết cho a[0].",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demduoi",
  cat: "dem",
  level: "nc",
  rank: 7,
  title: "ĐOẠN KHÔNG VƯỢT",
  tep: "DEMDUOI",
  story: "Trên bàn ở sân cầu lông có một tờ giấy ghi quy tắc. Minh đọc to cho lớp 4/2 rồi cùng đếm đoạn liên tiếp có tổng không vượt. Đoạn gồm các phần tử đứng liền, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với mỗi chỗ bắt đầu cộng dần sang phải và đếm những đoạn có tổng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 với k bằng 5 có 5 đoạn đủ. Viết kết quả của số đoạn liên tiếp có tổng không vượt quá k.",
  yeuCau: "Đếm số đoạn con liên tiếp có tổng nhỏ hơn hoặc bằng k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi số nguyên k — tổng không được vượt (2 ≤ k ≤ 1000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 2 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 2 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 12; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 2 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 2 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 12", limit: {"nmin": 2, "nmax": 15, "kmin": 2, "kmax": 30, "amin": 1, "amax": 12} },
    { percent: 60, note: "2 ≤ n ≤ 300; 2 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 300, "kmin": 2, "kmax": 1000, "amin": 1, "amax": 20} }
  ],
  examples: [
    { input: "3\n5\n1 2 3\n", output: "5", explain: "Dữ liệu vào là 3 , 5 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "4\n4\n2 2 2 2\n", output: "7", explain: "Dữ liệu vào là 4 , 4 , 2 2 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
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
  let s = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      s = 0;
      j = i;
      while ((j<n)) {
        s = ((s)+(a[j]));
        if ((s<=k)) {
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
  dapAn: { python: "def solve(n, k, a):\n    d = 0\n    i = 0\n    while i < n:\n        s = 0\n        j = i\n        while j < n:\n            s = s + a[j]\n            if s <= k:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Mọi đoạn con, đếm nếu tổng không vượt k.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "prefixchan",
  cat: "dem",
  level: "nc",
  rank: 8,
  title: "TỔNG DỒN CHẴN",
  tep: "PREFIXCH",
  story: "Buổi sinh hoạt ở bể bơi thiếu nhi vừa kết thúc. lớp 4/5 ở lại, nhờ Lan ghi lại các tổng dồn là số chẵn. Tổng dồn tại một vị trí là tổng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từ trái sang phải cộng dồn từng số mỗi khi tổng dồn là số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 có các tổng dồn 1 3 và 6. Tìm giúp tổ các tổng dồn chẵn theo thứ tự xuất hiện.",
  yeuCau: "Tính tổng dồn từ trái sang phải và in những tổng dồn nào là số chẵn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra các tổng dồn chẵn trên một dòng, theo thứ tự từ trái sang phải. Nếu không có tổng nào thì in dòng trống.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n2 1 1 2\n", output: "2 4 6", explain: "Dữ liệu vào là 4 , 2 1 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2 4 6. Kết quả cần in là 2 4 6." },
    { input: "4\n1 1 1 1\n", output: "2 4", explain: "Dữ liệu vào là 4 , 1 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2 4. Kết quả cần in là 2 4." },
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
  let b = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    b = [];
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      if ((((s)%(2))===0)) {
        b.push(s);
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    b = []\n    i = 0\n    while i < n:\n        s = s + a[i]\n        if s % 2 == 0:\n            b.append(s)\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Cộng dồn, gặp tổng chẵn thì ghi lại.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nhaycoc",
  cat: "mophong",
  level: "de",
  rank: 10,
  title: "NHẢY DÀI DẦN",
  tep: "NHAYCOC",
  story: "Gió nhẹ ngoài nhà thi đấu quận. Hà trải các mảnh giấy xuống đất và lớp 5/1 cùng nhảy mỗi nhịp dài hơn nhịp trước. Nhịp đầu dài 1 mét hôm nay, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Cộng dần độ dài nhịp vào quãng đã nhảy và tăng độ dài nhịp thêm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ cần vượt 6 mét thì nhảy 1 rồi 2 rồi 3 hết. Báo lại cho cô số nhịp và vị trí dừng khi đã đạt hoặc vượt n.",
  yeuCau: "Ếch nhảy nhịp đầu 1 mét, mỗi nhịp sau dài hơn 1 mét. In số nhịp và vị trí khi vừa đạt hoặc vượt n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — độ dài cần vượt, tính bằng mét (2 ≤ n ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: số nhịp đã nhảy và vị trí dừng.",
  gioiHan: "2 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 100; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 100", limit: {"nmin": 2, "nmax": 100} },
    { percent: 60, note: "2 ≤ n ≤ 1000000", limit: {"nmin": 2, "nmax": 1000000} }
  ],
  examples: [
    { input: "6\n", output: "3 6", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3 6. Kết quả cần in là 3 6." },
    { input: "11\n", output: "5 15", explain: "Dữ liệu vào là 11. Làm đúng quy tắc với dữ liệu đã cho thì được 5 15. Kết quả cần in là 5 15." },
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
  let v = 0;
  let buoc = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    v = 0;
    buoc = 1;
    d = 0;
    while ((v<n)) {
      v = ((v)+(buoc));
      buoc = ((buoc)+(1));
      d = ((d)+(1));
    }
    return [d,v];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    v = 0\n    buoc = 1\n    d = 0\n    while v < n:\n        v = v + buoc\n        buoc = buoc + 1\n        d = d + 1\n    return (d, v)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Cộng 1, 2, 3, ... đến khi đủ n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uongnuoc",
  cat: "mophong",
  level: "de",
  rank: 11,
  title: "UỐNG NƯỚC",
  tep: "UONGNUOC",
  story: "Trong thư viện lưu động, tiếng cười còn vang. Khoa vỗ tay ra hiệu, lớp 5/2 bắt đầu uống từng ngụm dài hơn ngụm trước. Ngụm đầu uống 1 mililít hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Nếu chai còn đủ cho ngụm hiện tại thì uống và tăng ngụm thêm 3, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ chai 10 mililít uống được ngụm 1 và ngụm 4 còn 5. Lập kết quả cho số ngụm đã uống và lượng nước còn lại.",
  yeuCau: "Ngụm đầu 1 mililít, mỗi ngụm sau nhiều hơn 3. In số ngụm uống được và số mililít còn lại.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số mililít nước trong chai (3 ≤ n ≤ 1000000).",
  outputSpec: "In ra hai số trên một dòng: số ngụm đã uống và số mililít còn lại.",
  gioiHan: "3 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 100; 60% số test còn lại ứng với 3 ≤ n ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 100", limit: {"nmin": 3, "nmax": 100} },
    { percent: 60, note: "3 ≤ n ≤ 1000000", limit: {"nmin": 3, "nmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "2 5", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 2 5. Kết quả cần in là 2 5." },
    { input: "20\n", output: "3 8", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 3 8. Kết quả cần in là 3 8." },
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
  let mot = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    mot = 1;
    d = 0;
    while ((n>=mot)) {
      n = ((n)-(mot));
      d = ((d)+(1));
      mot = ((mot)+(3));
    }
    return [d,n];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    mot = 1\n    d = 0\n    while n >= mot:\n        n = n - mot\n        d = d + 1\n        mot = mot + 3\n    return (d, n)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Trừ 1, 4, 7, ... chừng nào còn đủ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "robotlui",
  cat: "mophong",
  level: "de",
  rank: 12,
  title: "ROBOT LÙI",
  tep: "ROBOTLUI",
  story: "Thầy tổng phụ trách ghé sân đình làng đúng lúc lớp 5/3 đang rối. Thầy nhờ My cho robot tiến hoặc lùi trên một đường. Lệnh 1 tiến một ô hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Gặp 1 thì tiến một ô gặp 2 thì đếm một lần bấm lùi, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ các lệnh 1 1 2 1 dừng ở ô 2. Xác định giúp các bạn vị trí cuối và số lần bấm lệnh lùi.",
  yeuCau: "Robot xuất phát ở ô 0. Lệnh 1 tiến một ô, lệnh 2 bấm lùi và chỉ lùi nếu chưa ở ô 0. In vị trí cuối và số lần bấm lùi.",
  inputSpec: "Dòng 1 ghi số nguyên n — số lệnh (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — lệnh, 1 là tiến và 2 là lùi (1 ≤ mỗi số ≤ 2).",
  outputSpec: "In ra hai số trên một dòng: vị trí cuối và số lần bấm lệnh lùi.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 2; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 2} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 2", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 2} }
  ],
  examples: [
    { input: "4\n1 1 2 1\n", output: "2 1", explain: "Dữ liệu vào là 4 , 1 1 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2 1. Kết quả cần in là 2 1." },
    { input: "4\n1 2 2 1\n", output: "1 2", explain: "Dữ liệu vào là 4 , 1 2 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1 2. Kết quả cần in là 1 2." },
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
  let pos = 0;
  let lui = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    pos = 0;
    lui = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]===1)) {
        pos = ((pos)+(1));
      } else {
        lui = ((lui)+(1));
        if ((pos>0)) {
          pos = ((pos)-(1));
        }
      }
      i = ((i)+(1));
    }
    return [pos,lui];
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
  dapAn: { python: "def solve(n, a):\n    pos = 0\n    lui = 0\n    i = 0\n    while i < n:\n        if a[i] == 1:\n            pos = pos + 1\n        else:\n            lui = lui + 1\n            if pos > 0:\n                pos = pos - 1\n        i = i + 1\n    return (pos, lui)\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Tiến khi gặp 1, đếm mọi lệnh 2 và chỉ lùi nếu còn ở sau 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vongnguoi",
  cat: "mophong",
  level: "tb",
  rank: 10,
  title: "VÒNG LOẠI NGƯỜI",
  tep: "VONGNGUOI",
  story: "Cuối buổi ở phòng thí nghiệm nhỏ, tổ trực nhật còn một việc chưa xong. Tuấn ngồi xuống và loại mỗi lượt một người cách một người. Người được đánh số từ 1 đến n, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Bắt đầu trước người số 1 mỗi lượt đếm một người rồi loại người kế, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 5 người thì người còn lại là người số 3. Đưa ra số của người còn lại sau cùng.",
  yeuCau: "n người đứng vòng tròn. Lần lượt loại mỗi người thứ hai cho đến khi còn một người. In số của người đó.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số người đứng vòng tròn (4 ≤ n ≤ 1500).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1500.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 40; 60% số test còn lại ứng với 4 ≤ n ≤ 1500.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 40", limit: {"nmin": 4, "nmax": 40} },
    { percent: 60, note: "4 ≤ n ≤ 1500", limit: {"nmin": 4, "nmax": 1500} }
  ],
  examples: [
    { input: "5\n", output: "3", explain: "Dữ liệu vào là 5. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "6\n", output: "5", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
    i = 0;
    while (((a).length>1)) {
      i = ((i)+(1));
      if ((i===(a).length)) {
        i = 0;
      }
      b = [];
      j = 0;
      while ((j<(a).length)) {
        if ((j!==i)) {
          b.push(a[j]);
        }
        j = ((j)+(1));
      }
      if ((i===(((a).length)-(1)))) {
        i = 0;
      }
      a = b;
    }
    return a[0];
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    a = []\n    i = 0\n    while i < n:\n        a.append(i + 1)\n        i = i + 1\n    i = 0\n    while len(a) > 1:\n        i = i + 1\n        if i == len(a):\n            i = 0\n        b = []\n        j = 0\n        while j < len(a):\n            if j != i:\n                b.append(a[j])\n            j = j + 1\n        if i == len(a) - 1:\n            i = 0\n        a = b\n    return a[0]\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Danh sách vòng, mỗi lượt bỏ người cách một.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ocnghi",
  cat: "mophong",
  level: "tb",
  rank: 11,
  title: "ỐC NGÀY NGHỈ",
  tep: "OCNGHI",
  story: "đội sao đỏ tổ chức trò chơi nhỏ tại vườn dừa ngoại thành. Phần của An là tính số ngày ốc leo khi có ngày. Ngày thứ 3 hôm nay của lớp, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Mỗi ngày tăng số ngày nếu không phải ngày chia hết cho 3 thì leo, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ giếng 8 mét ngày leo 5 và đêm tuột 1 thì tới. Hãy tính số ngày ốc chạm miệng giếng.",
  yeuCau: "Ốc ngày thường leo u mét, cứ ngày chia hết cho 3 thì nghỉ không leo. Đêm tuột d mét nhưng không âm, và ngày chạm miệng thì không tuột. Tính số ngày.",
  inputSpec: "Dòng 1 ghi số nguyên h — độ cao miệng giếng (6 ≤ h ≤ 500). Dòng 2 ghi số nguyên u — số mét leo ban ngày (3 ≤ u ≤ 30). Dòng 3 ghi số nguyên d — số mét tuột ban đêm (0 ≤ d ≤ 15).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ h ≤ 500; 3 ≤ u ≤ 30; 0 ≤ d ≤ 15.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ h ≤ 40; 3 ≤ u ≤ 12; 0 ≤ d ≤ 6; 60% số test còn lại ứng với 6 ≤ h ≤ 500; 3 ≤ u ≤ 30; 0 ≤ d ≤ 15.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ h ≤ 40; 3 ≤ u ≤ 12; 0 ≤ d ≤ 6", limit: {"hmin": 6, "hmax": 40, "umin": 3, "umax": 12, "dmin": 0, "dmax": 6} },
    { percent: 60, note: "6 ≤ h ≤ 500; 3 ≤ u ≤ 30; 0 ≤ d ≤ 15", limit: {"hmin": 6, "hmax": 500, "umin": 3, "umax": 30, "dmin": 0, "dmax": 15} }
  ],
  examples: [
    { input: "8\n5\n1\n", output: "2", explain: "Dữ liệu vào là 8 , 5 , 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "15\n5\n2\n", output: "8", explain: "Dữ liệu vào là 15 , 5 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
  ],
  gen: function (rng, limit) {
  var h = rng.int(limit.hmin, limit.hmax);
  var u = rng.int(limit.umin, limit.umax);
  var dhi = Math.floor((2 * u - 1) / 3);
  if (dhi > limit.dmax) dhi = limit.dmax;
  if (dhi < limit.dmin) dhi = limit.dmin;
  var d = rng.int(limit.dmin, dhi);
  return { h: h, u: u, d: d };
},
  check: function (obj, limit) {
  if (!SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax)) return false;
  if (!SoanDe.soNguyen(obj.u, limit.umin, limit.umax)) return false;
  if (!SoanDe.soNguyen(obj.d, limit.dmin, limit.dmax)) return false;
  return 3 * obj.d < 2 * obj.u;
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    cao = 0;
    ngay = 0;
    while ((cao<h)) {
      ngay = ((ngay)+(1));
      if ((((ngay)%(3))!==0)) {
        cao = ((cao)+(u));
      }
      if ((cao>=h)) {
        return ngay;
      }
      cao = ((cao)-(d));
      if ((cao<0)) {
        cao = 0;
      }
    }
    return ngay;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin, u: limit.umin, d: limit.dmin }, { h: limit.hmax, u: limit.umax, d: limit.dmax }];
},
  dapAn: { python: "def solve(h, u, d):\n    cao = 0\n    ngay = 0\n    while cao < h:\n        ngay = ngay + 1\n        if ngay % 3 != 0:\n            cao = cao + u\n        if cao >= h:\n            return ngay\n        cao = cao - d\n        if cao < 0:\n            cao = 0\n    return ngay\n\nh = int(input())\nu = int(input())\nd = int(input())\nprint(solve(h, u, d))" },
  starter: "def solve(h, u, d):\n    return 0\n\nh = int(input())\nu = int(input())\nd = int(input())\nprint(solve(h, u, d))",
  idea: "Ngày chia hết cho 3 không leo, đêm tuột d, chạm miệng thì dừng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "latthe",
  cat: "mophong",
  level: "tb",
  rank: 12,
  title: "LẬT THẺ",
  tep: "LATTHE",
  story: "Một hộp đồ được chuyển tới bến xe buýt trường. Chi mở nắp, mời câu lạc bộ tin học cùng lật các thẻ từ một vị trí. Khi gặp thẻ đang ngửa thì lật mọi, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đi từ trái sang phải gặp thẻ đang ngửa thì đếm một lượt và lật, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hàng 1 0 1 cần đúng 3 lượt lật. Các bạn cần tìm số lượt lật để xử lý cả hàng.",
  yeuCau: "Đi từ trái sang phải. Mỗi lần gặp thẻ ngửa, lật tất cả thẻ từ vị trí đó đến cuối. Đếm số lần lật.",
  inputSpec: "Dòng 1 ghi số nguyên n — số thẻ (2 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — mặt thẻ, 1 là ngửa và 0 là úp (0 ≤ mỗi số ≤ 1).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 400; 0 ≤ mỗi số ≤ 1.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 0 ≤ mỗi số ≤ 1; 60% số test còn lại ứng với 2 ≤ n ≤ 400; 0 ≤ mỗi số ≤ 1.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 0 ≤ mỗi số ≤ 1", limit: {"nmin": 2, "nmax": 15, "amin": 0, "amax": 1} },
    { percent: 60, note: "2 ≤ n ≤ 400; 0 ≤ mỗi số ≤ 1", limit: {"nmin": 2, "nmax": 400, "amin": 0, "amax": 1} }
  ],
  examples: [
    { input: "3\n1 0 1\n", output: "3", explain: "Dữ liệu vào là 3 , 1 0 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "3\n0 1 1\n", output: "1", explain: "Dữ liệu vào là 3 , 0 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
      if ((a[i]===1)) {
        d = ((d)+(1));
        j = i;
        while ((j<n)) {
          if ((a[j]===1)) {
            a[j] = 0;
          } else {
            a[j] = 1;
          }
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        if a[i] == 1:\n            d = d + 1\n            j = i\n            while j < n:\n                if a[j] == 1:\n                    a[j] = 0\n                else:\n                    a[j] = 1\n                j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Gặp 1 thì lật cả đoạn từ đó đến cuối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "maychu",
  cat: "mophong",
  level: "nc",
  rank: 7,
  title: "MÁY CHẠY",
  tep: "MAYCHU",
  story: "Trên sân khấu sân trường Huỳnh Ngọc Huệ, lớp 3/1 đang tập một tiết mục. Đạt phụ trách chia việc vào các lượt máy theo thứ. Một lượt máy chứa không quá k, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đi từ trái sang phải việc nào còn vừa lượt hiện tại thì xếp vào, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các việc 4 5 3 6 2 với sức chứa 10 cần. Cô nhờ cả lớp xác định số lượt máy cần dùng.",
  yeuCau: "Xếp các việc theo đúng thứ tự vào các lượt máy sức chứa k. Việc không vừa thì mở lượt mới. Tính số lượt.",
  inputSpec: "Dòng 1 ghi số nguyên n — số việc (3 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — sức chứa của một lượt máy (8 ≤ k ≤ 1000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — khối lượng từng việc (1 ≤ mỗi số ≤ 6).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 8 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 8 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 6; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 8 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 6.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 8 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 6", limit: {"nmin": 3, "nmax": 20, "kmin": 8, "kmax": 30, "amin": 1, "amax": 6} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 8 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 6", limit: {"nmin": 3, "nmax": 100000, "kmin": 8, "kmax": 1000, "amin": 1, "amax": 6} }
  ],
  examples: [
    { input: "5\n10\n4 5 3 6 2\n", output: "3", explain: "Dữ liệu vào là 5 , 10 , 4 5 3 6 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n12\n5 5 5 5\n", output: "2", explain: "Dữ liệu vào là 4 , 12 , 5 5 5 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let may = 0;
  let cur = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    may = 1;
    cur = 0;
    i = 0;
    while ((i<n)) {
      if ((((cur)+(a[i]))>k)) {
        may = ((may)+(1));
        cur = a[i];
      } else {
        cur = ((cur)+(a[i]));
      }
      i = ((i)+(1));
    }
    return may;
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
  dapAn: { python: "def solve(n, k, a):\n    may = 1\n    cur = 0\n    i = 0\n    while i < n:\n        if cur + a[i] > k:\n            may = may + 1\n            cur = a[i]\n        else:\n            cur = cur + a[i]\n        i = i + 1\n    return may\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Nhồi theo thứ tự, quá k thì mở lượt mới.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "domino",
  cat: "mophong",
  level: "nc",
  rank: 8,
  title: "DOMINO ĐỔ",
  tep: "DOMINO",
  story: "Mưa lất phất ngoài cửa, lớp 3/4 ở lại thư viện tầng hai. Hương đề nghị cả lớp đếm số lần phải đẩy domino. Quân có tầm x làm đổ chính nó, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đẩy quân trái nhất còn đứng rồi đi tiếp trong tầm đổ nếu gặp quân, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ các tầm 2 1 3 1 cần đẩy 2 lần. In ra số lần đẩy để mọi quân đều đổ.",
  yeuCau: "Các quân domino đứng hàng. Đẩy một quân làm đổ một đoạn theo tầm của nó, và quân trong đoạn có thể kéo tầm đi xa hơn. Tính số lần đẩy ít nhất.",
  inputSpec: "Dòng 1 ghi số nguyên n — số quân (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — tầm đổ của từng quân, tính cả chính nó (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 10; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 10", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 10} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "4\n2 1 3 1\n", output: "2", explain: "Dữ liệu vào là 4 , 2 1 3 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n1 1 1 1\n", output: "4", explain: "Dữ liệu vào là 4 , 1 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let buoc = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      d = ((d)+(1));
      buoc = a[i];
      i = ((i)+(1));
      while ((((buoc>1)) && ((i<n)))) {
        buoc = ((buoc)-(1));
        if ((a[i]>buoc)) {
          buoc = a[i];
        }
        i = ((i)+(1));
      }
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        d = d + 1\n        buoc = a[i]\n        i = i + 1\n        while buoc > 1 and i < n:\n            buoc = buoc - 1\n            if a[i] > buoc:\n                buoc = a[i]\n            i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Tham lam mở tầm đổ về bên phải.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "temso",
  cat: "thamlam",
  level: "de",
  rank: 10,
  title: "DÁN TEM",
  tep: "TEMSO",
  story: "Tối trung thu, phòng tin học đông hơn thường lệ. Nam cùng lớp 4/2 đang dán đủ điểm bằng tem 9 tem 4. Luôn lấy hết tem 9 trước hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Còn từ 9 trở lên thì dán một tem 9 sau đó còn từ 4, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 8 điểm không đủ tem 9 nên dán hai tem 4. Giúp Nam tìm số tem đã dán theo đúng thứ tự quy định.",
  yeuCau: "Dán đủ n điểm. Hết tem 9 rồi mới đến tem 4, còn lại dùng tem 1. Đếm số tem.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số điểm cần dán đủ (5 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "5 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 5 ≤ n ≤ 80; 60% số test còn lại ứng với 5 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "5 ≤ n ≤ 80", limit: {"nmin": 5, "nmax": 80} },
    { percent: 60, note: "5 ≤ n ≤ 1000000", limit: {"nmin": 5, "nmax": 1000000} }
  ],
  examples: [
    { input: "8\n", output: "2", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
    while ((n>=9)) {
      n = ((n)-(9));
      d = ((d)+(1));
    }
    while ((n>=4)) {
      n = ((n)-(4));
      d = ((d)+(1));
    }
    d = ((d)+(n));
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    while n >= 9:\n        n = n - 9\n        d = d + 1\n    while n >= 4:\n        n = n - 4\n        d = d + 1\n    d = d + n\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Trừ 9 trước, rồi trừ 4, phần còn là tem 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "laydong",
  cat: "thamlam",
  level: "de",
  rank: 11,
  title: "LẤY TỪ ĐỐNG",
  tep: "LAYDONG",
  story: "Nhân dịp Tết Trung thu, lớp 4/5 nhận một việc ở hội trường trường. Bạn Vy xung phong mỗi lượt lấy một viên từ đống đông. Làm đúng k lượt hôm nay của lớp, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Mỗi lượt tìm đống nhiều viên nhất cộng số viên hiện có của đống đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ba đống 3 1 2 lấy 4 lượt thì các viên lấy. Cho biết tổng các viên ghi nhận trong k lượt lấy.",
  yeuCau: "Có n đống viên. Làm k lượt: chọn đống nhiều viên nhất, cộng số viên lúc đó vào kết quả, rồi lấy bớt một viên. In tổng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số đống (2 ≤ n ≤ 200). Dòng 2 ghi số nguyên k — số lần lấy (2 ≤ k ≤ 200). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — số viên mỗi đống (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 200; 2 ≤ k ≤ 200; 1 ≤ mỗi số ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 15; 60% số test còn lại ứng với 2 ≤ n ≤ 200; 2 ≤ k ≤ 200; 1 ≤ mỗi số ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 15", limit: {"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 20, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ n ≤ 200; 2 ≤ k ≤ 200; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 2, "nmax": 200, "kmin": 2, "kmax": 200, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "3\n4\n3 1 2\n", output: "8", explain: "Dữ liệu vào là 3 , 4 , 3 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
    { input: "3\n3\n5 1 1\n", output: "12", explain: "Dữ liệu vào là 3 , 3 , 5 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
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
  let t = 0;
  let vi = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    t = 0;
    while ((t<k)) {
      vi = 0;
      i = 1;
      while ((i<n)) {
        if ((a[i]>a[vi])) {
          vi = i;
        }
        i = ((i)+(1));
      }
      if ((a[vi]===0)) {
        t = k;
      } else {
        s = ((s)+(a[vi]));
        a[vi] = ((a[vi])-(1));
        t = ((t)+(1));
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
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    s = 0\n    t = 0\n    while t < k:\n        vi = 0\n        i = 1\n        while i < n:\n            if a[i] > a[vi]:\n                vi = i\n            i = i + 1\n        if a[vi] == 0:\n            t = k\n        else:\n            s = s + a[vi]\n            a[vi] = a[vi] - 1\n            t = t + 1\n    return s\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "k lần chọn đống max, cộng giá trị rồi giảm 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "doitien",
  cat: "thamlam",
  level: "de",
  rank: 12,
  title: "TRẢ BẰNG BA LOẠI",
  tep: "DOITIEN",
  story: "Sáng nay sân bóng sau dãy nhà A thoang thoảng mùi giấy mới. Phong mở vở, cùng lớp 5/1 trả tiền bằng các bước 10 3 hoặc. Mỗi bước chỉ trả một khoản hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Còn tiền thì chọn khoản lớn nhất không vượt số còn lại trong ba khoản, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 14 thì trả 10 rồi 3 rồi 1 hết 3 bước. Viết kết quả của số bước trả cho đến khi hết tiền.",
  yeuCau: "Mỗi bước trừ đúng một trong các khoản 10, 3 hoặc 1, luôn chọn khoản lớn nhất còn trừ được. Đếm số bước để trừ hết n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tiền cần trả (4 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 80; 60% số test còn lại ứng với 4 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 80", limit: {"nmin": 4, "nmax": 80} },
    { percent: 60, note: "4 ≤ n ≤ 1000000", limit: {"nmin": 4, "nmax": 1000000} }
  ],
  examples: [
    { input: "14\n", output: "3", explain: "Dữ liệu vào là 14. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "8\n", output: "4", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
      if ((n>=10)) {
        n = ((n)-(10));
      } else if ((n>=3)) {
        n = ((n)-(3));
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
  dapAn: { python: "def solve(n):\n    d = 0\n    while n > 0:\n        if n >= 10:\n            n = n - 10\n        elif n >= 3:\n            n = n - 3\n        else:\n            n = n - 1\n        d = d + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Mỗi bước trừ 10 nếu đủ, không thì 3, không thì 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lichhop",
  cat: "thamlam",
  level: "tb",
  rank: 10,
  title: "CHỌN BUỔI HỌP",
  tep: "LICHHOP",
  story: "Cô giáo kéo bảng ở vườn hoa cuối sân và gọi Quỳnh. lớp 5/2 im lặng để nghe cách chọn nhiều buổi họp không chồng giờ. Mỗi buổi có giờ bắt đầu và giờ, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Ưu tiên buổi kết thúc sớm hơn nhận buổi nếu giờ bắt đầu không sớm, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ ba buổi 1-3 2-5 và 4-6 nhận được hai buổi. Tìm giúp tổ số buổi nhiều nhất nhận được mà không chồng giờ.",
  yeuCau: "Mỗi buổi có giờ bắt đầu và giờ kết thúc. Chọn nhiều buổi nhất sao cho buổi sau bắt đầu khi buổi trước đã kết thúc.",
  inputSpec: "Dòng 1 ghi số nguyên n — số buổi (2 ≤ n ≤ 300). Dòng 2 ghi n số của dãy thứ nhất (0 ≤ mỗi số ≤ 40). Dòng 3 ghi n số của dãy thứ hai (1 ≤ mỗi số ≤ 50).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 0 ≤ số dãy một ≤ 40; 1 ≤ số dãy hai ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 0 ≤ số dãy một ≤ 20; 1 ≤ số dãy hai ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 0 ≤ số dãy một ≤ 40; 1 ≤ số dãy hai ≤ 50.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 0 ≤ số dãy một ≤ 20; 1 ≤ số dãy hai ≤ 30", limit: {"nmin": 2, "nmax": 12, "amin": 0, "amax": 20, "bmin": 1, "bmax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 300; 0 ≤ số dãy một ≤ 40; 1 ≤ số dãy hai ≤ 50", limit: {"nmin": 2, "nmax": 300, "amin": 0, "amax": 40, "bmin": 1, "bmax": 50} }
  ],
  examples: [
    { input: "3\n1 2 4\n3 5 6\n", output: "2", explain: "Dữ liệu vào là 3 , 1 2 4 , 3 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n1 3 0 5\n2 4 6 7\n", output: "3", explain: "Dữ liệu vào là 4 , 1 3 0 5 , 2 4 6 7. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let j = 0;
  let vi = 0;
  let tmp = 0;
  let d = 0;
  let het = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      vi = i;
      while ((j<n)) {
        if ((b[j]<b[vi])) {
          vi = j;
        }
        j = ((j)+(1));
      }
      tmp = b[i];
      b[i] = b[vi];
      b[vi] = tmp;
      tmp = a[i];
      a[i] = a[vi];
      a[vi] = tmp;
      i = ((i)+(1));
    }
    d = 0;
    het = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]>=het)) {
        d = ((d)+(1));
        het = b[i];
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
  dapAn: { python: "def solve(n, a, b):\n    i = 0\n    while i < n:\n        j = i + 1\n        vi = i\n        while j < n:\n            if b[j] < b[vi]:\n                vi = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[vi]\n        b[vi] = tmp\n        tmp = a[i]\n        a[i] = a[vi]\n        a[vi] = tmp\n        i = i + 1\n    d = 0\n    het = 0\n    i = 0\n    while i < n:\n        if a[i] >= het:\n            d = d + 1\n            het = b[i]\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))",
  idea: "Xếp theo giờ kết thúc rồi nhận nếu không chồng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chiakeo",
  cat: "thamlam",
  level: "tb",
  rank: 11,
  title: "CHIA KẸO",
  tep: "CHIAKEO",
  story: "Sau tiết chào cờ, lớp 5/3 kéo ra căng tin giờ ra chơi. Bảo cầm phấn, bắt đầu chia kẹo sao cho bạn mức cao hơn. Mỗi bạn có ít nhất một viên, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đi từ trái sang phải rồi từ phải sang trái hễ bạn có mức cao, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các mức 1 5 3 1 cần tất cả 7 viên. Báo lại cho cô tổng số kẹo ít nhất phải phát.",
  yeuCau: "Phát kẹo cho n bạn đứng hàng. Mỗi bạn ít nhất một viên. Bạn có mức cao hơn bạn đứng cạnh phải được nhiều kẹo hơn. Tính tổng ít nhất.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — mức của từng bạn (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 20, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n1 5 3 1\n", output: "7", explain: "Dữ liệu vào là 4 , 1 5 3 1. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
    { input: "3\n1 2 3\n", output: "6", explain: "Dữ liệu vào là 3 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let c = 0;
  let i = 0;
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    c = [];
    i = 0;
    while ((i<n)) {
      c.push(1);
      i = ((i)+(1));
    }
    i = 1;
    while ((i<n)) {
      if ((a[i]>a[((i)-(1))])) {
        if ((c[i]<((c[((i)-(1))])+(1)))) {
          c[i] = ((c[((i)-(1))])+(1));
        }
      }
      i = ((i)+(1));
    }
    i = ((n)-(2));
    while ((i>=0)) {
      if ((a[i]>a[((i)+(1))])) {
        if ((c[i]<((c[((i)+(1))])+(1)))) {
          c[i] = ((c[((i)+(1))])+(1));
        }
      }
      i = ((i)-(1));
    }
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(c[i]));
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
  dapAn: { python: "def solve(n, a):\n    c = []\n    i = 0\n    while i < n:\n        c.append(1)\n        i = i + 1\n    i = 1\n    while i < n:\n        if a[i] > a[i - 1]:\n            if c[i] < c[i - 1] + 1:\n                c[i] = c[i - 1] + 1\n        i = i + 1\n    i = n - 2\n    while i >= 0:\n        if a[i] > a[i + 1]:\n            if c[i] < c[i + 1] + 1:\n                c[i] = c[i + 1] + 1\n        i = i - 1\n    s = 0\n    i = 0\n    while i < n:\n        s = s + c[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Hai lượt trái sang phải và phải sang trái.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "nhayxa",
  cat: "thamlam",
  level: "tb",
  rank: 12,
  title: "NHẢY ÍT BƯỚC",
  tep: "NHAYXA",
  story: "Trang đến nhà xe đạp từ sớm, xếp sẵn đồ dùng. Khi tổ trực nhật vào đủ, cả nhóm nhảy từ ô đầu đến ô cuối. Đứng ở ô i thì có thể nhảy, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Trong mỗi bước nhìn tầm xa nhất có thể chạm từ các ô của bước, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các tầm 2 3 1 1 4 cần 2 bước để tới. Lập kết quả cho số bước nhảy ít nhất từ ô đầu đến ô cuối.",
  yeuCau: "Có n ô đánh số từ trái sang phải. Từ ô i nhảy được tối đa a phần tử tại ô đó. Tính số bước ít nhất để từ ô đầu tới ô cuối.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ô, tính cả ô xuất phát và ô đích (2 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — tầm nhảy tại mỗi ô (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 8; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 8", limit: {"nmin": 2, "nmax": 15, "amin": 1, "amax": 8} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "5\n2 3 1 1 4\n", output: "2", explain: "Dữ liệu vào là 5 , 2 3 1 1 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n1 1 1 1\n", output: "3", explain: "Dữ liệu vào là 4 , 1 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let het = 0;
  let xa = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((n===1)) {
      return 0;
    }
    buoc = 0;
    het = 0;
    xa = 0;
    i = 0;
    while ((i<((n)-(1)))) {
      if ((((i)+(a[i]))>xa)) {
        xa = ((i)+(a[i]));
      }
      if ((i===het)) {
        buoc = ((buoc)+(1));
        het = xa;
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
  dapAn: { python: "def solve(n, a):\n    if n == 1:\n        return 0\n    buoc = 0\n    het = 0\n    xa = 0\n    i = 0\n    while i < n - 1:\n        if i + a[i] > xa:\n            xa = i + a[i]\n        if i == het:\n            buoc = buoc + 1\n            het = xa\n        i = i + 1\n    return buoc\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Tham lam theo tầm xa nhất của từng bước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chatthung",
  cat: "thamlam",
  level: "nc",
  rank: 7,
  title: "CHẤT THÙNG",
  tep: "CHATTHUNG",
  story: "Trên bàn ở hành lang tầng một có một tờ giấy ghi quy tắc. Huy đọc to cho đội sao đỏ rồi cùng xếp gói vào thùng có sẵn theo thứ. Mỗi gói được bỏ vào thùng mở sớm, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đi lần lượt từng gói thử các thùng đã mở từ thùng đầu gặp thùng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ năm gói 4 với thùng chứa 10 thì cần 3 thùng. Xác định giúp các bạn số thùng phải mở.",
  yeuCau: "Xếp lần lượt các gói vào thùng sức chứa k. Mỗi gói vào thùng đã mở sớm nhất còn đủ chỗ, không đủ thì mở thùng mới. Tính số thùng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số gói (3 ≤ n ≤ 300). Dòng 2 ghi số nguyên k — sức chứa một thùng (8 ≤ k ≤ 100). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — khối lượng từng gói (1 ≤ mỗi số ≤ 6).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 300; 8 ≤ k ≤ 100; 1 ≤ mỗi số ≤ 6.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 8 ≤ k ≤ 24; 1 ≤ mỗi số ≤ 6; 60% số test còn lại ứng với 3 ≤ n ≤ 300; 8 ≤ k ≤ 100; 1 ≤ mỗi số ≤ 6.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 8 ≤ k ≤ 24; 1 ≤ mỗi số ≤ 6", limit: {"nmin": 3, "nmax": 12, "kmin": 8, "kmax": 24, "amin": 1, "amax": 6} },
    { percent: 60, note: "3 ≤ n ≤ 300; 8 ≤ k ≤ 100; 1 ≤ mỗi số ≤ 6", limit: {"nmin": 3, "nmax": 300, "kmin": 8, "kmax": 100, "amin": 1, "amax": 6} }
  ],
  examples: [
    { input: "5\n10\n4 4 4 4 4\n", output: "3", explain: "Dữ liệu vào là 5 , 10 , 4 4 4 4 4. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n12\n6 6 6 6\n", output: "2", explain: "Dữ liệu vào là 4 , 12 , 6 6 6 6. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let hop = 0;
  let i = 0;
  let da = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    hop = [];
    i = 0;
    while ((i<n)) {
      da = 0;
      j = 0;
      while ((j<(hop).length)) {
        if ((da===0)) {
          if ((((hop[j])+(a[i]))<=k)) {
            hop[j] = ((hop[j])+(a[i]));
            da = 1;
          }
        }
        j = ((j)+(1));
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
  dapAn: { python: "def solve(n, k, a):\n    hop = []\n    i = 0\n    while i < n:\n        da = 0\n        j = 0\n        while j < len(hop):\n            if da == 0:\n                if hop[j] + a[i] <= k:\n                    hop[j] = hop[j] + a[i]\n                    da = 1\n            j = j + 1\n        if da == 0:\n            hop.append(a[i])\n        i = i + 1\n    return len(hop)\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "First-fit: thùng mở sớm nhất còn chỗ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "catque",
  cat: "thamlam",
  level: "nc",
  rank: 8,
  title: "CẮT QUE",
  tep: "CATQUE",
  story: "Buổi sinh hoạt ở phòng truyền thống vừa kết thúc. câu lạc bộ tin học ở lại, nhờ Ngọc cắt que để bán được nhiều tiền nhất. Giá một khúc dài j nằm ở vị, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với mỗi độ dài thử mọi cách cắt một khúc đầu rồi cộng giá tốt, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ que dài 4 với giá 1 5 8 9 bán được nhiều. Đưa ra số tiền lớn nhất khi cắt que dài n.",
  yeuCau: "Que dài n. Giá bán khúc dài 1, 2, ..., n là các số đã cho. Được cắt thành các khúc rồi bán. Tính số tiền lớn nhất.",
  inputSpec: "Dòng 1 ghi số nguyên n — độ dài que (2 ≤ n ≤ 200). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — giá bán của từng độ dài từ 1 đến n (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 200; 1 ≤ mỗi số ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 200; 1 ≤ mỗi số ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 200; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 2, "nmax": 200, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "4\n1 5 8 9\n", output: "10", explain: "Dữ liệu vào là 4 , 1 5 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
    { input: "3\n2 5 7\n", output: "7", explain: "Dữ liệu vào là 3 , 2 5 7. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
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
  let dp = 0;
  let i = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dp = [];
    i = 0;
    while ((i<=n)) {
      dp.push(0);
      i = ((i)+(1));
    }
    i = 1;
    while ((i<=n)) {
      j = 1;
      while ((j<=i)) {
        if ((dp[i]<((dp[((i)-(j))])+(a[((j)-(1))])))) {
          dp[i] = ((dp[((i)-(j))])+(a[((j)-(1))]));
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return dp[n];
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
  dapAn: { python: "def solve(n, a):\n    dp = []\n    i = 0\n    while i <= n:\n        dp.append(0)\n        i = i + 1\n    i = 1\n    while i <= n:\n        j = 1\n        while j <= i:\n            if dp[i] < dp[i - j] + a[j - 1]:\n                dp[i] = dp[i - j] + a[j - 1]\n            j = j + 1\n        i = i + 1\n    return dp[n]\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Quy hoạch độ dài, thử mọi khúc đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tonggoc",
  cat: "luoi",
  level: "de",
  rank: 10,
  title: "BỐN GÓC",
  tep: "TONGGOC",
  story: "Gió nhẹ ngoài sân khấu đêm Trung thu. Long trải các mảnh giấy xuống đất và lớp 3/1 cùng cộng bốn ô ở bốn góc bảng. Bảng có ít nhất hai hàng và hai, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Lấy ô góc trên trái góc trên phải góc dưới trái và góc dưới phải, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng 1 đến 9 có bốn góc 1 3 7 và 9. Hãy tính tổng bốn ô ở bốn góc.",
  yeuCau: "Tính tổng bốn ô ở bốn góc của bảng.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 30). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 30). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 30; 2 ≤ c ≤ 30; 1 ≤ mỗi ô ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 2 ≤ r ≤ 30; 2 ≤ c ≤ 30; 1 ≤ mỗi ô ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ r ≤ 30; 2 ≤ c ≤ 30; 1 ≤ mỗi ô ≤ 100", limit: {"rmin": 2, "rmax": 30, "cmin": 2, "cmax": 30, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "20", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 20. Kết quả cần in là 20." },
    { input: "3\n3\n2 1 4\n3 5 6\n7 8 9\n", output: "22", explain: "Dữ liệu vào là 3 , 3 , 2 1 4 , 3 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 22. Kết quả cần in là 22." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    return ((((((g[0][0])+(g[0][((c)-(1))])))+(g[((r)-(1))][0])))+(g[((r)-(1))][((c)-(1))]));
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
  dapAn: { python: "def solve(r, c, g):\n    return g[0][0] + g[0][c - 1] + g[r - 1][0] + g[r - 1][c - 1]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng bốn góc.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cottrong",
  cat: "luoi",
  level: "de",
  rank: 11,
  title: "CỘT TRỐNG",
  tep: "COTTRONG",
  story: "Trong bến sông Hàn, tiếng cười còn vang. Mai vỗ tay ra hiệu, lớp 3/4 bắt đầu xem có cột nào toàn số 0 không. Một cột trống là cột mà mọi ô, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Xét từng cột từ trái sang phải nếu gặp cột toàn số 0 thì in, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ bảng có cột giữa toàn số 0 thì in YES. Các bạn cần tìm YES nếu có một cột toàn số 0, NO nếu không.",
  yeuCau: "Cho biết bảng có một cột mà mọi ô đều bằng 0 hay không.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 5; 60% số test còn lại ứng với 2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 20.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 5", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 5} },
    { percent: 60, note: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 20", limit: {"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 0, "amax": 20} }
  ],
  examples: [
    { input: "3\n3\n1 0 2\n3 0 4\n5 0 1\n", output: "YES", explain: "Dữ liệu vào là 3 , 3 , 1 0 2 , 3 0 4 , 5 0 1. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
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
  let j = 0;
  let i = 0;
  let trong = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    j = 0;
    while ((j<c)) {
      i = 0;
      trong = 1;
      while ((i<r)) {
        if ((g[i][j]!==0)) {
          trong = 0;
        }
        i = ((i)+(1));
      }
      if ((trong===1)) {
        return true;
      }
      j = ((j)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    j = 0\n    while j < c:\n        i = 0\n        trong = 1\n        while i < r:\n            if g[i][j] != 0:\n                trong = 0\n            i = i + 1\n        if trong == 1:\n            return True\n        j = j + 1\n    return False\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(r, c, g):\n    return False\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Quét từng cột, cột toàn 0 thì YES.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dinhcot",
  cat: "luoi",
  level: "de",
  rank: 12,
  title: "TỔNG ĐỈNH CỘT",
  tep: "DINHCOT",
  story: "Thầy tổng phụ trách ghé gần cầu Rồng đúng lúc lớp 4/2 đang rối. Thầy nhờ Khôi cộng số lớn nhất của từng cột. Mỗi cột chỉ góp đúng một số lớn, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Ở mỗi cột tìm số lớn nhất rồi cộng các số lớn nhất đó lại, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ba cột có đỉnh 7 8 và 9 thì tổng là 24. Cô nhờ cả lớp xác định tổng số lớn nhất của các cột.",
  yeuCau: "Tìm số lớn nhất của mỗi cột rồi tính tổng các số đó.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 100", limit: {"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "24", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
    { input: "3\n3\n2 1 4\n3 8 2\n6 1 7\n", output: "21", explain: "Dữ liệu vào là 3 , 3 , 2 1 4 , 3 8 2 , 6 1 7. Làm đúng quy tắc với dữ liệu đã cho thì được 21. Kết quả cần in là 21." },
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
  let j = 0;
  let m = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    j = 0;
    while ((j<c)) {
      m = g[0][j];
      i = 1;
      while ((i<r)) {
        if ((g[i][j]>m)) {
          m = g[i][j];
        }
        i = ((i)+(1));
      }
      s = ((s)+(m));
      j = ((j)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    s = 0\n    j = 0\n    while j < c:\n        m = g[0][j]\n        i = 1\n        while i < r:\n            if g[i][j] > m:\n                m = g[i][j]\n            i = i + 1\n        s = s + m\n        j = j + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng max của từng cột.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cotmin",
  cat: "luoi",
  level: "tb",
  rank: 10,
  title: "CỘT NHỎ",
  tep: "COTMIN",
  story: "Cuối buổi ở bãi biển Mỹ Khê, lớp 4/5 còn một việc chưa xong. Na ngồi xuống và tìm số nhỏ nhất của từng cột. Mỗi cột cho ra một số hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Với từng cột đi từ trên xuống để lấy ô nhỏ nhất rồi ghi, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ ba cột có số nhỏ nhất lần lượt là 2 2. In ra số nhỏ nhất của mỗi cột từ trái sang phải.",
  yeuCau: "Với mỗi cột, tìm ô nhỏ nhất rồi in các số đó trên một dòng.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 50). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 50). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra số nhỏ nhất của từng cột trên một dòng, từ trái sang phải.",
  gioiHan: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 20} },
    { percent: 60, note: "2 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000", limit: {"rmin": 2, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "3\n3\n2 4 1\n5 3 6\n4 2 8\n", output: "2 2 1", explain: "Dữ liệu vào là 3 , 3 , 2 4 1 , 5 3 6 , 4 2 8. Làm đúng quy tắc với dữ liệu đã cho thì được 2 2 1. Kết quả cần in là 2 2 1." },
    { input: "3\n3\n3 1 4\n2 5 2\n6 4 1\n", output: "2 1 1", explain: "Dữ liệu vào là 3 , 3 , 3 1 4 , 2 5 2 , 6 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2 1 1. Kết quả cần in là 2 1 1." },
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
  let b = 0;
  let j = 0;
  let m = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    j = 0;
    while ((j<c)) {
      m = g[0][j];
      i = 1;
      while ((i<r)) {
        if ((g[i][j]<m)) {
          m = g[i][j];
        }
        i = ((i)+(1));
      }
      b.push(m);
      j = ((j)+(1));
    }
    return b;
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
  dapAn: { python: "def solve(r, c, g):\n    b = []\n    j = 0\n    while j < c:\n        m = g[0][j]\n        i = 1\n        while i < r:\n            if g[i][j] < m:\n                m = g[i][j]\n            i = i + 1\n        b.append(m)\n        j = j + 1\n    return b\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)" },
  starter: "def solve(r, c, g):\n    return [0]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)",
  idea: "Với mỗi cột lấy min rồi ghi ra.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "haisum",
  cat: "luoi",
  level: "tb",
  rank: 11,
  title: "HAI HÀNG ĐẦU CUỐI",
  tep: "HAISUM",
  story: "lớp 5/1 tổ chức trò chơi nhỏ tại chợ Hàn buổi sớm. Phần của Dũng là tính tổng hàng trên cùng và hàng dưới. Hàng ở giữa không được cộng vào hai, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng mọi ô của hàng đầu thành số thứ nhất cộng mọi ô của hàng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng 1 đến 9 có tổng hàng đầu 6 và tổng hàng. Giúp Dũng tìm tổng hàng đầu tiên và tổng hàng cuối cùng.",
  yeuCau: "Tính tổng hàng đầu và tổng hàng cuối, in trên một dòng.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra hai số trên một dòng: tổng hàng đầu và tổng hàng cuối.",
  gioiHan: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 100.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 15} },
    { percent: 60, note: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 100", limit: {"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "6 24", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 6 24. Kết quả cần in là 6 24." },
    { input: "3\n3\n2 1 4\n3 5 2\n6 1 8\n", output: "7 15", explain: "Dữ liệu vào là 3 , 3 , 2 1 4 , 3 5 2 , 6 1 8. Làm đúng quy tắc với dữ liệu đã cho thì được 7 15. Kết quả cần in là 7 15." },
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
  let a = 0;
  let b = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = 0;
    b = 0;
    j = 0;
    while ((j<c)) {
      a = ((a)+(g[0][j]));
      b = ((b)+(g[((r)-(1))][j]));
      j = ((j)+(1));
    }
    return [a,b];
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
  dapAn: { python: "def solve(r, c, g):\n    a = 0\n    b = 0\n    j = 0\n    while j < c:\n        a = a + g[0][j]\n        b = b + g[r - 1][j]\n        j = j + 1\n    return (a, b)\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)" },
  starter: "def solve(r, c, g):\n    return [0]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)",
  idea: "Cộng hàng 0 và hàng cuối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hangdx",
  cat: "luoi",
  level: "tb",
  rank: 12,
  title: "HÀNG ĐỐI XỨNG",
  tep: "HANGDX",
  story: "Một hộp đồ được chuyển tới bảo tàng Điêu khắc Chăm. Thảo mở nắp, mời lớp 5/2 cùng đếm số hàng đọc xuôi ngược như nhau. Một hàng đối xứng khi ô thứ nhất, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Với mỗi hàng so ô bên trái với ô đối xứng bên phải hàng nào, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ba hàng 1 2 1 3 3 3 và 4 5 6. Cho biết số hàng đối xứng.",
  yeuCau: "Đếm số hàng mà dãy ô trên hàng đó đọc từ trái sang phải giống đọc từ phải sang trái.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 50).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12; 60% số test còn lại ứng với 2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 50.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 12} },
    { percent: 60, note: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 50", limit: {"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 50} }
  ],
  examples: [
    { input: "3\n3\n1 2 1\n3 3 3\n4 5 6\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 1 2 1 , 3 3 3 , 4 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "3\n3\n1 2 1\n4 5 6\n7 8 9\n", output: "1", explain: "Dữ liệu vào là 3 , 3 , 1 2 1 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
      j = 0;
      while ((j<Math.floor((c)/(2)))) {
        if ((g[i][j]!==g[i][((((c)-(1)))-(j))])) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        ok = 1\n        j = 0\n        while j < c // 2:\n            if g[i][j] != g[i][c - 1 - j]:\n                ok = 0\n            j = j + 1\n        d = d + ok\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Mỗi hàng so đối xứng rồi đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cheophu",
  cat: "luoi",
  level: "nc",
  rank: 7,
  title: "CHÉO VÀ KỀ",
  tep: "CHEOPHU",
  story: "Trên sân khấu bán đảo Sơn Trà, lớp 5/3 đang tập một tiết mục. Phúc phụ trách cộng đường chéo chính và đường ngay dưới. Ô nằm trên đường chéo chính hoặc nằm, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi hết các ô cộng ô có chỉ số hàng bằng chỉ số cột hoặc, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng 1 đến 9 cộng các ô 1 4 5 8. Viết kết quả của tổng các ô trên đường chéo chính và ngay sát dưới.",
  yeuCau: "Cộng các ô có chỉ số hàng bằng chỉ số cột, hoặc hàng đúng bằng cột cộng 1. Hàng và cột đánh từ 0.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 15", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 15} },
    { percent: 60, note: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 100", limit: {"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 0, "amax": 100} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "27", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 27. Kết quả cần in là 27." },
    { input: "3\n3\n2 1 4\n0 3 1\n5 1 2\n", output: "8", explain: "Dữ liệu vào là 3 , 3 , 2 1 4 , 0 3 1 , 5 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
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
        if ((((i===j)) || ((i===((j)+(1)))))) {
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
  dapAn: { python: "def solve(r, c, g):\n    s = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if i == j or i == j + 1:\n                s = s + g[i][j]\n            j = j + 1\n        i = i + 1\n    return s\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Cộng ô i bằng j hoặc i bằng j+1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "khoichan",
  cat: "luoi",
  level: "nc",
  rank: 8,
  title: "KHỐI CHẴN",
  tep: "KHOICHAN",
  story: "Mưa lất phất ngoài cửa, tổ trực nhật ở lại chân núi Ngũ Hành Sơn. Giang đề nghị cả lớp đếm khối hai hàng hai cột có tổng. Mỗi khối là bốn ô tạo bởi hai, nên cô dừng hẳn việc khác và chỉ tập trung vào đúng quy tắc của bài này. Với mỗi vị trí góc trên trái của khối cộng bốn ô nếu tổng chẵn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng 1 đến 9 có cả bốn khối đều có tổng chẵn. Tìm giúp tổ số khối 2 hàng 2 cột có tổng bốn ô là số chẵn.",
  yeuCau: "Đếm số khối gồm 2 hàng liền và 2 cột liền mà tổng bốn ô là số chẵn.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 10; 60% số test còn lại ứng với 2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 10", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 10} },
    { percent: 60, note: "2 ≤ r ≤ 40; 2 ≤ c ≤ 40; 1 ≤ mỗi ô ≤ 30", limit: {"rmin": 2, "rmax": 40, "cmin": 2, "cmax": 40, "amin": 1, "amax": 30} }
  ],
  examples: [
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 9\n", output: "4", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 9. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "3\n3\n2 1 4\n3 5 2\n6 1 8\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 2 1 4 , 3 5 2 , 6 1 8. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((((i)+(1))<r)) {
      j = 0;
      while ((((j)+(1))<c)) {
        s = ((((((g[i][j])+(g[i][((j)+(1))])))+(g[((i)+(1))][j])))+(g[((i)+(1))][((j)+(1))]));
        if ((((s)%(2))===0)) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i + 1 < r:\n        j = 0\n        while j + 1 < c:\n            s = g[i][j] + g[i][j + 1] + g[i + 1][j] + g[i + 1][j + 1]\n            if s % 2 == 0:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Mọi khối 2x2, tổng chẵn thì đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demchon",
  cat: "sapxep",
  level: "de",
  rank: 10,
  title: "ĐẾM LẦN CHỌN",
  tep: "DEMCHON",
  story: "Sáng thứ bảy, công viên 29 tháng 3 đông hơn thường lệ. Hiếu cùng đội sao đỏ đang đếm số lần phải đưa số nhỏ về. Mỗi lượt chọn số nhỏ nhất của phần, và các bạn chép quy tắc vào mép vở trước khi cầm bút tính thử một phép nhỏ. Với từng vị trí từ trái sang phải tìm số nhỏ nhất phía sau kể, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 5 1 4 2 3 phải đổi 4 lần mới thành. Báo lại cho cô số lần đổi chỗ khi chọn số nhỏ nhất từng vị trí.",
  yeuCau: "Xếp dãy tăng bằng cách ở mỗi vị trí chọn số nhỏ nhất của phần còn lại. Đếm số lần phải đổi chỗ.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "5\n5 1 4 2 3\n", output: "4", explain: "Dữ liệu vào là 5 , 5 1 4 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "3\n3 1 2\n", output: "2", explain: "Dữ liệu vào là 3 , 3 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let vi = 0;
  let j = 0;
  let tmp = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      vi = i;
      j = ((i)+(1));
      while ((j<n)) {
        if ((a[j]<a[vi])) {
          vi = j;
        }
        j = ((j)+(1));
      }
      if ((vi!==i)) {
        tmp = a[i];
        a[i] = a[vi];
        a[vi] = tmp;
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        vi = i\n        j = i + 1\n        while j < n:\n            if a[j] < a[vi]:\n                vi = j\n            j = j + 1\n        if vi != i:\n            tmp = a[i]\n            a[i] = a[vi]\n            a[vi] = tmp\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Selection sort, đếm lần hoán vị thật sự.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechan",
  cat: "sapxep",
  level: "de",
  rank: 11,
  title: "CHẴN RỒI LẺ",
  tep: "LECHAN",
  story: "Nhân dịp buổi tổng kết tháng, câu lạc bộ tin học nhận một việc ở nhà thiếu nhi quận. Bạn Ly xung phong xếp số chẵn lên trước rồi đến số. Trong nhóm chẵn và trong nhóm lẻ, và lớp phó ghi tóm tắt lên góc bảng để bạn ngồi xa vẫn đọc rõ. Xếp cả dãy tăng dần sau đó viết hết số chẵn theo thứ tự đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 1 4 3 2 thành 2 4 1 3. Lập kết quả cho dãy số chẵn tăng dần rồi số lẻ tăng dần.",
  yeuCau: "Xếp các số chẵn tăng dần đứng trước, sau đó đến các số lẻ tăng dần.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra dãy mới trên một dòng: các số chẵn tăng dần rồi các số lẻ tăng dần.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n1 4 3 2\n", output: "2 4 1 3", explain: "Dữ liệu vào là 4 , 1 4 3 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2 4 1 3. Kết quả cần in là 2 4 1 3." },
    { input: "4\n5 1 8 2\n", output: "2 8 1 5", explain: "Dữ liệu vào là 4 , 5 1 8 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2 8 1 5. Kết quả cần in là 2 8 1 5." },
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
  let j = 0;
  let vi = 0;
  let tmp = 0;
  let c = 0;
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
      j = ((i)+(1));
      vi = i;
      while ((j<n)) {
        if ((b[j]<b[vi])) {
          vi = j;
        }
        j = ((j)+(1));
      }
      tmp = b[i];
      b[i] = b[vi];
      b[vi] = tmp;
      i = ((i)+(1));
    }
    c = [];
    i = 0;
    while ((i<n)) {
      if ((((b[i])%(2))===0)) {
        c.push(b[i]);
      }
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      if ((((b[i])%(2))===1)) {
        c.push(b[i]);
      }
      i = ((i)+(1));
    }
    return c;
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        j = i + 1\n        vi = i\n        while j < n:\n            if b[j] < b[vi]:\n                vi = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[vi]\n        b[vi] = tmp\n        i = i + 1\n    c = []\n    i = 0\n    while i < n:\n        if b[i] % 2 == 0:\n            c.append(b[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        if b[i] % 2 == 1:\n            c.append(b[i])\n        i = i + 1\n    return c\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Xếp tăng rồi tách chẵn trước lẻ sau.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xept3",
  cat: "sapxep",
  level: "de",
  rank: 12,
  title: "XẾP THEO DƯ BA",
  tep: "XEPT3",
  story: "Sáng nay câu lạc bộ cờ vua thoang thoảng mùi giấy mới. Sơn mở vở, cùng lớp 3/1 xếp số theo phần dư khi chia 3. Số có dư nhỏ hơn đứng trước, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Phần dư khi chia 3 là khóa chính giá trị của số là khóa phụ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 2 6 1 có dư 1 2 0 1 nên. Xác định giúp các bạn dãy xếp theo phần dư cho 3, cùng dư thì số nhỏ đứng trước.",
  yeuCau: "Xếp dãy theo phần dư khi chia cho 3, dư nhỏ đứng trước. Hai số cùng dư thì số nhỏ hơn đứng trước.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra dãy sau khi xếp trên một dòng.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 30} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n4 2 6 1\n", output: "6 1 4 2", explain: "Dữ liệu vào là 4 , 4 2 6 1. Làm đúng quy tắc với dữ liệu đã cho thì được 6 1 4 2. Kết quả cần in là 6 1 4 2." },
    { input: "4\n3 5 8 2\n", output: "3 2 5 8", explain: "Dữ liệu vào là 4 , 3 5 8 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3 2 5 8. Kết quả cần in là 3 2 5 8." },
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
  let c = 0;
  let i = 0;
  let j = 0;
  let vi = 0;
  let tmp = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    c = [];
    i = 0;
    while ((i<n)) {
      b.push(a[i]);
      c.push(((a[i])%(3)));
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      vi = i;
      while ((j<n)) {
        if ((c[j]<c[vi])) {
          vi = j;
        } else if ((c[j]===c[vi])) {
          if ((b[j]<b[vi])) {
            vi = j;
          }
        }
        j = ((j)+(1));
      }
      tmp = b[i];
      b[i] = b[vi];
      b[vi] = tmp;
      tmp = c[i];
      c[i] = c[vi];
      c[vi] = tmp;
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    c = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        c.append(a[i] % 3)\n        i = i + 1\n    i = 0\n    while i < n:\n        j = i + 1\n        vi = i\n        while j < n:\n            if c[j] < c[vi]:\n                vi = j\n            elif c[j] == c[vi]:\n                if b[j] < b[vi]:\n                    vi = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[vi]\n        b[vi] = tmp\n        tmp = c[i]\n        c[i] = c[vi]\n        c[vi] = tmp\n        i = i + 1\n    return b\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Selection sort theo a%3 rồi theo giá trị.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "timgan",
  cat: "sapxep",
  level: "tb",
  rank: 10,
  title: "SỐ GẦN NHẤT",
  tep: "TIMGAN",
  story: "Cô giáo kéo bảng ở phòng âm nhạc và gọi Trâm. lớp 3/4 im lặng để nghe cách tìm số trong dãy gần mốc k nhất. Nếu hai số lệch mốc bằng nhau, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Xếp dãy tăng dần rồi đi một lượt giữ số có độ lệch với k, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các số 4 1 và 9 với mốc 6 thì số 4. Đưa ra số gần k nhất và độ lệch của nó.",
  yeuCau: "Tìm số trong dãy gần k nhất. Nếu hai số cùng độ lệch thì lấy số nhỏ hơn. In số đó và độ lệch.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi số nguyên k — số mốc (2 ≤ k ≤ 100). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra hai số trên một dòng: số trong dãy gần mốc nhất và độ lệch.",
  gioiHan: "2 ≤ n ≤ 300; 2 ≤ k ≤ 100; 1 ≤ mỗi số ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 25; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 2 ≤ k ≤ 100; 1 ≤ mỗi số ≤ 100.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 25", limit: {"nmin": 2, "nmax": 12, "kmin": 2, "kmax": 20, "amin": 1, "amax": 25} },
    { percent: 60, note: "2 ≤ n ≤ 300; 2 ≤ k ≤ 100; 1 ≤ mỗi số ≤ 100", limit: {"nmin": 2, "nmax": 300, "kmin": 2, "kmax": 100, "amin": 1, "amax": 100} }
  ],
  examples: [
    { input: "3\n6\n4 1 9\n", output: "4 2", explain: "Dữ liệu vào là 3 , 6 , 4 1 9. Làm đúng quy tắc với dữ liệu đã cho thì được 4 2. Kết quả cần in là 4 2." },
    { input: "4\n7\n8 2 5 1\n", output: "8 1", explain: "Dữ liệu vào là 4 , 7 , 8 2 5 1. Làm đúng quy tắc với dữ liệu đã cho thì được 8 1. Kết quả cần in là 8 1." },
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
  let vi = 0;
  let tmp = 0;
  let chon = 0;
  let lech = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      vi = i;
      while ((j<n)) {
        if ((a[j]<a[vi])) {
          vi = j;
        }
        j = ((j)+(1));
      }
      tmp = a[i];
      a[i] = a[vi];
      a[vi] = tmp;
      i = ((i)+(1));
    }
    chon = a[0];
    lech = ((k)-(a[0]));
    if ((a[0]>k)) {
      lech = ((a[0])-(k));
    }
    i = 1;
    while ((i<n)) {
      d = ((k)-(a[i]));
      if ((a[i]>k)) {
        d = ((a[i])-(k));
      }
      if ((d<lech)) {
        lech = d;
        chon = a[i];
      }
      i = ((i)+(1));
    }
    return [chon,lech];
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
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    while i < n:\n        j = i + 1\n        vi = i\n        while j < n:\n            if a[j] < a[vi]:\n                vi = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[vi]\n        a[vi] = tmp\n        i = i + 1\n    chon = a[0]\n    lech = k - a[0]\n    if a[0] > k:\n        lech = a[0] - k\n    i = 1\n    while i < n:\n        d = k - a[i]\n        if a[i] > k:\n            d = a[i] - k\n        if d < lech:\n            lech = d\n            chon = a[i]\n        i = i + 1\n    return (chon, lech)\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)" },
  starter: "def solve(n, k, a):\n    return [0]\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)",
  idea: "Xếp tăng rồi chọn độ lệch nhỏ nhất, hòa thì số nhỏ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xepchu",
  cat: "sapxep",
  level: "tb",
  rank: 11,
  title: "TỔNG CHỮ NHỎ",
  tep: "XEPCHU",
  story: "Sau tiết chào cờ, lớp 4/2 kéo ra xưởng gấp giấy. cô Hoa cầm phấn, bắt đầu chọn số có tổng chữ số nhỏ nhất. Tổng chữ số là khóa chính hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Tính tổng chữ số của từng số xếp theo tổng đó tăng dần và cùng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ các số 19 28 và 10 có tổng chữ số 10 10. Hãy tính số có tổng chữ số nhỏ nhất, hòa thì lấy số nhỏ hơn.",
  yeuCau: "Tìm số có tổng các chữ số nhỏ nhất. Nếu nhiều số cùng tổng chữ số thì lấy số nhỏ hơn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (2 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 40; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 40", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 40} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "3\n19 28 10\n", output: "10", explain: "Dữ liệu vào là 3 , 19 28 10. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
    { input: "3\n23 14 5\n", output: "5", explain: "Dữ liệu vào là 3 , 23 14 5. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let c = 0;
  let i = 0;
  let x = 0;
  let s = 0;
  let j = 0;
  let vi = 0;
  let tmp = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    b = [];
    c = [];
    i = 0;
    while ((i<n)) {
      x = a[i];
      s = 0;
      while ((x>0)) {
        s = ((s)+(((x)%(10))));
        x = Math.floor((x)/(10));
      }
      b.push(a[i]);
      c.push(s);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      vi = i;
      while ((j<n)) {
        if ((c[j]<c[vi])) {
          vi = j;
        } else if ((c[j]===c[vi])) {
          if ((b[j]<b[vi])) {
            vi = j;
          }
        }
        j = ((j)+(1));
      }
      tmp = b[i];
      b[i] = b[vi];
      b[vi] = tmp;
      tmp = c[i];
      c[i] = c[vi];
      c[vi] = tmp;
      i = ((i)+(1));
    }
    return b[0];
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
  dapAn: { python: "def solve(n, a):\n    b = []\n    c = []\n    i = 0\n    while i < n:\n        x = a[i]\n        s = 0\n        while x > 0:\n            s = s + x % 10\n            x = x // 10\n        b.append(a[i])\n        c.append(s)\n        i = i + 1\n    i = 0\n    while i < n:\n        j = i + 1\n        vi = i\n        while j < n:\n            if c[j] < c[vi]:\n                vi = j\n            elif c[j] == c[vi]:\n                if b[j] < b[vi]:\n                    vi = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[vi]\n        b[vi] = tmp\n        tmp = c[i]\n        c[i] = c[vi]\n        c[vi] = tmp\n        i = i + 1\n    return b[0]\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Xếp theo tổng chữ số rồi theo giá trị, lấy phần tử đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "haiday",
  cat: "sapxep",
  level: "tb",
  rank: 12,
  title: "CÙNG MỘT BỘ",
  tep: "HAIDAY",
  story: "thầy Nam đến vườn cây của trường từ sớm, xếp sẵn đồ dùng. Khi lớp 4/5 vào đủ, cả nhóm xem hai dãy có cùng các số không. Thứ tự khác nhau vẫn được coi, nên cô dừng hẳn việc khác và chỉ tập trung vào đúng quy tắc của bài này. Xếp mỗi dãy tăng dần rồi so từng vị trí lệch một vị trí, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 3 1 2 và dãy 1 2 3 là cùng. Các bạn cần tìm YES nếu hai dãy có cùng các số, NO nếu không.",
  yeuCau: "Cho biết hai dãy có cùng các số hay không, không kể thứ tự.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử mỗi dãy (2 ≤ n ≤ 300). Dòng 2 ghi n số của dãy thứ nhất (1 ≤ mỗi số ≤ 100). Dòng 3 ghi n số của dãy thứ hai (1 ≤ mỗi số ≤ 100).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 100; 1 ≤ số dãy hai ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 10; 1 ≤ số dãy một ≤ 15; 1 ≤ số dãy hai ≤ 15; 60% số test còn lại ứng với 2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 100; 1 ≤ số dãy hai ≤ 100.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 10; 1 ≤ số dãy một ≤ 15; 1 ≤ số dãy hai ≤ 15", limit: {"nmin": 2, "nmax": 10, "amin": 1, "amax": 15, "bmin": 1, "bmax": 15} },
    { percent: 60, note: "2 ≤ n ≤ 300; 1 ≤ số dãy một ≤ 100; 1 ≤ số dãy hai ≤ 100", limit: {"nmin": 2, "nmax": 300, "amin": 1, "amax": 100, "bmin": 1, "bmax": 100} }
  ],
  examples: [
    { input: "3\n3 1 2\n1 2 3\n", output: "YES", explain: "Dữ liệu vào là 3 , 3 1 2 , 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n3 1 2\n1 1 3\n", output: "NO", explain: "Dữ liệu vào là 3 , 3 1 2 , 1 1 3. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let j = 0;
  let vi = 0;
  let tmp = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      vi = i;
      while ((j<n)) {
        if ((a[j]<a[vi])) {
          vi = j;
        }
        j = ((j)+(1));
      }
      tmp = a[i];
      a[i] = a[vi];
      a[vi] = tmp;
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      vi = i;
      while ((j<n)) {
        if ((b[j]<b[vi])) {
          vi = j;
        }
        j = ((j)+(1));
      }
      tmp = b[i];
      b[i] = b[vi];
      b[vi] = tmp;
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      if ((a[i]!==b[i])) {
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
  var a = [], b = [], a2 = [], b2 = [];
  for (var i = 0; i < limit.nmin; i++) { a.push(limit.amin); b.push(limit.bmin); }
  for (var j = 0; j < limit.nmax; j++) { a2.push(limit.amax); b2.push(limit.bmax); }
  return [{ n: limit.nmin, a: a, b: b }, { n: limit.nmax, a: a2, b: b2 }];
},
  dapAn: { python: "def solve(n, a, b):\n    i = 0\n    while i < n:\n        j = i + 1\n        vi = i\n        while j < n:\n            if a[j] < a[vi]:\n                vi = j\n            j = j + 1\n        tmp = a[i]\n        a[i] = a[vi]\n        a[vi] = tmp\n        i = i + 1\n    i = 0\n    while i < n:\n        j = i + 1\n        vi = i\n        while j < n:\n            if b[j] < b[vi]:\n                vi = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[vi]\n        b[vi] = tmp\n        i = i + 1\n    i = 0\n    while i < n:\n        if a[i] != b[i]:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nket = solve(n, a, b)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a, b):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nket = solve(n, a, b)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Xếp tăng từng dãy rồi so bằng nhau.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xepvong",
  cat: "sapxep",
  level: "nc",
  rank: 7,
  title: "XOAY THÀNH DÃY TĂNG",
  tep: "XEPVONG",
  story: "Trên bàn ở ao cá phía sau có một tờ giấy ghi quy tắc. cô Lan đọc to cho lớp 5/1 rồi cùng tìm chỗ xoay để dãy thành tăng dần. Chỉ được cắt dãy một lần rồi đưa, và không ai được bỏ sót một ý nhỏ. Đếm chỗ số sau nhỏ hơn số trước không có chỗ nào thì in 0, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 4 1 2 cắt tại vị trí 2 tính. Cô nhờ cả lớp xác định vị trí cắt, hoặc 0 nếu dãy đã tăng, hoặc -1 nếu không xoay được.",
  yeuCau: "Tìm vị trí cắt, tính từ 0, để đưa phần từ vị trí đó ra trước thì dãy tăng dần không nghiêm ngặt. Dãy đã tăng thì in 0. Không làm được thì in -1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "4\n3 4 1 2\n", output: "2", explain: "Dữ liệu vào là 4 , 3 4 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n2 3 4 1\n", output: "3", explain: "Dữ liệu vào là 4 , 2 3 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let cat = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    cat = 0;
    i = 1;
    while ((i<n)) {
      if ((a[i]<a[((i)-(1))])) {
        d = ((d)+(1));
        cat = i;
      }
      i = ((i)+(1));
    }
    if ((d===0)) {
      return 0;
    }
    if ((d>1)) {
      return (-(1));
    }
    if ((a[((n)-(1))]<=a[0])) {
      return cat;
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
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    d = 0\n    cat = 0\n    i = 1\n    while i < n:\n        if a[i] < a[i - 1]:\n            d = d + 1\n            cat = i\n        i = i + 1\n    if d == 0:\n        return 0\n    if d > 1:\n        return -1\n    if a[n - 1] <= a[0]:\n        return cat\n    return -1\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đúng một chỗ giảm và số cuối không lớn hơn số đầu.",
  choAm: true
});

SoanDe.dangKyBai({
  id: "demtrai",
  cat: "sapxep",
  level: "nc",
  rank: 8,
  title: "NHIỀU SỐ LỚN BÊN TRÁI",
  tep: "DEMTRAI",
  story: "Buổi sinh hoạt ở khu trại hè vừa kết thúc. lớp 5/2 ở lại, nhờ bác Tư tìm vị trí có nhiều số lớn hơn. Với mỗi vị trí hôm nay của lớp, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Với từng vị trí đếm số phần tử bên trái lớn hơn nó rồi lấy, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 3 2 1 thì vị trí cuối có 3 số. In ra số lượng lớn nhất các số bên trái lớn hơn một phần tử.",
  yeuCau: "Với mỗi phần tử, đếm số phần tử đứng trước lớn hơn nó. In số đếm lớn nhất.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 15, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 3, "nmax": 400, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n1 3 2 5\n", output: "1", explain: "Dữ liệu vào là 4 , 1 3 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "4\n4 3 2 1\n", output: "3", explain: "Dữ liệu vào là 4 , 4 3 2 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      while ((j<i)) {
        if ((a[j]>a[i])) {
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
  dapAn: { python: "def solve(n, a):\n    best = 0\n    i = 0\n    while i < n:\n        d = 0\n        j = 0\n        while j < i:\n            if a[j] > a[i]:\n                d = d + 1\n            j = j + 1\n        if d > best:\n            best = d\n        i = i + 1\n    return best\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Với mỗi i đếm j < i mà a[j] > a[i], lấy max.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xuc3",
  cat: "trochoi",
  level: "de",
  rank: 10,
  title: "BA XÚC XẮC",
  tep: "XUC3",
  story: "Gió nhẹ ngoài xe buýt đưa đón. chú Hải trải các mảnh giấy xuống đất và lớp 5/3 cùng đếm số cách ba xúc xắc cộng thành. Mỗi xúc xắc có mặt từ 1, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Thử mọi mặt của xúc xắc thứ nhất thứ hai và thứ ba bộ nào, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ tổng 9 có 25 cách tổng 11 có 27 cách. Giúp chú Hải tìm số cách để ba xúc xắc có tổng bằng s.",
  yeuCau: "Đếm số bộ ba mặt từ 1 đến 6 có tổng bằng s. Hai bộ khác thứ tự là hai cách khác nhau.",
  inputSpec: "Dòng duy nhất ghi số nguyên s — tổng ba mặt cần đạt (3 ≤ s ≤ 18).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ s ≤ 18.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ s ≤ 14; 60% số test còn lại ứng với 3 ≤ s ≤ 18.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ s ≤ 14", limit: {"smin": 4, "smax": 14} },
    { percent: 60, note: "3 ≤ s ≤ 18", limit: {"smin": 3, "smax": 18} }
  ],
  examples: [
    { input: "9\n", output: "25", explain: "Dữ liệu vào là 9. Làm đúng quy tắc với dữ liệu đã cho thì được 25. Kết quả cần in là 25." },
    { input: "11\n", output: "27", explain: "Dữ liệu vào là 11. Làm đúng quy tắc với dữ liệu đã cho thì được 27. Kết quả cần in là 27." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    a = 1;
    while ((a<=6)) {
      b = 1;
      while ((b<=6)) {
        c = 1;
        while ((c<=6)) {
          if ((((((a)+(b)))+(c))===s)) {
            d = ((d)+(1));
          }
          c = ((c)+(1));
        }
        b = ((b)+(1));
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
  dapAn: { python: "def solve(s):\n    d = 0\n    a = 1\n    while a <= 6:\n        b = 1\n        while b <= 6:\n            c = 1\n            while c <= 6:\n                if a + b + c == s:\n                    d = d + 1\n                c = c + 1\n            b = b + 1\n        a = a + 1\n    return d\n\ns = int(input())\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = int(input())\nprint(solve(s))",
  idea: "Ba vòng 1 đến 6, đếm khi tổng bằng s.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bauvat",
  cat: "trochoi",
  level: "de",
  rank: 11,
  title: "ĐƯỜNG NHẶT ĐỒ",
  tep: "BAUVAT",
  story: "Trong phòng tập nấu ăn, tiếng cười còn vang. bà Năm vỗ tay ra hiệu, tổ trực nhật bắt đầu nhặt nhiều đồ nhất khi chỉ đi phải. Xuất phát ở ô trên trái và kết, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Ô nào cũng nhận số đồ lớn nhất có thể mang tới từ ô, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng toàn số 1 cỡ 3 hàng 3 cột nhặt được 5. Cho biết tổng đồ lớn nhất nhặt được trên một đường đi.",
  yeuCau: "Từ ô góc trên trái đi tới ô góc dưới phải, mỗi bước chỉ sang phải hoặc đi xuống. Tính tổng lớn nhất các ô trên đường đi.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 15). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 15). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — số đồ ở mỗi ô (1 ≤ mỗi số ≤ 50).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 15; 2 ≤ c ≤ 15; 1 ≤ mỗi ô ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 5; 2 ≤ c ≤ 5; 1 ≤ mỗi ô ≤ 10; 60% số test còn lại ứng với 2 ≤ r ≤ 15; 2 ≤ c ≤ 15; 1 ≤ mỗi ô ≤ 50.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 5; 2 ≤ c ≤ 5; 1 ≤ mỗi ô ≤ 10", limit: {"rmin": 2, "rmax": 5, "cmin": 2, "cmax": 5, "amin": 1, "amax": 10} },
    { percent: 60, note: "2 ≤ r ≤ 15; 2 ≤ c ≤ 15; 1 ≤ mỗi ô ≤ 50", limit: {"rmin": 2, "rmax": 15, "cmin": 2, "cmax": 15, "amin": 1, "amax": 50} }
  ],
  examples: [
    { input: "3\n3\n1 1 1\n1 1 1\n1 1 1\n", output: "5", explain: "Dữ liệu vào là 3 , 3 , 1 1 1 , 1 1 1 , 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "3\n3\n1 1 1\n1 1 1\n1 1 8\n", output: "12", explain: "Dữ liệu vào là 3 , 3 , 1 1 1 , 1 1 1 , 1 1 8. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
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
  let dp = 0;
  let i = 0;
  let row = 0;
  let j = 0;
  let tot = 0;
  let co = 0;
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
    dp[0][0] = g[0][0];
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((((i===0)) && ((j===0)))) {
          j = ((j)+(1));
          continue;
        }
        tot = 0;
        co = 0;
        if ((i>0)) {
          tot = dp[((i)-(1))][j];
          co = 1;
        }
        if ((j>0)) {
          if ((((co===0)) || ((dp[i][((j)-(1))]>tot)))) {
            tot = dp[i][((j)-(1))];
          }
        }
        dp[i][j] = ((tot)+(g[i][j]));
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
  dapAn: { python: "def solve(r, c, g):\n    dp = []\n    i = 0\n    while i < r:\n        row = []\n        j = 0\n        while j < c:\n            row.append(0)\n            j = j + 1\n        dp.append(row)\n        i = i + 1\n    dp[0][0] = g[0][0]\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if i == 0 and j == 0:\n                j = j + 1\n                continue\n            tot = 0\n            co = 0\n            if i > 0:\n                tot = dp[i - 1][j]\n                co = 1\n            if j > 0:\n                if co == 0 or dp[i][j - 1] > tot:\n                    tot = dp[i][j - 1]\n            dp[i][j] = tot + g[i][j]\n            j = j + 1\n        i = i + 1\n    return dp[r - 1][c - 1]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Ô lấy max của ô trên và ô trái rồi cộng ô hiện tại.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "anluot",
  cat: "trochoi",
  level: "de",
  rank: 12,
  title: "BẠN ĂN TRƯỚC",
  tep: "ANLUOT",
  story: "Thầy tổng phụ trách ghé hội chợ sách đúng lúc đội sao đỏ đang rối. Thầy nhờ ông Bình tính số bánh bạn đi trước đã ăn. Bạn đi trước ăn 1 chiếc hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xen kẽ bạn đầu ăn 1 rồi bạn sau ăn 2 nếu không đủ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 6 chiếc thì bạn đi trước ăn được 2 chiếc. Viết kết quả của số chiếc bánh của bạn đi trước.",
  yeuCau: "Hai bạn ăn lần lượt. Bạn thứ nhất ăn trước, mỗi lượt của bạn ấy ăn 1 chiếc. Bạn thứ hai mỗi lượt ăn 2 chiếc. Nếu phần còn lại ít hơn mức của lượt thì ăn hết phần còn. Tính số chiếc bạn thứ nhất đã ăn.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số chiếc bánh (3 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 40; 60% số test còn lại ứng với 3 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 40", limit: {"nmin": 3, "nmax": 40} },
    { percent: 60, note: "3 ≤ n ≤ 1000000", limit: {"nmin": 3, "nmax": 1000000} }
  ],
  examples: [
    { input: "6\n", output: "2", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "9\n", output: "3", explain: "Dữ liệu vào là 9. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let em = 0;
  let luot = 0;
  let lay = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    em = 0;
    luot = 1;
    while ((n>0)) {
      if ((((luot)%(2))===1)) {
        lay = 1;
      } else {
        lay = 2;
      }
      if ((lay>n)) {
        lay = n;
      }
      if ((((luot)%(2))===1)) {
        em = ((em)+(lay));
      }
      n = ((n)-(lay));
      luot = ((luot)+(1));
    }
    return em;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    em = 0\n    luot = 1\n    while n > 0:\n        if luot % 2 == 1:\n            lay = 1\n        else:\n            lay = 2\n        if lay > n:\n            lay = n\n        if luot % 2 == 1:\n            em = em + lay\n        n = n - lay\n        luot = luot + 1\n    return em\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Xen kẽ trừ 1 và trừ 2, cộng những lần của bạn đi trước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cach3",
  cat: "trochoi",
  level: "tb",
  rank: 10,
  title: "BƯỚC MỘT HOẶC BA",
  tep: "CACH3",
  story: "Cuối buổi ở sân hội khỏe, câu lạc bộ tin học còn một việc chưa xong. cô Yến ngồi xuống và đếm số cách leo bậc bằng bước 1. Mỗi bước leo đúng 1 bậc hoặc đúng, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Số cách tới một bậc bằng số cách tới bậc ngay dưới cộng với số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ leo 4 bậc có 3 cách leo 6 bậc có 6 cách. Tìm giúp tổ số cách leo đúng n bậc.",
  yeuCau: "Mỗi bước leo 1 bậc hoặc 3 bậc. Đếm số cách leo đúng n bậc.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số bậc cần leo (3 ≤ n ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 60% số test còn lại ứng với 3 ≤ n ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12", limit: {"nmin": 3, "nmax": 12} },
    { percent: 60, note: "3 ≤ n ≤ 30", limit: {"nmin": 3, "nmax": 30} }
  ],
  examples: [
    { input: "4\n", output: "3", explain: "Dữ liệu vào là 4. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "6\n", output: "6", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    dp = [];
    i = 0;
    while ((i<=n)) {
      dp.push(0);
      i = ((i)+(1));
    }
    dp[0] = 1;
    i = 1;
    while ((i<=n)) {
      dp[i] = ((dp[i])+(dp[((i)-(1))]));
      if ((i>=3)) {
        dp[i] = ((dp[i])+(dp[((i)-(3))]));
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
  dapAn: { python: "def solve(n):\n    dp = []\n    i = 0\n    while i <= n:\n        dp.append(0)\n        i = i + 1\n    dp[0] = 1\n    i = 1\n    while i <= n:\n        dp[i] = dp[i] + dp[i - 1]\n        if i >= 3:\n            dp[i] = dp[i] + dp[i - 3]\n        i = i + 1\n    return dp[n]\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "dp bậc i bằng dp bậc i-1 cộng dp bậc i-3.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dayhang",
  cat: "trochoi",
  level: "tb",
  rank: 11,
  title: "HÀNG ĐẦY",
  tep: "DAYHANG",
  story: "lớp 3/1 tổ chức trò chơi nhỏ tại lễ khai giảng. Phần của Minh là đếm hàng đầy và cột đầy dấu. Hàng đầy là hàng toàn ô 1, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đếm các hàng toàn số 1 rồi đếm các cột toàn số 1 cộng hai, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng 3 hàng 3 cột toàn số 1 có 6 đường đầy. Báo lại cho cô tổng số hàng đầy và số cột đầy.",
  yeuCau: "Đếm số hàng có mọi ô bằng 1, cộng với số cột có mọi ô bằng 1.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 15). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 15). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — ô, 1 là đã đánh dấu và 0 là chưa (0 ≤ mỗi số ≤ 1).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 15; 2 ≤ c ≤ 15; 0 ≤ mỗi ô ≤ 1.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 5; 2 ≤ c ≤ 5; 0 ≤ mỗi ô ≤ 1; 60% số test còn lại ứng với 2 ≤ r ≤ 15; 2 ≤ c ≤ 15; 0 ≤ mỗi ô ≤ 1.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 5; 2 ≤ c ≤ 5; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 5, "cmin": 2, "cmax": 5, "amin": 0, "amax": 1} },
    { percent: 60, note: "2 ≤ r ≤ 15; 2 ≤ c ≤ 15; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 15, "cmin": 2, "cmax": 15, "amin": 0, "amax": 1} }
  ],
  examples: [
    { input: "3\n3\n1 1 1\n1 1 1\n1 1 1\n", output: "6", explain: "Dữ liệu vào là 3 , 3 , 1 1 1 , 1 1 1 , 1 1 1. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "3\n3\n1 1 1\n1 0 0\n1 0 0\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 1 1 1 , 1 0 0 , 1 0 0. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let du = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<r)) {
      j = 0;
      du = 1;
      while ((j<c)) {
        if ((g[i][j]!==1)) {
          du = 0;
        }
        j = ((j)+(1));
      }
      if ((du===1)) {
        d = ((d)+(1));
      }
      i = ((i)+(1));
    }
    j = 0;
    while ((j<c)) {
      i = 0;
      du = 1;
      while ((i<r)) {
        if ((g[i][j]!==1)) {
          du = 0;
        }
        i = ((i)+(1));
      }
      if ((du===1)) {
        d = ((d)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        j = 0\n        du = 1\n        while j < c:\n            if g[i][j] != 1:\n                du = 0\n            j = j + 1\n        if du == 1:\n            d = d + 1\n        i = i + 1\n    j = 0\n    while j < c:\n        i = 0\n        du = 1\n        while i < r:\n            if g[i][j] != 1:\n                du = 0\n            i = i + 1\n        if du == 1:\n            d = d + 1\n        j = j + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm hàng toàn 1 rồi đếm cột toàn 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ruttang",
  cat: "trochoi",
  level: "tb",
  rank: 12,
  title: "RÚT TĂNG DẦN",
  tep: "RUTTANG",
  story: "Một hộp đồ được chuyển tới đêm Trung thu xóm. Lan mở nắp, mời lớp 3/4 cùng đếm số lượt rút cho đến khi không. Lượt đầu rút 1 chiếc hôm nay, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Còn đủ thì rút đúng số của lượt đó rồi tăng số rút thêm 1, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 6 chiếc rút 1 rồi 2 rồi 3 là hết sau 3. Lập kết quả cho số lượt rút được.",
  yeuCau: "Lượt thứ nhất rút 1 chiếc, mỗi lượt sau rút nhiều hơn lượt trước đúng 1 chiếc. Chỉ rút khi còn đủ số của lượt đó. Đếm số lượt rút được.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số chiếc kẹo lúc đầu (3 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 100; 60% số test còn lại ứng với 3 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 100", limit: {"nmin": 3, "nmax": 100} },
    { percent: 60, note: "3 ≤ n ≤ 1000000", limit: {"nmin": 3, "nmax": 1000000} }
  ],
  examples: [
    { input: "6\n", output: "3", explain: "Dữ liệu vào là 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "12\n", output: "4", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let lay = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    lay = 1;
    while ((n>=lay)) {
      n = ((n)-(lay));
      d = ((d)+(1));
      lay = ((lay)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    lay = 1\n    while n >= lay:\n        n = n - lay\n        d = d + 1\n        lay = lay + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Trừ 1, rồi 2, rồi 3 chừng nào còn đủ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "mecung",
  cat: "trochoi",
  level: "nc",
  rank: 7,
  title: "ĐƯỜNG MÊ",
  tep: "MECUNG",
  story: "Trên sân khấu nhà văn hóa phường, lớp 4/2 đang tập một tiết mục. Hà phụ trách tìm đường ngắn nhất trong mê cung. Ô 0 đi được hôm nay của lớp, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Lan từ ô trên trái sang các ô kề chưa tới ghi số bước, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ bảng 3 hàng 3 cột toàn ô trống cần 4 bước. Xác định giúp các bạn số bước ngắn nhất, hoặc -1 nếu không có đường.",
  yeuCau: "Từ ô góc trên trái tới ô góc dưới phải, mỗi bước sang ô kề trên, dưới, trái hoặc phải. Ô 1 là tường. In số bước ngắn nhất, không đi được thì in -1.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (2 ≤ r ≤ 10). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 10). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — ô, 0 là đi được và 1 là tường (0 ≤ mỗi số ≤ 1).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ r ≤ 10; 2 ≤ c ≤ 10; 0 ≤ mỗi ô ≤ 1.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1; 60% số test còn lại ứng với 2 ≤ r ≤ 10; 2 ≤ c ≤ 10; 0 ≤ mỗi ô ≤ 1.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ r ≤ 6; 2 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 0, "amax": 1} },
    { percent: 60, note: "2 ≤ r ≤ 10; 2 ≤ c ≤ 10; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 2, "rmax": 10, "cmin": 2, "cmax": 10, "amin": 0, "amax": 1} }
  ],
  examples: [
    { input: "3\n3\n0 0 0\n0 0 0\n0 0 0\n", output: "4", explain: "Dữ liệu vào là 3 , 3 , 0 0 0 , 0 0 0 , 0 0 0. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "4\n4\n0 0 0 0\n1 1 1 0\n0 0 0 0\n0 0 0 0\n", output: "6", explain: "Dữ liệu vào là 4 , 4 , 0 0 0 0 , 1 1 1 0 , 0 0 0 0 , 0 0 0 0. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let dist = 0;
  let i = 0;
  let row = 0;
  let j = 0;
  let qr = 0;
  let qc = 0;
  let dau = 0;
  let x = 0;
  let y = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((((g[0][0]===1)) || ((g[((r)-(1))][((c)-(1))]===1)))) {
      return (-(1));
    }
    dist = [];
    i = 0;
    while ((i<r)) {
      row = [];
      j = 0;
      while ((j<c)) {
        row.push((-(1)));
        j = ((j)+(1));
      }
      dist.push(row);
      i = ((i)+(1));
    }
    qr = [];
    qc = [];
    qr.push(0);
    qc.push(0);
    dist[0][0] = 0;
    dau = 0;
    while ((dau<(qr).length)) {
      x = qr[dau];
      y = qc[dau];
      dau = ((dau)+(1));
      if ((x>0)) {
        if ((g[((x)-(1))][y]===0)) {
          if ((dist[((x)-(1))][y]<0)) {
            dist[((x)-(1))][y] = ((dist[x][y])+(1));
            qr.push(((x)-(1)));
            qc.push(y);
          }
        }
      }
      if ((((x)+(1))<r)) {
        if ((g[((x)+(1))][y]===0)) {
          if ((dist[((x)+(1))][y]<0)) {
            dist[((x)+(1))][y] = ((dist[x][y])+(1));
            qr.push(((x)+(1)));
            qc.push(y);
          }
        }
      }
      if ((y>0)) {
        if ((g[x][((y)-(1))]===0)) {
          if ((dist[x][((y)-(1))]<0)) {
            dist[x][((y)-(1))] = ((dist[x][y])+(1));
            qr.push(x);
            qc.push(((y)-(1)));
          }
        }
      }
      if ((((y)+(1))<c)) {
        if ((g[x][((y)+(1))]===0)) {
          if ((dist[x][((y)+(1))]<0)) {
            dist[x][((y)+(1))] = ((dist[x][y])+(1));
            qr.push(x);
            qc.push(((y)+(1)));
          }
        }
      }
    }
    return dist[((r)-(1))][((c)-(1))];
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
  dapAn: { python: "def solve(r, c, g):\n    if g[0][0] == 1 or g[r - 1][c - 1] == 1:\n        return -1\n    dist = []\n    i = 0\n    while i < r:\n        row = []\n        j = 0\n        while j < c:\n            row.append(-1)\n            j = j + 1\n        dist.append(row)\n        i = i + 1\n    qr = []\n    qc = []\n    qr.append(0)\n    qc.append(0)\n    dist[0][0] = 0\n    dau = 0\n    while dau < len(qr):\n        x = qr[dau]\n        y = qc[dau]\n        dau = dau + 1\n        if x > 0:\n            if g[x - 1][y] == 0:\n                if dist[x - 1][y] < 0:\n                    dist[x - 1][y] = dist[x][y] + 1\n                    qr.append(x - 1)\n                    qc.append(y)\n        if x + 1 < r:\n            if g[x + 1][y] == 0:\n                if dist[x + 1][y] < 0:\n                    dist[x + 1][y] = dist[x][y] + 1\n                    qr.append(x + 1)\n                    qc.append(y)\n        if y > 0:\n            if g[x][y - 1] == 0:\n                if dist[x][y - 1] < 0:\n                    dist[x][y - 1] = dist[x][y] + 1\n                    qr.append(x)\n                    qc.append(y - 1)\n        if y + 1 < c:\n            if g[x][y + 1] == 0:\n                if dist[x][y + 1] < 0:\n                    dist[x][y + 1] = dist[x][y] + 1\n                    qr.append(x)\n                    qc.append(y + 1)\n    return dist[r - 1][c - 1]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Loang bốn hướng, ô tường bỏ qua, không tới thì -1.",
  choAm: true
});

SoanDe.dangKyBai({
  id: "manh",
  cat: "trochoi",
  level: "nc",
  rank: 8,
  title: "MÃ ĐI",
  tep: "MANH",
  story: "Mưa lất phất ngoài cửa, lớp 4/5 ở lại hiệu sách trên đường Hà Huy Tập. Khoa đề nghị cả lớp đếm số ô quân mã tấn công được. Bàn cờ có 8 hàng và 8 cột, nên cô dừng hẳn việc khác và chỉ tập trung vào đúng quy tắc của bài này. Thử tám hướng nhảy lệch 2 và 1 ô nào còn nằm trong bàn, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ mã ở hàng 4 cột 4 tấn công được 8 ô. Đưa ra số ô trên bàn 8x8 mà quân mã đi tới trong một nước.",
  yeuCau: "Quân mã ở hàng r cột c trên bàn 8 hàng 8 cột. Đếm số ô nó đi tới trong một nước.",
  inputSpec: "Dòng 1 ghi số nguyên r — hàng của quân mã, từ 1 đến 8 (1 ≤ r ≤ 8). Dòng 2 ghi số nguyên c — cột của quân mã, từ 1 đến 8 (1 ≤ c ≤ 8).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 60% số test còn lại ứng với 1 ≤ r ≤ 8; 1 ≤ c ≤ 8.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 1 ≤ c ≤ 6", limit: {"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6} },
    { percent: 60, note: "1 ≤ r ≤ 8; 1 ≤ c ≤ 8", limit: {"rmin": 1, "rmax": 8, "cmin": 1, "cmax": 8} }
  ],
  examples: [
    { input: "4\n4\n", output: "8", explain: "Dữ liệu vào là 4 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
    { input: "2\n4\n", output: "6", explain: "Dữ liệu vào là 2 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    if ((((r)+(2))<=8)) {
      if ((((c)+(1))<=8)) {
        d = ((d)+(1));
      }
      if ((((c)-(1))>=1)) {
        d = ((d)+(1));
      }
    }
    if ((((r)-(2))>=1)) {
      if ((((c)+(1))<=8)) {
        d = ((d)+(1));
      }
      if ((((c)-(1))>=1)) {
        d = ((d)+(1));
      }
    }
    if ((((r)+(1))<=8)) {
      if ((((c)+(2))<=8)) {
        d = ((d)+(1));
      }
      if ((((c)-(2))>=1)) {
        d = ((d)+(1));
      }
    }
    if ((((r)-(1))>=1)) {
      if ((((c)+(2))<=8)) {
        d = ((d)+(1));
      }
      if ((((c)-(2))>=1)) {
        d = ((d)+(1));
      }
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ r: limit.rmin, c: limit.cmin }, { r: limit.rmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(r, c):\n    d = 0\n    if r + 2 <= 8:\n        if c + 1 <= 8:\n            d = d + 1\n        if c - 1 >= 1:\n            d = d + 1\n    if r - 2 >= 1:\n        if c + 1 <= 8:\n            d = d + 1\n        if c - 1 >= 1:\n            d = d + 1\n    if r + 1 <= 8:\n        if c + 2 <= 8:\n            d = d + 1\n        if c - 2 >= 1:\n            d = d + 1\n    if r - 1 >= 1:\n        if c + 2 <= 8:\n            d = d + 1\n        if c - 2 >= 1:\n            d = d + 1\n    return d\n\nr = int(input())\nc = int(input())\nprint(solve(r, c))" },
  starter: "def solve(r, c):\n    return 0\n\nr = int(input())\nc = int(input())\nprint(solve(r, c))",
  idea: "Tám nước hình chữ L, ô trong bàn thì đếm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lonhoncuoi",
  cat: "sohoc",
  level: "de",
  rank: 13,
  title: "LỚN HƠN CHỮ CUỐI",
  tep: "LONCUOI",
  story: "Chiều thứ sáu, tiệm bánh gần trường đông hơn thường lệ. My cùng lớp 5/1 đang đếm chữ số lớn hơn chữ số cuối. Chữ số cuối đứng ở hàng đơn vị, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Giữ chữ số hàng đơn vị rồi đếm các chữ số bên trái nào lớn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 3142 có chữ cuối 2 hai chữ 4 và 3 đều. Hãy tính số chữ số bên trái lớn hơn chữ số cuối.",
  yeuCau: "Đếm có bao nhiêu chữ số của n, trừ chữ số cuối, lớn hơn chữ số cuối.",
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
    { input: "5826\n", output: "1", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let dem = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    cuoi = ((n)%(10));
    dem = 0;
    n = Math.floor((n)/(10));
    while ((n>0)) {
      if ((((n)%(10))>cuoi)) {
        dem = ((dem)+(1));
      }
      n = Math.floor((n)/(10));
    }
    return dem;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    cuoi = n % 10\n    dem = 0\n    n = n // 10\n    while n > 0:\n        if n % 10 > cuoi:\n            dem = dem + 1\n        n = n // 10\n    return dem\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "So từng chữ bên trái với chữ hàng đơn vị.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tangchu",
  cat: "sohoc",
  level: "de",
  rank: 14,
  title: "TĂNG MỖI CHỮ",
  tep: "TANGCHU",
  story: "Nhân dịp ngày Nhà giáo Việt Nam, lớp 5/2 nhận một việc ở bưu điện nhỏ. Bạn Tuấn xung phong tăng mỗi chữ số thêm một đơn vị. Chữ số 9 giữ nguyên vì không còn, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Xét từng chữ số chữ nhỏ hơn 9 thì tăng thêm 1 chữ 9 giữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự, và không bỏ sót ý. Ví dụ số 3142 đổi thành 4253. Các bạn cần tìm số mới sau khi tăng từng chữ số.",
  yeuCau: "Tăng mỗi chữ số của n thêm 1. Chữ số 9 giữ nguyên. Ghép lại thành một số.",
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
    { input: "3142\n", output: "4253", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 4253. Kết quả cần in là 4253." },
    { input: "5826\n", output: "6937", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 6937. Kết quả cần in là 6937." },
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
  let p = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = 0;
    p = 1;
    while ((n>0)) {
      d = ((n)%(10));
      if ((d<9)) {
        d = ((d)+(1));
      }
      m = ((m)+(((d)*(p))));
      p = ((p)*(10));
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
  dapAn: { python: "def solve(n):\n    m = 0\n    p = 1\n    while n > 0:\n        d = n % 10\n        if d < 9:\n            d = d + 1\n        m = m + d * p\n        p = p * 10\n        n = n // 10\n    return m\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng 1 vào từng chữ khác 9 rồi ghép.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "haipt",
  cat: "sohoc",
  level: "de",
  rank: 15,
  title: "HAI PHÍA SỐ NĂM",
  tep: "HAIPT",
  story: "Sáng nay phòng y tế học đường thoang thoảng mùi giấy mới. An mở vở, cùng lớp 5/3 đếm chữ lớn hơn 5 và chữ nhỏ. Chữ số 5 không thuộc về phía nào, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đếm riêng chữ số lớn hơn 5 và chữ số nhỏ hơn 5 bỏ qua, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 5826 có hai chữ lớn hơn 5 và một chữ nhỏ. Cô nhờ cả lớp xác định số chữ lớn hơn 5 và số chữ nhỏ hơn 5.",
  yeuCau: "Đếm số chữ số lớn hơn 5 và số chữ số nhỏ hơn 5. Chữ số 5 không tính. In hai số đếm trên một dòng.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra hai số trên một dòng: số chữ lớn hơn 5 rồi số chữ nhỏ hơn 5.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 999", limit: {"nmin": 10, "nmax": 999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "5826\n", output: "2 1", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 2 1. Kết quả cần in là 2 1." },
    { input: "7381\n", output: "2 2", explain: "Dữ liệu vào là 7381. Làm đúng quy tắc với dữ liệu đã cho thì được 2 2. Kết quả cần in là 2 2." },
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
  let lon = 0;
  let be = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    lon = 0;
    be = 0;
    while ((n>0)) {
      d = ((n)%(10));
      if ((d>5)) {
        lon = ((lon)+(1));
      }
      if ((d<5)) {
        be = ((be)+(1));
      }
      n = Math.floor((n)/(10));
    }
    return [lon,be];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    lon = 0\n    be = 0\n    while n > 0:\n        d = n % 10\n        if d > 5:\n            lon = lon + 1\n        if d < 5:\n            be = be + 1\n        n = n // 10\n    return (lon, be)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Một lượt đếm hai phía của chữ 5.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chutang",
  cat: "sohoc",
  level: "tb",
  rank: 13,
  title: "CHỮ TĂNG DẦN",
  tep: "TANGCHUS",
  story: "Cô giáo kéo bảng ở vườn rau của lớp và gọi Chi. tổ trực nhật im lặng để nghe cách xem các chữ số có tăng nghiêm ngặt. Đọc các chữ từ trái sang phải, nên cô yêu cầu mỗi bạn nói lại một ý chính bằng lời của chính mình. So từng chữ với chữ đứng ngay trước nó gặp chữ không lớn hơn, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 139 có 1 rồi 3 rồi 9 nên in YES. In ra YES nếu các chữ số tăng nghiêm ngặt từ trái sang phải, NO nếu không.",
  yeuCau: "Cho biết các chữ số của n, đọc từ trái sang phải, có tăng nghiêm ngặt hay không.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 9999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 9999", limit: {"nmin": 10, "nmax": 9999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "139\n", output: "YES", explain: "Dữ liệu vào là 139. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "132\n", output: "NO", explain: "Dữ liệu vào là 132. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    s = String(n);
    i = 1;
    while ((i<(s).length)) {
      if ((s[i]<=s[((i)-(1))])) {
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
  dapAn: { python: "def solve(n):\n    s = str(n)\n    i = 1\n    while i < len(s):\n        if s[i] <= s[i - 1]:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So từng chữ với chữ liền trước.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechlien",
  cat: "sohoc",
  level: "tb",
  rank: 14,
  title: "LỆCH CHỮ LIỀN",
  tep: "LECHLIEN",
  story: "Sau tiết chào cờ, đội sao đỏ kéo ra bãi biển Xuân Thiều. Đạt cầm phấn, bắt đầu cộng độ lệch của các cặp chữ liền. Mỗi cặp chữ đứng cạnh nhau góp, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Lấy hiệu của từng cặp chữ liền nhau bỏ dấu rồi cộng các hiệu đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 3142 có các lệch 2 3 và 2 nên tổng. Giúp Đạt tìm tổng độ lệch của các cặp chữ số liền nhau.",
  yeuCau: "Cộng các hiệu, lấy số lớn trừ số nhỏ, của từng cặp chữ số đứng cạnh nhau.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 9999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 9999", limit: {"nmin": 10, "nmax": 9999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "3142\n", output: "7", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
    { input: "5826\n", output: "13", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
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
  let t = 0;
  let a = 0;
  let b = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = String(n);
    i = 1;
    t = 0;
    while ((i<(s).length)) {
      a = (s[((i)-(1))]);
      b = (s[i]);
      if ((a>b)) {
        t = ((t)+(((a)-(b))));
      } else {
        t = ((t)+(((b)-(a))));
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
  dapAn: { python: "def solve(n):\n    s = str(n)\n    i = 1\n    t = 0\n    while i < len(s):\n        a = int(s[i - 1])\n        b = int(s[i])\n        if a > b:\n            t = t + (a - b)\n        else:\n            t = t + (b - a)\n        i = i + 1\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng trị tuyệt đối của hiệu hai chữ liền.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "csle",
  cat: "sohoc",
  level: "tb",
  rank: 15,
  title: "VỊ TRÍ CHỮ LẺ",
  tep: "CHULE",
  story: "Hương đến đồi thông Hòa Bắc từ sớm, xếp sẵn đồ dùng. Khi câu lạc bộ tin học vào đủ, cả nhóm liệt kê vị trí các chữ số lẻ. Vị trí đếm từ 1 hôm nay, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Đọc từ trái sang phải chữ số lẻ thì ghi vị trí của nó giữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 3142 có chữ lẻ ở vị trí 1 và 2. Cho biết các vị trí của chữ số lẻ, tính từ trái bắt đầu bằng 1.",
  yeuCau: "Liệt kê vị trí các chữ số lẻ của n, tính từ trái sang phải và bắt đầu bằng 1.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In các vị trí trên một dòng, vị trí tính từ 1 ở bên trái. Nếu không có chữ lẻ thì để dòng trống.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 9999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 9999", limit: {"nmin": 10, "nmax": 9999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "3142\n", output: "1 2", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 1 2. Kết quả cần in là 1 2." },
    { input: "2581\n", output: "2 4", explain: "Dữ liệu vào là 2581. Làm đúng quy tắc với dữ liệu đã cho thì được 2 4. Kết quả cần in là 2 4." },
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
  let out = 0;
  let i = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = String(n);
    out = [];
    i = 0;
    while ((i<(s).length)) {
      d = (s[i]);
      if ((((d)%(2))===1)) {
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
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = str(n)\n    out = []\n    i = 0\n    while i < len(s):\n        d = int(s[i])\n        if d % 2 == 1:\n            out.append(i + 1)\n        i = i + 1\n    return out\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Ghi vị trí 1-based của từng chữ lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uocntmax",
  cat: "sohoc",
  level: "nc",
  rank: 9,
  title: "THỪA SỐ LỚN",
  tep: "UOCPTMAX",
  story: "Trên bàn ở làng gốm Non Nước có một tờ giấy ghi quy tắc. Nam đọc to cho lớp 3/1 rồi cùng tìm thừa số nguyên tố lớn nhất. Thừa số nguyên tố là số nguyên tố, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Chia dần n cho các số từ 2 trở đi nhớ số chia được số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 bằng 2 nhân 2 nhân 3 nên thừa số lớn. Viết kết quả của thừa số nguyên tố lớn nhất của n.",
  yeuCau: "Tìm thừa số nguyên tố lớn nhất của n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên lớn hơn 1 (6 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 500; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 500", limit: {"nmin": 6, "nmax": 500} },
    { percent: 60, note: "6 ≤ n ≤ 1000000", limit: {"nmin": 6, "nmax": 1000000} }
  ],
  examples: [
    { input: "12\n", output: "3", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "30\n", output: "5", explain: "Dữ liệu vào là 30. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let ans = 0;
  let p = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    ans = n;
    p = 2;
    while ((((p)*(p))<=n)) {
      if ((((n)%(p))===0)) {
        ans = p;
        while ((((n)%(p))===0)) {
          n = Math.floor((n)/(p));
        }
      }
      p = ((p)+(1));
    }
    if ((n>1)) {
      ans = n;
    }
    return ans;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    ans = n\n    p = 2\n    while p * p <= n:\n        if n % p == 0:\n            ans = p\n            while n % p == 0:\n                n = n // p\n        p = p + 1\n    if n > 1:\n        ans = n\n    return ans\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Chia dần và giữ thừa số lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "boccs",
  cat: "sohoc",
  level: "nc",
  rank: 10,
  title: "BỎ HAI ĐẦU SỐ",
  tep: "BOCCS",
  story: "Buổi sinh hoạt ở xưởng đèn lồng vừa kết thúc. lớp 3/4 ở lại, nhờ Vy bỏ chữ số đầu và chữ số cuối. Chỉ giữ các chữ số nằm ở giữa, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Xóa chữ bên trái nhất và chữ bên phải nhất in đúng các chữ còn, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 3142 bỏ hai đầu còn 14. Tìm giúp tổ xâu gồm các chữ số ở giữa.",
  yeuCau: "Bỏ chữ số đầu tiên và chữ số cuối cùng của n. In các chữ số còn lại theo đúng thứ tự.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên có ít nhất ba chữ số (100 ≤ n ≤ 999999).",
  outputSpec: "In phần chữ số còn lại, không có dấu cách.",
  gioiHan: "100 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 100 ≤ n ≤ 9999; 60% số test còn lại ứng với 100 ≤ n ≤ 999999.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "100 ≤ n ≤ 9999", limit: {"nmin": 100, "nmax": 9999} },
    { percent: 60, note: "100 ≤ n ≤ 999999", limit: {"nmin": 100, "nmax": 999999} }
  ],
  examples: [
    { input: "3142\n", output: "14", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 14. Kết quả cần in là 14." },
    { input: "5826\n", output: "82", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 82. Kết quả cần in là 82." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = String(n);
    return s.slice(1,(((s).length)-(1)));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = str(n)\n    return s[1:len(s) - 1]\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return \"\"\n\nn = int(input())\nprint(solve(n))",
  idea: "Cắt chữ đầu và chữ cuối.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "boikhong",
  cat: "chiahet",
  level: "de",
  rank: 13,
  title: "BỘI TRỪ NHÓM",
  tep: "BOIKHONG",
  story: "Gió nhẹ ngoài sân cầu lông. Phong trải các mảnh giấy xuống đất và lớp 4/2 cùng đếm số chia hết cho k nhưng không. Số phải nằm từ 1 đến n, và cô đi một vòng xem bạn nào còn thắc mắc ở chỗ nào trong bài. Đi từ 1 đến n gặp số chia hết cho k thì xem tiếp, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ từ 1 đến 24 có 6 số chia hết cho 3. Báo lại cho cô số lượng số từ 1 đến n chia hết cho k và không chia hết cho m.",
  yeuCau: "Đếm các số từ 1 đến n chia hết cho k nhưng không chia hết cho m.",
  inputSpec: "Dòng 1 ghi số nguyên n — mốc cuối (8 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — bội cần đếm (2 ≤ k ≤ 30). Dòng 3 ghi số nguyên m — bội cần loại (2 ≤ m ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "8 ≤ n ≤ 1000000; 2 ≤ k ≤ 30; 2 ≤ m ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 8 ≤ n ≤ 80; 2 ≤ k ≤ 12; 2 ≤ m ≤ 12; 60% số test còn lại ứng với 8 ≤ n ≤ 1000000; 2 ≤ k ≤ 30; 2 ≤ m ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "8 ≤ n ≤ 80; 2 ≤ k ≤ 12; 2 ≤ m ≤ 12", limit: {"nmin": 8, "nmax": 80, "kmin": 2, "kmax": 12, "mmin": 2, "mmax": 12} },
    { percent: 60, note: "8 ≤ n ≤ 1000000; 2 ≤ k ≤ 30; 2 ≤ m ≤ 30", limit: {"nmin": 8, "nmax": 1000000, "kmin": 2, "kmax": 30, "mmin": 2, "mmax": 30} }
  ],
  examples: [
    { input: "24\n3\n4\n", output: "6", explain: "Dữ liệu vào là 24 , 3 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "20\n3\n5\n", output: "5", explain: "Dữ liệu vào là 20 , 3 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    k: rng.int(limit.kmin, limit.kmax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.k) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    k: parseInt(lines[1], 10),
    m: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const k = o.k;
  const m = o.m;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(k))===0)) {
        if ((((i)%(m))!==0)) {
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
  return [{ n: limit.nmin, k: limit.kmin, m: limit.mmin }, { n: limit.nmax, k: limit.kmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(n, k, m):\n    d = 0\n    i = 1\n    while i <= n:\n        if i % k == 0:\n            if i % m != 0:\n                d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\nm = int(input())\nprint(solve(n, k, m))" },
  starter: "def solve(n, k, m):\n    return 0\n\nn = int(input())\nk = int(input())\nm = int(input())\nprint(solve(n, k, m))",
  idea: "Đếm i chia hết cho k và không chia hết cho m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongle",
  cat: "chiahet",
  level: "de",
  rank: 14,
  title: "TỔNG PHẦN LẺ",
  tep: "TONGLE",
  story: "Trong bể bơi thiếu nhi, tiếng cười còn vang. Quỳnh vỗ tay ra hiệu, lớp 4/5 bắt đầu cộng phần lẻ còn lại của từng số. Cứ chia hết cho 2 thì bỏ bớt, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Với mỗi số từ 1 đến n chia đôi chừng nào còn chẵn rồi cộng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 8 các phần lẻ là 1 1 3 1. Lập kết quả cho tổng phần lẻ của mọi số từ 1 đến n.",
  yeuCau: "Với mỗi số từ 1 đến n, chia cho 2 cho đến khi ra số lẻ. Cộng các số lẻ đó.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — mốc cuối (4 ≤ n ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 80; 60% số test còn lại ứng với 4 ≤ n ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 80", limit: {"nmin": 4, "nmax": 80} },
    { percent: 60, note: "4 ≤ n ≤ 100000", limit: {"nmin": 4, "nmax": 100000} }
  ],
  examples: [
    { input: "8\n", output: "22", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 22. Kết quả cần in là 22." },
    { input: "10\n", output: "36", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 36. Kết quả cần in là 36." },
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
  let hai = 0;
  let s = 0;
  let i = 0;
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    hai = 2;
    s = 0;
    i = 1;
    while ((i<=n)) {
      x = i;
      while ((((x)%(hai))===0)) {
        x = Math.floor((x)/(hai));
      }
      s = ((s)+(x));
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
  dapAn: { python: "def solve(n):\n    hai = 2\n    s = 0\n    i = 1\n    while i <= n:\n        x = i\n        while x % hai == 0:\n            x = x // hai\n        s = s + x\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Bỏ hết thừa số 2 của từng số rồi cộng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demuocden",
  cat: "chiahet",
  level: "de",
  rank: 15,
  title: "ƯỚC KHÔNG VƯỢT",
  tep: "UOCDEM",
  story: "Thầy tổng phụ trách ghé nhà thi đấu quận đúng lúc lớp 5/1 đang rối. Thầy nhờ Bảo đếm ước của n mà không vượt quá. Chỉ những ước từ 1 đến k mới, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. Đi từ 1 đến k gặp số chia hết n thì đếm thêm một, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ các ước của 12 không vượt 5 là 1 2 3. Xác định giúp các bạn số ước dương của n không vượt quá k.",
  yeuCau: "Đếm số ước dương của n mà không lớn hơn k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số cần lấy ước (6 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — mốc lớn nhất của ước (2 ≤ k ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000; 2 ≤ k ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 200; 2 ≤ k ≤ 40; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000; 2 ≤ k ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 200; 2 ≤ k ≤ 40", limit: {"nmin": 6, "nmax": 200, "kmin": 2, "kmax": 40} },
    { percent: 60, note: "6 ≤ n ≤ 1000000; 2 ≤ k ≤ 1000000", limit: {"nmin": 6, "nmax": 1000000, "kmin": 2, "kmax": 1000000} }
  ],
  examples: [
    { input: "12\n5\n", output: "4", explain: "Dữ liệu vào là 12 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "30\n7\n", output: "5", explain: "Dữ liệu vào là 30 , 7. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
    i = 1;
    while ((i<=k)) {
      if ((((n)%(i))===0)) {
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
  dapAn: { python: "def solve(n, k):\n    d = 0\n    i = 1\n    while i <= k:\n        if n % i == 0:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Đếm i từ 1 đến k nếu i chia hết n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tichuocle",
  cat: "chiahet",
  level: "tb",
  rank: 13,
  title: "TÍCH ƯỚC LẺ",
  tep: "TICHUOCL",
  story: "Cuối buổi ở thư viện lưu động, lớp 5/2 còn một việc chưa xong. Trang ngồi xuống và nhân các ước lẻ của n. Ước chẵn bị bỏ qua hôm nay, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xét mọi số từ 1 đến n ước nào lẻ thì nhân vào kết quả, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 15 có ước lẻ 1 3 5 và 15 tích. Đưa ra tích các ước dương lẻ của n.",
  yeuCau: "Tính tích các ước dương lẻ của n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 80).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 80.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 40; 60% số test còn lại ứng với 6 ≤ n ≤ 80.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 40", limit: {"nmin": 6, "nmax": 40} },
    { percent: 60, note: "6 ≤ n ≤ 80", limit: {"nmin": 6, "nmax": 80} }
  ],
  examples: [
    { input: "15\n", output: "225", explain: "Dữ liệu vào là 15. Làm đúng quy tắc với dữ liệu đã cho thì được 225. Kết quả cần in là 225." },
    { input: "21\n", output: "441", explain: "Dữ liệu vào là 21. Làm đúng quy tắc với dữ liệu đã cho thì được 441. Kết quả cần in là 441." },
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
    while ((i<=n)) {
      if ((((n)%(i))===0)) {
        if ((((i)%(2))===1)) {
          t = ((t)*(i));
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
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    t = 1\n    i = 1\n    while i <= n:\n        if n % i == 0:\n            if i % 2 == 1:\n                t = t * i\n        i = i + 1\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Nhân các ước lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lechuoc",
  cat: "chiahet",
  level: "tb",
  rank: 14,
  title: "KHE ƯỚC NHỎ",
  tep: "LECHUOC",
  story: "lớp 5/3 tổ chức trò chơi nhỏ tại sân đình làng. Phần của Huy là tìm khoảng cách nhỏ nhất giữa hai ước. Các ước được xếp từ nhỏ đến lớn, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Lấy lần lượt các ước trừ ước vừa gặp cho ước đứng ngay trước giữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ước của 15 là 1 3 5 và 15 khe nhỏ nhất. Hãy tính hiệu nhỏ nhất giữa hai ước dương đứng liền.",
  yeuCau: "Tìm hiệu nhỏ nhất giữa hai ước dương đứng liền nhau của n, khi các ước được xếp tăng dần.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 20000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 20000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 80; 60% số test còn lại ứng với 6 ≤ n ≤ 20000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 80", limit: {"nmin": 6, "nmax": 80} },
    { percent: 60, note: "6 ≤ n ≤ 20000", limit: {"nmin": 6, "nmax": 20000} }
  ],
  examples: [
    { input: "15\n", output: "2", explain: "Dữ liệu vào là 15. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "25\n", output: "4", explain: "Dữ liệu vào là 25. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let truoc = 0;
  let hep = 0;
  let i = 0;
  let khe = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    truoc = 1;
    hep = n;
    i = 2;
    while ((i<=n)) {
      if ((((n)%(i))===0)) {
        khe = ((i)-(truoc));
        if ((khe<hep)) {
          hep = khe;
        }
        truoc = i;
      }
      i = ((i)+(1));
    }
    return hep;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    truoc = 1\n    hep = n\n    i = 2\n    while i <= n:\n        if n % i == 0:\n            khe = i - truoc\n            if khe < hep:\n                hep = khe\n            truoc = i\n        i = i + 1\n    return hep\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Giữ khe nhỏ nhất giữa các ước liên tiếp.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buocchia",
  cat: "chiahet",
  level: "tb",
  rank: 15,
  title: "CHIA HẾT DẦN",
  tep: "BUOCCHIA",
  story: "Một hộp đồ được chuyển tới phòng thí nghiệm nhỏ. Ngọc mở nắp, mời tổ trực nhật cùng đếm số lần chia hết cho k. Mỗi lần chia được thì tiếp tục, và không ai mở vở tính vội khi cô còn đang giải thích điều kiện của bài hôm nay. Còn chia hết cho k thì chia và đếm một lần dừng khi không còn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 81 chia cho 3 đi qua 27 9 3 rồi 1 hết. Các bạn cần tìm số lần chia n cho k cho đến khi không còn chia hết.",
  yeuCau: "Còn chia hết cho k thì thay n bằng thương và đếm một lần. In số lần chia được.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ban đầu (6 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — số dùng để chia (2 ≤ k ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000; 2 ≤ k ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 500; 2 ≤ k ≤ 9; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000; 2 ≤ k ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 500; 2 ≤ k ≤ 9", limit: {"nmin": 6, "nmax": 500, "kmin": 2, "kmax": 9} },
    { percent: 60, note: "6 ≤ n ≤ 1000000; 2 ≤ k ≤ 20", limit: {"nmin": 6, "nmax": 1000000, "kmin": 2, "kmax": 20} }
  ],
  examples: [
    { input: "81\n3\n", output: "4", explain: "Dữ liệu vào là 81 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "64\n4\n", output: "3", explain: "Dữ liệu vào là 64 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
    while ((((n)%(k))===0)) {
      n = Math.floor((n)/(k));
      d = ((d)+(1));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    d = 0\n    while n % k == 0:\n        n = n // k\n        d = d + 1\n    return d\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Chia cho k chừng nào còn chia hết.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongnt",
  cat: "chiahet",
  level: "nc",
  rank: 9,
  title: "TỔNG THỪA SỐ",
  tep: "TONGNT",
  story: "Trên sân khấu vườn dừa ngoại thành, đội sao đỏ đang tập một tiết mục. Long phụ trách cộng các thừa số nguyên tố khác nhau. Thừa số lặp chỉ được cộng một lần, nên thầy cho thêm một phút yên lặng để mỗi bạn tự nhẩm lại quy tắc vừa được nghe. Tách n thành các thừa số nguyên tố mỗi số khác nhau chỉ cộng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 12 có thừa số khác nhau 2 và 3 tổng. Cô nhờ cả lớp xác định tổng các thừa số nguyên tố khác nhau của n.",
  yeuCau: "Tính tổng các thừa số nguyên tố khác nhau của n. Thừa số lặp chỉ tính một lần.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên lớn hơn 1 (6 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 500; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 500", limit: {"nmin": 6, "nmax": 500} },
    { percent: 60, note: "6 ≤ n ≤ 1000000", limit: {"nmin": 6, "nmax": 1000000} }
  ],
  examples: [
    { input: "12\n", output: "5", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "30\n", output: "10", explain: "Dữ liệu vào là 30. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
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
  let p = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    p = 2;
    while ((((p)*(p))<=n)) {
      if ((((n)%(p))===0)) {
        s = ((s)+(p));
        while ((((n)%(p))===0)) {
          n = Math.floor((n)/(p));
        }
      }
      p = ((p)+(1));
    }
    if ((n>1)) {
      s = ((s)+(n));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = 0\n    p = 2\n    while p * p <= n:\n        if n % p == 0:\n            s = s + p\n            while n % p == 0:\n                n = n // p\n        p = p + 1\n    if n > 1:\n        s = s + n\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng mỗi thừa số nguyên tố đúng một lần.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "boiday",
  cat: "chiahet",
  level: "nc",
  rank: 10,
  title: "BỘI CỦA CẢ ĐOẠN",
  tep: "BOIDAY",
  story: "Mưa lất phất ngoài cửa, câu lạc bộ tin học ở lại bến xe buýt trường. Mai đề nghị cả lớp tìm bội chung nhỏ nhất của cả. Đoạn gồm mọi số nguyên từ a, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Ghép dần từng số trong đoạn giữ bội chung nhỏ nhất của các số đã, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 3 đến 6 thì bội chung nhỏ nhất là 60. In ra bội chung nhỏ nhất của mọi số từ a đến b.",
  yeuCau: "Tìm bội chung dương nhỏ nhất của tất cả các số nguyên từ a đến b. Biết a không lớn hơn b.",
  inputSpec: "Dòng 1 ghi số nguyên a — đầu đoạn (2 ≤ a ≤ 12). Dòng 2 ghi số nguyên b — cuối đoạn (2 ≤ b ≤ 22).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ a ≤ 12; 2 ≤ b ≤ 22.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 8; 2 ≤ b ≤ 12; 60% số test còn lại ứng với 2 ≤ a ≤ 12; 2 ≤ b ≤ 22.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 8; 2 ≤ b ≤ 12", limit: {"amin": 2, "amax": 8, "bmin": 2, "bmax": 12} },
    { percent: 60, note: "2 ≤ a ≤ 12; 2 ≤ b ≤ 22", limit: {"amin": 2, "amax": 12, "bmin": 2, "bmax": 22} }
  ],
  examples: [
    { input: "3\n6\n", output: "60", explain: "Dữ liệu vào là 3 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 60. Kết quả cần in là 60." },
    { input: "4\n8\n", output: "840", explain: "Dữ liệu vào là 4 , 8. Làm đúng quy tắc với dữ liệu đã cho thì được 840. Kết quả cần in là 840." },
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
  let m = 0;
  let x = 0;
  let u = 0;
  let v = 0;
  let r = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    m = a;
    x = ((a)+(1));
    while ((x<=b)) {
      u = m;
      v = x;
      while ((v>0)) {
        r = ((u)%(v));
        u = v;
        v = r;
      }
      m = ((Math.floor((m)/(u)))*(x));
      x = ((x)+(1));
    }
    return m;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ a: limit.amin, b: limit.bmin }, { a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(a, b):\n    m = a\n    x = a + 1\n    while x <= b:\n        u = m\n        v = x\n        while v > 0:\n            r = u % v\n            u = v\n            v = r\n        m = m // u * x\n        x = x + 1\n    return m\n\na = int(input())\nb = int(input())\nprint(solve(a, b))" },
  starter: "def solve(a, b):\n    return 0\n\na = int(input())\nb = int(input())\nprint(solve(a, b))",
  idea: "Lần lượt lấy bội chung với từng số trong đoạn.",
  choAm: false
});

