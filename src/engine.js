/* global self */
function ce(e){if(!e?.length)return``;let t=[],n=(e,r)=>{let i=`    `.repeat(r),a=e.match(/^(nếu .+?) thì (.+)$/);if(a){t.push(`${i}${a[1]} thì`),n(a[2],r+1);return}let o=e.match(/^(lặp [^:]+):\s*(.+)$/);o?(t.push(`${i}${o[1]}`),n(o[2],r+1)):t.push(`${i}${e}`)};for(let r of e)r.k===`note`?(t.push(``),t.push(`    # ${r.t}`)):r.k===`hat`?t.push(r.t):n(r.t,1);return`${t.join(`
`).replace(/\n{3,}/g,`

`).replace(/^\n+|\n+$/g,``)}\n`}var le=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`;function ue(e){let t=e>>>0||1,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);return{next:n,int(e,t){return e+Math.floor(n()*(t-e+1))},pick(e){return e[Math.floor(n()*e.length)]},shuffle(e){let t=[...e];for(let e=t.length-1;e>0;e--){let r=Math.floor(n()*(e+1)),i=t[e];t[e]=t[r],t[r]=i}return t}}}function C(e){return e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).split(`
`).map(e=>e.trimEnd()).join(`
`).trim()}function w(e){return Math.round(e*100)/100}function de(e){let t=typeof e==`bigint`?e.toString():String(Math.trunc(e)),n=t.startsWith(`-`),r=n?t.slice(1):t;return`${n?`-`:``}${r.replace(/\B(?=(\d{3})+(?!\d))/g,` `)}`}function T(e){let t=w(Math.abs(e)),[n,r]=(Number.isInteger(t)?String(t):String(t).replace(`.`,`,`)).split(`,`),i=`${n.replace(/\B(?=(\d{3})+(?!\d))/g,` `)}${r?`,${r}`:``}`;return e<0?`-${i}`:i}var fe=[{id:`de`,label:`Dễ`,hint:`Vòng lặp và rẽ nhánh, số nhỏ, làm tay được`},{id:`tb`,label:`Trung bình`,hint:`Vài bước xử lý, dữ liệu vừa, có subtest khó hơn`},{id:`nc`,label:`Nâng cao`,hint:`Subtest cuối số rất lớn, cần công thức`}],pe=[{id:`phuong`,label:`Cấp phường`,minutes:90,points:[2.5,2.5,2.5,2.5],org:`HỘI THI TIN HỌC TRẺ CẤP PHƯỜNG`,headline:`ĐỀ THI BẢNG A1 – KHỐI TIỂU HỌC`},{id:`thanhpho`,label:`Cấp thành phố`,minutes:100,points:[2.5,2.5,2.5,2.5],org:`HỘI THI TIN HỌC TRẺ THÀNH PHỐ ĐÀ NẴNG`,headline:`ĐỀ THI BẢNG A1 – CẤP TIỂU HỌC`},{id:`tinh`,label:`Cấp tỉnh`,minutes:100,points:[20,20,30,30],org:`HỘI THI TIN HỌC TRẺ CẤP TỈNH`,headline:`ĐỀ THI BẢNG A1 – TIỂU HỌC`}];function me(e){return pe.find(t=>t.id===e)??pe[0]}function he(e){
  // Mã đề: sau phép XOR phải >>> 0. XOR trên số 32-bit có thể ra số âm;
  // số âm làm le[chỉ số] thành undefined và mã đề hiện chữ "undefined".
  let t = (e >>> 0) || 1;
  let n = "";
  for (let i = 0; i < 4; i++) {
    const idx = t % 32;
    const ch = le.charAt(idx);
    if (!ch) throw new Error("Mã đề lỗi");
    n += ch;
    t = (Math.floor(t / 32) ^ (t * 17 + 9)) >>> 0;
  }
  return "A1-" + n;
}function E(e){return e.map(String).join(`
`)+`
`}function D(e,t,n,r,i){let a=new Set,o=[];for(let t of i){let n=C(t);if(a.has(n))continue;a.add(n);let r=t.endsWith(`
`)?t:`${t}\n`;o.push({input:r,output:e(r)})}return{label:t.replaceAll(`Subtest`,`Subtest`),percent:n,note:r,tests:o}}function O(e,t){for(let n of t){let t=e(n.input);if(C(t)!==C(n.output))throw Error(`Sample lệch: mong ${n.output} được ${t} với input ${JSON.stringify(n.input)}`)}}function ge(e){return BigInt(e)}function _e(e,t,n){return e*t+n*e*(e-1n)/2n}function ve(e,t){return e/t}function ye(e,t){let n=e<0n?-e:e,r=t<0n?-t:t;for(;r;){let e=n%r;n=r,r=e}return n}function be(e,t){let n=(e+1n)/2n,r=e/2n,i=(t+1n)/2n,a=t/2n,o=n*i+r*a;return[e*t-o,o]}function xe(e){if(e<=0n)return 0n;let t=0n,n=1n,r=1n;for(;n*10n<=e;)t+=n*9n*r,n*=10n,r+=1n;return t+=(e-n+1n)*r,t}function k(e){if(e<=0n)return 0n;let t=1n;for(;xe(t)<e;)t*=2n;let n=1n;for(;n<=t;){let r=(n+t)/2n,i=xe(r);if(i===e)return r;i<e?n=r+1n:t=r-1n}return 0n}function A(e,t){return(t-1n)/10n-e/10n}var Se=[4,3,2,1,0,1,2,1,0,1];function Ce(e){let t=e.trim(),n=0;for(let e of t)n+=Se[Number(e)]??0;return n}function we(e){let t=[...e].sort((e,t)=>e<t?-1:+(e>t)),n=t[1]-t[0];n<0n&&(n=-n);for(let e=1;e<t.length;e++){let r=t[e]-t[e-1];r<0n&&(r=-r),r<n&&(n=r)}return n}function Te(e){let t=0,n=Math.floor(e/210);for(let r=0;r<=n;r++){let n=e-r*210,i=Math.floor(n/38);for(let e=0;e<=i;e++){let i=n-e*38,a=r*30+e*5+Math.floor(i/9);a>t&&(t=a)}}return t}function Ee(e){let t=[...e].sort((e,t)=>e-t),n=1,r=1;for(let e=1;e<t.length;e++)t[e]===t[e-1]+1?r+=1:r=1,r>n&&(n=r);return t.length?n:0}function j(e){let t=0n;for(let n of e)t+=n;let n=0n,r=0n;for(let i=0;i<e.length-1;i++){n+=e[i];let a=n*(t-n);a>r&&(r=a)}return r}function De(e,t){let n=e/5n;if(t<=n)return 5n*t;let r=e/3n-e/15n;if(t<=n+r){let r=t-n,i=e/3n,a=(e,t)=>t<e?0n:t-e+1n-(t/5n-(e-1n)/5n),o=1n,s=i;for(;o<s;){let e=(o+s+1n)/2n;a(e,i)>=r?o=e:s=e-1n}return o*3n}let i=t-n-r,a=e=>e-e/3n-e/5n+e/15n,o=1n,s=e;for(;o<s;){let e=(o+s)/2n;a(e)>=i?s=e:o=e+1n}return o}function Oe(e){let t=e.replace(/\D/g,``),n=t.replace(/^0+/,``);n||=`0`,t||(n=`0`);let r=-1;for(let e=0;e<t.length;e++)(t[e]===`0`||t[e]===`5`)&&(r=e);let i=`KHONG`;r>=0&&(i=t.slice(0,r+1).replace(/^0+/,``)||`0`);let a=e.match(/\d+/g)??[],o=0n;for(let e of a)o+=BigInt(e);return`${n}\n${i}\n${o.toString()}`}function ke(e,t){let n=C(e).split(`
`),r=Number(n[0]),i=n[1]??``,a=C(t);if(!Number.isFinite(r)||r<=0)return!1;let o=e=>{let t=new Map;for(let n of e)t.set(n,(t.get(n)??0)+1);return[...t.entries()].sort((e,t)=>e[0]<t[0]?-1:1)};if(!(i.length%r===0&&o(i).every(([,e])=>e%r===0)))return a===`-1`;if(a===`-1`||a.length!==i.length)return!1;let s=i.length/r;if(a.slice(0,s).repeat(r)!==a)return!1;let c=o(a),l=o(i);return c.length===l.length&&c.every((e,t)=>e[0]===l[t][0]&&e[1]===l[t][1])}function Ae(e,t,n,r){return e===`chuoiLap`?ke(t,n):C(n)===C(r)}function je(e,t,n,r){return e<t?1:e<n?2:e<=r?3:4}function Me(e){return e>=4n&&e%2n==0n?`YES`:`NO`}function Ne(e){let t=e.trim();for(let e=1;e<t.length;e++)if(Math.abs(Number(t[e])-Number(t[e-1]))===1)return`YES`;return`NO`}var Pe=`1357902468`;function Fe(e){let t=``;for(let n=0;n<e;n++)t+=Pe[n%10];return t}function Ie(e,t){let n=Fe(t).split(``),r=e.int(0,t-2),i=Number(n[r]),a=i<9?i+1:i-1;return n[r+1]=String(a),n.join(``)}var Le=[{id:`capSo`,levels:[`de`,`tb`,`nc`],build(e,t){let n=e=>{let[t,n,r]=C(e).split(/\s+/).map(e=>BigInt(e));return _e(t,n,r).toString()},r=[{input:E([5,2,3]),output:`40`,explain:`Các cột cao 2, 5, 8, 11 và 14. Tổng là 40.`},{input:E([4,1,1]),output:`10`,explain:`Các cột cao 1, 2, 3, 4. Tổng là 10.`}];O(n,r);let i=(t,n)=>E([e.int(1,t),e.int(1,n),e.int(1,n)]),a,o;return t===`de`?(o=`1 ≤ N ≤ 100, 1 ≤ A, D ≤ 50. Mỗi số một dòng.`,a=[D(n,`Subtest 1`,40,`N ≤ 15.`,[E([1,4,2]),i(15,20),i(15,20),E([15,1,1])]),D(n,`Subtest 2`,60,`N ≤ 100.`,[i(100,50),i(100,50),E([100,50,50]),i(100,50)])]):t===`tb`?(o=`1 ≤ N ≤ 100 000, 1 ≤ A, D ≤ 1 000.`,a=[D(n,`Subtest 1`,40,`N ≤ 1 000.`,[i(1e3,100),i(1e3,100),i(500,50),E([1e3,3,2])]),D(n,`Subtest 2`,60,`N ≤ 100 000.`,[i(1e5,1e3),E([1e5,1e3,1e3]),i(1e5,1e3),i(8e4,100)])]):(o=`1 ≤ N ≤ 10^12, 1 ≤ A, D ≤ 10^6. N lớn thì không kịp nếu cộng từng cột.`,a=[D(n,`Subtest 1`,30,`N ≤ 100.`,[i(100,50),E([100,9,9]),i(80,40),i(60,20)]),D(n,`Subtest 2`,30,`N ≤ 1 000 000.`,[E([1e6,5,5]),i(1e6,1e3),i(5e5,100),i(999999,7)]),D(n,`Subtest 3`,40,`N ≤ 10^12.`,[E([`1000000000000`,1,1]),E([`1000000000000`,`1000000`,`1000000`]),E([String(e.int(1e11,0xe8d4a51000)),e.int(1,1e3),e.int(1,1e3)]),E([`999999999999`,2,3])])]),{family:`capSo`,title:`Cột cờ sân trường`,story:[`Sân trường Huỳnh Ngọc Huệ dựng một hàng cột cờ cho hội khỏe. Cột thứ nhất cao A mét. Mỗi cột tiếp theo cao hơn cột đứng trước đúng D mét.`,`Có tất cả N cột. Em hãy tính tổng chiều cao của mọi cột.`],inputSpec:`Ba dòng, mỗi dòng một số nguyên N, A, D.`,outputSpec:`Một số nguyên là tổng chiều cao.`,constraints:[o],samples:r,subtasks:a,python:`n = int(input())
a = int(input())
d = int(input())
print(n * a + d * n * (n - 1) // 2)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [Số cột N] và chờ`},{k:`set`,t:`đặt [N] thành (đáp án)`},{k:`ask`,t:`hỏi [Chiều cao cột đầu A] và chờ`},{k:`set`,t:`đặt [A] thành (đáp án)`},{k:`ask`,t:`hỏi [Chênh mỗi cột D] và chờ`},{k:`set`,t:`đặt [D] thành (đáp án)`},{k:`set`,t:`đặt [KQ] thành (N × A) + (D × N × (N − 1) / 2)`},{k:`say`,t:`nói (KQ)`}],idea:`Đây là tổng một dãy số cách đều: A + (A+D) + … có N số. Công thức N×A + D×N×(N−1)/2. Với N nhỏ có thể dùng vòng lặp cộng dần. Với N đến 10^12 phải dùng công thức, không cộng từng cột.`,starter:`n = int(input())
a = int(input())
d = int(input())
kq = 0
# Em tính tổng chiều cao vào biến kq
print(kq)
`}}},{id:`mocQua`,levels:[`de`,`tb`,`nc`],build(e,t){let n=t===`de`?e.int(2,4):e.int(3,8),r=n+e.int(2,4),i=r+e.int(2,5),a=e=>String(je(Number(C(e)),n,r,i)),o=n+1,s=[{input:E([o]),output:String(je(o,n,r,i)),explain:`${o} nằm từ ${n} đến dưới ${r}, nên được 2 phần quà.`},{input:E([0]),output:`1`,explain:`0 nhỏ hơn ${n}, nên được 1 phần quà.`},{input:E([i+3]),output:`4`,explain:`${i+3} lớn hơn ${i}, nên được 4 phần quà.`}];O(a,s);let c=t===`de`?80:t===`tb`?5e3:1e6,l=()=>E([e.int(0,c)]),u=[E([0]),E([n-1]),E([n]),E([r]),E([i]),E([i+1]),E([c])],d=t===`nc`?[D(a,`Subtest 1`,30,`N ≤ 100.`,u.slice(0,4).map(e=>e)),D(a,`Subtest 2`,30,`N ≤ 10 000.`,[l(),l(),E([5e3]),E([1e4])]),D(a,`Subtest 3`,40,`N ≤ ${de(c)}.`,[l(),E([c]),l(),l()])]:[D(a,`Subtest 1`,40,`N ≤ 30.`,[E([0]),E([n]),E([Math.min(30,i)]),E([e.int(0,30)])]),D(a,`Subtest 2`,60,`N ≤ ${de(c)}.`,[l(),l(),E([c]),E([r])])];return{family:`mocQua`,title:`Quà phiên chợ`,story:[`Ở phiên chợ ẩm thực cuối năm, mỗi bạn mua N món hàng thì được tặng quà mang về. Cô phụ trách quy định:`,`Nếu N < ${n} thì được 1 phần quà. Nếu ${n} ≤ N < ${r} thì được 2 phần quà. Nếu ${r} ≤ N ≤ ${i} thì được 3 phần quà. Nếu N > ${i} thì được 4 phần quà.`,`Em hãy tính số phần quà bạn đó nhận được.`],inputSpec:`Một dòng duy nhất là số nguyên N (N ≥ 0).`,outputSpec:`Một số nguyên là số phần quà.`,constraints:[t===`de`?`0 ≤ N ≤ 80.`:t===`tb`?`0 ≤ N ≤ 5 000.`:`0 ≤ N ≤ 1 000 000.`],samples:s.slice(0,2),subtasks:d,python:`n = int(input())
if n < ${n}:
    print(1)
elif n < ${r}:
    print(2)
elif n <= ${i}:
    print(3)
else:
    print(4)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [Số món N] và chờ`},{k:`set`,t:`đặt [N] thành (đáp án)`},{k:`if`,t:`nếu N < ${n} thì đặt [KQ] thành 1`},{k:`if`,t:`nếu không mà N < ${r} thì đặt [KQ] thành 2`},{k:`if`,t:`nếu không mà N ≤ ${i} thì đặt [KQ] thành 3`},{k:`if`,t:`nếu không thì đặt [KQ] thành 4`},{k:`say`,t:`nói (KQ)`}],idea:`Đọc một số rồi rẽ nhánh đúng thứ tự từ mốc nhỏ đến mốc lớn. Chú ý dấu < và ≤: đúng biên phải rơi vào nhánh bài yêu cầu.`,starter:`n = int(input())
kq = 1
# Em đổi kq theo các mốc trong đề
print(kq)
`}}},{id:`demBoi`,levels:[`de`,`tb`,`nc`],build(e,t){let n=e=>{let[t,n]=C(e).split(/\s+/).map(e=>BigInt(e));return ve(t,n).toString()},r=[{input:E([10,3]),output:`3`,explain:`Các số 3, 6, 9 chia hết cho 3. Có 3 bạn được quà.`},{input:E([12,4]),output:`3`,explain:`Các số 4, 8, 12 chia hết cho 4. Có 3 bạn.`}];O(n,r);let i=(t,n)=>E([e.int(1,t),e.int(1,n)]),a=t===`de`?[D(n,`Subtest 1`,40,`N ≤ 30.`,[E([1,1]),i(30,10),E([30,7]),i(20,5)]),D(n,`Subtest 2`,60,`N ≤ 2 000.`,[i(2e3,100),E([2e3,1]),i(1500,40),E([999,10])])]:t===`tb`?[D(n,`Subtest 1`,40,`N ≤ 10 000.`,[i(1e4,100),E([1e4,1]),i(8e3,50),E([1,1])]),D(n,`Subtest 2`,60,`N ≤ 1 000 000.`,[E([1e6,1]),i(1e6,1e5),E([1e6,7]),i(9e5,13)])]:[D(n,`Subtest 1`,30,`N ≤ 1 000.`,[i(1e3,50),E([1e3,1]),i(500,9),E([2,2])]),D(n,`Subtest 2`,30,`N ≤ 1 000 000.`,[E([1e6,3]),i(1e6,99),E([999999,1e3]),i(8e5,7)]),D(n,`Subtest 3`,40,`N ≤ 10^12.`,[E([`1000000000000`,1]),E([`1000000000000`,`1000000`]),E([`999999999999`,3]),E([String(e.int(2,9))+`0`.repeat(11),e.int(2,1e3)])])];return{family:`demBoi`,title:`Diều được nhận quà`,story:[`Lễ hội thả diều trên bãi biển có N chiếc diều, đánh số từ 1 đến N. Ban tổ chức tặng quà cho những chiếc mang số chia hết cho M.`,`Em hãy đếm có bao nhiêu chiếc diều được nhận quà.`],inputSpec:`Dòng 1: số N. Dòng 2: số M.`,outputSpec:`Một số nguyên là số diều được quà.`,constraints:[t===`de`?`1 ≤ N ≤ 2 000, 1 ≤ M ≤ 100.`:t===`tb`?`1 ≤ N ≤ 1 000 000, 1 ≤ M ≤ 100 000.`:`1 ≤ N ≤ 10^12, 1 ≤ M ≤ 1 000 000.`],samples:r,subtasks:a,python:`n = int(input())
m = int(input())
print(n // m)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [N] và chờ`},{k:`set`,t:`đặt [N] thành (đáp án)`},{k:`ask`,t:`hỏi [M] và chờ`},{k:`set`,t:`đặt [M] thành (đáp án)`},{k:`set`,t:`đặt [KQ] thành (phần nguyên của N / M)`},{k:`say`,t:`nói (KQ)`},{k:`note`,t:`Với N nhỏ có thể đếm bằng vòng lặp từ 1 đến N. Với N rất lớn chỉ cần phép chia lấy phần nguyên.`}],idea:`Trong các số 1, 2, …, N có đúng phần nguyên của N/M số chia hết cho M. Ví dụ 10 chia 3 được 3 (bỏ phần dư).`,starter:`n = int(input())
m = int(input())
kq = 0
print(kq)
`}}},{id:`haiTich`,levels:[`de`,`tb`,`nc`],build(e,t){let n=e=>{let[t,n,r]=C(e).split(/\s+/).map(e=>BigInt(e));return`${t*n} ${t*r}`},r=[{input:E([10,5,2]),output:`50 20`,explain:`10 tầng, mỗi tầng thắp 5 phút và cần 2 que diêm: 10×5 = 50 phút, 10×2 = 20 que diêm.`},{input:E([15,4,3]),output:`60 45`,explain:`15 tầng, mỗi tầng thắp 4 phút và cần 3 que diêm: 15×4 = 60 phút, 15×3 = 45 que diêm.`}];O(n,r);let i=t=>E([e.int(1,t),e.int(1,t),e.int(1,t)]),a=t===`de`?[D(n,`Subtest 1`,40,`N, A, B ≤ 20.`,[E([1,1,1]),i(20),i(20),E([20,20,20])]),D(n,`Subtest 2`,60,`N, A, B ≤ 200.`,[i(200),E([200,1,200]),i(200),i(150)])]:t===`tb`?[D(n,`Subtest 1`,40,`Mỗi số ≤ 1 000.`,[i(1e3),E([1e3,1e3,1]),i(800),i(2)]),D(n,`Subtest 2`,60,`Mỗi số ≤ 100 000.`,[E([1e5,1e5,1e5]),i(1e5),i(99999),i(5e4)])]:[D(n,`Subtest 1`,30,`Mỗi số ≤ 1 000.`,[i(1e3),E([2,3,4]),i(100),i(999)]),D(n,`Subtest 2`,30,`Mỗi số ≤ 1 000 000.`,[E([1e6,1e6,2]),i(1e6),i(8),i(777777)]),D(n,`Subtest 3`,40,`Mỗi số ≤ 10^9.`,[E([`1000000000`,`1000000000`,`1000000000`]),E([`1000000000`,3,7]),E([e.int(1e5,999999),`1000000000`,1]),E([`999999999`,`999999999`,1])])];return{family:`haiTich`,title:`Đêm hội đèn kéo quân`,story:[`Để dựng đèn kéo quân, các bạn xếp N tầng đèn. Mỗi tầng cần A phút để thắp xong và B que diêm để mồi lửa.`,`Em hãy tính tổng số phút thắp hết mọi tầng và tổng số que diêm cần dùng.`],inputSpec:`Ba dòng: N, A, B. Cả ba đều là số nguyên dương.`,outputSpec:`Hai số X và Y cách nhau một dấu cách. X là tổng phút, Y là tổng que diêm.`,constraints:[t===`de`?`1 ≤ N, A, B ≤ 200.`:t===`tb`?`1 ≤ N, A, B ≤ 100 000.`:`1 ≤ N, A, B ≤ 10^9.`],samples:r,subtasks:a,python:`n = int(input())
a = int(input())
b = int(input())
print(n * a, n * b)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [N] và chờ → đặt [N]`},{k:`ask`,t:`hỏi [A] và chờ → đặt [A]`},{k:`ask`,t:`hỏi [B] và chờ → đặt [B]`},{k:`set`,t:`đặt [phút] thành (N × A)`},{k:`set`,t:`đặt [diêm] thành (N × B)`},{k:`set`,t:`đặt [KQ] thành (nối phút, dấu cách, và diêm)`},{k:`say`,t:`nói (KQ)`}],idea:`Đề cho sẵn số tầng N. Mỗi tầng cần A phút và B que diêm, nên nhân thẳng: X = N×A, Y = N×B.`,starter:`n = int(input())
a = int(input())
b = int(input())
print(0, 0)
`}}},{id:`tachLe`,levels:[`de`,`tb`,`nc`],build(e,t){let n=e=>Me(BigInt(C(e))),r=[{input:E([12]),output:`YES`,explain:`12 = 3 + 9 hoặc 5 + 7. Hai số lẻ khác nhau.`},{input:E([7]),output:`NO`,explain:`7 là số lẻ. Tổng hai số lẻ luôn là số chẵn, nên không tách được.`}];O(n,r);let i=e=>E([e]),a=t===`de`?[D(n,`Subtest 1`,40,`N ≤ 30.`,[i(1),i(2),i(3),i(4),i(9),i(30)].slice(0,4)),D(n,`Subtest 2`,60,`N ≤ 1 000.`,[i(1e3),i(999),i(8),i(e.int(31,1e3))])]:t===`tb`?[D(n,`Subtest 1`,40,`N ≤ 10 000.`,[i(2),i(4),i(15),i(1e4)]),D(n,`Subtest 2`,60,`N ≤ 10^9.`,[i(1e9),i(999999999),i(e.int(1,1e9)),i(6)])]:[D(n,`Subtest 1`,30,`N ≤ 100.`,[i(1),i(2),i(7),i(100)]),D(n,`Subtest 2`,30,`N ≤ 10^12.`,[i(`1000000000000`),i(`999999999999`),i(`18`),i(`3`)]),D(n,`Subtest 3`,40,`N có không quá 200 chữ số.`,[i(`9`.repeat(80)),i(`2`+`0`.repeat(60)),i(`1`+`0`.repeat(40)),i(`8`)])];return{family:`tachLe`,title:`Tách hai số lẻ`,story:[`Cô giáo đưa một số tự nhiên N và hỏi: có tách N thành tổng của hai số lẻ khác nhau được không?`,`Nếu tách được, in YES. Nếu không, in NO.`],inputSpec:`Một dòng là số tự nhiên N (N ≥ 1).`,outputSpec:`YES hoặc NO.`,constraints:[t===`de`?`1 ≤ N ≤ 1 000.`:t===`tb`?`1 ≤ N ≤ 10^9.`:`1 ≤ N và N có không quá 200 chữ số.`],samples:r,subtasks:a,python:`n = int(input())
print("YES" if n >= 4 and n % 2 == 0 else "NO")`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [N] và chờ`},{k:`set`,t:`đặt [N] thành (đáp án)`},{k:`if`,t:`nếu (N ≥ 4) và (N chia 2 dư 0) thì đặt [KQ] thành YES`},{k:`if`,t:`nếu không thì đặt [KQ] thành NO`},{k:`say`,t:`nói (KQ)`}],idea:`Hai số lẻ cộng lại luôn ra số chẵn. Muốn hai số lẻ khác nhau thì N phải chẵn và N ≥ 4 (ví dụ 1 và N−1). N = 2 chỉ có 1+1, hai số không khác nhau. N lẻ thì in NO.`,starter:`n = int(input())
print("NO")
`}}},{id:`hieuMin`,levels:[`de`,`tb`,`nc`],build(e,t){let n=e=>we(C(e).split(/\s+/).map(e=>BigInt(e))).toString(),r=[{input:E([1,5,2,7]),output:`1`,explain:`Các cặp hiệu là 4, 1, 6, 3, 2, 5. Nhỏ nhất là |1−2| = 1.`},{input:E([10,10,3,8]),output:`0`,explain:`Hai số 10 bằng nhau, hiệu nhỏ nhất là 0.`}];O(n,r);let i=t=>E([e.int(1,t),e.int(1,t),e.int(1,t),e.int(1,t)]),a=t===`de`?[D(n,`Subtest 1`,40,`Mỗi số ≤ 20.`,[i(20),E([4,4,4,4]),i(10),E([1,2,3,9])]),D(n,`Subtest 2`,60,`Mỗi số ≤ 1 000.`,[i(1e3),i(1e3),E([1,1e3,500,501]),i(100)])]:t===`tb`?[D(n,`Subtest 1`,40,`Mỗi số ≤ 10 000.`,[i(1e4),E([1,2,3,4]),i(100),i(9999)]),D(n,`Subtest 2`,60,`Mỗi số ≤ 10^9.`,[E([1,1e9,1e9,7]),i(1e9),i(1e6),i(50)])]:[D(n,`Subtest 1`,30,`Mỗi số ≤ 1 000.`,[i(1e3),E([8,1,8,3]),i(20),i(500)]),D(n,`Subtest 2`,30,`Mỗi số ≤ 10^9.`,[i(1e9),E([5,5,9,1e9]),i(8),i(999999)]),D(n,`Subtest 3`,40,`Mỗi số ≤ 10^12.`,[E([`1`,`1000000000000`,`1000000000000`,`7`]),E([`999999999999`,`1000000000000`,`1`,`2`]),E([`123456789012`,`123456789013`,`5`,`9`]),E([`4`,`4`,`4`,`4`])])];return{family:`hieuMin`,title:`Hiệu nhỏ nhất`,story:[`Đội robot của lớp nhận bốn số đo. Để xem độ lệch nhỏ nhất, các bạn tìm hiệu nhỏ nhất giữa mọi cặp hai số khác nhau trong bốn số đó.`,`Hiệu của một cặp là trị tuyệt đối của phép trừ hai số.`],inputSpec:`Bốn dòng, mỗi dòng một số nguyên dương.`,outputSpec:`Một số nguyên là hiệu nhỏ nhất.`,constraints:[t===`de`?`1 ≤ mỗi số ≤ 1 000.`:t===`tb`?`1 ≤ mỗi số ≤ 10^9.`:`1 ≤ mỗi số ≤ 10^12.`],samples:r,subtasks:a,python:`a = int(input())
b = int(input())
c = int(input())
d = int(input())
xs = sorted([a, b, c, d])
best = xs[1] - xs[0]
for i in range(1, 4):
    best = min(best, xs[i] - xs[i - 1])
print(best)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi lần lượt 4 số, cất vào bốn biến`},{k:`note`,t:`So sánh 6 cặp. Đặt KQ bằng hiệu cặp đầu, rồi nếu cặp khác nhỏ hơn thì đổi KQ.`},{k:`set`,t:`hiệu một cặp = (số lớn − số nhỏ) trong hai số`},{k:`say`,t:`nói (KQ)`}],idea:`Chỉ có 6 cặp. Có thể xét hết. Cách gọn: sắp bốn số tăng dần, hiệu nhỏ nhất chắc nằm giữa hai số đứng cạnh nhau sau khi sắp.`,starter:`a = int(input())
b = int(input())
c = int(input())
d = int(input())
print(0)
`}}},{id:`ucln`,levels:[`de`,`tb`,`nc`],build(e,t){let n=e=>{let[t,n,r]=C(e).split(/\s+/).map(e=>BigInt(e)),i=ye(t,ye(n,r));return`${i} ${t/i} ${n/i} ${r/i}`},r=[{input:E([18,12,30]),output:`6 3 2 5`,explain:`Ước chung lớn nhất của 18, 12, 30 là 6. Mỗi túi: 3, 2 và 5.`},{input:E([7,5,3]),output:`1 7 5 3`,explain:`Ba số nguyên tố cùng nhau, chỉ đóng được 1 túi.`}];O(n,r);let i=t=>{let n=e.int(1,Math.max(1,Math.floor(t/5)));return E([n*e.int(1,5),n*e.int(1,5),n*e.int(1,5)])},a=t===`de`?[D(n,`Subtest 1`,40,`Mỗi số ≤ 50.`,[E([6,10,15]),i(40),E([8,8,8]),i(30)]),D(n,`Subtest 2`,60,`Mỗi số ≤ 2 000.`,[i(400),E([100,75,50]),i(300),E([1999,1999,1999])])]:t===`tb`?[D(n,`Subtest 1`,40,`Mỗi số ≤ 10 000.`,[i(2e3),E([12,18,24]),i(500),E([97,97,1])]),D(n,`Subtest 2`,60,`Mỗi số ≤ 100 000.`,[i(2e4),E([1e5,1e5,5e4]),i(15e3),i(9)])]:[D(n,`Subtest 1`,30,`Mỗi số ≤ 1 000.`,[i(200),E([18,12,30]),i(100),E([1,1,1])]),D(n,`Subtest 2`,30,`Mỗi số ≤ 100 000.`,[i(2e4),E([99991,1,99991]),i(8),i(5e3)]),D(n,`Subtest 3`,40,`Mỗi số ≤ 10^9.`,[E([10**9,10**9,10**9]),E([2310,30,2]),E([999999937,999999937,1]),i(1e5)])];return{family:`ucln`,title:`Chia túi quà`,story:[`Tổ văn nghệ gom được A hộp bánh, B hộp kẹo và C hộp trà. Các bạn muốn chia thành nhiều túi giống hệt nhau nhất có thể, mỗi túi có cùng số bánh, cùng số kẹo, cùng số trà, và không còn dư món nào.`,`Em hãy tìm số túi nhiều nhất, rồi số bánh, số kẹo, số trà trong mỗi túi.`],inputSpec:`Ba dòng: A, B, C.`,outputSpec:`Bốn số trên một dòng: số túi, số bánh mỗi túi, số kẹo mỗi túi, số trà mỗi túi.`,constraints:[t===`de`?`1 ≤ A, B, C ≤ 2 000.`:t===`tb`?`1 ≤ A, B, C ≤ 100 000.`:`1 ≤ A, B, C ≤ 10^9.`],samples:r,subtasks:a,python:`import math
a = int(input())
b = int(input())
c = int(input())
g = math.gcd(a, math.gcd(b, c))
print(g, a // g, b // g, c // g)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi A, B, C — mỗi số một lần hỏi`},{k:`note`,t:`Lặp: chừng nào B còn khác 0 thì đổi A thành B và B thành A dư B. Làm tương tự để lấy ước chung của cả ba.`},{k:`set`,t:`đặt [KQ] thành (ước, A/ước, B/ước, C/ước)`},{k:`say`,t:`nói (KQ)`}],idea:`Số túi nhiều nhất chính là ước chung lớn nhất của A, B, C. Mỗi túi nhận A/g bánh, B/g kẹo và C/g trà.`,starter:`a = int(input())
b = int(input())
c = int(input())
print(1, a, b, c)
`}}},{id:`tronChuc`,levels:[`de`,`tb`,`nc`],build(e,t){let n=e=>{let[t,n]=C(e).split(/\s+/).map(e=>BigInt(e));return A(t,n).toString()},r=[{input:E([5,31]),output:`3`,explain:`Các số tròn chục lớn hơn 5 và nhỏ hơn 31 là 10, 20, 30. Có 3 số.`},{input:E([10,20]),output:`0`,explain:`10 và 20 không được tính vì đề hỏi lớn hơn L và nhỏ hơn R.`}];O(n,r);let i=t=>{let n=e.int(0,t-1);return E([n,e.int(n+1,t)])},a=t===`de`?[D(n,`Subtest 1`,40,`R ≤ 100.`,[E([0,10]),E([1,11]),i(100),E([20,21])]),D(n,`Subtest 2`,60,`R ≤ 5 000.`,[i(5e3),E([0,5e3]),i(3e3),E([4990,5e3])])]:t===`tb`?[D(n,`Subtest 1`,40,`R ≤ 100 000.`,[i(1e5),E([1,1e5]),i(50),E([10,11])]),D(n,`Subtest 2`,60,`R ≤ 10^9.`,[E([0,1e9]),i(1e9),E([999999990,1e9]),i(1e6)])]:[D(n,`Subtest 1`,30,`R ≤ 1 000.`,[E([5,31]),E([0,1e3]),i(800),E([10,20])]),D(n,`Subtest 2`,30,`R ≤ 10^9.`,[E([0,1e9]),i(1e9),E([123456,987654321]),E([8,9])]),D(n,`Subtest 3`,40,`R ≤ 10^12.`,[E([`0`,`1000000000000`]),E([`1`,`1000000000000`]),E([`999999999990`,`1000000000000`]),E([`10`,`11`])])];return{family:`tronChuc`,title:`Số tròn chục`,story:[`Số tròn chục là số có chữ số hàng đơn vị bằng 0, như 10, 20, 30.`,`Cho hai số L và R. Em hãy đếm có bao nhiêu số tròn chục lớn hơn L và nhỏ hơn R.`],inputSpec:`Dòng 1: L. Dòng 2: R. Biết L < R.`,outputSpec:`Một số nguyên là kết quả đếm.`,constraints:[t===`de`?`0 ≤ L < R ≤ 5 000.`:t===`tb`?`0 ≤ L < R ≤ 10^9.`:`0 ≤ L < R ≤ 10^12.`],samples:r,subtasks:a,python:`l = int(input())
r = int(input())
print((r - 1) // 10 - l // 10)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [L] và chờ`},{k:`ask`,t:`hỏi [R] và chờ`},{k:`set`,t:`đặt [KQ] thành (phần nguyên của (R − 1) / 10) − (phần nguyên của L / 10)`},{k:`say`,t:`nói (KQ)`},{k:`note`,t:`Với R nhỏ có thể đếm từ L+1 đến R−1. Với R rất lớn phải dùng công thức.`}],idea:`Số tròn chục nhỏ hơn R là 0, 10, 20, … đến không vượt quá R−1, có (R−1)//10 + 1 số nếu tính cả 0. Những số không lớn hơn L cần bỏ. Công thức gọn: (R−1)//10 − L//10.`,starter:`l = int(input())
r = int(input())
print(0)
`}}},{id:`mayMan`,levels:[`de`,`tb`,`nc`],build(e,t){let n=e=>String(Ce(C(e))),r=[{input:E([7]),output:`1`,explain:`Đổi 7 thành 8, hết 1 lần tăng.`},{input:E([465]),output:`3`,explain:`4 giữ nguyên, 6 cách 4 hoặc 8 đúng 2, 5 cách 4 đúng 1. Tổng 3.`}];O(n,r);let i=(t,n=`0123456789`)=>{let r=String(e.int(1,9));for(let i=1;i<t;i++)r+=n[e.int(0,n.length-1)];return E([r])},a=t===`de`?[D(n,`Subtest 1`,40,`N có 1 chữ số.`,[E([4]),E([1]),E([5]),E([9])]),D(n,`Subtest 2`,60,`N ≤ 10 000.`,[i(2),i(3),i(4),E([4884])])]:t===`tb`?[D(n,`Subtest 1`,40,`Không quá 6 chữ số.`,[i(1),i(4),i(6),E([888888])]),D(n,`Subtest 2`,60,`Không quá 12 chữ số.`,[i(12),i(9),i(7),E([444444444444])])]:[D(n,`Subtest 1`,30,`Không quá 6 chữ số.`,[E([7]),E([465]),i(5),E([111111])]),D(n,`Subtest 2`,30,`Không quá 12 chữ số.`,[i(12),i(10),E([10**11]),i(8)]),D(n,`Subtest 3`,40,`Không quá 18 chữ số.`,[i(18),i(18),i(15),E([`4`.repeat(18)])])];return{family:`mayMan`,title:`Số may mắn`,story:[`Một số được gọi là số may mắn nếu mỗi chữ số của nó chỉ là 4 hoặc 8.`,`Mỗi lần, em được chọn một chữ số rồi tăng hoặc giảm đúng 1. Chữ số luôn nằm từ 0 đến 9. Hãy tìm số lần ít nhất để biến N thành số may mắn cùng số chữ số.`],inputSpec:`Một dòng là số tự nhiên N, không có số 0 đứng đầu.`,outputSpec:`Một số nguyên là số lần đổi ít nhất.`,constraints:[t===`de`?`1 ≤ N ≤ 10 000.`:t===`tb`?`N có từ 1 đến 12 chữ số.`:`N có từ 1 đến 18 chữ số.`],samples:r,subtasks:a,python:`s = input().strip()
cost = [4, 3, 2, 1, 0, 1, 2, 1, 0, 1]
print(sum(cost[int(ch)] for ch in s))`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [N] và chờ`},{k:`note`,t:`Với từng chữ số: 4 và 8 tốn 0; 3, 5, 7, 9 tốn 1; 2 và 6 tốn 2; 1 tốn 3; 0 tốn 4.`},{k:`set`,t:`cộng dần vào [KQ]`},{k:`say`,t:`nói (KQ)`}],idea:`Mỗi chữ số đổi độc lập, về 4 hoặc về 8, chọn phía gần hơn. Không cần dựng số mới, chỉ cộng khoảng cách của từng chữ số.`,starter:`s = input().strip()
print(0)
`}}},{id:`muaBanh`,levels:[`de`,`tb`,`nc`],build(e,t){let n=e=>String(Te(Number(C(e)))),r=[{input:E([210]),output:`30`,explain:`Mua 1 hộp lớn: 30 cái bánh.`},{input:E([257]),output:`36`,explain:`1 hộp lớn (30) + 1 hộp nhỏ (5) + 1 cái lẻ = 36.`}];O(n,r);let i=t===`de`?600:t===`tb`?8e3:2e4,a=()=>E([e.int(0,i)]),o=t===`nc`?[D(n,`Subtest 1`,30,`N ≤ 500.`,[E([0]),E([8]),E([9]),E([210])]),D(n,`Subtest 2`,30,`N ≤ 5 000.`,[a(),E([257]),E([5e3]),a()]),D(n,`Subtest 3`,40,`N ≤ 20 000.`,[E([2e4]),a(),a(),E([19999])])]:[D(n,`Subtest 1`,40,`N ≤ 300.`,[E([0]),E([9]),E([38]),E([210])]),D(n,`Subtest 2`,60,`N ≤ ${de(i)}.`,[a(),E([i]),a(),E([257])])];return{family:`muaBanh`,title:`Mua bánh tặng bạn`,story:[`Bạn Lan có N nghìn đồng để mua bánh tặng các em. Cửa hàng bán:`,`Hộp lớn 30 cái giá 210 nghìn. Hộp nhỏ 5 cái giá 38 nghìn. Mua lẻ 1 cái giá 9 nghìn.`,`Em hãy tính số cái bánh nhiều nhất Lan mua được, không được tiêu quá N nghìn.`],inputSpec:`Một dòng là số nguyên N (nghìn đồng).`,outputSpec:`Một số nguyên là số bánh nhiều nhất.`,constraints:[`0 ≤ N ≤ ${de(i)}.`],samples:r,subtasks:o,python:`n = int(input())
best = 0
for big in range(n // 210 + 1):
    left = n - big * 210
    for small in range(left // 38 + 1):
        rem = left - small * 38
        cakes = big * 30 + small * 5 + rem // 9
        if cakes > best:
            best = cakes
print(best)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [Số tiền N] và chờ`},{k:`rep`,t:`lặp số hộp lớn từ 0 đến N/210`},{k:`rep`,t:`với mỗi cách đó, lặp số hộp nhỏ còn mua được`},{k:`set`,t:`tiền dư mua bánh lẻ; nếu tổng bánh lớn hơn KQ thì đổi KQ`},{k:`say`,t:`nói (KQ)`}],idea:`Thử mọi số hộp lớn và hộp nhỏ còn mua được, tiền dư mua bánh lẻ. Giữ cách cho nhiều bánh nhất. Không tham hộp lớn ngay, vì đôi khi chừa tiền mua hộp nhỏ hoặc bánh lẻ lại lời hơn.`,starter:`n = int(input())
print(n // 9)
`}}},{id:`chenhLech`,levels:[`tb`,`nc`],build(e,t){let n=e=>Ne(C(e)),r=[{input:E([`2357`]),output:`YES`,explain:`Chữ số 2 và 3 đứng cạnh nhau, lệch nhau 1.`},{input:E([`2468`]),output:`NO`,explain:`2-4, 4-6, 6-8 đều lệch 2, không có cặp lệch 1.`}];O(n,r);let i=t===`tb`?[D(n,`Subtest 1`,40,`Không quá 6 chữ số.`,[E([`12`]),E([`1357`]),E([`9`]),E([`98`])]),D(n,`Subtest 2`,60,`Không quá 18 chữ số.`,[E([Ie(e,18)]),E([Fe(18)]),E([Ie(e,10)]),E([`10`])])]:[D(n,`Subtest 1`,30,`Không quá 18 chữ số.`,[E([`2357`]),E([`2468`]),E([`10`]),E([Fe(8)])]),D(n,`Subtest 2`,30,`Không quá 100 chữ số.`,[E([Ie(e,80)]),E([Fe(100)]),E([Ie(e,40)]),E([Fe(15)])]),D(n,`Subtest 3`,40,`Không quá 300 chữ số.`,[E([Ie(e,300)]),E([Fe(300)]),E([Ie(e,200)]),E([Fe(250)])])];return{family:`chenhLech`,title:`Chênh lệch 1`,story:[`Cho một số nguyên dương N. Em hãy xem trong số đó có hai chữ số đứng cạnh nhau mà hơn kém nhau đúng 1 hay không.`,`Nếu có, in YES. Nếu không, in NO.`],inputSpec:`Một dòng là số N.`,outputSpec:`YES hoặc NO.`,constraints:[t===`tb`?`N có không quá 18 chữ số.`:`N có không quá 300 chữ số.`],samples:r,subtasks:i,python:`s = input().strip()
ok = False
for i in range(1, len(s)):
    if abs(int(s[i]) - int(s[i - 1])) == 1:
        ok = True
print("YES" if ok else "NO")`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [N] và chờ — giữ nguyên dạng chữ`},{k:`rep`,t:`lặp từng cặp chữ số cạnh nhau`},{k:`if`,t:`nếu trị tuyệt đối của hiệu bằng 1 thì đặt [KQ] thành YES`},{k:`say`,t:`nói (KQ)`},{k:`note`,t:`Nhớ đặt KQ là NO trước. Số rất dài thì không đổi N thành số, hãy xét từng ký tự.`}],idea:`Đổi N thành chuỗi chữ số rồi xét từng cặp đứng cạnh. Chỉ cần một cặp lệch đúng 1 là YES. Số dài hàng trăm chữ số vẫn làm được vì chỉ đi một lượt.`,starter:`s = input().strip()
print("NO")
`}}},{id:`xepHang`,levels:[`tb`,`nc`],build(e,t){let n=e=>{let[t,n]=C(e).split(/\s+/).map(e=>BigInt(e));return De(t,n).toString()},r=[{input:E([10,4]),output:`6`,explain:`Nhóm chia hết cho 5: 5, 10. Nhóm chia hết cho 3 nhưng không cho 5, giảm dần: 9, 6, 3. Còn lại tăng dần: 1, 2, 4, 7, 8. Hàng là 5 10 9 6 3 1 2 4 7 8. Vị trí 4 là số 6.`},{input:E([1,1]),output:`1`,explain:`Chỉ có một bạn mang số 1, đứng ở vị trí 1.`}];O(n,r);let i=t=>{let n=e.int(1,t);return E([n,e.int(1,n)])},a=t===`tb`?[D(n,`Subtest 1`,40,`N ≤ 100.`,[E([10,4]),E([1,1]),i(100),E([15,15])]),D(n,`Subtest 2`,60,`N ≤ 5 000.`,[i(5e3),E([5e3,1]),E([5e3,5e3]),i(3e3)])]:[D(n,`Subtest 1`,30,`N ≤ 5 000.`,[E([10,4]),i(5e3),E([100,1]),i(200)]),D(n,`Subtest 2`,30,`N ≤ 1 000 000.`,[E([1e6,1]),E([1e6,1e6]),i(1e6),E([999999,123456])]),D(n,`Subtest 3`,40,`N ≤ 10^12.`,[E([`1000000000000`,1]),E([`1000000000000`,`1000000000000`]),E([`1000000000000`,`200000000001`]),E([`999999999999`,`123456789`])])];return{family:`xepHang`,title:`Xếp hàng hội khỏe`,story:[`Thầy xếp N học sinh, số báo danh từ 1 đến N, thành một hàng theo ba nhóm:`,`Nhóm 1: số chia hết cho 5, xếp tăng dần, đứng đầu hàng. Nhóm 2: số chia hết cho 3 nhưng không chia hết cho 5, xếp giảm dần. Nhóm 3: các bạn còn lại, xếp tăng dần, đứng cuối.`,`Em hãy tìm số báo danh của bạn đứng ở vị trí thứ K (vị trí 1 là đầu hàng).`],inputSpec:`Dòng 1: N. Dòng 2: K. Biết 1 ≤ K ≤ N.`,outputSpec:`Một số nguyên là số báo danh ở vị trí K.`,constraints:[t===`tb`?`1 ≤ K ≤ N ≤ 5 000.`:`1 ≤ K ≤ N ≤ 10^12.`],samples:r,subtasks:a,python:t===`tb`?`n = int(input())
k = int(input())
g1 = [i for i in range(1, n + 1) if i % 5 == 0]
g2 = [i for i in range(n, 0, -1) if i % 3 == 0 and i % 5 != 0]
g3 = [i for i in range(1, n + 1) if i % 5 != 0 and i % 3 != 0]
print((g1 + g2 + g3)[k - 1])`:`n = int(input())
k = int(input())

def tim(n, k):
    c1 = n // 5
    if k <= c1:
        return 5 * k
    c2 = n // 3 - n // 15
    if k <= c1 + c2:
        need = k - c1
        M = n // 3
        lo, hi = 1, M
        while lo < hi:
            mid = (lo + hi + 1) // 2
            kept = (M - mid + 1) - (M // 5 - (mid - 1) // 5)
            if kept >= need:
                lo = mid
            else:
                hi = mid - 1
        return lo * 3
    pos = k - c1 - c2
    lo, hi = 1, n
    while lo < hi:
        mid = (lo + hi) // 2
        cnt = mid - mid // 3 - mid // 5 + mid // 15
        if cnt >= pos:
            hi = mid
        else:
            lo = mid + 1
    return lo

print(tim(n, k))`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [N] rồi hỏi [K]`},{k:`rep`,t:`lặp i từ 1 đến N: nếu i chia hết cho 5 thì thêm vào danh sách nhóm 1`},{k:`rep`,t:`lặp i từ N về 1: nếu i chia hết cho 3 mà không chia hết cho 5 thì thêm nhóm 2`},{k:`rep`,t:`lặp i từ 1 đến N: bạn còn lại thêm nhóm 3`},{k:`set`,t:`KQ là phần tử thứ K của hàng nối 3 nhóm`},{k:`say`,t:`nói (KQ)`},{k:`note`,t:`Cách danh sách chỉ hợp N nhỏ. N đến 10^12 phải đếm từng nhóm bằng công thức rồi nhảy tới đúng vị trí.`}],idea:`Chia ba nhóm như đề. N nhỏ thì lập danh sách. N rất lớn: nhóm 1 có N//5 bạn, bạn thứ k là 5×k. Nhóm 2 là bội của 3 nhưng không của 5, đếm bằng N//3 − N//15, rồi tìm từ số lớn xuống. Nhóm 3 đếm bằng N − N//3 − N//5 + N//15.`,starter:`n = int(input())
k = int(input())
print(1)
`}}},{id:`tichMax`,levels:[`tb`,`nc`],build(e,t){let n=e=>j(C(e).split(`
`)[1].split(/\s+/).map(e=>BigInt(e))).toString(),r=[{input:`4
1 2 3 4
`,output:`24`,explain:`Cắt sau số 3, phần trái 1+2+3 = 6, phần phải là 4, tích 6×4 = 24.`}];O(n,r);let i=(t,n)=>`${t}\n${Array.from({length:t},()=>e.int(1,n)).join(` `)}\n`,a=t===`tb`?[D(n,`Subtest 1`,40,`N ≤ 20.`,[r[0].input,i(2,10),i(8,20),i(15,30)]),D(n,`Subtest 2`,60,`N ≤ 400, mỗi số ≤ 1 000.`,[i(400,1e3),i(200,50),i(3,1e3),i(120,7)])]:[D(n,`Subtest 1`,30,`N ≤ 100.`,[r[0].input,i(100,20),i(2,5),i(50,100)]),D(n,`Subtest 2`,30,`N ≤ 1 000.`,[i(1e3,1e3),i(700,10),i(300,999),i(2,1e6)]),D(n,`Subtest 3`,40,`N ≤ 3 000, mỗi số ≤ 1 000 000.`,[i(3e3,1e6),i(2500,100),i(1800,999999),i(3e3,1)])];return{family:`tichMax`,title:`Chia đôi dãy số`,story:[`Một dãy có N số nguyên dương. Em chia dãy thành hai phần đều không rỗng: phần trái và phần phải, giữ nguyên thứ tự.`,`Gọi S1 là tổng phần trái, S2 là tổng phần phải. Hãy tìm cách chia để tích S1 × S2 lớn nhất.`],inputSpec:`Dòng 1: N. Dòng 2: N số nguyên, cách nhau bởi dấu cách.`,outputSpec:`Một số nguyên là tích lớn nhất.`,constraints:[t===`tb`?`2 ≤ N ≤ 400, mỗi số ≤ 1 000.`:`2 ≤ N ≤ 3 000, mỗi số ≤ 1 000 000.`],samples:r,subtasks:a,python:`n = int(input())
a = list(map(int, input().split()))
total = sum(a)
left = 0
best = 0
for i in range(n - 1):
    left += a[i]
    best = max(best, left * (total - left))
print(best)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`note`,t:`Bài có cả một dòng nhiều số, nên làm bằng Python sẽ rõ hơn Scratch.`},{k:`note`,t:`Ý tưởng: tính tổng cả dãy`},{k:`rep`,t:`cộng dần từ trái sang, dừng trước phần tử cuối`},{k:`set`,t:`lấy lớn nhất của (tổng trái × phần còn lại)`}],idea:`Vì mọi số đều dương, chỉ cần thử mọi chỗ cắt. Cộng dồn tổng trái, phần phải là tổng cả dãy trừ tổng trái. Giữ tích lớn nhất. Đi một lượt là đủ, không cần thử lại từ đầu.`,starter:`n = int(input())
a = list(map(int, input().split()))
print(0)
`}}},{id:`keoHop`,levels:[`tb`,`nc`],build(e,t){let n=e=>{let t=C(e).split(`
`),n=t[1]?t[1].split(/\s+/).map(Number):[];return String(Ee(n))},r=[{input:`4
2 10 1 20
`,output:`2`,explain:`1 và 2 liên tiếp nên không cùng hộp. Dãy liên tiếp dài nhất có 2 số. Cần 2 hộp.`},{input:`1
42
`,output:`1`,explain:`Một viên kẹo thì một hộp là đủ.`}];O(n,r);let i=(t,n)=>{let r=new Set,i=0;for(;r.size<t&&i<t*40;)r.add(e.int(1,n)),i++;let a=1;for(;r.size<t;)r.add(a),a++;let o=[...r];return`${o.length}\n${e.shuffle(o).join(` `)}\n`},a=t===`tb`?[D(n,`Subtest 1`,40,`N ≤ 15.`,[r[0].input,r[1].input,i(8,30),i(5,10)]),D(n,`Subtest 2`,60,`N ≤ 300.`,[i(300,5e3),i(100,150),i(40,80),i(2,5)])]:[D(n,`Subtest 1`,30,`N ≤ 50.`,[r[0].input,i(50,80),i(1,10),i(20,25)]),D(n,`Subtest 2`,30,`N ≤ 500.`,[i(500,2e3),i(200,1e4),i(80,90),i(10,1e5)]),D(n,`Subtest 3`,40,`N ≤ 2 000.`,[i(2e3,2e4),i(1500,3e3),i(1e3,1e6),i(4,10)])];return{family:`keoHop`,title:`Chia kẹo khác màu`,story:[`Mỗi viên kẹo mang một số màu khác nhau. Trong cùng một hộp, không được có hai viên mà số màu là hai số liên tiếp (như 5 và 6).`,`Em hãy tìm số hộp ít nhất để xếp hết kẹo.`],inputSpec:`Dòng 1: N, số viên kẹo. Dòng 2: N số nguyên khác nhau, là số màu.`,outputSpec:`Một số nguyên là số hộp ít nhất.`,constraints:[t===`tb`?`1 ≤ N ≤ 300.`:`1 ≤ N ≤ 2 000, số màu không quá 10^9.`],samples:r,subtasks:a,python:`n = int(input())
a = list(map(int, input().split()))
a.sort()
best = run = 1
for i in range(1, n):
    if a[i] == a[i - 1] + 1:
        run += 1
    else:
        run = 1
    best = max(best, run)
print(best if n else 0)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`note`,t:`Sắp các số màu từ nhỏ đến lớn.`},{k:`rep`,t:`đếm dãy số liên tiếp dài nhất, ví dụ 4, 5, 6 dài 3`},{k:`set`,t:`KQ là độ dài dãy liên tiếp dài nhất`},{k:`say`,t:`nói (KQ)`}],idea:`Sắp số màu tăng dần. Một dãy số liên tiếp như 4, 5, 6 phải nằm ở các hộp khác nhau, nên cần ít nhất chừng ấy hộp. Dãy liên tiếp dài nhất chính là đáp án. Các số cách nhau thì có thể dùng lại hộp.`,starter:`n = int(input())
a = list(map(int, input().split()))
print(1)
`}}},{id:`denLed`,levels:[`tb`,`nc`],build(e,t){let n=e=>{let[t,n]=C(e).split(/\s+/).map(e=>BigInt(e)),[r,i]=be(t,n);return`${r}\n${i}`},r=[{input:E([3,3]),output:`4
5`,explain:`9 đèn. Đổi hàng lẻ rồi đổi cột chẵn. Còn 4 đèn xanh và 5 đèn đỏ.`}];O(n,r);let i=t=>E([e.int(1,t),e.int(1,t)]),a=t===`tb`?[D(n,`Subtest 1`,40,`m, n ≤ 20.`,[E([1,1]),E([3,3]),i(20),E([2,5])]),D(n,`Subtest 2`,60,`m, n ≤ 100 000.`,[i(1e5),E([1e5,1]),E([1,1e5]),i(999)])]:[D(n,`Subtest 1`,30,`m, n ≤ 200.`,[E([3,3]),i(200),E([1,2]),E([8,8])]),D(n,`Subtest 2`,30,`m, n ≤ 1 000 000.`,[E([1e6,1e6]),i(1e6),E([2,999999]),i(50)]),D(n,`Subtest 3`,40,`m, n ≤ 10^9.`,[E([`1000000000`,`1000000000`]),E([`1000000000`,1]),E([1,`1000000000`]),E([`999999999`,`888888888`])])];return{family:`denLed`,title:`Màn hình ánh sáng`,story:[`Màn hình có m hàng và n cột đèn. Lúc đầu mọi đèn đều màu xanh.`,`Thao tác 1: đổi màu mọi đèn ở hàng lẻ (1, 3, 5, …). Thao tác 2: đổi màu mọi đèn ở cột chẵn (2, 4, 6, …). Đèn xanh thành đỏ, đèn đỏ thành xanh.`,`Sau đúng hai thao tác theo thứ tự đó, em hãy đếm số đèn xanh và số đèn đỏ.`],inputSpec:`Dòng 1: m. Dòng 2: n.`,outputSpec:`Dòng 1: số đèn xanh. Dòng 2: số đèn đỏ.`,constraints:[t===`tb`?`1 ≤ m, n ≤ 100 000.`:`1 ≤ m, n ≤ 10^9.`],samples:r,subtasks:a,python:`m = int(input())
n = int(input())
odd_r, even_r = (m + 1) // 2, m // 2
odd_c, even_c = (n + 1) // 2, n // 2
red = odd_r * odd_c + even_r * even_c
green = m * n - red
print(green)
print(red)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`note`,t:`Với m, n nhỏ có thể duyệt từng ô. Với màn hình rất lớn thì đếm bằng công thức, không tô từng đèn.`},{k:`ask`,t:`hỏi [m] và [n]`},{k:`set`,t:`đèn đỏ = (số hàng lẻ × số cột lẻ) + (số hàng chẵn × số cột chẵn)`},{k:`set`,t:`đèn xanh = m × n − đèn đỏ`},{k:`say`,t:`nói số đèn xanh, rồi nói số đèn đỏ`}],idea:`Một đèn bị đổi màu khi hàng của nó là lẻ, và đổi thêm lần nữa khi cột của nó là chẵn. Đèn đỏ khi bị đổi đúng một lần: hàng lẻ và cột lẻ, hoặc hàng chẵn và cột chẵn. Đếm bốn nhóm hàng/cột rồi nhân. Đèn xanh là phần còn lại.`,starter:`m = int(input())
n = int(input())
print(m * n)
print(0)
`}}},{id:`nangLuong`,levels:[`tb`,`nc`],build(e,t){let n=e=>k(BigInt(C(e))).toString(),r=[{input:E([15]),output:`12`,explain:`Số 1 đến 9 tốn 9 năng lượng. Số 10, 11, 12 mỗi số tốn 2. Tổng 9+6 = 15, đánh được đến số 12.`},{input:E([10]),output:`0`,explain:`Sau số 9 đã tốn 9. Số 10 cần thêm 2, thành 11. Không có mốc nào đúng 10.`}];O(n,r);let i=()=>E([e.int(1,500)]),a=t===`tb`?[D(n,`Subtest 1`,40,`K ≤ 200.`,[E([1]),E([9]),E([10]),E([15]),i()].slice(0,4)),D(n,`Subtest 2`,60,`K ≤ 1 000 000.`,[E([1e6]),E([189]),i(),E([xe(ge(5e3)).toString()])])]:[D(n,`Subtest 1`,30,`K ≤ 1 000.`,[E([15]),E([10]),E([9]),E([189])]),D(n,`Subtest 2`,30,`K ≤ 10^7.`,[E([`10000000`]),E([xe(ge(1e5)).toString()]),E([11]),E([2889])]),D(n,`Subtest 3`,40,`K ≤ 10^12.`,[E([`1000000000000`]),E([xe(10n**11n).toString()]),E([`999999999999`]),E([xe(123456789n).toString()])])];return{family:`nangLuong`,title:`Đánh số kiện hàng`,story:[`Robot đánh số kiện hàng từ 1, 2, 3, … Mỗi chữ số in ra tốn đúng 1 năng lượng. Số 9 tốn 1, số 10 tốn 2, số 125 tốn 3.`,`Cuối ngày robot đã tiêu đúng K năng lượng và dừng khi vừa đánh xong một số nguyên vẹn. Em hãy tìm số kiện N đã đánh. Nếu không có N nào tiêu đúng K năng lượng, in 0.`],inputSpec:`Một dòng là số tự nhiên K.`,outputSpec:`Số N, hoặc 0 nếu không có.`,constraints:[t===`tb`?`1 ≤ K ≤ 1 000 000.`:`1 ≤ K ≤ 10^12.`],samples:r,subtasks:a,python:`k = int(input())

def used(n):
    if n <= 0:
        return 0
    total = 0
    start = 1
    length = 1
    while start * 10 <= n:
        total += start * 9 * length
        start *= 10
        length += 1
    total += (n - start + 1) * length
    return total

lo, hi = 1, 1
while used(hi) < k:
    hi *= 2
ans = 0
while lo <= hi:
    mid = (lo + hi) // 2
    e = used(mid)
    if e == k:
        ans = mid
        break
    if e < k:
        lo = mid + 1
    else:
        hi = mid - 1
print(ans)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`note`,t:`Với K nhỏ: biến đếm năng lượng, lần lượt viết số 1, 2, 3… cho đến khi vừa đúng K hoặc vượt K.`},{k:`if`,t:`vượt quá K mà chưa đúng thì KQ = 0`},{k:`note`,t:`K rất lớn thì đếm theo từng nhóm số có cùng số chữ số, rồi tìm N bằng cách chia đôi khoảng.`}],idea:`Năng lượng để viết từ 1 đến N tăng dần, không bao giờ đứng yên. Nhóm 1 chữ số (1–9) tốn 9, nhóm 2 chữ số (10–99) tốn 180, rồi cứ thế. Tìm N sao cho tổng đúng bằng K. Nếu nhảy vượt K mà không chạm đúng, đáp án là 0.`,starter:`k = int(input())
print(0)
`}}},{id:`matThu`,levels:[`tb`,`nc`],build(e,t){let n=e=>Oe(C(e)),r=`le12hoi3nam2026`,i=[{input:r+`
`,output:n(r+`
`),explain:`Giữ các chữ số được a = 1232026. Số lớn nhất chia hết cho 5 là b = 12320. Tổng các cụm số 12 + 3 + 2026 = 2041.`}];O(n,i);let a=()=>e.pick([`le`,`hoi`,`hue`,`bien`,`sao`,`lop`,`ban`]),o=(t,n)=>{let r=n[e.int(0,n.length-1)];r===`0`&&(r=`1`);for(let i=1;i<t;i++)r+=n[e.int(0,n.length-1)];return r},s=(t,n,r)=>{let i=r?`0123456789`:`12346789`,s=``;for(let r=0;r<t;r++)s+=a()+o(e.int(1,n),i);return r&&!/[05]/.test(s)&&(s+=`0`),s+`
`},c=t===`tb`?[D(n,`Subtest 1`,40,`Xâu không quá 30 ký tự.`,[i[0].input,s(2,2,!1),s(3,2,!0),`abc
`]),D(n,`Subtest 2`,60,`Xâu không quá 200 ký tự.`,[s(8,4,!0),s(6,3,!1),s(10,2,!0),s(1,6,!0)])]:[D(n,`Subtest 1`,30,`Xâu không quá 40 ký tự.`,[i[0].input,s(2,3,!0),`khongco
`,s(1,1,!1)]),D(n,`Subtest 2`,30,`Xâu không quá 300 ký tự.`,[s(12,4,!0),s(8,5,!1),s(15,2,!0),s(4,8,!0)]),D(n,`Subtest 3`,40,`Xâu không quá 2 000 ký tự.`,[s(40,6,!0),s(30,5,!1),s(50,3,!0),s(20,8,!0)])];return{family:`matThu`,title:`Mật thư buổi cắm trại`,story:[`Thầy đưa một xâu S gồm chữ thường và chữ số. Em tìm ba từ khóa:`,`a là số tạo thành khi bỏ hết chữ cái, giữ chữ số đúng thứ tự (bỏ các số 0 đứng đầu, nếu không còn chữ số nào thì a = 0).`,`b là số lớn nhất chia hết cho 5, lấy bằng cách xóa bớt một số chữ số của a nhưng không đảo thứ tự. Nếu không có, in KHONG.`,`T là tổng mọi cụm số đứng liền nhau trong S.`],inputSpec:`Một dòng là xâu S.`,outputSpec:`Ba dòng: a, rồi b (hoặc KHONG), rồi T.`,constraints:[t===`tb`?`Độ dài S không quá 200.`:`Độ dài S không quá 2 000. S chỉ gồm chữ thường và chữ số.`],samples:i,subtasks:c,python:`s = input().strip()
digits = "".join(ch for ch in s if ch.isdigit())
a = digits.lstrip("0") or ("0" if digits else "0")
last = -1
for i, ch in enumerate(digits):
    if ch == "0" or ch == "5":
        last = i
if last < 0:
    b = "KHONG"
else:
    b = digits[: last + 1].lstrip("0") or "0"
t = 0
num = ""
for ch in s + "x":
    if ch.isdigit():
        num += ch
    elif num:
        t += int(num)
        num = ""
print(a)
print(b)
print(t)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [xâu S] và chờ`},{k:`note`,t:`Đọc cả xâu. Ghép các chữ số thành a.`},{k:`note`,t:`b là đoạn chữ số từ đầu đến chữ số 0 hoặc 5 nằm phải nhất. Không có thì KHONG.`},{k:`note`,t:`T cộng từng cụm số, ví dụ le12hoi3 có 12 và 3.`},{k:`say`,t:`nói lần lượt a, b và T`}],idea:`Số chia hết cho 5 thì tận cùng là 0 hoặc 5. Muốn số lớn nhất thì giữ dài nhất: lấy đến chữ số 0 hoặc 5 cuối cùng trong dãy chữ số, xóa phần phía sau. T thì cộng các cụm chữ số nằm giữa chữ cái.`,starter:`s = input().strip()
print(0)
print("KHONG")
print(0)
`}}},{id:`chuoiLap`,levels:[`nc`],build(e){let t=(e,t)=>{if(t.length%e!==0)return`-1`;let n=new Map;for(let e of t)n.set(e,(n.get(e)??0)+1);for(let t of n.values())if(t%e!==0)return`-1`;let r=``;for(let t of[...n.keys()].sort())r+=t.repeat((n.get(t)??0)/e);return r.repeat(e)},n=e=>{let[n,r]=C(e).split(`
`);return t(Number(n),r??``)},r=[{input:`2
abcd
`,output:`-1`,explain:`Mỗi chữ xuất hiện 1 lần, không chia hết cho 2, nên không xếp được.`},{input:`2
aabbcc
`,output:`abcabc`,explain:`Mỗi chữ có 2 lần. Một khối abc lặp lại 2 lần.`}];O(n,r);let i=t=>e.shuffle(t.split(``)).join(``),a=(t,n)=>{let r=``;for(let t=0;t<n;t++)r+=`abcxyz`[e.int(0,5)];return`${t}\n${i(r.repeat(t))}\n`},o=(n,r)=>{let i=``;for(let t=0;t<r;t++)i+=e.pick([`a`,`b`,`c`,`d`]);return t(n,i)!==`-1`&&(i+=`z`),`${n}\n${i}\n`};return{family:`chuoiLap`,title:`Xâu lặp đều`,story:[`Một xâu lặp đều k lần nếu nó được tạo bằng cách viết đi viết lại một đoạn k lần. Ví dụ xyzxyz lặp đều 2 lần.`,`Cho k và xâu s chỉ gồm chữ thường. Em hãy xếp lại các chữ trong s để được một xâu lặp đều đúng k lần. Nếu làm được, in một xâu như vậy. Nếu không, in -1.`],inputSpec:`Dòng 1: k. Dòng 2: xâu s.`,outputSpec:`Một xâu hợp lệ, hoặc -1.`,constraints:[`1 ≤ k ≤ 100, độ dài s không quá 400.`],samples:r,subtasks:[D(n,`Subtest 1`,30,`Độ dài s ≤ 20.`,[`2
abcd
`,`2
aabbcc
`,a(1,4),o(3,5)]),D(n,`Subtest 2`,30,`Độ dài s ≤ 100.`,[a(4,6),a(5,4),o(3,20),`1
`+i(`xinchao`)+`
`]),D(n,`Subtest 3`,40,`Độ dài s ≤ 400.`,[a(8,20),a(10,15),o(7,50),a(2,80)])],python:`k = int(input())
s = input().strip()
from collections import Counter
cnt = Counter(s)
if any(v % k != 0 for v in cnt.values()):
    print(-1)
else:
    pattern = "".join(ch * (cnt[ch] // k) for ch in sorted(cnt))
    print(pattern * k)`,scratch:[{k:`hat`,t:`Khi bấm cờ xanh`},{k:`ask`,t:`hỏi [k] rồi hỏi [xâu s]`},{k:`note`,t:`Đếm số lần xuất hiện mỗi chữ.`},{k:`if`,t:`nếu có chữ mà số lần không chia hết cho k thì nói -1`},{k:`set`,t:`mỗi chữ lấy (số lần / k) bản sao, xếp theo bảng chữ cái thành một khối`},{k:`say`,t:`nói khối đó viết lại k lần`}],idea:`Xâu lặp k lần thì mỗi chữ phải xuất hiện một số lần chia hết cho k. Lấy số lần chia k, ghép thành một khối, rồi viết khối đó k lần. Máy chấm chấp nhận mọi xâu đúng quy tắc, không bắt buộc đúng một cách xếp.`,starter:`k = int(input())
s = input().strip()
print(-1)
`}}}];function Re(e){let t=[];for(let n of C(e).split(/\s+/))/^-?\d+$/.test(n)&&t.push(BigInt(n));return t}function ze(e){let t=e.match(/≤\s*10\^(\d+)/);if(t)return 10n**BigInt(t[1]);let n=e.match(/≤\s*([0-9][0-9\s]*)/);if(!n)return null;let r=n[1].replace(/\s/g,``);return/^\d+$/.test(r)?BigInt(r):null}function Be(e,t,n,r){let i=Re(n),a=ze(r),o=(e,t)=>e>=1n&&e<=t;if(e===`mayMan`){let e=C(n);return/^[1-9]\d*$/.test(e)?t===`de`?BigInt(e)<=10000n:e.length<=(t===`tb`?12:18):!1}if(e===`capSo`&&i.length>=3){let e=t===`de`?100n:t===`tb`?100000n:10n**12n,n=t===`de`?50n:t===`tb`?1000n:1000000n;return!(!o(i[0],e)||!o(i[1],n)||!o(i[2],n)||r.startsWith(`N ≤`)&&a!=null&&i[0]>a)}if(e===`demBoi`&&i.length>=2){let e=t===`de`?2000n:t===`tb`?1000000n:10n**12n,n=t===`de`?100n:t===`tb`?100000n:1000000n;return!(!o(i[0],e)||!o(i[1],n)||r.startsWith(`N ≤`)&&a!=null&&i[0]>a)}if(e===`haiTich`&&i.length>=3){let e=t===`de`?200n:t===`tb`?100000n:1000000000n;return!(i.some(t=>!o(t,e))||a!=null&&i.some(e=>e>a))}if(e===`mocQua`&&i.length>=1){let e=t===`de`?80n:t===`tb`?5000n:1000000n;return!(i[0]<0n||i[0]>e||r.startsWith(`N ≤`)&&a!=null&&i[0]>a)}if(e===`tachLe`&&i.length>=1){let e=t===`de`?1000n:t===`tb`?1000000000n:10n**200n;return t===`nc`?C(n).replace(/\n/g,``).length<=200&&/^[1-9]\d*$/.test(C(n)):o(i[0],e)}if((e===`hieuMin`||e===`ucln`)&&i.length>=1){let n=e===`hieuMin`?t===`de`?1000n:t===`tb`?1000000000n:10n**12n:t===`de`?2000n:t===`tb`?100000n:1000000000n;return!(i.some(e=>!o(e,n))||a!=null&&i.some(e=>e>a))}if(e===`tronChuc`&&i.length>=2){let e=t===`de`?5000n:t===`tb`?1000000000n:10n**12n;return!(i[0]<0n||i[1]<=i[0]||i[1]>e||r.startsWith(`R ≤`)&&a!=null&&i[1]>a)}if(e===`muaBanh`&&i.length>=1){let e=t===`de`?600n:t===`tb`?8000n:20000n;return!(i[0]<0n||i[0]>e||r.startsWith(`N ≤`)&&a!=null&&i[0]>a)}if(e===`xepHang`&&i.length>=2){let e=t===`tb`?5000n:10n**12n;return!(i[0]<1n||i[0]>e||i[1]<1n||i[1]>i[0]||r.startsWith(`N ≤`)&&a!=null&&i[0]>a)}if(e===`denLed`&&i.length>=2){let e=t===`tb`?100000n:1000000000n;return!(i.some(t=>!o(t,e))||a!=null&&i.some(e=>e>a))}if(e===`nangLuong`&&i.length>=1){let e=t===`tb`?1000000n:10n**12n;return o(i[0],e)&&(a==null||i[0]<=a)}if(e===`tichMax`||e===`keoHop`){let r=C(n).split(`
`),i=Number(r[0]),o=(r[1]??``).split(/\s+/).filter(Boolean),s=e===`tichMax`?t===`tb`?400:3e3:t===`tb`?300:2e3,c=e===`tichMax`?t===`tb`?1e3:1e6:10**9;return!Number.isInteger(i)||i<(e===`tichMax`?2:1)||i>s||o.length!==i||a!=null&&i>Number(a)?!1:o.every(e=>/^[1-9]\d*$/.test(e)&&BigInt(e)<=BigInt(c))}if(e===`chenhLech`||e===`matThu`||e===`chuoiLap`){let r=C(n).split(`
`),i=e===`chuoiLap`?r.slice(1).join(`
`):r[0]??``,a=e===`matThu`?t===`tb`?200:2e3:e===`chenhLech`?t===`tb`?18:300:400;return i.length<=a}return!0}function Ve(e,t){return{...e,subtasks:e.subtasks.map(n=>({...n,tests:n.tests.filter(r=>Be(e.family,t,r.input,n.note))}))}}function He(e){let t=ue(e.seed),n=me(e.khung),r=Le.filter(t=>t.levels.includes(e.diff)),i=t.shuffle(r).slice(0,4).map((t,r)=>{let i=ue(e.seed+(r+1)*997+t.id.length*13>>>0);return{...Ve(t.build(i,e.diff),e.diff),index:r+1,points:n.points[r]??2.5,fileStem:`Bai${r+1}`}}),a=w(i.reduce((e,t)=>e+t.points,0));return{id:he(e.seed),seed:e.seed,diff:e.diff,khung:e.khung,minutes:n.minutes,headline:n.headline,org:n.org,total:a,problems:i}}

function boTrung(exam){
  for (const p of exam.problems) {
    const seen = new Set();
    for (const st of p.subtasks) {
      st.tests = st.tests.filter(t => {
        const k = C(t.input);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }
  }
  return exam;
}
const HeGoc = He;
function taoDe(opts){ return boTrung(HeGoc(opts)); }
var SoanDeRoot = typeof globalThis !== "undefined" ? globalThis : this;
SoanDeRoot.SoanDe = { He: taoDe, he, fe, pe, C, T, w, de, ce, Be, Le };
