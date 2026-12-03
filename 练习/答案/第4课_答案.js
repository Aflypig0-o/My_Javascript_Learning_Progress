/* ============================================================
 * 第 4 课 参考答案
 *
 * 每题后面那段注释才是重点 —— 代码只是结论，注释是推理过程。
 * ============================================================ */


/* ------------------------------------------------------------
 * 1. 热身：第 1 课漏掉的 5 个
 * ------------------------------------------------------------ */

// 1.1
function sum(list) {
  let total = 0;
  for (const n of list) total += n;
  return total;
  // 也可以一行：return list.reduce((a, b) => a + b, 0);
  // 注意 reduce 一定要传初始值 0，否则 sum([]) 会抛错。
}

// 1.2
function maxOf(list) {
  return Math.max(...list);
  // 手搓版留给第 3 课那道 max3 的回忆：
  //   let m = list[0];
  //   for (const n of list) if (n > m) m = n;
  //   return m;
  // 注意：Math.max() 不带参数是 -Infinity，空数组是 -Infinity，
  //       真实代码里要先判空 —— 但这里是练习，先不纠结。
}

// 1.3
function clampZero(list) {
  return list.map(n => (n < 0 ? 0 : n));
  // 三元的两个分支都是"值"，不是"语句"，所以能直接当 map 的返回值。
}

// 1.4
function makeUser(name, age) {
  return { name, age };
  // 这就是第 6 课要正式讲的「属性简写」：
  //   { name: name, age: age }  ===  { name, age }
  // 先记住这个写法，后面每天都在用。
}

// 1.5
function greet(user) {
  return `你好，${user.name}，你今年 ${user.age} 岁`;
}


/* ------------------------------------------------------------
 * 2. 计数器
 * ------------------------------------------------------------ */
function makeCounter() {
  let count = 0;                 // ← 这个变量活在被返回的函数里
  return function () {
    count++;
    return count;
  };
}

/*
 * 为什么外面的 typeof count 是 'undefined'？
 *   因为 count 只存在于 makeCounter 被调用时创建的那一层作用域里。
 *   它不在全局。外面的代码没有任何"名字"能指向它。
 *
 * 为什么每次调用 count 还能往上加？
 *   因为闭包把那一层作用域"留住了"。
 *   不是 count 被复制进函数，是函数保持了对那一层作用域的引用。
 */


/* ------------------------------------------------------------
 * 3. 两个计数器互不干扰
 * ------------------------------------------------------------ */
// 不需要新代码 —— makeCounter 每被调用一次，就新建一个新的 count 盒子。
// 这是"闭包 ≠ 全局变量"的关键证明：
//   const a = makeCounter(); const b = makeCounter();
//   a 和 b 各自指向不同的 count。
//
// 如果你在第 2 题的 makeCounter 外面写了 let count = 0;
// 那么所有计数器会共用一个 count —— 自测第 3 题会立刻 ❌。
// 这正是 var 循环陷阱的同一个病根。


/* ------------------------------------------------------------
 * 4. 带步长的计数器
 * ------------------------------------------------------------ */
function makeCounterBy(step) {
  let count = 0;
  return function () {
    count += step;
    return count;
  };
}

/*
 * 和 makeCounter 只差一个 step。
 * 但意义不一样：step 是参数，所以每次调用 makeCounterBy 都会
 * 生成一个"被 step 固化"的新工厂产品。
 * 这就是"用参数生产专用函数"——第 4 课讲义第 5 节用法二。
 */


/* ------------------------------------------------------------
 * 5. 银行账户
 * ------------------------------------------------------------ */
function createAccount(initial) {
  let balance = initial;

  return {
    deposit(n) {
      balance += n;
      return balance;
    },
    withdraw(n) {
      if (n > balance) return '余额不足';
      balance -= n;
      return balance;
    },
    getBalance() {
      return balance;
    }
  };
}

/*
 * acct.balance 永远是 undefined —— 因为对象上根本没有 balance 这个属性。
 * 余额只存在于闭包里。
 *
 * 对照	C：你写过的 typedef struct { int balance; } Account;
 * 那个 struct 的 balance 是公开字段，谁都能 account->balance = -999999;
 * 想保护它，C 里的做法是"不暴露指针，只暴露函数"，和这里一模一样。
 *
 * 理解这一点，第 5 课的"私有"就提前学会了。
 */


/* ------------------------------------------------------------
 * 6. 限次执行
 * ------------------------------------------------------------ */
