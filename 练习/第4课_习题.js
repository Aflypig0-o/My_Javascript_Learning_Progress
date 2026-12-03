/* ============================================================
 * 第 4 课 习题：闭包与作用域链（10 题）
 *
 * 打开 第4课_闭包与作用域链.html，按 F12，Console 里会看到一堆 ❌。
 * 你的任务：把 ❌ 变成 ✅。
 *
 * 每题都写了「期望」，做完自己对。
 * 卡住超过 15 分钟看 答案\第4课_答案.js，看完关掉自己重写。
 * ============================================================ */


/* ------------------------------------------------------------
 * 1. 热身：把第 1 课漏掉的 5 个小练习补上
 *
 *    这 5 个是后面所有项目的螺丝钉，也是第 1 课唯一没写的地方。
 *    不许翻 12-01 的旧备份，自己写一遍。
 * ------------------------------------------------------------ */
// 1.1 数组求和（提示：reduce 或 for...of）
function sum(list) {
    // 在这里写
}

// 1.2 数组最大值（提示：Math.max(...list)）
function maxOf(list) {
    // 在这里写
}

// 1.3 把数组里所有负数变成 0，返回新数组（提示：map + 三元）
function clampZero(list) {
    // 在这里写
}

// 1.4 返回 { name:'小明', age:18 } 这种对象（提示：对象字面量，别手打属性名）
function makeUser(name, age) {
    // 在这里写
}

// 1.5 用模板字符串拼出 "你好，小明，你今年 18 岁"
//     传入的是 1.4 造出来的那种对象
function greet(user) {
    // 在这里写
}


/* ------------------------------------------------------------
 * 2. 最基础的闭包：计数器
 *
 *    const c = makeCounter();
 *    c() → 1
 *    c() → 2
 *    c() → 3
 *
 *    要求：count 必须是 makeCounter 内部的局部变量，
 *         外面不能有任何一个叫 count 的全局变量。
 *
 *    提示：返回一个函数，这个函数里 count++。
 * ------------------------------------------------------------ */
function makeCounter() {
    // 在这里写
}


/* ------------------------------------------------------------
 * 3. 两个计数器互不干扰
 *
 *    const a = makeCounter(); const b = makeCounter();
 *    a(); a(); b();  → a 的数到 2，b 的数到 1
 *
 *    验证：下面的自测会用你第 2 题的 makeCounter 造两个出来比。
 *    这题不用写新函数 —— 如果你的 makeCounter 写对了，它自动通过。
 *    如果这里 ❌ 而第 2 题 ✅，说明你在 makeCounter 外面留了变量。
 * ------------------------------------------------------------ */
// （不需要写代码，自测会检查）


/* ------------------------------------------------------------
 * 4. 带步长的计数器（工厂函数）
 *
 *    const by2 = makeCounterBy(2);  by2() → 2, by2() → 4
 *    const by10 = makeCounterBy(10); by10() → 10
 *
 *    和第 2 题的区别：数怎么变，是参数决定的。
 * ------------------------------------------------------------ */
function makeCounterBy(step) {
    // 在这里写
}


/* ------------------------------------------------------------
 * 5. 私有变量：银行账户
 *
 *    const acct = createAccount(100);
 *    acct.getBalance() → 100
 *    acct.deposit(50)  → 150    （返回新的余额）
 *    acct.withdraw(30) → 120
 *    acct.withdraw(9999) → '余额不足'（余额不变）
 *
 *    要求：余额必须存在闭包里，不能是对象上的 balance 属性。
 *          也就是说 acct.balance 应该永远是 undefined。
 *
 *    提示：用 return { deposit, withdraw, getBalance } 这种简写。
 * ------------------------------------------------------------ */
function createAccount(initial) {
    // 在这里写
}


/* ------------------------------------------------------------
 * 6. 限次执行：一个函数只能被调用 n 次
 *
 *    const f = limitCalls(fn, 2)：前两次调用会执行 fn，第三次返回 '已用完'
 *
 *    exactLimit(fn, 2) 返回一个包装函数：
 *      第 1 次调用 → 执行 fn，返回 fn 的结果
 *      第 2 次调用 → 执行 fn
 *      第 3 次调用 → 返回字符串 '已用完'，不再执行 fn
 *
 *    提示：一个计数器变量 + 一个返回的函数。这就是闭包的看家本领。
 * ------------------------------------------------------------ */
function limitCalls(fn, times) {
    // 在这里写
}


