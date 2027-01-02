/* ============================================================
 * 桌宠「大肥鱼」：素材里的蓝发洛丽塔少女
 * 5 段透明动画桌宠：害羞 / 嘿嘿 / 好耶 / 好困 / 委屈
 * 动画为抠除黑底的 VP9 透明 WebM，可循环播放
 * ============================================================ */
(function () {
  function init() {
    const mount = document.getElementById("pet-cartoon");
    if (!mount) return;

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
      }
    ];

    const clips = {};
    ACTIONS.forEach((a) => {
      const v = document.createElement("video");
      v.className = "df-clip clip-" + a.id;
      v.muted = true;
      v.defaultMuted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
      v.setAttribute("aria-hidden", "true");
      v.preload = "none";
      v.src = "assets/pet/" + a.id + ".webm";
      mount.appendChild(v);
      clips[a.id] = v;
    });

    const say = (text) => window.BLOG_UI && window.BLOG_UI.petSay && window.BLOG_UI.petSay(text);

    let current = -1;
    let autoTimer = null;

    function perform(action, withQuote) {
      mount.setAttribute("class", "df-pet act-" + action.id);
      current = ACTIONS.indexOf(action);

      Object.keys(clips).forEach((id) => { if (id !== action.id) clips[id].pause(); });
      const v = clips[action.id];
      if (v) {
        if (v.preload !== "auto") v.preload = "auto";
        try {
          v.currentTime = 0;
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } catch (e) { /* 视频还没就绪时忽略 */ }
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

    function startAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => {
        if (document.hidden) return;
        perform(randomAction(current), Math.random() < 0.45);
      }, 4800);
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
    startAuto();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
