# DevTools 速查表

按 `F12` 打开。不用背，用到哪查哪。

---

## 一、五个面板

| 面板 | 用来干什么 | 什么时候点开 |
|---|---|---|
| **Console** | 跑 JS、看日志、看报错 | 任何报错的第一站 |
| **Sources** | 断点、单步、看变量 | 逻辑不对，但没报错 |
| **Elements** | 改 HTML / CSS | 样式不对、找元素 |
| **Network** | 每个请求的大小、耗时、状态码 | 页面没反应、数据没加载出来 |
| **Application** | localStorage、Cookie、缓存 | 记住登录状态之类 |

---

## 二、快捷键

| 按键 | 作用 | gdb 里类似 |
|---|---|---|
| `F8` | 继续运行到下一个断点 | `continue` |
| `F10` | 单步跳过（不进函数） | `next` |
| `F11` | 单步进入（钻进函数） | `step` |
| `Shift+F11` | 跳出当前函数 | `finish` |
| `F12` | 开关 DevTools | — |
| `Ctrl+Shift+I` | 同上，在部分浏览器/系统更稳 | — |
| `Ctrl+P` | Sources 里快速打开文件 | — |
| `Ctrl+G` | Sources 里跳到指定行号 | — |
| `Ctrl+Shift+P` | 打开命令菜单（什么都能搜） | — |
| `Ctrl+Shift+F` | 全局搜索所有文件内容 | grep |
| `Esc` | 在当前面板下方拉出一个小 Console | — |

---

## 三、三种打断点的方式

| 方式 | 怎么操作 | 适合 |
|---|---|---|
| 普通断点 | Sources 里点行号 | 知道大概在哪 |
| 条件断点 | 右键行号 → Add conditional breakpoint，填 `i === 500` | 循环第 500 次才出错 |
| 异常断点 | Sources 右上角 ⏸ 带斜杠的图标 → Pause on exceptions | 不知道哪行崩了，让它自己停 |

> **Pause on caught exceptions** 不建议一开始就开，第三方库会疯狂触发。

---

## 四、停下来之后看什么

右侧从上到下三块，顺序很重要：

1. **Watch** —— 你自己加的表达式，比如 `typeof count`、`arr.length`。最常用的地方。
2. **Call Stack** —— 谁调用了当前函数，点上一层能看调用者当时的变量。相当于 gdb 的 `backtrace`。
3. **Scope** —— 当前能访问的所有变量，分三组：
   - `Local`：函数内部的变量（最常看）
   - `Closure`：闭包捕获的外层变量（第 2 课会用到）
   - `Global`：`window` 上的东西

**悬停在变量上**能看到值；展开对象和数组和 Console 里一样。

---

## 五、Console 里常用的写法

```js
console.log('普通日志')                        // 最常用
console.log('带变量：', name, age)              // 用逗号分开，别用 + 拼
console.table([{name:'a',age:18}, {name:'b',age:20}])  // 数组/对象表格化
console.time('x'); /* 代码 */ console.timeEnd('x')     // 测耗时
console.count('点了几次')                       // 计数
console.dir(document.body)                     // 展开对象的全部属性
console.warn('警告'); console.error('错误')      // 颜色区分
```

```js
$0              // Elements 面板里当前选中的元素
$('选择器')      // 相当于 document.querySelector
$$('选择器')     // 相当于 querySelectorAll，返回数组
copy(x)         // 把 x 复制到剪贴板
clear()         // 清屏（或 Ctrl+L）
```

**断言**（自己写测试很有用）：

```js
console.assert(1 + 1 === 2, '这句不会打印')
console.assert(1 + 1 === 3, '这句会打印')   // 只有条件为假时才输出
```

---

## 六、Sources 里的四个小工具

| 位置 | 名字 | 用途 |
|---|---|---|
| 左下 | Snippets | 存一段常用代码，随时右键 Run |
| 右侧 | Event Listener Breakpoints | 点某个按钮没反应时，勾 `Mouse → click`，点一下就停 |
| 右侧 | XHR/fetch Breakpoints | 请求出问题时，按 URL 停 |
| 底部 | Pretty print `{}` | 压缩过的代码一键格式化 |

> **Event Listener Breakpoints 是排查"点了没反应"的最快手段**，比翻代码快得多。

---

## 七、Network 面板看什么

| 列 | 意思 |
|---|---|
| Status | 200 正常、404 找不到、500 服务器炸了 |
| Name | 请求的文件 |
| Size | 大小，`(from disk cache)` 表示走了缓存 |
| Time | 耗时 |
| Type | `fetch`/`xhr` = JS 发的请求；`document` = 页面本身 |

**筛选**：顶部点 `Fetch/XHR` 只看接口请求。点一条看 `Payload`（发了什么）和 `Response`（回来了什么）。

> 勾上 `Disable cache`，否则改了文件刷新还是旧的。

---

## 八、常见报错翻译

| 报错 | 意思 | 通常怎么修 |
|---|---|---|
| `Uncaught ReferenceError: x is not defined` | 变量 x 不存在 / 拼错了 / 不在这个作用域 | 看拼写、看 `{}` 范围 |
| `Uncaught TypeError: Cannot read properties of undefined (reading 'name')` | 前面的东西是 undefined，还去点属性 | 检查数据是不是还没加载 |
| `Uncaught TypeError: x is not a function` | 调用的东西不是函数，或者方法名错了 | `console.log(typeof x)` |
| `Uncaught SyntaxError: Unexpected token` | 括号/引号没配对 | 看报错指的那一行**的前一行** |
| `Uncaught TypeError: Assignment to constant variable` | 给 `const` 重新赋值了 | 改成 `let` |
| 结果是 `NaN` | 数字运算里混进了 undefined 或字符串 | 断点看参与运算的值 |
| 结果是 `undefined` | 函数忘了 `return`，或者取了不存在的属性 | 检查函数有没有返回值 |

---

## 九、一张图记住

```
报错了吗？
├── 是 → Console 看红字 → 点报错右侧的文件:行号 → 跳到 Sources 那一行
│         └── 看不出为什么 → 在那行上面两行打断点，重跑，看变量
└── 否，但结果不对
      └── 找到算错的那行 → 打断点 → F10 一行行走 → Watch 里盯着关键变量
```
