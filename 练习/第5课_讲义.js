/* ============================================================
 * 第 5 课 讲义：this、原型链、class
 *
 * 这一课把你 C 里那套"结构体 + 函数指针"的写法搬到 JS 里。
 * 你在 C 里写过：
 *     struct Animal { void (*speak)(struct Animal*); };   // 手工虚函数表
 *     struct Dog { struct Animal base; char* name; };     // 首成员嵌入
 *     (struct Animal*)dog;                                // 靠强转拿回基类
 *
 * 那套东西在 JS 里叫「原型链」，而且一个字都不用强转。
 *
 * 打开 第5课_this原型class.html，按 F12 看 Console。
 * 注意：这个文件里故意不用 class 语法，先让你看懂底层，第 7 段再用 class 重写。
 * ============================================================ */


console.group('%c0. 先立规矩：不加 function 的 this 是定时炸弹', 'font-size:15px;color:#1565c0;font-weight:bold');
console.log('this 是 JS 里最容易出错的机制，没有之一。');
console.log('原因：this 不看你在哪写的，看你怎么调的。');
console.log('');
console.log('%c同一个函数，调用方式不同，this 就是不同的东西。', 'color:#c62828;font-weight:bold');
console.log('所以本课所有例子都会把 this 打印出来给你看，不要背规则，看现象。');
console.groupEnd();


console.group('%c1. this 的四种绑定（按"谁说了算"排序）', 'font-size:15px;color:#1565c0;font-weight:bold');

const 小明 = { name: '小明', age: 18 };

// 绑定 ①：隐式绑定 —— 看点是"点"左边是谁
小明.sayHi = function () {
    return '我叫 ' + this.name;
};
console.log('① 隐式绑定：小明.sayHi() →', 小明.sayHi());
console.log('   点号左边是 小明，所以 this 就是 小明。');
console.log('');

// 绑定 ②：显式绑定 —— call / apply / bind
function introduce(城市) {
    return this.name + ' 住在 ' + 城市;
}
console.log('② 显式绑定：introduce.call(小明, "北京") →', introduce.call(小明, '北京'));
console.log('   apply 一样，只是参数要用数组：', introduce.apply(小明, ['上海']));
const bound = introduce.bind(小明, '广州');
console.log('   bind 先"焊死" this，以后随便调：', bound());
console.log('%c   bind 在 C 里等于"提前把第一个参数填好"，语法上根本做不到。', 'color:#ef6c00');
console.log('');

// 绑定 ③：默认绑定 —— 裸调用
function bare() {
    return typeof this + ' / ' + (this === window);
}
console.log('③ 默认绑定：bare() →', bare());
console.log('   没有任何人"点"它，this 退化成全局对象 window。');
console.log('   如果开了严格模式 \'use strict\'，这里会是 undefined。');
console.log('%c   这是最容易出 bug 的地方：你以为 this 是对象，其实是 window。', 'color:#c62828;font-weight:bold');
console.log('');

// 绑定 ④：new 绑定 —— 构造函数的 this
function Person(name) {
    this.name = name;       // 这个 this 是 new 出来的那个新对象
}
const p = new Person('小红');
console.log('④ new 绑定：new Person("小红") →', p.name);
console.log('   new 干了三件事：造空对象 → 让 this 指向它 → 返回它。');
console.groupEnd();


console.group('%c2. 优先级：新 > 显式 > 隐式 > 默认', 'font-size:15px;color:#1565c0;font-weight:bold');
console.log('记住这个顺序，遇到复杂的 this 就按它推。');
console.log('  1. new 绑定最高');
console.log('  2. 其次 call/apply/bind');
console.log('  3. 再次 点号调用');
console.log('  4. 最后裸调用（window）');
console.log('');
console.log('例外：箭头函数不参与这套规则。箭头函数的 this 是「写的时候"外面那层"的 this」。');
console.log('     它一旦确定，bind/call 都改不了它。这一点第 3 段专门说。');
console.groupEnd();


console.group('%c3. 经典事故：把方法当变量传走，this 就丢了', 'font-size:15px;color:#1565c0;font-weight:bold');

const 计数器对象 = {
    count: 0,
    inc: function () {
        this.count++;
        return this.count;
    }
};

console.log('正常调用 计数器对象.inc() →', 计数器对象.inc());
console.log('');

