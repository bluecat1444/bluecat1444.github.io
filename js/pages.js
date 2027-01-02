/* ============================================================
 * 各页面内容渲染：由 body[data-page] 驱动，纯静态、无路由依赖
 * ============================================================ */
(function () {
  const D = window.BLOG_DATA;
  const U = () => window.BLOG_UI;
  const esc = (s) => window.Markdown.escapeHtml(s);
  const md = (s) => window.Markdown.render(s);
  const root = () => document.getElementById("page-root");
  const fmtDate = (d) => String(d || "").replace(/-/g, ".");

  function searchBar() {
    return `<div class="search-bar glass glass-hover" data-open-search>
      <span>🔍</span><span>搜一搜文章、标签与碎碎念…</span>
      <span class="spacer"></span><kbd>Ctrl K</kbd>
    </div>`;
  }

  function profileCard() {
    const c = D.config;
    return `<div class="glass glass-hover profile-card">
      <div class="profile-top">
        <div class="avatar-wrap"><img src="${c.avatar}" alt="${esc(c.author)} 的头像"></div>
        <div>
          <h1 class="profile-name">${esc(c.author)}</h1>
          <p class="profile-bio">${esc(c.bio)}</p>
        </div>
      </div>
      <div class="profile-bottom">
        <div class="stats">
          <div class="stat"><div class="stat-num">${D.posts.length}</div><div class="stat-label">文章</div></div>
          <div class="stat-divider"></div>
          <div class="stat"><div class="stat-num">${D.moments.length}</div><div class="stat-label">说说</div></div>
          <div class="stat-divider"></div>
          <div class="stat"><div class="stat-num">${D.wallpapers.length}</div><div class="stat-label">壁纸</div></div>
        </div>
        <div class="socials" id="social-buttons">
          <a class="social-btn" href="${esc(c.github)}" target="_blank" rel="noopener noreferrer" title="GitHub">GitHub</a>
          <button class="social-btn" type="button" data-copy="${esc(c.email)}" data-label="邮箱" title="点击复制邮箱">✉️ 邮箱</button>
          <button class="social-btn" type="button" data-copy="${esc(c.qq)}" data-label="QQ号" title="点击复制 QQ">QQ</button>
          <button class="social-btn" type="button" data-copy="${esc(c.wechat)}" data-label="微信号" title="点击复制微信">微信</button>
        </div>
      </div>
    </div>`;
  }

  function musicCard(compact = true) {
    const t = D.tracks[0];
    return `<div class="glass music-card" data-music-card="${compact ? "compact" : "full"}">
      <div>
        <div class="card-heading"><span>🎵 云端留声机</span><span class="dot"></span></div>
        <div class="music-main">
          <div class="music-disc" data-disc><img class="disc-cover" data-disc-cover alt="" hidden><span data-disc-emoji>${t.mood}</span></div>
          <div>
            <div class="music-title" data-title>${esc(t.title)}</div>
            <div class="music-artist" data-artist>${esc(t.artist)}${t.synth ? " · 实时合成" : ""}</div>
          </div>
        </div>
        <div class="music-progress"><i data-progress></i></div>
        <div class="music-times"><span data-elapsed>00:00</span><span data-duration>${esc(t.duration)}</span></div>
      </div>
      <div class="music-controls">
        <button class="ctrl-btn" type="button" data-prev title="上一首">⏮</button>
        <button class="ctrl-btn play-btn" type="button" data-toggle title="播放 / 暂停">▶</button>
        <button class="ctrl-btn" type="button" data-next title="下一首">⏭</button>
      </div>
    </div>`;
  }

  function lyricBar() {
    return `<div class="glass lyric-bar"><span class="music-note">♪</span><span data-lyric>${esc(D.lyrics[0])}</span></div>`;
  }

  function themeCard() {
    const current = U().store.get("group", D.wallpapers[0].id);
    const dark = document.documentElement.classList.contains("dark");
    return `<div class="glass theme-card">
      <div class="card-heading"><span>🎨 切换氛围</span><span class="dot"></span></div>
      <div class="theme-grid">
        ${D.wallpapers.map((g) => `<button type="button" class="theme-chip ${g.id === current ? "active" : ""}" data-group="${g.id}"><span class="emoji">${g.icon}</span>${esc(g.name)}</button>`).join("")}
      </div>
      <div class="mode-row">
        <span class="mode-label" data-mode-label>${dark ? "🌙 夜间模式" : "☀️ 日间模式"}</span>
        <button type="button" class="switch ${dark ? "on" : ""}" data-mode-switch aria-label="切换昼夜模式"></button>
      </div>
    </div>`;
  }

  function dashboardCard() {
    return `<div class="glass dashboard-card">
      <div class="card-heading"><span>📊 站点仪表盘</span><span class="dot"></span></div>
      <div class="dashboard-list">
        <div class="dashboard-row"><span>已发布文章</span><b>${D.posts.length} 篇</b></div>
        <div class="dashboard-row"><span>云端杂谈</span><b>${D.moments.length} 条</b></div>
        <div class="dashboard-row"><span>相册收藏</span><b>${D.photos.length} 张${D.photos.length ? "" : " · 待添加"}</b></div>
        <div class="dashboard-row"><span>壁纸分组</span><b>${D.wallpapers.length} 组</b></div>
        <div class="dashboard-row"><span>托管方式</span><b>GitHub Pages</b></div>
        <div class="dashboard-row"><span>建站日期</span><b>${esc(D.config.buildDate)}</b></div>
        <div class="dashboard-row"><span>小站已运行</span><b data-uptime-days>—</b></div>
      </div>
    </div>`;
  }

  function toolboxCard() {
    return `<div class="glass tool-card">
      <div class="card-heading"><span>🧰 快捷入口</span><span class="dot"></span></div>
      <div class="theme-grid">
        <a class="theme-chip" href="posts.html"><span class="emoji">📚</span>全部文章</a>
        <a class="theme-chip" href="archive.html"><span class="emoji">🗂️</span>时光归档</a>
        <a class="theme-chip" href="photowall.html"><span class="emoji">🖼️</span>照片墙</a>
        <a class="theme-chip" href="friends.html"><span class="emoji">🔗</span>交换友链</a>
        <a class="theme-chip" href="guestbook.html"><span class="emoji">✍️</span>留言板</a>
      </div>
      <p class="page-sub" style="margin-top:14px;font-size:12px">提示：右下角的大肥鱼可以拖动，点一下会害羞、嘿嘿、好耶、好困或委屈~</p>
    </div>`;
  }

  function postCard(p) {
    return `<a class="glass glass-hover post-card" href="post.html?slug=${encodeURIComponent(p.slug)}">
      <div class="cover"><img src="${esc(p.cover || D.config.defaultCover)}" alt="${esc(p.title)}" loading="lazy"></div>
      <div class="post-card-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <div class="meta">
          <span>${fmtDate(p.date)} · ${esc(p.reading || "3 分钟")}</span>
          <span>${p.tags.slice(0, 2).map((t) => `<span class="tag-pill">${esc(t)}</span>`).join(" ")}</span>
        </div>
      </div>
    </a>`;
  }

  function bindShared() {
    const ui = U();

    // 社交复制按钮
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        ui.copyText(btn.dataset.copy || "", btn.dataset.label || "内容");
      });
    });

    // 主题卡片
    document.querySelectorAll("[data-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.store.set("group", btn.dataset.group);
        ui.applyTheme();
      });
    });
    const modeSwitch = document.querySelector("[data-mode-switch]");
    if (modeSwitch) {
      modeSwitch.addEventListener("click", () => {
        const dark = !document.documentElement.classList.contains("dark");
        ui.store.set("dark", dark);
        ui.applyTheme();
      });
    }
    window.addEventListener("blog:themechanged", () => {
      document.querySelectorAll("[data-group]").forEach((b) => b.classList.toggle("active", b.dataset.group === ui.store.get("group")));
      const sw = document.querySelector("[data-mode-switch]");
      const dark = document.documentElement.classList.contains("dark");
      if (sw) sw.classList.toggle("on", dark);
      const lbl = document.querySelector("[data-mode-label]");
      if (lbl) lbl.textContent = dark ? "🌙 夜间模式" : "☀️ 日间模式";
      const navBtn = document.getElementById("nav-theme");
      if (navBtn) navBtn.textContent = dark ? "☀️" : "🌙";
    });

    // 轮播
    document.querySelectorAll("[data-carousel]").forEach((card) => {
      const slides = Array.from(card.querySelectorAll(".carousel-slide"));
      const dots = Array.from(card.querySelectorAll(".carousel-dot"));
      if (!slides.length) return;
      let idx = 0;
      function show(i) {
        idx = (i + slides.length) % slides.length;
        slides.forEach((s, n) => s.classList.toggle("active", n === idx));
        dots.forEach((d, n) => d.classList.toggle("active", n === idx));
      }
      dots.forEach((d, n) => d.addEventListener("click", () => show(n)));
      show(0);
      setInterval(() => show(idx + 1), 5500);
    });

    // 歌词滚动
    const lyricEl = document.querySelector("[data-lyric]");
    if (lyricEl) {
      let li = 0;
      setInterval(() => { li = (li + 1) % D.lyrics.length; lyricEl.textContent = D.lyrics[li]; }, 4500);
    }

    // 音乐卡片绑定
    const mCard = document.querySelector("[data-music-card]");
    if (mCard) {
      const disc = mCard.querySelector("[data-disc]");
      const discCover = mCard.querySelector("[data-disc-cover]");
      const discEmoji = mCard.querySelector("[data-disc-emoji]");
      const title = mCard.querySelector("[data-title]");
      const artist = mCard.querySelector("[data-artist]");
      const prog = mCard.querySelector("[data-progress]");
      const elapsed = mCard.querySelector("[data-elapsed]");
      const duration = mCard.querySelector("[data-duration]");
      const toggle = mCard.querySelector("[data-toggle]");
      mCard.querySelector("[data-prev]").addEventListener("click", () => ui.music.prev());
      mCard.querySelector("[data-next]").addEventListener("click", () => ui.music.next());
      toggle.addEventListener("click", () => ui.music.toggle());
      let lastTrackIdx = -1;
      ui.music.onUpdate((s) => {
        const t = s.track;
        disc.classList.toggle("playing", s.playing);
        // 有封面用封面唱片，合成曲用渐变 + emoji
        if (t.cover) {
          if (discCover.getAttribute("src") !== t.cover) discCover.src = t.cover;
          discCover.hidden = false;
          discEmoji.style.display = "none";
        } else {
          discCover.hidden = true;
          discEmoji.style.display = "";
          discEmoji.textContent = t.mood;
        }
        title.textContent = t.title;
        artist.textContent = t.artist + (t.synth ? " · 实时合成" : "");
        const total = s.total || parse(t.duration);
        elapsed.textContent = fmt(Math.floor(s.elapsed));
        duration.textContent = fmt(Math.floor(total));
        prog.style.width = Math.min(100, s.elapsed / total * 100).toFixed(1) + "%";
        toggle.textContent = s.playing ? "⏸" : "▶";
        document.querySelectorAll("[data-track-row]").forEach((row) => {
          row.classList.toggle("active", Number(row.dataset.trackRow) === s.index);
        });
        // 切歌时让列表里的当前项滚进可视区域（只滚列表，不动页面）
        if (s.index !== lastTrackIdx) {
          lastTrackIdx = s.index;
          const row = document.querySelector('[data-track-row="' + s.index + '"]');
          const list = row && row.closest(".track-list");
          if (list) {
            const rt = row.offsetTop, rb = rt + row.offsetHeight;
            if (rt < list.scrollTop) list.scrollTop = rt - 8;
            else if (rb > list.scrollTop + list.clientHeight) list.scrollTop = rb - list.clientHeight + 8;
          }
        }
      });
    }
  }

  function fmt(sec) {
    return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
  }
  function parse(s) {
    const [m, sec] = String(s).split(":").map(Number);
    return m * 60 + sec;
  }

  /* ---------------- 首页 ---------------- */
  function home() {
    const top5 = D.posts.slice(0, 5);
    root().innerHTML = `
      ${searchBar()}
      <div class="grid-12">
        <div class="col-7">${profileCard()}</div>
        <div class="col-5">${musicCard(true)}</div>
        <div class="col-12">${lyricBar()}</div>

        <div class="col-4">
          <div class="glass preview-card" data-carousel>
            <div class="card-heading"><span>📝 最新文章</span><span class="dot"></span></div>
            <div class="carousel-viewport">
              ${top5.map((p, i) => `<a class="carousel-slide ${i === 0 ? "active" : ""}" href="post.html?slug=${encodeURIComponent(p.slug)}">
                <div class="slide-cover"><img src="${esc(p.cover)}" alt="${esc(p.title)}"></div>
                <div class="slide-title">${esc(p.title)}</div>
                <div class="slide-desc">${esc(p.description)}</div>
                <div class="slide-meta">${fmtDate(p.date)} · ${esc(p.tags.join(" / "))}</div>
              </a>`).join("")}
            </div>
            <div class="carousel-dots">${top5.map((_, i) => `<button type="button" class="carousel-dot ${i === 0 ? "active" : ""}" aria-label="第 ${i + 1} 篇"></button>`).join("")}</div>
          </div>
        </div>

        <div class="col-4">
          <div class="glass preview-card">
            <div class="card-heading"><span>🖼️ 照片墙</span><span class="dot"></span></div>
            ${D.photos.length ? `<div class="photo-hero" data-lightbox="${esc(D.photos[0].src)}" data-title="${esc(D.photos[0].title)}"><img src="${esc(D.photos[0].src)}" alt="${esc(D.photos[0].title)}" loading="lazy"></div>` : `<div class="photo-empty"><div class="photo-empty-icon">🖼️</div><strong>照片墙待入住</strong><span>把你的照片放进 assets/，再在 js/data.js 里添加就好</span></div>`}
            <a class="more-link" href="photowall.html">${D.photos.length ? "查看全部照片 →" : "去照片墙看看 →"}</a>
          </div>
        </div>

        <div class="col-4">
          <div class="glass preview-card">
            <div class="card-heading"><span>💬 云端说说</span><span class="dot"></span></div>
            <div>
              ${D.moments.slice(0, 3).map((m) => `<div class="mini-moment"><p>${esc(m.text)}</p><div class="mm-meta"><span class="tag-pill">${esc(m.tag)}</span><span>${fmtDate(m.date)}</span></div></div>`).join("")}
            </div>
            <a class="more-link" href="moments.html">逛逛全部说说 →</a>
          </div>
        </div>

        <div class="col-4">${themeCard()}</div>
        <div class="col-4">${dashboardCard()}</div>
        <div class="col-4">${toolboxCard()}</div>
      </div>`;
    bindShared();
  }

  /* ---------------- 文章列表 ---------------- */
  function posts() {
    const tags = ["全部", ...Array.from(new Set(D.posts.flatMap((p) => p.tags)))];
    root().innerHTML = `
      <div class="page-title-row">
        <div>
          <span class="en">Posts</span>
          <h1 class="page-title">全部文章</h1>
          <p class="page-sub">慢慢写，慢慢读，共 ${D.posts.length} 篇。</p>
        </div>
        ${searchBar()}
      </div>
      <div class="filter-bar" id="post-filters">
        ${tags.map((t, i) => `<button type="button" class="filter-chip ${i === 0 ? "active" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>
      <div class="post-grid" id="post-grid">${D.posts.map(postCard).join("")}</div>`;
    const chips = document.querySelectorAll("#post-filters .filter-chip");
    const grid = document.getElementById("post-grid");
    chips.forEach((c) => c.addEventListener("click", () => {
      chips.forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      const tag = c.dataset.tag;
      const list = tag === "全部" ? D.posts : D.posts.filter((p) => p.tags.includes(tag));
      grid.innerHTML = list.map(postCard).join("") || `<div class="empty-state">这个分类还没有文章~</div>`;
      bindShared();
    }));
    bindShared();
  }

  /* ---------------- 文章详情 ---------------- */
  function postDetail() {
    const params = new URLSearchParams(location.search);
    const slug = params.get("slug");
    let idx = D.posts.findIndex((p) => p.slug === slug);
    if (idx < 0) idx = 0;
    const p = D.posts[idx];
    const html = md(p.content);
    const toc = (html.match(/<h[23][^>]*>[\s\S]*?<\/h[23]>/g) || []).map((h) => {
      const id = (h.match(/id="([^"]+)"/) || [])[1] || "";
      const text = h.replace(/<[^>]+>/g, "");
      const lv = h.startsWith("<h3") ? "lv3" : "";
      return `<a class="${lv}" href="#${esc(id)}">${esc(text)}</a>`;
    }).join("");
    const prev = D.posts[idx - 1];
    const next = D.posts[idx + 1];

    root().innerHTML = `
      <div class="article-shell">
        <div>
          <a class="back-link" href="posts.html">← 返回文章列表</a>
          <article class="glass article-card">
            <div class="article-cover"><img src="${esc(p.cover)}" alt="${esc(p.title)}"></div>
            <h1 class="article-title">${esc(p.title)}</h1>
            <div class="article-meta">
              <span>📅 ${fmtDate(p.date)}</span>
              <span>⏱️ ${esc(p.reading || "3 分钟")}</span>
              <span>${p.tags.map((t) => `<span class="tag-pill">${esc(t)}</span>`).join(" ")}</span>
            </div>
            <div class="prose">${html}</div>
          </article>
          <div class="article-nav">
            ${prev ? `<a class="glass glass-hover" href="post.html?slug=${encodeURIComponent(prev.slug)}"><small>← 上一篇</small><strong>${esc(prev.title)}</strong></a>` : "<div></div>"}
            ${next ? `<a class="glass glass-hover next" href="post.html?slug=${encodeURIComponent(next.slug)}"><small>下一篇 →</small><strong>${esc(next.title)}</strong></a>` : "<div></div>"}
          </div>
        </div>
        <aside class="glass toc-card">
          <div class="toc-title">📑 本文目录</div>
          <div class="toc-list">${toc || `<a href="#top">回到开头</a>`}</div>
        </aside>
      </div>`;
    bindShared();
  }

  /* ---------------- 归档 ---------------- */
  function archive() {
    const years = {};
    D.posts.forEach((p) => {
      const y = (p.date || "2026").slice(0, 4);
      (years[y] = years[y] || []).push(p);
    });
    root().innerHTML = `
      <div class="page-title-row">
        <div><span class="en">Archive</span><h1 class="page-title">时光归档</h1><p class="page-sub">按年份翻一翻写过的字。</p></div>
      </div>
      ${Object.keys(years).sort().reverse().map((y) => `
        <div class="glass" style="padding:22px 28px;margin-bottom:20px">
          <h2 class="timeline-year">${y}</h2>
          <div class="timeline-list">
            ${years[y].map((p) => `<div class="timeline-item"><div class="t-date">${fmtDate(p.date)} · ${esc(p.tags.join(" / "))}</div><a href="post.html?slug=${encodeURIComponent(p.slug)}">${esc(p.title)}</a></div>`).join("")}
          </div>
        </div>`).join("")}`;
    bindShared();
  }

  /* ---------------- 照片墙 ---------------- */
  function photowall() {
    root().innerHTML = `
      <div class="page-title-row">
        <div><span class="en">Photo Wall</span><h1 class="page-title">照片墙</h1><p class="page-sub">${D.photos.length ? `点开任意一张，看看那一刻的光。共 ${D.photos.length} 张。` : "这里留给以后的真实照片。"}</p></div>
      </div>
      ${D.photos.length ? `<div class="photo-feed">
        ${D.photos.map((p) => `<figure class="glass glass-hover photo-feed-item" data-lightbox="${esc(p.src)}" data-title="${esc(p.title)} · ${fmtDate(p.date)}">
          <div class="photo-feed-img"><img src="${esc(p.src)}" alt="${esc(p.title)}" loading="lazy"></div>
          <figcaption><strong>📷 ${esc(p.title)}</strong><span>${fmtDate(p.date)} · ${esc(p.tag)}</span></figcaption>
        </figure>`).join("")}
      </div>` : `<div class="glass photo-empty photo-empty-page">
        <div class="photo-empty-icon">🖼️</div>
        <strong>照片墙还没有照片</strong>
        <span>示例图片已清空。把你的照片放进 <code>assets/</code>，再在 <code>js/data.js</code> 的 <code>photos</code> 数组里加一条就能显示。</span>
      </div>`}`;
    bindShared();
  }

  /* ---------------- 音乐 ---------------- */
  function musicPage() {
    root().innerHTML = `
      <div class="page-title-row">
        <div><span class="en">Music</span><h1 class="page-title">云端留声机</h1><p class="page-sub">几首收藏的歌，加上浏览器实时合成的轻柔氛围音。</p></div>
      </div>
      <div class="grid-12">
        <div class="col-7">${musicCard(false)}</div>
        <div class="col-5">
          <div class="glass about-card">
            <div class="card-heading"><span>🎼 播放列表</span><span class="dot"></span></div>
            <div class="track-list" data-track-list>
              ${D.tracks.map((t, i) => `<button type="button" class="theme-chip ${i === 0 ? "active" : ""}" data-track-row="${i}" data-pick-track="${i}">
                <span class="emoji">${t.mood}</span><span class="track-name">${esc(t.title)}</span><span class="track-time">${esc(t.duration)}</span>
              </button>`).join("")}
            </div>
            <p class="page-sub" style="font-size:12px;margin-top:14px">点击播放后才会启动音频，不会自动打扰你；列表可以上下滑动选歌。</p>
          </div>
        </div>
        <div class="col-12"><div class="glass about-card">
          <div class="card-heading"><span>📜 手记歌词</span><span class="dot"></span></div>
          ${D.lyrics.map((l) => `<p style="line-height:2.2;font-size:14.5px">${esc(l)}</p>`).join("")}
        </div></div>
      </div>`;
    document.querySelectorAll("[data-pick-track]").forEach((btn) => {
      btn.addEventListener("click", () => U().music.select(Number(btn.dataset.pickTrack)));
    });
    bindShared();
  }

  /* ---------------- 说说 ---------------- */
  function moments() {
    const tags = ["全部", ...Array.from(new Set(D.moments.map((m) => m.tag)))];
    root().innerHTML = `
      <div class="page-title-row">
        <div><span class="en">Moments</span><h1 class="page-title">云端说说</h1><p class="page-sub">代码、小鱼干与生活里的小小碎片。</p></div>
      </div>
      <div class="filter-bar" id="moment-filters">
        ${tags.map((t, i) => `<button type="button" class="filter-chip ${i === 0 ? "active" : ""}" data-mtag="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>
      <div class="moment-list" id="moment-list"></div>`;
    const chips = document.querySelectorAll("#moment-filters .filter-chip");
    const list = document.getElementById("moment-list");
    function render(tag) {
      const items = tag === "全部" ? D.moments : D.moments.filter((m) => m.tag === tag);
      list.innerHTML = items.map((m) => `<div class="glass glass-hover moment-card">
        <div class="m-top"><span class="tag-pill">${esc(m.tag)}</span><span>${fmtDate(m.date)}</span></div>
        <p>${esc(m.text)}</p>
      </div>`).join("");
    }
    chips.forEach((c) => c.addEventListener("click", () => {
      chips.forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      render(c.dataset.mtag);
    }));
    render("全部");
    bindShared();
  }

  /* ---------------- 友链 ---------------- */
  function friends() {
    root().innerHTML = `
      <div class="page-title-row">
        <div><span class="en">Friends</span><h1 class="page-title">友链</h1><p class="page-sub">欢迎交换链接，一起在互联网的角落里亮着灯。</p></div>
      </div>
      <div class="friend-grid">
        ${D.friends.map((f) => f.url
          ? `<a class="glass glass-hover friend-card" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer"><img src="${esc(f.avatar)}" alt=""><div><h3>${esc(f.name)}</h3><p>${esc(f.desc)}</p></div></a>`
          : `<div class="glass friend-card disabled"><img src="${esc(f.avatar)}" alt=""><div><h3>${esc(f.name)}</h3><p>${esc(f.desc)}</p></div></div>`
        ).join("")}
      </div>
      <div class="glass about-card" style="margin-top:24px">
        <div class="card-heading"><span>📮 申请友链</span><span class="dot"></span></div>
        <p class="page-sub" style="margin-bottom:14px">把下面的模板发给我，或者直接在 <code>js/data.js</code> 的 friends 数组里加上你的站点：</p>
        <div class="code-snippet">${esc(D.config.friendApplyTemplate)}</div>
        <button type="button" class="filter-chip" style="margin-top:14px" data-copy="${esc(D.config.friendApplyTemplate)}" data-label="友链申请模板">📋 复制申请模板</button>
      </div>`;
    bindShared();
  }

  /* ---------------- 关于 ---------------- */
  function about() {
    const a = D.about;
    root().innerHTML = `
      <div class="page-title-row">
        <div><span class="en">About</span><h1 class="page-title">关于我</h1><p class="page-sub">你好呀，欢迎翻到这一页。</p></div>
      </div>
      <div class="grid-12">
        <div class="col-7">${profileCard()}</div>
        <div class="col-5">
          <div class="glass about-card">
            <div class="card-heading"><span>🛠️ 技能与偏好</span><span class="dot"></span></div>
            ${a.skills.map((s) => `<div class="skill-row">
              <div class="skill-label"><span>${esc(s.name)}</span><span>${s.level}%</span></div>
              <div class="skill-track"><i style="width:${s.level}%;background:${s.color}"></i></div>
            </div>`).join("")}
          </div>
        </div>
        <div class="col-7">
          <div class="glass about-card">
            <div class="card-heading"><span>🕰️ 建站足迹</span><span class="dot"></span></div>
            <div class="timeline-list">
              ${a.timeline.map((t) => `<div class="timeline-item"><div class="t-date">${esc(t.date)}</div><h3 style="font-size:15px;margin-bottom:4px">${esc(t.title)}</h3><p style="font-size:13px;color:var(--muted)">${esc(t.desc)}</p></div>`).join("")}
            </div>
          </div>
        </div>
        <div class="col-5">
          <div class="glass about-card">
            <div class="card-heading"><span>📄 关于这座小站</span><span class="dot"></span></div>
            <p style="font-size:13.5px;line-height:1.9;color:var(--text-soft)">
              这是一个由 WorkBuddy 于 2027 年 1 月 1 日协助编写的纯静态博客：没有数据库，也没有自建后台。
              文字、照片与歌曲主题全部存放在 <code>js/data.js</code>，修改后推送到 GitHub，Pages 会自动更新；
              留言寄存在仓库的 GitHub Discussions（Giscus），访问计数走公开计数接口，运行时间由浏览器现场计算。
              视觉上致敬了 XinghuisamaBlogs 的毛玻璃与流动壁纸风格，并加上了 Web Audio 合成音乐、移动端圆盘导航与会撒娇吐泡泡的桌宠大肥鱼。
            </p>
            <a class="more-link" href="${esc(D.config.github)}" target="_blank" rel="noopener noreferrer">去 GitHub 看看源码 →</a>
          </div>
        </div>
      </div>`;
    bindShared();
  }

  /* ---------------- 留言板 · 访客留痕 ---------------- */
  function deviceLabel() {
    const ua = navigator.userAgent || "";
    const os = /Windows/i.test(ua) ? "Windows" : /Android/i.test(ua) ? "Android" : /iPhone|iPad|iPod/i.test(ua) ? "iOS" : /Mac OS X/i.test(ua) ? "macOS" : /Linux/i.test(ua) ? "Linux" : "未知系统";
    const br = /Edg\//i.test(ua) ? "Edge" : /MicroMessenger/i.test(ua) ? "微信" : /QQ\//i.test(ua) ? "QQ" : /Chrome\//i.test(ua) ? "Chrome" : /Firefox\//i.test(ua) ? "Firefox" : /Safari\//i.test(ua) ? "Safari" : "浏览器";
    return `${os} · ${br}`;
  }

  function mountGiscus() {
    const box = document.querySelector("[data-giscus]");
    if (!box) return;
    const g = D.config.giscus || {};
    if (!g.repo || !g.repoId) {
      box.innerHTML = '<p class="page-sub">留言板还没配置 Giscus，请在 js/data.js 里补全 config.giscus。</p>';
      return;
    }
    const dark = () => document.documentElement.classList.contains("dark");
    const s = document.createElement("script");
    s.src = "https://giscus.app/client.js";
    s.async = true;
    s.crossOrigin = "anonymous";
    const attrs = {
      "data-repo": g.repo,
      "data-repo-id": g.repoId,
      "data-category": g.category,
      "data-category-id": g.categoryId,
      "data-mapping": "specific",
      "data-term": g.term || "留言板",
      "data-strict": "1",
      "data-reactions-enabled": "1",
      "data-emit-metadata": "0",
      "data-input-position": "top",
      "data-theme": dark() ? "dark" : "light",
      "data-lang": "zh-CN",
      "data-loading": "lazy"
    };
    Object.keys(attrs).forEach((k) => s.setAttribute(k, attrs[k]));
    box.appendChild(s);
    window.addEventListener("blog:themechanged", () => {
      const f = document.querySelector(".giscus iframe");
      if (f && f.contentWindow) {
        f.contentWindow.postMessage({ giscus: { setConfig: { theme: dark() ? "dark" : "light" } } }, "https://giscus.app");
      }
    });
  }

  function guestbook() {
    const c = D.config;
    root().innerHTML = `
      <div class="page-title-row">
        <div><span class="en">Guestbook</span><h1 class="page-title">留言板</h1><p class="page-sub">留个爪印再走呀，大肥鱼会记住每一位来过的朋友。</p></div>
      </div>
      <div class="visit-grid">
        <div class="glass visit-card">
          <div class="card-heading"><span>⏱ 小站已运行</span><span class="dot"></span></div>
          <div class="uptime-big" data-uptime>—</div>
          <p class="page-sub uptime-sub">从 ${esc(c.buildDate)} 上线至今，每分每秒都在营业。</p>
        </div>
        <div class="glass visit-card">
          <div class="card-heading"><span>👣 访问统计</span><span class="dot"></span></div>
          <div class="visit-stat-row"><span>累计访问</span><b><span data-visit-total>—</span> 次</b></div>
          <div class="visit-stat-row"><span>今日来访</span><b><span data-visit-today>—</span> 次</b></div>
          <div class="visit-stat-row"><span>你的足迹</span><b>第 <span data-visit-mine>—</span> 次来访</b></div>
        </div>
        <div class="glass visit-card">
          <div class="card-heading"><span>🐾 本机留痕</span><span class="dot"></span></div>
          <div class="visit-stat-row"><span>初次来访</span><b data-visit-first>—</b></div>
          <div class="visit-stat-row"><span>上次来访</span><b data-visit-last>—</b></div>
          <div class="visit-stat-row"><span>当前设备</span><b>${deviceLabel()}</b></div>
        </div>
      </div>
      <div class="glass guestbook-card">
        <div class="card-heading"><span>✍️ 留言 · 访客留痕墙</span><span class="dot"></span></div>
        <p class="page-sub gb-hint">留言保存在站长的 GitHub Discussions 里，会长期保留。登录 GitHub 账号即可发言，每条留言都会带着头像、昵称和时间留在下面，成为你的专属足迹。</p>
        <div class="giscus-box"><div class="giscus" data-giscus></div></div>
      </div>`;
    mountGiscus();
    bindShared();
    if (window.BLOG_UI && window.BLOG_UI.visits) window.BLOG_UI.visits.render();
  }

  const PAGES = { home, posts, post: postDetail, archive, photowall, music: musicPage, moments, friends, about, guestbook };

  window.renderBlogPage = function () {
    const page = document.body.dataset.page || "home";
    (PAGES[page] || home)();
  };
})();
