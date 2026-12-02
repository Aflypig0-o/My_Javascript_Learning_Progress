/* ============================================================
 * 第 3 课 习题：数组工具箱（10 题）
 *
 * 这一课的重点不是"做出来"，是"两种都写一遍"。
 * 1、4、6、7 这四题，要求你手搓版和内置版各写一个，
 * 写完对着 Console 看两个结果一样 —— 那一刻你就不会怕内置方法了。
 *
 * 打开 第3课_数组工具箱.html，按 F12。
 * ============================================================ */


/* ------------------------------------------------------------
 * 1. 求和：两个都要写
 *
 *    sumByLoop([1,2,3])   → 6   要求用 for 循环（你熟悉的方式）
 *    sumByReduce([1,2,3]) → 6   要求用 reduce
 *
 *    写完之后看一眼：两个函数是不是干同一件事？
 * ------------------------------------------------------------ */
function sumByLoop(arr) {
    let sum = 0;
    for (let i of arr) {
        sum += i;
    }
    return sum;
}

function sumByReduce(arr) {
    return arr.reduce((acc, n) => acc + n, 0);
}


/* ------------------------------------------------------------
 * 2. 求平均分
 *    average([80, 90, 100]) → 90
 *    average([1, 2])        → 1.5
 *    average([])            → 0     （空数组别除零，直接返回 0）
 * ------------------------------------------------------------ */
function average(scores) {
    let sum = 0;
    let count = 0;
    if (scores == null || scores.length === 0) {
        return 0;
    } else {
        for (let i of scores) {
            sum += i;
            count++;
        }
        return sum / count;
    }
}


/* ------------------------------------------------------------
 * 3. 每个分数 +5 分，返回新数组
 *    boost([80, 90]) → [85, 95]
 *
 *    要求：用 map，并且不能改动传入的原数组
 * ------------------------------------------------------------ */
function boost(scores) {
    const new_score = scores.map(n => n + 5);
    return new_score;
}


/* ------------------------------------------------------------
 * 4. 挑出及格的（>= 60），两种都要写
 *
 *    passByLoop([88, 45, 92])   → [88, 92]
 *    passByFilter([88, 45, 92]) → [88, 92]
 * ------------------------------------------------------------ */
function passByLoop(scores) {
    let qualified = [];
    let i = 0;
    for (const n of scores) {
        if (n >= 60) {
            qualified[i] = n;
            i++;
        }
    }
    return qualified;
}

function passByFilter(scores) {
    return scores.filter(n => n >= 60);
}


/* ------------------------------------------------------------
 * 5. 最高分
 *    topScore([88, 45, 92]) → 92
 *    topScore([7])          → 7
 *
 *    提示：Math.max(...scores)
 *    （先想想：不用 Math.max 的话，C 版你怎么写？）
 * ------------------------------------------------------------ */
function topScore(scores) {
    return Math.max(...scores);
}


/* ------------------------------------------------------------
 * 6. 找第一个 >= min 的分数，两种都要写
 *    找不到返回 -1
 *
 *    firstByLoop([50, 70, 90], 60)   → 70
 *    firstByFilter([50, 70, 90], 60) → 70
 *    firstByFilter([50], 60)         → -1
 *
 *    firstByLoop 用 for + break；
 *    firstByFilter 用 find，找不到时 find 返回 undefined，你要转成 -1。
 * ------------------------------------------------------------ */
function firstByLoop(scores, min) {
    for (n of scores) {
        if (n >= min) return n;
    }
    return -1;
}

function firstByFilter(scores, min) {
    let first = scores.find(n => n >= min);
    if (first == null) return -1;
    else return first;
}


/* ------------------------------------------------------------
 * 7. 升序排序，返回新数组，不能改原数组
 *    sortAsc([3, 1, 2]) → [1, 2, 3]
 *
 *    提示：sort 会改原数组，所以先 [...arr] 复制一份再 sort
 *    比较函数：(a, b) => a - b
 * ------------------------------------------------------------ */
function sortAsc(arr) {
    return [...arr].sort((a, b) => a - b);
}


/* ------------------------------------------------------------
 * 8. 去重，保持原来第一次出现的顺序
 *    unique([3, 1, 3, 2, 1]) → [3, 1, 2]
 *
 *    提示：[...new Set(arr)]`
 *    （想想 C 里你要怎么做：先排序再去重？还是哈希表？）
 * ------------------------------------------------------------ */
function unique(arr) {
    return [...new Set(arr)];
}


