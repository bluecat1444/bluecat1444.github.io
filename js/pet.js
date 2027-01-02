/* ============================================================
 * 桌宠「大肥鱼」：蓝发小女仆 + 鲸鱼鳍耳朵的卡通形象
 * 7 种动作状态机：害羞 / 嘿嘿 / 好耶 / 好困 / 委屈 / 吐泡泡 / 游呀游
 * 全部动画由 SVG + CSS keyframes 完成，无 GIF、无视频
 * ============================================================ */
(function () {
  function init() {
    const mount = document.getElementById("pet-cartoon");
    if (!mount) return;

    const SVG = `
<svg class="df-svg" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="卡通大肥鱼">
  <defs>
    <linearGradient id="dfHair" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0%" stop-color="#a9ccff"/>
      <stop offset="45%" stop-color="#6f9ff0"/>
      <stop offset="100%" stop-color="#3f68cc"/>
    </linearGradient>
    <linearGradient id="dfHairLight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c4ddff"/>
      <stop offset="100%" stop-color="#7aa8f2"/>
    </linearGradient>
    <linearGradient id="dfDress" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#41539f"/>
      <stop offset="100%" stop-color="#28356e"/>
    </linearGradient>
    <linearGradient id="dfFin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#d6ecff"/>
      <stop offset="100%" stop-color="#7fb4f4"/>
    </linearGradient>
    <linearGradient id="dfIris" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2b4fae"/>
      <stop offset="55%" stop-color="#4f8cf0"/>
      <stop offset="100%" stop-color="#a6e0ff"/>
    </linearGradient>
  </defs>

  <!-- 地面投影 -->
  <ellipse class="df-shadow" cx="60" cy="113" rx="30" ry="4.4" fill="#3b5bbd" opacity=".16"/>

  <g class="df-wrap">
    <g class="df-char">
      <!-- 鲸鱼尾巴 -->
      <g class="df-tail">
        <path d="M86 93 C98 91 104 84 102 78 C108 82 108 92 100 96 C94 99 88 98 86 93 Z" fill="url(#dfFin)" stroke="#5f97e6" stroke-width="1"/>
      </g>

      <!-- 背后长发 -->
      <path class="df-hair-back" d="M60 16 C39 16 26 30 26 50 C26 62 19 70 17 82 C15 93 22 101 30 96 C35 104 45 103 48 97 C54 105 66 105 72 97 C75 103 85 104 90 96 C98 101 105 93 103 82 C101 70 94 62 94 50 C94 30 81 16 60 16 Z" fill="url(#dfHair)"/>

      <!-- 腿与鞋 -->
      <g class="df-legs">
        <rect x="51" y="93" width="7.5" height="14" rx="3.6" fill="#fcfdff" stroke="#c9d8f5" stroke-width=".7"/>
        <rect x="61.5" y="93" width="7.5" height="14" rx="3.6" fill="#fcfdff" stroke="#c9d8f5" stroke-width=".7"/>
        <ellipse cx="54.5" cy="108.5" rx="6.4" ry="3.9" fill="#33427f"/>
        <ellipse cx="65.5" cy="108.5" rx="6.4" ry="3.9" fill="#33427f"/>
        <path d="M50.5 107 Q54.5 105.2 58.5 107" stroke="#9fbcf2" stroke-width=".9" fill="none" stroke-linecap="round"/>
        <path d="M61.5 107 Q65.5 105.2 69.5 107" stroke="#9fbcf2" stroke-width=".9" fill="none" stroke-linecap="round"/>
      </g>

      <!-- 连衣裙 + 白围裙 -->
      <g class="df-body">
        <!-- 白色荷叶裙边 -->
        <path d="M32 70 Q60 64 88 70 L93 95 Q88 100 82 96 Q76 102 69 97 Q63 103 57 97 Q50 102 44 96 Q37 100 31 95 Z" fill="#fbfdff" stroke="#d3e0f7" stroke-width=".8"/>
        <!-- 深蓝裙身 -->
        <path d="M43 68 Q60 64 77 68 L85 91 Q60 100 35 91 Z" fill="url(#dfDress)"/>
        <!-- 围裙 -->
        <path d="M51 71 L69 71 L73 90 Q60 95 47 90 Z" fill="#fbfdff"/>
        <path d="M50 71.5 Q60 75 70 71.5" stroke="#dbe6fa" stroke-width="1.2" fill="none"/>
        <!-- 胸口小蝴蝶结 -->
        <g class="df-neckbow" transform="translate(60 72.5)">
          <path d="M0 0 L-5.5 -3 L-5.5 3 Z" fill="#79aef7"/>
          <path d="M0 0 L5.5 -3 L5.5 3 Z" fill="#79aef7"/>
          <circle r="1.7" fill="#4f86e0"/>
        </g>
        <!-- 围裙上的小肥鱼 logo -->
        <g class="df-logo">
          <ellipse cx="60" cy="85.5" rx="5" ry="3.1" fill="#5b9bf5"/>
          <path d="M64.8 85.5 l3.4 -2.4 v4.8 Z" fill="#5b9bf5"/>
          <path d="M56.4 86.4 Q60 88.6 63.6 86.4" stroke="#fff" stroke-width="1" fill="none" opacity=".85"/>
          <circle cx="58" cy="84.6" r=".8" fill="#1f3a80"/>
          <path d="M59 81.6 q1 -2 2.4 -.8" stroke="#8fc4ff" stroke-width="1" fill="none" stroke-linecap="round"/>
        </g>
      </g>

      <!-- 手臂：默认下垂 -->
      <g class="df-arms df-arms-down">
        <path d="M43 73 Q36 79 36 86" stroke="#fbfdff" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M77 73 Q84 79 84 86" stroke="#fbfdff" stroke-width="6" stroke-linecap="round" fill="none"/>
        <circle cx="36" cy="88" r="3.5" fill="#ffe8dc"/>
        <circle cx="84" cy="88" r="3.5" fill="#ffe8dc"/>
      </g>
      <!-- 手臂：举起 -->
      <g class="df-arms df-arms-up">
        <path d="M44 73 Q33 70 29 59" stroke="#fbfdff" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M76 73 Q87 70 91 59" stroke="#fbfdff" stroke-width="6" stroke-linecap="round" fill="none"/>
        <circle cx="28" cy="56" r="3.6" fill="#ffe8dc"/>
        <circle cx="92" cy="56" r="3.6" fill="#ffe8dc"/>
      </g>
      <!-- 手臂：交叠在身前 -->
      <g class="df-arms df-arms-clasp">
        <path d="M43 74 Q47 82 54 84" stroke="#fbfdff" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M77 74 Q73 82 66 84" stroke="#fbfdff" stroke-width="6" stroke-linecap="round" fill="none"/>
        <circle cx="55.5" cy="85.5" r="3.4" fill="#ffe8dc"/>
        <circle cx="64.5" cy="85.5" r="3.4" fill="#ffe8dc"/>
      </g>

      <!-- 头部 -->
      <g class="df-head">
        <!-- 鲸鱼鳍耳朵 -->
        <g class="df-fin df-fin-l">
          <path d="M39 47 C31 40 21 40 15 46 C21 48 23 52 19 59 C27 61 35 57 39 54 Z" fill="url(#dfFin)" stroke="#5f97e6" stroke-width="1"/>
          <path d="M34 49 L22 46 M34 52 L21 54" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".75"/>
        </g>
        <g class="df-fin df-fin-r">
          <path d="M81 47 C89 40 99 40 105 46 C99 48 97 52 101 59 C93 61 85 57 81 54 Z" fill="url(#dfFin)" stroke="#5f97e6" stroke-width="1"/>
          <path d="M86 49 L98 46 M86 52 L99 54" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".75"/>
        </g>

        <!-- 脸 -->
        <ellipse cx="60" cy="49" rx="24" ry="22" fill="#ffe8dc"/>

        <!-- 腮红 -->
        <g class="df-blush" fill="#ff9db5" opacity=".5">
          <ellipse cx="43" cy="59" rx="5" ry="2.6"/>
          <ellipse cx="77" cy="59" rx="5" ry="2.6"/>
        </g>

        <!-- 刘海 -->
        <path class="df-bangs" d="M60 25 C41 25 34 38 35 51 C38 47 41 44 44 41 C45 46 48 47 50 42 C52 48 56 48 58 42 C61 48 65 48 68 42 C70 47 73 47 76 42 C79 45 82 45 85 51 C86 38 79 25 60 25 Z" fill="url(#dfHairLight)"/>
        <!-- 侧发 -->
        <path class="df-sidelock df-sidelock-l" d="M36 46 C31 57 32 72 36 88 C38 94 45 94 45 87 C41 72 41 58 44 48 Z" fill="url(#dfHairLight)"/>
        <path class="df-sidelock df-sidelock-r" d="M84 46 C89 57 88 72 84 88 C82 94 75 94 75 87 C79 72 79 58 76 48 Z" fill="url(#dfHairLight)"/>
        <!-- 呆毛 -->
        <path d="M57 25 C54 17 60 12 65 16 C60 16 60 20 62 25 Z" fill="#a9ccff" stroke="#6f9ff0" stroke-width=".7"/>

        <!-- 发箍荷叶边 -->
        <g class="df-headband">
          <g fill="#fbfdff">
            <circle cx="34" cy="37" r="3.4"/><circle cx="37" cy="30" r="3.6"/><circle cx="43" cy="24" r="3.8"/>
            <circle cx="51" cy="19.5" r="4"/><circle cx="60" cy="18" r="4"/><circle cx="69" cy="19.5" r="4"/>
            <circle cx="77" cy="24" r="3.8"/><circle cx="83" cy="30" r="3.6"/><circle cx="86" cy="37" r="3.4"/>
          </g>
          <path d="M33 44 C35 26 45 17 60 17 C75 17 85 26 87 44 L82 44 C80 30 72 23 60 23 C48 23 40 30 38 44 Z" fill="#fbfdff" stroke="#d7e3f8" stroke-width=".8"/>
          <path d="M41 29 C46 23 52 20 60 20 C68 20 74 23 79 29" stroke="#e3edfb" stroke-width="1.2" fill="none"/>
        </g>
        <!-- 蓝色蝴蝶结 -->
        <g class="df-bow" transform="translate(84 33) rotate(18)">
          <path d="M0 0 L-8 -5 L-8 5 Z" fill="#79aef7" stroke="#4f86e0" stroke-width=".6"/>
          <path d="M0 0 L8 -5 L8 5 Z" fill="#79aef7" stroke="#4f86e0" stroke-width=".6"/>
          <circle r="2.2" fill="#4f86e0"/>
        </g>

        <!-- 眼睛：常态 -->
        <g class="df-eyes df-eyes-open">
          <ellipse cx="49.5" cy="52" rx="6.2" ry="6.9" fill="url(#dfIris)" stroke="#2c3c74" stroke-width="1"/>
          <ellipse cx="70.5" cy="52" rx="6.2" ry="6.9" fill="url(#dfIris)" stroke="#2c3c74" stroke-width="1"/>
          <ellipse cx="49.5" cy="52.6" rx="2.7" ry="3.9" fill="#1b295e"/>
          <ellipse cx="70.5" cy="52.6" rx="2.7" ry="3.9" fill="#1b295e"/>
          <circle cx="47.5" cy="49.3" r="2" fill="#fff"/>
          <circle cx="68.5" cy="49.3" r="2" fill="#fff"/>
          <circle cx="52.1" cy="54.8" r="1" fill="#fff" opacity=".85"/>
          <circle cx="73.1" cy="54.8" r="1" fill="#fff" opacity=".85"/>
          <path d="M42.6 48.2 Q49.5 44.2 56.4 48.2 M63.6 48.2 Q70.5 44.2 77.4 48.2" stroke="#2c3c74" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        </g>
        <!-- 眼睛：笑眯眯 -->
        <g class="df-eyes df-eyes-happy">
          <path d="M43 53 Q49.5 45.8 56 53 M64 53 Q70.5 45.8 77 53" stroke="#2f3f6e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <path d="M43.5 55 Q49.5 57 55.5 55 M64.5 55 Q70.5 57 76.5 55" stroke="#ff9db5" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".6"/>
        </g>
        <!-- 眼睛：困倦 -->
        <g class="df-eyes df-eyes-sleepy">
          <path d="M43 51.5 Q49.5 56 56 51.5 M64 51.5 Q70.5 56 77 51.5" stroke="#2f3f6e" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M44 49 Q49.5 46.8 55 49 M65 49 Q70.5 46.8 76 49" stroke="#3f5591" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".6"/>
          <path d="M42.4 51.5 l-1.6 1.8 M77.6 51.5 l1.6 1.8" stroke="#2f3f6e" stroke-width="1.4" stroke-linecap="round"/>
        </g>
        <!-- 眼睛：泪汪汪 -->
        <g class="df-eyes df-eyes-teary">
          <ellipse cx="49.5" cy="52.5" rx="6.5" ry="7.3" fill="url(#dfIris)" stroke="#2c3c74" stroke-width="1"/>
          <ellipse cx="70.5" cy="52.5" rx="6.5" ry="7.3" fill="url(#dfIris)" stroke="#2c3c74" stroke-width="1"/>
          <ellipse cx="49.5" cy="53" rx="2.8" ry="4" fill="#1b295e"/>
          <ellipse cx="70.5" cy="53" rx="2.8" ry="4" fill="#1b295e"/>
          <circle cx="47.4" cy="49.6" r="2.3" fill="#fff"/>
          <circle cx="68.4" cy="49.6" r="2.3" fill="#fff"/>
          <circle cx="52.3" cy="55.2" r="1.3" fill="#fff" opacity=".9"/>
          <circle cx="73.3" cy="55.2" r="1.3" fill="#fff" opacity=".9"/>
          <path d="M43.2 57.4 Q49.5 61.6 55.8 57.4 M64.2 57.4 Q70.5 61.6 76.8 57.4" stroke="#d6f1ff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".95"/>
          <path d="M42.6 48.6 Q49.5 44.6 56.4 48.6 M63.6 48.6 Q70.5 44.6 77.4 48.6" stroke="#2c3c74" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        </g>

        <!-- 嘴巴 -->
        <g class="df-mouth df-mouth-smile"><path d="M56.5 62 Q60 65 63.5 62" stroke="#b5586e" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>
        <g class="df-mouth df-mouth-open">
          <path d="M54.5 61.5 Q60 63 65.5 61.5 Q64.6 68 60 68 Q55.4 68 54.5 61.5 Z" fill="#f2859a" stroke="#c9647a" stroke-width=".8" stroke-linejoin="round"/>
          <path d="M57.4 65.6 Q60 67.6 62.6 65.6" stroke="#ffc2ce" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        </g>
        <g class="df-mouth df-mouth-shy"><path d="M56.8 63 Q58.4 64.2 60 63 Q61.6 64.2 63.2 63" stroke="#b5586e" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>
        <g class="df-mouth df-mouth-yawn">
          <ellipse cx="60" cy="64.4" rx="3.4" ry="4.2" fill="#ef8ea0" stroke="#c9647a" stroke-width=".8"/>
          <ellipse cx="60" cy="66.6" rx="2" ry="1.5" fill="#ffb7c5"/>
        </g>
        <g class="df-mouth df-mouth-pout"><path d="M56.6 64 Q60 61 63.4 64" stroke="#b5586e" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
      </g>
    </g>
  </g>

  <!-- 情绪道具 -->
  <g class="df-prop df-hearts">
    <path d="M22 33 c-2.8-3.4-8.2-.9-5.4 2.7 l5.4 5.5 5.4-5.5 c2.8-3.6-2.6-6.1-5.4-2.7 Z" fill="#ff7fa6"/>
    <path d="M99 27 c-2.2-2.8-6.4-.7-4.2 2.1 l4.2 4.3 4.2-4.3 c2.2-2.8-2-4.9-4.2-2.1 Z" fill="#ff9ebb"/>
    <path d="M103 51 c-1.7-2.2-5-.6-3.3 1.7 l3.3 3.4 3.3-3.4 c1.7-2.3-1.6-3.9-3.3-1.7 Z" fill="#ffb7cd"/>
  </g>
  <g class="df-prop df-sparkles">
    <path d="M20 21 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2 Z" fill="#ffd75e"/>
    <path d="M99 41 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6-4 -4-1.6 4-1.6 Z" fill="#fff0a0"/>
    <path d="M91 15 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4-3.4 -3.4-1.4 3.4-1.4 Z" fill="#fff"/>
  </g>
  <g class="df-prop df-confetti">
    <circle cx="20" cy="40" r="2.4" fill="#ffd75e"/>
    <circle cx="101" cy="34" r="2.4" fill="#ff8fb1"/>
    <rect x="24" y="54" width="4.2" height="4.2" rx="1.2" fill="#8ec5ff" transform="rotate(20 26 56)"/>
    <rect x="92" y="56" width="4.2" height="4.2" rx="1.2" fill="#b9a7ff" transform="rotate(-15 94 58)"/>
    <path d="M14 47 l3 3 -3 3 -3-3 Z" fill="#7ce0c3"/>
    <path d="M104 47 l3 3 -3 3 -3-3 Z" fill="#ffb26b"/>
  </g>
  <g class="df-prop df-zzz" fill="#6f9ff0" font-family="Arial, 'Segoe UI', sans-serif" font-weight="900">
    <text x="16" y="33" font-size="13">Z</text>
    <text x="26" y="23" font-size="9">z</text>
    <text x="32" y="15" font-size="6.5">z</text>
  </g>
  <g class="df-prop df-tears" fill="#8fd0ff">
    <path d="M38 54 q-6 4 -8 10 q6 1.5 10 -4 Z"/>
    <path d="M82 54 q6 4 8 10 q-6 1.5 -10 -4 Z"/>
    <circle cx="28" cy="69" r="2.1"/>
    <circle cx="93" cy="70" r="2.1"/>
    <circle cx="25" cy="79" r="1.5"/>
    <circle cx="97" cy="80" r="1.5"/>
  </g>
  <g class="df-prop df-bubbles">
    <circle cx="24" cy="40" r="6.4" fill="rgba(191,230,255,.35)" stroke="#9fd7ff" stroke-width="1.3"/>
    <circle cx="12" cy="27" r="4.2" fill="rgba(191,230,255,.3)" stroke="#9fd7ff" stroke-width="1.2"/>
    <circle cx="35" cy="29" r="2.8" fill="rgba(191,230,255,.3)" stroke="#9fd7ff" stroke-width="1.1"/>
    <circle cx="9" cy="46" r="2" fill="rgba(191,230,255,.35)" stroke="#9fd7ff" stroke-width="1"/>
    <path d="M20.6 37.6 a4 4 0 0 1 2.6 -2.2" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  </g>

  <!-- 贴纸字幕 -->
  <g class="df-prop df-sticker df-sticker-shy"><text x="94" y="15" text-anchor="middle" font-size="13" font-weight="900" fill="#ff7fa6" stroke="#fff" stroke-width="3.4" paint-order="stroke" font-family="'Microsoft YaHei','PingFang SC',sans-serif">害羞~</text></g>
  <g class="df-prop df-sticker df-sticker-hehe"><text x="95" y="15" text-anchor="middle" font-size="14" font-weight="900" fill="#7a6cf0" stroke="#fff" stroke-width="3.4" paint-order="stroke" font-family="'Microsoft YaHei','PingFang SC',sans-serif">嘿嘿</text></g>
  <g class="df-prop df-sticker df-sticker-yay"><text x="93" y="16" text-anchor="middle" font-size="14" font-weight="900" fill="#ff9f2e" stroke="#fff" stroke-width="3.6" paint-order="stroke" font-family="'Microsoft YaHei','PingFang SC',sans-serif">好耶!</text></g>
  <g class="df-prop df-sticker df-sticker-sleepy"><text x="94" y="15" text-anchor="middle" font-size="12.5" font-weight="900" fill="#6f9ff0" stroke="#fff" stroke-width="3.4" paint-order="stroke" font-family="'Microsoft YaHei','PingFang SC',sans-serif">好困…</text></g>
  <g class="df-prop df-sticker df-sticker-wronged"><text x="94" y="15" text-anchor="middle" font-size="13" font-weight="900" fill="#4f9cf0" stroke="#fff" stroke-width="3.4" paint-order="stroke" font-family="'Microsoft YaHei','PingFang SC',sans-serif">委屈~</text></g>
  <g class="df-prop df-sticker df-sticker-bubble"><text x="94" y="15" text-anchor="middle" font-size="12.5" font-weight="900" fill="#38a8d8" stroke="#fff" stroke-width="3.4" paint-order="stroke" font-family="'Microsoft YaHei','PingFang SC',sans-serif">咕噜~</text></g>
  <g class="df-prop df-sticker df-sticker-swim"><text x="94" y="15" text-anchor="middle" font-size="12.5" font-weight="900" fill="#2f8fe0" stroke="#fff" stroke-width="3.4" paint-order="stroke" font-family="'Microsoft YaHei','PingFang SC',sans-serif">游呀游</text></g>
</svg>`;

    mount.innerHTML = SVG;
    const el = mount.querySelector(".df-svg");
    const say = (text) => window.BLOG_UI && window.BLOG_UI.petSay && window.BLOG_UI.petSay(text);

    const ACTIONS = [
      {
        id: "shy", name: "害羞",
        quotes: ["别、别一直盯着我看啦……", "才没有害羞，是水太暖了。", "被夸了……鱼鳍都要藏不住了。", "再看，再看就吐你一脸泡泡！"]
      },
      {
        id: "hehe", name: "嘿嘿",
        quotes: ["嘿嘿，被我发现你在摸鱼了吧？", "再看就把你拉进鱼缸一起摸鱼。", "今天也要快乐地吐泡泡呀。", "嘿嘿，文章偷偷写完了一篇。"]
      },
      {
        id: "yay", name: "好耶",
        quotes: ["好耶！文章写完啦！", "好耶！有人来逛我的小站啦！", "冲呀——游到你的主页去！", "好耶！今天也要元气满满。"]
      },
      {
        id: "sleepy", name: "好困",
        quotes: ["好困……再眯一小会儿嘛…", "小鱼也是要睡午觉的。", "代码明天再写啦……Zzz", "呼……别吵，鱼在充电。"]
      },
      {
        id: "wronged", name: "委屈",
        quotes: ["委屈……明明不是鱼鱼的错。", "再不哄我就要泪流成海了。", "鱼鱼叹气，鱼鱼不说。", "呜……我的小鱼干被谁吃了？"]
      },
      {
        id: "bubble", name: "吐泡泡",
        quotes: ["咕噜咕噜……烦恼都飘走啦。", "泡泡说它想去看大海。", "咕嘟。听懂了没？那是鱼语。", "一个泡泡换一个心愿，要不要许？"]
      },
      {
        id: "swim", name: "游呀游",
        quotes: ["游呀游，游到你的主页去了。", "这片海域归我巡逻！", "鱼尾巴一摆，烦恼拜拜。", "让一让，大肥鱼要过境啦。"]
      }
    ];

    let current = -1;
    let autoTimer = null;

    function perform(action, withQuote) {
      el.setAttribute("class", "df-svg act-" + action.id);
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
      set(id, withQuote) {
        const a = ACTIONS.find((x) => x.id === id);
        if (a) perform(a, !!withQuote);
      },
      poke() {
        const dramatic = ACTIONS.filter((a) => ["shy", "hehe", "yay", "wronged"].includes(a.id) && ACTIONS.indexOf(a) !== current);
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
