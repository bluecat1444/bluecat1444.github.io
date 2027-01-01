/* ============================================================
 * 桌宠「丧彪」：园区三花流浪猫卡通形象 + 7 种动作状态机
 * 打盹 / 眯眼装看不见 / 抬爪警告 / 翻肚皮 / 炸毛 / 盯小鱼干 / 巡视
 * ============================================================ */
(function () {
  function init() {
  const mount = document.getElementById("pet-cartoon");
  if (!mount) return;

  const SVG = `
<svg class="sb-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="卡通三花猫丧彪">
  <defs>
    <linearGradient id="tile" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffe9c7"/><stop offset="100%" stop-color="#f7cfa1"/>
    </linearGradient>
    <linearGradient id="fur" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#f3a45b"/><stop offset="55%" stop-color="#e28645"/><stop offset="100%" stop-color="#c96f36"/>
    </linearGradient>
  </defs>

  <!-- 暖地砖与阳光 -->
  <ellipse class="sb-tile" cx="60" cy="104" rx="48" ry="11" fill="url(#tile)" opacity=".85"/>
  <g class="sb-sun" stroke="#ffd166" stroke-width="2.2" stroke-linecap="round" opacity=".8">
    <path d="M60 4v6M28 12l4 5M92 12l-4 5"/>
  </g>

  <g class="sb-cat">
    <!-- 炸毛尖刺 -->
    <g class="sb-spikes" stroke="#4a3428" stroke-width="2" stroke-linecap="round" fill="none">
      <path d="M22 62l-7-4M20 74l-8 0M25 86l-6 5M98 62l7-4M100 74l8 0M95 86l6 5"/>
    </g>

    <!-- 尾巴 -->
    <path class="sb-tail" d="M88 88 C106 86 111 70 104 58" stroke="#c97a3c" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path class="sb-tail-tip" d="M104 58 C102 54 101 52 101 50" stroke="#3b2b24" stroke-width="8" stroke-linecap="round" fill="none"/>

    <!-- 身体：圆滚滚三花 -->
    <ellipse class="sb-body" cx="60" cy="78" rx="31" ry="24" fill="url(#fur)" stroke="#4a3428" stroke-width="1.6"/>
    <path class="sb-patch-dark" d="M34 64 C38 54 50 52 56 60 C52 70 40 72 34 64 Z" fill="#3b2b24"/>
    <path class="sb-patch-orange" d="M74 56 C86 56 91 66 88 76 C80 74 74 66 74 56 Z" fill="#d97736"/>
    <ellipse class="sb-belly" cx="60" cy="85" rx="19" ry="15" fill="#fffaf2"/>

    <!-- 脚脚 -->
    <g class="sb-paw sb-paw-left">
      <ellipse cx="43" cy="98" rx="9" ry="6" fill="#fffaf2" stroke="#4a3428" stroke-width="1.4"/>
      <path d="M40 100v2M45 100v2" stroke="#e5b8a0" stroke-width="1"/>
    </g>
    <g class="sb-paw sb-paw-right">
      <ellipse cx="77" cy="98" rx="9" ry="6" fill="#fffaf2" stroke="#4a3428" stroke-width="1.4"/>
      <path d="M74 100v2M79 100v2" stroke="#e5b8a0" stroke-width="1"/>
      <g class="sb-claws" stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none">
        <path d="M73 94l-5-5M78 93l-2-7M83 94l3-6"/>
      </g>
    </g>

    <!-- 脑袋 -->
    <g class="sb-head">
      <!-- 耳朵 -->
      <g class="sb-ear sb-ear-left">
        <path d="M34 46 L30 22 L50 36 Z" fill="#3b2b24" stroke="#4a3428" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M36 42 L34 28 L45 37 Z" fill="#e8a49a"/>
      </g>
      <g class="sb-ear sb-ear-right">
        <path d="M86 46 L90 22 L70 36 Z" fill="#e08a43" stroke="#4a3428" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M84 42 L86 28 L75 37 Z" fill="#e8a49a"/>
      </g>
      <!-- 头型 -->
      <ellipse cx="60" cy="52" rx="27" ry="23" fill="#e99852" stroke="#4a3428" stroke-width="1.6"/>
      <!-- 三花额头条纹 -->
      <path d="M46 31 C50 38 49 45 46 49 C42 43 42 36 46 31 Z" fill="#3b2b24"/>
      <path d="M74 31 C70 38 71 45 74 49 C78 43 78 36 74 31 Z" fill="#3b2b24"/>
      <path d="M56 29 C59 36 61 36 64 29 L60 35 Z" fill="#3b2b24"/>
      <!-- 白色口鼻 -->
      <path d="M60 50 C49 50 44 58 46 66 C49 74 55 76 60 76 C65 76 71 74 74 66 C76 58 71 50 60 50 Z" fill="#fffaf2"/>
      <path d="M56 62 L64 62 L60 66 Z" fill="#e58f96" stroke="#4a3428" stroke-width=".8"/>
      <path d="M60 66 Q56 70 53 68 M60 66 Q64 70 67 68" stroke="#4a3428" stroke-width="1.2" fill="none" stroke-linecap="round"/>
      <!-- 胡须 -->
      <g stroke="#4a3428" stroke-width="1" stroke-linecap="round" opacity=".8">
        <path d="M45 62L31 59M45 66L30 67M75 62L89 59M75 66L90 67"/>
      </g>

      <!-- 眼睛：四种表情 -->
      <g class="sb-eyes sb-eyes-open">
        <ellipse cx="49" cy="54" rx="5" ry="4.5" fill="#8ba34e" stroke="#4a3428" stroke-width="1"/>
        <ellipse cx="71" cy="54" rx="5" ry="4.5" fill="#8ba34e" stroke="#4a3428" stroke-width="1"/>
        <ellipse cx="49" cy="54" rx="1.5" ry="3.4" fill="#2a221d"/>
        <ellipse cx="71" cy="54" rx="1.5" ry="3.4" fill="#2a221d"/>
        <circle cx="47.5" cy="52.5" r="1" fill="#fff"/><circle cx="69.5" cy="52.5" r="1" fill="#fff"/>
      </g>
      <g class="sb-eyes sb-eyes-squint">
        <path d="M43 54 Q49 51 55 54 M65 54 Q71 51 77 54" stroke="#3a2c24" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M43 57 Q49 56 55 57 M65 57 Q71 56 77 57" stroke="#3a2c24" stroke-width="1" fill="none" opacity=".5"/>
      </g>
      <g class="sb-eyes sb-eyes-shut">
        <path d="M43 55 Q49 59 55 55 M65 55 Q71 59 77 55" stroke="#3a2c24" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>
      <g class="sb-eyes sb-eyes-wide">
        <ellipse cx="49" cy="54" rx="6.5" ry="6.5" fill="#b7cc63" stroke="#4a3428" stroke-width="1.2"/>
        <ellipse cx="71" cy="54" rx="6.5" ry="6.5" fill="#b7cc63" stroke="#4a3428" stroke-width="1.2"/>
        <ellipse cx="49" cy="54" rx="1.6" ry="5" fill="#2a221d"/>
        <ellipse cx="71" cy="54" rx="1.6" ry="5" fill="#2a221d"/>
      </g>
    </g>
  </g>

  <!-- 道具与情绪 -->
  <g class="sb-prop sb-zzz" fill="#6366f1" font-family="sans-serif" font-weight="900">
    <text x="88" y="30" font-size="11">z</text>
    <text x="98" y="20" font-size="8">z</text>
    <text x="105" y="12" font-size="6">z</text>
  </g>
  <g class="sb-prop sb-alert" fill="#ef4444" font-family="sans-serif" font-weight="900" font-size="18">
    <text x="92" y="34">!</text>
  </g>
  <g class="sb-prop sb-hearts" fill="#f472b6">
    <path d="M22 22 c-3-4-9-1-6 3 l6 6 6-6 c3-4-3-7-6-3 Z"/>
    <path d="M98 20 c-2-3-7-1-5 2 l5 5 5-5 c2-3-3-5-5-2 Z" opacity=".8"/>
  </g>
  <g class="sb-prop sb-fish">
    <path d="M84 96 C92 89 103 90 110 96 C103 102 92 103 84 96 Z" fill="#93c5fd" stroke="#3b82f6" stroke-width="1.2"/>
    <path d="M110 96 L116 91 L116 101 Z" fill="#60a5fa"/>
    <circle cx="90" cy="94" r="1.2" fill="#1e3a8a"/>
  </g>
  <g class="sb-prop sb-dots" fill="#94a3b8" font-family="sans-serif" font-weight="900" font-size="13">
    <text x="90" y="28">···</text>
  </g>
</svg>`;

  mount.innerHTML = SVG;
  const el = mount.querySelector(".sb-svg");
  const say = (text) => window.BLOG_UI?.petSay && window.BLOG_UI.petSay(text);

  const ACTIONS = [
    { id: "nap", name: "打盹", quotes: ["……晒得刚好，先眯一会儿。", "别吵，暖地砖上正舒服。", "四脚朝天不是 invitation，别误会。"] },
    { id: "ignore", name: "装看不见", quotes: ["没看见你。眼皮懒得抬。", "眯着眼呢，人凑过来也没用。", "搭话不回，不是没听见。"] },
    { id: "swipe", name: "抬爪警告", quotes: ["别碰肚皮！刚才带指甲了哦。", "再伸手就挥第二下。", "手收回去，我假装没发生。"] },
    { id: "belly", name: "翻肚皮", quotes: ["……只是翻个身，不是让你 rua。", "白肚皮随便看，摸一下试试？", "心情好，暂时不设防。"] },
    { id: "startle", name: "炸毛", quotes: ["！谁突然挨这么近！", "耳朵竖起来了吧，别怪我。", "惊扰专属休息位，记你一笔。"] },
    { id: "snack", name: "盯小鱼干", quotes: ["有零食味……人退后三步。", "小鱼干放地上，吃完就走。", "别蹭手，我不欠你互动。"] },
    { id: "patrol", name: "巡视地砖", quotes: ["玻璃护栏到草坪，照旧走一圈。", "专属休息位巡查完毕。", "饭点快到了，慢慢踱过去。"] }
  ];

  let current = -1;
  let autoTimer = null;

  function perform(action, withQuote) {
    el.className = "sb-svg act-" + action.id;
    current = ACTIONS.indexOf(action);
    if (withQuote) {
      const q = action.quotes[Math.floor(Math.random() * action.quotes.length)];
      say(q);
    }
  }

  function randomAction(excludeIndex) {
    let idx = Math.floor(Math.random() * ACTIONS.length);
    if (idx === excludeIndex) idx = (idx + 1 + Math.floor(Math.random() * (ACTIONS.length - 1))) % ACTIONS.length;
    return ACTIONS[idx];
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      if (document.hidden) return;
      perform(randomAction(current), Math.random() < 0.45);
    }, 4200);
  }

  window.BLOG_PET = {
    actions: ACTIONS,
    current: () => ACTIONS[current],
    poke() {
      // 点击优先触发有戏剧性的动作
      const dramatic = ACTIONS.filter((a) => ["swipe", "belly", "startle", "snack"].includes(a.id) && ACTIONS.indexOf(a) !== current);
      const pick = dramatic.length ? dramatic[Math.floor(Math.random() * dramatic.length)] : randomAction(current);
      perform(pick, true);
      clearInterval(autoTimer);
      startAuto();
    }
  };

  perform(ACTIONS[0], false);
  startAuto();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
