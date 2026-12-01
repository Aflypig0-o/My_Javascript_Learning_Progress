/* ============================================================
 * 第 3 课 讲义：数组工具箱
 *
 * 这一课专门治「C 手搓惯了，看见 map/filter 不敢用」。
 *
 * 每一段都是「你 C 里怎么写」和「JS 里怎么写」并排。
 * 读完你会发现：内置方法不是魔法，就是把你那个 for 循环起了个名字。
 *
 * 打开 第3课_数组工具箱.html，按 F12 看 Console。
 * ============================================================ */

console.group('%c0. 为什么会有这些方法', 'font-size:15px;color:#1565c0;font-weight:bold');
console.log('你在 C 里处理数组，永远是这三个动作的组合：');
console.log('    ① 遍历        for (i = 0; i < n; i++)');
console.log('    ② 判断        if (arr[i] > 60)');
console.log('    ③ 往新数组放  result[k++] = arr[i];');
console.log('');
console.log('JS 把最常见的几种组合起了名字，做成方法。所以：');
console.log('    map    = ① + ③        （每个都变一下，放新数组）');
console.log('    filter = ① + ② + ③    （挑出满足条件的，放新数组）');
console.log('    reduce = ① + 累加器    （把整个数组压成一个值）');
console.log('    find   = ① + ②         （找到第一个就停）');
console.log('%c你手搓的代码和这些方法，功能完全一样。区别只是"谁写循环"。',
            'color:#ef6c00;font-weight:bold');
console.groupEnd();


console.group('%c1. 一张对照表', 'font-size:15px;color:#1565c0;font-weight:bold');

const arr = [3, 1, 4, 1, 5];

console.log('想做的事            C 里                        JS 里');
console.log('-----------------   ------------------------   -------------------------');
console.log('求和                for + sum += a[i]          arr.reduce((a,b) => a+b, 0)');
console.log('每个元素 +1          for + 新数组                arr.map(n => n + 1)');
console.log('挑出 > 2 的          for + if + 新数组           arr.filter(n => n > 2)');
console.log('有没有 > 10 的       for + flag                 arr.some(n => n > 10)');
console.log('是不是都 > 0         for + flag                 arr.every(n => n > 0)');
console.log('找第一个 > 3 的      for + break                arr.find(n => n > 3)');
console.log('它的下标             for + break                arr.findIndex(n => n > 3)');
console.log('最大值               for + if                   Math.max(...arr)');
console.log('排序                 手写冒泡/快排               arr.sort((a,b) => a-b)');
console.log('去重                 手写哈希表                  [...new Set(arr)]');
console.log('拼接成字符串         手写 strcat                 arr.join(",")');
console.log('包含某个值            for + if                   arr.includes(4)');
console.log('');
console.log('现在这个 arr =', arr);
console.groupEnd();


console.group('%c2. reduce：求和', 'font-size:15px;color:#1565c0;font-weight:bold');

// C 版
function sumByLoop(a) {
  let total = 0;
  for (let i = 0; i < a.length; i++) {
    total += a[i];
  }
  return total;
}

// JS 版
const sumByReduce = a => a.reduce((acc, n) => acc + n, 0);

console.log('手搓  sumByLoop([1,2,3,4])   =', sumByLoop([1, 2, 3, 4]));
console.log('内置  sumByReduce([1,2,3,4]) =', sumByReduce([1, 2, 3, 4]));

console.log('---');
console.log('reduce 到底在干什么：');
console.log('  arr.reduce((acc, n) => acc + n, 0)');
console.log('  acc = 累加器（第一次等于你给的初始值 0）');
console.log('  n   = 当前元素');
console.log('  每次返回的新值，变成下一次的 acc');
console.log('');
[1, 2, 3, 4].reduce((acc, n) => {
  console.log(`  acc=${acc}  n=${n}  →  返回 ${acc + n}`);
  return acc + n;
}, 0);
console.log('%c把 reduce 想成：你那个 total 变量，被 JS 藏起来了。', 'color:#ef6c00');
console.groupEnd();


console.group('%c3. map：每个元素变一下', 'font-size:15px;color:#1565c0;font-weight:bold');

// C 版：每个乘 2
function doubleByLoop(a) {
  const out = [];
  for (let i = 0; i < a.length; i++) {
    out.push(a[i] * 2);
  }
  return out;
}
const doubleByMap = a => a.map(n => n * 2);

console.log('手搓  doubleByLoop([1,2,3]) =', doubleByLoop([1, 2, 3]));
console.log('内置  doubleByMap([1,2,3])  =', doubleByMap([1, 2, 3]));

console.log('---');
console.log('map 的三个关键点：');
console.log('  1. 返回的是新数组，原数组不变   ← C 里你要自己 malloc');
console.log('  2. 新数组长度一定和原数组一样');
console.log('  3. 回调里 return 什么，新数组里就是什么');

const people = [{ name: '小明', age: 18 }, { name: '小红', age: 20 }];
console.log('对象数组也能 map：', people.map(p => p.name));
console.log('还能顺便计算：', people.map(p => `${p.name}(${p.age})`));
console.groupEnd();


