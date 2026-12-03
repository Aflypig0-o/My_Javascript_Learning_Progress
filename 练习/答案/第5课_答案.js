/* ============================================================
 * 第 5 课 参考答案
 *
 * 每题下面那段注释是推理过程，比代码值钱。
 * ============================================================ */


/* ------------------------------------------------------------
 * 1. this 的四种绑定
 * ------------------------------------------------------------ */

const 用户 = { name: '小明', age: 18 };

function sayName() {
  return '我叫 ' + this.name;
}

// 1.1 三种写法都行，任选一种
function q1() {
  // 写法 A：call
  return sayName.call(用户);
  // 写法 B：bind（_注意 bind 返回的是新函数，要再调一次_）
  //   return sayName.bind(用户)();
  // 写法 C：把 sayName 挂到 用户 上（隐式绑定）
  //   用户.sayName = sayName; const r = 用户.sayName(); delete 用户.sayName; return r;
}

function setCity(city) {
  this.city = city;
}

// 1.2
function q2() {
  setCity.call(用户, '北京');
  return 用户;
  // 原始写法 setCity('北京') 里，this 是 window，于是设置了 window.city。
  // 这就是默认绑定的典型事故：代码看起来没问题，结果悄悄写在全局上。
}

// 1.3
function q3() {
  const 计数器 = {
    count: 0,
    inc: function () { this.count++; return this.count; }
  };
  const 拿走 = 计数器.inc.bind(计数器);   // ← 只改了这一行
  拿走();
  return 计数器.count;
  // 另一种改法是 拿走() 改成 计数器.inc()。
  // 但题目说"方法被传出去"，所以 bind 才是正解。
}


/* ------------------------------------------------------------
 * 2. Point（prototype 老写法）
 * ------------------------------------------------------------ */
function Point(x, y) {
  this.x = x;
  this.y = y;
}

Point.prototype.distanceTo = function (other) {
  const dx = this.x - other.x;
  const dy = this.y - other.y;
  return Math.sqrt(dx * dx + dy * dy);
};

/*
 * 为什么 distanceTo 挂在 prototype 上？
 *   挂在 prototype 上：所有 Point 实例共用这一个函数（内存里 1 份）
 *   挂在 this 上：每 new 一个点就复制一份函数（1000 个点 = 1000 份）
 * 自测第 3 题会检查 a.distanceTo === b.distanceTo。
 */


/* ------------------------------------------------------------
 * 3. 方法共享（不需要代码，见上一题的注释）
 * ------------------------------------------------------------ */


/* ------------------------------------------------------------
 * 4. class 版 Point2
 * ------------------------------------------------------------ */
class Point2 {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  distanceTo(other) {
    return Math.hypot(this.x - other.x, this.y - other.y);
  }
}

/*
 * class 里的方法自动挂在 prototype 上 —— 和第 2 题是同一件事。
 * class 只是把「构造函数 + prototype 赋值」打包成一种更好看的写法。
 *
 * Math.hypot(3,4) === 5，比 Math.sqrt(a*a+b*b) 更不容易溢出，
 * 也顺便让你认识一个新内置函数。
 */


/* ------------------------------------------------------------
 * 5. class 继承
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
  constructor(name) {
    super(name);              // ← 必须先调 super，才能用 this
  }
  speak() {
    return this.name + ' 汪汪叫';
  }
  sound() {
    return super.speak();     // ← 调父类同名方法
  }
}

/*
 * 三条规矩：
 *   1. 子类有 constructor 时，第一行必须是 super(...)
 *   2. super 在 constructor 里 = 父类构造函数
 *   3. super 在方法里 = 父级原型对象上的同名方法
 *
 * 对照你的 C：
 *   struct Dog { struct Animal base; ... };
 *   Dog_init() 里做 Animal_init(&dog->base);
 *   speak → 先看 Dog 的，没有再往 base 找，那就是 super 的效果。
 */


/* ------------------------------------------------------------
 * 6. 老写法继承
 * ------------------------------------------------------------ */
function Animal2(name) {
  this.name = name;
}

Animal2.prototype.speak = function () {
  return this.name + ' 汪汪叫（来自父类）';
};

function Dog2(name) {
  Animal2.call(this, name);      // ← 初始化父类部分（相当于 base）
}

Dog2.prototype = Object.create(Animal2.prototype);   // ← 接上原型链
Dog2.prototype.constructor = Dog2;                   // ← 修正 constructor

/*
 * 这三行就是 class Dog2 extends Animal2 的展开。
 *
 * 常见错误：写成 Dog2.prototype = Animal2.prototype
 *   —— 那就不是继承，是两个类共用同一份原型，改 Dog2 会改到 Animal2。
 *   Object.create 才是"新造一个对象，它的原型指向 Animal2.prototype"。
 *
 * Object.create(proto) 在做的事，在 C 里就是：
 *   让新结构体的第一个成员是 base，靠内存布局往上找。
 * JS 不用靠布局，有个明确的指针 __proto__。
 */


