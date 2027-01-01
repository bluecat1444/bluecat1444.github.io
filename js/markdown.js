/* 轻量、安全的 Markdown 渲染器（纯前端，无外部依赖） */
(function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const u = String(url || "").trim();
    if (/^(https?:\/\/|mailto:|#|\/|assets\/)/i.test(u)) return u;
    return "#";
  }

  function inline(text) {
    const codes = [];
    let s = escapeHtml(text);
    // 行内代码先占位，避免内部字符被格式化
    s = s.replace(/`([^`]+)`/g, (_, code) => {
      codes.push(`<code>${code}</code>`);
      return `\u0000CODE${codes.length - 1}\u0000`;
    });
    s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, url) =>
      `<img src="${escapeHtml(safeUrl(url))}" alt="${alt}" loading="lazy">`
    );
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) =>
      `<a href="${escapeHtml(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${label}</a>`
    );
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    s = s.replace(/~~([^~]+)~~/g, "<del>$1</del>");
    s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codes[Number(i)] || "");
    return s;
  }

  function render(markdown) {
    const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // 空行
      if (!line.trim()) { i++; continue; }

      // 代码围栏
      const fence = line.match(/^```([a-zA-Z0-9_-]*)\s*$/);
      if (fence) {
        const lang = fence[1] || "text";
        const buf = [];
        i++;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          buf.push(lines[i]);
          i++;
        }
        i++; // 跳过结束围栏
        out.push(`<div class="code-block"><div class="code-head"><span>${escapeHtml(lang)}</span><button type="button" class="copy-code" data-copy="${escapeHtml(buf.join("\n"))}">复制</button></div><pre><code>${escapeHtml(buf.join("\n"))}</code></pre></div>`);
        continue;
      }

      // 标题
      const h = line.match(/^(#{1,6})\s+(.+)$/);
      if (h) {
        const level = h[1].length;
        const text = h[2].trim();
        const id = "sec-" + text.replace(/[^\w\u4e00-\u9fa5]+/g, "-").toLowerCase();
        out.push(`<h${level} id="${escapeHtml(id)}">${inline(text)}</h${level}>`);
        i++;
        continue;
      }

      // 分隔线
      if (/^\s*([-*_])\s*\1\s*\1[\s\S]*$/.test(line) || /^---+\s*$/.test(line)) {
        out.push("<hr>");
        i++;
        continue;
      }

      // 引用
      if (/^\s*>\s?/.test(line)) {
        const buf = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          buf.push(lines[i].replace(/^\s*>\s?/, ""));
          i++;
        }
        out.push(`<blockquote>${render(buf.join("\n"))}</blockquote>`);
        continue;
      }

      // 表格 (GFM)
      if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1]) && lines[i + 1].includes("-")) {
        const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        const head = cells(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
          rows.push(cells(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead>`;
        const tbody = `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
        out.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
        continue;
      }

      // 列表（无序 / 有序 / 任务）
      const ul = /^\s*[-*+]\s+(.+)$/;
      const ol = /^\s*\d+\.\s+(.+)$/;
      if (ul.test(line) || ol.test(line)) {
        const ordered = ol.test(line);
        const items = [];
        while (i < lines.length) {
          const m = (ordered ? ol : ul).exec(lines[i]);
          if (!m) break;
          let content = m[1];
          const task = content.match(/^\[([ xX])\]\s+(.*)$/);
          if (task) {
            const checked = task[1].toLowerCase() === "x" ? "checked" : "";
            items.push(`<li class="task-item"><input type="checkbox" disabled ${checked}> <span>${inline(task[2])}</span></li>`);
          } else {
            items.push(`<li>${inline(content)}</li>`);
          }
          i++;
        }
        out.push(`<${ordered ? "ol" : "ul"} class="md-list">${items.join("")}</${ordered ? "ol" : "ul"}>`);
        continue;
      }

      // 普通段落：合并连续非空、非块级行
      const para = [];
      const isBlock = (l) => !l.trim() || /^```/.test(l) || /^#{1,6}\s/.test(l) || /^\s*>/.test(l) || ul.test(l) || ol.test(l) || /^---+\s*$/.test(l);
      while (i < lines.length && !isBlock(lines[i])) {
        para.push(lines[i]);
        i++;
      }
      if (para.length) out.push(`<p>${inline(para.join(" "))}</p>`);
    }

    return out.join("\n");
  }

  window.Markdown = { render, escapeHtml, safeUrl };
})();
