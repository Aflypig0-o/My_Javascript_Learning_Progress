/* ============================================================
 * 第 1 课：值与类型
 *
 * 这是一份「能跑的讲义」，不是题目。
 * 打开同目录的 第1课_值与类型.html，按 F12 → Console，从上往下看输出。
 *
 * 看完之后，把注释掉的行（// 试试：...）取消注释，刷新，看结果变化。
 * 有疑问的地方，直接在 Console 里重新敲一遍 —— Console 就是你的 gdb。
 *
 * 对照 C，今天只讲一件事：
 *   C 的变量有类型（int a 永远是 int）
 *   JS 的变量没有类型，值才有（let a = 1; a = 'hi'; 合法）
 * ============================================================ */

console.group('%c1. 变量没有类型，值才有', 'font-size:15px;color:#1565c0;font-weight:bold');

let a = 1;
console.log('a =', a, '  类型:', typeof a);   // number

a = 'hello';                                   // 同一个变量，换成字符串
console.log('a =', a, '  类型:', typeof a);   // string

a = true;
console.log('a =', a, '  类型:', typeof a);   // boolean

console.log('---');
console.log('声明用 let（可重新赋值）和 const（不可重新赋值）：');
const PI = 3.14159;
// PI = 3;   // ← 取消注释试试：Uncaught TypeError: Assignment to constant variable

console.groupEnd();


