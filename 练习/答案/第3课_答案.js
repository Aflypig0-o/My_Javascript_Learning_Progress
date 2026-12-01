/* ============================================================
 * 第 3 课 参考答案
 *
 * 注意：凡是要求「两个都写」的题，我把手搓版和内置版都留着，
 * 自己对照着看，这是这一课的全部意义。
 * ============================================================ */


/* 1. 求和 —— 两版 */
function sumByLoop(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

function sumByReduce(arr) {
  return arr.reduce((acc, n) => acc + n, 0);
}
/*
 * 两个函数干的是同一件事。区别：
 *   sumByLoop   你自己管理 total 和 i
 *   sumByReduce 只是把"累加"这件事说出来，循环被藏进 reduce 里
 *
 * 为什么 reduce 要传 0 作为初始值？
 *   不传的话，第一次 acc = arr[0]，n 从 arr[1] 开始。
 *   空数组不传初始值会直接抛错：Reduce of empty array with no initial value
 *   所以养成习惯：永远传初始值。
 */


/* 2. 平均分 */
function average(scores) {
  if (scores.length === 0) return 0;      // 先挡掉空数组，避免 0/0 = NaN
  const total = scores.reduce((acc, n) => acc + n, 0);
  return total / scores.length;
}


/* 3. +5 分 */
function boost(scores) {
  return scores.map(s => s + 5);
  // map 天生就返回新数组，所以原数组不会被改 —— 这就是它比手搓安全的地方
}


/* 4. 及格 —— 两版 */
function passByLoop(scores) {
  const out = [];
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] >= 60) {
      out.push(scores[i]);
    }
  }
  return out;
}

function passByFilter(scores) {
  return scores.filter(s => s >= 60);
}
/*
 * 对照着看：
 *   for 里的 if (条件) out.push(x)
 *   就是 filter(x => 条件)
 * 一个字的差别都没有，只是把"循环 + 判断 + push"打包成了一个词。
 */


/* 5. 最高分 */
function topScore(scores) {
  return Math.max(...scores);
}
/*
 * ... 是展开运算符，把 [88,45,92] 拆成 Math.max(88, 45, 92)
 * 相当于 C 里"把数组和长度一起传进函数"。
 *
 * 不用 Math.max 的手写版（顺便对比一下 reduce 版）：
 *   return scores.reduce((max, n) => n > max ? n : max, scores[0]);
 */


/* 6. 找第一个达标 —— 两版 */
function firstByLoop(scores, min) {
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] >= min) {
      return scores[i];        // 直接 return 就等于 break
    }
  }
  return -1;
}

function firstByFilter(scores, min) {
  const found = scores.find(s => s >= min);
  return found === undefined ? -1 : found;
}
/*
 * 坑：find 找不到返回 undefined，不是 -1。
 * 直接 return scores.find(...) 的话，找不到那题的答案会是 undefined。
 *
 * 顺便：如果题目要的是"下标"而不是"值"，用 findIndex（找不到才是 -1）。
 */


/* 7. 升序排序，不改原数组 */
function sortAsc(arr) {
  return [...arr].sort((a, b) => a - b);
}
/*
 * 三件事：
 *   1. [...arr] 先复制一份 —— 因为 sort 会直接改原数组
 *   2. 必须传比较函数，否则按字符串排序：[10, 9, 100, 1] → [1, 10, 100, 9]
 *   3. a - b 是升序，b - a 是降序
 */


/* 8. 去重 */
function unique(arr) {
  return [...new Set(arr)];
}
/*
 * Set 是"不会重复的集合"，重复的自动被扔掉，而且保留第一次出现的顺序。
 * C 里你要么先排序再去重（O(n log n)），要么写哈希表（要自己 malloc + 处理冲突）。
 * 这里一行。
 *
 * 想看看 Set 长什么样，在 Console 里敲：
 *   new Set([3, 1, 3])
 */


/* 9. 统计单词次数 */
function countWords(words) {
  return words.reduce((acc, w) => {
    acc[w] = (acc[w] || 0) + 1;
    return acc;
  }, {});
}
/*
 * acc[w] || 0 的意思是：
 *   第一次见这个词，acc[w] 是 undefined，undefined || 0 得到 0，于是变成 1
 *   第二次见，acc[w] 是 1，1 || 0 还是 1，于是变成 2
 *
 * 这一行就是 C 里哈希表计数的全部逻辑。慢慢体会。
 */


/* 10. 综合：前 n 名 */
function topStudents(students, n) {
  return [...students]
    .filter(s => s.score >= 60)                 // ① 去掉不及格
    .sort((a, b) => b.score - a.score)          // ② 分数从高到低
    .slice(0, n)                                // ③ 取前 n 个
    .map(s => s.name);                          // ④ 只要名字
}
/*
 * 四个步骤，一行一步，从做到右读就是"先……再……再……"。
 * 这就是链式调用最舒服的地方：改需求的时候，加一行删一行就行。
 *
 * 注意 [...students] 是为了不把传进来的数组排序掉
 * （sort 会改原数组，这个是第 3 课最容易忘的坑）。
 */


/* ------------------------------------------------------------
 * 这一课最该记住的 5 句话
 *
 * 1. map/filter/reduce 就是 for 循环的常用组合，起了个名字而已
 * 2. map 返新数组（长度不变），filter 返新数组（长度可能变），sort 改原数组
 * 3. reduce 永远传初始值
 * 4. sort 一定要传比较函数，否则按字符串排
 * 5. 逻辑复杂就退回 for 循环，可读性比"高级写法"重要
 * ------------------------------------------------------------ */