/* ------------------------------------------------------------
 * 7. 记忆化：同样的参数只算一次
 *
 *    const slowSquare = memoize(function (n) { return n * n; });   // 假装很慢
 *    slowSquare(5) → 25   （第一次真的算）
 *    slowSquare(5) → 25   （第二次直接从缓存拿）
 *
 *    要求：用一个对象当缓存，count 变量在自测里能看到调用次数。
 *
 *    提示：
 *      const cache = {};
 *      return function (n) {
 *        if (n in cache) return cache[n];
 *        const result = fn(n);
 *        cache[n] = result;
 *        return result;
 *      };
 *    注意用 `n in cache` 而不是 `cache[n] === undefined`，想想为什么。
 * ------------------------------------------------------------ */
function memoize(fn) {
    // 在这里写
}


/* ------------------------------------------------------------
 * 8. 循环陷阱：把下面这段改对
 *
 *    目标：三个函数分别返回 0、1、2
 *
 *    下面是错的写法（先跑一遍看结果，再改）：
 *
 *      var fns = [];
 *      for (var i = 0; i < 3; i++) {
 *          fns.push(function () { return i; });
 *      }
 *      → 三个都返回 3
 *
 *    要你写的：makeLoopFns() 返回一个长度为 3 的数组，
 *    里面是三个函数，调用它们分别得到 0、1、2。
 *
 *    要求：至少用 let 的写法；如果还想练，再用 IIFE 参数版写一遍。
 * ------------------------------------------------------------ */
function makeLoopFns() {
    // 在这里写
}


/* ------------------------------------------------------------
 * 9. 一次性初始化（延迟执行）
 *
 *    const get = makeLazyInit(() => { console.log('只初始化一次'); return { data: [1,2,3] }; });
 *    get()  → 第一次执行初始化，返回对象
 *    get()  → 第二次直接返回同一个对象，不再初始化
 *
 *    要求：初始化函数最多执行一次，且返回的是**同一个对象**
 *          （自测会检查 get() === get()）
 *
 *    这就是真实项目里"连接数据库""读配置文件"的写法。
 * ------------------------------------------------------------ */
function makeLazyInit(initFn) {
    // 在这里写
}


/* ------------------------------------------------------------
 * 10. 防抖（讲义的实战版）+ 取消功能
 *
 *     debounce2(fn, wait) 返回一个带 .cancel() 方法的函数：
 *
 *       const d = debounce2(fn, 300);
 *       d('a'); d('b'); d('c');
 *       → 300ms 后只调用一次 fn，参数是 'c'
 *
 *     如果在 300ms 内调用 d.cancel()
 *       → fn 一次都不会被调用
 *
 *    提示：
 *      let timerId = null;
 *      function debounced(...args) { clearTimeout(timerId); timerId = setTimeout(...); }
 *      debounced.cancel = function () { clearTimeout(timerId); timerId = null; };
 *      return debounced;
 * ------------------------------------------------------------ */
function debounce2(fn, wait) {
    // 在这里写
}


/* ============================================================
 *  以下是自测，不想看可以直接删掉
 * ============================================================ */