function limitCalls(fn, times) {
  let used = 0;
  return function (...args) {
    if (used >= times) return '已用完';
    used++;
    return fn.apply(this, args);
  };
  // fn.apply(this, args) 比 fn(...args) 更稳：它把外层的 this 也传进去。
  // 现在还有点早，第 5 课讲完 this 你再回来看这一行。
}


/* ------------------------------------------------------------
 * 7. 记忆化
 * ------------------------------------------------------------ */
function memoize(fn) {
  const cache = {};
  return function (n) {
    if (n in cache) return cache[n];
    const result = fn(n);
    cache[n] = result;
    return result;
  };
}

/*
 * 为什么用 `n in cache` 而不是 `cache[n] === undefined`？
 *   因为 fn 可能真的返回 undefined。
 *   用 === undefined 判断的话，这个结果每次都会被当成"没缓存过"重算。
 *   in 检查的是"键是否存在"，不是"值是不是空"。
 *
 * 第 6 课会告诉你更合适的容器是 Map：上面的 cache 有个隐蔽 bug，
 * 当 n 是对象（比如 memoize 一个按对象算的函数）时，键会被转成 "[object Object]"。
 */


/* ------------------------------------------------------------
 * 8. 循环陷阱
 * ------------------------------------------------------------ */

// 写法 A：let（推荐）
function makeLoopFns() {
  const fns = [];
  for (let i = 0; i < 3; i++) {
    fns.push(function () { return i; });
  }
  return fns;
}

// 写法 B：IIFE 传参（读老代码会碰到）
function makeLoopFnsLegacy() {
  const fns = [];
  for (var i = 0; i < 3; i++) {
    (function (i) {
      fns.push(function () { return i; });
    })(i);
  }
  return fns;
}

/*
 * var 为什么不行？
 *   var 是「函数级作用域」：整个 makeLoopFns 里只有一个 i 盒子。
 *   三次 push 进去的闭包，全部指向同一个盒子。
 *   循环结束时 i = 3，所以三个都返回 3。
 *
 * let 为什么行？
 *   let 是「块级作用域」：for 的每一次迭代都会新建一个 i 盒子。
 *
 * 对照 C：
 *   C 的 for (int i = 0; ...) 里，i 就是栈上那一个变量，
 *   如果你在里面存了 &i 的指针到数组里，全是同一个地址 ——
 *   这和 var 是同一个 bug！你在 C 里其实踩过。
 */


/* ------------------------------------------------------------
 * 9. 一次性初始化
 * ------------------------------------------------------------ */
function makeLazyInit(initFn) {
  let value;
  let done = false;
  return function () {
    if (!done) {
      value = initFn();
      done = true;
    }
    return value;
  };
  // 为什么不能写成 let value = initFn()？—— 那就不是"延迟"了。
  // 为什么不能只写 if (!value)？—— 如果 initFn 返回 0 或 '' 或 null，
  //   这个判断会失效，每次都重算。所以要单独的 done 标记。
  // 这是第 1 课「假值只有 6 个」的实战应用。
}


/* ------------------------------------------------------------
 * 10. 防抖 + 取消
 * ------------------------------------------------------------ */
function debounce2(fn, wait) {
  let timerId = null;
  function debounced(...args) {
    clearTimeout(timerId);
    timerId = setTimeout(function () {
      timerId = null;
      fn(...args);
    }, wait);
  }
  debounced.cancel = function () {
    clearTimeout(timerId);
    timerId = null;
  };
  return debounced;
}

/*
 * 几个细节值得看：
 *
 * 1. timerId 是闭包变量 —— 每次调用 debounced 都操作同一个它。
 *    这就是"连续三次敲键盘，只发一次请求"的实现原理。
 *
 * 2. debounced.cancel 是给函数对象加属性。
 *    JS 里函数也是对象，可以挂东西（C 里函数指针做不到这点）。
 *    第 5 课讲 this 的时候会再见到这种写法。
 *
 * 3. 箭头函数 vs function：这里用 function 是为了将来能 .cancel。
 *    如果写 const debounced = (...args) => {...}，也没问题，
 *    cancel 照样能挂上去，只是箭头函数的 this 不绑定，第 5 课细讲。
 *
 * 真实项目里，第 9 课给搜索框绑事件时，用的就是这个函数。
 */


/* ============================================================
 *  怎么用这份答案
 * ============================================================
 *
 * 1. 自己先写完、自测出分，再打开这里。
 * 2. 对比时先只看「哪里不同」，不要立刻抄。
 * 3. 抄完关掉文件，隔一小时重写一遍第 2、8、10 题。
 *    —— 这三题是闭包的三个方向：状态、作用域、回调。三题都过了，闭包就算真会了。
 * ============================================================ */
