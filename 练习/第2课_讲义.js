/* ============================================================
 * 第 2 课 讲义：语法速成（给 C 程序员看的版本）
 *
 * 打开 第2课_语法速成.html，按 F12 看 Console。
 * 每一段都是能跑的代码，不是伪代码。
 *
 * 这课只讲「怎么写得出来」，不讲「为什么」。为什么要第 3 课讲。
 * ============================================================ */

console.group('%c0. 一个文件就是一个作用域', 'font-size:15px;color:#1565c0;font-weight:bold');
console.log('C：一个 .c 文件 + #include <stdio.h> + int main()');
console.log('JS：一个 .js 文件，没有 #include，没有 main，从上往下顺序执行');
console.log('    你要用的 console（打印）、Math（数学）、Array 都是环境自带的，不用声明。');
console.log('    HTML 里 <script src="x.js"> 引进来就跑。');
console.groupEnd();


console.group('%c1. 变量：let / const', 'font-size:15px;color:#1565c0;font-weight:bold');

let count = 0;          // 可重新赋值，相当于 int count = 0;
count = count + 1;
count++;
console.log('let  count =', count);

const MAX = 100;        // 不可重新赋值，相当于 #define MAX 100 或 const int MAX
console.log('const MAX  =', MAX);
// MAX = 200;           // ← 取消注释：Uncaught TypeError: Assignment to constant variable

console.log('---');
console.log('没有 int / double / char 的区别，一个 let 什么都能装：');
let x = 1;      console.log('x =', x, typeof x);
x = 'text';     console.log('x =', x, typeof x);
x = [1, 2];     console.log('x =', x, typeof x);

console.log('---');
console.log('%c规则：能写 const 就写 const，需要改才写 let。永远不写 var。',
            'color:#c62828;font-weight:bold');
console.groupEnd();


console.group('%c2. 输出：console.log 代替 printf', 'font-size:15px;color:#1565c0;font-weight:bold');

const name = '小明';
const age = 18;

// C:   printf("名字 %s, 年龄 %d\n", name, age);
console.log('名字 ' + name + ', 年龄 ' + age);      // 字符串拼接
console.log('名字', name, '年龄', age);            // 逗号分隔，自动加空格
console.log(`名字 ${name}, 年龄 ${age}`);          // 模板字符串（推荐）

console.log('---');
console.log('没有换行符 \\n 的概念，每次 console.log 自动换行。');
console.log('想不换行：console.log 本身就带换行，用 process.stdout 是 Node 的事，浏览器里先别管。');
console.groupEnd();


