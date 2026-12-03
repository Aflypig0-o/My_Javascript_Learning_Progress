/* ============================================================
 * 第 5 课 习题：this、原型链、class（10 题）
 *
 * 打开 第5课_this原型class.html，按 F12，把 ❌ 变成 ✅。
 * 卡超过 15 分钟看 答案\第5课_答案.js，看完关掉自己重写。
 * ============================================================ */


/* ------------------------------------------------------------
 * 1. this 的四种绑定 —— 判断题
 *
 *    下面有四个函数，用不同的方式调用。
 *    你的任务：把每个调用改成能得出期望结果的写法。
 *
 *    （这题没有固定的"唯一答案"，自测只检查期望值，
 *      你可以用 call、bind、改成箭头函数 —— 任选，但要知道为什么）
 * ------------------------------------------------------------ */
const 用户 = { name: '小明', age: 18 };

// 1.1 这个函数要能返回 "我叫 小明"
function sayName() {
    return '我叫 ' + this.name;
}
function q1() {
    // 修改下面这一行，让 it 等于 '我叫 小明'
    const it = sayName();
    return it;
}

// 1.2 这个函数要被调用后让 用户.city 被设置上
function setCity(city) {
    this.city = city;
}
function q2() {
    // 修改下面这一行，让 用户.city === '北京'，且函数返回 用户
    setCity('北京');
    return 用户;
}

// 1.3 把方法传出去会丢 this。修好它，让 q3() 返回 1
function q3() {
    const 计数器 = {
        count: 0,
        inc: function () { this.count++; return this.count; }
    };
    const 拿走 = 计数器.inc;        // ← 这里丢了 this
    // 只改这一行：让 拿走 调完之后返回 1，并且 计数器.count 变成 1
    拿走();
    return 计数器.count;
}


/* ------------------------------------------------------------
 * 2. 构造一个简单的"类"（老写法：函数 + prototype）
 *
 *    function Point(x, y) {...}
 *    Point.prototype.distanceTo = function (other) {...}
 *
 *    new Point(0, 0).distanceTo(new Point(3, 4)) → 5
 *
 *    要求：必须用 prototype 挂方法，不能挂在 this 上。
 *          （自测会检查：两个实例的 distanceTo 是不是同一个函数）
 * ------------------------------------------------------------ */
function Point(x, y) {
    // 在这里写
}


/* ------------------------------------------------------------
 * 3. 方法共享的证明
 *
 *    这题不用写新函数。自测会检查：
 *      const a = new Point(0,0); const b = new Point(1,1);
 *      a.distanceTo === b.distanceTo   → 应该是 true
 *
 *    如果你把 distanceTo 挂在了 this 上（每个实例一份），这里就 ❌。
 *    想一想：1000 个点，两种写法分别占多少份函数？
 * ------------------------------------------------------------ */


/* ------------------------------------------------------------
 * 4. class 版本：把第 2 题改写成 class
 *
 *    class Point2 { constructor(x, y) {...}  distanceTo(other) {...} }
 *
 *    要求：行为和第 2 题完全一样。
 *          自测会验证 new Point2(0,0).distanceTo(new Point2(3,4)) === 5
 * ------------------------------------------------------------ */
class Point2 {
    // 在这里写
}


/* ------------------------------------------------------------
 * 5. 继承（class 版）：把你在 C 里的 Animal / Dog 搬过来
 *
 *    class Animal { constructor(name) { this.name = name; } speak() { return name + ' 发出了声音' } }
 *    class Dog extends Animal { ... }
 *
 *    要求：
 *      new Dog('旺财').speak() → '旺财 汪汪叫'        ← 覆盖父类方法
 *      new Dog('旺财').sound() → '旺财 发出了声音'      ← 能调到父类方法（用 super）
 *      new Dog('旺财') instanceof Animal → true
 *
 *    注意：父类只有 speak() 一个方法。sound() 要你自己在 Dog 里加，
 *    内容就是用 super 去调父类的 speak()。
 *
 *    这就是你 C 里"结构体嵌函数指针 + 强转"的等价物。
 * ------------------------------------------------------------ */
class Animal {
    constructor(name) {
        this.name = name;
    }
    speak() {
        return this.name + ' 发出了声音';
    }
}

class Dog extends Animal {
    // 在这里写：speak() 和 sound()，还有 constructor
}


