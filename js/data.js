/* ============================================================
 * 站点内容控制中心 —— 修改这里即可换掉文案、文章与友链
 * 无需构建工具、无需后端，保存后推送到 GitHub 即刻生效
 * ============================================================ */
window.BLOG_DATA = {
  config: {
    title: "小猪配嘴 の 宝藏之地",
    navTitle: "小猪配嘴",
    navSuffix: "の",
    navAfter: "宝藏之地",
    author: "小猪配嘴",
    bio: "在代码、咖啡与奇思妙想之间打转的普通人。喜欢折腾前端、记录生活碎片，偶尔和煤球一起发呆。",
    avatar: "assets/avatar.svg",
    buildDate: "2027-01-01",
    github: "https://github.com/bluecat1444",
    email: "1444324563@qq.com",
    qq: "1444324563",
    wechat: "blue_cat1234",
    icpText: "纯静态 · GitHub Pages 托管",
    defaultCover: "assets/cover-1.svg",
    friendApplyTemplate: "名称：小猪配嘴 の 宝藏之地\n简介：在代码、咖啡与奇思妙想之间打转\n链接：https://bluecat1444.github.io\n头像：https://bluecat1444.github.io/assets/avatar.svg"
  },

  nav: [
    { name: "首页", href: "index.html" },
    { name: "文章", href: "posts.html" },
    { name: "归档", href: "archive.html" },
    { name: "照片墙", href: "photowall.html" },
    { name: "音乐", href: "music.html" },
    { name: "说说", href: "moments.html" },
    { name: "友链", href: "friends.html" },
    { name: "关于", href: "about.html" }
  ],

  /* 壁纸分组：与参考站一样支持“主题切换”切换不同壁纸组 */
  wallpapers: [
    {
      id: "dawn", name: "晨曦云海", icon: "🌅",
      images: ["assets/bg-dawn.svg", "assets/bg-sakura.svg", "assets/bg-mint.svg"]
    },
    {
      id: "night", name: "紫夜星河", icon: "🌌",
      images: ["assets/bg-night.svg", "assets/bg-dawn.svg"]
    },
    {
      id: "sakura", name: "樱落庭院", icon: "🌸",
      images: ["assets/bg-sakura.svg", "assets/bg-mint.svg"]
    },
    {
      id: "mint", name: "薄荷微风", icon: "🍃",
      images: ["assets/bg-mint.svg", "assets/bg-dawn.svg"]
    }
  ],

  /* 全局飘过的弹幕 */
  danmaku: [
    "今天也要开心写代码呀~",
    "煤球：铲屎的，小鱼干呢？",
    "BUG 修复进度 99%...",
    "毛玻璃真的好治愈",
    "咖啡续命中 ☕",
    "前方高能反应！",
    "静态博客 yyds",
    "睡前再调最后一个样式",
    "在干嘛呢？",
    "风把樱花吹进了浏览器"
  ],

  /* 桌宠煤球的随机台词 */
  petQuotes: [
    "喵~ 今天也来逛宝藏之地啦",
    "再从文件里翻翻小鱼干吧，喵呜~",
    "笨铲屎的，样式又写歪了喵",
    "别熬夜啦，BUG 明天再修喵",
    "本喵宣布：今日份发呆已完成",
    "点我一下，给你加一点好运喵✨"
  ],

  /* 音乐：使用浏览器 Web Audio 实时合成轻柔氛围音，不依赖外部音频文件 */
  tracks: [
    { id: 1, title: "云端慢摇", artist: "Browser Synth", duration: "03:20", scale: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25], tempo: 620, mood: "☁️" },
    { id: 2, title: "樱花落下的速度", artist: "Browser Synth", duration: "04:08", scale: [293.66, 329.63, 369.99, 440.00, 493.88, 587.33], tempo: 760, mood: "🌸" },
    { id: 3, title: "深夜的台灯", artist: "Browser Synth", duration: "03:45", scale: [220.00, 261.63, 293.66, 329.63, 392.00, 440.00], tempo: 540, mood: "🌙" }
  ],

  /* 歌词栏（滚动展示） */
  lyrics: [
    "把风装进透明的玻璃卡片",
    "让渐变在午后的屏幕上慢慢化开",
    "敲下一行又一行温柔的代码",
    "把日子写成不会褪色的静态页面",
    "如果恰巧你也路过这里",
    "就坐一会儿吧，听煤球打个呼噜"
  ],

  /* 文章：content 为 Markdown */
  posts: [
    {
      slug: "glassmorphism-home",
      title: "用毛玻璃与渐变，给自己搭一座云端小屋",
      description: "从背景轮播、模糊卡片到移动端圆盘菜单，拆解这座静态博客的视觉配方。",
      date: "2026-12-28",
      tags: ["前端", "设计", "CSS"],
      cover: "assets/cover-1.svg",
      reading: "6 分钟",
      content: `## 为什么是毛玻璃？

第一次看到那种**背景在缓缓流动、卡片像浮在光里**的页面时，很有种“浏览器突然变成了窗户”的感觉。它不需要昂贵的图片素材，也不靠复杂的 3D，核心只有三件事：

1. 一层会缓慢淡入淡出的柔和渐变背景；
2. 半透明的卡片 + \`backdrop-filter: blur()\`；
3. 一条细到几乎看不见的白色描边，负责把玻璃的边缘“点亮”。

> 好的毛玻璃不是把内容糊掉，而是让内容有呼吸的余地。

## 最关键的三行样式

\`\`\`css
.glass {
  background: rgba(255, 255, 255, 0.42);
  backdrop-filter: blur(16px) saturate(140%);
  border: 1px solid rgba(255, 255, 255, 0.45);
}
\`\`\`

在暗色模式下，只需要把背景换成 \`rgba(15, 23, 42, 0.52)\`，描边调低透明度，整块玻璃就会自动沉进夜色里：

\`\`\`css
.dark .glass {
  background: rgba(15, 23, 42, 0.52);
  border-color: rgba(255, 255, 255, 0.10);
}
\`\`\`

## 背景轮播的小心机

切图时最忌“硬切”。我的做法是叠放多层背景，只改变 \`opacity\`，并用 \`transition: opacity 2s ease-in-out\` 做交叉淡化。十秒换一张，刚好慢到不会打断阅读。

| 参数 | 取值 | 感受 |
| --- | --- | --- |
| 切换间隔 | 10s | 从容，不抢注意力 |
| 淡入时长 | 2s | 像云层慢慢移开 |
| 卡片模糊 | 12~20px | 看得见色彩，看不清细节 |

## 移动端为什么做了圆盘菜单

桌面端放一排导航很自然，手机上却容易挤成一条“蚂蚁线”。于是把入口收进右侧一颗可以上下拖动的胶囊里，点开后呈圆形展开——有点像拨动一枚转盘，也算给每次逛博客留一点小小的仪式感。

## 写在最后

这个站没有数据库、没有构建步骤、没有服务器，全部内容都在 \`js/data.js\` 里。想换一篇文章，改完推到 GitHub，几十秒后它就在地球另一端的浏览器里亮起来了。`
    },
    {
      slug: "web-audio-ambient",
      title: "不猜网易云接口了：让网页自己哼一首氛围曲",
      description: "用 Web Audio API 合成五声音阶琶音，零音频文件也能有会呼吸的背景音乐。",
      date: "2026-12-19",
      tags: ["前端", "JavaScript", "音乐"],
      cover: "assets/cover-2.svg",
      reading: "5 分钟",
      content: `## 一个老问题

很多个人博客都喜欢挂一个音乐播放器，但第三方音乐接口说变就变：今天还能拿到封面，明天就 404 了。静态站又不好藏代理，干脆——**让浏览器自己发声**。

## 五声音阶为什么好听

五声音阶（宫商角徵羽）没有半音冲突，随便挑几个音按不同顺序弹，都不太会“难听”。我们给它包一层柔柔的三角波，再套上慢速包络：

\`\`\`js
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.type = "triangle";
osc.frequency.value = note;
gain.gain.setValueAtTime(0.0001, now);
gain.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
osc.connect(gain).connect(ctx.destination);
osc.start(now);
osc.stop(now + 1.7);
\`\`\`

再加一点点低通滤波，声音就会从“电子提示音”变成“雨夜里的八音盒”。

## 需要注意的细节

- 浏览器要求**用户先点击**才能启动 \`AudioContext\`，所以默认静音是必须的；
- 定时音符用 \`setInterval\` 足够，切歌时记得清掉旧定时器；
- 页面切到后台时可以暂停，别在别人标签页里偷偷响。

> 音乐不是主角，它只是给阅读垫一层温度。

## 试试看

右上角音乐卡片里点一下播放，就能听到三首不同调式的合成小曲。没有 mp3、没有外链、没有版权顾虑，纯代码生成。`
    },
    {
      slug: "static-blog-manifesto",
      title: "为什么我坚持用纯静态博客写日记",
      description: "不追框架版本、不管数据库备份，把注意力还给文字本身。",
      date: "2026-12-08",
      tags: ["随笔", "博客", "效率"],
      cover: "assets/cover-3.svg",
      reading: "4 分钟",
      content: `## 写字的阻力，往往来自工具

我曾经搭过带后台、带数据库、带评论审核的完整博客系统。功能很齐，但每次想写点什么，都要先想：服务还活着吗？依赖要不要升？迁移脚本跑没跑？

后来发现，**阻碍写作的从来不是灵感，而是维护成本**。

## 静态的三重安心

- **不会塌**：一个仓库、一堆 HTML/CSS/JS，GitHub 帮你存着；
- **足够快**：没有查询、没有渲染等待，点开就是秒开；
- **可迁移**：哪天想换托管，把文件夹拷走就好。

\`\`\`text
写文章 → 编辑 js/data.js → git push → 完成
\`\`\`

四步，没有第五步。

## 少了什么，又得到了什么

没有后端，就没有在线评论和访问统计。但换来了另一个东西：**页面永远不会因为某个接口过期而长出一块空白**。那些花哨的挂件，其实大多只是让博客看起来很忙。

> 博客是给未来的自己留的一封信，不是给监控面板看的仪表盘。

## 给想动手的人

如果你想照着做一个，只需要会三件事：HTML 结构、CSS 变量、一点点 JavaScript。然后挑一个周末，把想说的话放进去就够了。`
    },
    {
      slug: "toolbox-2026",
      title: "我的 2026 年度工具箱与效率清单",
      description: "从编辑器到配色、从快捷键到摸鱼姿势，一份不追求最新只追求顺手的表。",
      date: "2026-11-22",
      tags: ["效率", "工具", "随笔"],
      cover: "assets/cover-4.svg",
      reading: "5 分钟",
      content: `## 只留下每天都会打开的

工具不在于多，而在于**闭着眼睛也能找到**。这一年留下来的，其实就那么几样：

| 类别 | 选择 | 留下来的理由 |
| --- | --- | --- |
| 编辑器 | VS Code | 插件生态与自定义片段 |
| 终端 | Windows Terminal | 分屏好看，字体舒服 |
| 版本控制 | Git + GitHub | 一切都有迹可循 |
| 笔记 | Markdown 文件 | 纯文本，十年后还能打开 |
| 配色 | 柔和渐变 | 看久了眼睛不累 |

## 三个真正改变习惯的快捷键

1. \`Ctrl + K\` —— 全站搜索（这个博客里也支持哦）；
2. \`Ctrl + /\` —— 注释/反注释，改样式时救命；
3. \`Ctrl + Shift + P\` —— 命令面板，忘了菜单位置时的万能入口。

## 关于“整理”这件事

每隔一阵子就想把工具链重装一遍，后来意识到那更像一种**拖延性的仪式感**。真正有用的不是又换了一个新软件，而是把同一件小事做得越来越顺。

> 顺手，就是最好的效率工具。`
    },
    {
      slug: "css-stacking-bug",
      title: "深夜调试记：一个层叠上下文引发的血案",
      description: "明明 z-index 写到了 9999，为什么弹窗还是被卡片盖住？",
      date: "2026-11-05",
      tags: ["前端", "CSS", "排错"],
      cover: "assets/cover-5.svg",
      reading: "4 分钟",
      content: `## 现场还原

凌晨一点，弹窗死活浮不到最上面。我给 \`.modal\` 加了 \`z-index: 9999\`，甚至试了 \`!important\`，它依然老老实实被一张毛玻璃卡片压在下面。

## 真正的元凶

卡片上有 \`backdrop-filter: blur()\`。它会创建一个新的**层叠上下文（Stacking Context）**，于是卡片内部再大的 \`z-index\`，也只在卡片自己的小圈子里有效。

\`\`\`css
/* 别在需要跨层浮动的容器上直接加 blur */
.card {
  backdrop-filter: blur(16px);   /* ← 创建了新 stacking context */
}
.modal {
  z-index: 9999;                 /* 只和兄弟节点比，不越过 .card */
}
\`\`\`

## 解法

把弹窗挂到 \`document.body\` 下，和卡片成为同级节点；或者统一规划层级变量：

\`\`\`css
:root {
  --z-bg: 0;
  --z-content: 10;
  --z-nav: 50;
  --z-drawer: 80;
  --z-modal: 100;
}
\`\`\`

## 复盘

遇到“z-index 失灵”，先别急着加大数字，顺着父元素往上找 \`opacity\`、\`transform\`、\`filter\`、\`backdrop-filter\`——它们都是层叠上下文的常见制造者。

> 数字越大不代表越接近天空，有时候只是掉进了另一个房间。`
    },
    {
      slug: "desk-pet-meiqiu",
      title: "给猫主子写了个会吐槽的桌面宠物",
      description: "一只住在网页角落里的煤球：能拖动、会说话、还偶尔催你睡觉。",
      date: "2026-10-18",
      tags: ["JavaScript", "有趣", "前端"],
      cover: "assets/cover-6.svg",
      reading: "3 分钟",
      content: `## 起因

写代码的时候总觉得页面右下角空了一块，干脆放一只小猫进去。它不接任何接口，只在被点一下的时候，从台词池里随机捞一句傲娇的话。

## 它会的三件事

- **被拖动**：用 Pointer Events 记录偏移，手指和鼠标通用；
- **被点击**：气泡里冒一句吐槽，几秒后自动淡出；
- **不打扰**：默认缩在角落，不弹窗、不自动发声。

\`\`\`js
pet.addEventListener("pointerdown", (e) => {
  const startX = e.clientX - pet.offsetLeft;
  const startY = e.clientY - pet.offsetTop;
  // ... 限制在视口范围内后更新 left / top
});
\`\`\`

## 一点私心

给网页留一个“没用但可爱”的角落，是我想给这个博客保留的松弛感。工具可以很严谨，生活不必时时刻刻都有效率。

> 喵~ 看完记得站起来伸个懒腰。`
    }
  ],

  moments: [
    { id: 1, date: "2027.01.01", tag: "建站", text: "把「想做一个毛玻璃质感的博客」这句话交给 WorkBuddy，一个晚上就有了首页、文章、相册和音乐。原来搭站也可以像点菜一样自然。✨" },
    { id: 2, date: "2027.01.01", tag: "代码", text: "整站只用了最朴素的 HTML + CSS + 原生 JavaScript：不用打包、不用装依赖、不用数据库，打开浏览器就能跑，推送到 GitHub Pages 就能上线。" },
    { id: 3, date: "2027.01.01", tag: "建站", text: "壁纸、头像、封面全部做成了本地 SVG，一张外链都不依赖。以后再也不用担心哪天图床一关，页面就长出一片空白。" },
    { id: 4, date: "2027.01.01", tag: "代码", text: "背景音乐没去猜第三方接口，改用 Web Audio 让浏览器现场合成五声音阶。没有 mp3、没有版权顾虑，点一下才轻轻响起来。🎵" },
    { id: 5, date: "2027.01.01", tag: "随想", text: "最意外的是：普通人真的可以靠 AI 搭起自己的博客了。你只要说清喜欢什么样、想放什么内容，剩下的样式与交互，它可以陪你一点点磨出来。" },
    { id: 6, date: "2027.01.01", tag: "效率", text: "所有文章、说说和友链都收在 js/data.js 里，想改哪句就改哪句，推一次 GitHub 就自动更新。维护成本几乎等于零，写字终于不用先伺候工具。" },
    { id: 7, date: "2027.01.01", tag: "碎碎念", text: "给角落留了一只会吐槽的煤球，还把手机导航做成了可拖动的圆盘。没啥实际用处，但正是这些小松弛，让一个网站有了「自己的味道」🐱" },
    { id: 8, date: "2027.01.02", tag: "建站", text: "今天把链接和二维码发出去了。如果你也想有一个不被算法打扰的角落，真的可以试试——从一句话开始就够了。🌱" }
  ],

  photos: [
    { src: "assets/photo-1.svg", title: "橘子汽水味的黄昏", date: "2026-12-24", tag: "天空" },
    { src: "assets/photo-2.svg", title: "棉花糖云层", date: "2026-12-12", tag: "云" },
    { src: "assets/photo-3.svg", title: "十一点的窗灯", date: "2026-11-28", tag: "夜色" },
    { src: "assets/photo-4.svg", title: "雨后林间", date: "2026-11-16", tag: "自然" },
    { src: "assets/photo-5.svg", title: "初雪的山脊", date: "2026-10-29", tag: "冬日" },
    { src: "assets/photo-6.svg", title: "湖心那轮月亮", date: "2026-10-11", tag: "夜色" }
  ],

  friends: [
    { name: "示例友链 · 星海小站", desc: "在这里替换成你喜欢的朋友的博客", url: "", avatar: "assets/cover-2.svg" },
    { name: "示例友链 · 柠檬书房", desc: "记录读书、代码与碎碎念", url: "", avatar: "assets/cover-4.svg" },
    { name: "示例友链 · 云端猫窝", desc: "一只猫和它的铲屎官", url: "", avatar: "assets/cover-5.svg" },
    { name: "示例友链 · 折纸工坊", desc: "关于设计与手作的小小角落", url: "", avatar: "assets/cover-3.svg" }
  ],

  about: {
    skills: [
      { name: "HTML / CSS", level: 90, color: "#6366f1" },
      { name: "JavaScript", level: 85, color: "#a855f7" },
      { name: "Markdown 写作", level: 95, color: "#ec4899" },
      { name: "折腾壁纸与配色", level: 100, color: "#14b8a6" }
    ],
    timeline: [
      { date: "2027.01.01", title: "一句话，动工", desc: "把「想要一个像 XinghuisamaBlogs 那样有毛玻璃质感的个人小站」交给 WorkBuddy，第一版页面在跨年夜的屏幕里亮了起来。" },
      { date: "2027.01.01", title: "把玻璃擦亮", desc: "调渐变、磨圆角、加壁纸轮播与昼夜切换，顺手把会吐槽的桌宠煤球和移动端圆盘导航也请进了门。" },
      { date: "2027.01.01", title: "安家 GitHub Pages", desc: "33 个文件、零外链依赖，推送到 bluecat1444.github.io，从此有了一处不用守着服务器的安静角落。" }
    ]
  }
};