/* ------------------------------------------------------------
 * 7. bind 修复 this
 * ------------------------------------------------------------ */
function createTimer() {
  const self = {
    running: false,
    start() {
      self.running = true;
      return '启动';
    },
    stop() {
      self.running = false;
      return '停止';
    },
    isRunning() {
      return self.running;
    }
  };
  return self;
}

// 另一种写法（更"标准"的 bind 演示）：
function createTimerWithBind() {
  const obj = {
    running: false,
    start() { this.running = true; return '启动'; },
    stop() { this.running = false; return '停止'; },
    isRunning() { return this.running; }
  };
  obj.start = obj.start.bind(obj);
  obj.stop = obj.stop.bind(obj);
  obj.isRunning = obj.isRunning.bind(obj);
  return obj;
}

/*
 * 第一种写法为什么也行？
 *   因为 start/stop 里的 this 根本没用到 —— 用的是闭包变量 self。
 *   self 是闭包保留的，不管怎么调都正确。
 *   这也是第 4 课和第 5 课的结合点：闭包可以完全绕开 this。
 *
 * 第二种写法是 bind 的正统用法。
 * 真实项目里两种都会见到，读代码时先看方法体里用的是 this 还是闭包变量。
 */


/* ------------------------------------------------------------
 * 8. getter / setter
 * ------------------------------------------------------------ */
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;          // ← 走 setter，会被校验
  }
  get age() {
    return this._age;
  }
  set age(v) {
    if (typeof v !== 'number' || Number.isNaN(v)) return;   // 不是数字就不接受
    if (v < 0 || v > 150) return;                            // 超范围不接受
    this._age = v;
  }
  get greeting() {
    return '你好，' + this.name;
  }
}

/*
 * 为什么要存成 this._age 而不是 this.age？
 *   因为 get age / set age 就叫 age，如果里面再写 this.age，
 *   就形成了无限递归：setter 里再调用 setter，栈溢出。
 *   所以真实字段用 _age（下划线是"内部用"的约定），
 *   对外暴露的名字是 age。
 *
 * 这跟你在 C 里对比：
 *   方法公开 + 字段藏起来，就是第 4 课 createAccount 的思路。
 *   JS 用 getter/setter 把它做得更自然：外部读 u.age 看起来像读字段，
 *   实际上是走了你写的函数。
 *
 * 注意 constructor 里写 this.age = age 会走 setter ——
 * 这是好事，构造时也受校验保护。
 */


/* ------------------------------------------------------------
 * 9. 原型链查询
 * ------------------------------------------------------------ */
function describeChain(obj, propName) {
  let cur = obj;
  while (cur !== null) {
    if (Object.prototype.hasOwnProperty.call(cur, propName)) return '找到了';
    cur = Object.getPrototypeOf(cur);
  }
  return '没找到';
}

/*
 * 要点：
 *   1. 用 hasOwnProperty 检查"是不是自己身上的"，不用 `propName in cur`
 *      —— in 会把整条链也算进去，那就不是逐层走了。
 *   2. Object.getPrototypeOf 是标准写法，__proto__ 是历史遗留（不推荐在代码里用）。
 *   3. 链的尽头：Object.prototype 的原型是 null，循环靠这个终止。
 *
 * 读完这个函数，你就真的"看见"原型链了 ——
 * 它和你在 C 里手写的链表遍历完全是一个结构。
 */


/* ------------------------------------------------------------
 * 10. 综合：闭包 + this
 * ------------------------------------------------------------ */
function createCounter() {
  let value = 0;                        // ← 数值藏在闭包里

  const obj = {
    counts() { return value; },
    inc() { return ++value; },
    incMany(n) { value += n; return value; },
    reset() { value = 0; return value; }
  };

  // 每个方法都 bind 到 obj，这样单独拿出来调用也不会丢 this
  Object.keys(obj).forEach(function (k) {
    obj[k] = obj[k].bind(obj);
  });
  return obj;
}

/*
 * 这题把第 4 课和第 5 课接起来：
 *   - 数值 value 在闭包里 → 外部 c.value 是 undefined，改不了
 *   - 方法用 bind 焊死 → const f = c.inc 拿走之后照样能用
 *
 * 真实项目里（比如第 6 周的项目①）这种"闭包管数据、bind 管方法"的
 * 写法非常常见，比在全局变量里挂状态安全得多。
 *
 * 你会发现：越往后学，闭包 + this + 原型链就越是一体的东西。
 */


/* ============================================================
 *  怎么用这份答案
 * ============================================================
 *
 * 第 1、7、10 题是 this 的三个方向：绑定规则、丢失修复、与闭包结合。
 * 第 3、6、9 题是原型链的三个方向：共享、继承、查找。
 * 两组都会了，第 5 课就算通了。
 *
 * 下一站：第 6 课 现代语法（解构 / 展开 / ?. / ?? / Map / Set）。
 * 那课会把你现有代码里 4 处手写的东西各消掉一半。
 * ============================================================ */