/* ------------------------------------------------------------
 * 6. 用 prototype 实现继承（老写法）
 *
 *    和上一题同样的效果，但不许用 class。
 *    要求：
 *      function Animal2(name) {...}
 *      Animal2.prototype.speak = function () {...}
 *      function Dog2(name) {...}   ← 里面要调用 Animal2 初始化 this
 *      Dog2.prototype = Object.create(Animal2.prototype)
 *      Dog2.prototype.constructor = Dog2
 *
 *      new Dog2('小黑').speak() → '小黑 汪汪叫（来自父类）'
 *      new Dog2('小黑').name → '小黑'
 * ------------------------------------------------------------ */
function Animal2(name) {
    // 在这里写
}

function Dog2(name) {
    // 在这里写
}


/* ------------------------------------------------------------
 * 7. 让方法"记住"自己属于谁（bind 的实战）
 *
 *    有一个对象带计时器：
 *      const timer = createTimer();
 *      timer.start();
 *      之后外部拿到 timer.stop，直接调用 stop()，也要能停掉计时。
 *
 *    要求：createTimer 里 return 出来的对象，它的 start / stop
 *          即使被单独赋给变量再调用，也不能丢 this。
 *
 *    验证：自测会这样用 ——
 *      const t = createTimer();
 *      const separateStop = t.stop;
 *      separateStop();   // 不会报错
 *
 *    提示：在 return 的时候每个方法都 .bind(this)，或者用箭头函数。
 * ------------------------------------------------------------ */
function createTimer() {
    // 在这里写
    // 要求返回的对象的接口：
    //   start()               启动，把 this.running 设为 true，返回 '启动'
    //   stop()                停止，把 this.running 设为 false，返回 '停止'
    //   isRunning()           返回 this.running 的布尔值
}


/* ------------------------------------------------------------
 * 8. getter / setter：把字段改造成可控的属性
 *
 *    class 版：
 *      const u = new User('小明', 18);
 *      u.name → '小明'
 *      u.age = 25      → 正常设置
 *      u.age = -5      → 设置失败，保持原值（或者抛错）—— 自己选一种
 *      u.age → 25
 *      u.greeting → '你好，小明'     ← 这是 getter，不是方法调用
 *
 *    要求：年龄必须限制在 0～150，超范围就不接受。
 * ------------------------------------------------------------ */
class User {
    // 在这里写
}


/* ------------------------------------------------------------
 * 9. 原型链查询：把"往哪找"说清楚
 *
 *    这题不写业务代码，实现一个函数 describeChain 描述查找过程：
 *
 *      describeChain(new Dog('旺财'), 'speak')
 *      → 找到：返回 '找到了'
 *      describeChain(new Dog('旺财'), '不存在的名字')
 *      → 返回 '没找到'
 *
 *    要求：必须用 while + Object.getPrototypeOf 手工沿着链走，
 *         不能用 `'x' in obj` 一把梭（那样就没什么学的了）。
 *         提示：链的尽头是 Object.prototype，它的原型是 null。
 * ------------------------------------------------------------ */
function describeChain(obj, propName) {
    // 在这里写
}


/* ------------------------------------------------------------
 * 10. 综合：把第 4 课的闭包和第 5 课的 this 合起来
 *
 *     计数器工厂 + 方法丢失 this 的修复
 *
 *     function createCounter() 返回一个对象：
 *       counts()      → 当前数值
 *       inc()         → 加 1，返回新值
 *       incMany(n)    → 一次加 n，返回新值
 *       reset()       → 归零，返回 0
 *
 *     并且：把 inc 单独拿出来（const f = c.inc）再调用，也要正常工作。
 *     数值必须存在闭包里（c.value 应该是 undefined）。
 *
 *     自测会检查上面每一条，包括单独拿出来调用那一条。
 * ------------------------------------------------------------ */