const 拿走的方法 = 计数器对象.inc;      // ← 只是赋值，没有调用
console.log('const 拿走的方法 = 计数器对象.inc  之后：');
console.log('  拿走的方法() 会返回什么？先猜。');
try {
    console.log('  实际 →', 拿走的方法());
} catch (e) {
    console.log('  实际 → 报错：', e.message);
}
console.log('');
console.log('%c为什么？', 'color:#c62828;font-weight:bold');
console.log('  this 不是函数自带的属性，它是「调用那一刻」才决定的。');
console.log('  拿走方法之后，调用时没有"点号"，于是走默认绑定 —— this 成了 window。');
console.log('  然后 window.count++ 把全局的 count 改了，或者报 NaN。');
console.log('');
console.log('修法一：bind 焊死。');
const 安全版 = 计数器对象.inc.bind(计数器对象);
console.log('  安全版() →', 安全版());
console.log('%c修法二：用 getter 返回箭头函数（后面第 7 段 class 里常用）。', 'color:#2e7d32');
console.log('%c修法三：调用时 dot：计数器对象.inc()。别随便把方法赋给变量。', 'color:#2e7d32');
console.groupEnd();


console.group('%c4. 箭头函数：this 不跟着调用者跑', 'font-size:15px;color:#1565c0;font-weight:bold');

const 嵌套对象 = {
    name: '外层对象',
    normalMethod: function () {
        return '普通函数 this.name = ' + this.name;
    },
    arrowMethod: () => {
        // 箭头函数没有自己的 this，它用"写这行字时外面那一层"的 this。
        // 但在 <script> 顶层直接写箭头函数，外面那层就是全局作用域。
        return '箭头函数 this===全局？ ' + (this === window);
    },
    // 最常用的场景：在 setTimeout 里保住 this
    delayedGreet: function () {
        setTimeout(() => {
            console.log('%c  箭头函数救了 setTimeout：3 秒后 this.name = ' + this.name, 'color:#2e7d32');
        }, 3000);
    }
};

console.log('普通方法：', 嵌套对象.normalMethod());
console.log('箭头方法：', 嵌套对象.arrowMethod());
console.log('%c箭头函数没有自己的 this，它用的是"出生地那一层"的 this。', 'color:#ef6c00');
console.log('（这里的箭头函数写在 <script> 顶层，所以那一层就是 window）');
console.log('');
console.log('如果这个箭头函数写在 delayedGreet 里面呢？它的出生地就是 delayedGreet，');
console.log('于是 this 跟着 delayedGreet 的 this 走 —— 3 秒后仍然是那个对象。');
console.log('');
console.log('这是你在第 9 课写事件回调时最常用的写法：');
console.log('  按钮.addEventListener("click", () => { this.xxx })  → 能拿到外面的 this');
console.log('  按钮.addEventListener("click", function() { this.xxx }) → this 变成了那个 DOM 元素');
console.log('');
嵌套对象.delayedGreet();
console.groupEnd();


console.group('%c5. 原型链：把你在 C 里手工搭的虚函数表，交给语言', 'font-size:15px;color:#1565c0;font-weight:bold');

// 构造函数
function 动物(name) {
    this.name = name;
}
// 把方法挂到原型上（所有实例共用一份，不用每个实例复制一遍）
动物.prototype.speak = function () {
    return this.name + ' 发出了声音';
};
动物.prototype.kind = '动物';

const 猫 = new 动物('小猫');
console.log('猫.speak() →', 猫.speak());
console.log('猫.kind →', 猫.kind);
console.log('');
console.log('关键：猫 自己身上没有 speak 和 kind，它去哪找的？');
console.log('  → 猫.__proto__ === 动物.prototype  ← 这就是"原型链"的那一根线');
console.log('  猫上面找不到，就去 动物.prototype 上找。找不到再往上，一直找到 Object.prototype。');
console.log('');
console.log('%c这不就是你 C 里的"首成员嵌入 + 强转"吗：', 'color:#6a1b9a;font-weight:bold');
console.log('  C:  struct Dog { struct Animal base; };  → (struct Animal*)dog');
console.log('  JS: 没有任何嵌入、没有强转。引擎自动帮你沿着 __proto__ 往上找。');
console.log('');
console.log('为什么方法要放 prototype，而不是每个实例都挂一份？');
console.log('  放到 prototype：1000 个实例共用 1 份函数（省内存）');
console.log('  挂在 this 上：1000 个实例各自 1 份（浪费）');
console.log('%c你 C 里如果每个 struct 里都塞一份函数指针表，也是同样的浪费。', 'color:#ef6c00');
console.groupEnd();