(function () {
    let passed = 0;
    let total = 0;

    function norm(v) {
        if (v && typeof v === 'object' && !Array.isArray(v)) {
            const out = {};
            Object.keys(v).sort().forEach(k => { out[k] = v[k]; });
            return out;
        }
        return v;
    }

    function test(name, 实际, 期望) {
        total++;
        const a = JSON.stringify(norm(实际));
        const e = JSON.stringify(norm(期望));
        if (a === e) {
            passed++;
            console.log('%c✅ ' + name, 'color:#2e7d32');
        } else {
            console.log('%c❌ ' + name + '   期望 ' + e + '   实际 ' + a, 'color:#c62828');
        }
    }

    // 异步测试：隔 ms 毫秒再判断
    function testAsync(name, ms, check) {
        setTimeout(function () {
            total++;
            let ok = false, info = '';
            try { ok = check(); } catch (e) { info = '  (' + e.message + ')'; }
            if (ok) {
                passed++;
                console.log('%c✅ ' + name, 'color:#2e7d32');
            } else {
                console.log('%c❌ ' + name + info, 'color:#c62828');
            }
            finalize();
        }, ms);
    }

    let asyncDone = 0;
    const ASYNC_TOTAL = 2;

    function finalize() {
        asyncDone++;
        if (asyncDone < ASYNC_TOTAL) return;
        console.log(`%c第 4 课：${passed} / ${total}`,
            `font-size:16px;font-weight:bold;color:${passed === total ? '#2e7d32' : '#ef6c00'}`);
    }

    console.group('%c第 4 课 自测', 'font-size:15px;font-weight:bold');

    /* --- 1. 热身 --- */
    test('1.1 sum([1,2,3])', sum([1, 2, 3]), 6);
    test('1.1 sum([])', sum([]), 0);
    test('1.2 maxOf([3,9,2])', maxOf([3, 9, 2]), 9);
    test('1.3 clampZero([-1,2,-3])', clampZero([-1, 2, -3]), [0, 2, 0]);
    test('1.3 clampZero 不改原数组', (function () {
        const a = [-1, 2];
        clampZero(a);
        return a;
    })(), [-1, 2]);
    test('1.4 makeUser("小明",18)', makeUser('小明', 18), { name: '小明', age: 18 });
    test('1.5 greet({name:"小明",age:18})', greet({ name: '小明', age: 18 }), '你好，小明，你今年 18 岁');

    /* --- 2. 计数器 --- */
    const c1 = makeCounter();
    test('2. makeCounter 第一次', c1(), 1);
    test('2. makeCounter 第二次', c1(), 2);
    test('2. makeCounter 第三次', c1(), 3);

    /* --- 3. 互不干扰 --- */
    const ca = makeCounter();
    const cb = makeCounter();
    ca(); ca();
    test('3. 两个计数器互不干扰（a 到 2）', ca(), 3);
    test('3. 两个计数器互不干扰（b 是独立的）', cb(), 1);
    test('3. 外面没有全局 count', typeof count, 'undefined');

    /* --- 4. 步长 --- */
    const by2 = makeCounterBy(2);
    test('4. by2() 第一次', by2(), 2);
    test('4. by2() 第二次', by2(), 4);
    test('4. by10() 独立', makeCounterBy(10)(), 10);

    /* --- 5. 银行账户 --- */
    const acct = createAccount(100);
    test('5. getBalance', acct.getBalance(), 100);
    test('5. deposit(50)', acct.deposit(50), 150);
    test('5. withdraw(30)', acct.withdraw(30), 120);
    test('5. withdraw(9999)', acct.withdraw(9999), '余额不足');
    test('5. 余额没被改动', acct.getBalance(), 120);
    test('5. acct.balance 拿不到', acct.balance, undefined);

    /* --- 6. 限次 --- */
    let callCount6 = 0;
    const limited = limitCalls(function () { callCount6++; return 'ok'; }, 2);
    test('6. 第 1 次', limited(), 'ok');
    test('6. 第 2 次', limited(), 'ok');
    test('6. 第 3 次', limited(), '已用完');
    test('6. 实际只执行了 2 次', callCount6, 2);

    /* --- 7. 记忆化 --- */
    let callCount7 = 0;
    const memoSquare = memoize(function (n) { callCount7++; return n * n; });
    test('7. 第一次 5²', memoSquare(5), 25);
    test('7. 第二次 5²（应走缓存）', memoSquare(5), 25);
    test('7. 换参数 6²', memoSquare(6), 36);
    test('7. 只实际算了 2 次', callCount7, 2);

    /* --- 8. 循环陷阱 --- */
    let fns;
    try { fns = makeLoopFns(); } catch (e) { fns = []; }
    test('8. 长度 3', fns.length, 3);
    test('8. 三个函数分别返回 0/1/2', fns.map(function (f) { return f(); }), [0, 1, 2]);

    /* --- 9. 延迟初始化 --- */
    let initCount9 = 0;
    const getLazy = makeLazyInit(function () { initCount9++; return { data: [1, 2, 3] }; });
    const first = getLazy();
    test('9. 第一次拿到 data', first, { data: [1, 2, 3] });
    test('9. 两次拿到同一个对象', getLazy() === first, true);
    test('9. 只初始化了 1 次', initCount9, 1);

    /* --- 10. 防抖（异步）--- */
    const log10 = [];
    const d = debounce2(function (w) { log10.push(w); }, 200);
    d('a'); d('b'); d('c');
    testAsync('10. 连打三次只触发一次，参数是 c', 450, function () {
        return log10.length === 1 && log10[0] === 'c';
    });

    const log10b = [];
    const d2 = debounce2(function (w) { log10b.push(w); }, 200);
    d2('x');
    d2.cancel();
    testAsync('10. cancel 之后一次都不触发', 450, function () {
        return log10b.length === 0;
    });

    console.groupEnd();

    // 同步部分先看一眼；最终总分要等第 10 题的异步检查跑完
    console.log('%c（第 10 题的两个 ✅❌ 会在 450ms 后出现，那时才打总分）', 'color:#888');
})();
