/* ============================================================
 * 第 4 课 讲义：闭包与作用域链
 *
 * 这一课回答一个问题：函数为什么能记住它出生时的变量？
 *
 * 你在 C 里，函数返回之后，栈帧（stack frame）就被回收了。
 * 局部变量随之消失 —— 除非你用了 static，或者把数据拷到堆上。
 *
 * JS 里有一件 C 做不到的事：
 *   函数可以返回另一个函数，而被返回的那个函数，
 *   仍然握着外层函数运行结束时的局部变量。
 * 这个东西叫「闭包」。
 *
 * 打开 第4课_闭包与作用域链.html，按 F12 看 Console。
 * ============================================================ */


console.group('%c0. 先建一个心智模型：作用域是一层层的房间', 'font-size:15px;color:#1565c0;font-weight:bold');
console.log('JS 找变量的规则叫「作用域链」：从里往外找，找到就停，找不到就报 ReferenceError。');
console.log('');
console.log('function 外层() {          ← 第 1 层房间');
console.log('  const a = 1;');
console.log('  function 内层() {        ← 第 2 层房间');
console.log('    const b = 2;');
console.log('    console.log(a, b);     ← 先找 b（本层有），再找 a（上一层有）');
console.log('  }');
console.log('}');
console.log('');
console.log('%c关键：内层能看见外层，外层看不见内层。这是单向的。', 'color:#ef6c00;font-weight:bold');
console.log('C 里你能用全局变量办到同样的事，但那只有一层，而且谁都能改。');
console.groupEnd();


console.group('%c1. 第 1 个证据：函数记不住"变量名"，只记住"那个盒子"', 'font-size:15px;color:#1565c0;font-weight:bold');

let outer = '外层的一句';

function remember() {
    return outer;           // 这个函数体里写的是 outer 这个「名字」
}

console.log('调用前 outer =', outer);
outer = '改了';
console.log('调用后 outer =', outer);
console.log('remember() =', remember());
console.log('');
console.log('%c注意：函数体没变，但结果变了。', 'color:#c62828;font-weight:bold');
console.log('函数里写的不是"' + '外层的一句' + '"这个值，而是"去作用域链上找 outer 这个名字"。');
console.log('C 里函数指针传的是地址，这里传的是「查找规则」。');
console.groupEnd();


console.group('%c2. 正题：函数返回函数，局部变量还能活着吗？', 'font-size:15px;color:#1565c0;font-weight:bold');

function makeCounter原始版() {
    let count = 0;              // ← 这个局部变量，函数一结束就该消失
    return function () {
        count++;                // ← 但返回出去的函数，还在用它
        return count;
    };
}

const counter = makeCounter原始版();

console.log('count 这个变量，外层函数早就返回了。它还在吗？');
console.log('counter() =', counter());    // 1
console.log('counter() =', counter());    // 2
console.log('counter() =', counter());    // 3
console.log('');
console.log('%ccount 没有消失。而且外面的代码拿不到它。', 'color:#2e7d32;font-weight:bold');
console.log('typeof count 会怎样？→', typeof count);   // 'undefined'，因为在全局根本不存在这个名字

const counter2 = makeCounter原始版();
console.log('再叫一次 makeCounter原始版() 得到 counter2，counter2() =', counter2(), '（自家数各算各的）');
console.log('counter 仍然是', counter());
console.log('');
console.log('%c对照 C：', 'color:#6a1b9a;font-weight:bold');
console.log('  C 里要办同样的事，你得写 typedef struct { int count; } Counter;');
console.log('  然后 malloc 一块内存，再把指针传进函数。');
console.log('  JS 里你什么都没要，那块内存被语言自动留下了 —— 它存的就是「闭包」。');
console.groupEnd();