console.group('%c3. 运算：和 C 基本一样，除了除法', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log('7 / 2   =', 7 / 2);        // 3.5  ← C 里是 3
console.log('7 % 2   =', 7 % 2);        // 1
console.log('2 ** 10 =', 2 ** 10);      // 1024  ← 相当于 pow()，但用运算符
console.log('Math.floor(7/2) =', Math.floor(7 / 2));   // 3  要整除就自己取整
console.log('Math.trunc(-7/2) =', Math.trunc(-7 / 2)); // -3  向零取整
console.log('---');
console.log('++  --  +=  -=  *=  全都有，和 C 一样。');
console.groupEnd();


console.group('%c4. 条件：if / else / 三元 / switch', 'font-size:15px;color:#1565c0;font-weight:bold');

const score = 76;

if (score >= 90) {
  console.log('优秀');
} else if (score >= 60) {
  console.log('及格');          // ← 走这里
} else {
  console.log('不及格');
}

console.log('三元写法和 C 一样：', score >= 60 ? '及格' : '不及格');

console.log('---');
console.log('switch 的 case 可以是字符串（C 里不行）：');
const cmd = 'start';
switch (cmd) {
  case 'start': console.log('开始'); break;
  case 'stop':  console.log('停止'); break;
  default:      console.log('未知命令');
}

console.log('---');
console.log('%c真值规则（这个必须背）：', 'color:#c62828;font-weight:bold');
console.log('  假：false  0  ""  null  undefined  NaN');
console.log('  真：其他一切，包括 [] 和 {}');
if ([]) console.log('  "abcd" if ([]) 会进来 —— C 里空数组不会这样');
console.groupEnd();


console.group('%c5. 循环：for 一样，多两个新写法', 'font-size:15px;color:#1565c0;font-weight:bold');

const nums = [10, 20, 30];

console.log('普通 for（和 C 完全一样）：');
for (let i = 0; i < nums.length; i++) {
  console.log('  i=' + i, 'nums[i]=' + nums[i]);
}

console.log('for...of（直接拿元素，不用下标）：');
for (const n of nums) {
  console.log('  ' + n);
}

console.log('for...in（拿的是下标，字符串类型）：');
for (const i in nums) {
  console.log('  下标 ' + i, typeof i);
}

console.log('while / do...while 和 C 一样。');
console.log('break / continue 一样；还多了标签跳转，先用不到。');
console.groupEnd();


console.group('%c6. 函数', 'font-size:15px;color:#1565c0;font-weight:bold');

// 普通函数：没有返回类型，参数没有类型
function add(a, b) {
  return a + b;
}
console.log('add(2, 3) =', add(2, 3));

// 参数个数不匹配也不会报错
console.log('add(2) =', add(2));            // NaN：2 + undefined
console.log('add(1, 2, 3) =', add(1, 2, 3)); // 3：多的参数被忽略

console.log('---');
console.log('默认参数（C 里要写两个函数或者 if 判断）：');
function greet(name = '同学') {
  return `你好，${name}`;
}
console.log(greet());
console.log(greet('小明'));

console.log('---');
console.log('箭头函数：function 的简写');
const add2 = (a, b) => a + b;              // 一行省略 {} 和 return
const add3 = (a, b) => { return a + b; };  // 加了大括号就得写 return
console.log('add2(1,1) =', add2(1, 1));
console.log('跟 C 的函数指针一个意思，只是不用写类型：');
const f = add2;         // 函数也是值，可以赋给变量
console.log('f(3,4) =', f(3, 4));

console.log('---');
console.log('没有 return 的函数返回 undefined：');
function nothing() { }
console.log('nothing() =', nothing());
console.groupEnd();


console.group('%c7. 数组基础', 'font-size:15px;color:#1565c0;font-weight:bold');

const a = [1, 2, 3];            // 不用写长度，不用 malloc
console.log('a =', a, '  a.length =', a.length);
console.log('a[0] =', a[0], '  a[2] =', a[2]);
console.log('a[99] =', a[99], '  ← 越界不崩，给 undefined（C 里是段错误）');

a.push(4);                      // 尾部加
console.log('push(4) 后:', a);
a.pop();                        // 尾部删
console.log('pop()   后:', a);
a.unshift(0);                   // 头部加
console.log('unshift(0) 后:', a);
a.shift();                      // 头部删
console.log('shift() 后:', a);

console.log('---');
a.length = 1;                   // 直接改长度就截断了
console.log('a.length = 1 后:', a);
console.groupEnd();


console.group('%c8. 对象（struct）', 'font-size:15px;color:#1565c0;font-weight:bold');

const user = { name: '小明', age: 18 };
console.log(user);
console.log('user.name =', user.name);
console.log('user["age"] =', user['age']);

user.city = '上海';             // 随时加字段，struct 做不到
console.log('加字段后:', user);

const u2 = {
  name: '小红',
  age: 20,
  say() { return `我是${this.name}`; }    // 方法：函数写在对象里
};
console.log('u2.say() =', u2.say());
console.groupEnd();


console.group('%c9. null / undefined', 'font-size:15px;color:#1565c0;font-weight:bold');

let notSet;
console.log('声明了没赋值:', notSet);              // undefined
console.log('访问不存在的字段:', {}.foo);          // undefined
console.log('显式表示"没有":', null);             // null
console.log('---');
console.log('判断用 ===：  x === undefined   x === null');
console.log('可选链（读到空就停，不报错）：');
const maybe = { a: { b: 1 } };
console.log('  maybe.a?.b  =', maybe.a?.b);
console.log('  maybe.x?.y  =', maybe.x?.y);        // undefined，不崩
console.log('  C 里这是空指针解引用，直接挂。这就是 JS"不崩只算错"的例子。');
console.groupEnd();


console.group('%c10. 比较：用 ===，但有一个例外', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log("1 == '1'   →", 1 == '1');     // true   会偷偷转类型
console.log("1 === '1'  →", 1 === '1');    // false  类型不同就是不同
console.log('---');
console.log('%c规则：比较一律写 === 和 !==。', 'color:#c62828;font-weight:bold');
console.log('%c唯一的例外：判断"空"的时候写  x == null', 'color:#2e7d32;font-weight:bold');
console.log('');
console.log('为什么这个例外是安全的 —— 看下面这张表：');
console.log('  输入          x == null    x === undefined    !x');
const cases = [
  ['null', null], ['undefined', undefined], ['0', 0], ["''", ''],
  ['false', false], ['NaN', NaN], ['[]', []], ['{}', {}]
];
for (const [label, v] of cases) {
  console.log('  ' + label.padEnd(13) + String(v == null).padEnd(13) +
              String(v === undefined).padEnd(19) + String(!v));
}
console.log('');
console.log('%cx == null 只对 null 和 undefined 为真，其他全是 false。', 'color:#2e7d32');
console.log('这不是"偷偷转类型"，是标准里写死的特例：');
console.log('  规范第 11.9.3 条：null == undefined 为 true，且 null/undefined');
console.log('  跟任何其他值做 == 都直接返回 false，压根不走类型转换。');
console.log('  所以 0、\'\'、false、NaN、[]、{} 没有一个能混进来。');
console.log('');
console.log('三个写法的实际区别：');
console.log('  x == null                  一次搞定 null 和 undefined   ← 推荐');
console.log('  x === undefined            漏掉 null');
console.log('  x === null || x === undefined   对，但啰嗦');
console.log('  !x                         太宽：0、\'\'、false、NaN 也会进去  ← 危险');
console.log('');
console.log('C 里的对应：x == null 就像  if (!p)  判空指针');
console.log('            （C 里 NULL 只有一个值，JS 里有 null 和 undefined 两个）');
console.log('');
console.log('两个配套的新写法：');
console.log("  a ?? '默认值'   只有 null/undefined 才用默认值   →", null ?? '默认值', '/', 0 ?? '默认值');
console.log("  a || '默认值'   falsy 全都用默认值，0 也会被换掉 →", null || '默认值', '/', 0 || '默认值');
console.log('  a?.b            空就短路，不报错');
console.log('');
console.log('%c注意一个坑：变量压根没声明时，x == null 会抛 ReferenceError（读了不存在的名字）。',
            'color:#ef6c00');
console.log("  那种情况只能用 typeof x === 'undefined'");
console.log('  但正常写 const/let 的时候不会遇到，可以先不管。');
console.log('');
console.log('NaN 和谁都不等，包括它自己：');
console.log('  NaN === NaN →', NaN === NaN, '   要用 Number.isNaN(NaN) →', Number.isNaN(NaN));
console.groupEnd();


console.group('%c11. C 习惯对照表（容易踩的）', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log('  C 的写法              JS 里应该写');
console.log('  ------------------    -------------------------');
console.log('  #define N 10          const N = 10');
console.log('  int a[10]             const a = []  （长度自动）');
console.log('  数组越界 → 段错误        → undefined，不崩，继续跑');
console.log('  if (a == NULL)         if (a == null) 或 a === undefined');
console.log('  strcmp(a, b) == 0      a === b');
console.log('  strlen(s)              s.length');
console.log('  sprintf(buf, ...)      `模板字符串 ${x}`');
console.log('  printf 调试            console.log / DevTools 断点');
console.log('  int i = 0; i < n; i++  for (const x of arr)');
console.log('  函数指针               直接传函数名 / 箭头函数');
console.log('  整数除法 7/2 = 3        7/2 = 3.5（要整除自己 Math.floor）');
console.groupEnd();

console.log('%c讲义结束。接下来打开 第2课_习题.html 做题。', 'font-size:14px;color:#2e7d32;font-weight:bold');
