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
    bio: "在代码、咖啡与奇思妙想之间打转的普通人。喜欢折腾前端、记录生活碎片，偶尔和桌宠大肥鱼一起摸鱼。",
    avatar: "assets/avatar.jpg",
    buildDate: "2027-01-01",
    github: "https://github.com/bluecat1444",
    email: "1444324563@qq.com",
    qq: "1444324563",
    wechat: "blue_cat1234",
    icpText: "纯静态 · GitHub Pages 托管",
    /* 留言板：匿名留言墙（云端 JSON 存储，无需登录、无需安装任何应用，填昵称即可留言） */
    guestbook: {
      api: "https://api.restful-api.dev/objects",
      objectId: "ff808181a2289a8e01a2d621aa8a7ce2",
      maxNick: 16,
      maxLength: 240,
      /* 站长口令的 SHA-256 哈希（页面上不存明文；换口令时改这个哈希即可） */
      adminSha: "70db11f164862771ceff00911ea477ef6d4a74deda412abede5118a7a86e4712"
    },
    /* 访问计数：Abacus 免费计数接口（无需注册，失败时自动降级为本地计数） */
    visits: {
      counterBase: "https://abacus.jasoncameron.dev",
      namespace: "bluecat1444-blog"
    },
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
    { name: "关于", href: "about.html" },
    { name: "留言板", href: "guestbook.html" }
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
    "大肥鱼：再戳就吐你一脸泡泡",
    "大肥鱼：这片海域归我",
    "BUG 修复进度 99%...",
    "毛玻璃真的好治愈",
    "咖啡续命中 ☕",
    "前方高能反应！",
    "静态博客 yyds",
    "睡前再调最后一个样式",
    "在干嘛呢？",
    "风把樱花吹进了浏览器"
  ],

  /* 桌宠大肥鱼的随机台词：软萌、爱吐泡泡、偶尔小傲娇 */
  petQuotes: [
    "……盯——（吐了个泡泡）",
    "咕噜咕噜，今天也来逛小站啦？",
    "大肥鱼在此，摸鱼请先报备。",
    "嘿嘿，被我发现你在偷懒了。",
    "困了就去睡呀，鱼鱼帮你守着页面。",
    "再戳一下，就赏你一脸泡泡。",
    "这片海域归我，不过欢迎你常来。",
    "鱼尾巴一摆，烦恼拜拜。"
  ],

  /* 音乐：4 首收藏的真实曲目（MP3）+ 3 首浏览器 Web Audio 实时合成的氛围音 */
  tracks: [
    { id: 1, title: "多远都要在一起", artist: "G.E.M. 邓紫棋", duration: "03:38", mood: "💜", cover: "assets/music/cover-duoyuan.jpg", src: "assets/music/duoyuan.mp3" },
    { id: 2, title: "What U Do (New Ver.)", artist: "Wild Culture & Shel Bee", duration: "02:22", mood: "🪩", cover: "assets/music/cover-whatudo.jpg", src: "assets/music/whatudo.mp3" },
    { id: 3, title: "特别的人", artist: "方大同", duration: "04:19", mood: "🌹", cover: "assets/music/cover-tebie.jpg", src: "assets/music/tebie.mp3" },
    { id: 4, title: "凄美地", artist: "郭顶", duration: "04:11", mood: "🌊", cover: "assets/music/cover-qimeidi.jpg", src: "assets/music/qimeidi.mp3" },
    { id: 5, title: "云端慢摇", artist: "Browser Synth", duration: "03:20", synth: true, scale: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25], tempo: 620, mood: "☁️" },
    { id: 6, title: "樱花落下的速度", artist: "Browser Synth", duration: "04:08", synth: true, scale: [293.66, 329.63, 369.99, 440.00, 493.88, 587.33], tempo: 760, mood: "🌸" },
    { id: 7, title: "深夜的台灯", artist: "Browser Synth", duration: "03:45", synth: true, scale: [220.00, 261.63, 293.66, 329.63, 392.00, 440.00], tempo: 540, mood: "🌙" }
  ],

  /* 歌词栏（滚动展示） */
  lyrics: [
    "把风装进透明的玻璃卡片",
    "让渐变在午后的屏幕上慢慢化开",
    "敲下一行又一行温柔的代码",
    "把日子写成不会褪色的静态页面",
    "如果恰巧你也路过这里",
    "就坐一会儿吧，陪大肥鱼慢慢吐个泡泡"
  ],

  /* 文章：content 为 Markdown */
  posts: [
    {
      slug: "bigfatfish-pet",
      title: "大肥鱼入住：把素材里的洛丽塔少女请到右下角",
      description: "送走园区里的小猫，素材里那位蓝发洛丽塔少女「大肥鱼」游进了博客右下角：害羞、嘿嘿、好耶、好困、委屈，五段透明动画全是真素材。",
      date: "2027.01.02",
      tags: ["建站", "桌宠", "有趣"],
      cover: "assets/cover-fish.svg",
      reading: "3 分钟",
      content: `## 送走小猫，请来一位洛丽塔少女

照片墙上的小猫照片都收起来了，右下角也换了新住客——**大肥鱼**。原型就是素材里那位蓝发少女：波浪长发、白色蕾丝发箍、鲸鱼鳍耳朵，深蓝洛丽塔裙配白围裙，围裙上还印着一条小鲸鱼。

## 五种表情，原样搬进小站

这次没有重新画，而是把素材里的五段动画直接做成了桌宠：

| 动作 | 素材里的样子 |
| --- | --- |
| 害羞 | 闭眼捂脸、飘满粉色爱心，字幕「害羞~」 |
| 嘿嘿 | 眯眼坏笑、蹦蹦跳跳，冒星星和爱心 |
| 好耶 | 举起双手原地起跳，撒星星和彩纸 |
| 好困 | 眼皮打架、张嘴打哈欠，飘出 Zzz |
| 委屈 | 泪汪汪的大眼睛、小肩膀发抖，字幕「委屈~」 |

## 做成透明桌宠的三步

1. **截正片**：按时间轴只留前 3 秒的正片，避开抖音片尾，再把左上角的水印区域整块抹掉；
2. **抠轮廓**：逐帧做连通域分析——从画面四边泛洪填充黑色背景，剩下的前景里只保留最大的那一块（大肥鱼本人和她的贴纸白边），周围飘着的爱心、星星和水印会被自动剔除；
3. **拼雪碧图**：五段用同一个裁剪窗口对齐，人物大小和站位完全一致，输出 5 列 × 6 行的透明 WebP 雪碧图，用 \`background-position\` 逐帧播放。

\`\`\`bash
python tools/make_pet_sprites.py
# 抽帧 -> 连通域抠图去水印 -> 统一对齐 -> assets/pet/*.webp（约 300KB / 张）
\`\`\`

- 不用视频：透明视频在部分手机浏览器上会丢掉 alpha 通道，变成一块黑方块；雪碧图是普通图片，哪里都能透明显示；
- 画面里只有大肥鱼本人，没有黑底、没有水印、也没有抖音片尾；
- 平时播「害羞」，每隔几秒自动换一个表情；点一下随机换动作并冒一句台词；
- 按住还能拖到任意位置，会记住位置；
- 首屏只加载当前动作，其余四张在空闲时悄悄预加载。

## 写在最后

它不会帮你写代码，但会在你摸鱼的时候，从右下角冒出来笑着喊一声「好耶！」。这就够了。`
    },
    {
      slug: "why-i-built-this-blog",
      title: "从一句话到一座网站：我为什么想拥有自己的博客",
      description: "不被算法打扰、不必追赶热点，把「建一个小站」的念头交给 AI，一个晚上就落地了。",
      date: "2027.01.01",
      tags: ["建站", "随笔"],
      cover: "assets/cover-1.svg",
      reading: "5 分钟",
      content: `## 想给自己留一个角落

刷了太久信息流之后，越来越想要一个**只属于自己的网页**：没有推荐算法、没有弹窗广告、不需要为了被看见而改标题，想写什么就写什么，哪怕只是记一句「今天风挺好」。

于是跨年夜冒出一个很朴素的念头：给自己搭个博客吧。

> 博客不是给流量看的仪表盘，是给未来的自己留的一封信。

## 参考了谁

我很喜欢 [XinghuisamaBlogs](https://github.com/heiehiehi/XinghuisamaBlogs) 那种气质：柔和流动的壁纸、浮在光里的毛玻璃卡片、细节里藏着一点俏皮。它没有把「个人网站」做成一张简历，而更像一间可以随便坐坐的小屋。

我只借了这份感觉，内容、代码和素材全部重新写了一遍。

## 那句开场白

真正动手时，我给 WorkBuddy 的话大概只有一句：

\`\`\`text
参考 XinghuisamaBlogs 的毛玻璃风格，写一个纯静态个人博客，
部署到我的 GitHub 上。
\`\`\`

接下来的一整个晚上，它把想法拆成了页面、样式、交互和素材：首页的名片与轮播、文章详情的目录、夜间模式、移动端圆盘菜单，还有一只会害羞吐泡泡的大肥鱼。我只需要挑挑颜色、改改文案、说一句「这里再柔一点」。

## 普通人也能搭自己的博客

这件事最让我意外的不是网站做得多快，而是**门槛真的消失了**：

| 以前需要 | 现在只需要 |
| --- | --- |
| 会写页面与响应式样式 | 说清喜欢的风格 |
| 挑图床、配接口、管数据库 | 用本地矢量素材，零外链 |
| 买服务器、配环境、备份 | 推到 GitHub Pages |
| 学一套后台才能发文章 | 改 \`js/data.js\` 里一句话 |

你不必是程序员，只要知道自己想表达什么、喜欢什么样子，AI 就能陪你把剩下的部分一点点磨出来。

## 写在最后

这个站没有访问统计，也没有评论框。它安静地待在 \`bluecat1444.github.io\`，等哪天我想说话了，就往里添一行。

如果你也想有一个不被算法打扰的角落，真的可以从一句话开始。`
    },
    {
      slug: "static-blog-tech-stack",
      title: "这座博客的技术清单：纯静态、零依赖、零外链",
      description: "HTML + CSS + 原生 JavaScript + 本地 SVG + 一个 data.js，拆解它为什么这么轻。",
      date: "2027.01.01",
      tags: ["技术", "前端", "建站"],
      cover: "assets/cover-2.svg",
      reading: "6 分钟",
      content: `## 一份故意「朴素」的选型

做这个站时，我刻意没上框架、没装构建工具、没接任何后端。整站跑在浏览器里，靠的是最基础的三件套：

| 层 | 用什么 | 为什么 |
| --- | --- | --- |
| 结构 | 9 个静态 HTML 页面 | GitHub Pages 原生托管，点开即达 |
| 样式 | 一份 \`style.css\` + CSS 变量 | 昼夜主题换变量就够了 |
| 交互 | 原生 JavaScript | 无依赖、无打包、十年后还能跑 |
| 内容 | 一个 \`js/data.js\` | 文章、说说、友链全在这里 |
| 图片 | 17 张本地 SVG | 不依赖图床，永不 404 |

## 毛玻璃只靠三行

视觉的核心是半透明卡片叠在流动壁纸上，边缘用一条细白线勾出来：

\`\`\`css
.glass {
  background: rgba(255, 255, 255, 0.42);
  backdrop-filter: blur(16px) saturate(145%);
  border: 1px solid rgba(255, 255, 255, 0.52);
}
\`\`\`

夜间模式不重写样式，只换一组 CSS 变量：

\`\`\`css
html.dark {
  --glass-bg: rgba(15, 23, 42, 0.52);
  --glass-border: rgba(255, 255, 255, 0.12);
}
\`\`\`

壁纸轮播则是多层叠放，每 10 秒只切换 \`opacity\`，用 2 秒交叉淡化，避免「硬切」打断阅读。

## 内容中心：一个 data.js

所有可编辑内容都集中在一个文件里：

\`\`\`js
window.BLOG_DATA = {
  config: { author: "小猪配嘴", wechat: "blue_cat1234", buildDate: "2027-01-01" },
  nav: [...],
  posts: [{ slug, title, date, tags, cover, content: "## Markdown..." }],
  moments: [...],
  friends: [...]
};
\`\`\`

想改微信号、发一篇新文章、加一条友链，改完推一次 GitHub 就好，**不需要登录后台，也不需要担心数据库备份**。

## 自带一个安全的 Markdown 渲染器

文章用 Markdown 写，前端用一个几十行的小渲染器转成 HTML。它先做 HTML 转义，再处理标题、代码块、表格、引用与列表，并限定链接协议（只允许 \`http/https/mailto\` 和站内路径），这样即使以后复制来一段带脚本的内容也不会执行。

## 为什么不接后台

- 没有数据库 = 没有备份焦虑；
- 没有第三方接口 = 不会因为某个服务下线而长出空白块；
- 没有构建步骤 = 本地双击 \`index.html\` 也能预览。

> 最轻的架构，往往最经得起时间。`
    },
    {
      slug: "little-delights-in-blog",
      title: "让网页哼歌、让大肥鱼吐槽：那些「没用但可爱」的细节",
      description: "Web Audio 实时合成氛围曲、会做七种表情的桌宠大肥鱼、移动端圆盘导航与昼夜壁纸。",
      date: "2027.01.01",
      tags: ["技术", "有趣"],
      cover: "assets/cover-3.svg",
      reading: "4 分钟",
      content: `## 不猜接口的背景音乐

很多博客挂音乐播放器，最后都败给一件事：第三方接口说变就变。于是干脆让浏览器自己发声——用 Web Audio API 挑五声音阶里的音，包一层三角波和慢包络：

\`\`\`js
osc.type = "triangle";
osc.frequency.value = note;
gain.gain.setValueAtTime(0.0001, now);
gain.gain.exponentialRampToValueAtTime(0.07, now + 0.05);
gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);
\`\`\`

五声音阶没有半音冲突，随便排都不太会难听。没有 mp3、没有版权顾虑，而且**只有你点了播放才会启动**，绝不擅自出声。

## 大肥鱼住在右下角

送走园区里的小猫之后，右下角的新住客叫「大肥鱼」：素材里那位蓝发洛丽塔少女，白色蕾丝发箍、鲸鱼鳍耳朵，围裙上还印着一条小鲸鱼。

照着她最常做的五个表情，把素材里的动画抠出来做成了透明桌宠——**害羞、嘿嘿、好耶、好困、委屈**。裁掉抖音片尾、抹掉左上角水印，再逐帧做连通域抠图：黑底全部透明，只留下大肥鱼本人的轮廓和贴纸白边。五段用同一个窗口对齐后拼成 5 × 6 的透明 WebP 雪碧图，用 \`background-position\` 逐帧播放，手机上也不会变成黑方块。点一下会随机换动作并冒一句台词，平时每隔几秒自己换表情；按住可以用 Pointer Events 拖到任意位置，位置还能记住。

## 手机上拨一个圆盘

桌面端一排导航很自然，手机上却容易挤成一团。于是把入口收进右侧可上下拖动的胶囊里，点开后按圆周均匀展开——有点像拨动一枚转盘，给每次逛博客留一点仪式感。

## 其余的小心思

- **昼夜切换**：顶栏点一下，主题、壁纸遮罩、卡片透明度一起过渡；
- **壁纸分组**：晨曦云海 / 紫夜星河 / 樱落庭院 / 薄荷微风，四组氛围随手换；
- **弹幕与花瓣**：慢慢飘过，不挡内容，也不自动弹窗；
- **Ctrl + K 搜索**：文章标题、摘要、说说都能一秒找到。

> 工具可以严谨，生活不必时时刻刻都有效率。这些「没用」的角落，恰恰让一个网站有了自己的味道。`
    },
    {
      slug: "deploy-to-github-pages",
      title: "推送即上线：把静态博客安家 GitHub Pages",
      description: "从创建仓库、启用 Pages 到分享二维码，记录这座小站真正「亮起来」的过程。",
      date: "2027.01.02",
      tags: ["部署", "GitHub", "建站"],
      cover: "assets/cover-4.svg",
      reading: "4 分钟",
      content: `## 为什么是 GitHub Pages

它免费、稳定、自带 HTTPS，而且**代码和网站在一起**：仓库里有什么，线上就显示什么。对于一个没有后端、没有数据库的博客来说，几乎是最省心的归宿。

仓库名直接用 \`bluecat1444.github.io\`，于是主页地址就是 \`https://bluecat1444.github.io/\`，不用带一长串项目名。

## 三步亮起来

1. 建一个公开仓库 \`bluecat1444.github.io\`；
2. 把 \`index.html\`、\`css/\`、\`js/\`、\`assets/\` 推到 \`main\` 分支，根目录放一个空的 \`.nojekyll\`（告诉 GitHub 别用 Jekyll 处理）；
3. 在 Settings → Pages 里把 Source 设为 \`Deploy from a branch\` → \`main / (root)\`。

几十秒后，访问主页就能看到它了。之后每次推送新提交，Pages 会自动重新发布。

\`\`\`text
改动内容 → 编辑 js/data.js → git push → 刷新浏览器
\`\`\`

## 把链接发给朋友

- 直接分享 https://bluecat1444.github.io/ ，或者配一张二维码贴在朋友圈、个人简介里；
- 如果想要更好记的地址，可以买个域名，在域名商添加 \`CNAME\` 指向 \`bluecat1444.github.io\`，再在仓库根目录放一个写着该域名的 \`CNAME\` 文件，HTTPS 证书会自动签发；
- 想被搜到，就把网址提交到 Google Search Console 和百度搜索资源平台。

## 写在最后

以前总觉得「拥有一个自己的网站」是件要配环境、买服务器、学部署的事。现在它只是一个文件夹、一个仓库、一次推送。

从一句话开始，到把二维码发出去，中间其实只隔了一个晚上。`
    }
  ],

  moments: [
    { id: 1, date: "2027.01.01", tag: "建站", text: "把「想做一个毛玻璃质感的博客」这句话交给 WorkBuddy，一个晚上就有了首页、文章、相册和音乐。原来搭站也可以像点菜一样自然。✨" },
    { id: 2, date: "2027.01.01", tag: "代码", text: "整站只用了最朴素的 HTML + CSS + 原生 JavaScript：不用打包、不用装依赖、不用数据库，打开浏览器就能跑，推送到 GitHub Pages 就能上线。" },
    { id: 3, date: "2027.01.01", tag: "建站", text: "壁纸和封面做成了本地 SVG，头像与照片墙放的是真实照片，一张外链都不依赖。以后再也不用担心哪天图床一关，页面就长出一片空白。" },
    { id: 4, date: "2027.01.01", tag: "代码", text: "背景音乐没去猜第三方接口，改用 Web Audio 让浏览器现场合成五声音阶。没有 mp3、没有版权顾虑，点一下才轻轻响起来。🎵" },
    { id: 5, date: "2027.01.01", tag: "随想", text: "最意外的是：普通人真的可以靠 AI 搭起自己的博客了。你只要说清喜欢什么样、想放什么内容，剩下的样式与交互，它可以陪你一点点磨出来。" },
    { id: 6, date: "2027.01.01", tag: "效率", text: "所有文章、说说和友链都收在 js/data.js 里，想改哪句就改哪句，推一次 GitHub 就自动更新。维护成本几乎等于零，写字终于不用先伺候工具。" },
    { id: 7, date: "2027.01.01", tag: "碎碎念", text: "把右下角的桌宠换成了会吐泡泡的大肥鱼，还把手机导航做成了可拖动的圆盘。没啥实际用处，但正是这些小松弛，让一个网站有了「自己的味道」🐟" },
    { id: 8, date: "2027.01.02", tag: "建站", text: "今天把链接和二维码发出去了。如果你也想有一个不被算法打扰的角落，真的可以试试——从一句话开始就够了。🌱" },
    { id: 9, date: "2027.01.02", tag: "桌宠", text: "照片墙上的小猫照片都收起来啦，右下角换成了新住客「大肥鱼」——素材里那位蓝发洛丽塔少女，蕾丝发箍、鲸鱼鳍耳朵，围裙上还印着一条小鲸鱼🐟" },
    { id: 10, date: "2027.01.02", tag: "碎碎念", text: "把素材里的五段表情动画抠出来做成了桌宠：害羞、嘿嘿、好耶、好困、委屈。裁掉抖音片尾、抹掉水印、黑底抠成透明，只留大肥鱼本人的轮廓，点一下会换动作还会冒台词，太会撒娇了。" },
    { id: 11, date: "2027.01.02", tag: "代码", text: "抠图小记：逐帧连通域分析，黑底全透明、水印和文字贴纸自动剔除，只留人物轮廓；五段对齐后拼成 5×6 的 WebP 雪碧图，用 background-position 逐帧播放，手机上也能稳稳显示 🐟" }
  ],

  /* 照片墙：天空与夜色 */
  photos: [
    { src: "assets/album-meteor.jpg", title: "暮色里划过一颗流星", date: "2026.12.26", tag: "星空" },
    { src: "assets/album-pylon.jpg", title: "阴云与山脊上的铁塔", date: "2026.12.26", tag: "旷野" },
    { src: "assets/album-turbines.jpg", title: "橘色天幕下的风车", date: "2026.12.26", tag: "黄昏" },
    { src: "assets/album-crescent.png", title: "云缝里漏出一弯月牙", date: "2026.12.26", tag: "夜色" }
  ],

  friends: [
    { name: "示例友链 · 星海小站", desc: "在这里替换成你喜欢的朋友的博客", url: "", avatar: "assets/cover-2.svg" },
    { name: "示例友链 · 柠檬书房", desc: "记录读书、代码与碎碎念", url: "", avatar: "assets/cover-4.svg" },
    { name: "示例友链 · 云端鱼缸", desc: "一条小鱼和它的铲屎官", url: "", avatar: "assets/cover-5.svg" },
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
      { date: "2027.01.01", title: "把玻璃擦亮", desc: "调渐变、磨圆角、加壁纸轮播与昼夜切换，顺手把移动端圆盘导航也请进了门。" },
      { date: "2027.01.01", title: "安家 GitHub Pages", desc: "静态页面与本地照片一起推到 bluecat1444.github.io，从此有了一处不用守着服务器的安静角落。" },
      { date: "2027.01.02", title: "大肥鱼入住", desc: "收起照片墙上的小猫，请来素材里那位蓝发洛丽塔少女「大肥鱼」：害羞、嘿嘿、好耶、好困、委屈，五段透明动画抠成桌宠。" },
      { date: "2027.01.02", title: "留言板上线", desc: "留言板换成不用登录的匿名留言墙：填个昵称就能留言，留言存在云端，还配上了访客留痕与小站运行计时——从这天起，来过的人都会留下脚印。" }
    ]
  }
};