console.group('%c3. 先猜后跑：三个经典陷阱（猜错了才学得到）', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log('--- 陷阱 1：循环里建函数，用 var ---');
var fns1 = [];
for (var i = 0; i < 3; i++) {
    fns1.push(function () { return i; });
}
console.log('先猜：fns1.map(f => f()) 会得到什么？');
console.log('实际：', fns1.map(function (f) { return f(); }));
console.log('%c三个都是 3，不是 0 1 2。', 'color:#c62828;font-weight:bold');
console.log('原因：var 是「函数级作用域」，整个循环里只有一个 i。');
console.log('       三个闭包共享同一个 i 盒子，循环结束时 i = 3，它们看到的就是 3。');
console.log('');

console.log('--- 陷阱 2：同样写法换成 let ---');
const fns2 = [];
for (let j = 0; j < 3; j++) {
    fns2.push(function () { return j; });
}
console.log('实际：', fns2.map(function (f) { return f(); }));
console.log('%clet 是「块级作用域」，每转一次循环都是一个新的 j 盒子。', 'color:#2e7d32;font-weight:bold');
console.log('      所以每个闭包拿到的是自己那一轮的 j。');
console.log('');

console.log('--- 陷阱 3：函数参数才是真·每轮新建 ---');
var fns3 = [];
for (var k = 0; k < 3; k++) {
    (function (k) {                 // 传进去当参数，参数每次都新建
        fns3.push(function () { return k; });
    })(k);
}
console.log('实际：', fns3.map(function (f) { return f(); }));
console.log('%c这是 ES6 之前的"老办法"，现在直接用 let 就够了，但读老代码会碰到。', 'color:#ef6c00');
console.groupEnd();


console.group('%c4. 闭包的正式定义（记住这一句）', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log('闭包 = 函数 + 它出生时所在的那个作用域。');
console.log('');
console.log('只要这个函数还活着（被谁引用着），那个作用域就不能被回收。');
console.log('换句话说：%c不是"变量被复制了一份"，是"变量的盒子被留住了"。', 'color:#c62828;font-weight:bold');
console.log('');
console.log('这解释了两件事：');
console.log('  1. 为什么 counter() 能一直往上数 —— 盒子还在，值没丢');
console.log('  2. 为什么外面读不到 count —— 盒子上没有对外的门，只有那个内层函数能进');
console.log('');
console.log('你在 C 里其实见过类似的东西：');
console.log('  static int count = 0;   ← 函数返回后变量不消失，但全局只有一个');
console.log('闭包 = 可以有无数个、各自独立的 static 变量组。');
console.groupEnd();


console.group('%c5. 闭包最实用的三种用法（后面课程都会用到）', 'font-size:15px;color:#1565c0;font-weight:bold');

// 用法一：私有状态（外部改不了）
function createBankAccount(initial) {
    let balance = initial;          // 私有：外面没有名字能碰到它
    return {
        deposit(n) { balance += n; return balance; },
        withdraw(n) {
            if (n > balance) return '余额不足';
            balance -= n;
            return balance;
        },
        getBalance() { return balance; }   // 唯一能看余额的窗口
    };
}

const acct = createBankAccount(100);
console.log('用法 1：私有状态');
console.log('  开户 100 →', acct.getBalance());
console.log('  存 50    →', acct.deposit(50));
console.log('  取 30    →', acct.withdraw(30));
console.log('  取 9999  →', acct.withdraw(9999));
console.log('  直接 acct.balance = 999999 能改吗？试试：', (acct.balance = 999999), '→ 但 getBalance 还是', acct.getBalance());
console.log('%c  balance 只有一个入口，外部强行添加的同名属性只是块贴纸。', 'color:#2e7d32');
console.log('');

// 用法二：工厂函数（一次定义，多次生产）
function makeMultiplier(factor) {
    return function (n) { return n * factor; };
}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log('用法 2：工厂函数');
console.log('  double(5) =', double(5), '  triple(5) =', triple(5));
console.log('%c  同一个模板，参数不同 → 生出一堆专用函数，互不干扰。', 'color:#2e7d32');
console.log('');

// 用法三：把参数"冻结"住，晚点再用
function makeLogger(prefix) {
    return function (msg) {
        console.log(`[${prefix}] ${msg}`);
    };
}
const logA = makeLogger('模块A');
const logB = makeLogger('模块B');
console.log('用法 3：记忆上下文（晚点会用在事件回调里）');
logA('启动了');
logB('启动了');
console.log('%c  这是第 9 课事件监听的基础：回调函数要记住"是哪个按钮的"。', 'color:#2e7d32');
console.groupEnd();


console.group('%c6. 防抖：闭包的第一次真实用途', 'font-size:15px;color:#1565c0;font-weight:bold');

// 防抖：连续触发时，只在停下来之后执行一次
function debounce(fn, wait) {
    let timerId = null;             // ← 闭包变量，每次调用都活着
    return function (...args) {
        clearTimeout(timerId);      // 把上一次的预约取消
        timerId = setTimeout(() => fn(...args), wait);
    };
}

console.log('想象一个搜索框：每敲一个字都发请求，太浪费。');
console.log('防抖 = 用户停手 300ms 之后，才真的发一次。');
console.log('');
console.log('下面模拟连打 5 个字母，每个间隔 100ms：');
const fakeSearch = debounce(function (word) {
    console.log('%c  → 真正发出搜索请求：' + word, 'color:#2e7d32;font-weight:bold');
}, 300);

let typed = '';
['j', 'sj', 'js', 'jsb', 'jsbj'].forEach(function (word, idx) {
    setTimeout(function () {
        typed = word;
        console.log(`  敲到 "${word}"`);
        fakeSearch(word);
    }, idx * 100);
});
setTimeout(function () {
    console.log('%c只发出了一次请求 —— 前 4 次都被取消（clearTimeout）了。', 'color:#2e7d32;font-weight:bold');
    console.log('timerId 这个变量，就是闭包在干活的证据。');
}, 900);
console.log('');
console.log('%c这一套在 C 里怎么写？得开一个线程，加锁，做定时器池。', 'color:#6a1b9a');
console.log('JS 里就这 5 行。这是后面项目①会直接用到的东西。');
console.groupEnd();


console.group('%c7. 闭包的内存代价（必须知道的坑）', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log('因为「盒子要被留住」，所以闭包会延长变量的寿命。');
console.log('如果你让一个闭包引用了大数组、大对象，那块内存就一直回收不掉。');
console.log('');
console.log('两个常见泄漏：');
console.log('  1. 给 DOM 元素挂了事件监听，元素删了但没 removeEventListener → 闭包连同它引用的大数据一起活着');
console.log('  2. 定时器里引用了整个 app 的状态，定时器却忘了 clearInterval');
console.log('');
console.log('%c这不是让你别用闭包，是让你知道：闭包不是免费的。', 'color:#ef6c00;font-weight:bold');
console.log('等第 9 课做事件绑定的时候，会再遇到这两条。');
console.groupEnd();


console.group('%c8. 自检：你能不能不看代码说出来', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log('1. C 里函数返回后局部变量会怎样？JS 里为什么不一定？');
console.log('2. var 和 let 在循环里建闭包，结果为什么不同？');
console.log('3. 闭包让外部拿到的是变量的副本还是盒子？');
console.log('4. 一个函数里能同时有两个互不干扰的 counter 吗？为什么？');
console.log('');
console.log('%c这四题能说出来，第 4 课就过了。说不出来，回第 2 节再读一遍。', 'color:#1565c0;font-weight:bold');
console.groupEnd();


console.log('%c第 4 课讲义结束。去打开 第4课_习题.html 做 10 题。', 'font-size:15px;font-weight:bold;color:#2e7d32');
