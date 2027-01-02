/* ============================================================
 * 全站公共外壳与交互：壁纸轮播 / 导航 / 昼夜主题 / 搜索 / 音乐 / 桌宠 / 弹幕
 * ============================================================ */
(function () {
  const DATA = window.BLOG_DATA;
  const CFG = DATA.config;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => window.Markdown.escapeHtml(s);

  const store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem("xhblog_" + key)) ?? fallback; }
      catch { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem("xhblog_" + key, JSON.stringify(val)); } catch {}
    }
  };

  /* ---------------- Toast ---------------- */
  function toast(msg) {
    let box = $("#toast-container");
    if (!box) {
      box = document.createElement("div");
      box.id = "toast-container";
      document.body.appendChild(box);
    }
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; }, 2200);
    setTimeout(() => el.remove(), 2600);
  }

  async function copyText(text, label = "内容") {
    try {
      await navigator.clipboard.writeText(text);
      toast("✨ " + label + "已复制到剪贴板");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      toast("✨ " + label + "已复制到剪贴板");
    }
  }

  /* ---------------- 外壳 ---------------- */
  function buildShell() {
    // 背景与装饰层
    const bg = document.createElement("div");
    bg.id = "bg-layer";
    bg.innerHTML = `<div id="bg-tint"></div>`;
    document.body.prepend(bg);

    const petals = document.createElement("div");
    petals.id = "petal-layer";
    for (let i = 0; i < 14; i++) {
      const p = document.createElement("i");
      p.className = "petal";
      const size = 6 + Math.random() * 9;
      p.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size * 1.3}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 16}s;opacity:${0.3 + Math.random() * 0.4};`;
      petals.appendChild(p);
    }
    document.body.prepend(petals);

    const danmaku = document.createElement("div");
    danmaku.id = "danmaku-layer";
    document.body.prepend(danmaku);

    // 顶栏
    const nav = document.createElement("header");
    nav.className = "navbar";
    const current = location.pathname.split("/").pop() || "index.html";
    nav.innerHTML = `
      <div class="nav-inner">
        <a class="brand" href="index.html">${esc(CFG.navTitle)}<span class="sep">${esc(CFG.navSuffix)}</span>${esc(CFG.navAfter)}</a>
        <nav class="nav-links">
          ${DATA.nav.map((n) => `<a class="nav-link ${n.href === current ? "active" : ""}" href="${n.href}">${esc(n.name)}</a>`).join("")}
        </nav>
        <div class="nav-actions">
          <button class="kbd-hint" type="button" id="nav-search" title="搜索文章 (Ctrl+K)">🔍 搜索 <kbd>Ctrl K</kbd></button>
          <button class="icon-btn" type="button" id="nav-theme" title="切换昼夜模式">🌙</button>
        </div>
      </div>`;
    document.body.prepend(nav);

    // 移动端可拖拽触发球 + 圆盘菜单
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "mobile-trigger";
    trigger.setAttribute("aria-label", "打开导航菜单");
    trigger.innerHTML = "<span></span><span></span><span></span>";
    document.body.appendChild(trigger);

    const overlay = document.createElement("div");
    overlay.className = "radial-overlay";
    const wheel = document.createElement("div");
    wheel.className = "radial-wheel";
    DATA.nav.forEach((n, i) => {
      const angle = (-90 + i * (360 / DATA.nav.length)) * Math.PI / 180;
      const r = 116;
      const x = 150 + Math.cos(angle) * r;
      const y = 150 + Math.sin(angle) * r;
      const a = document.createElement("a");
      a.className = "radial-item";
      a.href = n.href;
      a.textContent = n.name;
      a.style.left = x + "px";
      a.style.top = y + "px";
      wheel.appendChild(a);
    });
    wheel.innerHTML += `<button type="button" class="radial-core" aria-label="关闭菜单"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>`;
    overlay.appendChild(wheel);
    document.body.appendChild(overlay);

    // 桌宠大肥鱼
    const pet = document.createElement("div");
    pet.className = "pet-widget";
    pet.id = "pet-widget";
    const savedPos = store.get("petPos", null);
    if (savedPos) {
      pet.style.right = "auto";
      pet.style.bottom = "auto";
      pet.style.left = savedPos.left + "px";
      pet.style.top = savedPos.top + "px";
    }
    pet.innerHTML = `<div class="pet-bubble" id="pet-bubble"></div><div class="pet-body" id="pet-body" title="点我一下，大肥鱼会害羞或者吐泡泡~"><div id="pet-cartoon"></div></div>`;
    document.body.appendChild(pet);

    // 回顶按钮
    const backTop = document.createElement("button");
    backTop.type = "button";
    backTop.className = "back-top";
    backTop.title = "回到顶部";
    backTop.textContent = "↑";
    document.body.appendChild(backTop);

    // 搜索弹窗
    const searchMask = document.createElement("div");
    searchMask.className = "modal-mask";
    searchMask.id = "search-modal";
    searchMask.innerHTML = `
      <div class="modal-box">
        <input class="search-input" id="site-search-input" type="search" placeholder="搜索文章标题、摘要或说说…" autocomplete="off">
        <div class="search-results" id="site-search-results"></div>
      </div>`;
    document.body.appendChild(searchMask);

    // 灯箱弹窗
    const lightbox = document.createElement("div");
    lightbox.className = "modal-mask";
    lightbox.id = "lightbox-modal";
    lightbox.innerHTML = `<div class="modal-box lightbox-box" id="lightbox-content"></div>`;
    document.body.appendChild(lightbox);

    // 页脚
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="footer-live">
        <span>⏱ 小站已运行 <b data-uptime>—</b></span>
        <span class="footer-live-sep">·</span>
        <span>👣 累计访问 <b data-visit-total>—</b> 次</span>
        <span class="footer-live-sep">·</span>
        <span>🌤 今日来访 <b data-visit-today>—</b> 次</span>
      </div>
      <div class="badges">
        <span class="badge">✨ 纯静态 HTML/CSS/JS</span>
        <span class="badge">🪟 Glassmorphism</span>
        <span class="badge">📦 GitHub Pages</span>
        <span class="badge">🐟 大肥鱼常驻</span>
      </div>
      <div>© ${new Date().getFullYear()} ${esc(CFG.author)} · ${esc(CFG.icpText)} · 建于 ${esc(CFG.buildDate)}</div>
      <div style="margin-top:6px"><a href="${esc(CFG.github)}" target="_blank" rel="noopener noreferrer">GitHub</a> · 灵感来自 XinghuisamaBlogs · <a href="javascript:void(0)" data-disclaimer-open>免责声明</a></div>`;

    // 免责声明弹窗
    const disMask = document.createElement("div");
    disMask.className = "modal-mask";
    disMask.id = "disclaimer-modal";
    disMask.innerHTML = `
      <div class="modal-box disclaimer-box">
        <h2 style="margin:0 0 12px;font-size:18px">⚖️ 免责声明</h2>
        <div class="disclaimer-text">
          <p><b>一、站点性质</b>：本站（bluecat1444.github.io）为个人非营利性兴趣小站，内容仅供学习交流与技术分享参考，不构成任何商业建议或投资依据。</p>
          <p><b>二、版权说明</b>：本站文章、代码与页面设计均为站长原创，转载请著名出处并附原文链接；页面中引用的第三方素材（包括但不限于字体、图标、音乐、开源项目等）版权归原作者所有，如有侵权请联系站长，将在核实后第一时间删除。</p>
          <p><b>三、留言内容</b>：留言板内容均为访客自主发表，仅代表留言者个人观点，与本站立场无关；本站依法依规对违法违规、侵犯他人权益的内容不予展示，发现后有权直接删除，欢迎广大网友监督举报。</p>
          <p><b>四、法律责任</b>：本站承诺遵守《中华人民共和国网络安全法》《互联网信息服务管理办法》等法律法规，不发布、不传播违法有害信息。因使用本站内容而产生的任何直接或间接损失，本站不承担责任。</p>
          <p><b>五、声明生效</b>：继续浏览并使用本站，即视为您已阅读并同意本声明全部内容。本声明最终解释权归站长所有。</p>
        </div>
        <button type="button" class="disclaimer-close">我知道了</button>
      </div>`;
    document.body.appendChild(disMask);
    disMask.addEventListener("click", (e) => {
      if (e.target === disMask || e.target.closest("[data-disclaimer-close], .disclaimer-close")) disMask.classList.remove("open");
    });
    footer.querySelector("[data-disclaimer-open]").addEventListener("click", () => disMask.classList.add("open"));
    document.body.appendChild(footer);

    // 阅读进度条
    const progress = document.createElement("div");
    progress.id = "reading-progress";
    document.body.appendChild(progress);
  }

  /* ---------------- 壁纸轮播 ---------------- */
  let bgTimer = null;
  function applyTheme(initial = false) {
    const dark = store.get("dark", false);
    document.documentElement.classList.toggle("dark", dark);
    const btn = $("#nav-theme");
    if (btn) btn.textContent = dark ? "☀️" : "🌙";
    const groupId = store.get("group", DATA.wallpapers[0].id);
    const group = DATA.wallpapers.find((g) => g.id === groupId) || DATA.wallpapers[0];
    const layer = $("#bg-layer");
    $$(".bg-slide", layer).forEach((n) => n.remove());
    group.images.forEach((src, i) => {
      const d = document.createElement("div");
      d.className = "bg-slide" + (i === 0 ? " active" : "");
      d.style.backgroundImage = `url("${src}")`;
      layer.appendChild(d);
    });
    let index = 0;
    clearInterval(bgTimer);
    if (group.images.length > 1) {
      bgTimer = setInterval(() => {
        const slides = $$(".bg-slide", layer);
        if (slides.length < 2) return;
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
      }, 10000);
    }
    if (!initial) {
      window.dispatchEvent(new CustomEvent("blog:themechanged", { detail: { dark, groupId } }));
    }
  }

  /* ---------------- 弹幕 ---------------- */
  function startDanmaku() {
    const layer = $("#danmaku-layer");
    const list = DATA.danmaku;
    let i = 0;
    function spawn() {
      if (document.hidden) return;
      const el = document.createElement("span");
      el.className = "danmaku-item";
      el.textContent = list[i % list.length];
      i++;
      el.style.top = (8 + Math.random() * 66) + "%";
      el.style.animationDuration = (14 + Math.random() * 8) + "s";
      layer.appendChild(el);
      setTimeout(() => el.remove(), 23000);
    }
    setTimeout(spawn, 1800);
    setInterval(spawn, 5500);
  }

  /* ---------------- 音乐：真实曲目（Audio）+ Web Audio 合成氛围曲 ---------------- */
  const music = (function () {
    let ctx = null;            // Web Audio 上下文（合成曲用）
    let timer = null;          // 合成曲音符定时器
    let progressTimer = null;  // 合成曲进度定时器
    let audio = null;          // 真实曲目的 <audio>
    let index = store.get("track", 0);
    if (!(index >= 0 && index < DATA.tracks.length)) index = 0;
    let playing = false;
    let elapsed = 0;
    let step = 0;
    const listeners = [];

    function notify() { listeners.forEach((fn) => fn(state())); }
    function cur() { return DATA.tracks[index]; }
    function state() {
      const t = cur();
      let total = parseDuration(t.duration);
      if (!t.synth && audio && isFinite(audio.duration) && audio.duration > 0) total = audio.duration;
      return { index, track: t, playing, elapsed, total };
    }

    function playNote(freq, when, dur, vol = 0.075) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, when);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, when);
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(vol, when + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(when);
      osc.stop(when + dur + 0.05);
    }

    function synthTick() {
      if (!ctx) return;
      const t = cur();
      const now = ctx.currentTime;
      const scale = t.scale;
      const pattern = [0, 2, 4, 3, 5, 3, 2, 1, 0, 3, 4, 2];
      const note = scale[pattern[step % pattern.length] % scale.length];
      playNote(note, now, 1.7, 0.07);
      if (step % 4 === 0) playNote(scale[0] / 2, now, 2.4, 0.045);
      step++;
    }

    function ensureAudio() {
      if (!audio) {
        audio = new Audio();
        audio.preload = "none";
        audio.addEventListener("timeupdate", () => {
          if (!playing || cur().synth) return;
          elapsed = audio.currentTime || 0;
          notify();
        });
        audio.addEventListener("loadedmetadata", () => { if (!cur().synth) notify(); });
        audio.addEventListener("ended", () => { if (!cur().synth) select(index + 1, true); });
        audio.addEventListener("error", () => {
          if (cur().synth || !playing) return;
          playing = false;
          elapsed = 0;
          toast("这首音频没加载出来，换一首试试～");
          notify();
        });
      }
      return audio;
    }

    function startSynth() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { toast("当前浏览器不支持 Web Audio，换一首真实曲目试试～"); return false; }
      if (!ctx) ctx = new AC();
      if (ctx.state === "suspended") ctx.resume();
      clearInterval(timer);
      synthTick();
      timer = setInterval(synthTick, cur().tempo || 600);
      const total = parseDuration(cur().duration);
      clearInterval(progressTimer);
      progressTimer = setInterval(() => {
        elapsed = (elapsed + 1) % total;
        notify();
      }, 1000);
      return true;
    }

    function play() {
      const t = cur();
      if (t.synth) {
        if (!startSynth()) return;
        playing = true;
        notify();
        return;
      }
      const a = ensureAudio();
      if (a.dataset.track !== String(index)) {
        a.src = t.src;
        a.dataset.track = String(index);
      }
      playing = true;
      const p = a.play();
      if (p && p.catch) p.catch(() => { /* 被浏览器拦截或加载失败时，error 事件会兜底 */ });
      notify();
    }

    function pause() {
      playing = false;
      if (cur().synth) {
        clearInterval(timer); timer = null;
        clearInterval(progressTimer); progressTimer = null;
        if (ctx && ctx.state === "running") { try { ctx.suspend(); } catch (e) { /* ignore */ } }
      } else if (audio) {
        audio.pause();
      }
      notify();
    }

    function toggle() { if (playing) pause(); else play(); }

    function select(i, autoplay) {
      const wantPlay = autoplay === undefined ? playing : !!autoplay;
      // 先停掉当前声源
      clearInterval(timer); timer = null;
      clearInterval(progressTimer); progressTimer = null;
      if (ctx && ctx.state === "running") { try { ctx.suspend(); } catch (e) { /* ignore */ } }
      if (audio) audio.pause();
      index = (i + DATA.tracks.length) % DATA.tracks.length;
      store.set("track", index);
      elapsed = 0; step = 0; playing = false;
      if (!cur().synth) {
        const a = ensureAudio();
        a.src = cur().src;
        a.dataset.track = String(index);
      }
      if (wantPlay) play(); else notify();
    }

    return {
      state, toggle,
      next: () => select(index + 1, playing),
      prev: () => select(index - 1, playing),
      select,
      onUpdate(fn) { listeners.push(fn); fn(state()); }
    };
  })();

  function parseDuration(s) {
    const [m, sec] = String(s || "3:00").split(":").map(Number);
    return (m || 0) * 60 + (sec || 0);
  }
  function fmtTime(sec) {
    return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
  }

  /* ---------------- 搜索 ---------------- */
  function openSearch() {
    const mask = $("#search-modal");
    mask.classList.add("open");
    const input = $("#site-search-input");
    input.value = "";
    renderSearch("");
    setTimeout(() => input.focus(), 50);
  }
  function closeModals() {
    $$(".modal-mask.open").forEach((m) => m.classList.remove("open"));
  }
  function renderSearch(q) {
    const key = q.trim().toLowerCase();
    const box = $("#site-search-results");
    const posts = DATA.posts.filter((p) => !key || (p.title + p.description + p.tags.join(" ")).toLowerCase().includes(key));
    const moments = DATA.moments.filter((m) => !key || (m.text + m.tag).toLowerCase().includes(key));
    if (!posts.length && !moments.length) {
      box.innerHTML = `<div class="empty-state">没有找到相关内容，换个词试试？</div>`;
      return;
    }
    box.innerHTML =
      posts.map((p) => `<a class="search-result" href="post.html?slug=${encodeURIComponent(p.slug)}"><strong>📄 ${esc(p.title)}</strong><span>${esc(p.date)} · ${esc(p.tags.join(" / "))}</span></a>`).join("") +
      moments.map((m) => `<a class="search-result" href="moments.html"><strong>💬 ${esc(m.text.slice(0, 48))}${m.text.length > 48 ? "…" : ""}</strong><span>${esc(m.date)} · 说说</span></a>`).join("");
  }

  /* ---------------- 交互绑定 ---------------- */
  function bindEvents() {
    $("#nav-theme").addEventListener("click", () => {
      const dark = !document.documentElement.classList.contains("dark");
      store.set("dark", dark);
      applyTheme();
    });
    $("#nav-search").addEventListener("click", openSearch);
    $("#site-search-input").addEventListener("input", (e) => renderSearch(e.target.value));
    $$(".modal-mask").forEach((mask) => {
      mask.addEventListener("click", (e) => { if (e.target === mask) closeModals(); });
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
      if (e.key === "Escape") closeModals();
    });
    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest(".copy-code");
      if (copyBtn) copyText(copyBtn.dataset.copy || "", "代码");
      const searchTrigger = e.target.closest("[data-open-search]");
      if (searchTrigger) { e.preventDefault(); openSearch(); }
      const photo = e.target.closest("[data-lightbox]");
      if (photo) {
        document.getElementById("lightbox-content").innerHTML =
          `<img src="${esc(photo.dataset.lightbox)}" alt="${esc(photo.dataset.title || "")}"><p>${esc(photo.dataset.title || "")}</p>`;
        $("#lightbox-modal").classList.add("open");
      }
    });

    // 导航自动隐藏 / 回顶 / 阅读进度
    let lastY = 0;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      const nav = $(".navbar");
      nav.classList.toggle("hidden-nav", y > lastY && y > 100);
      lastY = y;
      $(".back-top").classList.toggle("show", y > 360);
      const bar = $("#reading-progress");
      if (bar && document.body.dataset.page === "post") {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
      }
    }, { passive: true });
    $(".back-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // 移动端圆盘菜单 + 可拖拽触发球
    const trigger = $(".mobile-trigger");
    const overlay = $(".radial-overlay");
    let dragStartY = 0, moved = false, baseTop = 50;
    trigger.addEventListener("pointerdown", (e) => {
      dragStartY = e.clientY;
      moved = false;
      baseTop = (parseFloat(trigger.style.top) || 50);
      trigger.setPointerCapture(e.pointerId);
    });
    trigger.addEventListener("pointermove", (e) => {
      const dy = e.clientY - dragStartY;
      if (Math.abs(dy) > 6) moved = true;
      if (moved) {
        const pct = Math.min(72, Math.max(28, baseTop + dy / window.innerHeight * 100));
        trigger.style.top = pct + "%";
        trigger.style.transform = "translateY(-50%)";
      }
    });
    trigger.addEventListener("pointerup", () => {
      if (!moved) overlay.classList.add("open");
    });
    $(".radial-core").addEventListener("click", () => overlay.classList.remove("open"));
    overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.classList.remove("open"); });

    // 桌宠拖动 / 点击吐槽
    const pet = $("#pet-widget");
    const body = $("#pet-body");
    const bubble = $("#pet-bubble");
    let bubbleTimer = null;
    function say(text) {
      bubble.textContent = text;
      bubble.classList.add("show");
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 3200);
    }
    window.BLOG_UI.petSay = say;
    setTimeout(() => say("咕噜……大肥鱼游过来啦，点我试试～"), 1400);

    let pDown = false, pMoved = false, sx = 0, sy = 0, ox = 0, oy = 0;
    body.addEventListener("pointerdown", (e) => {
      pDown = true; pMoved = false;
      sx = e.clientX; sy = e.clientY;
      const r = pet.getBoundingClientRect();
      ox = sx - r.left; oy = sy - r.top;
      body.setPointerCapture(e.pointerId);
    });
    body.addEventListener("pointermove", (e) => {
      if (!pDown) return;
      if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 6) {
        pMoved = true;
        pet.style.right = "auto"; pet.style.bottom = "auto";
        const bw = body.offsetWidth || 100, bh = body.offsetHeight || 106;
        const left = Math.max(4, Math.min(window.innerWidth - bw - 4, e.clientX - ox));
        const top = Math.max(4, Math.min(window.innerHeight - bh - 4, e.clientY - oy));
        pet.style.left = left + "px"; pet.style.top = top + "px";
      }
    });
    body.addEventListener("pointerup", () => {
      if (!pDown) return;
      pDown = false;
      if (pMoved) {
        store.set("petPos", { left: parseFloat(pet.style.left), top: parseFloat(pet.style.top) });
      } else if (window.BLOG_PET && typeof window.BLOG_PET.poke === "function") {
        window.BLOG_PET.poke();
      } else {
        const quotes = DATA.petQuotes;
        say(quotes[Math.floor(Math.random() * quotes.length)]);
      }
    });
  }

  /* ---------------- 小站运行时间 ----------------
   * 从建站日期（北京时间 00:00）开始实时计时，所有带 data-uptime / data-uptime-days 的元素每秒刷新一次
   */
  const pad2 = (n) => String(n).padStart(2, "0");
  const uptimeStart = (() => {
    const t = Date.parse((CFG.buildDate || "2027-01-01") + "T00:00:00+08:00");
    return isNaN(t) ? Date.now() : t;
  })();
  function uptimeInfo() {
    let s = Math.max(0, Math.floor((Date.now() - uptimeStart) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60);
    return { d, h, m, s: s % 60 };
  }
  function uptimeText() {
    const u = uptimeInfo();
    return `${u.d} 天 ${pad2(u.h)} 时 ${pad2(u.m)} 分 ${pad2(u.s)} 秒`;
  }
  function refreshUptime() {
    $$("[data-uptime]").forEach((el) => { el.textContent = uptimeText(); });
    $$("[data-uptime-days]").forEach((el) => { el.textContent = uptimeInfo().d + " 天"; });
  }
  function startUptime() {
    refreshUptime();
    setInterval(refreshUptime, 1000);
  }

  /* ---------------- 访客留痕 ----------------
   * · 全局：Abacus 免费计数（总访问 + 今日访问，按北京时间分日），同一浏览器 30 分钟内只计一次
   * · 本机：localStorage 记录初次来访、上次来访与本机来访次数（按会话计）
   */
  const visits = (function () {
    const V = CFG.visits || {};
    const base = String(V.counterBase || "https://abacus.jasoncameron.dev").replace(/\/$/, "");
    const ns = V.namespace || "bluecat1444-blog";
    const state = { total: null, today: null, mine: null, first: null, last: 0, ready: false };
    let started = false;

    const dayKey = () => new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, "");
    const fmtTime = (ts) => {
      const d = new Date(ts);
      return `${d.getFullYear()}.${pad2(d.getMonth() + 1)}.${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    };
    async function fetchKey(kind, key) {
      const res = await fetch(`${base}/${kind}/${encodeURIComponent(ns)}/${encodeURIComponent(key)}`, { cache: "no-store" });
      if (!res.ok) throw new Error("http " + res.status);
      const data = await res.json();
      return typeof data.value === "number" ? data.value : 0;
    }

    function render() {
      $$("[data-visit-total]").forEach((el) => { el.textContent = state.total == null ? "—" : state.total; });
      $$("[data-visit-today]").forEach((el) => { el.textContent = state.today == null ? "—" : state.today; });
      $$("[data-visit-mine]").forEach((el) => { el.textContent = state.mine == null ? "—" : state.mine; });
      $$("[data-visit-first]").forEach((el) => { el.textContent = state.first ? fmtTime(state.first) : "—"; });
      $$("[data-visit-last]").forEach((el) => { el.textContent = state.last ? fmtTime(state.last) : "初次到访"; });
    }

    async function run() {
      if (started) return;
      started = true;
      let seen = null;
      try { seen = sessionStorage.getItem("xhblog_seen"); } catch (e) { /* ignore */ }

      let fresh = false;
      if (seen) {
        const foot = store.get("foot", null) || {};
        state.mine = foot.count || 1;
        state.first = foot.first || Date.now();
        state.last = 0;
        // 同一会话内直接复用已取到的数字，避免翻页时反复请求接口
        let cached = null;
        try { cached = JSON.parse(sessionStorage.getItem("xhblog_visit_cache") || "null"); } catch (e) { /* ignore */ }
        if (cached && typeof cached.total === "number") {
          state.total = cached.total;
          state.today = cached.today;
          state.ready = true;
          render();
          return;
        }
      } else {
        const t = Date.now();
        const foot = store.get("foot", null);
        state.first = foot && foot.first ? foot.first : t;
        state.last = foot && foot.last ? foot.last : 0;
        state.mine = foot && foot.count ? foot.count + 1 : 1;
        store.set("foot", { first: state.first, last: t, count: state.mine });
        try { sessionStorage.setItem("xhblog_seen", "1"); } catch (e) { /* ignore */ }
        fresh = true;
      }
      render();

      const now = Date.now();
      const lastHit = store.get("lastHit", 0);
      const countNow = fresh && (now - lastHit > 30 * 60 * 1000);
      if (countNow) store.set("lastHit", now);
      try {
        const totalP = fetchKey(countNow ? "hit" : "get", "visits");
        const todayP = fetchKey(countNow ? "hit" : "get", "day-" + dayKey());
        const [total, today] = await Promise.all([totalP, todayP]);
        state.total = total;
        state.today = today;
        try { sessionStorage.setItem("xhblog_visit_cache", JSON.stringify({ total, today })); } catch (e) { /* ignore */ }
      } catch (e) { /* 接口不可用时保持 "—"，本机足迹照常工作 */ }
      state.ready = true;
      render();
    }

    return { run, render, state };
  })();

  /* ---------------- 对外 UI 工具 ---------------- */
  window.BLOG_UI = { toast, copyText, closeModals, music, store, esc, $, applyTheme, petSay: () => {}, visits, uptimeText };

  document.addEventListener("DOMContentLoaded", () => {
    buildShell();
    applyTheme(true);
    bindEvents();
    startDanmaku();
    if (typeof window.renderBlogPage === "function") window.renderBlogPage();
    startUptime();
    visits.run();
  });
})();