function createCounter() {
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

    function safe(name, fn, 期望) {
        let v;
        try { v = fn(); } catch (e) { v = '<报错：' + e.message + '>'; }
        test(name, v, 期望);
    }

    console.group('%c第 5 课 自测', 'font-size:15px;font-weight:bold');

    /* --- 1. this 四种绑定 --- */
    safe('1.1 q1() 返回 我叫 小明', q1, '我叫 小明');
    safe('1.2 q2() 设置了 用户.city', q2, { name: '小明', age: 18, city: '北京' });
    safe('1.3 q3() 返回 1', q3, 1);

    /* --- 2/3. Point --- */
    const a1 = new Point(0, 0);
    const a2 = new Point(3, 4);
    safe('2. distanceTo(3,4) 从原点', () => a1.distanceTo(a2), 5);
    safe('2. 另一个方向也是 5', () => a2.distanceTo(a1), 5);
    safe('3. 两个实例共用同一个方法', () => a1.distanceTo === a2.distanceTo, true);
    safe('3. 方法不在实例自身上', () => Object.prototype.hasOwnProperty.call(a1, 'distanceTo'), false);

    /* --- 4. class 版 --- */
    const b1 = new Point2(0, 0);
    const b2 = new Point2(3, 4);
    safe('4. class 版 distanceTo', () => b1.distanceTo(b2), 5);
    safe('4. class 版方法也共享', () => b1.distanceTo === b2.distanceTo, true);

    /* --- 5. class 继承 --- */
    const wc = new Dog('旺财');
    safe('5. speak 被覆盖', () => wc.speak(), '旺财 汪汪叫');
    safe('5. sound 走父类', () => wc.sound(), '旺财 发出了声音');
    safe('5. instanceof Animal', () => wc instanceof Animal, true);
    safe('5. name 正确', () => wc.name, '旺财');

    /* --- 6. 老写法继承 --- */
    const xh = new Dog2('小黑');
    safe('6. 老写法 speak', () => xh.speak(), '小黑 汪汪叫（来自父类）');
    safe('6. 老写法 name', () => xh.name, '小黑');
    safe('6. 老写法 instanceof', () => xh instanceof Animal2, true);

    /* --- 7. bind 修复 this --- */
    let timer;
    try { timer = createTimer(); } catch (e) { timer = null; }
    if (timer) {
        safe('7. start() 返回启动', () => timer.start(), '启动');
        safe('7. isRunning 是 true', () => timer.isRunning(), true);
        safe('7. 方法单独拿出来调用不报错', () => {
            const separateStop = timer.stop;
            return separateStop();
        }, '停止');
        safe('7. 停止后 isRunning 是 false', () => timer.isRunning(), false);
    } else {
        safe('7. createTimer 能调用', () => '未实现', '可调用');
    }

    /* --- 8. getter / setter --- */
    let u;
    try { u = new User('小明', 18); } catch (e) { u = null; }
    if (u) {
        safe('8. name', () => u.name, '小明');
        safe('8. age 初值', () => u.age, 18);
        safe('8. 合法年龄可设', () => { u.age = 25; return u.age; }, 25);
        safe('8. 负数年龄被拒绝', () => { u.age = -5; return u.age; }, 25);
        safe('8. 超过 150 被拒绝', () => { u.age = 999; return u.age; }, 25);
        safe('8. greeting 是 getter', () => u.greeting, '你好，小明');
    } else {
        safe('8. User 能实例化', () => '未实现', '可实例化');
    }

    /* --- 9. 原型链查询 --- */
    safe('9. speak 能找到', () => describeChain(new Dog('旺财'), 'speak'), '找到了');
    safe('9. name 能找到', () => describeChain(new Dog('旺财'), 'name'), '找到了');
    safe('9. 不存在的名字找不到', () => describeChain(new Dog('旺财'), '不存在的名字'), '没找到');
    safe('9. 链尽头是 Object.prototype', () => describeChain({}, 'toString'), '找到了');

    /* --- 10. 综合 --- */
    let c;
    try { c = createCounter(); } catch (e) { c = null; }
    if (c) {
        safe('10. 初始 0', () => c.counts(), 0);
        safe('10. inc() 返回 1', () => c.inc(), 1);
        safe('10. inc() 返回 2', () => c.inc(), 2);
        safe('10. incMany(10) 返回 12', () => c.incMany(10), 12);
        safe('10. 单独拿出来调用也对', () => {
            const f = c.inc;
            return f();
        }, 13);
        safe('10. reset() 返回 0', () => c.reset(), 0);
        safe('10. 重新数从 1 开始', () => c.inc(), 1);
        safe('10. c.value 拿不到（在闭包里）', () => c.value, undefined);
        safe('10. 两个计数器独立', () => {
            const c2 = createCounter();
            return c2.counts();
        }, 0);
    } else {
        safe('10. createCounter 能调用', () => '未实现', '可调用');
    }

    console.groupEnd();

    console.log(`%c第 5 课：${passed} / ${total}`,
        `font-size:16px;font-weight:bold;color:${passed === total ? '#2e7d32' : '#ef6c00'}`);
})();
