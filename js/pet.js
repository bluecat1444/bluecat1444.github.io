/* ============================================================
 * 桌宠「大肥鱼」：素材里的蓝发洛丽塔少女
 * 5 段动作：害羞 / 嘿嘿 / 好耶 / 好困 / 委屈
 * 素材已抠成透明序列帧（WebP 雪碧图，5 列 × 6 行，每段 30 帧 @10fps），
 * 用 background-position 逐帧播放，不依赖视频透明通道，所有浏览器都能显示。
 * ============================================================ */
(function () {
  function init() {
    const mount = document.getElementById("pet-cartoon");
    if (!mount) return;

    // 桌宠关键样式随脚本注入：即使浏览器缓存了旧版 style.css，也能正常显示
    if (!document.getElementById("df-pet-style")) {
      const st = document.createElement("style");
      st.id = "df-pet-style";
      st.textContent =
        "#pet-cartoon{position:relative;width:100%;height:100%;overflow:visible;}" +
        ".df-sprite{position:absolute;left:0;top:0;width:100%;height:100%;background-repeat:no-repeat;background-size:500% 600%;background-position:0 0;pointer-events:none;filter:drop-shadow(0 4px 7px rgba(47,86,180,.22));}" +
        ".pet-body{width:126px;height:128px;background:transparent;border:none;box-shadow:none;}" +
        "@media (max-width:640px){.pet-body{width:104px;height:106px;}}";
      document.head.appendChild(st);
    }

    const COLS = 5;
    const ROWS = 6;
    const FRAMES = 30;
    const FPS = 10;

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
        quotes: ["委屈……明明不是鱼鱼错。", "再不哄我就要泪流成海了。", "鱼鱼叹气，鱼鱼不说。", "呜……我的小鱼干被谁吃了？"]
      }
    ];
    ACTIONS.forEach((a) => { a.src = "assets/pet/" + a.id + ".webp"; });

    // 雪碧图容器
    const sprite = document.createElement("div");
    sprite.className = "df-sprite";
    sprite.setAttribute("aria-hidden", "true");
    mount.appendChild(sprite);

    const say = (text) => window.BLOG_UI && window.BLOG_UI.petSay && window.BLOG_UI.petSay(text);

    // 预加载（当前动作立即加载，其余空闲时悄悄缓存）
    const cache = {};
    function preload(action) {
      if (cache[action.id]) return cache[action.id];
      const img = new Image();
      img.decoding = "async";
      img.src = action.src;
      cache[action.id] = img;
      return img;
    }

    let current = -1;      // 当前动作下标
    let frame = 0;         // 当前帧
    let lastTs = 0;        // 上一帧时间戳

    function paint() {
      const col = frame % COLS;
      const row = Math.floor(frame / COLS) % ROWS;
      sprite.style.backgroundPosition =
        (COLS > 1 ? (col * 100) / (COLS - 1) : 0).toFixed(2) + "% " +
        (ROWS > 1 ? (row * 100) / (ROWS - 1) : 0).toFixed(2) + "%";
    }

    function tick(ts) {
      window.requestAnimationFrame(tick);
      if (current < 0 || document.hidden) return;
      if (!lastTs) lastTs = ts;
      const step = 1000 / FPS;
      if (ts - lastTs >= step) {
        // 卡顿/切后台回来时不要连跳多帧
        const adv = Math.min(3, Math.floor((ts - lastTs) / step));
        lastTs += adv * step;
        frame = (frame + adv) % FRAMES;
        paint();
      }
    }

    function perform(action, withQuote) {
      const idx = ACTIONS.indexOf(action);
      if (idx < 0) return;
      const changed = idx !== current;
      current = idx;
      mount.setAttribute("class", "df-pet act-" + action.id);
      preload(action);
      sprite.style.backgroundImage = 'url("' + action.src + '")';
      if (changed) {
        frame = 0;
        lastTs = 0;
        paint();
      }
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

    let autoTimer = null;
    function startAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => {
        if (document.hidden) return;
        perform(randomAction(current), Math.random() < 0.45);
      }, 5200);
    }

    window.BLOG_PET = {
      actions: ACTIONS,
      current: () => ACTIONS[current],
      set(id, withQuote) {
        const a = ACTIONS.find((x) => x.id === id);
        if (a) perform(a, !!withQuote);
      },
      poke() {
        const dramatic = ACTIONS.filter((a) => a.id !== "sleepy" && ACTIONS.indexOf(a) !== current);
        const pick = dramatic.length ? dramatic[Math.floor(Math.random() * dramatic.length)] : randomAction(current);
        perform(pick, true);
        clearInterval(autoTimer);
        startAuto();
      }
    };

    perform(ACTIONS[0], false);
    paint();
    window.requestAnimationFrame(tick);
    startAuto();

    // 空闲时预加载其余动作，切换时零等待
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));
    idle(() => { ACTIONS.forEach((a) => preload(a)); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