console.group('%c4. filter：挑出满足条件的', 'font-size:15px;color:#1565c0;font-weight:bold');

function failByLoop(scores) {
  const out = [];
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] < 60) out.push(scores[i]);
  }
  return out;
}
const failByFilter = scores => scores.filter(s => s < 60);

const scores = [88, 45, 92, 58, 73];
console.log('手搓  failByLoop  =', failByLoop(scores));
console.log('内置  failByFilter =', failByFilter(scores));

console.log('---');
console.log('filter 和 map 的区别：');
console.log('  map    长度不变，值变');
console.log('  filter 长度可能变，值不变');
console.log('回调返回 true 就留下，false 就扔掉。');
console.log('对象也能筛：', people.filter(p => p.age >= 20));
console.groupEnd();


console.group('%c5. find / some / every / includes', 'font-size:15px;color:#1565c0;font-weight:bold');

const n2 = [3, 9, 2, 7];
console.log('n2 =', n2);
console.log('find     第一个 > 5 的     →', n2.find(n => n > 5));       // 9
console.log('findIndex 它的下标          →', n2.findIndex(n => n > 5));  // 1
console.log('some     有没有 > 8 的      →', n2.some(n => n > 8));       // true
console.log('every    是不是都 > 0       →', n2.every(n => n > 0));      // true
console.log('includes 包里有没有 7       →', n2.includes(7));            // true
console.log('indexOf  7 在哪             →', n2.indexOf(7));             // 3
console.log('---');
console.log('find 找到第一个就停（C 里的 break），找不到返回 undefined。');
console.log('some/every 返回 true/false，适合写 if 条件。');
console.groupEnd();


console.group('%c6. sort：有坑，重点看', 'font-size:15px;color:#1565c0;font-weight:bold');

const s1 = [10, 9, 100, 1];
console.log('原数组:', s1);

console.log('%c坑：不传比较函数，它按字符串排：', 'color:#c62828');
console.log('[10,9,100,1].sort() →', [10, 9, 100, 1].sort());
console.log('因为 "100" < "9" 是按字典序比字符的。');

console.log('---');
console.log('正确写法：传比较函数');
console.log('[10,9,100,1].sort((a,b) => a-b) →', [10, 9, 100, 1].sort((a, b) => a - b));
console.log('降序：', [10, 9, 100, 1].sort((a, b) => b - a));

console.log('---');
console.log('比较函数的含义：');
console.log('  返回负数  → a 排前面');
console.log('  返回正数  → b 排前面');
console.log('  返回 0    → 顺序不变');
console.log('%csort 会直接改原数组！（和 map/filter 不一样）', 'color:#ef6c00');
console.log('不想改原来那个就用 [...arr].sort(...) 先复制一份。');

console.log('---');
console.log('对象数组按字段排：');
console.log(people.slice().sort((a, b) => a.age - b.age));
console.groupEnd();


console.group('%c7. 常用小工具', 'font-size:15px;color:#1565c0;font-weight:bold');

const w = ['你', '好', '啊'];
console.log('join 拼字符串:  w.join("")   =', w.join(''));
console.log('              w.join("-")  =', w.join('-'));
console.log("split 拆字符串: 'a,b,c'.split(',') =", 'a,b,c'.split(','));
console.log('');
console.log('slice 取一段（不改原数组）: [1,2,3,4,5].slice(1,3) =', [1, 2, 3, 4, 5].slice(1, 3));
console.log('                            [1,2,3,4,5].slice(-2)  =', [1, 2, 3, 4, 5].slice(-2));
console.log('concat 合并:', [1, 2].concat([3, 4]), ' 或用展开:', [...[1, 2], ...[3, 4]]);
console.log('');
console.log('Math.max 求最大值要用展开运算符 ...：');
console.log('  Math.max(3, 9, 2)     =', Math.max(3, 9, 2));
console.log('  Math.max(...[3,9,2])  =', Math.max(...[3, 9, 2]));
console.log('%c  ...arr 的意思是"把数组拆成一个个参数"，相当于 C 里把数组和长度一起传。',
            'color:#ef6c00');
console.log('');
console.log('去重（一行）：', [...new Set([1, 2, 2, 3, 3, 3])]);
console.log('Set 就是"不重复的集合"，C 里你要自己写哈希表。');
console.groupEnd();


console.group('%c8. 链式调用：流水线', 'font-size:15px;color:#1565c0;font-weight:bold');

const students = [
  { name: '小明', score: 88 },
  { name: '小红', score: 45 },
  { name: '小刚', score: 92 },
  { name: '小丽', score: 58 }
];

console.log('需求：找出及格的，按分数从高到低，输出名字');
console.log('');
console.log('C 里要写：for 遍历 → if 判断 → 存进新数组 → 写排序 → 再 for 一遍取名字');
console.log('');
console.log('JS 一行：');
const result = students
  .filter(s => s.score >= 60)     // 要及格的
  .sort((a, b) => b.score - a.score)  // 从高到低
  .map(s => s.name);              // 只要名字