console.group('%c2. 一共只有 8 种类型', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log('typeof 42             →', typeof 42);          // number
console.log("typeof '42'          →", typeof '42');        // string
console.log('typeof true           →', typeof true);        // boolean
console.log('typeof undefined      →', typeof undefined);   // undefined
console.log('typeof null           →', typeof null);        // object ← 见下面的坑
console.log('typeof []             →', typeof []);          // object ← 数组也是对象
console.log('typeof {}             →', typeof {});          // object
console.log('typeof function(){}   →', typeof function () { }); // function
console.log('typeof Symbol()       →', typeof Symbol());    // symbol
console.log('typeof 10n            →', typeof 10n);         // bigint

console.log('---');
console.log('%c坑 1：typeof null === "object"', 'color:#c62828');
console.log('  这是 1995 年 JS 第一版实现时的一个 bug（当时的类型标记位写错了），');
console.log('  等发现时已经有太多代码依赖它，于是正式写进了标准，永远改不掉。');
console.log('  判 null 要用  v === null');
console.log('  想同时判 null 和 undefined（"空"），用  v == null  —— 这是 == 唯一该用的地方，');
console.log('  第 2 课第 10 段会讲清楚为什么安全。');

console.log('%c坑 2：数组的 typeof 也是 "object"', 'color:#c62828');
console.log('  判断数组要用 Array.isArray([]) →', Array.isArray([]));
console.log('  这就是为什么 JS 里"判断类型"比 C 麻烦 —— C 有 sizeof，JS 只能问。');

console.groupEnd();


console.group('%c3. 数字：没有 int / long / float / double 之分', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log('1 / 2 =', 1 / 2);            // 0.5  ← C 里整数除法给你 0
console.log('7 % 3 =', 7 % 3);            // 1
console.log('2 ** 10 =', 2 ** 10);        // 1024
console.log('Number.MAX_SAFE_INTEGER =', Number.MAX_SAFE_INTEGER);

console.log('---');
console.log('%c坑 3：0.1 + 0.2', 'color:#c62828');
console.log('  0.1 + 0.2 =', 0.1 + 0.2);
console.log('  0.1 + 0.2 === 0.3 →', 0.1 + 0.2 === 0.3);
console.log('  这和 C 里 if (0.1 + 0.2 == 0.3) 失败是同一个原因：二进制表示。');
console.log('  比较小数写：Math.abs(a - b) < 1e-9');

console.log('---');
console.log('数字里的两个特殊值：');
console.log('  1 / 0  =', 1 / 0);                       // Infinity（不崩）
console.log('  0 / 0  =', 0 / 0);                       // NaN
console.log('  NaN === NaN →', NaN === NaN);            // false ← 只能用 Number.isNaN()
console.log('  %cC 里除以 0 是未定义行为/崩溃，JS 里给你 Infinity 和 NaN，程序继续跑。',
            'color:#ef6c00');
console.log('  所以 JS 的 bug 往往不是"崩了"，而是"悄悄算错" —— 记住这句。');

console.groupEnd();


console.group('%c4. 字符串：模板字符串替代 sprintf', 'font-size:15px;color:#1565c0;font-weight:bold');

const name = '小明';
const age = 18;

// C:  sprintf(buf, "你好，%s，你今年 %d 岁", name, age);
// JS: 反引号里直接写 ${}
const msg = `你好，${name}，你今年 ${age} 岁`;
console.log(msg);

console.log('---');
console.log('${} 里可以放表达式：', `明年你 ${age + 1} 岁`);
console.log("单双引号没有区别：'abc' 和 \"abc\" 一样");
console.log('---');
const s = 'hello';
console.log('s.length      =', s.length);        // 5    ← 不用 strlen
console.log('s[0]          =', s[0]);            // h
console.log('s.toUpperCase =', s.toUpperCase());
console.log('s.includes()  =', s.includes('ell')); // true
console.log('s.split("l")  =', s.split('l'));      // ['he','','o']
console.log('%c字符串是不可变的：s[0] = "H" 不会报错，但也不会生效。',
            'color:#ef6c00');

console.groupEnd();


console.group('%c5. 数组：自动扩容，带一堆方法', 'font-size:15px;color:#1565c0;font-weight:bold');

const arr = [1, 2, 3];        // 不用先声明长度，也不用 malloc
arr.push(4);                  // 尾部加
console.log('push 之后:', arr);            // [1,2,3,4]
console.log('arr.length =', arr.length);
console.log('arr.pop()  =', arr.pop(), ' 剩下:', arr);

console.log('---');
console.log('最常用的四个方法（对照你的 C 函数指针 / for 循环）：');
const nums = [1, 2, 3, 4, 5];
console.log('map     每个×2   →', nums.map(n => n * 2));
console.log('filter  只留偶数 →', nums.filter(n => n % 2 === 0));
console.log('reduce  求和     →', nums.reduce((sum, n) => sum + n, 0));
console.log('find    第一个>3 →', nums.find(n => n > 3));

console.log('---');
console.log('C 里你要写：');
console.log('    int b[5]; for (i=0;i<5;i++) b[i] = a[i]*2;');
console.log('JS 里：const b = nums.map(n => n * 2);');
console.log('%cmap 不修改原数组，它返回一个新的 —— 这点和 C 里手写循环很不一样。',
            'color:#ef6c00');
console.log('原数组 nums 还是:', nums);

console.groupEnd();


console.group('%c6. 对象：就是 struct，但能随时加字段', 'font-size:15px;color:#1565c0;font-weight:bold');

// C:  struct User { char name[32]; int age; };
//     struct User u = { "小明", 18 };
const user = { name: '小明', age: 18 };
console.log(user);
console.log('user.name =', user.name);      // 点号取值，和 C 一样
console.log('user["age"] =', user['age']);  // 中括号也能取，字符串键

user.city = '上海';        // ← C 的 struct 不能这样，JS 随时加
console.log('加了 city 之后:', user);

console.log('---');
console.table([                       // 打印对象数组，比 console.log 好看
  { name: '小明', age: 18 },
  { name: '小红', age: 20 }
]);

console.log('---');
console.log('注意末尾的逗号：JS 允许 { a: 1, b: 2, } 这样留个逗号，C 不行。');

console.groupEnd();


console.group('%c7. 值 vs 引用（重点，对应 C 的指针）', 'font-size:15px;color:#1565c0;font-weight:bold');

// 数字、字符串、布尔：复制的是值 —— 和 C 的 int 一样
let x = 1;
let y = x;
y = 99;
console.log('x =', x, ' y =', y, '  ← 改 y 不影响 x（复制值）');

console.log('---');

// 数组、对象：复制的是"指向同一份数据的引用" —— 和 C 的指针一样
let m = [1, 2];
let n = m;         // 不是拷贝！两个名字，一份数据
n.push(3);
console.log('m =', m);      // [1,2,3]  ← m 也变了
console.log('n =', n);
console.log('m === n →', m === n);   // true  ← 是同一个东西

console.log('---');
console.log('C 里的对照：');
console.log('    int a[2] = {1,2};');
console.log('    int *p = a;        // p 和 a 是同一块内存');
console.log('    p[0] = 99;         // a[0] 也变了');
console.log('JS 里只是省掉了 * 和 & —— 数组和对象默认就是"指针"。');

console.log('---');
console.log('想真的复制一份：');
const copy1 = m.slice();      // 浅拷贝
const copy2 = [...m];         // 展开运算符，同样效果
copy1.push(999);
console.log('copy1 =', copy1, '  m =', m, '  ← m 没被影响');

console.log('%c函数传参也是引用：', 'color:#ef6c00');
function addItem(list) {
  list.push('我是函数加进去的');
}
const basket = ['苹果'];
addItem(basket);
console.log('basket =', basket);   // 变了

console.groupEnd();


console.group('%c8. 函数是一等公民', 'font-size:15px;color:#1565c0;font-weight:bold');

// C 的函数指针
console.log('C:  void apply(int *arr, int n, int (*f)(int));');
// JS 直接传函数
console.log('JS: arr.map(f)  —— 不用写类型，也不用 typedef');

// 三种写法，效果一样
function double1(n) { return n * 2; }         // 函数声明
const double2 = function (n) { return n * 2; };  // 函数表达式
const double3 = n => n * 2;                   // 箭头函数

console.log([1, 2, 3].map(double1));
console.log([1, 2, 3].map(double2));
console.log([1, 2, 3].map(double3));

console.log('---');
console.log('箭头函数 n => n * 2 等价于 function (n) { return n * 2; }');
console.log('只有一个参数时可以省略括号，只有一行时省略 {} 和 return。');
console.log('参数多于一个就要括号：(a, b) => a + b');

console.log('---');
console.log('函数也是值，可以存进变量、当参数、当返回值：');
const ops = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
};
console.log('ops.add(3,4) =', ops.add(3, 4));
console.log('这相当于 C 里的「函数指针数组」，用来做表驱动。');

console.groupEnd();


console.group('%c9. 作用域：let 只活在 {} 里', 'font-size:15px;color:#1565c0;font-weight:bold');

{
  let inside = '我在大括号里';
  console.log(inside);
}
// console.log(inside);   // ← 取消注释：ReferenceError: inside is not defined

console.log('---');
console.log('C 里你在 if 的大括号里定义的变量，出了大括号也不能用 —— 完全一样的规则。');
console.log('区别在于 var（老写法）会"泄漏"到函数外，let/const 不会。');
console.log('%c写 JS 只用 let 和 const，不要用 var。', 'color:#c62828;font-weight:bold');

console.groupEnd();


console.group('%c10. 类型转换：JS 会偷偷帮你转', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log("%c坑 4：+ 号有两种意思", 'color:#c62828');
console.log("  '1' + 1   =", '1' + 1);      // '11'  字符串拼接
console.log("  '1' - 1   =", '1' - 1);      // 0     减号只认数字，偷偷转成数字
console.log("  1 + '1' * 2 =", 1 + '1' * 2); // 3    先算乘法（'1'→1），再相加
console.log("  '3' > 2   =", '3' > 2);      // true  比较时又转数字了

console.log('---');
console.log('显式转换的三种方式：');
console.log("  Number('42')    =", Number('42'));       // 42
console.log("  Number('42abc') =", Number('42abc'));    // NaN  ← 不宽容
console.log("  parseInt('42abc') =", parseInt('42abc')); // 42   ← 宽容，读完数字就停
console.log("  parseFloat('4.5px') =", parseFloat('4.5px')); // 4.5
console.log("  String(42)      =", String(42));         // '42'
console.log('---');
console.log('真值 / 假值（if 条件里）：');
console.log('  假值只有 6 个：false, 0, "", null, undefined, NaN');
console.log('  其他一切都是真值，包括 [] 和 {}  ← 这点最容易错');
console.log('  if ([]) 会进 if 分支！');
console.groupEnd();


/* ============================================================
 * 留给你自己写的 5 个小练习
 *
 * 不判题，自己用 console.log 验证。
 * 写完在 Console 里直接调：sum([1,2,3])
 * ============================================================ */

// 1. 数组求和（提示：reduce 或 for...of）
function sum(list) {
  // 在这里写
}

// 2. 数组最大值（提示：Math.max(...list)）
function maxOf(list) {
  // 在这里写
}

// 3. 把数组里所有负数变成 0，返回新数组（提示：map + 三元）
function clampZero(list) {
  // 在这里写
}

// 4. 返回 { name:'小明', age:18 } 这种对象（提示：对象字面量）
function makeUser(name, age) {
  // 在这里写
}

// 5. 用模板字符串拼出 "你好，小明，你今年 18 岁"
function greet(user) {
  // 在这里写
}


/* ------------------------------------------------------------
 * 验证方法：在 Console 里一行行敲
 *
 *   sum([1,2,3,4])            →  应该得到 10
 *   maxOf([3,9,2])            →  应该得到 9
 *   clampZero([1,-2,3,-4])    →  应该得到 [1,0,3,0]
 *   makeUser('小明', 18)      →  应该得到 {name:'小明', age:18}
 *   greet({name:'小明',age:18}) →  '你好，小明，你今年 18 岁'
 *
 * 写错了不要紧，先 console.log 打印中间值，看是哪一步不对。
 * 这就是 DevTools 的用法：printf 的升级版。
 * ------------------------------------------------------------ */


/* ============================================================
 * 今天必须记住的 5 句话
 *
 * 1. 变量没有类型，值才有 —— 所以别指望编译器帮你抓错。
 * 2. 数组和对象是引用 —— 拿到就是拿到指针，不是拷贝。
 * 3. + 号看两边有没有字符串 —— 有就是拼接。
 * 4. 假值只有 6 个：false 0 "" null undefined NaN —— [] 和 {} 都是真。
 * 5. bug 往往不崩，只是悄悄算错 —— 所以要用 DevTools 看。
 * ============================================================ */
