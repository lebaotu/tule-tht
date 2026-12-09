/* Kho bài gốc, sinh bởi tools/sinh_kho.py */
SoanDe.dangKyBai({
  id: "nhomhai",
  cat: "sohoc",
  level: "de",
  rank: 16,
  title: "NHÓM HAI CHỮ",
  tep: "NHOMHAI",
  story: "Chiều thứ sáu, lễ khai giảng đông hơn thường lệ. Phúc cùng lớp 3/1 đang cộng các nhóm hai chữ số từ phải. Mỗi nhóm là hai chữ đứng cạnh nhau, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Lấy hai chữ cuối thành một số rồi cộng vào bỏ hai chữ đó làm, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 3142 tách thành 42 và 31 cộng được 73. Hãy tính tổng các nhóm hai chữ số.",
  yeuCau: "Tách n thành từng nhóm hai chữ số tính từ phải sang trái, rồi cộng các nhóm đó. Nếu còn một chữ thì nhóm đó chính là chữ ấy.",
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
    { input: "3142\n", output: "73", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 73. Kết quả cần in là 73." },
    { input: "5826\n", output: "84", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 84. Kết quả cần in là 84." },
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
  let t = 0;
  let i = 0;
  let chuc = 0;
  let don = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = String(n);
    if (((((s).length)%(2))===1)) {
      s = (("0")+(s));
    }
    t = 0;
    i = 0;
    while ((i<(s).length)) {
      chuc = (((s[i]).charCodeAt(0))-(("0").charCodeAt(0)));
      don = (((s[((i)+(1))]).charCodeAt(0))-(("0").charCodeAt(0)));
      t = ((((t)+(((chuc)*(10)))))+(don));
      i = ((i)+(2));
    }
    return t;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = str(n)\n    if len(s) % 2 == 1:\n        s = '0' + s\n    t = 0\n    i = 0\n    while i < len(s):\n        chuc = ord(s[i]) - ord('0')\n        don = ord(s[i + 1]) - ord('0')\n        t = t + chuc * 10 + don\n        i = i + 2\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng n lấy dư 100 rồi chia 100.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demmax",
  cat: "sohoc",
  level: "de",
  rank: 17,
  title: "ĐẾM VÀ CHỮ LỚN",
  tep: "DEMMAX",
  story: "Nhân dịp hội khỏe phù đổng, lớp 3/4 nhận một việc ở đêm Trung thu xóm. Bạn Giang xung phong đếm số chữ và tìm chữ số lớn. Hai kết quả được ghi trên cùng, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Vừa đếm mỗi chữ số vừa nhớ chữ lớn nhất gặp được rồi in cả, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 5826 có 4 chữ và chữ lớn nhất là 8. Các bạn cần tìm số lượng chữ số và chữ số lớn nhất.",
  yeuCau: "In số lượng chữ số của n và chữ số lớn nhất của n, hai số cách nhau bởi một dấu cách.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 9999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 9999", limit: {"nmin": 10, "nmax": 9999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "3142\n", output: "4 4", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 4 4. Kết quả cần in là 4 4." },
    { input: "5826\n", output: "4 8", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 4 8. Kết quả cần in là 4 8." },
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
    m = 0;
    while ((n>0)) {
      x = ((n)%(10));
      if ((x>m)) {
        m = x;
      }
      d = ((d)+(1));
      n = Math.floor((n)/(10));
    }
    return [d,m];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    m = 0\n    while n > 0:\n        x = n % 10\n        if x > m:\n            m = x\n        d = d + 1\n        n = n // 10\n    return (d, m)\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "Một lượt đếm chữ và cập nhật chữ lớn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xenle",
  cat: "sohoc",
  level: "de",
  rank: 18,
  title: "CHỮ XEN KẼ",
  tep: "XENLE",
  story: "Sáng nay nhà văn hóa phường thoang thoảng mùi giấy mới. Hiếu mở vở, cùng lớp 4/2 xem các chữ số có xen lẻ chẵn. Chữ đầu phải là lẻ hôm nay, rồi cô mời cả tổ nhắc lại thành tiếng cho bạn nào ngồi xa vẫn nghe cho kịp. Đọc từ trái sang vị trí lẻ tính từ 1 phải là chữ lẻ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 1234 đúng xen kẽ số 3142 thì hai chữ đầu đều. Cô nhờ cả lớp xác định YES nếu chữ số xen lẻ chẵn đúng quy tắc, NO nếu không.",
  yeuCau: "In YES nếu đọc từ trái sang phải, chữ ở vị trí 1, 3, 5, ... là chữ lẻ và chữ ở vị trí 2, 4, 6, ... là chữ chẵn. Ngược lại in NO.",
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
    { input: "1234\n", output: "YES", explain: "Dữ liệu vào là 1234. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3142\n", output: "NO", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let ok = 0;
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = String(n);
    i = 0;
    ok = 1;
    while ((i<(s).length)) {
      d = (s[i]);
      if ((((i)%(2))===0)) {
        if ((((d)%(2))===0)) {
          ok = 0;
        }
      } else if ((((d)%(2))===1)) {
        ok = 0;
      }
      i = ((i)+(1));
    }
    if ((ok===1)) {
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
  dapAn: { python: "def solve(n):\n    s = str(n)\n    i = 0\n    ok = 1\n    while i < len(s):\n        d = int(s[i])\n        if i % 2 == 0:\n            if d % 2 == 0:\n                ok = 0\n        elif d % 2 == 1:\n            ok = 0\n        i = i + 1\n    if ok == 1:\n        return True\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n):\n    return False\n\nn = int(input())\nket = solve(n)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Kiểm tra tính chẵn lẻ theo vị trí từ trái.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tichkhac",
  cat: "sohoc",
  level: "tb",
  rank: 16,
  title: "TÍCH BỎ CHỮ KHÔNG",
  tep: "TICHKHAC",
  story: "Cô giáo kéo bảng ở hiệu sách trên đường Hà Huy Tập và gọi Ly. lớp 4/5 im lặng để nghe cách nhân các chữ số khác không. Chữ số 0 bị bỏ qua hôm nay, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Lần lượt nhân các chữ số khác 0 của n chữ 0 thì bỏ qua, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 3142 có tích 3 nhân 1 nhân 4 nhân 2 bằng. In ra tích các chữ số khác 0.",
  yeuCau: "Tính tích các chữ số khác 0 của n. Chữ số 0 không được đưa vào phép nhân.",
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
    { input: "3142\n", output: "24", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
    { input: "5826\n", output: "480", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 480. Kết quả cần in là 480." },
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
  let d = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = 1;
    while ((n>0)) {
      d = ((n)%(10));
      if ((d!==0)) {
        t = ((t)*(d));
      }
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
  dapAn: { python: "def solve(n):\n    t = 1\n    while n > 0:\n        d = n % 10\n        if d != 0:\n            t = t * d\n        n = n // 10\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Nhân mọi chữ khác 0.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vuotdau",
  cat: "sohoc",
  level: "tb",
  rank: 17,
  title: "CHỮ VƯỢT ĐẦU",
  tep: "VUOTDAU",
  story: "Sau tiết chào cờ, lớp 5/1 kéo ra tiệm bánh gần trường. Sơn cầm phấn, bắt đầu tìm vị trí các chữ lớn hơn chữ. Vị trí tính từ 1 hôm nay, rồi cô đi tới từng bàn hỏi khẽ xem bạn nào còn vướng một chữ trong phần hướng dẫn. So từng chữ bên phải với chữ đầu tiên chữ nào lớn hơn thì ghi, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 5826 có chữ 8 ở vị trí 2 và chữ 6. Giúp Sơn tìm các vị trí chữ số lớn hơn chữ số đầu, hoặc -1 nếu không có.",
  yeuCau: "In các vị trí, tính từ 1, của những chữ số lớn hơn chữ số đầu tiên. Nếu không có chữ nào như vậy thì in -1.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 9999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 9999", limit: {"nmin": 10, "nmax": 9999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "5826\n", output: "2 4", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 2 4. Kết quả cần in là 2 4." },
    { input: "3142\n", output: "3", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let dau = 0;
  let out = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = String(n);
    dau = (s[0]);
    out = [];
    i = 1;
    while ((i<(s).length)) {
      if (((s[i])>dau)) {
        out.push(((i)+(1)));
      }
      i = ((i)+(1));
    }
    if (((out).length===0)) {
      out.push((-(1)));
    }
    return out;
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    s = str(n)\n    dau = int(s[0])\n    out = []\n    i = 1\n    while i < len(s):\n        if int(s[i]) > dau:\n            out.append(i + 1)\n        i = i + 1\n    if len(out) == 0:\n        out.append(-1)\n    return out\n\nn = int(input())\nket = solve(n)\nprint(*ket)" },
  starter: "def solve(n):\n    return [0]\n\nn = int(input())\nket = solve(n)\nprint(*ket)",
  idea: "So với chữ đầu, ghi vị trí lớn hơn.",
  choAm: true
});

SoanDe.dangKyBai({
  id: "rutve",
  cat: "sohoc",
  level: "tb",
  rank: 18,
  title: "RÚT VỀ MỘT CHỮ",
  tep: "RUTVE",
  story: "Trâm đến bưu điện nhỏ từ sớm, xếp sẵn đồ dùng. Khi lớp 5/2 vào đủ, cả nhóm cộng chữ số lặp lại đến khi còn. Mỗi lượt thay số cũ bằng tổng, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Cộng các chữ số của số đang có được số mới làm lại, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ số 5826 cộng được 21 rồi 2 cộng 1 được 3. Cho biết chữ số còn lại sau khi rút.",
  yeuCau: "Thay n bằng tổng các chữ số của n, lặp lại đến khi chỉ còn một chữ số. In chữ số đó.",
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
    { input: "3142\n", output: "1", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let s = 0;
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    while ((n>9)) {
      s = 0;
      x = n;
      while ((x>0)) {
        s = ((s)+(((x)%(10))));
        x = Math.floor((x)/(10));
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
  dapAn: { python: "def solve(n):\n    while n > 9:\n        s = 0\n        x = n\n        while x > 0:\n            s = s + x % 10\n            x = x // 10\n        n = s\n    return n\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Lặp tổng chữ số đến khi còn một chữ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "muvitri",
  cat: "sohoc",
  level: "nc",
  rank: 11,
  title: "LŨY THỪA THEO CHỖ",
  tep: "MUVITRI",
  story: "Trên bàn ở phòng y tế học đường có một tờ giấy ghi quy tắc. cô Hoa đọc to cho lớp 5/3 rồi cùng cộng lũy thừa của từng chữ theo vị. Chữ hàng đơn vị mũ 1 hôm nay, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Lấy từng chữ số từ phải sang chữ thứ i tính từ 1 được nhân, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 3142 cho 2 mũ 1 4 mũ 2 1 mũ 3. Viết kết quả của tổng các lũy thừa theo vị trí chữ số.",
  yeuCau: "Từ phải sang trái, chữ thứ i được thay bằng chính nó nhân i lần. Cộng tất cả các giá trị đó.",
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
    { input: "3142\n", output: "100", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 100. Kết quả cần in là 100." },
    { input: "5826\n", output: "1147", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 1147. Kết quả cần in là 1147." },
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
  let p = 0;
  let k = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((n>0)) {
      d = ((n)%(10));
      p = 1;
      k = 1;
      while ((k<=i)) {
        p = ((p)*(d));
        k = ((k)+(1));
      }
      s = ((s)+(p));
      i = ((i)+(1));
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while n > 0:\n        d = n % 10\n        p = 1\n        k = 1\n        while k <= i:\n            p = p * d\n            k = k + 1\n        s = s + p\n        i = i + 1\n        n = n // 10\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Nhân lặp từng chữ theo số thứ tự từ phải.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "gheple",
  cat: "sohoc",
  level: "nc",
  rank: 12,
  title: "GHÉP CHỮ LẺ",
  tep: "GHEPLE",
  story: "Buổi sinh hoạt ở vườn rau của lớp vừa kết thúc. tổ trực nhật ở lại, nhờ thầy Nam ghép các chữ ở vị trí lẻ. Vị trí tính từ 1 ở bên trái, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đọc từ trái sang phải lấy một chữ rồi bỏ một chữ bắt đầu bằng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 3142 lấy chữ 3 và chữ 4 nên thành 34. Tìm giúp tổ xâu các chữ số ở vị trí lẻ.",
  yeuCau: "Ghép các chữ số ở vị trí 1, 3, 5, ... tính từ trái sang phải thành một xâu và in xâu đó.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (10 ≤ n ≤ 999999).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 999999.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 9999; 60% số test còn lại ứng với 10 ≤ n ≤ 999999.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 9999", limit: {"nmin": 10, "nmax": 9999} },
    { percent: 60, note: "10 ≤ n ≤ 999999", limit: {"nmin": 10, "nmax": 999999} }
  ],
  examples: [
    { input: "3142\n", output: "34", explain: "Dữ liệu vào là 3142. Làm đúng quy tắc với dữ liệu đã cho thì được 34. Kết quả cần in là 34." },
    { input: "5826\n", output: "52", explain: "Dữ liệu vào là 5826. Làm đúng quy tắc với dữ liệu đã cho thì được 52. Kết quả cần in là 52." },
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
  let t = 0;
  let lay = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = String(n);
    t = "";
    lay = 1;
    i = 0;
    while ((i<(s).length)) {
      if ((lay===1)) {
        t = ((t)+(s[i]));
        lay = 0;
      } else {
        lay = 1;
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
  dapAn: { python: "def solve(n):\n    s = str(n)\n    t = ''\n    lay = 1\n    i = 0\n    while i < len(s):\n        if lay == 1:\n            t = t + s[i]\n            lay = 0\n        else:\n            lay = 1\n        i = i + 1\n    return t\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return \"\"\n\nn = int(input())\nprint(solve(n))",
  idea: "Lấy rồi bỏ xen kẽ từ chữ đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buocuoc",
  cat: "chiahet",
  level: "de",
  rank: 16,
  title: "BƯỚC TÌM ƯỚC",
  tep: "BUOCUOC",
  story: "Gió nhẹ ngoài bãi biển Xuân Thiều. cô Lan trải các mảnh giấy xuống đất và đội sao đỏ cùng đếm số lần chia dư cho. Dừng khi số dư mới bằng 0, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Lấy số thứ nhất chia số thứ hai thay số thứ nhất bằng số thứ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ cặp 15 và 25 phải chia dư 4 lần mới hết. Báo lại cho cô số lần chia dư.",
  yeuCau: "Lặp lại việc thay a bằng b và b bằng a chia dư b, cho đến khi b bằng 0. In số lần đã thay.",
  inputSpec: "Dòng 1 ghi số nguyên a — số thứ nhất (2 ≤ a ≤ 1000000). Dòng 2 ghi số nguyên b — số thứ hai (2 ≤ b ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ a ≤ 200; 2 ≤ b ≤ 200; 60% số test còn lại ứng với 2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ a ≤ 200; 2 ≤ b ≤ 200", limit: {"amin": 2, "amax": 200, "bmin": 2, "bmax": 200} },
    { percent: 60, note: "2 ≤ a ≤ 1000000; 2 ≤ b ≤ 1000000", limit: {"amin": 2, "amax": 1000000, "bmin": 2, "bmax": 1000000} }
  ],
  examples: [
    { input: "15\n25\n", output: "4", explain: "Dữ liệu vào là 15 , 25. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "81\n18\n", output: "2", explain: "Dữ liệu vào là 81 , 18. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let r = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    while ((b!==0)) {
      r = ((a)%(b));
      a = b;
      b = r;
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
  dapAn: { python: "def solve(a, b):\n    d = 0\n    while b != 0:\n        r = a % b\n        a = b\n        b = r\n        d = d + 1\n    return d\n\na = int(input())\nb = int(input())\nprint(solve(a, b))" },
  starter: "def solve(a, b):\n    return 0\n\na = int(input())\nb = int(input())\nprint(solve(a, b))",
  idea: "Đếm số vòng của phép chia dư Euclid.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "boikep",
  cat: "chiahet",
  level: "de",
  rank: 17,
  title: "BỘI CỦA CẢ HAI",
  tep: "BOIKEP",
  story: "Trong đồi thông Hòa Bắc, tiếng cười còn vang. bác Tư vỗ tay ra hiệu, câu lạc bộ tin học bắt đầu đếm số vừa chia hết cho a vừa. Chỉ xét các số từ 1 đến n, và không khí trở nên chăm chú hẳn khi quy tắc vừa được nói xong. Duyệt từng số từ 1 đến n số nào chia hết cho cả a lẫn, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 30 có 15 và 30 cùng chia hết. Lập kết quả cho số lượng số không vượt quá n chia hết cho cả a và b.",
  yeuCau: "Đếm có bao nhiêu số nguyên từ 1 đến n chia hết cho cả a và b.",
  inputSpec: "Dòng 1 ghi số nguyên n — cận trên (10 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên a — số thứ nhất (2 ≤ a ≤ 30). Dòng 3 ghi số nguyên b — số thứ hai (2 ≤ b ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "10 ≤ n ≤ 1000000; 2 ≤ a ≤ 30; 2 ≤ b ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 10 ≤ n ≤ 80; 2 ≤ a ≤ 12; 2 ≤ b ≤ 12; 60% số test còn lại ứng với 10 ≤ n ≤ 1000000; 2 ≤ a ≤ 30; 2 ≤ b ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "10 ≤ n ≤ 80; 2 ≤ a ≤ 12; 2 ≤ b ≤ 12", limit: {"nmin": 10, "nmax": 80, "amin": 2, "amax": 12, "bmin": 2, "bmax": 12} },
    { percent: 60, note: "10 ≤ n ≤ 1000000; 2 ≤ a ≤ 30; 2 ≤ b ≤ 30", limit: {"nmin": 10, "nmax": 1000000, "amin": 2, "amax": 30, "bmin": 2, "bmax": 30} }
  ],
  examples: [
    { input: "30\n3\n5\n", output: "2", explain: "Dữ liệu vào là 30 , 3 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "40\n4\n6\n", output: "3", explain: "Dữ liệu vào là 40 , 4 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(a))===0)) {
        if ((((i)%(b))===0)) {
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
  return [{ n: limit.nmin, a: limit.amin, b: limit.bmin }, { n: limit.nmax, a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(n, a, b):\n    d = 0\n    i = 1\n    while i <= n:\n        if i % a == 0:\n            if i % b == 0:\n                d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = int(input())\nb = int(input())\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = int(input())\nb = int(input())\nprint(solve(n, a, b))",
  idea: "Đếm i chia hết cho cả hai số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uoclon2",
  cat: "chiahet",
  level: "de",
  rank: 18,
  title: "ƯỚC LỚN KỀ",
  tep: "UOCLON2",
  story: "Thầy tổng phụ trách ghé làng gốm Non Nước đúng lúc lớp 3/1 đang rối. Thầy nhờ chú Hải tìm ước lớn nhất còn nhỏ hơn chính. Ước này khác n và là ước lớn, rồi cả lớp đọc nhẩm lại một lần nữa cho từng điều kiện nằm đúng chỗ của nó. Tìm ước nhỏ nhất lớn hơn 1 rồi lấy n chia cho ước đó đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 có ước lớn kề là 6 số 35 có ước. Xác định giúp các bạn ước nguyên dương lớn nhất của n mà nhỏ hơn n.",
  yeuCau: "Tìm ước nguyên dương lớn nhất của n trong các ước nhỏ hơn n. Nếu n chỉ có ước 1 và chính n thì in 1.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 200; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 200", limit: {"nmin": 6, "nmax": 200} },
    { percent: 60, note: "6 ≤ n ≤ 1000000", limit: {"nmin": 6, "nmax": 1000000} }
  ],
  examples: [
    { input: "12\n", output: "6", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "35\n", output: "7", explain: "Dữ liệu vào là 35. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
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
        return Math.floor((n)/(i));
      }
      i = ((i)+(1));
    }
    return 1;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return n // i\n        i = i + 1\n    return 1\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Chia n cho ước nhỏ nhất lớn hơn 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "sophan",
  cat: "chiahet",
  level: "tb",
  rank: 16,
  title: "ĐẾM THỪA SỐ",
  tep: "SOPHAN",
  story: "Cuối buổi ở xưởng đèn lồng, lớp 3/4 còn một việc chưa xong. bà Năm ngồi xuống và đếm thừa số nguyên tố kể cả số. Thừa số nào lặp thì được đếm mỗi, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Chia n cho thừa số nguyên tố nhỏ nhất tìm được mỗi lần chia, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 12 bằng 2 nhân 2 nhân 3 nên đếm được 3. Đưa ra số thừa số nguyên tố kể cả lặp.",
  yeuCau: "Viết n thành tích các số nguyên tố, kể cả số lặp lại nhiều lần. In số thừa số trong tích đó.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên lớn hơn 1 (6 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 200; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 200", limit: {"nmin": 6, "nmax": 200} },
    { percent: 60, note: "6 ≤ n ≤ 1000000", limit: {"nmin": 6, "nmax": 1000000} }
  ],
  examples: [
    { input: "12\n", output: "3", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "48\n", output: "5", explain: "Dữ liệu vào là 48. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let p = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    p = 2;
    while ((n>1)) {
      if ((((n)%(p))===0)) {
        n = Math.floor((n)/(p));
        d = ((d)+(1));
      } else {
        p = ((p)+(1));
      }
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    p = 2\n    while n > 1:\n        if n % p == 0:\n            n = n // p\n            d = d + 1\n        else:\n            p = p + 1\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Đếm mỗi lần chia hết cho một thừa số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongtru",
  cat: "chiahet",
  level: "tb",
  rank: 17,
  title: "TỔNG BỘI TRỪ",
  tep: "TONGTRU",
  story: "lớp 4/2 tổ chức trò chơi nhỏ tại sân cầu lông. Phần của ông Bình là cộng các bội của k nhưng bỏ bội. Một số vừa là bội của k vừa, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Duyệt từ 1 đến n số chia hết cho k mà không chia hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 24 các bội của 3 trừ bội của 4. Hãy tính tổng các số không vượt quá n chia hết cho k nhưng không chia hết cho m.",
  yeuCau: "Tính tổng các số từ 1 đến n chia hết cho k và không chia hết cho m.",
  inputSpec: "Dòng 1 ghi số nguyên n — cận trên (8 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — bước đếm (2 ≤ k ≤ 30). Dòng 3 ghi số nguyên m — bước loại (2 ≤ m ≤ 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "8 ≤ n ≤ 1000000; 2 ≤ k ≤ 30; 2 ≤ m ≤ 30.",
  rangBuoc: "Có 40% số test ứng với 8 ≤ n ≤ 80; 2 ≤ k ≤ 12; 2 ≤ m ≤ 12; 60% số test còn lại ứng với 8 ≤ n ≤ 1000000; 2 ≤ k ≤ 30; 2 ≤ m ≤ 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "8 ≤ n ≤ 80; 2 ≤ k ≤ 12; 2 ≤ m ≤ 12", limit: {"nmin": 8, "nmax": 80, "kmin": 2, "kmax": 12, "mmin": 2, "mmax": 12} },
    { percent: 60, note: "8 ≤ n ≤ 1000000; 2 ≤ k ≤ 30; 2 ≤ m ≤ 30", limit: {"nmin": 8, "nmax": 1000000, "kmin": 2, "kmax": 30, "mmin": 2, "mmax": 30} }
  ],
  examples: [
    { input: "24\n3\n4\n", output: "72", explain: "Dữ liệu vào là 24 , 3 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 72. Kết quả cần in là 72." },
    { input: "20\n3\n5\n", output: "48", explain: "Dữ liệu vào là 20 , 3 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 48. Kết quả cần in là 48." },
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
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(k))===0)) {
        if ((((i)%(m))!==0)) {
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
  return [{ n: limit.nmin, k: limit.kmin, m: limit.mmin }, { n: limit.nmax, k: limit.kmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(n, k, m):\n    s = 0\n    i = 1\n    while i <= n:\n        if i % k == 0:\n            if i % m != 0:\n                s = s + i\n        i = i + 1\n    return s\n\nn = int(input())\nk = int(input())\nm = int(input())\nprint(solve(n, k, m))" },
  starter: "def solve(n, k, m):\n    return 0\n\nn = int(input())\nk = int(input())\nm = int(input())\nprint(solve(n, k, m))",
  idea: "Cộng i chia hết cho k nhưng không cho m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ca2uoc",
  cat: "chiahet",
  level: "tb",
  rank: 18,
  title: "CHIA HẾT CẢ HAI",
  tep: "CA2UOC",
  story: "Một hộp đồ được chuyển tới bể bơi thiếu nhi. cô Yến mở nắp, mời lớp 4/5 cùng xem n có chia hết cho cả hai. Phải chia hết cho a và đồng thời, và các bạn chép quy tắc vào mép vở trước khi cầm bút tính thử một phép nhỏ. Nếu n chia hết cho a và n cũng chia hết cho b thì in, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 30 chia hết cho cả 3 và 5 nên in YES 20. Các bạn cần tìm YES nếu n chia hết cho cả a và b, NO nếu không.",
  yeuCau: "In YES nếu n chia hết cho a và n cũng chia hết cho b. Ngược lại in NO.",
  inputSpec: "Dòng 1 ghi số nguyên n — số cần xét (8 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên a — ước thứ nhất (2 ≤ a ≤ 100). Dòng 3 ghi số nguyên b — ước thứ hai (2 ≤ b ≤ 100).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "8 ≤ n ≤ 1000000; 2 ≤ a ≤ 100; 2 ≤ b ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 8 ≤ n ≤ 200; 2 ≤ a ≤ 20; 2 ≤ b ≤ 20; 60% số test còn lại ứng với 8 ≤ n ≤ 1000000; 2 ≤ a ≤ 100; 2 ≤ b ≤ 100.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "8 ≤ n ≤ 200; 2 ≤ a ≤ 20; 2 ≤ b ≤ 20", limit: {"nmin": 8, "nmax": 200, "amin": 2, "amax": 20, "bmin": 2, "bmax": 20} },
    { percent: 60, note: "8 ≤ n ≤ 1000000; 2 ≤ a ≤ 100; 2 ≤ b ≤ 100", limit: {"nmin": 8, "nmax": 1000000, "amin": 2, "amax": 100, "bmin": 2, "bmax": 100} }
  ],
  examples: [
    { input: "30\n3\n5\n", output: "YES", explain: "Dữ liệu vào là 30 , 3 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "20\n3\n5\n", output: "NO", explain: "Dữ liệu vào là 20 , 3 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((((n)%(a))===0)) {
      if ((((n)%(b))===0)) {
        return true;
      }
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin, a: limit.amin, b: limit.bmin }, { n: limit.nmax, a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(n, a, b):\n    if n % a == 0:\n        if n % b == 0:\n            return True\n    return False\n\nn = int(input())\na = int(input())\nb = int(input())\nket = solve(n, a, b)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a, b):\n    return False\n\nn = int(input())\na = int(input())\nb = int(input())\nket = solve(n, a, b)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Kiểm tra n chia hết cho từng số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "uocgan",
  cat: "chiahet",
  level: "nc",
  rank: 11,
  title: "ƯỚC GẦN CĂN",
  tep: "UOCGAN",
  story: "Trên sân khấu nhà thi đấu quận, lớp 5/1 đang tập một tiết mục. Minh phụ trách tìm ước lớn nhất mà bình phương không. Ước được chọn phải nhân với chính nó, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Trong các ước của n lấy ước lớn nhất sao cho ước đó nhân, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ số 30 có các ước không vượt căn là 1 2 3. Cô nhờ cả lớp xác định ước lớn nhất của n không vượt quá căn của n.",
  yeuCau: "Tìm ước nguyên dương lớn nhất của n mà ước đó nhân với chính nó không vượt quá n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số tự nhiên cần xét (6 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "6 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 6 ≤ n ≤ 200; 60% số test còn lại ứng với 6 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "6 ≤ n ≤ 200", limit: {"nmin": 6, "nmax": 200} },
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
  const n = o.n;
  let i = 0;
  let chon = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 1;
    chon = 1;
    while ((((i)*(i))<=n)) {
      if ((((n)%(i))===0)) {
        chon = i;
      }
      i = ((i)+(1));
    }
    return chon;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    i = 1\n    chon = 1\n    while i * i <= n:\n        if n % i == 0:\n            chon = i\n        i = i + 1\n    return chon\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Giữ ước lớn nhất còn i nhân i không vượt n.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capsinh",
  cat: "chiahet",
  level: "nc",
  rank: 12,
  title: "CẶP SINH ĐÔI",
  tep: "CAPSINH",
  story: "Mưa lất phất ngoài cửa, lớp 5/2 ở lại thư viện lưu động. Lan đề nghị cả lớp đếm cặp số nguyên tố hơn kém nhau. Cả hai số trong cặp đều không vượt, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Một cặp gồm hai số nguyên tố hơn kém nhau đúng 2 cả hai đều, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đến 10 có các cặp 2 với 3 3 với 5. In ra số cặp số nguyên tố hơn kém nhau 2.",
  yeuCau: "Đếm số cặp số nguyên tố p và p cộng 2 sao cho cả hai số đều không lớn hơn n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — cận trên (8 ≤ n ≤ 2000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "8 ≤ n ≤ 2000.",
  rangBuoc: "Có 40% số test ứng với 8 ≤ n ≤ 40; 60% số test còn lại ứng với 8 ≤ n ≤ 2000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "8 ≤ n ≤ 40", limit: {"nmin": 8, "nmax": 40} },
    { percent: 60, note: "8 ≤ n ≤ 2000", limit: {"nmin": 8, "nmax": 2000} }
  ],
  examples: [
    { input: "20\n", output: "5", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let d = 0;
  let x = 0;
  let ok1 = 0;
  let i = 0;
  let y = 0;
  let ok2 = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    if ((n>=3)) {
      d = 1;
    }
    x = 3;
    while ((((x)+(2))<=n)) {
      ok1 = 1;
      i = 2;
      while ((((i)*(i))<=x)) {
        if ((((x)%(i))===0)) {
          ok1 = 0;
        }
        i = ((i)+(1));
      }
      y = ((x)+(2));
      ok2 = 1;
      j = 2;
      while ((((j)*(j))<=y)) {
        if ((((y)%(j))===0)) {
          ok2 = 0;
        }
        j = ((j)+(1));
      }
      if ((ok1===1)) {
        if ((ok2===1)) {
          d = ((d)+(1));
        }
      }
      x = ((x)+(2));
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin }, { n: limit.nmax }];
},
  dapAn: { python: "def solve(n):\n    d = 0\n    if n >= 3:\n        d = 1\n    x = 3\n    while x + 2 <= n:\n        ok1 = 1\n        i = 2\n        while i * i <= x:\n            if x % i == 0:\n                ok1 = 0\n            i = i + 1\n        y = x + 2\n        ok2 = 1\n        j = 2\n        while j * j <= y:\n            if y % j == 0:\n                ok2 = 0\n            j = j + 1\n        if ok1 == 1:\n            if ok2 == 1:\n                d = d + 1\n        x = x + 2\n    return d\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Thử từng số lẻ và kiểm tra cả hai số đều nguyên tố.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tienbac",
  cat: "doisong",
  level: "de",
  rank: 16,
  title: "GIÁ HAI MỨC",
  tep: "TIENBAC",
  story: "Tối trung thu, sân đình làng đông hơn thường lệ. Hà cùng lớp 5/3 đang tính tiền khi vài món đầu giá khác. Món thứ 1 đến món thứ a tính, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Cộng giá từng món từ món thứ nhất món còn trong hạn a thì cộng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ sáu món hai món đầu giá 5 và bốn món sau giá. Giúp Hà tìm tổng tiền phải trả.",
  yeuCau: "Có n món. Món thứ 1 đến món thứ a, nếu còn, tính x đồng mỗi món. Món thứ a cộng 1 trở đi tính y đồng. Tính tổng tiền.",
  inputSpec: "Dòng 1 ghi số nguyên n — số món (2 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên a — số món tính giá đầu (1 ≤ a ≤ 100). Dòng 3 ghi số nguyên x — giá món đầu (1 ≤ x ≤ 100). Dòng 4 ghi số nguyên y — giá món sau (1 ≤ y ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ n ≤ 1000000; 1 ≤ a ≤ 100; 1 ≤ x ≤ 100; 1 ≤ y ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 40; 1 ≤ a ≤ 20; 1 ≤ x ≤ 20; 1 ≤ y ≤ 20; 60% số test còn lại ứng với 2 ≤ n ≤ 1000000; 1 ≤ a ≤ 100; 1 ≤ x ≤ 100; 1 ≤ y ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 40; 1 ≤ a ≤ 20; 1 ≤ x ≤ 20; 1 ≤ y ≤ 20", limit: {"nmin": 2, "nmax": 40, "amin": 1, "amax": 20, "xmin": 1, "xmax": 20, "ymin": 1, "ymax": 20} },
    { percent: 60, note: "2 ≤ n ≤ 1000000; 1 ≤ a ≤ 100; 1 ≤ x ≤ 100; 1 ≤ y ≤ 100", limit: {"nmin": 2, "nmax": 1000000, "amin": 1, "amax": 100, "xmin": 1, "xmax": 100, "ymin": 1, "ymax": 100} }
  ],
  examples: [
    { input: "6\n2\n5\n3\n", output: "22", explain: "Dữ liệu vào là 6 , 2 , 5 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 22. Kết quả cần in là 22." },
    { input: "5\n3\n4\n2\n", output: "16", explain: "Dữ liệu vào là 5 , 3 , 4 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 16. Kết quả cần in là 16." },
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
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=n)) {
      if ((i<=a)) {
        s = ((s)+(x));
      } else {
        s = ((s)+(y));
      }
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, a: limit.amin, x: limit.xmin, y: limit.ymin }, { n: limit.nmax, a: limit.amax, x: limit.xmax, y: limit.ymax }];
},
  dapAn: { python: "def solve(n, a, x, y):\n    s = 0\n    i = 1\n    while i <= n:\n        if i <= a:\n            s = s + x\n        else:\n            s = s + y\n        i = i + 1\n    return s\n\nn = int(input())\na = int(input())\nx = int(input())\ny = int(input())\nprint(solve(n, a, x, y))" },
  starter: "def solve(n, a, x, y):\n    return 0\n\nn = int(input())\na = int(input())\nx = int(input())\ny = int(input())\nprint(solve(n, a, x, y))",
  idea: "Cộng x cho món đầu và y cho món sau.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "phigui",
  cat: "doisong",
  level: "de",
  rank: 17,
  title: "PHÍ GỬI XE",
  tep: "PHIGUI",
  story: "Nhân dịp giờ sinh hoạt sao, tổ trực nhật nhận một việc ở phòng thí nghiệm nhỏ. Bạn Khoa xung phong tính số giờ làm tròn và tiền gửi. Một phần giờ vẫn tính tròn thành, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Đổi phút ra giờ có phút lẻ thì tăng thêm một giờ giờ đầu tính, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 130 phút làm tròn 3 giờ tiền là 10 cộng 4 cộng. Cho biết số giờ đã tính và số tiền phải trả.",
  yeuCau: "Đổi số phút thành số giờ, phần dư phút tính thêm một giờ. Giờ đầu giá a đồng, mỗi giờ tiếp theo thêm b đồng. In số giờ và số tiền.",
  inputSpec: "Dòng 1 ghi số nguyên phut — số phút gửi (40 ≤ phut ≤ 100000). Dòng 2 ghi số nguyên a — tiền giờ đầu (1 ≤ a ≤ 100). Dòng 3 ghi số nguyên b — tiền mỗi giờ sau (1 ≤ b ≤ 100).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "40 ≤ phut ≤ 100000; 1 ≤ a ≤ 100; 1 ≤ b ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 40 ≤ phut ≤ 400; 1 ≤ a ≤ 30; 1 ≤ b ≤ 30; 60% số test còn lại ứng với 40 ≤ phut ≤ 100000; 1 ≤ a ≤ 100; 1 ≤ b ≤ 100.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "40 ≤ phut ≤ 400; 1 ≤ a ≤ 30; 1 ≤ b ≤ 30", limit: {"phutmin": 40, "phutmax": 400, "amin": 1, "amax": 30, "bmin": 1, "bmax": 30} },
    { percent: 60, note: "40 ≤ phut ≤ 100000; 1 ≤ a ≤ 100; 1 ≤ b ≤ 100", limit: {"phutmin": 40, "phutmax": 100000, "amin": 1, "amax": 100, "bmin": 1, "bmax": 100} }
  ],
  examples: [
    { input: "130\n10\n4\n", output: "3 18", explain: "Dữ liệu vào là 130 , 10 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 3 18. Kết quả cần in là 3 18." },
    { input: "200\n8\n3\n", output: "4 17", explain: "Dữ liệu vào là 200 , 8 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 4 17. Kết quả cần in là 4 17." },
  ],
  gen: function (rng, limit) {
  return {
    phut: rng.int(limit.phutmin, limit.phutmax),
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.phut, limit.phutmin, limit.phutmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax);
},
  format: function (obj) {
  return String(obj.phut) + "\n" + String(obj.a) + "\n" + String(obj.b);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    phut: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10),
    b: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const phut = o.phut;
  const a = o.a;
  const b = o.b;
  let gio = 0;
  let du = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    gio = Math.floor((phut)/(60));
    du = ((phut)%(60));
    if ((du>0)) {
      gio = ((gio)+(1));
    }
    if ((gio<1)) {
      gio = 1;
    }
    if ((gio===1)) {
      return [gio,a];
    }
    return [gio,((a)+(((((gio)-(1)))*(b))))];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ phut: limit.phutmin, a: limit.amin, b: limit.bmin }, { phut: limit.phutmax, a: limit.amax, b: limit.bmax }];
},
  dapAn: { python: "def solve(phut, a, b):\n    gio = phut // 60\n    du = phut % 60\n    if du > 0:\n        gio = gio + 1\n    if gio < 1:\n        gio = 1\n    if gio == 1:\n        return (gio, a)\n    return (gio, a + (gio - 1) * b)\n\nphut = int(input())\na = int(input())\nb = int(input())\nket = solve(phut, a, b)\nprint(*ket)" },
  starter: "def solve(phut, a, b):\n    return [0]\n\nphut = int(input())\na = int(input())\nb = int(input())\nket = solve(phut, a, b)\nprint(*ket)",
  idea: "Làm tròn giờ lên rồi tính tiền bậc.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "giammuc",
  cat: "doisong",
  level: "de",
  rank: 18,
  title: "MUA ĐỦ MỚI GIẢM",
  tep: "GIAMMUC",
  story: "Sáng nay vườn dừa ngoại thành thoang thoảng mùi giấy mới. My mở vở, cùng đội sao đỏ tính tiền sau khi xét mức được giảm. Chỉ khi số món đạt từ m trở, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Nếu số món chưa tới m thì lấy số món nhân giá đủ m trở, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ mua 5 món giá 20 giảm 10 phần trăm vì đã đủ. Viết kết quả của số tiền phải trả sau khi xét giảm.",
  yeuCau: "Nếu n nhỏ hơn m thì tiền là n nhân gia. Nếu n lớn hơn hoặc bằng m thì lấy n nhân gia, rồi chỉ giữ lại 100 trừ p phần trăm số tiền đó, lấy phần nguyên.",
  inputSpec: "Dòng 1 ghi số nguyên n — số món mua (1 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên m — số món để được giảm (2 ≤ m ≤ 100). Dòng 3 ghi số nguyên gia — giá một món (5 ≤ gia ≤ 1000). Dòng 4 ghi số nguyên p — phần trăm được giảm (5 ≤ p ≤ 80).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ n ≤ 1000000; 2 ≤ m ≤ 100; 5 ≤ gia ≤ 1000; 5 ≤ p ≤ 80.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ n ≤ 40; 2 ≤ m ≤ 20; 5 ≤ gia ≤ 50; 5 ≤ p ≤ 40; 60% số test còn lại ứng với 1 ≤ n ≤ 1000000; 2 ≤ m ≤ 100; 5 ≤ gia ≤ 1000; 5 ≤ p ≤ 80.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ n ≤ 40; 2 ≤ m ≤ 20; 5 ≤ gia ≤ 50; 5 ≤ p ≤ 40", limit: {"nmin": 1, "nmax": 40, "mmin": 2, "mmax": 20, "giamin": 5, "giamax": 50, "pmin": 5, "pmax": 40} },
    { percent: 60, note: "1 ≤ n ≤ 1000000; 2 ≤ m ≤ 100; 5 ≤ gia ≤ 1000; 5 ≤ p ≤ 80", limit: {"nmin": 1, "nmax": 1000000, "mmin": 2, "mmax": 100, "giamin": 5, "giamax": 1000, "pmin": 5, "pmax": 80} }
  ],
  examples: [
    { input: "5\n3\n20\n10\n", output: "90", explain: "Dữ liệu vào là 5 , 3 , 20 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được 90. Kết quả cần in là 90." },
    { input: "2\n4\n15\n20\n", output: "30", explain: "Dữ liệu vào là 2 , 4 , 15 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được 30. Kết quả cần in là 30." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    m: rng.int(limit.mmin, limit.mmax),
    gia: rng.int(limit.giamin, limit.giamax),
    p: rng.int(limit.pmin, limit.pmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.gia, limit.giamin, limit.giamax) && SoanDe.soNguyen(obj.p, limit.pmin, limit.pmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.m) + "\n" + String(obj.gia) + "\n" + String(obj.p);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    gia: parseInt(lines[2], 10),
    p: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const m = o.m;
  const gia = o.gia;
  const p = o.p;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if ((n>=m)) {
      return Math.floor((((((n)*(gia)))*(((100)-(p)))))/(100));
    }
    return ((n)*(gia));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, m: limit.mmin, gia: limit.giamin, p: limit.pmin }, { n: limit.nmax, m: limit.mmax, gia: limit.giamax, p: limit.pmax }];
},
  dapAn: { python: "def solve(n, m, gia, p):\n    if n >= m:\n        return n * gia * (100 - p) // 100\n    return n * gia\n\nn = int(input())\nm = int(input())\ngia = int(input())\np = int(input())\nprint(solve(n, m, gia, p))" },
  starter: "def solve(n, m, gia, p):\n    return 0\n\nn = int(input())\nm = int(input())\ngia = int(input())\np = int(input())\nprint(solve(n, m, gia, p))",
  idea: "Đủ mức thì nhân phần trăm còn lại, chưa đủ thì nhân giá.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tiencom",
  cat: "doisong",
  level: "tb",
  rank: 16,
  title: "TIỀN ĂN TUẦN",
  tep: "TIENCOM",
  story: "Cô giáo kéo bảng ở bến xe buýt trường và gọi Tuấn. câu lạc bộ tin học im lặng để nghe cách tính tiền ăn ngày thứ 7 chỉ ăn. Ngày 7 hôm nay của lớp trên bàn, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Với mỗi ngày từ 1 đến hết ngày chia hết cho 7 thì chỉ cộng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ mười ngày ngày 7 chỉ mất 3 đồng chín ngày kia mỗi. Tìm giúp tổ tổng tiền ăn.",
  yeuCau: "Trong số ngày đã cho, ngày chia hết cho 7 chỉ tốn b đồng. Ngày khác tốn a cộng b cộng c đồng. Tính tổng.",
  inputSpec: "Dòng 1 ghi số nguyên ngay — số ngày (3 ≤ ngay ≤ 1000000). Dòng 2 ghi số nguyên a — tiền sáng (1 ≤ a ≤ 100). Dòng 3 ghi số nguyên b — tiền trưa (1 ≤ b ≤ 100). Dòng 4 ghi số nguyên c — tiền tối (1 ≤ c ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ ngay ≤ 1000000; 1 ≤ a ≤ 100; 1 ≤ b ≤ 100; 1 ≤ c ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ ngay ≤ 40; 1 ≤ a ≤ 15; 1 ≤ b ≤ 15; 1 ≤ c ≤ 15; 60% số test còn lại ứng với 3 ≤ ngay ≤ 1000000; 1 ≤ a ≤ 100; 1 ≤ b ≤ 100; 1 ≤ c ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ ngay ≤ 40; 1 ≤ a ≤ 15; 1 ≤ b ≤ 15; 1 ≤ c ≤ 15", limit: {"ngaymin": 3, "ngaymax": 40, "amin": 1, "amax": 15, "bmin": 1, "bmax": 15, "cmin": 1, "cmax": 15} },
    { percent: 60, note: "3 ≤ ngay ≤ 1000000; 1 ≤ a ≤ 100; 1 ≤ b ≤ 100; 1 ≤ c ≤ 100", limit: {"ngaymin": 3, "ngaymax": 1000000, "amin": 1, "amax": 100, "bmin": 1, "bmax": 100, "cmin": 1, "cmax": 100} }
  ],
  examples: [
    { input: "10\n2\n3\n4\n", output: "84", explain: "Dữ liệu vào là 10 , 2 , 3 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 84. Kết quả cần in là 84." },
    { input: "6\n2\n2\n2\n", output: "36", explain: "Dữ liệu vào là 6 , 2 , 2 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 36. Kết quả cần in là 36." },
  ],
  gen: function (rng, limit) {
  return {
    ngay: rng.int(limit.ngaymin, limit.ngaymax),
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax),
    c: rng.int(limit.cmin, limit.cmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.ngay, limit.ngaymin, limit.ngaymax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax);
},
  format: function (obj) {
  return String(obj.ngay) + "\n" + String(obj.a) + "\n" + String(obj.b) + "\n" + String(obj.c);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    ngay: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10),
    b: parseInt(lines[2], 10),
    c: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  const ngay = o.ngay;
  const a = o.a;
  const b = o.b;
  const c = o.c;
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=ngay)) {
      if ((((i)%(7))===0)) {
        s = ((s)+(b));
      } else {
        s = ((((((s)+(a)))+(b)))+(c));
      }
      i = ((i)+(1));
    }
    return s;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ ngay: limit.ngaymin, a: limit.amin, b: limit.bmin, c: limit.cmin }, { ngay: limit.ngaymax, a: limit.amax, b: limit.bmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(ngay, a, b, c):\n    s = 0\n    i = 1\n    while i <= ngay:\n        if i % 7 == 0:\n            s = s + b\n        else:\n            s = s + a + b + c\n        i = i + 1\n    return s\n\nngay = int(input())\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(ngay, a, b, c))" },
  starter: "def solve(ngay, a, b, c):\n    return 0\n\nngay = int(input())\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(ngay, a, b, c))",
  idea: "Ngày chia hết cho 7 chỉ cộng bữa trưa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "duve",
  cat: "doisong",
  level: "tb",
  rank: 17,
  title: "ĐỦ TIỀN VÉ",
  tep: "DUVE",
  story: "Sau tiết chào cờ, lớp 3/1 kéo ra sân trường Huỳnh Ngọc Huệ. An cầm phấn, bắt đầu xem tiền có đủ mua vé khi bạn. Bạn 5 hôm nay của lớp trên bàn, rồi cả lớp đọc nhẩm lại một lần nữa cho từng điều kiện nằm đúng chỗ của nó. Cộng tiền vé của những bạn không đứng ở vị trí chia hết cho 5, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảy bạn giá vé 4 bạn thứ 5 miễn còn 24 đồng. Báo lại cho cô YES nếu tiền đủ trả các vé phải mua, NO nếu thiếu.",
  yeuCau: "Bạn có số thứ tự chia hết cho 5 được miễn vé. Mỗi bạn khác tốn t đồng. In YES nếu tổng vé không vượt quá b, in NO nếu vượt.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bạn (3 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên t — giá một vé (1 ≤ t ≤ 100). Dòng 3 ghi số nguyên b — số tiền đang có (5 ≤ b ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "3 ≤ n ≤ 1000000; 1 ≤ t ≤ 100; 5 ≤ b ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 40; 1 ≤ t ≤ 20; 5 ≤ b ≤ 400; 60% số test còn lại ứng với 3 ≤ n ≤ 1000000; 1 ≤ t ≤ 100; 5 ≤ b ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 40; 1 ≤ t ≤ 20; 5 ≤ b ≤ 400", limit: {"nmin": 3, "nmax": 40, "tmin": 1, "tmax": 20, "bmin": 5, "bmax": 400} },
    { percent: 60, note: "3 ≤ n ≤ 1000000; 1 ≤ t ≤ 100; 5 ≤ b ≤ 1000000", limit: {"nmin": 3, "nmax": 1000000, "tmin": 1, "tmax": 100, "bmin": 5, "bmax": 1000000} }
  ],
  examples: [
    { input: "7\n4\n25\n", output: "YES", explain: "Dữ liệu vào là 7 , 4 , 25. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "8\n5\n30\n", output: "NO", explain: "Dữ liệu vào là 8 , 5 , 30. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    t: rng.int(limit.tmin, limit.tmax),
    b: rng.int(limit.bmin, limit.bmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.t, limit.tmin, limit.tmax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.t) + "\n" + String(obj.b);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    t: parseInt(lines[1], 10),
    b: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const t = o.t;
  const b = o.b;
  let tra = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    tra = 0;
    i = 1;
    while ((i<=n)) {
      if ((((i)%(5))!==0)) {
        tra = ((tra)+(t));
      }
      i = ((i)+(1));
    }
    if ((tra<=b)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ n: limit.nmin, t: limit.tmin, b: limit.bmin }, { n: limit.nmax, t: limit.tmax, b: limit.bmax }];
},
  dapAn: { python: "def solve(n, t, b):\n    tra = 0\n    i = 1\n    while i <= n:\n        if i % 5 != 0:\n            tra = tra + t\n        i = i + 1\n    if tra <= b:\n        return True\n    return False\n\nn = int(input())\nt = int(input())\nb = int(input())\nket = solve(n, t, b)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, t, b):\n    return False\n\nn = int(input())\nt = int(input())\nb = int(input())\nket = solve(n, t, b)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Cộng vé của bạn không chia hết cho 5 rồi so với b.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "kmbu",
  cat: "doisong",
  level: "tb",
  rank: 18,
  title: "TIỀN TỪNG CÂY",
  tep: "KMBU",
  story: "Chi đến thư viện tầng hai từ sớm, xếp sẵn đồ dùng. Khi lớp 3/4 vào đủ, cả nhóm cộng tiền từng cây số cây chia hết. Cây số thứ i tốn i nghìn, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Cộng lần lượt 1 2 3 đến n bỏ qua những số chia hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ đi 7 cây thì cộng 1 2 3 5 6 và 7. Lập kết quả cho tổng tiền các cây số không được miễn.",
  yeuCau: "Cây số thứ i tốn i đồng, riêng cây có số chia hết cho 4 thì miễn. Tính tổng tiền của n cây.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — số cây số đã đi (4 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 40; 60% số test còn lại ứng với 4 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 40", limit: {"nmin": 4, "nmax": 40} },
    { percent: 60, note: "4 ≤ n ≤ 1000000", limit: {"nmin": 4, "nmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "43", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 43. Kết quả cần in là 43." },
    { input: "7\n", output: "24", explain: "Dữ liệu vào là 7. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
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
      if ((((i)%(4))!==0)) {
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        if i % 4 != 0:\n            s = s + i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Cộng i từ 1 đến n, bỏ i chia hết cho 4.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "heotuan",
  cat: "doisong",
  level: "nc",
  rank: 11,
  title: "HEO NGÀY NGHỈ",
  tep: "HEOTUAN",
  story: "Trên bàn ở phòng tin học có một tờ giấy ghi quy tắc. Đạt đọc to cho lớp 4/2 rồi cùng cộng tiền heo ngày thứ 6 và chủ. Ngày 1 là thứ hai hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Ngày thứ bảy và chủ nhật cộng b đồng năm ngày còn lại mỗi ngày, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ mười ngày bắt đầu từ thứ hai có đúng hai ngày nghỉ. Xác định giúp các bạn tổng tiền đã bỏ vào heo.",
  yeuCau: "Ngày 1 là thứ hai. Thứ bảy và chủ nhật mỗi ngày bỏ b đồng, các ngày khác bỏ a đồng. Tính tổng sau n ngày.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngày gửi (3 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên a — tiền ngày đi học (1 ≤ a ≤ 100). Dòng 3 ghi số nguyên b — tiền ngày nghỉ (1 ≤ b ≤ 100).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 1000000; 1 ≤ a ≤ 100; 1 ≤ b ≤ 100.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 40; 1 ≤ a ≤ 15; 1 ≤ b ≤ 15; 60% số test còn lại ứng với 3 ≤ n ≤ 1000000; 1 ≤ a ≤ 100; 1 ≤ b ≤ 100.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 40; 1 ≤ a ≤ 15; 1 ≤ b ≤ 15", limit: {"nmin": 3, "nmax": 40, "amin": 1, "amax": 15, "bmin": 1, "bmax": 15} },
    { percent: 60, note: "3 ≤ n ≤ 1000000; 1 ≤ a ≤ 100; 1 ≤ b ≤ 100", limit: {"nmin": 3, "nmax": 1000000, "amin": 1, "amax": 100, "bmin": 1, "bmax": 100} }
  ],
  examples: [
    { input: "10\n2\n5\n", output: "26", explain: "Dữ liệu vào là 10 , 2 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 26. Kết quả cần in là 26." },
    { input: "9\n2\n5\n", output: "24", explain: "Dữ liệu vào là 9 , 2 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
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
  let thu = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=n)) {
      thu = ((i)%(7));
      if ((thu===6)) {
        s = ((s)+(b));
      } else if ((thu===0)) {
        s = ((s)+(b));
      } else {
        s = ((s)+(a));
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
  dapAn: { python: "def solve(n, a, b):\n    s = 0\n    i = 1\n    while i <= n:\n        thu = i % 7\n        if thu == 6:\n            s = s + b\n        elif thu == 0:\n            s = s + b\n        else:\n            s = s + a\n        i = i + 1\n    return s\n\nn = int(input())\na = int(input())\nb = int(input())\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = int(input())\nb = int(input())\nprint(solve(n, a, b))",
  idea: "Ngày dư 6 hoặc dư 0 khi chia 7 thì cộng b.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hoahong",
  cat: "doisong",
  level: "nc",
  rank: 12,
  title: "TIỀN HOA HỒNG",
  tep: "HOAHONG",
  story: "Buổi sinh hoạt ở hội trường trường vừa kết thúc. lớp 4/5 ở lại, nhờ Hương chia tiền hoa hồng và phần còn lại. Hoa hồng lấy phần nguyên của tiền nhân, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Nhân số tiền với p rồi lấy phần nguyên khi chia 100 đó là hoa, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 250 đồng với 10 phần trăm thì hoa hồng là 25. Đưa ra tiền hoa hồng và tiền quán giữ lại.",
  yeuCau: "Hoa hồng là phần nguyên của tien nhân p chia 100. In hoa hồng và số tiền còn lại.",
  inputSpec: "Dòng 1 ghi số nguyên tien — số tiền bán được (50 ≤ tien ≤ 1000000). Dòng 2 ghi số nguyên p — phần trăm hoa hồng (5 ≤ p ≤ 80).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "50 ≤ tien ≤ 1000000; 5 ≤ p ≤ 80.",
  rangBuoc: "Có 40% số test ứng với 50 ≤ tien ≤ 5000; 5 ≤ p ≤ 40; 60% số test còn lại ứng với 50 ≤ tien ≤ 1000000; 5 ≤ p ≤ 80.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "50 ≤ tien ≤ 5000; 5 ≤ p ≤ 40", limit: {"tienmin": 50, "tienmax": 5000, "pmin": 5, "pmax": 40} },
    { percent: 60, note: "50 ≤ tien ≤ 1000000; 5 ≤ p ≤ 80", limit: {"tienmin": 50, "tienmax": 1000000, "pmin": 5, "pmax": 80} }
  ],
  examples: [
    { input: "250\n10\n", output: "25 225", explain: "Dữ liệu vào là 250 , 10. Làm đúng quy tắc với dữ liệu đã cho thì được 25 225. Kết quả cần in là 25 225." },
    { input: "180\n15\n", output: "27 153", explain: "Dữ liệu vào là 180 , 15. Làm đúng quy tắc với dữ liệu đã cho thì được 27 153. Kết quả cần in là 27 153." },
  ],
  gen: function (rng, limit) {
  return {
    tien: rng.int(limit.tienmin, limit.tienmax),
    p: rng.int(limit.pmin, limit.pmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.tien, limit.tienmin, limit.tienmax) && SoanDe.soNguyen(obj.p, limit.pmin, limit.pmax);
},
  format: function (obj) {
  return String(obj.tien) + "\n" + String(obj.p);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    tien: parseInt(lines[0], 10),
    p: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const tien = o.tien;
  const p = o.p;
  let hoa = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    hoa = Math.floor((((tien)*(p)))/(100));
    return [hoa,((tien)-(hoa))];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ tien: limit.tienmin, p: limit.pmin }, { tien: limit.tienmax, p: limit.pmax }];
},
  dapAn: { python: "def solve(tien, p):\n    hoa = tien * p // 100\n    return (hoa, tien - hoa)\n\ntien = int(input())\np = int(input())\nket = solve(tien, p)\nprint(*ket)" },
  starter: "def solve(tien, p):\n    return [0]\n\ntien = int(input())\np = int(input())\nket = solve(tien, p)\nprint(*ket)",
  idea: "Lấy phần nguyên của tien nhân p chia 100.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "themthang",
  cat: "ngaygio",
  level: "de",
  rank: 16,
  title: "THÊM THÁNG",
  tep: "THEMTHANG",
  story: "Gió nhẹ ngoài sân bóng sau dãy nhà A. Nam trải các mảnh giấy xuống đất và lớp 5/1 cùng tính tháng và năm sau khi cộng thêm. Mỗi năm có 12 tháng hôm nay, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Cộng thêm số tháng vào tháng hiện tại đủ 12 tháng thì tăng năm thêm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ tháng 3 năm 2024 thêm 14 tháng thì tới tháng 5 năm. Hãy tính tháng mới và năm mới.",
  yeuCau: "Cộng them tháng vào tháng thang của năm nam. In tháng mới và năm mới, cách nhau bởi một dấu cách.",
  inputSpec: "Dòng 1 ghi số nguyên thang — tháng xuất phát (1 ≤ thang ≤ 12). Dòng 2 ghi số nguyên nam — năm xuất phát (2000 ≤ nam ≤ 3000). Dòng 3 ghi số nguyên them — số tháng cần thêm (1 ≤ them ≤ 240).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ thang ≤ 12; 2000 ≤ nam ≤ 3000; 1 ≤ them ≤ 240.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ thang ≤ 12; 2000 ≤ nam ≤ 2100; 1 ≤ them ≤ 24; 60% số test còn lại ứng với 1 ≤ thang ≤ 12; 2000 ≤ nam ≤ 3000; 1 ≤ them ≤ 240.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ thang ≤ 12; 2000 ≤ nam ≤ 2100; 1 ≤ them ≤ 24", limit: {"thangmin": 1, "thangmax": 12, "nammin": 2000, "nammax": 2100, "themmin": 1, "themmax": 24} },
    { percent: 60, note: "1 ≤ thang ≤ 12; 2000 ≤ nam ≤ 3000; 1 ≤ them ≤ 240", limit: {"thangmin": 1, "thangmax": 12, "nammin": 2000, "nammax": 3000, "themmin": 1, "themmax": 240} }
  ],
  examples: [
    { input: "3\n2024\n14\n", output: "5 2025", explain: "Dữ liệu vào là 3 , 2024 , 14. Làm đúng quy tắc với dữ liệu đã cho thì được 5 2025. Kết quả cần in là 5 2025." },
    { input: "11\n2023\n5\n", output: "4 2024", explain: "Dữ liệu vào là 11 , 2023 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 4 2024. Kết quả cần in là 4 2024." },
  ],
  gen: function (rng, limit) {
  return {
    thang: rng.int(limit.thangmin, limit.thangmax),
    nam: rng.int(limit.nammin, limit.nammax),
    them: rng.int(limit.themmin, limit.themmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.thang, limit.thangmin, limit.thangmax) && SoanDe.soNguyen(obj.nam, limit.nammin, limit.nammax) && SoanDe.soNguyen(obj.them, limit.themmin, limit.themmax);
},
  format: function (obj) {
  return String(obj.thang) + "\n" + String(obj.nam) + "\n" + String(obj.them);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    thang: parseInt(lines[0], 10),
    nam: parseInt(lines[1], 10),
    them: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const thang = o.thang;
  const nam = o.nam;
  const them = o.them;
  let tong = 0;
  let nam2 = 0;
  let thang2 = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    tong = ((((thang)-(1)))+(them));
    nam2 = ((nam)+(Math.floor((tong)/(12))));
    thang2 = ((((tong)%(12)))+(1));
    return [thang2,nam2];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ thang: limit.thangmin, nam: limit.nammin, them: limit.themmin }, { thang: limit.thangmax, nam: limit.nammax, them: limit.themmax }];
},
  dapAn: { python: "def solve(thang, nam, them):\n    tong = thang - 1 + them\n    nam2 = nam + tong // 12\n    thang2 = tong % 12 + 1\n    return (thang2, nam2)\n\nthang = int(input())\nnam = int(input())\nthem = int(input())\nket = solve(thang, nam, them)\nprint(*ket)" },
  starter: "def solve(thang, nam, them):\n    return [0]\n\nthang = int(input())\nnam = int(input())\nthem = int(input())\nket = solve(thang, nam, them)\nprint(*ket)",
  idea: "Đổi tháng về số thứ tự rồi chia cho 12.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "phuttron",
  cat: "ngaygio",
  level: "de",
  rank: 17,
  title: "ĐẾN PHÚT TRÒN",
  tep: "PHUTTRON",
  story: "Trong vườn hoa cuối sân, tiếng cười còn vang. Vy vỗ tay ra hiệu, lớp 5/2 bắt đầu đếm số giây nữa thì tới mốc chia. Nếu đang đúng mốc thì phải đợi trọn, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Tăng số giây thêm 1 cho đến khi chia hết cho 60 đếm số lần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ở giây 90 phải đi thêm 30 giây mới tới 120. Các bạn cần tìm số giây cần đợi tới mốc chia hết cho 60.",
  yeuCau: "Tính còn bao nhiêu giây nữa thì số giây chia hết cho 60. Nếu hiện tại đã chia hết cho 60 thì kết quả là 60.",
  inputSpec: "Dòng duy nhất ghi số nguyên giay — số giây đã trôi (20 ≤ giay ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "20 ≤ giay ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 20 ≤ giay ≤ 500; 60% số test còn lại ứng với 20 ≤ giay ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "20 ≤ giay ≤ 500", limit: {"giaymin": 20, "giaymax": 500} },
    { percent: 60, note: "20 ≤ giay ≤ 100000", limit: {"giaymin": 20, "giaymax": 100000} }
  ],
  examples: [
    { input: "90\n", output: "30", explain: "Dữ liệu vào là 90. Làm đúng quy tắc với dữ liệu đã cho thì được 30. Kết quả cần in là 30." },
    { input: "100\n", output: "20", explain: "Dữ liệu vào là 100. Làm đúng quy tắc với dữ liệu đã cho thì được 20. Kết quả cần in là 20." },
  ],
  gen: function (rng, limit) {
  return {
    giay: rng.int(limit.giaymin, limit.giaymax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.giay, limit.giaymin, limit.giaymax);
},
  format: function (obj) {
  return String(obj.giay);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    giay: parseInt(lines[0], 10)
  };
},
  solve: function(o) {
  const giay = o.giay;
  let d = 0;
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    x = giay;
    while ((((x)%(60))!==0)) {
      x = ((x)+(1));
      d = ((d)+(1));
    }
    if ((d===0)) {
      d = 60;
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ giay: limit.giaymin }, { giay: limit.giaymax }];
},
  dapAn: { python: "def solve(giay):\n    d = 0\n    x = giay\n    while x % 60 != 0:\n        x = x + 1\n        d = d + 1\n    if d == 0:\n        d = 60\n    return d\n\ngiay = int(input())\nprint(solve(giay))" },
  starter: "def solve(giay):\n    return 0\n\ngiay = int(input())\nprint(solve(giay))",
  idea: "Tăng dần đến khi chia hết cho 60.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demmotthu",
  cat: "ngaygio",
  level: "de",
  rank: 18,
  title: "ĐẾM MỘT THỨ",
  tep: "DEMMOTTHU",
  story: "Thầy tổng phụ trách ghé căng tin giờ ra chơi đúng lúc lớp 5/3 đang rối. Thầy nhờ Phong đếm một thứ trong n ngày liên tiếp. Thứ được ghi bằng số từ 1, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Ngày đầu có thứ bd mỗi ngày sau tăng một thứ và quay về 1, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ 20 ngày bắt đầu từ thứ 2 thứ 6 xuất hiện 3. Cô nhờ cả lớp xác định số ngày có đúng thứ cần đếm.",
  yeuCau: "Ngày đầu là thứ bd, với 1 là thứ hai và 7 là chủ nhật. Trong n ngày liên tiếp, đếm số ngày có thứ bằng thu.",
  inputSpec: "Dòng 1 ghi số nguyên n — số ngày xét (5 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên bd — thứ của ngày đầu (1 ≤ bd ≤ 7). Dòng 3 ghi số nguyên thu — thứ cần đếm (1 ≤ thu ≤ 7).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "5 ≤ n ≤ 1000000; 1 ≤ bd ≤ 7; 1 ≤ thu ≤ 7.",
  rangBuoc: "Có 40% số test ứng với 5 ≤ n ≤ 40; 1 ≤ bd ≤ 7; 1 ≤ thu ≤ 7; 60% số test còn lại ứng với 5 ≤ n ≤ 1000000; 1 ≤ bd ≤ 7; 1 ≤ thu ≤ 7.",
  kieu: "so",
  subs: [
    { percent: 40, note: "5 ≤ n ≤ 40; 1 ≤ bd ≤ 7; 1 ≤ thu ≤ 7", limit: {"nmin": 5, "nmax": 40, "bdmin": 1, "bdmax": 7, "thumin": 1, "thumax": 7} },
    { percent: 60, note: "5 ≤ n ≤ 1000000; 1 ≤ bd ≤ 7; 1 ≤ thu ≤ 7", limit: {"nmin": 5, "nmax": 1000000, "bdmin": 1, "bdmax": 7, "thumin": 1, "thumax": 7} }
  ],
  examples: [
    { input: "20\n2\n6\n", output: "3", explain: "Dữ liệu vào là 20 , 2 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "15\n4\n2\n", output: "2", explain: "Dữ liệu vào là 15 , 4 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  return {
    n: rng.int(limit.nmin, limit.nmax),
    bd: rng.int(limit.bdmin, limit.bdmax),
    thu: rng.int(limit.thumin, limit.thumax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.n, limit.nmin, limit.nmax) && SoanDe.soNguyen(obj.bd, limit.bdmin, limit.bdmax) && SoanDe.soNguyen(obj.thu, limit.thumin, limit.thumax);
},
  format: function (obj) {
  return String(obj.n) + "\n" + String(obj.bd) + "\n" + String(obj.thu);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    n: parseInt(lines[0], 10),
    bd: parseInt(lines[1], 10),
    thu: parseInt(lines[2], 10)
  };
},
  solve: function(o) {
  const n = o.n;
  const bd = o.bd;
  const thu = o.thu;
  let d = 0;
  let i = 0;
  let hom = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      hom = ((((((((bd)+(i)))-(1)))%(7)))+(1));
      if ((hom===thu)) {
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
  return [{ n: limit.nmin, bd: limit.bdmin, thu: limit.thumin }, { n: limit.nmax, bd: limit.bdmax, thu: limit.thumax }];
},
  dapAn: { python: "def solve(n, bd, thu):\n    d = 0\n    i = 0\n    while i < n:\n        hom = (bd + i - 1) % 7 + 1\n        if hom == thu:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\nbd = int(input())\nthu = int(input())\nprint(solve(n, bd, thu))" },
  starter: "def solve(n, bd, thu):\n    return 0\n\nn = int(input())\nbd = int(input())\nthu = int(input())\nprint(solve(n, bd, thu))",
  idea: "Lần lượt cộng thứ rồi đếm ngày trùng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "kiphop",
  cat: "ngaygio",
  level: "tb",
  rank: 16,
  title: "KỊP GIỜ HỌP",
  tep: "KIPHOP",
  story: "Cuối buổi ở nhà xe đạp, tổ trực nhật còn một việc chưa xong. Quỳnh ngồi xuống và xem cuộc họp có kết thúc trước hạn. Mọi mốc đều trong cùng một ngày, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đổi giờ bắt đầu và hạn ra phút cộng thêm thời gian họp nếu lúc, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ họp từ 8 giờ 30 trong 40 phút thì xong lúc 9. In ra YES nếu họp xong không muộn hơn hạn, NO nếu muộn.",
  yeuCau: "Cuộc họp bắt đầu lúc h giờ m phút và kéo dài p phút. In YES nếu lúc kết thúc không muộn hơn h2 giờ m2 phút trong cùng ngày. Ngược lại in NO.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ bắt đầu (0 ≤ h ≤ 22). Dòng 2 ghi số nguyên m — phút bắt đầu (0 ≤ m ≤ 59). Dòng 3 ghi số nguyên p — số phút cuộc họp (5 ≤ p ≤ 300). Dòng 4 ghi số nguyên h2 — giờ hạn (0 ≤ h2 ≤ 23). Dòng 5 ghi số nguyên m2 — phút hạn (0 ≤ m2 ≤ 59).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "0 ≤ h ≤ 22; 0 ≤ m ≤ 59; 5 ≤ p ≤ 300; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ h ≤ 18; 0 ≤ m ≤ 59; 10 ≤ p ≤ 120; 1 ≤ h2 ≤ 20; 0 ≤ m2 ≤ 59; 60% số test còn lại ứng với 0 ≤ h ≤ 22; 0 ≤ m ≤ 59; 5 ≤ p ≤ 300; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ h ≤ 18; 0 ≤ m ≤ 59; 10 ≤ p ≤ 120; 1 ≤ h2 ≤ 20; 0 ≤ m2 ≤ 59", limit: {"hmin": 1, "hmax": 18, "mmin": 0, "mmax": 59, "pmin": 10, "pmax": 120, "h2min": 1, "h2max": 20, "m2min": 0, "m2max": 59} },
    { percent: 60, note: "0 ≤ h ≤ 22; 0 ≤ m ≤ 59; 5 ≤ p ≤ 300; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59", limit: {"hmin": 0, "hmax": 22, "mmin": 0, "mmax": 59, "pmin": 5, "pmax": 300, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59} }
  ],
  examples: [
    { input: "8\n30\n40\n9\n20\n", output: "YES", explain: "Dữ liệu vào là 8 , 30 , 40 , 9 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "9\n10\n50\n9\n40\n", output: "NO", explain: "Dữ liệu vào là 9 , 10 , 50 , 9 , 40. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    m: rng.int(limit.mmin, limit.mmax),
    p: rng.int(limit.pmin, limit.pmax),
    h2: rng.int(limit.h2min, limit.h2max),
    m2: rng.int(limit.m2min, limit.m2max)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.p, limit.pmin, limit.pmax) && SoanDe.soNguyen(obj.h2, limit.h2min, limit.h2max) && SoanDe.soNguyen(obj.m2, limit.m2min, limit.m2max);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.m) + "\n" + String(obj.p) + "\n" + String(obj.h2) + "\n" + String(obj.m2);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    p: parseInt(lines[2], 10),
    h2: parseInt(lines[3], 10),
    m2: parseInt(lines[4], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const m = o.m;
  const p = o.p;
  const h2 = o.h2;
  const m2 = o.m2;
  let bat = 0;
  let ket = 0;
  let moc = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    bat = ((((h)*(60)))+(m));
    ket = ((bat)+(p));
    moc = ((((h2)*(60)))+(m2));
    if ((ket<=moc)) {
      return true;
    }
    return false;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin, p: limit.pmin, h2: limit.h2min, m2: limit.m2min }, { h: limit.hmax, m: limit.mmax, p: limit.pmax, h2: limit.h2max, m2: limit.m2max }];
},
  dapAn: { python: "def solve(h, m, p, h2, m2):\n    bat = h * 60 + m\n    ket = bat + p\n    moc = h2 * 60 + m2\n    if ket <= moc:\n        return True\n    return False\n\nh = int(input())\nm = int(input())\np = int(input())\nh2 = int(input())\nm2 = int(input())\nket = solve(h, m, p, h2, m2)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(h, m, p, h2, m2):\n    return False\n\nh = int(input())\nm = int(input())\np = int(input())\nh2 = int(input())\nm2 = int(input())\nket = solve(h, m, p, h2, m2)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So phút kết thúc với phút của hạn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "phutvong",
  cat: "ngaygio",
  level: "tb",
  rank: 17,
  title: "PHÚT NGẮN NHẤT",
  tep: "PHUTVONG",
  story: "đội sao đỏ tổ chức trò chơi nhỏ tại hành lang tầng một. Phần của Bảo là tính khoảng phút ngắn hơn giữa hai mốc. Đồng hồ một ngày có 24 giờ, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Đổi hai mốc ra phút trong ngày lấy hiệu rồi so với đoạn còn lại, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 22 giờ 20 tới 1 giờ 50 thì đi qua nửa. Giúp Bảo tìm số phút của đoạn ngắn hơn.",
  yeuCau: "Hai mốc giờ trong cùng một vòng 24 giờ. Tính số phút nhỏ hơn giữa hai cách đi từ mốc này tới mốc kia.",
  inputSpec: "Dòng 1 ghi số nguyên h1 — giờ mốc một (0 ≤ h1 ≤ 23). Dòng 2 ghi số nguyên m1 — phút mốc một (0 ≤ m1 ≤ 59). Dòng 3 ghi số nguyên h2 — giờ mốc hai (0 ≤ h2 ≤ 23). Dòng 4 ghi số nguyên m2 — phút mốc hai (0 ≤ m2 ≤ 59).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59; 60% số test còn lại ứng với 0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59", limit: {"h1min": 0, "h1max": 23, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59} },
    { percent: 60, note: "0 ≤ h1 ≤ 23; 0 ≤ m1 ≤ 59; 0 ≤ h2 ≤ 23; 0 ≤ m2 ≤ 59", limit: {"h1min": 0, "h1max": 23, "m1min": 0, "m1max": 59, "h2min": 0, "h2max": 23, "m2min": 0, "m2max": 59} }
  ],
  examples: [
    { input: "10\n10\n14\n40\n", output: "270", explain: "Dữ liệu vào là 10 , 10 , 14 , 40. Làm đúng quy tắc với dữ liệu đã cho thì được 270. Kết quả cần in là 270." },
    { input: "22\n20\n1\n50\n", output: "210", explain: "Dữ liệu vào là 22 , 20 , 1 , 50. Làm đúng quy tắc với dữ liệu đã cho thì được 210. Kết quả cần in là 210." },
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
  let d = 0;
  let vong = 0;
  let khac = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    a = ((((h1)*(60)))+(m1));
    b = ((((h2)*(60)))+(m2));
    if ((a>b)) {
      d = ((a)-(b));
    } else {
      d = ((b)-(a));
    }
    vong = ((24)*(60));
    khac = ((vong)-(d));
    if ((khac<d)) {
      return khac;
    }
    return d;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h1: limit.h1min, m1: limit.m1min, h2: limit.h2min, m2: limit.m2min }, { h1: limit.h1max, m1: limit.m1max, h2: limit.h2max, m2: limit.m2max }];
},
  dapAn: { python: "def solve(h1, m1, h2, m2):\n    a = h1 * 60 + m1\n    b = h2 * 60 + m2\n    if a > b:\n        d = a - b\n    else:\n        d = b - a\n    vong = 24 * 60\n    khac = vong - d\n    if khac < d:\n        return khac\n    return d\n\nh1 = int(input())\nm1 = int(input())\nh2 = int(input())\nm2 = int(input())\nprint(solve(h1, m1, h2, m2))" },
  starter: "def solve(h1, m1, h2, m2):\n    return 0\n\nh1 = int(input())\nm1 = int(input())\nh2 = int(input())\nm2 = int(input())\nprint(solve(h1, m1, h2, m2))",
  idea: "Lấy hiệu phút rồi so với phần bù của 1440.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tietket",
  cat: "ngaygio",
  level: "tb",
  rank: 18,
  title: "GIỜ TAN TIẾT",
  tep: "TIETKET",
  story: "Một hộp đồ được chuyển tới phòng truyền thống. Trang mở nắp, mời câu lạc bộ tin học cùng tính giờ tan của tiết thứ k. Giữa hai tiết có một lần nghỉ, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Bắt đầu từ mốc vào học mỗi tiết cộng p phút giữa hai tiết cộng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ vào lúc 7 giờ 30 tiết 40 phút nghỉ 10 phút tan. Cho biết giờ và phút lúc tiết thứ k kết thúc.",
  yeuCau: "Tiết học dài p phút, giữa hai tiết nghỉ b phút. Vào học lúc h giờ m phút. In giờ và phút lúc tiết thứ k kết thúc, chưa tính nghỉ sau tiết đó.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ vào tiết (1 ≤ h ≤ 12). Dòng 2 ghi số nguyên m — phút vào tiết (0 ≤ m ≤ 59). Dòng 3 ghi số nguyên p — phút một tiết (15 ≤ p ≤ 60). Dòng 4 ghi số nguyên b — phút nghỉ giữa tiết (5 ≤ b ≤ 30). Dòng 5 ghi số nguyên k — tiết cần tính (2 ≤ k ≤ 8).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ h ≤ 12; 0 ≤ m ≤ 59; 15 ≤ p ≤ 60; 5 ≤ b ≤ 30; 2 ≤ k ≤ 8.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ h ≤ 10; 0 ≤ m ≤ 50; 20 ≤ p ≤ 50; 5 ≤ b ≤ 20; 2 ≤ k ≤ 6; 60% số test còn lại ứng với 1 ≤ h ≤ 12; 0 ≤ m ≤ 59; 15 ≤ p ≤ 60; 5 ≤ b ≤ 30; 2 ≤ k ≤ 8.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "1 ≤ h ≤ 10; 0 ≤ m ≤ 50; 20 ≤ p ≤ 50; 5 ≤ b ≤ 20; 2 ≤ k ≤ 6", limit: {"hmin": 1, "hmax": 10, "mmin": 0, "mmax": 50, "pmin": 20, "pmax": 50, "bmin": 5, "bmax": 20, "kmin": 2, "kmax": 6} },
    { percent: 60, note: "1 ≤ h ≤ 12; 0 ≤ m ≤ 59; 15 ≤ p ≤ 60; 5 ≤ b ≤ 30; 2 ≤ k ≤ 8", limit: {"hmin": 1, "hmax": 12, "mmin": 0, "mmax": 59, "pmin": 15, "pmax": 60, "bmin": 5, "bmax": 30, "kmin": 2, "kmax": 8} }
  ],
  examples: [
    { input: "7\n30\n40\n10\n3\n", output: "9 50", explain: "Dữ liệu vào là 7 , 30 , 40 , 10 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 9 50. Kết quả cần in là 9 50." },
    { input: "9\n5\n30\n10\n4\n", output: "11 35", explain: "Dữ liệu vào là 9 , 5 , 30 , 10 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 11 35. Kết quả cần in là 11 35." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    m: rng.int(limit.mmin, limit.mmax),
    p: rng.int(limit.pmin, limit.pmax),
    b: rng.int(limit.bmin, limit.bmax),
    k: rng.int(limit.kmin, limit.kmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax) && SoanDe.soNguyen(obj.p, limit.pmin, limit.pmax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.m) + "\n" + String(obj.p) + "\n" + String(obj.b) + "\n" + String(obj.k);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10),
    p: parseInt(lines[2], 10),
    b: parseInt(lines[3], 10),
    k: parseInt(lines[4], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const m = o.m;
  const p = o.p;
  const b = o.b;
  const k = o.k;
  let tong = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    tong = ((((h)*(60)))+(m));
    i = 1;
    while ((i<=k)) {
      tong = ((tong)+(p));
      if ((i<k)) {
        tong = ((tong)+(b));
      }
      i = ((i)+(1));
    }
    return [Math.floor((tong)/(60)),((tong)%(60))];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ h: limit.hmin, m: limit.mmin, p: limit.pmin, b: limit.bmin, k: limit.kmin }, { h: limit.hmax, m: limit.mmax, p: limit.pmax, b: limit.bmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(h, m, p, b, k):\n    tong = h * 60 + m\n    i = 1\n    while i <= k:\n        tong = tong + p\n        if i < k:\n            tong = tong + b\n        i = i + 1\n    return (tong // 60, tong % 60)\n\nh = int(input())\nm = int(input())\np = int(input())\nb = int(input())\nk = int(input())\nket = solve(h, m, p, b, k)\nprint(*ket)" },
  starter: "def solve(h, m, p, b, k):\n    return [0]\n\nh = int(input())\nm = int(input())\np = int(input())\nb = int(input())\nk = int(input())\nket = solve(h, m, p, b, k)\nprint(*ket)",
  idea: "Cộng đủ các tiết và các lần nghỉ ở giữa.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "thucong",
  cat: "ngaygio",
  level: "nc",
  rank: 11,
  title: "THỨ SAU NHIỀU NGÀY",
  tep: "THUCONG",
  story: "Trên sân khấu sân khấu đêm Trung thu, lớp 3/1 đang tập một tiết mục. Huy phụ trách tính thứ của một ngày đếm từ ngày. Thứ 1 là thứ hai hôm nay, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đứng ở thứ của ngày đầu mỗi lần sang ngày sau thì tăng thứ thêm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ ngày đầu thứ 3 thì ngày thứ 10 là thứ 5. Viết kết quả của thứ của ngày cần tìm.",
  yeuCau: "Ngày đầu là thứ bd, với 1 là thứ hai và 7 là chủ nhật. Tính thứ của ngày thứ ngay trong dãy ngày liên tiếp.",
  inputSpec: "Dòng 1 ghi số nguyên ngay — ngày thứ mấy kể từ ngày đầu (2 ≤ ngay ≤ 366). Dòng 2 ghi số nguyên bd — thứ của ngày đầu (1 ≤ bd ≤ 7).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ ngay ≤ 366; 1 ≤ bd ≤ 7.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ ngay ≤ 40; 1 ≤ bd ≤ 7; 60% số test còn lại ứng với 2 ≤ ngay ≤ 366; 1 ≤ bd ≤ 7.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ ngay ≤ 40; 1 ≤ bd ≤ 7", limit: {"ngaymin": 2, "ngaymax": 40, "bdmin": 1, "bdmax": 7} },
    { percent: 60, note: "2 ≤ ngay ≤ 366; 1 ≤ bd ≤ 7", limit: {"ngaymin": 2, "ngaymax": 366, "bdmin": 1, "bdmax": 7} }
  ],
  examples: [
    { input: "10\n3\n", output: "5", explain: "Dữ liệu vào là 10 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "20\n6\n", output: "4", explain: "Dữ liệu vào là 20 , 6. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
  ],
  gen: function (rng, limit) {
  return {
    ngay: rng.int(limit.ngaymin, limit.ngaymax),
    bd: rng.int(limit.bdmin, limit.bdmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.ngay, limit.ngaymin, limit.ngaymax) && SoanDe.soNguyen(obj.bd, limit.bdmin, limit.bdmax);
},
  format: function (obj) {
  return String(obj.ngay) + "\n" + String(obj.bd);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    ngay: parseInt(lines[0], 10),
    bd: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const ngay = o.ngay;
  const bd = o.bd;
  let thu = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    thu = bd;
    i = 1;
    while ((i<ngay)) {
      thu = ((thu)+(1));
      if ((thu>7)) {
        thu = 1;
      }
      i = ((i)+(1));
    }
    return thu;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ ngay: limit.ngaymin, bd: limit.bdmin }, { ngay: limit.ngaymax, bd: limit.bdmax }];
},
  dapAn: { python: "def solve(ngay, bd):\n    thu = bd\n    i = 1\n    while i < ngay:\n        thu = thu + 1\n        if thu > 7:\n            thu = 1\n        i = i + 1\n    return thu\n\nngay = int(input())\nbd = int(input())\nprint(solve(ngay, bd))" },
  starter: "def solve(ngay, bd):\n    return 0\n\nngay = int(input())\nbd = int(input())\nprint(solve(ngay, bd))",
  idea: "Tăng thứ từng ngày và quay vòng sau 7.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "phutchung",
  cat: "ngaygio",
  level: "nc",
  rank: 12,
  title: "PHÚT CÙNG NHAU",
  tep: "PHUTCHUNG",
  story: "Mưa lất phất ngoài cửa, lớp 3/4 ở lại bến sông Hàn. Ngọc đề nghị cả lớp tính số phút hai bạn cùng có mặt. Mỗi bạn có một đoạn phút từ lúc, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Lấy lúc đến muộn hơn và lúc về sớm hơn nếu lúc về còn sau, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ một bạn từ phút 10 đến 40 bạn kia từ phút 25. Tìm giúp tổ số phút hai đoạn thời gian giao nhau.",
  yeuCau: "Bạn một có mặt từ phút a đến phút b, bạn hai từ phút c đến phút d. Tính số phút cả hai cùng có mặt. Nếu không giao nhau thì in 0.",
  inputSpec: "Dòng 1 ghi số nguyên a — phút bắt đầu của bạn một (0 ≤ a ≤ 300). Dòng 2 ghi số nguyên b — phút kết thúc của bạn một (10 ≤ b ≤ 500). Dòng 3 ghi số nguyên c — phút bắt đầu của bạn hai (0 ≤ c ≤ 300). Dòng 4 ghi số nguyên d — phút kết thúc của bạn hai (10 ≤ d ≤ 600).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "0 ≤ a ≤ 300; 10 ≤ b ≤ 500; 0 ≤ c ≤ 300; 10 ≤ d ≤ 600.",
  rangBuoc: "Có 40% số test ứng với 0 ≤ a ≤ 80; 10 ≤ b ≤ 120; 0 ≤ c ≤ 80; 10 ≤ d ≤ 150; 60% số test còn lại ứng với 0 ≤ a ≤ 300; 10 ≤ b ≤ 500; 0 ≤ c ≤ 300; 10 ≤ d ≤ 600.",
  kieu: "so",
  subs: [
    { percent: 40, note: "0 ≤ a ≤ 80; 10 ≤ b ≤ 120; 0 ≤ c ≤ 80; 10 ≤ d ≤ 150", limit: {"amin": 0, "amax": 80, "bmin": 10, "bmax": 120, "cmin": 0, "cmax": 80, "dmin": 10, "dmax": 150} },
    { percent: 60, note: "0 ≤ a ≤ 300; 10 ≤ b ≤ 500; 0 ≤ c ≤ 300; 10 ≤ d ≤ 600", limit: {"amin": 0, "amax": 300, "bmin": 10, "bmax": 500, "cmin": 0, "cmax": 300, "dmin": 10, "dmax": 600} }
  ],
  examples: [
    { input: "10\n40\n25\n50\n", output: "15", explain: "Dữ liệu vào là 10 , 40 , 25 , 50. Làm đúng quy tắc với dữ liệu đã cho thì được 15. Kết quả cần in là 15." },
    { input: "5\n30\n10\n20\n", output: "10", explain: "Dữ liệu vào là 5 , 30 , 10 , 20. Làm đúng quy tắc với dữ liệu đã cho thì được 10. Kết quả cần in là 10." },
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
    if ((hi>=lo)) {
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
  dapAn: { python: "def solve(a, b, c, d):\n    lo = a\n    if c > lo:\n        lo = c\n    hi = b\n    if d < hi:\n        hi = d\n    if hi >= lo:\n        return hi - lo\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nprint(solve(a, b, c, d))" },
  starter: "def solve(a, b, c, d):\n    return 0\n\na = int(input())\nb = int(input())\nc = int(input())\nd = int(input())\nprint(solve(a, b, c, d))",
  idea: "Lấy mốc đến muộn hơn trừ mốc về sớm hơn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vichan",
  cat: "dayso",
  level: "de",
  rank: 16,
  title: "TỔNG VỊ TRÍ CHẴN",
  tep: "VICHAN",
  story: "Sáng thứ bảy, gần cầu Rồng đông hơn thường lệ. Long cùng lớp 4/2 đang cộng các số đứng ở vị trí chẵn. Vị trí đầu tiên tính là 0, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng những số đứng ở vị trí 0 2 4 tính từ đầu dãy bỏ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 7 3 lấy 4 và 7 tổng là 11. Báo lại cho cô tổng các phần tử ở vị trí chẵn.",
  yeuCau: "Đánh số vị trí từ 0. Cộng các phần tử đứng ở vị trí chẵn.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n4 1 7 3\n", output: "11", explain: "Dữ liệu vào là 4 , 4 1 7 3. Làm đúng quy tắc với dữ liệu đã cho thì được 11. Kết quả cần in là 11." },
    { input: "5\n2 8 5 1 6\n", output: "13", explain: "Dữ liệu vào là 5 , 2 8 5 1 6. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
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
      if ((((i)%(2))===0)) {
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        if i % 2 == 0:\n            s = s + a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng a[i] khi i chẵn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongbien",
  cat: "dayso",
  level: "de",
  rank: 17,
  title: "TỔNG BIÊN",
  tep: "TONGBIEN",
  story: "Nhân dịp Tết Trung thu, lớp 4/5 nhận một việc ở bãi biển Mỹ Khê. Bạn Mai xung phong cộng mọi số bằng số nhỏ nhất hoặc. Nếu cả dãy bằng nhau thì mọi số, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Tìm số nhỏ nhất và số lớn nhất rồi cộng mọi phần tử trùng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 1 4 1 5 có nhỏ nhất 1 và lớn. Lập kết quả cho tổng các phần tử bằng giá trị nhỏ nhất hoặc lớn nhất.",
  yeuCau: "Tìm giá trị nhỏ nhất và giá trị lớn nhất trong dãy. Cộng mọi phần tử bằng một trong hai giá trị đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n3 1 4 1 5\n", output: "7", explain: "Dữ liệu vào là 5 , 3 1 4 1 5. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
    { input: "5\n2 8 2 6 8\n", output: "20", explain: "Dữ liệu vào là 5 , 2 8 2 6 8. Làm đúng quy tắc với dữ liệu đã cho thì được 20. Kết quả cần in là 20." },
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
  let s = 0;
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
    s = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]===lo)) {
        s = ((s)+(a[i]));
      } else if ((a[i]===hi)) {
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
  dapAn: { python: "def solve(n, a):\n    lo = a[0]\n    hi = a[0]\n    i = 1\n    while i < n:\n        if a[i] < lo:\n            lo = a[i]\n        if a[i] > hi:\n            hi = a[i]\n        i = i + 1\n    s = 0\n    i = 0\n    while i < n:\n        if a[i] == lo:\n            s = s + a[i]\n        elif a[i] == hi:\n            s = s + a[i]\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Hai lượt: tìm biên rồi cộng phần tử trùng biên.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chenhlech",
  cat: "dayso",
  level: "de",
  rank: 18,
  title: "LỆCH SO VỚI ĐẦU",
  tep: "CHENHLECH",
  story: "Sáng nay chợ Hàn buổi sớm thoang thoảng mùi giấy mới. Khôi mở vở, cùng lớp 5/1 tính độ lệch của từng số sau so. Số đầu không được in hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Với mỗi số đứng sau số đầu lấy hiệu hai số và bỏ dấu, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 4 1 7 4 cho các lệch 3 3 và 0. Xác định giúp các bạn độ lệch của từng phần tử sau so với phần tử đầu.",
  yeuCau: "Với mỗi phần tử từ vị trí thứ hai trở đi, in hiệu lớn hơn trừ hiệu nhỏ hơn so với phần tử đầu tiên.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n4 1 7 4\n", output: "3 3 0", explain: "Dữ liệu vào là 4 , 4 1 7 4. Làm đúng quy tắc với dữ liệu đã cho thì được 3 3 0. Kết quả cần in là 3 3 0." },
    { input: "4\n2 9 2 5\n", output: "7 0 3", explain: "Dữ liệu vào là 4 , 2 9 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được 7 0 3. Kết quả cần in là 7 0 3." },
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
    i = 1;
    while ((i<n)) {
      if ((a[i]>=a[0])) {
        out.push(((a[i])-(a[0])));
      } else {
        out.push(((a[0])-(a[i])));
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
  dapAn: { python: "def solve(n, a):\n    out = []\n    i = 1\n    while i < n:\n        if a[i] >= a[0]:\n            out.append(a[i] - a[0])\n        else:\n            out.append(a[0] - a[i])\n        i = i + 1\n    return out\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "In trị tuyệt đối của hiệu với phần tử đầu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongcua",
  cat: "dayso",
  level: "tb",
  rank: 16,
  title: "TỔNG NHÂN VỊ TRÍ",
  tep: "TONGCUA",
  story: "Cô giáo kéo bảng ở bảo tàng Điêu khắc Chăm và gọi Na. lớp 5/2 im lặng để nghe cách cộng mỗi số nhân với vị trí. Vị trí đầu tiên tính là 1, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Nhân phần tử đầu với 1 phần tử sau với 2 rồi cộng hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 5 1 4 cho 2 nhân 1 5 nhân 2. Đưa ra tổng mỗi phần tử nhân với vị trí tính từ 1.",
  yeuCau: "Vị trí đầu tiên là 1. Nhân mỗi phần tử với vị trí của nó rồi cộng các tích lại.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n2 5 1 4\n", output: "31", explain: "Dữ liệu vào là 4 , 2 5 1 4. Làm đúng quy tắc với dữ liệu đã cho thì được 31. Kết quả cần in là 31." },
    { input: "4\n3 1 4 2\n", output: "25", explain: "Dữ liệu vào là 4 , 3 1 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 25. Kết quả cần in là 25." },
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
      s = ((s)+(((a[i])*(((i)+(1))))));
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i] * (i + 1)\n        i = i + 1\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng a[i] nhân i cộng 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "socap",
  cat: "dayso",
  level: "tb",
  rank: 17,
  title: "CẶP HƠN MỘT",
  tep: "SOCAP",
  story: "Sau tiết chào cờ, lớp 5/3 kéo ra bán đảo Sơn Trà. Dũng cầm phấn, bắt đầu đếm cặp số sau lớn hơn số trước. Hai số không cần đứng cạnh hôm nay, rồi cả nhóm đặt bút xuống nghe cô đọc nốt phần quy tắc còn lại cho thật đủ ý. Xét mọi cặp vị trí i đứng trước j nếu số ở j đúng bằng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 1 2 2 có bốn cặp vì mỗi số 1. Hãy tính số cặp i nhỏ hơn j mà phần tử j bằng phần tử i cộng 1.",
  yeuCau: "Đếm số cặp vị trí i nhỏ hơn j sao cho phần tử ở j bằng phần tử ở i cộng 1.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 50).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 15; 60% số test còn lại ứng với 3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 50.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 15", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 15} },
    { percent: 60, note: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 3, "nmax": 400, "amin": 1, "amax": 50} }
  ],
  examples: [
    { input: "4\n1 3 2 4\n", output: "2", explain: "Dữ liệu vào là 4 , 1 3 2 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n1 1 2 2\n", output: "4", explain: "Dữ liệu vào là 4 , 1 1 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
        if ((a[j]===((a[i])+(1)))) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 0\n    while i < n:\n        j = i + 1\n        while j < n:\n            if a[j] == a[i] + 1:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Thử mọi cặp, số sau đúng hơn số trước một đơn vị.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daitien",
  cat: "dayso",
  level: "tb",
  rank: 18,
  title: "ĐOẠN ĐẦU TĂNG",
  tep: "DAITIEN",
  story: "Thảo đến chân núi Ngũ Hành Sơn từ sớm, xếp sẵn đồ dùng. Khi tổ trực nhật vào đủ, cả nhóm đo đoạn tăng ở ngay đầu dãy. Gặp số không lớn hơn số trước, rồi cô mời cả tổ nhắc lại thành tiếng cho bạn nào ngồi xa vẫn nghe cho kịp. Đi từ số thứ hai còn tăng thì đếm tiếp hết tăng thì dừng, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 1 3 2 5 chỉ tăng được hai số đầu. Các bạn cần tìm độ dài đoạn tăng nghiêm ngặt tính từ đầu dãy.",
  yeuCau: "Tính đoạn dài nhất kể từ phần tử đầu tiên mà số sau luôn lớn hơn số ngay trước. In số phần tử của đoạn đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 16; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 16; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 16, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 3 2 5\n", output: "2", explain: "Dữ liệu vào là 4 , 1 3 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n2 4 7 1\n", output: "3", explain: "Dữ liệu vào là 4 , 2 4 7 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
    d = 1;
    i = 1;
    while ((i<n)) {
      if ((a[i]>a[((i)-(1))])) {
        d = ((d)+(1));
      } else {
        return d;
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
  dapAn: { python: "def solve(n, a):\n    d = 1\n    i = 1\n    while i < n:\n        if a[i] > a[i - 1]:\n            d = d + 1\n        else:\n            return d\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Đi tới chỗ đầu tiên không còn tăng rồi trả độ dài.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dembuoc",
  cat: "dayso",
  level: "nc",
  rank: 11,
  title: "BƯỚC TĂNG DẦN",
  tep: "DEMBUOC",
  story: "Trên bàn ở công viên 29 tháng 3 có một tờ giấy ghi quy tắc. Phúc đọc to cho đội sao đỏ rồi cùng tính tổng phải cộng thêm để dãy tăng. Chỉ được tăng các số phía sau, và không ai được bỏ sót một ý nhỏ. Đi từ trái sang phải nếu số sau chưa lớn hơn mốc trước thì nâng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 3 1 4 2 phải nâng 1 lên 4 nâng 4. Cô nhờ cả lớp xác định tổng các đơn vị cần cộng để dãy tăng chặt từ trái sang phải.",
  yeuCau: "Được cộng thêm vào các phần tử. Tính tổng nhỏ nhất cần cộng để mỗi phần tử lớn hơn phần tử đứng ngay trước nó sau khi đã chỉnh.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n3 1 4 2\n", output: "8", explain: "Dữ liệu vào là 4 , 3 1 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 8. Kết quả cần in là 8." },
    { input: "4\n5 3 6 6\n", output: "6", explain: "Dữ liệu vào là 4 , 5 3 6 6. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let prev = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 1;
    prev = a[0];
    while ((i<n)) {
      if ((a[i]>prev)) {
        prev = a[i];
      } else {
        prev = ((prev)+(1));
        d = ((d)+(((prev)-(a[i]))));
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 1\n    prev = a[0]\n    while i < n:\n        if a[i] > prev:\n            prev = a[i]\n        else:\n            prev = prev + 1\n            d = d + (prev - a[i])\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Giữ mốc tăng dần, cộng phần thiếu của từng số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "prefixmax",
  cat: "dayso",
  level: "nc",
  rank: 12,
  title: "LỚN NHẤT DỒN",
  tep: "PREFIXMAX",
  story: "Buổi sinh hoạt ở nhà thiếu nhi quận vừa kết thúc. câu lạc bộ tin học ở lại, nhờ Giang ghi số lớn nhất từ đầu dãy tới. Ở mỗi vị trí hôm nay của lớp, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đi từ trái sang phải nhớ số lớn nhất đã gặp và ghi số đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 2 1 4 3 cho dãy dồn 2 2 4 4. In ra số lớn nhất trên đoạn từ đầu dãy đến từng vị trí.",
  yeuCau: "Với mỗi vị trí, in số lớn nhất trong các phần tử từ đầu dãy đến vị trí đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n2 1 4 3\n", output: "2 2 4 4", explain: "Dữ liệu vào là 4 , 2 1 4 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2 2 4 4. Kết quả cần in là 2 2 4 4." },
    { input: "4\n3 5 5 1\n", output: "3 5 5 5", explain: "Dữ liệu vào là 4 , 3 5 5 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3 5 5 5. Kết quả cần in là 3 5 5 5." },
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
  let hi = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    out = [];
    hi = 0;
    i = 0;
    while ((i<n)) {
      if ((a[i]>hi)) {
        hi = a[i];
      }
      out.push(hi);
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
  dapAn: { python: "def solve(n, a):\n    out = []\n    hi = 0\n    i = 0\n    while i < n:\n        if a[i] > hi:\n            hi = a[i]\n        out.append(hi)\n        i = i + 1\n    return out\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Vừa đi vừa cập nhật giá trị lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bouam",
  cat: "xau",
  level: "de",
  rank: 16,
  title: "BỎ NGUYÊN ÂM",
  tep: "BOUAM",
  story: "Gió nhẹ ngoài câu lạc bộ cờ vua. Hiếu trải các mảnh giấy xuống đất và lớp 3/1 cùng bỏ các nguyên âm a e i o. Chữ y không tính là nguyên âm, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đọc từ trái sang phải gặp a e i o hoặc u thì bỏ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu cat bỏ a còn ct xâu book bỏ hai chữ o. Giúp Hiếu tìm xâu sau khi bỏ nguyên âm.",
  yeuCau: "Xóa mọi chữ a, e, i, o, u trong xâu. Giữ nguyên thứ tự các chữ còn lại và in xâu mới.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 1000).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 1000.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 1000.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 1000", limit: {"lmin": 2, "lmax": 1000} }
  ],
  examples: [
    { input: "cat\n", output: "ct", explain: "Dữ liệu vào là cat. Làm đúng quy tắc với dữ liệu đã cho thì được ct. Kết quả cần in là ct." },
    { input: "book\n", output: "bk", explain: "Dữ liệu vào là book. Làm đúng quy tắc với dữ liệu đã cho thì được bk. Kết quả cần in là bk." },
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
      if ((((c==="a")) || ((c==="e")) || ((c==="i")) || ((c==="o")) || ((c==="u")))) {
        t = ((t)+(""));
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
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        c = s[i]\n        if c == 'a' or c == 'e' or c == 'i' or (c == 'o') or (c == 'u'):\n            t = t + ''\n        else:\n            t = t + c\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Ghép lại các chữ không thuộc a e i o u.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "saum",
  cat: "xau",
  level: "de",
  rank: 17,
  title: "SAU CHỮ M",
  tep: "SAUM",
  story: "Trong phòng âm nhạc, tiếng cười còn vang. Ly vỗ tay ra hiệu, lớp 3/4 bắt đầu đếm chữ đứng sau chữ m trong bảng. Các chữ n hôm nay của lớp, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. So từng chữ với chữ m chữ nào đứng sau m trong bảng chữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu book có hai chữ o xâu school có s và hai. Cho biết số chữ đứng sau m.",
  yeuCau: "Đếm số chữ trong xâu đứng sau chữ m trong bảng chữ cái, nghĩa là từ n đến z.",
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
    { input: "book\n", output: "2", explain: "Dữ liệu vào là book. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let moc = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    moc = ("m").charCodeAt(0);
    while ((i<(s).length)) {
      if (((s[i]).charCodeAt(0)>moc)) {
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
  dapAn: { python: "def solve(s):\n    d = 0\n    i = 0\n    moc = ord('m')\n    while i < len(s):\n        if ord(s[i]) > moc:\n            d = d + 1\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Đếm chữ có mã lớn hơn mã của m.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lapchan",
  cat: "xau",
  level: "de",
  rank: 18,
  title: "LẶP CHỮ VỊ TRÍ CHẴN",
  tep: "LAPCHAN",
  story: "Thầy tổng phụ trách ghé xưởng gấp giấy đúng lúc lớp 4/2 đang rối. Thầy nhờ Sơn viết lại xâu và lặp thêm chữ ở. Vị trí tính từ 0 hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Chép từng chữ theo thứ tự nếu vị trí tính từ 0 là số lẻ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ xâu cat thành caat vì chữ a đứng ở vị trí 1. Viết kết quả của xâu sau khi lặp các chữ ở vị trí lẻ tính từ 0.",
  yeuCau: "Chép xâu từ trái sang phải. Chữ đứng ở vị trí lẻ, nếu đánh số từ 0, được chép thêm một lần ngay sau nó.",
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
    { input: "cat\n", output: "caat", explain: "Dữ liệu vào là cat. Làm đúng quy tắc với dữ liệu đã cho thì được caat. Kết quả cần in là caat." },
    { input: "book\n", output: "boookk", explain: "Dữ liệu vào là book. Làm đúng quy tắc với dữ liệu đã cho thì được boookk. Kết quả cần in là boookk." },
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
      t = ((t)+(s[i]));
      if ((((i)%(2))===1)) {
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
  dapAn: { python: "def solve(s):\n    t = ''\n    i = 0\n    while i < len(s):\n        t = t + s[i]\n        if i % 2 == 1:\n            t = t + s[i]\n        i = i + 1\n    return t\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return \"\"\n\ns = input().strip()\nprint(solve(s))",
  idea: "Thêm một bản sao của chữ ở chỉ số lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "namtrong",
  cat: "xau",
  level: "tb",
  rank: 16,
  title: "XÂU NẰM TRONG",
  tep: "NAMTRONG",
  story: "Cuối buổi ở vườn cây của trường, lớp 4/5 còn một việc chưa xong. Trâm ngồi xuống và xem một xâu có nằm liền trong xâu. Các chữ phải đứng liền nhau hôm nay, nên thầy cho thêm một phút yên lặng để mỗi bạn tự nhẩm lại quy tắc vừa được nghe. Trượt xâu ngắn trên xâu dài nếu có một chỗ mọi chữ đều khớp, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ nan nằm trong banana còn col không nằm trong school. Tìm giúp tổ YES nếu t là một đoạn liền của s, NO nếu không.",
  yeuCau: "In YES nếu có thể tìm thấy t là một đoạn các chữ đứng liền nhau trong s. Ngược lại in NO.",
  inputSpec: "Dòng 1 ghi xâu thứ nhất — xâu lớn (độ dài từ 2 đến 400). Dòng 2 ghi xâu thứ hai — xâu cần tìm (độ dài từ 2 đến 20).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "xâu thứ nhất dài 2 đến 400; xâu thứ hai dài 2 đến 20.",
  rangBuoc: "Có 40% số test ứng với xâu thứ nhất dài 2 đến 12; xâu thứ hai dài 2 đến 6; 60% số test còn lại ứng với xâu thứ nhất dài 2 đến 400; xâu thứ hai dài 2 đến 20.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "xâu thứ nhất dài 2 đến 12; xâu thứ hai dài 2 đến 6", limit: {"lmin": 2, "lmax": 12, "l2min": 2, "l2max": 6} },
    { percent: 60, note: "xâu thứ nhất dài 2 đến 400; xâu thứ hai dài 2 đến 20", limit: {"lmin": 2, "lmax": 400, "l2min": 2, "l2max": 20} }
  ],
  examples: [
    { input: "banana\nnan\n", output: "YES", explain: "Dữ liệu vào là banana , nan. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "school\ncol\n", output: "NO", explain: "Dữ liệu vào là school , col. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let i = 0;
  let j = 0;
  let khop = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    n = (s).length;
    m = (t).length;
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
  return [{ s: "a".repeat(limit.lmin), t: "a".repeat(limit.l2min) }, { s: "a".repeat(limit.lmax), t: "a".repeat(limit.l2max) }];
},
  dapAn: { python: "def solve(s, t):\n    n = len(s)\n    m = len(t)\n    i = 0\n    while i + m <= n:\n        j = 0\n        khop = 1\n        while j < m:\n            if s[i + j] != t[j]:\n                khop = 0\n            j = j + 1\n        if khop == 1:\n            return True\n        i = i + 1\n    return False\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s, t):\n    return False\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Thử từng vị trí bắt đầu và so từng chữ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "mahoa",
  cat: "xau",
  level: "tb",
  rank: 17,
  title: "DỊCH CHỮ",
  tep: "MAHOA",
  story: "lớp 5/1 tổ chức trò chơi nhỏ tại ao cá phía sau. Phần của cô Hoa là dịch mỗi chữ đi k bước trong bảng. Sau chữ z thì quay về chữ a, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Đưa mỗi chữ tiến k bước trong vòng a đến z hết z thì quay, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ cat dịch 2 bước thành ecv. Báo lại cho cô xâu sau khi dịch mỗi chữ k bước.",
  yeuCau: "Dịch mỗi chữ trong s đi k vị trí về phía sau trong bảng chữ a đến z. Qua z thì quay lại a. In xâu mới.",
  inputSpec: "Dòng 1 ghi một xâu — xâu chữ thường (độ dài từ 2 đến 800). Dòng 2 ghi số nguyên k — số bước dịch (1 ≤ k ≤ 25).",
  outputSpec: "In ra một xâu là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 800; 1 ≤ k ≤ 25.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 1 ≤ k ≤ 10; 60% số test còn lại ứng với độ dài xâu từ 2 đến 800; 1 ≤ k ≤ 25.",
  kieu: "xau",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12; 1 ≤ k ≤ 10", limit: {"lmin": 2, "lmax": 12, "kmin": 1, "kmax": 10} },
    { percent: 60, note: "độ dài xâu từ 2 đến 800; 1 ≤ k ≤ 25", limit: {"lmin": 2, "lmax": 800, "kmin": 1, "kmax": 25} }
  ],
  examples: [
    { input: "cat\n2\n", output: "ecv", explain: "Dữ liệu vào là cat , 2. Làm đúng quy tắc với dữ liệu đã cho thì được ecv. Kết quả cần in là ecv." },
    { input: "book\n3\n", output: "errn", explain: "Dữ liệu vào là book , 3. Làm đúng quy tắc với dữ liệu đã cho thì được errn. Kết quả cần in là errn." },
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
  let c = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    t = "";
    i = 0;
    while ((i<(s).length)) {
      c = (((s[i]).charCodeAt(0))-(("a").charCodeAt(0)));
      c = ((((c)+(k)))%(26));
      t = ((t)+(String.fromCharCode(((c)+(("a").charCodeAt(0))))));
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
  dapAn: { python: "def solve(s, k):\n    t = ''\n    i = 0\n    while i < len(s):\n        c = ord(s[i]) - ord('a')\n        c = (c + k) % 26\n        t = t + chr(c + ord('a'))\n        i = i + 1\n    return t\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))" },
  starter: "def solve(s, k):\n    return \"\"\n\ns = input().strip()\nk = int(input())\nprint(solve(s, k))",
  idea: "Cộng mã chữ với k rồi quay vòng 26 chữ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bangdao",
  cat: "xau",
  level: "tb",
  rank: 18,
  title: "NGƯỢC NHAU",
  tep: "BANGDAO",
  story: "Một hộp đồ được chuyển tới khu trại hè. thầy Nam mở nắp, mời lớp 5/2 cùng xem xâu sau có phải xâu trước viết. Hai xâu phải cùng độ dài và từng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Nếu hai xâu khác độ dài thì in NO cùng độ dài thì so chữ, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ cat ngược thành tac nên in YES book ngược không phải okob. Lập kết quả cho YES nếu t là s viết ngược, NO nếu không.",
  yeuCau: "In YES nếu t đúng là s đọc từ phải sang trái. Ngược lại in NO.",
  inputSpec: "Dòng 1 ghi xâu thứ nhất — xâu thứ nhất (độ dài từ 2 đến 1000). Dòng 2 ghi xâu thứ hai — xâu thứ hai (độ dài từ 2 đến 1000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "xâu thứ nhất dài 2 đến 1000; xâu thứ hai dài 2 đến 1000.",
  rangBuoc: "Có 40% số test ứng với xâu thứ nhất dài 2 đến 12; xâu thứ hai dài 2 đến 12; 60% số test còn lại ứng với xâu thứ nhất dài 2 đến 1000; xâu thứ hai dài 2 đến 1000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "xâu thứ nhất dài 2 đến 12; xâu thứ hai dài 2 đến 12", limit: {"lmin": 2, "lmax": 12, "l2min": 2, "l2max": 12} },
    { percent: 60, note: "xâu thứ nhất dài 2 đến 1000; xâu thứ hai dài 2 đến 1000", limit: {"lmin": 2, "lmax": 1000, "l2min": 2, "l2max": 1000} }
  ],
  examples: [
    { input: "cat\ntac\n", output: "YES", explain: "Dữ liệu vào là cat , tac. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "book\nokob\n", output: "NO", explain: "Dữ liệu vào là book , okob. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    if (((s).length!==(t).length)) {
      return false;
    }
    i = 0;
    while ((i<(s).length)) {
      if ((s[i]!==t[(((((t).length)-(1)))-(i))])) {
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
  return [{ s: "a".repeat(limit.lmin), t: "a".repeat(limit.l2min) }, { s: "a".repeat(limit.lmax), t: "a".repeat(limit.l2max) }];
},
  dapAn: { python: "def solve(s, t):\n    if len(s) != len(t):\n        return False\n    i = 0\n    while i < len(s):\n        if s[i] != t[len(t) - 1 - i]:\n            return False\n        i = i + 1\n    return True\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s, t):\n    return False\n\ns = input().strip()\nt = input().strip()\nket = solve(s, t)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So từng chữ của s với chữ đối xứng của t.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "daihau",
  cat: "xau",
  level: "nc",
  rank: 11,
  title: "ĐOẠN KHÔNG TRÙNG CHỮ",
  tep: "DAIHAU",
  story: "Trên sân khấu xe buýt đưa đón, lớp 5/3 đang tập một tiết mục. cô Lan phụ trách tìm đoạn liền dài nhất không có chữ. Đoạn phải gồm các chữ đứng cạnh nhau, và cả tổ nhất trí làm đúng thứ tự đã nghe chứ không được đảo các bước. Thử từng đoạn liền dừng khi gặp chữ đã có trong đoạn nhớ độ dài, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ banana có đoạn ban dài 3 school có đoạn scho dài 4. Xác định giúp các bạn độ dài đoạn liền dài nhất mà các chữ đôi một khác nhau.",
  yeuCau: "Tìm độ dài lớn nhất của một đoạn chữ đứng liền nhau trong đó không có chữ nào lặp lại.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 30).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 2 đến 30.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 8; 60% số test còn lại ứng với độ dài xâu từ 2 đến 30.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 8", limit: {"lmin": 2, "lmax": 8} },
    { percent: 60, note: "độ dài xâu từ 2 đến 30", limit: {"lmin": 2, "lmax": 30} }
  ],
  examples: [
    { input: "banana\n", output: "3", explain: "Dữ liệu vào là banana. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
  let n = 0;
  let best = 0;
  let i = 0;
  let j = 0;
  let k = 0;
  let trung = 0;
  let dai = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    n = (s).length;
    best = 1;
    i = 0;
    while ((i<n)) {
      j = i;
      while ((j<n)) {
        k = i;
        trung = 0;
        while ((k<j)) {
          if ((s[k]===s[j])) {
            trung = 1;
          }
          k = ((k)+(1));
        }
        if ((trung===1)) {
          j = n;
        } else {
          dai = ((((j)-(i)))+(1));
          if ((dai>best)) {
            best = dai;
          }
          j = ((j)+(1));
        }
      }
      i = ((i)+(1));
    }
    return best;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    n = len(s)\n    best = 1\n    i = 0\n    while i < n:\n        j = i\n        while j < n:\n            k = i\n            trung = 0\n            while k < j:\n                if s[k] == s[j]:\n                    trung = 1\n                k = k + 1\n            if trung == 1:\n                j = n\n            else:\n                dai = j - i + 1\n                if dai > best:\n                    best = dai\n                j = j + 1\n        i = i + 1\n    return best\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Kéo dài từng đoạn cho đến khi gặp chữ đã xuất hiện.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bienxau",
  cat: "xau",
  level: "nc",
  rank: 12,
  title: "ĐẦU CUỐI TRÙNG",
  tep: "BIENXAU",
  story: "Mưa lất phất ngoài cửa, tổ trực nhật ở lại phòng tập nấu ăn. bác Tư đề nghị cả lớp tìm đoạn đầu dài nhất cũng là đoạn. Đoạn đó không được lấy cả xâu, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Tìm đoạn dài nhất ở đầu xâu mà cũng đúng bằng đoạn cùng độ dài, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ abab có ab ở đầu và ab ở cuối nên độ dài. Đưa ra độ dài tiền tố dài nhất cũng là hậu tố, không lấy cả xâu.",
  yeuCau: "Tìm độ dài lớn nhất của một đoạn đầu xâu, ngắn hơn cả xâu, sao cho đoạn đó cũng đúng bằng đoạn cuối xâu.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 3 đến 200).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "độ dài xâu từ 3 đến 200.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 3 đến 12; 60% số test còn lại ứng với độ dài xâu từ 3 đến 200.",
  kieu: "so",
  subs: [
    { percent: 40, note: "độ dài xâu từ 3 đến 12", limit: {"lmin": 3, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 3 đến 200", limit: {"lmin": 3, "lmax": 200} }
  ],
  examples: [
    { input: "abab\n", output: "2", explain: "Dữ liệu vào là abab. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let n = 0;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    n = (s).length;
    d = 0;
    i = 1;
    while ((i<n)) {
      if ((s[i]===s[d])) {
        d = ((d)+(1));
      } else if ((d>0)) {
        d = ((d)-(1));
        i = ((i)-(1));
      } else {
        d = 0;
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
  dapAn: { python: "def solve(s):\n    n = len(s)\n    d = 0\n    i = 1\n    while i < n:\n        if s[i] == s[d]:\n            d = d + 1\n        elif d > 0:\n            d = d - 1\n            i = i - 1\n        else:\n            d = 0\n        i = i + 1\n    return d\n\ns = input().strip()\nprint(solve(s))" },
  starter: "def solve(s):\n    return 0\n\ns = input().strip()\nprint(solve(s))",
  idea: "Dò chữ kế và lùi khi lệch, như bảng biên của xâu.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongbpchan",
  cat: "dem",
  level: "de",
  rank: 16,
  title: "BÌNH PHƯƠNG SỐ CHẴN",
  tep: "TONGBPCHAN",
  story: "Chiều thứ sáu, hội chợ sách đông hơn thường lệ. chú Hải cùng đội sao đỏ đang cộng bình phương các số chẵn không vượt. Số lẻ bị bỏ qua hôm nay, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Với mỗi số chẵn từ 2 đến n nhân số đó với chính nó, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ đến 8 thì cộng 4 16 36 và 64. Hãy tính tổng bình phương các số chẵn từ 1 đến n.",
  yeuCau: "Cộng bình phương của mọi số chẵn từ 1 đến n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — cận trên (4 ≤ n ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 40; 60% số test còn lại ứng với 4 ≤ n ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 40", limit: {"nmin": 4, "nmax": 40} },
    { percent: 60, note: "4 ≤ n ≤ 100000", limit: {"nmin": 4, "nmax": 100000} }
  ],
  examples: [
    { input: "8\n", output: "120", explain: "Dữ liệu vào là 8. Làm đúng quy tắc với dữ liệu đã cho thì được 120. Kết quả cần in là 120." },
    { input: "10\n", output: "220", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 220. Kết quả cần in là 220." },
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        if i % 2 == 0:\n            s = s + i * i\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Với i chẵn thì cộng i nhân i.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "tongchu",
  cat: "dem",
  level: "de",
  rank: 17,
  title: "TỔNG CHỮ TỪ MỘT",
  tep: "TONGCHU",
  story: "Nhân dịp buổi tổng kết tháng, câu lạc bộ tin học nhận một việc ở sân hội khỏe. Bạn bà Năm xung phong cộng mọi chữ số của các số. Mỗi số được tách thành từng chữ số, nên cô dừng hẳn việc khác và chỉ tập trung vào đúng quy tắc của bài này. Với từng số từ 1 đến n tách các chữ số của số đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 1 đến 12 riêng 10 11 và 12 góp thêm 1. Các bạn cần tìm tổng mọi chữ số của các số từ 1 đến n.",
  yeuCau: "Tính tổng tất cả các chữ số của mọi số nguyên từ 1 đến n.",
  inputSpec: "Dòng duy nhất ghi số nguyên n — cận trên (5 ≤ n ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "5 ≤ n ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 5 ≤ n ≤ 40; 60% số test còn lại ứng với 5 ≤ n ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "5 ≤ n ≤ 40", limit: {"nmin": 5, "nmax": 40} },
    { percent: 60, note: "5 ≤ n ≤ 1000000", limit: {"nmin": 5, "nmax": 1000000} }
  ],
  examples: [
    { input: "12\n", output: "51", explain: "Dữ liệu vào là 12. Làm đúng quy tắc với dữ liệu đã cho thì được 51. Kết quả cần in là 51." },
    { input: "20\n", output: "102", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 102. Kết quả cần in là 102." },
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
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 1;
    while ((i<=n)) {
      x = i;
      while ((x>0)) {
        s = ((s)+(((x)%(10))));
        x = Math.floor((x)/(10));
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
  dapAn: { python: "def solve(n):\n    s = 0\n    i = 1\n    while i <= n:\n        x = i\n        while x > 0:\n            s = s + x % 10\n            x = x // 10\n        i = i + 1\n    return s\n\nn = int(input())\nprint(solve(n))" },
  starter: "def solve(n):\n    return 0\n\nn = int(input())\nprint(solve(n))",
  idea: "Với mỗi số, cộng lần lượt từng chữ số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capsai",
  cat: "dem",
  level: "de",
  rank: 18,
  title: "CẶP KHÁC CHẴN LẺ",
  tep: "CAPSAI",
  story: "Sáng nay lễ khai giảng thoang thoảng mùi giấy mới. ông Bình mở vở, cùng lớp 3/1 đếm cặp liền có một số chẵn. Chỉ xét hai số đứng cạnh nhau, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Với mỗi cặp đứng cạnh nếu một số chẵn và số kia lẻ thì đếm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 4 7 8 có ba chỗ đổi chẵn lẻ. Cô nhờ cả lớp xác định số cặp phần tử liền nhau khác tính chẵn lẻ.",
  yeuCau: "Đếm số vị trí mà hai phần tử đứng cạnh nhau có một số chẵn và một số lẻ.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n1 2 4 7 8\n", output: "3", explain: "Dữ liệu vào là 5 , 1 2 4 7 8. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "5\n2 2 3 5 6\n", output: "2", explain: "Dữ liệu vào là 5 , 2 2 3 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
      if ((((a[i])%(2))!==((a[((i)-(1))])%(2)))) {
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
  dapAn: { python: "def solve(n, a):\n    d = 0\n    i = 1\n    while i < n:\n        if a[i] % 2 != a[i - 1] % 2:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "So phần dư khi chia 2 của hai số kề nhau.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "gaphai",
  cat: "dem",
  level: "tb",
  rank: 16,
  title: "GẶP NHIỀU VÀ SỐ LẦN",
  tep: "GAPHAI",
  story: "Cô giáo kéo bảng ở đêm Trung thu xóm và gọi cô Yến. lớp 3/4 im lặng để nghe cách tìm số xuất hiện nhiều nhất và số. Nếu hòa thì giữ số gặp trước, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đếm số lần xuất hiện của từng phần tử chọn phần tử có số lần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 1 2 thì số 1 xuất hiện 2 lần. In ra giá trị xuất hiện nhiều nhất và số lần xuất hiện của nó.",
  yeuCau: "Tìm giá trị xuất hiện nhiều lần nhất. Nếu nhiều giá trị cùng số lần thì lấy giá trị gặp trước. In giá trị đó và số lần.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 400). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 50).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 50.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 12; 60% số test còn lại ứng với 3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 50.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 12", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 12} },
    { percent: 60, note: "3 ≤ n ≤ 400; 1 ≤ mỗi số ≤ 50", limit: {"nmin": 3, "nmax": 400, "amin": 1, "amax": 50} }
  ],
  examples: [
    { input: "4\n1 3 1 2\n", output: "1 2", explain: "Dữ liệu vào là 4 , 1 3 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 1 2. Kết quả cần in là 1 2." },
    { input: "5\n4 4 5 4 6\n", output: "4 3", explain: "Dữ liệu vào là 5 , 4 4 5 4 6. Làm đúng quy tắc với dữ liệu đã cho thì được 4 3. Kết quả cần in là 4 3." },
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
  let lan = 0;
  let i = 0;
  let d = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    best = a[0];
    lan = 0;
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
      if ((d>lan)) {
        lan = d;
        best = a[i];
      }
      i = ((i)+(1));
    }
    return [best,lan];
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
  dapAn: { python: "def solve(n, a):\n    best = a[0]\n    lan = 0\n    i = 0\n    while i < n:\n        d = 0\n        j = 0\n        while j < n:\n            if a[j] == a[i]:\n                d = d + 1\n            j = j + 1\n        if d > lan:\n            lan = d\n            best = a[i]\n        i = i + 1\n    return (best, lan)\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Đếm tần suất từng vị trí và giữ mốc lớn hơn.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demcaple",
  cat: "dem",
  level: "tb",
  rank: 17,
  title: "CẶP CHẴN LẺ",
  tep: "DEMCAPLE",
  story: "Sau tiết chào cờ, lớp 4/2 kéo ra nhà văn hóa phường. Minh cầm phấn, bắt đầu đếm cặp một số chẵn và một số. Hai số trong cặp không cần đứng cạnh, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đếm số phần tử chẵn và số phần tử lẻ nhân hai số đếm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 4 7 có hai số lẻ và hai số. Giúp Minh tìm số cặp gồm một phần tử chẵn và một phần tử lẻ.",
  yeuCau: "Đếm số cách chọn một phần tử chẵn và một phần tử lẻ trong dãy. Thứ tự chọn không tính.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 2 4 7\n", output: "4", explain: "Dữ liệu vào là 4 , 1 2 4 7. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "5\n2 2 3 5 6\n", output: "6", explain: "Dữ liệu vào là 5 , 2 2 3 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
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
  let chan = 0;
  let le = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    chan = 0;
    le = 0;
    i = 0;
    while ((i<n)) {
      if ((((a[i])%(2))===0)) {
        chan = ((chan)+(1));
      } else {
        le = ((le)+(1));
      }
      i = ((i)+(1));
    }
    return ((chan)*(le));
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
  dapAn: { python: "def solve(n, a):\n    chan = 0\n    le = 0\n    i = 0\n    while i < n:\n        if a[i] % 2 == 0:\n            chan = chan + 1\n        else:\n            le = le + 1\n        i = i + 1\n    return chan * le\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Nhân số phần tử chẵn với số phần tử lẻ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bangtan",
  cat: "dem",
  level: "tb",
  rank: 18,
  title: "TẦN SUẤT ĐỀU",
  tep: "BANGTAN",
  story: "Lan đến hiệu sách trên đường Hà Huy Tập từ sớm, xếp sẵn đồ dùng. Khi lớp 4/5 vào đủ, cả nhóm xem mọi giá trị có cùng số lần. Mỗi giá trị khác nhau trong dãy phải, và các bạn chép quy tắc vào mép vở trước khi cầm bút tính thử một phép nhỏ. Đếm số lần của từng giá trị nếu mọi giá trị có cùng một số, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 1 2 thì cả 1 và 2 đều xuất. Cho biết YES nếu mọi giá trị xuất hiện cùng số lần, NO nếu không.",
  yeuCau: "In YES nếu mọi giá trị khác nhau trong dãy xuất hiện đúng cùng một số lần. Ngược lại in NO.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 8; 60% số test còn lại ứng với 3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 20.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 8", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 8} },
    { percent: 60, note: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 300, "amin": 1, "amax": 20} }
  ],
  examples: [
    { input: "4\n1 2 1 2\n", output: "YES", explain: "Dữ liệu vào là 4 , 1 2 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "4\n1 1 1 2\n", output: "NO", explain: "Dữ liệu vào là 4 , 1 1 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let moc = 0;
  let d = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    moc = 0;
    while ((i<n)) {
      d = 0;
      j = 0;
      while ((j<n)) {
        if ((a[j]===a[i])) {
          d = ((d)+(1));
        }
        j = ((j)+(1));
      }
      if ((moc===0)) {
        moc = d;
      } else if ((d!==moc)) {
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
  dapAn: { python: "def solve(n, a):\n    i = 0\n    moc = 0\n    while i < n:\n        d = 0\n        j = 0\n        while j < n:\n            if a[j] == a[i]:\n                d = d + 1\n            j = j + 1\n        if moc == 0:\n            moc = d\n        elif d != moc:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So số lần xuất hiện của từng phần tử.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cuaso",
  cat: "dem",
  level: "nc",
  rank: 11,
  title: "CỬA SỔ ĐẬM",
  tep: "CUASO",
  story: "Trên bàn ở tiệm bánh gần trường có một tờ giấy ghi quy tắc. Hà đọc to cho lớp 5/1 rồi cùng tìm đoạn k số liền có tổng lớn. Đoạn phải đúng k phần tử đứng cạnh, nên cô yêu cầu mỗi bạn nói lại một ý chính bằng lời của chính mình. Tính tổng từng đoạn k số liền nhau giữ tổng lớn nhất, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 2 1 4 3 5 1 với k bằng 3. Viết kết quả của tổng lớn nhất của một đoạn đúng k phần tử liền nhau.",
  yeuCau: "Tìm tổng lớn nhất của một đoạn gồm đúng k phần tử đứng liền nhau.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (5 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — độ dài cửa sổ (2 ≤ k ≤ 5). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "5 ≤ n ≤ 100000; 2 ≤ k ≤ 5; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 5 ≤ n ≤ 12; 2 ≤ k ≤ 4; 1 ≤ mỗi số ≤ 15; 60% số test còn lại ứng với 5 ≤ n ≤ 100000; 2 ≤ k ≤ 5; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "5 ≤ n ≤ 12; 2 ≤ k ≤ 4; 1 ≤ mỗi số ≤ 15", limit: {"nmin": 5, "nmax": 12, "kmin": 2, "kmax": 4, "amin": 1, "amax": 15} },
    { percent: 60, note: "5 ≤ n ≤ 100000; 2 ≤ k ≤ 5; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 5, "nmax": 100000, "kmin": 2, "kmax": 5, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "6\n3\n2 1 4 3 5 1\n", output: "12", explain: "Dữ liệu vào là 6 , 3 , 2 1 4 3 5 1. Làm đúng quy tắc với dữ liệu đã cho thì được 12. Kết quả cần in là 12." },
    { input: "7\n4\n1 3 2 6 1 4 2\n", output: "13", explain: "Dữ liệu vào là 7 , 4 , 1 3 2 6 1 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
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
  let best = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<k)) {
      s = ((s)+(a[i]));
      i = ((i)+(1));
    }
    best = s;
    while ((i<n)) {
      s = ((((s)+(a[i])))-(a[((i)-(k))]));
      if ((s>best)) {
        best = s;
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
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    s = 0\n    i = 0\n    while i < k:\n        s = s + a[i]\n        i = i + 1\n    best = s\n    while i < n:\n        s = s + a[i] - a[i - k]\n        if s > best:\n            best = s\n        i = i + 1\n    return best\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Trượt đoạn dài k và giữ tổng lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "moddon",
  cat: "dem",
  level: "nc",
  rank: 12,
  title: "TỔNG DỒN CHIA",
  tep: "MODDON",
  story: "Buổi sinh hoạt ở bưu điện nhỏ vừa kết thúc. lớp 5/2 ở lại, nhờ Khoa ghi số dư của tổng dồn khi chia. Tổng dồn tại một vị trí là tổng, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Đi từ trái sang phải cộng dần mỗi lần lấy tổng hiện tại chia, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ dãy 2 1 4 3 chia dư cho 5 lần lượt. Tìm giúp tổ các số dư của tổng dồn khi chia cho k.",
  yeuCau: "Với mỗi vị trí, tính tổng các phần tử từ đầu dãy đến vị trí đó, rồi in số dư khi chia tổng ấy cho k.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số chia (2 ≤ k ≤ 20). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "3 ≤ n ≤ 100000; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 2 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 2 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 12, "kmin": 2, "kmax": 8, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 2 ≤ k ≤ 20; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "kmin": 2, "kmax": 20, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n5\n2 1 4 3\n", output: "2 3 2 0", explain: "Dữ liệu vào là 4 , 5 , 2 1 4 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2 3 2 0. Kết quả cần in là 2 3 2 0." },
    { input: "4\n4\n3 3 1 2\n", output: "3 2 3 1", explain: "Dữ liệu vào là 4 , 4 , 3 3 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 3 2 3 1. Kết quả cần in là 3 2 3 1." },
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
  let s = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    out = [];
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      out.push(((s)%(k)));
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
  return [{ n: limit.nmin, k: limit.kmin, a: lo }, { n: limit.nmax, k: limit.kmax, a: hi }];
},
  dapAn: { python: "def solve(n, k, a):\n    out = []\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i]\n        out.append(s % k)\n        i = i + 1\n    return out\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)" },
  starter: "def solve(n, k, a):\n    return [0]\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nket = solve(n, k, a)\nprint(*ket)",
  idea: "Cộng dồn và lấy dư cho k tại mỗi vị trí.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "denpin",
  cat: "mophong",
  level: "de",
  rank: 16,
  title: "PIN HAO DẦN",
  tep: "DENPIN",
  story: "Gió nhẹ ngoài phòng y tế học đường. My trải các mảnh giấy xuống đất và lớp 5/3 cùng đếm số giờ đến khi pin về 0. Mỗi giờ pin giảm 1 hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Mỗi giờ trừ 1 pin rồi tăng số giờ nếu số giờ chia hết, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ pin 5 cứ 3 giờ được sạc 1 hết pin sau 7. Báo lại cho cô số giờ cho đến khi pin về 0.",
  yeuCau: "Pin ban đầu là k. Mỗi giờ pin giảm 1. Ngay sau giờ có số chia hết cho m, pin tăng thêm 1. Tính giờ thứ mấy thì pin về 0.",
  inputSpec: "Dòng 1 ghi số nguyên k — lượng pin ban đầu (2 ≤ k ≤ 5000). Dòng 2 ghi số nguyên m — chu kỳ được sạc thêm (2 ≤ m ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "2 ≤ k ≤ 5000; 2 ≤ m ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ k ≤ 30; 2 ≤ m ≤ 8; 60% số test còn lại ứng với 2 ≤ k ≤ 5000; 2 ≤ m ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "2 ≤ k ≤ 30; 2 ≤ m ≤ 8", limit: {"kmin": 2, "kmax": 30, "mmin": 2, "mmax": 8} },
    { percent: 60, note: "2 ≤ k ≤ 5000; 2 ≤ m ≤ 20", limit: {"kmin": 2, "kmax": 5000, "mmin": 2, "mmax": 20} }
  ],
  examples: [
    { input: "5\n3\n", output: "7", explain: "Dữ liệu vào là 5 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 7. Kết quả cần in là 7." },
    { input: "8\n3\n", output: "11", explain: "Dữ liệu vào là 8 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 11. Kết quả cần in là 11." },
  ],
  gen: function (rng, limit) {
  return {
    k: rng.int(limit.kmin, limit.kmax),
    m: rng.int(limit.mmin, limit.mmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.k, limit.kmin, limit.kmax) && SoanDe.soNguyen(obj.m, limit.mmin, limit.mmax);
},
  format: function (obj) {
  return String(obj.k) + "\n" + String(obj.m);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    k: parseInt(lines[0], 10),
    m: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const k = o.k;
  const m = o.m;
  let pin = 0;
  let gio = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    pin = k;
    gio = 0;
    while ((pin>0)) {
      pin = ((pin)-(1));
      gio = ((gio)+(1));
      if ((((gio)%(m))===0)) {
        pin = ((pin)+(1));
      }
      if ((gio>((k)*(m)))) {
        return gio;
      }
    }
    return gio;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ k: limit.kmin, m: limit.mmin }, { k: limit.kmax, m: limit.mmax }];
},
  dapAn: { python: "def solve(k, m):\n    pin = k\n    gio = 0\n    while pin > 0:\n        pin = pin - 1\n        gio = gio + 1\n        if gio % m == 0:\n            pin = pin + 1\n        if gio > k * m:\n            return gio\n    return gio\n\nk = int(input())\nm = int(input())\nprint(solve(k, m))" },
  starter: "def solve(k, m):\n    return 0\n\nk = int(input())\nm = int(input())\nprint(solve(k, m))",
  idea: "Trừ pin từng giờ và cộng lại khi đủ chu kỳ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "dongho",
  cat: "mophong",
  level: "de",
  rank: 17,
  title: "KIM GIỜ",
  tep: "DONGHO",
  story: "Trong vườn rau của lớp, tiếng cười còn vang. Tuấn vỗ tay ra hiệu, tổ trực nhật bắt đầu xem kim giờ chỉ số mấy sau vài. Mặt đồng hồ chỉ từ 1 đến 12, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Mỗi bước tăng giờ thêm 1 nếu vượt 12 thì đặt lại thành 1 làm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ từ 8 nhích 5 bước thì qua 12 và chỉ vào 1. Lập kết quả cho số mà kim giờ đang chỉ.",
  yeuCau: "Kim đang chỉ h, với h từ 1 đến 12. Nhích kim thêm buoc lần, mỗi lần tăng 1 và qua 12 thì về 1. In số cuối cùng.",
  inputSpec: "Dòng 1 ghi số nguyên h — giờ ban đầu (1 ≤ h ≤ 12). Dòng 2 ghi số nguyên buoc — số giờ kim nhích (1 ≤ buoc ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ h ≤ 12; 1 ≤ buoc ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ h ≤ 12; 1 ≤ buoc ≤ 20; 60% số test còn lại ứng với 1 ≤ h ≤ 12; 1 ≤ buoc ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ h ≤ 12; 1 ≤ buoc ≤ 20", limit: {"hmin": 1, "hmax": 12, "buocmin": 1, "buocmax": 20} },
    { percent: 60, note: "1 ≤ h ≤ 12; 1 ≤ buoc ≤ 1000000", limit: {"hmin": 1, "hmax": 12, "buocmin": 1, "buocmax": 1000000} }
  ],
  examples: [
    { input: "8\n5\n", output: "1", explain: "Dữ liệu vào là 8 , 5. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "10\n4\n", output: "2", explain: "Dữ liệu vào là 10 , 4. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
  ],
  gen: function (rng, limit) {
  return {
    h: rng.int(limit.hmin, limit.hmax),
    buoc: rng.int(limit.buocmin, limit.buocmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.h, limit.hmin, limit.hmax) && SoanDe.soNguyen(obj.buoc, limit.buocmin, limit.buocmax);
},
  format: function (obj) {
  return String(obj.h) + "\n" + String(obj.buoc);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    h: parseInt(lines[0], 10),
    buoc: parseInt(lines[1], 10)
  };
},
  solve: function(o) {
  const h = o.h;
  const buoc = o.buoc;
  let x = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    x = h;
    i = 0;
    while ((i<buoc)) {
      x = ((x)+(1));
      if ((x>12)) {
        x = 1;
      }
      i = ((i)+(1));
    }
    return x;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ h: limit.hmin, buoc: limit.buocmin }, { h: limit.hmax, buoc: limit.buocmax }];
},
  dapAn: { python: "def solve(h, buoc):\n    x = h\n    i = 0\n    while i < buoc:\n        x = x + 1\n        if x > 12:\n            x = 1\n        i = i + 1\n    return x\n\nh = int(input())\nbuoc = int(input())\nprint(solve(h, buoc))" },
  starter: "def solve(h, buoc):\n    return 0\n\nh = int(input())\nbuoc = int(input())\nprint(solve(h, buoc))",
  idea: "Tăng giờ và quay về 1 sau 12.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "botsua",
  cat: "mophong",
  level: "de",
  rank: 18,
  title: "ĐỔI VỎ CHAI",
  tep: "BOTSUA",
  story: "Thầy tổng phụ trách ghé bãi biển Xuân Thiều đúng lúc đội sao đỏ đang rối. Thầy nhờ An đếm số chai uống được khi đổi vỏ. Uống hết số chai đang có hôm nay, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Uống hết chai đang cầm cộng vào tổng gom vỏ đủ k vỏ thì đổi, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ 9 chai 3 vỏ đổi 1 uống được 13 chai. Xác định giúp các bạn tổng số chai đã uống.",
  yeuCau: "Có n chai. Uống hết thì được từng ấy vỏ. Cứ đủ k vỏ đổi được 1 chai mới. Tính tổng số chai uống được cho đến khi không đổi thêm được.",
  inputSpec: "Dòng 1 ghi số nguyên n — số chai lúc đầu (4 ≤ n ≤ 1000000). Dòng 2 ghi số nguyên k — số vỏ đổi được một chai (2 ≤ k ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "4 ≤ n ≤ 1000000; 2 ≤ k ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ n ≤ 40; 2 ≤ k ≤ 8; 60% số test còn lại ứng với 4 ≤ n ≤ 1000000; 2 ≤ k ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "4 ≤ n ≤ 40; 2 ≤ k ≤ 8", limit: {"nmin": 4, "nmax": 40, "kmin": 2, "kmax": 8} },
    { percent: 60, note: "4 ≤ n ≤ 1000000; 2 ≤ k ≤ 20", limit: {"nmin": 4, "nmax": 1000000, "kmin": 2, "kmax": 20} }
  ],
  examples: [
    { input: "9\n3\n", output: "13", explain: "Dữ liệu vào là 9 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
    { input: "8\n3\n", output: "11", explain: "Dữ liệu vào là 8 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 11. Kết quả cần in là 11." },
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
  let uong = 0;
  let rong = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    uong = 0;
    rong = 0;
    while ((n>0)) {
      uong = ((uong)+(n));
      rong = ((rong)+(n));
      n = Math.floor((rong)/(k));
      rong = ((rong)%(k));
    }
    return uong;
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ n: limit.nmin, k: limit.kmin }, { n: limit.nmax, k: limit.kmax }];
},
  dapAn: { python: "def solve(n, k):\n    uong = 0\n    rong = 0\n    while n > 0:\n        uong = uong + n\n        rong = rong + n\n        n = rong // k\n        rong = rong % k\n    return uong\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))" },
  starter: "def solve(n, k):\n    return 0\n\nn = int(input())\nk = int(input())\nprint(solve(n, k))",
  idea: "Uống, gom vỏ, đổi chai mới cho đến khi hết.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "buocxoay",
  cat: "mophong",
  level: "tb",
  rank: 16,
  title: "BƯỚC TRÊN VÒNG",
  tep: "BUOCXOAY",
  story: "Cuối buổi ở đồi thông Hòa Bắc, câu lạc bộ tin học còn một việc chưa xong. Chi ngồi xuống và xem dừng ở ô nào sau các bước. Vòng có các ô 1 đến k, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Bắt đầu trước ô 1 mỗi bước cộng độ dài nếu vị trí đạt tới, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ vòng 5 ô các bước 2 3 4 1 thì dừng ở. Đưa ra số ô dừng lại, tính từ 1 đến k.",
  yeuCau: "Vòng tròn có k ô đánh số từ 1 đến k. Xuất phát trước ô 1 và đi lần lượt các bước trong dãy. In số ô khi dừng.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bước (3 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số ô trên vòng (3 ≤ k ≤ 1000). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — độ dài từng bước (1 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 3 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 10; 3 ≤ k ≤ 12; 1 ≤ mỗi số ≤ 10; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 3 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 10; 3 ≤ k ≤ 12; 1 ≤ mỗi số ≤ 10", limit: {"nmin": 3, "nmax": 10, "kmin": 3, "kmax": 12, "amin": 1, "amax": 10} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 3 ≤ k ≤ 1000; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 100000, "kmin": 3, "kmax": 1000, "amin": 1, "amax": 20} }
  ],
  examples: [
    { input: "4\n5\n2 3 4 1\n", output: "1", explain: "Dữ liệu vào là 4 , 5 , 2 3 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "4\n6\n4 4 2 3\n", output: "2", explain: "Dữ liệu vào là 4 , 6 , 4 4 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let p = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    p = 0;
    i = 0;
    while ((i<n)) {
      p = ((p)+(a[i]));
      while ((p>=k)) {
        p = ((p)-(k));
      }
      i = ((i)+(1));
    }
    return ((p)+(1));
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
  dapAn: { python: "def solve(n, k, a):\n    p = 0\n    i = 0\n    while i < n:\n        p = p + a[i]\n        while p >= k:\n            p = p - k\n        i = i + 1\n    return p + 1\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Cộng bước và trừ k khi vượt khỏi vòng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "latco",
  cat: "mophong",
  level: "tb",
  rank: 17,
  title: "LẬT ĐÈN",
  tep: "LATCO",
  story: "lớp 3/1 tổ chức trò chơi nhỏ tại làng gốm Non Nước. Phần của Đạt là đếm đèn còn sáng sau một lượt lật. Số 1 là đèn sáng hoặc là lệnh, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Với mỗi đèn nếu lệnh là 1 thì đổi sáng thành tắt và tắt thành, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bốn đèn 1 0 1 0 lật hai đèn đầu thì còn. Hãy tính số đèn đang sáng sau khi lật.",
  yeuCau: "Dãy a ghi đèn, 1 là sáng và 0 là tắt. Dãy b ghi lệnh, 1 là lật đèn đó. Đếm số đèn sáng sau khi làm hết lệnh.",
  inputSpec: "Dòng 1 ghi số nguyên n — số bóng đèn (3 ≤ n ≤ 100000). Dòng 2 ghi n số của dãy thứ nhất (0 ≤ mỗi số ≤ 1). Dòng 3 ghi n số của dãy thứ hai (0 ≤ mỗi số ≤ 1).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 0 ≤ số dãy một ≤ 1; 0 ≤ số dãy hai ≤ 1.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 10; 0 ≤ số dãy một ≤ 1; 0 ≤ số dãy hai ≤ 1; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 0 ≤ số dãy một ≤ 1; 0 ≤ số dãy hai ≤ 1.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 10; 0 ≤ số dãy một ≤ 1; 0 ≤ số dãy hai ≤ 1", limit: {"nmin": 3, "nmax": 10, "amin": 0, "amax": 1, "bmin": 0, "bmax": 1} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 0 ≤ số dãy một ≤ 1; 0 ≤ số dãy hai ≤ 1", limit: {"nmin": 3, "nmax": 100000, "amin": 0, "amax": 1, "bmin": 0, "bmax": 1} }
  ],
  examples: [
    { input: "4\n1 0 1 0\n1 1 0 0\n", output: "2", explain: "Dữ liệu vào là 4 , 1 0 1 0 , 1 1 0 0. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "4\n1 0 1 1\n1 0 1 0\n", output: "1", explain: "Dữ liệu vào là 4 , 1 0 1 1 , 1 0 1 0. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let d = 0;
  let i = 0;
  let x = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<n)) {
      x = a[i];
      if ((b[i]===1)) {
        if ((x===0)) {
          x = 1;
        } else {
          x = 0;
        }
      }
      if ((x===1)) {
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
  dapAn: { python: "def solve(n, a, b):\n    d = 0\n    i = 0\n    while i < n:\n        x = a[i]\n        if b[i] == 1:\n            if x == 0:\n                x = 1\n            else:\n                x = 0\n        if x == 1:\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))" },
  starter: "def solve(n, a, b):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nprint(solve(n, a, b))",
  idea: "Đổi trạng thái ở những vị trí được lật rồi đếm số 1.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "bongdem",
  cat: "mophong",
  level: "tb",
  rank: 18,
  title: "BÓNG RƠI",
  tep: "BONGDEM",
  story: "Một hộp đồ được chuyển tới xưởng đèn lồng. Hương mở nắp, mời lớp 3/4 cùng đếm số lần nảy và quãng đường bóng. Mỗi lần nảy hôm nay của lớp, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Bóng rơi từ độ cao ban đầu mỗi lần chạm đất thì nảy lên bằng, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ thả từ 10 thì nảy 3 lần và đi tổng 26. Các bạn cần tìm số lần nảy và tổng quãng đường.",
  yeuCau: "Bóng rơi từ độ cao h. Mỗi lần nảy, độ cao mới bằng phần nguyên của một nửa độ cao vừa rơi. Cộng quãng rơi và quãng nảy lên. Dừng khi độ cao nảy không còn lớn hơn 1. In số lần nảy và tổng quãng đường.",
  inputSpec: "Dòng duy nhất ghi số nguyên h — độ cao thả bóng (4 ≤ h ≤ 1000000).",
  outputSpec: "In ra các số trên một dòng, cách nhau bởi một dấu cách.",
  gioiHan: "4 ≤ h ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 4 ≤ h ≤ 40; 60% số test còn lại ứng với 4 ≤ h ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "4 ≤ h ≤ 40", limit: {"hmin": 4, "hmax": 40} },
    { percent: 60, note: "4 ≤ h ≤ 1000000", limit: {"hmin": 4, "hmax": 1000000} }
  ],
  examples: [
    { input: "10\n", output: "3 26", explain: "Dữ liệu vào là 10. Làm đúng quy tắc với dữ liệu đã cho thì được 3 26. Kết quả cần in là 3 26." },
    { input: "20\n", output: "4 56", explain: "Dữ liệu vào là 20. Làm đúng quy tắc với dữ liệu đã cho thì được 4 56. Kết quả cần in là 4 56." },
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
  let d = 0;
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    s = h;
    while ((h>1)) {
      h = Math.floor((h)/(2));
      d = ((d)+(1));
      s = ((((s)+(h)))+(h));
    }
    return [d,s];
  }
  const __r = __chay();
  return __r.join(" ");
},
  edges: function (limit) {
  return [{ h: limit.hmin }, { h: limit.hmax }];
},
  dapAn: { python: "def solve(h):\n    d = 0\n    s = h\n    while h > 1:\n        h = h // 2\n        d = d + 1\n        s = s + h + h\n    return (d, s)\n\nh = int(input())\nket = solve(h)\nprint(*ket)" },
  starter: "def solve(h):\n    return [0]\n\nh = int(input())\nket = solve(h)\nprint(*ket)",
  idea: "Chia đôi độ cao, cộng cả lượt xuống và lượt lên.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "mayphan",
  cat: "mophong",
  level: "nc",
  rank: 11,
  title: "CHIA VIỆC CHO MÁY",
  tep: "MAYPHAN",
  story: "Trên sân khấu sân cầu lông, lớp 4/2 đang tập một tiết mục. Nam phụ trách chia việc cho máy nào đang rảnh sớm. Việc được giao theo thứ tự trong dãy, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Luôn giao việc kế tiếp cho máy có tổng thời gian hiện tại nhỏ nhất, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bốn việc 3 1 4 2 trên hai máy thì cả hai. Cô nhờ cả lớp xác định thời điểm máy cuối cùng làm xong.",
  yeuCau: "Có k máy và n việc theo đúng thứ tự. Mỗi việc giao cho máy đang có tổng thời gian nhỏ nhất. In thời điểm mọi việc đã xong.",
  inputSpec: "Dòng 1 ghi số nguyên n — số việc (3 ≤ n ≤ 400). Dòng 2 ghi số nguyên k — số máy (1 ≤ k ≤ 8). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — thời gian từng việc (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 400; 1 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ k ≤ 4; 1 ≤ mỗi số ≤ 10; 60% số test còn lại ứng với 3 ≤ n ≤ 400; 1 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 1000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ k ≤ 4; 1 ≤ mỗi số ≤ 10", limit: {"nmin": 3, "nmax": 12, "kmin": 1, "kmax": 4, "amin": 1, "amax": 10} },
    { percent: 60, note: "3 ≤ n ≤ 400; 1 ≤ k ≤ 8; 1 ≤ mỗi số ≤ 1000", limit: {"nmin": 3, "nmax": 400, "kmin": 1, "kmax": 8, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "4\n2\n3 1 4 2\n", output: "5", explain: "Dữ liệu vào là 4 , 2 , 3 1 4 2. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
    { input: "5\n3\n2 2 2 2 2\n", output: "4", explain: "Dữ liệu vào là 5 , 3 , 2 2 2 2 2. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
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
  let free = 0;
  let i = 0;
  let j = 0;
  let chon = 0;
  let hi = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    free = [];
    i = 0;
    while ((i<k)) {
      free.push(0);
      i = ((i)+(1));
    }
    i = 0;
    while ((i<n)) {
      j = 1;
      chon = 0;
      while ((j<k)) {
        if ((free[j]<free[chon])) {
          chon = j;
        }
        j = ((j)+(1));
      }
      free[chon] = ((free[chon])+(a[i]));
      i = ((i)+(1));
    }
    hi = free[0];
    i = 1;
    while ((i<k)) {
      if ((free[i]>hi)) {
        hi = free[i];
      }
      i = ((i)+(1));
    }
    return hi;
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
  dapAn: { python: "def solve(n, k, a):\n    free = []\n    i = 0\n    while i < k:\n        free.append(0)\n        i = i + 1\n    i = 0\n    while i < n:\n        j = 1\n        chon = 0\n        while j < k:\n            if free[j] < free[chon]:\n                chon = j\n            j = j + 1\n        free[chon] = free[chon] + a[i]\n        i = i + 1\n    hi = free[0]\n    i = 1\n    while i < k:\n        if free[i] > hi:\n            hi = free[i]\n        i = i + 1\n    return hi\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Giao việc cho máy rảnh sớm nhất rồi lấy mốc lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ruttien",
  cat: "mophong",
  level: "nc",
  rank: 12,
  title: "RÚT TIỀN GIỚI HẠN",
  tep: "RUTTIEN",
  story: "Mưa lất phất ngoài cửa, lớp 4/5 ở lại bể bơi thiếu nhi. Vy đề nghị cả lớp đếm số tờ khi rút ưu tiên tờ. Dùng tờ 10 trước hôm nay của lớp, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Lấy nhiều tờ 10 nhất có thể mà không vượt số tờ 10 và không, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ rút 28 với 2 tờ 10 2 tờ 5 và 3 tờ. In ra số tờ đã dùng, hoặc -1 nếu không rút đủ.",
  yeuCau: "Rút đúng số tiền bằng các tờ 10, 5 và 1. Ưu tiên tờ lớn hơn và không dùng quá số tờ đang có. In tổng số tờ. Nếu không rút đủ thì in -1.",
  inputSpec: "Dòng 1 ghi số nguyên tien — số tiền cần rút (5 ≤ tien ≤ 1000000). Dòng 2 ghi số nguyên a — số tờ 10 đang có (0 ≤ a ≤ 100000). Dòng 3 ghi số nguyên b — số tờ 5 đang có (0 ≤ b ≤ 100000). Dòng 4 ghi số nguyên c — số tờ 1 đang có (0 ≤ c ≤ 100000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "5 ≤ tien ≤ 1000000; 0 ≤ a ≤ 100000; 0 ≤ b ≤ 100000; 0 ≤ c ≤ 100000.",
  rangBuoc: "Có 40% số test ứng với 5 ≤ tien ≤ 200; 0 ≤ a ≤ 15; 0 ≤ b ≤ 15; 0 ≤ c ≤ 20; 60% số test còn lại ứng với 5 ≤ tien ≤ 1000000; 0 ≤ a ≤ 100000; 0 ≤ b ≤ 100000; 0 ≤ c ≤ 100000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "5 ≤ tien ≤ 200; 0 ≤ a ≤ 15; 0 ≤ b ≤ 15; 0 ≤ c ≤ 20", limit: {"tienmin": 5, "tienmax": 200, "amin": 0, "amax": 15, "bmin": 0, "bmax": 15, "cmin": 0, "cmax": 20} },
    { percent: 60, note: "5 ≤ tien ≤ 1000000; 0 ≤ a ≤ 100000; 0 ≤ b ≤ 100000; 0 ≤ c ≤ 100000", limit: {"tienmin": 5, "tienmax": 1000000, "amin": 0, "amax": 100000, "bmin": 0, "bmax": 100000, "cmin": 0, "cmax": 100000} }
  ],
  examples: [
    { input: "28\n2\n2\n3\n", output: "6", explain: "Dữ liệu vào là 28 , 2 , 2 , 3. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "23\n1\n1\n2\n", output: "-1", explain: "Dữ liệu vào là 23 , 1 , 1 , 2. Làm đúng quy tắc với dữ liệu đã cho thì được -1. Kết quả cần in là -1." },
  ],
  gen: function (rng, limit) {
  return {
    tien: rng.int(limit.tienmin, limit.tienmax),
    a: rng.int(limit.amin, limit.amax),
    b: rng.int(limit.bmin, limit.bmax),
    c: rng.int(limit.cmin, limit.cmax)
  };
},
  check: function (obj, limit) {
  return SoanDe.soNguyen(obj.tien, limit.tienmin, limit.tienmax) && SoanDe.soNguyen(obj.a, limit.amin, limit.amax) && SoanDe.soNguyen(obj.b, limit.bmin, limit.bmax) && SoanDe.soNguyen(obj.c, limit.cmin, limit.cmax);
},
  format: function (obj) {
  return String(obj.tien) + "\n" + String(obj.a) + "\n" + String(obj.b) + "\n" + String(obj.c);
},
  parse: function (text) {
  var lines = String(text).trim().split(/\n/);
  return {
    tien: parseInt(lines[0], 10),
    a: parseInt(lines[1], 10),
    b: parseInt(lines[2], 10),
    c: parseInt(lines[3], 10)
  };
},
  solve: function(o) {
  let tien = o.tien;
  const a = o.a;
  const b = o.b;
  const c = o.c;
  let d = 0;
  let lay = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    lay = Math.floor((tien)/(10));
    if ((lay>a)) {
      lay = a;
    }
    tien = ((tien)-(((lay)*(10))));
    d = ((d)+(lay));
    lay = Math.floor((tien)/(5));
    if ((lay>b)) {
      lay = b;
    }
    tien = ((tien)-(((lay)*(5))));
    d = ((d)+(lay));
    if ((tien<=c)) {
      return ((d)+(tien));
    }
    return (-(1));
  }
  const __r = __chay();
  return String(__r);
},
  edges: function (limit) {
  return [{ tien: limit.tienmin, a: limit.amin, b: limit.bmin, c: limit.cmin }, { tien: limit.tienmax, a: limit.amax, b: limit.bmax, c: limit.cmax }];
},
  dapAn: { python: "def solve(tien, a, b, c):\n    d = 0\n    lay = tien // 10\n    if lay > a:\n        lay = a\n    tien = tien - lay * 10\n    d = d + lay\n    lay = tien // 5\n    if lay > b:\n        lay = b\n    tien = tien - lay * 5\n    d = d + lay\n    if tien <= c:\n        return d + tien\n    return -1\n\ntien = int(input())\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(tien, a, b, c))" },
  starter: "def solve(tien, a, b, c):\n    return 0\n\ntien = int(input())\na = int(input())\nb = int(input())\nc = int(input())\nprint(solve(tien, a, b, c))",
  idea: "Lấy tối đa từng loại tờ theo thứ tự 10, 5 rồi 1.",
  choAm: true
});

SoanDe.dangKyBai({
  id: "chonmon",
  cat: "thamlam",
  level: "de",
  rank: 16,
  title: "CHỌN SỐ LỚN DẦN",
  tep: "CHONMON",
  story: "Tối trung thu, nhà thi đấu quận đông hơn thường lệ. Phong cùng lớp 5/1 đang chọn số lớn dần từ trái sang. Số sau chỉ được lấy khi lớn hơn, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Lấy số đầu tiên rồi chỉ nhận số nào lớn hơn số vừa nhận, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 2 5 nhận được ba số 1 3 5. Giúp Phong tìm số lượng số đã chọn.",
  yeuCau: "Đi từ trái sang phải. Lấy số đầu tiên. Mỗi số sau chỉ được lấy nếu nó lớn hơn số vừa lấy. Đếm số đã lấy.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số xếp theo thứ tự (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 20; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 20, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 3 2 5\n", output: "3", explain: "Dữ liệu vào là 4 , 1 3 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "4\n5 1 2 3\n", output: "1", explain: "Dữ liệu vào là 4 , 5 1 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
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
  let last = 0;
  let d = 0;
  let i = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    last = a[0];
    d = 1;
    i = 1;
    while ((i<n)) {
      if ((a[i]>last)) {
        last = a[i];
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
  dapAn: { python: "def solve(n, a):\n    last = a[0]\n    d = 1\n    i = 1\n    while i < n:\n        if a[i] > last:\n            last = a[i]\n            d = d + 1\n        i = i + 1\n    return d\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Một lượt lấy số lớn hơn số vừa giữ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "ghepthe",
  cat: "thamlam",
  level: "de",
  rank: 17,
  title: "CỘNG CẶP LỚN",
  tep: "GHEPTHE",
  story: "Nhân dịp ngày Nhà giáo Việt Nam, lớp 5/2 nhận một việc ở thư viện lưu động. Bạn Quỳnh xung phong cộng số lớn hơn của từng cặp. Hai số liền nhau hợp thành một cặp, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Mỗi cặp hai số chỉ cộng số lớn hơn và số dư cuối cộng vào, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ cặp 1 4 và 2 7 và số 3 cộng thành 14. Cho biết tổng các số đã chọn trong từng cặp.",
  yeuCau: "Ghép số thứ 1 với số thứ 2, số thứ 3 với số thứ 4, cứ thế. Mỗi cặp chỉ cộng số lớn hơn. Nếu còn một số cuối thì cộng số đó.",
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
    { input: "5\n1 4 2 7 3\n", output: "14", explain: "Dữ liệu vào là 5 , 1 4 2 7 3. Làm đúng quy tắc với dữ liệu đã cho thì được 14. Kết quả cần in là 14." },
    { input: "4\n8 2 5 1\n", output: "13", explain: "Dữ liệu vào là 4 , 8 2 5 1. Làm đúng quy tắc với dữ liệu đã cho thì được 13. Kết quả cần in là 13." },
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
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      j = ((i)+(1));
      if ((j<n)) {
        if ((a[i]>=a[j])) {
          s = ((s)+(a[i]));
        } else {
          s = ((s)+(a[j]));
        }
        i = ((j)+(1));
      } else {
        s = ((s)+(a[i]));
        i = n;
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        j = i + 1\n        if j < n:\n            if a[i] >= a[j]:\n                s = s + a[i]\n            else:\n                s = s + a[j]\n            i = j + 1\n        else:\n            s = s + a[i]\n            i = n\n    return s\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Cộng max của từng cặp liền, số lẻ cuối cộng thêm.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "lichnghi",
  cat: "thamlam",
  level: "de",
  rank: 18,
  title: "VIỆC TRƯỚC HẠN",
  tep: "LICHNGHI",
  story: "Sáng nay sân đình làng thoang thoảng mùi giấy mới. Bảo mở vở, cùng lớp 5/3 xem việc có xong trước hạn không. Làm lần lượt và cộng dồn thời gian, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Cộng thời gian từng việc nếu tổng vượt hạn của việc đó thì in NO, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ việc 2 3 1 với hạn 3 6 8 thì kịp hết. Viết kết quả của YES nếu mọi việc xong không quá hạn, NO nếu có việc trễ.",
  yeuCau: "Làm các việc đúng thứ tự đã cho. Sau mỗi việc, thời gian đã trôi qua là tổng thời gian các việc từ đầu đến việc đó. In YES nếu mỗi việc đều xong không muộn hơn hạn của nó. Ngược lại in NO.",
  inputSpec: "Dòng 1 ghi số nguyên n — số việc (2 ≤ n ≤ 100000). Dòng 2 ghi n số của dãy thứ nhất (1 ≤ mỗi số ≤ 1000000). Dòng 3 ghi n số của dãy thứ hai (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "2 ≤ n ≤ 100000; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 2 ≤ n ≤ 12; 1 ≤ số dãy một ≤ 20; 1 ≤ số dãy hai ≤ 80; 60% số test còn lại ứng với 2 ≤ n ≤ 100000; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "2 ≤ n ≤ 12; 1 ≤ số dãy một ≤ 20; 1 ≤ số dãy hai ≤ 80", limit: {"nmin": 2, "nmax": 12, "amin": 1, "amax": 20, "bmin": 1, "bmax": 80} },
    { percent: 60, note: "2 ≤ n ≤ 100000; 1 ≤ số dãy một ≤ 1000000; 1 ≤ số dãy hai ≤ 1000000", limit: {"nmin": 2, "nmax": 100000, "amin": 1, "amax": 1000000, "bmin": 1, "bmax": 1000000} }
  ],
  examples: [
    { input: "3\n2 3 1\n3 6 8\n", output: "YES", explain: "Dữ liệu vào là 3 , 2 3 1 , 3 6 8. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n2 3 4\n3 4 10\n", output: "NO", explain: "Dữ liệu vào là 3 , 2 3 4 , 3 4 10. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      if ((s>b[i])) {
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
  dapAn: { python: "def solve(n, a, b):\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i]\n        if s > b[i]:\n            return False\n        i = i + 1\n    return True\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nket = solve(n, a, b)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(n, a, b):\n    return False\n\nn = int(input())\na = list(map(int, input().split()))\nb = list(map(int, input().split()))\nket = solve(n, a, b)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Cộng dồn thời gian và so với hạn từng việc.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chia2nhom",
  cat: "thamlam",
  level: "tb",
  rank: 16,
  title: "HAI NHÓM LỆCH ÍT",
  tep: "CHIA2NHOM",
  story: "Cô giáo kéo bảng ở phòng thí nghiệm nhỏ và gọi Trang. tổ trực nhật im lặng để nghe cách chia số thành hai nhóm lệch ít. Xếp tăng rồi chia đều sang hai nhóm, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Xếp tăng dần vị trí lẻ cho nhóm một vị trí chẵn cho nhóm hai, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ bốn số 1 8 3 6 lệch nhau 4. Tìm giúp tổ độ lệch giữa tổng hai nhóm.",
  yeuCau: "Xếp các số tăng dần. Nhóm một nhận các vị trí 1, 3, 5, ... và nhóm hai nhận các vị trí 2, 4, 6, ... Vị trí tính từ 1. In hiệu hai tổng, lấy số lớn trừ số nhỏ.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 300). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số cần chia (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 12, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 300; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 300, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 8 3 6\n", output: "4", explain: "Dữ liệu vào là 4 , 1 8 3 6. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "4\n2 5 1 9\n", output: "5", explain: "Dữ liệu vào là 4 , 2 5 1 9. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let s1 = 0;
  let s2 = 0;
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
    s1 = 0;
    s2 = 0;
    i = 0;
    while ((i<n)) {
      if ((((i)%(2))===0)) {
        s1 = ((s1)+(b[i]));
      } else {
        s2 = ((s2)+(b[i]));
      }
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
  var lo = [], hi = [];
  for (var i = 0; i < limit.nmin; i++) lo.push(limit.amin);
  for (var j = 0; j < limit.nmax; j++) hi.push(limit.amax);
  return [{ n: limit.nmin, a: lo }, { n: limit.nmax, a: hi }];
},
  dapAn: { python: "def solve(n, a):\n    b = []\n    i = 0\n    while i < n:\n        b.append(a[i])\n        i = i + 1\n    i = 0\n    while i < n:\n        m = i\n        j = i + 1\n        while j < n:\n            if b[j] < b[m]:\n                m = j\n            j = j + 1\n        tmp = b[i]\n        b[i] = b[m]\n        b[m] = tmp\n        i = i + 1\n    s1 = 0\n    s2 = 0\n    i = 0\n    while i < n:\n        if i % 2 == 0:\n            s1 = s1 + b[i]\n        else:\n            s2 = s2 + b[i]\n        i = i + 1\n    if s1 >= s2:\n        return s1 - s2\n    return s2 - s1\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))" },
  starter: "def solve(n, a):\n    return 0\n\nn = int(input())\na = list(map(int, input().split()))\nprint(solve(n, a))",
  idea: "Xếp tăng rồi chia xen kẽ, in độ lệch hai tổng.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "xepvan",
  cat: "thamlam",
  level: "tb",
  rank: 17,
  title: "GHÉP ĐỐI XỨNG",
  tep: "XEPVAN",
  story: "Sau tiết chào cờ, đội sao đỏ kéo ra vườn dừa ngoại thành. Huy cầm phấn, bắt đầu xem chữ có ghép thành đối xứng. Mỗi chữ được dùng đúng số lần đang, nên thầy cho thêm một phút yên lặng để mỗi bạn tự nhẩm lại quy tắc vừa được nghe. Đếm số lần mỗi chữ nhiều nhất một chữ được lẻ lần thì in YES, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ xâu abba ghép được abba nên in YES. Báo lại cho cô YES nếu xếp lại được xâu đối xứng, NO nếu không.",
  yeuCau: "Được đảo thứ tự các chữ. In YES nếu xếp được một xâu đọc xuôi và đọc ngược giống nhau. Ngược lại in NO.",
  inputSpec: "Dòng duy nhất ghi một xâu — xâu chữ thường (độ dài từ 2 đến 400).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "độ dài xâu từ 2 đến 400.",
  rangBuoc: "Có 40% số test ứng với độ dài xâu từ 2 đến 12; 60% số test còn lại ứng với độ dài xâu từ 2 đến 400.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "độ dài xâu từ 2 đến 12", limit: {"lmin": 2, "lmax": 12} },
    { percent: 60, note: "độ dài xâu từ 2 đến 400", limit: {"lmin": 2, "lmax": 400} }
  ],
  examples: [
    { input: "abba\n", output: "YES", explain: "Dữ liệu vào là abba. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "abc\n", output: "NO", explain: "Dữ liệu vào là abc. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
  let le = 0;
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
      d[k] = ((d[k])+(1));
      i = ((i)+(1));
    }
    le = 0;
    i = 0;
    while ((i<26)) {
      if ((((d[i])%(2))===1)) {
        le = ((le)+(1));
      }
      i = ((i)+(1));
    }
    if ((le>1)) {
      return false;
    }
    return true;
  }
  const __r = __chay();
  return __r ? "YES" : "NO";
},
  edges: function (limit) {
  return [{ s: "a".repeat(limit.lmin) }, { s: "a".repeat(limit.lmax) }];
},
  dapAn: { python: "def solve(s):\n    d = []\n    i = 0\n    while i < 26:\n        d.append(0)\n        i = i + 1\n    i = 0\n    while i < len(s):\n        k = ord(s[i]) - ord('a')\n        d[k] = d[k] + 1\n        i = i + 1\n    le = 0\n    i = 0\n    while i < 26:\n        if d[i] % 2 == 1:\n            le = le + 1\n        i = i + 1\n    if le > 1:\n        return False\n    return True\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(s):\n    return False\n\ns = input().strip()\nket = solve(s)\nprint(\"YES\" if ket else \"NO\")",
  idea: "Đếm chữ xuất hiện lẻ lần, nhiều nhất một chữ.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "catchia",
  cat: "thamlam",
  level: "tb",
  rank: 18,
  title: "CHỖ CẮT GẦN NHAU",
  tep: "CATCHIA",
  story: "Ngọc đến bến xe buýt trường từ sớm, xếp sẵn đồ dùng. Khi câu lạc bộ tin học vào đủ, cả nhóm cắt dãy thành hai phần gần nhau. Phần trái và phần phải đều phải, nên cô kể chậm lại từ đầu để những bạn vừa chạy vào lớp vẫn nắm được việc. Thử mọi chỗ cắt chọn chỗ hai phần có tổng lệch nhau ít nhất, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 3 2 6 cắt được hai phần 6 và 6. Lập kết quả cho tổng phần trái và tổng phần phải của chỗ cắt lệch ít nhất.",
  yeuCau: "Cắt dãy thành một đoạn trái và một đoạn phải, mỗi đoạn có ít nhất một số, đoạn trái đứng trước. Chọn chỗ cắt sao cho hai tổng lệch nhau ít nhất. Nếu nhiều chỗ cùng lệch thì lấy chỗ đầu tiên. In tổng trái rồi tổng phải.",
  inputSpec: "Dòng 1 ghi số nguyên n — số phần tử (3 ≤ n ≤ 100000). Dòng 2 ghi n số nguyên cách nhau bởi dấu cách — các số trong dãy (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In hai số trên một dòng: tổng phần bên trái rồi tổng phần bên phải.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "nhieu",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 15; 1 ≤ mỗi số ≤ 30", limit: {"nmin": 3, "nmax": 15, "amin": 1, "amax": 30} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "4\n1 3 2 6\n", output: "6 6", explain: "Dữ liệu vào là 4 , 1 3 2 6. Làm đúng quy tắc với dữ liệu đã cho thì được 6 6. Kết quả cần in là 6 6." },
    { input: "4\n2 5 1 3\n", output: "7 4", explain: "Dữ liệu vào là 4 , 2 5 1 3. Làm đúng quy tắc với dữ liệu đã cho thì được 7 4. Kết quả cần in là 7 4." },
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
  let left = 0;
  let best = 0;
  let trai = 0;
  let phai = 0;
  let lech = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    s = 0;
    i = 0;
    while ((i<n)) {
      s = ((s)+(a[i]));
      i = ((i)+(1));
    }
    left = 0;
    best = s;
    trai = a[0];
    phai = ((s)-(a[0]));
    i = 0;
    while ((i<((n)-(1)))) {
      left = ((left)+(a[i]));
      lech = ((left)-(((s)-(left))));
      if ((lech<0)) {
        lech = ((0)-(lech));
      }
      if ((lech<best)) {
        best = lech;
        trai = left;
        phai = ((s)-(left));
      }
      i = ((i)+(1));
    }
    return [trai,phai];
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
  dapAn: { python: "def solve(n, a):\n    s = 0\n    i = 0\n    while i < n:\n        s = s + a[i]\n        i = i + 1\n    left = 0\n    best = s\n    trai = a[0]\n    phai = s - a[0]\n    i = 0\n    while i < n - 1:\n        left = left + a[i]\n        lech = left - (s - left)\n        if lech < 0:\n            lech = 0 - lech\n        if lech < best:\n            best = lech\n            trai = left\n            phai = s - left\n        i = i + 1\n    return (trai, phai)\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)" },
  starter: "def solve(n, a):\n    return [0]\n\nn = int(input())\na = list(map(int, input().split()))\nket = solve(n, a)\nprint(*ket)",
  idea: "Tìm chỗ cắt tiền tố có hai tổng gần nhau nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "thangmay",
  cat: "thamlam",
  level: "nc",
  rank: 11,
  title: "THANG MÁY CHỞ KHÁCH",
  tep: "THANGMAY",
  story: "Trên bàn ở sân trường Huỳnh Ngọc Huệ có một tờ giấy ghi quy tắc. Long đọc to cho lớp 3/1 rồi cùng tính quãng đường thang máy chở khách. Mỗi chuyến chở tối đa đúng k khách, và thầy chỉ tay lên bảng từng ý một rồi mới gật đầu cho cả lớp được làm tiếp. Xếp khách theo thứ tự mỗi chuyến lấy tối đa k người và đi tới, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ năm khách 3 1 4 2 5 mỗi lượt hai người hết. Xác định giúp các bạn tổng quãng đường thang đã đi.",
  yeuCau: "Khách đứng theo thứ tự cho trước. Mỗi chuyến chở tối đa k khách liên tiếp. Thang từ tầng 0 lên tầng cao nhất của chuyến đó rồi quay về tầng 0, quãng đường bằng hai lần tầng cao nhất. Cộng mọi chuyến.",
  inputSpec: "Dòng 1 ghi số nguyên n — số khách (3 ≤ n ≤ 100000). Dòng 2 ghi số nguyên k — số khách một chuyến (1 ≤ k ≤ 30). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — tầng của từng khách theo thứ tự (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 100000; 1 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ k ≤ 6; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 100000; 1 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ k ≤ 6; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 12, "kmin": 1, "kmax": 6, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 100000; 1 ≤ k ≤ 30; 1 ≤ mỗi số ≤ 1000000", limit: {"nmin": 3, "nmax": 100000, "kmin": 1, "kmax": 30, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "5\n2\n3 1 4 2 5\n", output: "24", explain: "Dữ liệu vào là 5 , 2 , 3 1 4 2 5. Làm đúng quy tắc với dữ liệu đã cho thì được 24. Kết quả cần in là 24." },
    { input: "4\n3\n2 5 1 4\n", output: "18", explain: "Dữ liệu vào là 4 , 3 , 2 5 1 4. Làm đúng quy tắc với dữ liệu đã cho thì được 18. Kết quả cần in là 18." },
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
  let t = 0;
  let j = 0;
  let dem = 0;
  let cao = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    i = 0;
    t = 0;
    while ((i<n)) {
      j = i;
      dem = 0;
      cao = 0;
      while ((((j<n)) && ((dem<k)))) {
        if ((a[j]>cao)) {
          cao = a[j];
        }
        dem = ((dem)+(1));
        j = ((j)+(1));
      }
      t = ((((t)+(cao)))+(cao));
      i = j;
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
  dapAn: { python: "def solve(n, k, a):\n    i = 0\n    t = 0\n    while i < n:\n        j = i\n        dem = 0\n        cao = 0\n        while j < n and dem < k:\n            if a[j] > cao:\n                cao = a[j]\n            dem = dem + 1\n            j = j + 1\n        t = t + cao + cao\n        i = j\n    return t\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Chia nhóm k người theo thứ tự, mỗi nhóm đi hai lần tầng cao nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "chiaviec",
  cat: "thamlam",
  level: "nc",
  rank: 12,
  title: "CHIA ĐOẠN VIỆC",
  tep: "CHIAVIEC",
  story: "Buổi sinh hoạt ở thư viện tầng hai vừa kết thúc. lớp 3/4 ở lại, nhờ Mai chia việc liên tiếp cho các nhóm. Mỗi nhóm chỉ nhận một đoạn việc liền, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Chia dãy thành k đoạn liền tìm cách khiến đoạn dài nhất là nhỏ nhất, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ dãy 1 2 3 4 chia đôi thì mức là 6. Đưa ra tổng lớn nhất của một nhóm trong cách chia tốt nhất.",
  yeuCau: "Chia dãy thành đúng k đoạn liên tiếp, mỗi đoạn có ít nhất một việc. Tổng một đoạn là tổng thời gian các việc trong đoạn. Hãy chia sao cho tổng lớn nhất trong các đoạn là nhỏ nhất. In tổng lớn nhất đó.",
  inputSpec: "Dòng 1 ghi số nguyên n — số việc (3 ≤ n ≤ 400). Dòng 2 ghi số nguyên k — số nhóm (1 ≤ k ≤ 400). Dòng 3 ghi n số nguyên cách nhau bởi dấu cách — thời gian từng việc theo thứ tự (1 ≤ mỗi số ≤ 10000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "3 ≤ n ≤ 400; 1 ≤ k ≤ 400; 1 ≤ mỗi số ≤ 10000.",
  rangBuoc: "Có 40% số test ứng với 3 ≤ n ≤ 12; 1 ≤ k ≤ 6; 1 ≤ mỗi số ≤ 20; 60% số test còn lại ứng với 3 ≤ n ≤ 400; 1 ≤ k ≤ 400; 1 ≤ mỗi số ≤ 10000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "3 ≤ n ≤ 12; 1 ≤ k ≤ 6; 1 ≤ mỗi số ≤ 20", limit: {"nmin": 3, "nmax": 12, "kmin": 1, "kmax": 6, "amin": 1, "amax": 20} },
    { percent: 60, note: "3 ≤ n ≤ 400; 1 ≤ k ≤ 400; 1 ≤ mỗi số ≤ 10000", limit: {"nmin": 3, "nmax": 400, "kmin": 1, "kmax": 400, "amin": 1, "amax": 10000} }
  ],
  examples: [
    { input: "4\n2\n1 2 3 4\n", output: "6", explain: "Dữ liệu vào là 4 , 2 , 1 2 3 4. Làm đúng quy tắc với dữ liệu đã cho thì được 6. Kết quả cần in là 6." },
    { input: "5\n3\n2 1 4 2 3\n", output: "5", explain: "Dữ liệu vào là 5 , 3 , 2 1 4 2 3. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
  let lo = 0;
  let tong = 0;
  let i = 0;
  let hi = 0;
  let ans = 0;
  let mid = 0;
  let dem = 0;
  let s = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    lo = a[0];
    tong = 0;
    i = 0;
    while ((i<n)) {
      tong = ((tong)+(a[i]));
      if ((a[i]>lo)) {
        lo = a[i];
      }
      i = ((i)+(1));
    }
    hi = tong;
    ans = tong;
    while ((lo<=hi)) {
      mid = Math.floor((((lo)+(hi)))/(2));
      dem = 1;
      s = 0;
      i = 0;
      while ((i<n)) {
        if ((((s)+(a[i]))>mid)) {
          dem = ((dem)+(1));
          s = a[i];
        } else {
          s = ((s)+(a[i]));
        }
        i = ((i)+(1));
      }
      if ((dem<=k)) {
        ans = mid;
        hi = ((mid)-(1));
      } else {
        lo = ((mid)+(1));
      }
    }
    return ans;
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
  dapAn: { python: "def solve(n, k, a):\n    lo = a[0]\n    tong = 0\n    i = 0\n    while i < n:\n        tong = tong + a[i]\n        if a[i] > lo:\n            lo = a[i]\n        i = i + 1\n    hi = tong\n    ans = tong\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        dem = 1\n        s = 0\n        i = 0\n        while i < n:\n            if s + a[i] > mid:\n                dem = dem + 1\n                s = a[i]\n            else:\n                s = s + a[i]\n            i = i + 1\n        if dem <= k:\n            ans = mid\n            hi = mid - 1\n        else:\n            lo = mid + 1\n    return ans\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))" },
  starter: "def solve(n, k, a):\n    return 0\n\nn = int(input())\nk = int(input())\na = list(map(int, input().split()))\nprint(solve(n, k, a))",
  idea: "Tìm mức nhỏ nhất để k đoạn liền có tổng không vượt mức.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "demcanh",
  cat: "luoi",
  level: "de",
  rank: 16,
  title: "CẶP Ô KHÁC SỐ",
  tep: "DEMCANH",
  story: "Gió nhẹ ngoài phòng tin học. Khôi trải các mảnh giấy xuống đất và lớp 4/2 cùng đếm cặp ô ngang có số khác nhau. So hai ô kề nhau trong cùng hàng, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Trong mỗi hàng cặp ô đứng cạnh mà khác số thì được tính một lần, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ hàng 1 2 2 và 3 3 1 có đúng 2 cặp. Hãy tính số cặp ô kề ngang mang hai số khác nhau.",
  yeuCau: "Đếm số cặp ô đứng cạnh nhau trên cùng một hàng và mang hai số khác nhau.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 50). Dòng 2 ghi số nguyên c — số cột (2 ≤ c ≤ 50). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 1 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 2 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 9", limit: {"rmin": 1, "rmax": 6, "cmin": 2, "cmax": 6, "amin": 1, "amax": 9} },
    { percent: 60, note: "1 ≤ r ≤ 50; 2 ≤ c ≤ 50; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 50, "cmin": 2, "cmax": 50, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "2\n3\n1 2 2\n3 3 1\n", output: "2", explain: "Dữ liệu vào là 2 , 3 , 1 2 2 , 3 3 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
    { input: "2\n3\n1 4 2\n5 5 6\n", output: "3", explain: "Dữ liệu vào là 2 , 3 , 1 4 2 , 5 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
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
      while ((j<c)) {
        if ((g[i][j]!==g[i][((j)-(1))])) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        j = 1\n        while j < c:\n            if g[i][j] != g[i][j - 1]:\n                d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm cạnh ngang nối hai ô khác số.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cotbang",
  cat: "luoi",
  level: "de",
  rank: 17,
  title: "CỘT CÙNG SỐ",
  tep: "COTBANG",
  story: "Trong hội trường trường, tiếng cười còn vang. Na vỗ tay ra hiệu, lớp 4/5 bắt đầu đếm cột có mọi ô bằng nhau. Một cột được tính khi các ô bằng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đi từng cột từ trên xuống cột nào mọi ô cùng một số thì đếm, cho đủ, thật kỹ, lần nữa, cho rõ ràng. Ví dụ bảng có một cột toàn số 1 nên đếm được 1. Các bạn cần tìm số cột mà mọi ô trên cột bằng nhau.",
  yeuCau: "Đếm số cột có tất cả các ô bằng nhau.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 80). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 80). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 9", limit: {"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 9} },
    { percent: 60, note: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 4 2\n1 9 5\n1 4 5\n", output: "1", explain: "Dữ liệu vào là 3 , 3 , 1 4 2 , 1 9 5 , 1 4 5. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "3\n3\n2 3 8\n2 3 1\n2 3 8\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 2 3 8 , 2 3 1 , 2 3 8. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
        if ((g[i][j]!==g[0][j])) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    j = 0\n    while j < c:\n        ok = 1\n        i = 1\n        while i < r:\n            if g[i][j] != g[0][j]:\n                ok = 0\n            i = i + 1\n        d = d + ok\n        j = j + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm cột không đổi giá trị từ trên xuống.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "gocbang",
  cat: "luoi",
  level: "de",
  rank: 18,
  title: "BỐN GÓC BẰNG NHAU",
  tep: "GOCBANG",
  story: "Thầy tổng phụ trách ghé sân bóng sau dãy nhà A đúng lúc lớp 5/1 đang rối. Thầy nhờ Dũng xem bốn góc bảng có bằng nhau. Bốn ô góc của bảng phải giống nhau, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Ba góc còn lại phải bằng ô góc trên bên trái, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ bảng có bốn góc đều là 1 thì in YES. Cô nhờ cả lớp xác định YES nếu bốn ô góc bằng nhau, NO nếu không.",
  yeuCau: "In YES nếu ô góc trên trái, góc trên phải, góc dưới trái và góc dưới phải bằng nhau. Ngược lại in NO.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 80). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 80). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra YES nếu đúng như yêu cầu, in ra NO nếu không đúng.",
  gioiHan: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 9; 60% số test còn lại ứng với 1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "yn",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 9", limit: {"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 9} },
    { percent: 60, note: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "3\n3\n1 9 1\n4 5 6\n1 8 1\n", output: "YES", explain: "Dữ liệu vào là 3 , 3 , 1 9 1 , 4 5 6 , 1 8 1. Làm đúng quy tắc với dữ liệu đã cho thì được YES. Kết quả cần in là YES." },
    { input: "3\n3\n1 2 3\n4 5 6\n7 8 2\n", output: "NO", explain: "Dữ liệu vào là 3 , 3 , 1 2 3 , 4 5 6 , 7 8 2. Làm đúng quy tắc với dữ liệu đã cho thì được NO. Kết quả cần in là NO." },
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
    if ((g[0][0]!==g[0][((c)-(1))])) {
      return false;
    }
    if ((g[0][0]!==g[((r)-(1))][0])) {
      return false;
    }
    if ((g[0][0]!==g[((r)-(1))][((c)-(1))])) {
      return false;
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
  dapAn: { python: "def solve(r, c, g):\n    if g[0][0] != g[0][c - 1]:\n        return False\n    if g[0][0] != g[r - 1][0]:\n        return False\n    if g[0][0] != g[r - 1][c - 1]:\n        return False\n    return True\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")" },
  starter: "def solve(r, c, g):\n    return False\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(\"YES\" if ket else \"NO\")",
  idea: "So bốn ô góc với nhau.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hangtong",
  cat: "luoi",
  level: "tb",
  rank: 16,
  title: "TỔNG TỪNG HÀNG",
  tep: "HANGTONG",
  story: "Cuối buổi ở vườn hoa cuối sân, lớp 5/2 còn một việc chưa xong. Thảo ngồi xuống và tính tổng từng hàng của bảng số. Mỗi hàng cho ra một tổng riêng biệt, rồi cô giáo dừng bút nhìn khắp phòng và nhắc một lần nữa rằng phải làm đúng thứ tự đã nghe chứ không được nhảy cóc. Cộng ô của từng hàng và ghi tổng từ hàng trên xuống, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hai hàng 1 2 3 và 4 5 6 tổng 6 15. In ra tổng của từng hàng từ trên xuống dưới.",
  yeuCau: "Cộng các ô trên mỗi hàng. In các tổng đó trên một dòng, hàng trên trước.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 80). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 80). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000).",
  outputSpec: "In tổng từng hàng trên một dòng, từ trên xuống dưới, cách nhau bởi một dấu cách.",
  gioiHan: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15; 60% số test còn lại ứng với 1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 15", limit: {"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 15} },
    { percent: 60, note: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000", limit: {"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000} }
  ],
  examples: [
    { input: "2\n3\n1 2 3\n4 5 6\n", output: "6 15", explain: "Dữ liệu vào là 2 , 3 , 1 2 3 , 4 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 6 15. Kết quả cần in là 6 15." },
    { input: "2\n3\n2 1 2\n3 3 1\n", output: "5 7", explain: "Dữ liệu vào là 2 , 3 , 2 1 2 , 3 3 1. Làm đúng quy tắc với dữ liệu đã cho thì được 5 7. Kết quả cần in là 5 7." },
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
  let i = 0;
  let s = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    out = [];
    i = 0;
    while ((i<r)) {
      s = 0;
      j = 0;
      while ((j<c)) {
        s = ((s)+(g[i][j]));
        j = ((j)+(1));
      }
      out.push(s);
      i = ((i)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    out = []\n    i = 0\n    while i < r:\n        s = 0\n        j = 0\n        while j < c:\n            s = s + g[i][j]\n            j = j + 1\n        out.append(s)\n        i = i + 1\n    return out\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)" },
  starter: "def solve(r, c, g):\n    return [0]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)",
  idea: "Cộng từng hàng rồi ghi lần lượt.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "hangle",
  cat: "luoi",
  level: "tb",
  rank: 17,
  title: "HÀNG TỔNG LẺ",
  tep: "HANGLE",
  story: "lớp 5/3 tổ chức trò chơi nhỏ tại căng tin giờ ra chơi. Phần của Phúc là đếm hàng có tổng là số lẻ. Tổng hàng lẻ thì hàng đó được tính, nên thầy ngồi xuống cạnh bàn đầu và đọc lại quy tắc bằng giọng chậm để từng số trong bài được nghe cho thật rõ ràng. Cộng từng hàng nếu tổng không chia hết cho 2 thì đếm hàng đó, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hàng tổng 6 bỏ qua hàng tổng 15 được tính. Giúp Phúc tìm số hàng có tổng lẻ.",
  yeuCau: "Cộng các ô của từng hàng. Đếm số hàng có tổng lẻ.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 80). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 80). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12; 60% số test còn lại ứng với 1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 12", limit: {"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 12} },
    { percent: 60, note: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "2\n3\n1 2 3\n4 5 6\n", output: "1", explain: "Dữ liệu vào là 2 , 3 , 1 2 3 , 4 5 6. Làm đúng quy tắc với dữ liệu đã cho thì được 1. Kết quả cần in là 1." },
    { input: "2\n3\n2 1 2\n3 3 1\n", output: "2", explain: "Dữ liệu vào là 2 , 3 , 2 1 2 , 3 3 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let s = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    d = 0;
    i = 0;
    while ((i<r)) {
      s = 0;
      j = 0;
      while ((j<c)) {
        s = ((s)+(g[i][j]));
        j = ((j)+(1));
      }
      if ((((s)%(2))===1)) {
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        s = 0\n        j = 0\n        while j < c:\n            s = s + g[i][j]\n            j = j + 1\n        if s % 2 == 1:\n            d = d + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm hàng có tổng không chia hết cho 2.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "cotdinh",
  cat: "luoi",
  level: "tb",
  rank: 18,
  title: "CỘT CỦA ĐỈNH HÀNG",
  tep: "COTDINH",
  story: "Một hộp đồ được chuyển tới nhà xe đạp. Giang mở nắp, mời tổ trực nhật cùng tìm cột của ô lớn nhất mỗi hàng. Nếu hòa thì lấy cột đứng bên trái, và cả tổ ngồi im nghe cô đọc lại từ câu đầu đến câu cuối của quy tắc sau đó mới được mở vở để ghi những gì vừa thống nhất. Mỗi hàng ghi cột ô lớn nhất tính từ 1 hòa thì lấy cột trái, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hàng 1 5 2 có đỉnh ở cột 2. Cho biết cột của ô lớn nhất trên từng hàng.",
  yeuCau: "Với mỗi hàng, tìm ô lớn nhất. Nếu có nhiều ô cùng lớn thì lấy ô bên trái. In số thứ tự cột của các ô đó, tính từ 1, hàng trên trước.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 80). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 80). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (1 ≤ mỗi số ≤ 1000000).",
  outputSpec: "In số thứ tự cột, tính từ 1, của ô lớn nhất mỗi hàng trên một dòng.",
  gioiHan: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20; 60% số test còn lại ứng với 1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000.",
  kieu: "hang",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 1 ≤ mỗi ô ≤ 20", limit: {"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 1, "amax": 20} },
    { percent: 60, note: "1 ≤ r ≤ 80; 1 ≤ c ≤ 80; 1 ≤ mỗi ô ≤ 1000000", limit: {"rmin": 1, "rmax": 80, "cmin": 1, "cmax": 80, "amin": 1, "amax": 1000000} }
  ],
  examples: [
    { input: "2\n3\n1 5 2\n4 4 1\n", output: "2 1", explain: "Dữ liệu vào là 2 , 3 , 1 5 2 , 4 4 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2 1. Kết quả cần in là 2 1." },
    { input: "2\n3\n3 1 2\n1 1 6\n", output: "1 3", explain: "Dữ liệu vào là 2 , 3 , 3 1 2 , 1 1 6. Làm đúng quy tắc với dữ liệu đã cho thì được 1 3. Kết quả cần in là 1 3." },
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
  let i = 0;
  let m = 0;
  let p = 0;
  let j = 0;
  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;
  function __chay() {
    out = [];
    i = 0;
    while ((i<r)) {
      m = 0;
      p = 1;
      j = 0;
      while ((j<c)) {
        if ((j===0)) {
          m = j;
          p = ((j)+(1));
        } else if ((g[i][j]>g[i][m])) {
          m = j;
          p = ((j)+(1));
        }
        j = ((j)+(1));
      }
      out.push(p);
      i = ((i)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    out = []\n    i = 0\n    while i < r:\n        m = 0\n        p = 1\n        j = 0\n        while j < c:\n            if j == 0:\n                m = j\n                p = j + 1\n            elif g[i][j] > g[i][m]:\n                m = j\n                p = j + 1\n            j = j + 1\n        out.append(p)\n        i = i + 1\n    return out\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)" },
  starter: "def solve(r, c, g):\n    return [0]\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nket = solve(r, c, g)\nprint(*ket)",
  idea: "Mỗi hàng lấy cột trái nhất của giá trị lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "vungmax",
  cat: "luoi",
  level: "nc",
  rank: 11,
  title: "VÙNG SỐ MỘT",
  tep: "VUNGMAX",
  story: "Trên sân khấu hành lang tầng một, đội sao đỏ đang tập một tiết mục. Hiếu phụ trách tìm vùng số 1 liền nhau lớn nhất. Ô số 1 kề bốn hướng thì cùng, và cô yêu cầu cả lớp nhắc lại thật chậm từng ý của quy tắc cho đến khi bạn nào cũng gật đầu. Đếm số ô của từng vùng số 1 rồi lấy vùng có nhiều ô nhất, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ vùng ba ô số 1 lớn hơn vùng một ô. Viết kết quả của số ô của vùng số 1 lớn nhất.",
  yeuCau: "Hai ô mang số 1 thuộc cùng một vùng nếu đi được từ ô này sang ô kia bằng các bước lên, xuống, trái, phải qua toàn ô số 1. Tìm số ô của vùng lớn nhất. Bảng không có ô 1 thì kết quả là 0.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 25). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 25). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — ô 1 là đất và ô 0 là nước (0 ≤ mỗi số ≤ 1).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 25; 1 ≤ c ≤ 25; 0 ≤ mỗi ô ≤ 1.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1; 60% số test còn lại ứng với 1 ≤ r ≤ 25; 1 ≤ c ≤ 25; 0 ≤ mỗi ô ≤ 1.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 0, "amax": 1} },
    { percent: 60, note: "1 ≤ r ≤ 25; 1 ≤ c ≤ 25; 0 ≤ mỗi ô ≤ 1", limit: {"rmin": 1, "rmax": 25, "cmin": 1, "cmax": 25, "amin": 0, "amax": 1} }
  ],
  examples: [
    { input: "3\n3\n1 1 0\n1 0 0\n0 0 1\n", output: "3", explain: "Dữ liệu vào là 3 , 3 , 1 1 0 , 1 0 0 , 0 0 1. Làm đúng quy tắc với dữ liệu đã cho thì được 3. Kết quả cần in là 3." },
    { input: "3\n3\n1 1 0\n0 0 1\n0 0 1\n", output: "2", explain: "Dữ liệu vào là 3 , 3 , 1 1 0 , 0 0 1 , 0 0 1. Làm đúng quy tắc với dữ liệu đã cho thì được 2. Kết quả cần in là 2." },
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
  let best = 0;
  let sr = 0;
  let sc = 0;
  let p = 0;
  let size = 0;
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
    best = 0;
    i = 0;
    while ((i<r)) {
      j = 0;
      while ((j<c)) {
        if ((g[i][j]===1)) {
          if ((seen[i][j]===0)) {
            sr = [];
            sc = [];
            sr.push(i);
            sc.push(j);
            seen[i][j] = 1;
            p = 0;
            size = 0;
            while ((p<(sr).length)) {
              x = sr[p];
              y = sc[p];
              p = ((p)+(1));
              size = ((size)+(1));
              if ((x>0)) {
                if ((g[((x)-(1))][y]===1)) {
                  if ((seen[((x)-(1))][y]===0)) {
                    seen[((x)-(1))][y] = 1;
                    sr.push(((x)-(1)));
                    sc.push(y);
                  }
                }
              }
              if ((((x)+(1))<r)) {
                if ((g[((x)+(1))][y]===1)) {
                  if ((seen[((x)+(1))][y]===0)) {
                    seen[((x)+(1))][y] = 1;
                    sr.push(((x)+(1)));
                    sc.push(y);
                  }
                }
              }
              if ((y>0)) {
                if ((g[x][((y)-(1))]===1)) {
                  if ((seen[x][((y)-(1))]===0)) {
                    seen[x][((y)-(1))] = 1;
                    sr.push(x);
                    sc.push(((y)-(1)));
                  }
                }
              }
              if ((((y)+(1))<c)) {
                if ((g[x][((y)+(1))]===1)) {
                  if ((seen[x][((y)+(1))]===0)) {
                    seen[x][((y)+(1))] = 1;
                    sr.push(x);
                    sc.push(((y)+(1)));
                  }
                }
              }
            }
            if ((size>best)) {
              best = size;
            }
          }
        }
        j = ((j)+(1));
      }
      i = ((i)+(1));
    }
    return best;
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
  dapAn: { python: "def solve(r, c, g):\n    seen = []\n    i = 0\n    while i < r:\n        row = []\n        j = 0\n        while j < c:\n            row.append(0)\n            j = j + 1\n        seen.append(row)\n        i = i + 1\n    best = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if g[i][j] == 1:\n                if seen[i][j] == 0:\n                    sr = []\n                    sc = []\n                    sr.append(i)\n                    sc.append(j)\n                    seen[i][j] = 1\n                    p = 0\n                    size = 0\n                    while p < len(sr):\n                        x = sr[p]\n                        y = sc[p]\n                        p = p + 1\n                        size = size + 1\n                        if x > 0:\n                            if g[x - 1][y] == 1:\n                                if seen[x - 1][y] == 0:\n                                    seen[x - 1][y] = 1\n                                    sr.append(x - 1)\n                                    sc.append(y)\n                        if x + 1 < r:\n                            if g[x + 1][y] == 1:\n                                if seen[x + 1][y] == 0:\n                                    seen[x + 1][y] = 1\n                                    sr.append(x + 1)\n                                    sc.append(y)\n                        if y > 0:\n                            if g[x][y - 1] == 1:\n                                if seen[x][y - 1] == 0:\n                                    seen[x][y - 1] = 1\n                                    sr.append(x)\n                                    sc.append(y - 1)\n                        if y + 1 < c:\n                            if g[x][y + 1] == 1:\n                                if seen[x][y + 1] == 0:\n                                    seen[x][y + 1] = 1\n                                    sr.append(x)\n                                    sc.append(y + 1)\n                    if size > best:\n                        best = size\n            j = j + 1\n        i = i + 1\n    return best\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Loang bốn hướng trên ô 1 và giữ kích thước lớn nhất.",
  choAm: false
});

SoanDe.dangKyBai({
  id: "capkeo",
  cat: "luoi",
  level: "nc",
  rank: 12,
  title: "CẶP Ô BẰNG NHAU",
  tep: "CAPKEO",
  story: "Mưa lất phất ngoài cửa, câu lạc bộ tin học ở lại phòng truyền thống. Ly đề nghị cả lớp đếm cặp ô kề nhau cùng số. Ô kề ngang hoặc kề dọc mới, và cô hỏi lại vài bạn ở cuối lớp để chắc rằng quy tắc đã được nghe đủ và rõ. Hai ô đứng kề và bằng nhau thì đếm ô chéo không tính, cho đủ, thật kỹ, lần nữa, cho rõ ràng, theo đúng thứ tự. Ví dụ hai hàng 1 1 0 và 1 0 0 có 4 cặp. Tìm giúp tổ số cặp ô kề cạnh mang cùng một số.",
  yeuCau: "Đếm số cặp ô kề nhau theo chiều ngang hoặc chiều dọc và mang cùng một số. Hai ô chéo nhau không tính. Mỗi cặp chỉ tính một lần.",
  inputSpec: "Dòng 1 ghi số nguyên r — số hàng (1 ≤ r ≤ 40). Dòng 2 ghi số nguyên c — số cột (1 ≤ c ≤ 40). r dòng tiếp theo, mỗi dòng c số nguyên cách nhau bởi dấu cách — các ô của bảng (0 ≤ mỗi số ≤ 20).",
  outputSpec: "In ra một số nguyên là kết quả cần tìm.",
  gioiHan: "1 ≤ r ≤ 40; 1 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 20.",
  rangBuoc: "Có 40% số test ứng với 1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 6; 60% số test còn lại ứng với 1 ≤ r ≤ 40; 1 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 20.",
  kieu: "so",
  subs: [
    { percent: 40, note: "1 ≤ r ≤ 6; 1 ≤ c ≤ 6; 0 ≤ mỗi ô ≤ 6", limit: {"rmin": 1, "rmax": 6, "cmin": 1, "cmax": 6, "amin": 0, "amax": 6} },
    { percent: 60, note: "1 ≤ r ≤ 40; 1 ≤ c ≤ 40; 0 ≤ mỗi ô ≤ 20", limit: {"rmin": 1, "rmax": 40, "cmin": 1, "cmax": 40, "amin": 0, "amax": 20} }
  ],
  examples: [
    { input: "2\n3\n1 1 0\n1 0 0\n", output: "4", explain: "Dữ liệu vào là 2 , 3 , 1 1 0 , 1 0 0. Làm đúng quy tắc với dữ liệu đã cho thì được 4. Kết quả cần in là 4." },
    { input: "2\n3\n1 1 2\n1 1 2\n", output: "5", explain: "Dữ liệu vào là 2 , 3 , 1 1 2 , 1 1 2. Làm đúng quy tắc với dữ liệu đã cho thì được 5. Kết quả cần in là 5." },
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
        if ((((j)+(1))<c)) {
          if ((g[i][j]===g[i][((j)+(1))])) {
            d = ((d)+(1));
          }
        }
        if ((((i)+(1))<r)) {
          if ((g[i][j]===g[((i)+(1))][j])) {
            d = ((d)+(1));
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
  dapAn: { python: "def solve(r, c, g):\n    d = 0\n    i = 0\n    while i < r:\n        j = 0\n        while j < c:\n            if j + 1 < c:\n                if g[i][j] == g[i][j + 1]:\n                    d = d + 1\n            if i + 1 < r:\n                if g[i][j] == g[i + 1][j]:\n                    d = d + 1\n            j = j + 1\n        i = i + 1\n    return d\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))" },
  starter: "def solve(r, c, g):\n    return 0\n\nr = int(input())\nc = int(input())\ng = []\nfor _ in range(r):\n    g.append(list(map(int, input().split())))\nprint(solve(r, c, g))",
  idea: "Đếm cạnh ngang và dọc nối hai ô bằng nhau.",
  choAm: false
});