console.log('  students.filter(...).sort(...).map(...)');
console.log('  →', result);

console.log('---');
console.log('每一步的中间结果：');
console.log('  filter 之后:', students.filter(s => s.score >= 60));
console.log('  再 sort 之后:', [...students.filter(s => s.score >= 60)].sort((a, b) => b.score - a.score));
console.log('  再 map 之后: ', result);

console.log('---');
console.log('链式调用的读法：从左往右，一步接一步，像管道。');
console.log('%c注意：sort 会改数组，所以链里最好放在 [...].sort() 或者放最后。',
            'color:#ef6c00');
console.groupEnd();


console.group('%c9. 什么时候不该用', 'font-size:15px;color:#1565c0;font-weight:bold');
console.log('1. 需要提前 break：map/filter 不会停，find/some 才会。');
console.log('2. 需要同时看两个数组（i 和 j 并进）：还是写 for。');
console.log('3. 逻辑复杂到一行写不下：写 for 循环 + 注释，可读性更重要。');
console.log('4. 性能敏感的大数组：多次链式 = 多次遍历，合并成一次 for 会快。');
console.log('');
console.log('%c结论：内置方法是"常用组合的简写"，不是唯一写法。',
            'color:#2e7d32;font-weight:bold');
console.log('你先用手写 for 想清楚逻辑，再改写成 map/filter —— 这是最稳的学法。');
console.groupEnd();

console.group('%c10. 补充：从 5 条分支到 3 行（求最大值）', 'font-size:15px;color:#1565c0;font-weight:bold');

console.log('求 a、b、c 三个数的最大值，有两种完全不同的思路。');
console.log('');
console.log('%c思路一：枚举所有大小关系（等于手写一遍排序）', 'color:#c62828');
console.log('  3 个数有 6 种排列：abc acb bac bca cab cba');
console.log('  写成嵌套 if 就是要覆盖这些情况：');
console.log('');
console.log('    function max3(a, b, c) {');
console.log('      if (a > b) {');
console.log('        if (b > c) return a;      // a>b>c');
console.log('        else if (a > c) return a; // a>c>b');
console.log('        else return c;            // c>a>b');
console.log('      } else {');
console.log('        if (b < c) return c;      // c>b>=a');
console.log('        else return b;            // b>=c, b>=a');
console.log('      }');
console.log('    }');
console.log('');
console.log('  5 个 return、3 次比较。能写对，但每一行都要动脑子验证。');
console.log('  我替你测了：-3..3 的所有三元组共 343 组，包括大量相等的情况，全对。');
console.log('  写对了，但这办法的问题不在这 3 个数上 ——');
console.log('  10 个数有 362 万种排列，你写不出来。');
console.log('');
console.log('%c思路二：假设一个最优值，逐个挑战它', 'color:#2e7d32');
console.log('');
console.log('    function max3(a, b, c) {');
console.log('      let max = a;              // 先假设第一个最大');
console.log('      if (b > max) max = b;     // 有人更大就换人');
console.log('      if (c > max) max = c;');
console.log('      return max;');
console.log('    }');
console.log('');
console.log('  2 次比较，没有嵌套，没有分支枚举。10 个数就是加 8 行，100 个数加 98 行。');
console.log('');
console.log('%c为什么这一版不可能漏：它不需要知道谁排第几。', 'color:#ef6c00');
console.log('  不变量：「max 始终是已经看过的那些数里的最大值」。');
console.log('  每看一个新数，只做一件事：比它大就换。看完自然就知道了。');
console.log('  而思路一必须同时知道三者的全序关系 —— 那是在解决一个更难的问题。');
console.log('');
console.log('写成数组版就是一劳永逸：');
console.log('');
console.log('    function maxOf(arr) {');
console.log('      let max = arr[0];');
console.log('      for (const n of arr) if (n > max) max = n;');
console.log('      return max;');
console.log('    }');
console.log('    maxOf([3, 1, 4, 1, 5]) →', (function (arr) {
  let max = arr[0];
  for (const n of arr) if (n > max) max = n;
  return max;
})([3, 1, 4, 1, 5]));
console.log('');
console.log('%c什么时候"先排序"才是对的？', 'color:#1565c0;font-weight:bold');
console.log('  要最大值 / 最小值        → 累加器（O(n)，一趟）');
console.log('  要前 k 大 / 中位数       → 排序（要全序关系）');
console.log('  要按分数排名显示出来     → 排序');
console.log('  判断是否单调递增         → 排序反而是浪费，一趟比较相邻就行');
console.log('');
console.log('%c"太容易漏"的根治办法不是写得更小心，是让分支消失。', 'color:#2e7d32;font-weight:bold');
console.log('  当你发现自己在枚举情况（A>B 且 B>C 然后……），');
console.log('  先停一下，问：我真的需要知道全部顺序吗？');
console.groupEnd();

console.log('%c讲义结束。接下来做 第3课_习题.html。', 'font-size:14px;color:#2e7d32;font-weight:bold');