console.group('%c6. 继承：原型链怎么"接上一代"', 'font-size:15px;color:#1565c0;font-weight:bold');

function 狗(name) {
    动物.call(this, name);        // ← 借父构造器给 this 初始化（相当于 C 里先初始化 base）
    this.legs = 4;
}
// 把 狗.prototype 的"上一代"接到 动物.prototype
狗.prototype = Object.create(动物.prototype);
狗.prototype.constructor = 狗;    // 修正，否则 constructor 会指回 动物

狗.prototype.fetch = function () {
    return this.name + ' 把球叼回来了';
};

const 旺财 = new 狗('旺财');
console.log('旺财是 name =', 旺财.name, '，legs =', 旺财.legs);
console.log('旺财.fetch() →', 旺财.fetch(), '（自己原型上的）');
console.log('旺财.speak() →', 旺财.speak(), '（从父原型链上找到的）');
console.log('');
console.log('%c这里做了三件事，你 C 里也都做过：', 'color:#6a1b9a');
console.log('  1. 动物.call(this, name)  ← 相当于初始化嵌进来的 base');
console.log('  2. Object.create(动物.prototype) ← 相当于把 base 那个指针接上');
console.log('  3. 狗.prototype.constructor = 狗  ← 相当于修 typedef');
console.log('%c这么啰嗦，所以 ES6 才发明了 class。', 'color:#c62828;font-weight:bold');
console.groupEnd();


console.group('%c7. class：不是新东西，是上面那堆的语法糖', 'font-size:15px;color:#1565c0;font-weight:bold');

class Animal {
    constructor(name) {
        this.name = name;
    }
    speak() {                       // ← 这个方法其实是挂在 Animal.prototype 上的
        return this.name + ' 发出了声音';
    }
    // getter：用属性语法调用方法
    get upperName() {
        return this.name.toUpperCase();
    }
}

class Dog extends Animal {
    constructor(name) {
        super(name);               // ← 就是上一段的 动物.call(this, name)
        this.legs = 4;
    }
    speak() {
        return super.speak() + '，汪汪！';   // ← 调用父类同名方法
    }
    fetch() {
        return this.name + ' 把球叼回来了';
    }
}

const 小黑 = new Dog('小黑');
console.log('new Dog("小黑").speak() →', 小黑.speak());
console.log('小黑.fetch() →', 小黑.fetch());
console.log('小黑.upperName（getter 当属性用）→', 小黑.upperName);
console.log('小黑 instanceof Animal →', 小黑 instanceof Animal);
console.log('');
console.log('%c你在 Java 里天天写这些东西：class / extends / super / getter。', 'color:#6a1b9a');
console.log('  这就是第 5 课和 Java 的重叠区 —— 学完这课，Java 第 2 关会顺很多。');
console.log('');
console.log('和 Java 不一样的地方（提前记下来）：');
console.log('  Java：一个类里的字段必须在编译期声明好，类型固定。');
console.log('  JS  ：小黑.size = "大";  随时能加字段，没人拦你。');
console.log('        小黑 instanceof Animal 也不会因为加了字段而变。');
console.groupEnd();


console.group('%c8. 自检：能不能不看代码说出来', 'font-size:15px;color:#1565c0;font-weight:bold');
console.log('1. this 的四种绑定，按优先级从高到低是？');
console.log('2. const f = obj.method; f(); 这句里的 this 是什么？为什么？');
console.log('3. 箭头函数的 this 由什么决定？bind 能改它吗？');
console.log('4. 方法为什么挂在 prototype 上，而不是挂在每个实例上？');
console.log('5. class Dog extends Animal 翻译成"老写法"是哪三行？');
console.log('');
console.log('%c五题能说出来，第 5 课就过了。', 'color:#1565c0;font-weight:bold');
console.groupEnd();


console.log('%c第 5 课讲义结束。去打开 第5课_习题.html 做 10 题。', 'font-size:15px;font-weight:bold;color:#2e7d32');