/* ------------------------------------------------------------
 * 9. 统计单词出现次数，返回一个对象
 *    countWords(['a', 'b', 'a', 'c', 'a']) → { a: 3, b: 1, c: 1 }
 *
 *    提示：用 reduce，累加器是一个对象
 *      words.reduce((acc, w) => { acc[w] = (acc[w] || 0) + 1; return acc; }, {})
 *
 *    这一题就是 C 里"哈希表计数"的写法，慢慢体会。
 * ------------------------------------------------------------ */
function countWords(words) {
    return words.reduce((acc, w) => { acc[w] = (acc[w] || 0) + 1; return acc; }, {});
}


/* ------------------------------------------------------------
 * 10. 综合题（链式调用）
 *
 *    输入：
 *      const students = [
 *        { name: '小明', score: 88 },
 *        { name: '小红', score: 45 },
 *        { name: '小刚', score: 92 },
 *        { name: '小丽', score: 58 },
 *        { name: '小美', score: 76 }
 *      ];
 *
 *    要求：返回分数最高的前 n 个人的名字（只要名字，按分数从高到低）
 *      topStudents(students, 2) → ['小刚', '小明']      （92, 88）
 *
 *    步骤提示（一行一步，链起来）：
 *      ① filter 去掉不及格的（可选，及格的排前面就够了）
 *      ② [...arr].sort((a, b) => b.score - a.score)
 *      ③ .slice(0, n)
 *      ④ .map(s => s.name)
 * ------------------------------------------------------------ */
function topStudents(students, n) {
    return [...arr].sort((a, b) => a.score - b.score)
        .slice(n)
        .map(s => s.name);
}


/* ============================================================
 *  以下是自测，不想看可以删掉
 * ============================================================ */

(function() {
    let passed = 0;
    let total = 0;

    // 对象比较时把键排序，避免因为字段顺序不同误判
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

    console.group('%c第 3 课 自测', 'font-size:15px;font-weight:bold');

    test('1. sumByLoop([1,2,3])', sumByLoop([1, 2, 3]), 6);
    test('1. sumByReduce([1,2,3])', sumByReduce([1, 2, 3]), 6);
    test('1. sumByReduce([])', sumByReduce([]), 0);

    test('2. average([80,90,100])', average([80, 90, 100]), 90);
    test('2. average([1,2])', average([1, 2]), 1.5);
    test('2. average([])', average([]), 0);

    test('3. boost([80,90])', boost([80, 90]), [85, 95]);
    test('3. boost 不改原数组', (function() {
        const a = [80, 90];
        boost(a);
        return a;
    })(), [80, 90]);

    test('4. passByLoop', passByLoop([88, 45, 92]), [88, 92]);
    test('4. passByFilter', passByFilter([88, 45, 92]), [88, 92]);

    test('5. topScore', topScore([88, 45, 92]), 92);
    test('5. topScore([7])', topScore([7]), 7);

    test('6. firstByLoop', firstByLoop([50, 70, 90], 60), 70);
    test('6. firstByLoop 找不到', firstByLoop([50], 60), -1);
    test('6. firstByFilter', firstByFilter([50, 70, 90], 60), 70);
    test('6. firstByFilter 找不到', firstByFilter([50], 60), -1);

    test('7. sortAsc([3,1,2])', sortAsc([3, 1, 2]), [1, 2, 3]);
    test('7. sortAsc([10,9,100,1])', sortAsc([10, 9, 100, 1]), [1, 9, 10, 100]);
    test('7. sortAsc 不改原数组', (function() {
        const a = [3, 1, 2];
        sortAsc(a);
        return a;
    })(), [3, 1, 2]);

    test('8. unique', unique([3, 1, 3, 2, 1]), [3, 1, 2]);

    test('9. countWords', countWords(['a', 'b', 'a', 'c', 'a']), { a: 3, b: 1, c: 1 });

    const students = [
        { name: '小明', score: 88 },
        { name: '小红', score: 45 },
        { name: '小刚', score: 92 },
        { name: '小丽', score: 58 },
        { name: '小美', score: 76 }
    ];
    test('10. topStudents(students, 2)', topStudents(students, 2), ['小刚', '小明']);
    test('10. topStudents(students, 3)', topStudents(students, 3), ['小刚', '小明', '小美']);

    console.groupEnd();

    console.log(`%c第 3 课：${passed} / ${total}`,
        `font-size:16px;font-weight:bold;color:${passed === total ? '#2e7d32' : '#ef6c00'}`);
})();