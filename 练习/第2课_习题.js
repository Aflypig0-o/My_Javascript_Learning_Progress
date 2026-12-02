/* ============================================================
 * 第 2 课 习题：语法速成（10 题）
 *
 * 打开 第2课_习题.html，按 F12，Console 里会看到一堆 ❌。
 * 你的任务：把 ❌ 变成 ✅，或者让打印结果符合注释里写的。
 *
 * 每题都写了「期望」，做完自己对。
 * 卡住超过 15 分钟看 答案\第2课_答案.js，看完关掉自己重写。
 * ============================================================ */


/* ------------------------------------------------------------
 * 1. 闰年判断
 *    规则：能被 4 整除，但不能被 100 整除；除非能被 400 整除
 *    isLeap(2024) → true
 *    isLeap(1900) → false
 *    isLeap(2000) → true
 * ------------------------------------------------------------ */
function isLeap(year) {
  if (year % 4 === 0 && year % 100 !== 0){
    return true;
  }
  else if(year % 400 === 0){
    return true;
  }
  else{
    return false;
  }
}


/* ------------------------------------------------------------
 * 2. 求一个整数的位数
 *    digits(1234) → 4
 *    digits(0)    → 1
 *    digits(7)    → 1
 *
 *    要求用 while 循环做（提示：每次 /= 10 之后取整）
 *    C 里你写的是 while (n) { n /= 10; cnt++; }
 * ------------------------------------------------------------ */
function digits(n) {
  let cnt = 1;
  while(n){
    n = Math.floor(n/10);
    if(n === 0){
    break;
    }
    cnt++;
  }
  return cnt;
}


/* ------------------------------------------------------------
 * 3. 立方体体积，带默认参数
 *    volume()    → 1      （边长默认 1）
 *    volume(2)   → 8
 *    volume(0.5) → 0.125
 * ------------------------------------------------------------ */
function volume(a) {
  if(a == null){
    return 1;
  }
  else{
    return a ** 3;
  }
}


/* ------------------------------------------------------------
 * 4. 打招呼，带默认参数
 *    greet()       → '你好，同学'
 *    greet('小明') → '你好，小明'
 *
 *    提示：模板字符串 `你好，${name}`
 * ------------------------------------------------------------ */
function greet(name) {
  if(name == null){
    return '你好，同学';
  }
  else{
    return `你好，${name}`;
  }
}


/* ------------------------------------------------------------
 * 5. 三个数里的最大值（不许用 Math.max，手写 if）
 *    max3(1, 5, 3)  → 5
 *    max3(-1, -5, -3) → -1
 * ------------------------------------------------------------ */
function max3(a, b, c) {
  let max = a;
  if(b > max) max = b;
  if(c > max) max = c;
  return max;
}


/* ------------------------------------------------------------
 * 6. 把字符串重复 n 次
 *    repeatStr('ab', 3) → 'ababab'
 *    repeatStr('x', 0)  → ''
 *
 *    两种写法都试试：
 *      ① for 循环拼接（C 版思路）
 *      ② s.repeat(n)（JS 内置）
 * ------------------------------------------------------------ */
function repeatStr(s, n) {
  return s.repeat(n);
}


/* ------------------------------------------------------------
 * 7. 1 到 n 求和
 *    sumTo(100) → 5050
 *    sumTo(0)   → 0
 *
 *    先写 for 循环版；再想想高斯公式 n*(n+1)/2 怎么写
 * ------------------------------------------------------------ */
function sumTo(n) {
  let sum = 0;
  for(let i = 1;i<n+1;i++){
    sum += i;
  }
  return sum;
}


/* ------------------------------------------------------------
 * 8. 摄氏转华氏，保留一位小数
 *    公式：F = C * 9 / 5 + 32
 *    toF(100) → 212
 *    toF(37)  → 98.6
 *    toF(0)   → 32
 *
 *    注意 toF(37) 直接算出来是 98.60000000000001（浮点误差），
 *    要保留一位小数：Number(x.toFixed(1))
 * ------------------------------------------------------------ */
function toF(c) {
  return Number((c*9/5+32).toFixed(1));
}


/* ------------------------------------------------------------
 * 9. 统计字符出现次数
 *    countChar('hello', 'l') → 2
 *    countChar('aaa', 'a')   → 3
 *    countChar('abc', 'z')   → 0
 *
 *    要求用 for...of 遍历字符串（不用下标）
 * ------------------------------------------------------------ */
function countChar(s, ch) {
  let num = 0;
  for(let n of s){
    if(n === ch){
      num++;
    }
  }
  return num;
}


/* ------------------------------------------------------------
 * 10. 打印任务（没有返回值，自己看 Console 输出对不对）
 *
 *     a) 打印 1 到 10，每行一个
 *     b) 再打印一个 5 行的星号三角：
 *          *
 *          **
 *          ***
 *          ****
 *          *****
 *
 *    提示：'*'.repeat(i) 就是 i 个星号
 * ------------------------------------------------------------ */
function printNumbers() {
  for(let i=1;i<11;++i){
    console.log(i);
  }
}

function printTriangle() {
  for(let i=1;i<6;++i){
    console.log('*'.repeat(i));
  }
}


/* ============================================================
 *  以下是自测，不想看可以直接删掉
 *  （它只做一件事：拿你的返回值跟期望值比，一样就打 ✅）
 * ============================================================ */

(function () {
  let passed = 0;
  let total = 0;

  function test(name, 实际, 期望) {
    total++;
    const a = JSON.stringify(实际);
    const e = JSON.stringify(期望);
    if (a === e) {
      passed++;
      console.log('%c✅ ' + name, 'color:#2e7d32');
    } else {
      console.log('%c❌ ' + name + '   期望 ' + e + '   实际 ' + a, 'color:#c62828');
    }
  }

  console.group('%c第 2 课 自测', 'font-size:15px;font-weight:bold');

  test('1. isLeap(2024)', isLeap(2024), true);
  test('1. isLeap(2023)', isLeap(2023), false);
  test('1. isLeap(1900)', isLeap(1900), false);
  test('1. isLeap(2000)', isLeap(2000), true);

  test('2. digits(1234)', digits(1234), 4);
  test('2. digits(0)', digits(0), 1);
  test('2. digits(7)', digits(7), 1);

  test('3. volume()', volume(), 1);
  test('3. volume(2)', volume(2), 8);
  test('3. volume(0.5)', volume(0.5), 0.125);

  test('4. greet()', greet(), '你好，同学');
  test('4. greet("小明")', greet('小明'), '你好，小明');

  test('5. max3(1,5,3)', max3(1, 5, 3), 5);
  test('5. max3(-1,-5,-3)', max3(-1, -5, -3), -1);

  test('6. repeatStr("ab",3)', repeatStr('ab', 3), 'ababab');
  test('6. repeatStr("x",0)', repeatStr('x', 0), '');

  test('7. sumTo(100)', sumTo(100), 5050);
  test('7. sumTo(0)', sumTo(0), 0);

  test('8. toF(100)', toF(100), 212);
  test('8. toF(37)', toF(37), 98.6);
  test('8. toF(0)', toF(0), 32);

  test('9. countChar("hello","l")', countChar('hello', 'l'), 2);
  test('9. countChar("abc","z")', countChar('abc', 'z'), 0);

  console.groupEnd();

  console.log(`%c第 2 课：${passed} / ${total}`,
    `font-size:16px;font-weight:bold;color:${passed === total ? '#2e7d32' : '#ef6c00'}`);

  console.log('--- 第 10 题请手动看输出 ---');
  printNumbers();
  printTriangle();
})();
