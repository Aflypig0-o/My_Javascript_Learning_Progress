/* ============================================================
 * DevTools 第 1 课：断点、Scope、Call Stack
 *
 * 这个文件里有 3 个 bug，故意留着的。
 * 任务不是"猜着改"，而是用 DevTools 把程序停下来，看见真相，再改。
 *
 * 改之前先读页面上的操作步骤。
 * ============================================================ */


/* ------------------------------------------------------------
 * 实验 A：块级作用域
 *
 * 现象：点「跑实验 A」，报错 discountRate is not defined
 * 目标：用断点停在第 21 行，在 Scope 面板里亲眼看 discountRate 出现又消失
 * ------------------------------------------------------------ */
function experimentA() {
    const price = 299;
    const rate = 0.9;
    let discountRate = 0;
    if (price > 200) {
        discountRate = rate; // ← 只在 if 的大括号里活着
    }

    return price * discountRate; // 这里拿不到 discountRate
}


/* ------------------------------------------------------------
 * 实验 B：类型
 *
 * 现象：点「跑实验 B」，显示 "31"，但正确答案应该是 4
 * 目标：断点停下后，在 Watch 里加 input.value 和 typeof input.value
 * ------------------------------------------------------------ */
function experimentB() {
    // 模拟 <input>：网页里从输入框读出来的东西永远是字符串
    const input = { value: '3' };

    const count = Number(input.value);
    const total = count + 1;

    return total;
}


/* ------------------------------------------------------------
 * 实验 C：异步顺序
 *
 * 现象：点「跑实验 C」，返回的是「还没有好」，但 1 秒后变量其实变了
 * 目标：单步执行（F10），看 setTimeout 里的箭头函数是怎么被"跳过"的
 * ------------------------------------------------------------ */
function experimentC() {
    let result = '还没有好';

    setTimeout(() => {
        result = '已经好了';
    }, 1000);

    return result;
}


/* ============================================================
 * 页面按钮调用的部分，不要改
 * ============================================================ */

function runExperiment(which) {
    const out = document.getElementById('out');
    const labels = { A: '实验 A 作用域', B: '实验 B 类型', C: '实验 C 异步' };
    let result;

    try {
        if (which === 'A') result = experimentA();
        if (which === 'B') result = experimentB();
        if (which === 'C') result = experimentC();

        out.textContent = labels[which] + '  →  返回值：' + JSON.stringify(result);
        console.log(labels[which] + ' 返回值：', result);
    } catch (e) {
        out.textContent = labels[which] + '  →  报错：' + e.name + ': ' + e.message;
        console.error(labels[which] + ' 报错：', e);
    }
}