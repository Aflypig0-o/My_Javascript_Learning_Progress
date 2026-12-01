/* ============================================================
 * 第 2 课 参考答案
 *
 * 先自己写。卡 15 分钟以上再看，看完关掉自己重写一遍。
 * ============================================================ */


/* 1. 闰年
 * 两个条件任一成立就是闰年：
 *   能被 4 整除，且不能被 100 整除
 *   能被 400 整除
 *
 * 注意不要写成一串 && 不分组 —— && 的优先级比 || 高，
 * 直接写 a && b || c 在逻辑上刚好也能对，但建议加括号让人一眼看懂。
 */
function isLeap(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}


/* 2. 位数
 * C 里：while (n) { n /= 10; cnt++; }  但 n = 0 会直接跳过，cnt 是 0
 * 所以用 do...while，保证至少执行一次。
 */
function digits(n) {
  let count = 0;
  do {
    count++;
    n = Math.trunc(n / 10);   // 等价于 C 的整数除法 n /= 10
  } while (n !== 0);
  return count;
}
// 取巧版：return String(Math.abs(n)).length;


/* 3. 立方体体积 */
function volume(a = 1) {
  return a ** 3;      // 也可以 a * a * a
}


/* 4. 打招呼 */
function greet(name = '同学') {
  return `你好，${name}`;
}


/* 5. 三个数最大
 * 思路：先假设 a 最大，再一个个比。
 * Math.max(a, b, c) 一行就能做完 —— 但这题就是让你手写一遍，
 * 因为第 3 课你就会天天用 Math.max，得知道它替掉了什么。
 */
function max3(a, b, c) {
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  return max;
}


/* 6. 字符串重复 */
function repeatStr(s, n) {
  let out = '';
  for (let i = 0; i < n; i++) {
    out += s;
  }
  return out;
}
// 内置版一行：return s.repeat(n);


/* 7. 1 到 n 求和 */
function sumTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}
// 高斯公式：return n * (n + 1) / 2;
// 数学上等价，但大数时要注意浮点精度 —— 所以工程上循环更稳。


/* 8. 摄氏转华氏
 * 关键：37 * 9 / 5 + 32 = 98.60000000000001
 * toFixed(1) 转成字符串 "98.6"，再用 Number() 转回数字，
 * 这样和期望值 98.6 严格相等。
 * 不转回来也行，但后面如果用 === 比较就挂了。
 */
function toF(c) {
  const f = c * 9 / 5 + 32;
  return Number(f.toFixed(1));
}


/* 9. 统计字符
 * for...of 直接拿到每个字符，不用下标。
 */
function countChar(s, ch) {
  let count = 0;
  for (const c of s) {
    if (c === ch) count++;
  }
  return count;
}


/* 10. 打印 */
function printNumbers() {
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}

function printTriangle() {
  for (let i = 1; i <= 5; i++) {
    console.log('*'.repeat(i));
  }
}
// 不想用 repeat 的话：内层再套一个 for (let j = 1; j <= i; j++) 拼字符串


/* ------------------------------------------------------------
 * 第 2 课最该记住的 3 件事
 *
 * 1. const 优先，要改才 let，永远不用 var
 * 2. 比较一律 === / !==
 * 3. 函数没写 return 就是 undefined，拿它算数会变 NaN
 * ------------------------------------------------------------ */
