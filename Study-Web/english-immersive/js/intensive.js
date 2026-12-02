/* ==========================================================================
   整页精读视图渲染器（Full-Page Intensive Reading Mode）
   包含：1. 整篇双语精读（超纲词汇/核心词自动标注）
         2. 关键句精读（考点定位 + 同义替换 + 干扰避坑）
         3. 长难句语法精读（色块结构拆解 + 译文）
         4. 超纲词汇与高频考点词库（支持一键加入生词本）
   ========================================================================== */

window.IntensiveModule = (function () {
  let activeFilter = "all";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 修剪符号着色：( ) 介词短语 / < > 同位语 / [ ] 非谓语 / { } 从句
  // 括号符号加重，并把配对括号之间的整段内容套上同色浅底框
  const TRIM_FENCES = {
    "(": { close: ")", cls: "mk-paren" },
    "<": { close: ">", cls: "mk-appos" },
    "[": { close: "]", cls: "mk-nonfin" },
    "{": { close: "}", cls: "mk-clause" }
  };
  const TRIM_CLOSERS = { ")": "(", ">": "<", "]": "[", "}": "{" };

  function decorateTrim(text) {
    const raw = String(text || "");

    // 1) 栈式配对，拿到每个结构的起止位置（正确嵌套时整体加框）
    const stack = [];
    const spans = [];
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (TRIM_FENCES[ch]) {
        stack.push({ ch, i });
        continue;
      }
      const opener = TRIM_CLOSERS[ch];
      if (!opener) continue;
      for (let k = stack.length - 1; k >= 0; k--) {
        if (stack[k].ch === opener) {
          spans.push({ start: stack[k].i, end: i, fence: opener });
          stack.length = k;
          break;
        }
      }
    }

    const openAt = new Map();
    const closeAt = new Map();
    spans.forEach((s) => {
      if (!openAt.has(s.start)) openAt.set(s.start, []);
      openAt.get(s.start).push(s.fence);
      if (!closeAt.has(s.end)) closeAt.set(s.end, []);
      closeAt.get(s.end).push(s.fence);
    });

    // 2) 逐字符输出：开符号 → 内容 → 闭符号，结构整体套浅底框
    let out = "";
    for (let i = 0; i < raw.length; i++) {
      const opens = openAt.get(i);
      if (opens) {
        opens.forEach((f) => {
          out += `<span class="mk-scope mk-scope-${TRIM_FENCES[f].cls.replace("mk-", "")}">`;
        });
      }
      const ch = raw[i];
      if (TRIM_FENCES[ch]) {
        out += `<span class="mk ${TRIM_FENCES[ch].cls}">${escapeHtml(ch)}</span>`;
      } else if (TRIM_CLOSERS[ch]) {
        out += `<span class="mk ${TRIM_FENCES[TRIM_CLOSERS[ch]].cls}">${escapeHtml(ch)}</span>`;
      } else {
        out += escapeHtml(ch);
      }
      const closes = closeAt.get(i);
      if (closes) {
        for (let k = 0; k < closes.length; k++) out += "</span>";
      }
    }
    return out;
  }

  const TRIM_LEGEND = `
    <div class="lab-legend">
      <span><span class="mk mk-paren">( )</span> 介词短语</span>
      <span><span class="mk mk-appos">&lt; &gt;</span> 同位语</span>
      <span><span class="mk mk-nonfin">[ ]</span> 非谓语动词</span>
      <span><span class="mk mk-clause">{ }</span> 从句</span>
      <span class="lab-legend-tip">括号符号加深，同色浅底框圈出该结构的完整范围</span>
    </div>`;

  // 按《精读教练规格》渲染逐句手术台
  function renderLabSection(section) {
    const lab = section.sentenceLab || {};
    const all = [];
    section.paragraphs.forEach((p) => p.sentences.forEach((s) => all.push({ para: p, sentence: s })));
    const filled = all.filter((x) => lab[x.sentence.id]);

    const toolbar = `
      <div class="lab-toolbar">
        <div class="lab-toolbar-info">
          严格按《精读教练规格》五步输出：<strong>修剪展示 → 核心主干 → 全句翻译 → 语法详解 → 难点解析</strong>，
          并附同义替换词对与自测。本篇已录入 <strong>${filled.length}/${all.length}</strong> 句。
        </div>
        <div class="lab-toolbar-actions">
          <button type="button" class="lab-btn" id="openSpecBtn">查看规格</button>
          <button type="button" class="lab-btn is-primary" id="copyLabPromptBtn">复制本篇生成提示词</button>
        </div>
      </div>`;

    if (!filled.length) {
      return (
        toolbar +
        `<p class="lab-empty">本篇的逐句手术台尚未录入。点击右上角「复制本篇生成提示词」，把规格与全文句子一次性交给 AI，
         按同一字段格式产出后回填到 <code>js/data-lab-2021.js</code> 即可生效。</p>`
      );
    }

    const cards = filled
      .map(({ para, sentence }, idx) => {
        const d = lab[sentence.id];
        const grammarHtml = (d.grammar || []).map((g) => `<li>${escapeHtml(g)}</li>`).join("");
        const pairsHtml = (d.pairs || []).length
          ? `<div class="lab-step">
               <div class="lab-step-title"><span class="lab-step-no">+</span>同义替换词对（词汇层 / 命题层）</div>
               <table class="lab-pairs-table">
                 <thead><tr><th>原文表述</th><th>题干 / 选项的同义转述</th></tr></thead>
                 <tbody>${(d.pairs || [])
                   .map((p) => `<tr><td>${escapeHtml(p[0])}</td><td>${escapeHtml(p[1])}</td></tr>`)
                   .join("")}</tbody>
               </table>
             </div>`
          : "";

        return `
          <article class="lab-card" id="lab-${escapeHtml(sentence.id)}" data-sentence-id="${escapeHtml(sentence.id)}">
            <header class="lab-card-head">
              <span class="lab-para-tag">${escapeHtml(para.role || para.id)}</span>
              <span class="lab-seq">第 ${idx + 1} 句</span>
              ${d.logic ? `<span class="lab-logic">${escapeHtml(d.logic)}</span>` : ""}
            </header>

            <p class="lab-source">${escapeHtml(sentence.en)}</p>

            <div class="lab-step">
              <div class="lab-step-title"><span class="lab-step-no">1</span>修剪展示</div>
              <p class="lab-trim">${decorateTrim(d.trim || "")}</p>
              ${TRIM_LEGEND}
            </div>

            <div class="lab-step">
              <div class="lab-step-title"><span class="lab-step-no">2</span>核心主干</div>
              <blockquote class="lab-trunk">${escapeHtml(d.trunk || "")}</blockquote>
              ${d.trunkZh ? `<p class="lab-trunk-zh">${escapeHtml(d.trunkZh)}</p>` : ""}
              ${d.hidden ? `<p class="lab-hidden"><strong>隐藏主干：</strong>${escapeHtml(d.hidden)}</p>` : ""}
              ${d.verbRestore ? `<p class="lab-verb"><strong>名词化还原：</strong>${escapeHtml(d.verbRestore)}</p>` : ""}
            </div>

            <div class="lab-step">
              <div class="lab-step-title"><span class="lab-step-no">3</span>全句翻译</div>
              <p class="lab-translation">${escapeHtml(d.translation || sentence.zh)}</p>
            </div>

            <div class="lab-step">
              <div class="lab-step-title"><span class="lab-step-no">4</span>语法详细讲解</div>
              <ul class="lab-grammar">${grammarHtml}</ul>
            </div>

            <div class="lab-step">
              <div class="lab-step-title"><span class="lab-step-no">5</span>难点解析</div>
              <p class="lab-pitfall">${escapeHtml(d.pitfall || "")}</p>
            </div>

            ${pairsHtml}

            <div class="lab-quiz"><strong>闭环自测：</strong>${escapeHtml(d.quiz || "")}</div>
          </article>
        `;
      })
      .join("");

    return toolbar + cards;
  }

  // ---------- 动词方向分析（六项：断句 / 红词 / 蓝词 / 读数 / 10字 / 陷阱）----------
  const DIR_META = {
    out: { label: "往外给", cls: "is-out" },
    in: { label: "往里收", cls: "is-in" },
    flat: { label: "中性状态", cls: "is-flat" }
  };

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // 从区间里剔除已被其它标注占用的部分，返回剩余可用片段
  function subtractRanges(start, end, taken) {
    let segs = [{ start, end }];
    taken.forEach((t) => {
      const next = [];
      segs.forEach((s) => {
        if (t.end <= s.start || t.start >= s.end) {
          next.push(s);
          return;
        }
        if (t.start > s.start) next.push({ start: s.start, end: t.start });
        if (t.end < s.end) next.push({ start: t.end, end: s.end });
      });
      segs = next;
    });
    return segs;
  }

  // 在原文中标记一个语块：整块优先，整块匹配不到时退化到首词（如 is a requirement → is）
  function markPhrase(raw, frag, cls, ranges) {
    const re = new RegExp(escapeRegExp(frag), "gi");
    let m;
    while ((m = re.exec(raw))) {
      const start = m.index;
      const end = start + m[0].length;
      const before = start > 0 ? raw[start - 1] : " ";
      const after = end < raw.length ? raw[end] : " ";
      if (/[A-Za-z]/.test(before) || /[A-Za-z]/.test(after)) {
        re.lastIndex = start + 1;
        continue;
      }
      const usable = subtractRanges(start, end, ranges)
        .map((s) => {
          let a = s.start;
          let b = s.end;
          while (a < b && /\s/.test(raw[a])) a += 1;
          while (b > a && /\s/.test(raw[b - 1])) b -= 1;
          return { start: a, end: b };
        })
        .filter((s) => s.end - s.start >= 2);
      if (usable.length) {
        usable.forEach((s) => ranges.push({ start: s.start, end: s.end, cls }));
        return true;
      }
      re.lastIndex = start + 1;
    }
    return false;
  }

  // 原句标注：逻辑词（蓝）先占位，动词（红）补齐剩余片段
  function renderVerbSource(raw, d) {
    const text = String(raw || "");
    const entries = []
      .concat((d.connectors || []).map((c) => ({ text: c.word, cls: "vh-conn" })))
      .concat((d.verbs || []).map((v) => ({ text: v.chunk, cls: "vh-verb" })));
    const ranges = [];

    entries.forEach(({ text: phrase, cls }) => {
      const frags = String(phrase || "")
        .split(/\s*(?:…|\.{3,})\s*/)
        .map((f) => f.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim())
        .map((f) => f.replace(/^(?:and|or|but)\s+/i, ""))
        .filter((f) => f.length >= 2 && f.indexOf("/") === -1 && /[A-Za-z]/.test(f))
        .sort((a, b) => b.length - a.length);

      frags.forEach((frag) => {
        if (markPhrase(text, frag, cls, ranges)) return;
        const head = frag.split(/\s+/)[0].replace(/[^A-Za-z'-]/g, "");
        if (head.length >= 2 && head.toLowerCase() !== frag.toLowerCase()) {
          markPhrase(text, head, cls, ranges);
        }
      });
    });

    const ordered = ranges.slice().sort((a, b) => a.start - b.start);
    if (!ordered.length) return escapeHtml(text);

    let out = "";
    let pos = 0;
    ordered.forEach((r) => {
      out += escapeHtml(text.slice(pos, r.start));
      out += `<span class="${r.cls}">${escapeHtml(text.slice(r.start, r.end))}</span>`;
      pos = r.end;
    });
    return out + escapeHtml(text.slice(pos));
  }

  function renderVerbSection(section) {
    const data = section.verbDirection || {};
    const all = [];
    section.paragraphs.forEach((p) => p.sentences.forEach((s) => all.push({ para: p, sentence: s })));
    const filled = all.filter((x) => data[x.sentence.id]);

    const toolbar = `
      <div class="verb-toolbar">
        <div class="verb-toolbar-info">
          角色：阅读教练 · 只判<strong>动词方向</strong>并预测正确项。六项固定输出：断句 → 红词 → 蓝词 → 方向读数 → 10 字复述 → 反方向陷阱。
          原句已直接标注：<span class="vh-verb">动词标红</span>、<span class="vh-conn">逻辑词标蓝</span>。
          本篇已录入 <strong>${filled.length}/${all.length}</strong> 句。
        </div>
        <div class="verb-toolbar-actions">
          <button type="button" class="lab-btn" id="openVerbRoleBtn">查看角色要求</button>
          <button type="button" class="lab-btn is-primary" id="copyVerbPromptBtn">复制本篇生成提示词</button>
        </div>
      </div>`;

    if (!filled.length) {
      return (
        toolbar +
        `<p class="lab-empty">本篇的动词方向分析尚未录入。点右上角「复制本篇生成提示词」，把角色要求与全文句子（含题干选项）
         一次性交给 AI，按六项格式产出后新建 <code>js/data-verb-2021-xxx.js</code> 回填即可。</p>`
      );
    }

    const cards = filled
      .map(({ para, sentence }, idx) => {
        const d = data[sentence.id];
        const verbsHtml = (d.verbs || [])
          .map((v) => {
            const meta = DIR_META[v.dir] || DIR_META.flat;
            return `<tr>
              <td class="verb-chunk">${escapeHtml(v.chunk)}</td>
              <td>${escapeHtml(v.gloss)}</td>
              <td><span class="dir-chip ${meta.cls}">${meta.label}</span></td>
            </tr>`;
          })
          .join("");
        const connHtml = (d.connectors || [])
          .map(
            (c) => `<tr>
              <td class="conn-word">${escapeHtml(c.word)}</td>
              <td>${escapeHtml(c.judge)}</td>
            </tr>`
          )
          .join("");
        const trapsHtml = (d.traps || [])
          .map(
            (t) => `<tr>
              <td class="trap-type">${escapeHtml(t.type)}</td>
              <td>${escapeHtml(t.text)}</td>
              <td class="trap-by">${escapeHtml(t.by)}</td>
            </tr>`
          )
          .join("");

        return `
          <article class="verb-card" id="verb-${escapeHtml(sentence.id)}" data-sentence-id="${escapeHtml(sentence.id)}">
            <header class="verb-card-head">
              <span class="lab-para-tag">${escapeHtml(para.role || para.id)}</span>
              <span class="lab-seq">第 ${idx + 1} 句</span>
            </header>
            <p class="verb-source">${renderVerbSource(sentence.en, d)}</p>

            <div class="verb-block">
              <div class="verb-block-title"><span class="lab-step-no">1</span>断句</div>
              <ul class="verb-clauses">${(d.clauses || []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
            </div>

            <div class="verb-block">
              <div class="verb-block-title"><span class="lab-step-no">2</span>红词（动词方向）</div>
              <table class="verb-table">
                <thead><tr><th>语块</th><th>语境义</th><th>方向</th></tr></thead>
                <tbody>${verbsHtml}</tbody>
              </table>
            </div>

            <div class="verb-block">
              <div class="verb-block-title"><span class="lab-step-no">3</span>蓝词（逻辑判读）</div>
              <table class="verb-table is-conn">
                <thead><tr><th>连接 / 副词</th><th>判读</th></tr></thead>
                <tbody>${connHtml}</tbody>
              </table>
            </div>

            <div class="verb-block">
              <div class="verb-block-title"><span class="lab-step-no">4</span>方向读数</div>
              <blockquote class="verb-reading">${escapeHtml(d.reading || "")}</blockquote>
              <p class="verb-predict">${escapeHtml(d.predict || "")}</p>
            </div>

            <div class="verb-block">
              <div class="verb-block-title"><span class="lab-step-no">5</span>10 字复述</div>
              <p class="verb-gist">${escapeHtml(d.gist10 || "")}</p>
            </div>

            <div class="verb-block">
              <div class="verb-block-title"><span class="lab-step-no">6</span>反方向陷阱（预测三个错项）</div>
              <table class="verb-table is-trap">
                <thead><tr><th>类型</th><th>预测错项</th><th>排除依据</th></tr></thead>
                <tbody>${trapsHtml}</tbody>
              </table>
            </div>
          </article>
        `;
      })
      .join("");

    return toolbar + cards;
  }

  function copyVerbPrompt(section) {
    const text = window.VERB_ROLE && window.VERB_ROLE.buildVerbPrompt(section);
    if (!text) return;
    const done = () =>
      window.AppToast && window.AppToast("已复制：角色要求 + 本篇句子 + 题干选项，可直接投喂 AI 生成方向数据");
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch (_) {
        window.AppToast && window.AppToast("复制失败，请手动选择文本复制");
      }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  function copyLabPrompt(section) {
    const text = window.COACH_SPEC && window.COACH_SPEC.buildLabPrompt(section);
    if (!text) return;
    const done = () => window.AppToast && window.AppToast("已复制：规格全文 + 本篇所有句子，可直接投喂 AI 生成逐句数据");
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch (_) {
        window.AppToast && window.AppToast("复制失败，请手动选择文本复制");
      }
      ta.remove();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  }

  function openSpecModal() {
    const backdrop = document.getElementById("specModalBackdrop");
    const body = document.getElementById("specModalBody");
    if (!backdrop || !body) return;
    const md = (window.COACH_SPEC && window.COACH_SPEC.SPEC_MD) || "规格未加载";
    const titleEl = document.getElementById("specModalTitle");
    if (titleEl) titleEl.textContent = "精读教练规格 · 四维体系 + 修剪法五步";
    body.innerHTML = `<pre class="spec-pre">${escapeHtml(md)}</pre>`;
    backdrop.classList.add("is-open");
  }

  function openVerbRoleModal() {
    const backdrop = document.getElementById("specModalBackdrop");
    const body = document.getElementById("specModalBody");
    if (!backdrop || !body) return;
    const md = (window.VERB_ROLE && window.VERB_ROLE.ROLE_MD) || "角色要求未加载";
    const titleEl = document.getElementById("specModalTitle");
    if (titleEl) titleEl.textContent = "动词方向分析 · 角色要求与六项输出";
    body.innerHTML = `<pre class="spec-pre">${escapeHtml(md)}</pre>`;
    backdrop.classList.add("is-open");
  }

  let specModalBound = false;
  function bindSpecModalOnce() {
    if (specModalBound) return;
    const backdrop = document.getElementById("specModalBackdrop");
    const closeBtn = document.getElementById("closeSpecModalBtn");
    if (!backdrop) return;
    specModalBound = true;
    if (closeBtn) closeBtn.addEventListener("click", () => backdrop.classList.remove("is-open"));
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("is-open");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") backdrop.classList.remove("is-open");
    });
  }

  function annotateVocabInSentence(text, section) {
    // 完形填空精读时自动填入正确答案单词并高亮展示
    let processed = text;
    if (section && section.type === "cloze") {
      processed = processed.replace(/___(\d+)___/g, (_, numStr) => {
        const q = (section.questions || []).find((x) => x.num === Number(numStr));
        const opt = q && q.options.find((o) => o.key === q.answer);
        return opt ? `[[CLOZE:${numStr}:${opt.text}]]` : `(${numStr})`;
      });
    }

    const parts = processed.split(/(\[\[CLOZE:\d+:[^\]]+\]\])/g);
    return parts
      .map((part) => {
        const m = part.match(/^\[\[CLOZE:(\d+):([^\]]+)\]\]$/);
        if (m) {
          return `<span class="cloze-blank is-correct" style="cursor:default;">${m[1]}. ${escapeHtml(m[2])}</span>`;
        }
        return part.replace(/([A-Za-z][A-Za-z'-]*)/g, (match) => {
          const entry = window.KAOYAN_DATA.lookupWord(match);
          if (!entry) return escapeHtml(match);
          if (entry.level === "out-syllabus") {
            return `<span class="mark-out-syllabus" data-lookup-word="${escapeHtml(entry.word)}" title="超纲词 · 点击查看释义">${escapeHtml(match)}</span>`;
          }
          if (entry.level === "core") {
            return `<span class="mark-core-vocab" data-lookup-word="${escapeHtml(entry.word)}" title="核心词 · 点击查看释义">${escapeHtml(match)}</span>`;
          }
          return escapeHtml(match);
        });
      })
      .join("");
  }

  function findSentenceById(section, sentenceId) {
    for (const p of section.paragraphs) {
      for (const s of p.sentences) {
        if (s.id === sentenceId) return { para: p, sentence: s };
      }
    }
    return null;
  }

  // ---------- 句子定位条（长页面快速锁定某一句）----------
  const JUMP_FILTERS = ["all", "lab", "verb", "full"];

  function buildSentenceIndex(section) {
    const index = new Map();
    let no = 0;
    section.paragraphs.forEach((p, pi) => {
      p.sentences.forEach((s) => {
        no += 1;
        index.set(s.id, { no, paraNo: pi + 1, sentence: s });
      });
    });
    return index;
  }

  function renderJumpBar(section, index) {
    const groups = section.paragraphs
      .map((p, pi) => {
        const chips = p.sentences
          .map((s) => {
            const meta = index.get(s.id) || { no: 0 };
            const tip = `第 ${meta.no} 句 · ${String(s.en || "").slice(0, 48)}`;
            return `<button type="button" class="sentence-jump-chip" data-jump-id="${escapeHtml(
              s.id
            )}" title="${escapeHtml(tip)}">${meta.no}</button>`;
          })
          .join("");
        return `<span class="sentence-jump-group"><span class="sentence-jump-group-label">P${
          pi + 1
        }</span>${chips}</span>`;
      })
      .join("");

    const hidden = JUMP_FILTERS.indexOf(activeFilter) === -1 ? " is-hidden" : "";
    return `
      <div class="sentence-jumpbar${hidden}" id="sentenceJumpBar">
        <span class="sentence-jumpbar-label">句子定位</span>
        <button type="button" class="sentence-jump-step" data-jump-step="-1" title="上一句" aria-label="上一句">←</button>
        <div class="sentence-jump-scroll" id="sentenceJumpScroll">${groups}</div>
        <button type="button" class="sentence-jump-step" data-jump-step="1" title="下一句" aria-label="下一句">→</button>
        <button type="button" class="sentence-jump-top" id="sentenceJumpTop" title="回到顶部">↑ 顶部</button>
      </div>`;
  }

  function setActiveJumpChip(id) {
    const bar = document.getElementById("sentenceJumpBar");
    if (!bar) return;
    bar.querySelectorAll(".sentence-jump-chip").forEach((chip) => {
      const on = chip.getAttribute("data-jump-id") === id;
      chip.classList.toggle("is-current", on);
      if (on) {
        const scroller = document.getElementById("sentenceJumpScroll");
        if (scroller && scroller.scrollWidth > scroller.clientWidth) {
          const left = chip.offsetLeft - scroller.clientWidth / 2 + chip.offsetWidth / 2;
          scroller.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
        }
      }
    });
  }

  function flashJumpTarget(el) {
    el.classList.remove("is-jump-flash");
    void el.offsetWidth;
    el.classList.add("is-jump-flash");
    window.setTimeout(() => el.classList.remove("is-jump-flash"), 1700);
  }

  // 点击跳转后短暂锁住滚动监听，避免平滑滚动途中把高亮改到中途经过的句子
  let jumpLockUntil = 0;

  function jumpToSentence(id) {
    const page = document.getElementById("intensivePage");
    const sticky = document.getElementById("intensiveStickyBar");
    if (!page || !id) return false;

    const prefer = activeFilter === "verb" ? "verb-" : activeFilter === "full" ? "full-" : "lab-";
    const target = [prefer, "lab-", "verb-", "full-"]
      .map((prefix) => document.getElementById(prefix + id))
      .filter(Boolean)[0];
    if (!target) return false;

    const offset = (sticky ? sticky.offsetHeight : 0) + 14;
    const pageTop = page.getBoundingClientRect().top;
    const top = target.getBoundingClientRect().top - pageTop + page.scrollTop - offset;
    jumpLockUntil = Date.now() + 1100;
    page.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    flashJumpTarget(target);
    setActiveJumpChip(id);
    return true;
  }

  function syncJumpChipByScroll() {
    if (Date.now() < jumpLockUntil) return;
    const page = document.getElementById("intensivePage");
    const sticky = document.getElementById("intensiveStickyBar");
    if (!page) return;
    const threshold = (sticky ? sticky.getBoundingClientRect().bottom : 0) + 28;
    const cards = page.querySelectorAll(".lab-card[data-sentence-id], .verb-card[data-sentence-id]");
    let currentId = null;
    cards.forEach((card) => {
      const sec = card.closest(".intensive-section");
      if (sec && sec.classList.contains("is-hidden")) return;
      if (card.getBoundingClientRect().top <= threshold) {
        currentId = card.getAttribute("data-sentence-id");
      }
    });
    if (currentId) setActiveJumpChip(currentId);
  }

  let jumpSpyBound = false;
  function bindJumpScrollSpy() {
    if (jumpSpyBound) return;
    const page = document.getElementById("intensivePage");
    if (!page) return;
    jumpSpyBound = true;
    let raf = null;
    page.addEventListener(
      "scroll",
      () => {
        if (raf) return;
        raf = window.requestAnimationFrame(() => {
          raf = null;
          syncJumpChipByScroll();
        });
      },
      { passive: true }
    );
  }

  function bindJumpBar() {
    const bar = document.getElementById("sentenceJumpBar");
    if (!bar) return;

    bar.querySelectorAll(".sentence-jump-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const id = chip.getAttribute("data-jump-id");
        if (!jumpToSentence(id)) {
          window.AppToast && window.AppToast("该句在当前模块没有卡片，可切到「整篇双语」查看原文");
        }
      });
    });

    bar.querySelectorAll("[data-jump-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = Number(btn.getAttribute("data-jump-step"));
        const ids = Array.from(bar.querySelectorAll(".sentence-jump-chip")).map((c) =>
          c.getAttribute("data-jump-id")
        );
        const cur = bar.querySelector(".sentence-jump-chip.is-current");
        let idx = cur ? ids.indexOf(cur.getAttribute("data-jump-id")) : -1;
        if (idx === -1) idx = step > 0 ? -1 : ids.length;
        const nextId = ids[idx + step];
        if (nextId) jumpToSentence(nextId);
      });
    });

    const topBtn = document.getElementById("sentenceJumpTop");
    if (topBtn) {
      topBtn.addEventListener("click", () => {
        const page = document.getElementById("intensivePage");
        if (page) page.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    bindJumpScrollSpy();
    syncJumpChipByScroll();
  }

  function render(section, callbacks) {
    const container = document.getElementById("intensivePageContainer");
    if (!container || !section) return;

    const vocabEntries = (section.vocabList || [])
      .map((w) => window.KAOYAN_DATA.lookupWord(w))
      .filter(Boolean);
    const outSyllabusCount = vocabEntries.filter((v) => v.level === "out-syllabus").length;
    const keyCount = (section.questions || []).length;
    const longCount = (section.longSentences || []).length;
    const sentenceIndex = buildSentenceIndex(section);

    // 1. 整篇双语精读
    const fullPassageHtml = section.paragraphs
      .map((p) => {
        const enHtml = p.sentences
          .map((s) => {
            const annotated = annotateVocabInSentence(s.en, section);
            const inner = s.evidenceFor
              ? `<span class="mark-key-sentence"><span class="key-q-badge">Q${s.evidenceFor} 依据</span>${annotated}</span>`
              : annotated;
            return `<span class="jump-sentence" id="full-${escapeHtml(s.id)}" data-sentence-id="${escapeHtml(
              s.id
            )}">${inner}</span>`;
          })
          .join(" ");

        const zhHtml = p.sentences.map((s) => escapeHtml(s.zh)).join("");

        return `
          <article class="para-intensive-card">
            <div class="para-card-top">
              <span class="para-role-tag">${escapeHtml(p.role)}</span>
              <span class="para-gist">段落主旨：${escapeHtml(p.gist)}</span>
            </div>
            <p class="intensive-en-text">${enHtml}</p>
            <div class="intensive-zh-text">${zhHtml}</div>
          </article>
        `;
      })
      .join("");

    // 2. 关键句与考点精读
    const keySentencesHtml = (section.questions || [])
      .map((q) => {
        const found = findSentenceById(section, q.evidenceSentenceId);
        const correctOpt = q.options.find((o) => o.key === q.answer);
        const enText = found ? annotateVocabInSentence(found.sentence.en, section) : "";
        const zhText = found ? escapeHtml(found.sentence.zh) : "";

        return `
          <div class="key-sentence-card">
            <div class="key-card-header">
              <span class="key-q-title">第 ${q.num} 题 · 核心考点与依据句</span>
              <span class="stat-chip is-green">正确答案：${q.answer}. ${escapeHtml(correctOpt ? correctOpt.text : "")}</span>
            </div>
            <div style="font-size:15px;color:var(--text-secondary);margin-bottom:10px;">
              <strong>题干：</strong>${escapeHtml(q.stem)}
            </div>
            ${enText ? `<div class="key-en-quote">${enText}</div>` : ""}
            ${zhText ? `<div class="key-zh-trans">${zhText}</div>` : ""}
            <div class="paraphrase-box"><strong>核心对应：</strong>${escapeHtml(q.paraphrase || "")}</div>
            <div class="trap-box" style="white-space:pre-line;">
              <strong>解题剖析：</strong>${escapeHtml(q.explanation)}
              ${q.trapNote ? `\n<strong>避坑提示：</strong>${escapeHtml(q.trapNote)}` : ""}
            </div>
          </div>
        `;
      })
      .join("");

    // 3. 长难句语法精读
    const longSentencesHtml =
      longCount > 0
        ? section.longSentences
            .map((ls, idx) => {
              const chunksHtml = ls.chunks
                .map((c) => {
                  const cls =
                    c.type === "main"
                      ? "chunk-main"
                      : c.type === "clause"
                      ? "chunk-clause"
                      : "chunk-modifier";
                  return `<span class="${cls}">${escapeHtml(c.text)}</span>`;
                })
                .join(" ");

              const stepsHtml = ls.steps
                .map((st, sIdx) => `<div class="ls-step"><strong>步骤 ${sIdx + 1}：</strong>${escapeHtml(st)}</div>`)
                .join("");

              return `
                <div class="long-sentence-card">
                  <div class="ls-header">
                    <span class="ls-badge">长难句 #${idx + 1} · ${escapeHtml(ls.para)}</span>
                    <span class="ls-grammar-tag">${escapeHtml(ls.grammarTag)}</span>
                  </div>
                  <div class="ls-legend">
                    <span><span class="chunk-main">蓝色下划线</span> = 句子主干</span>
                    <span><span class="chunk-clause">琥珀底色</span> = 从句结构</span>
                    <span><span class="chunk-modifier">淡紫底色</span> = 修饰/插入成分</span>
                  </div>
                  <div class="ls-annotated-sentence">${chunksHtml}</div>
                  <div class="ls-breakdown-grid">${stepsHtml}</div>
                  <div class="ls-translation"><strong>精炼译文：</strong>${escapeHtml(ls.translation)}</div>
                </div>
              `;
            })
            .join("")
        : `<p style="color:var(--text-muted);padding:12px 0;">本模块重点聚焦结构范文与数据解读，可在「阅读 / 完形 / 新题型 / 翻译」中查看完整长难句色块拆解。</p>`;

    // 4. 超纲词汇与核心词库
    const sortedVocab = vocabEntries.slice().sort((a, b) => {
      if (a.level === b.level) return a.word.localeCompare(b.word);
      return a.level === "out-syllabus" ? -1 : 1;
    });

    const vocabGridHtml = sortedVocab
      .map((item) => {
        const isOut = item.level === "out-syllabus";
        const saved = window.DictionaryModule && window.DictionaryModule.isSaved(item.word);
        return `
          <div class="vocab-study-card ${isOut ? "is-out-syllabus" : ""}">
            <div>
              <div class="dict-word-row" style="margin-bottom:6px;">
                <span class="dict-word" style="font-size:18px;">${escapeHtml(item.word)}</span>
                <span class="dict-phonetic">${escapeHtml(item.phonetic)}</span>
                <span class="dict-tag ${isOut ? "out-syllabus" : "core"}">${isOut ? "超纲词" : "核心词"}</span>
              </div>
              <div class="dict-meaning" style="font-size:15px;color:var(--text-primary);">${escapeHtml(item.pos)} ${escapeHtml(item.meaning)}</div>
              ${item.collocation ? `<div style="font-size:13px;color:var(--text-muted);margin-top:6px;">真题搭配：${escapeHtml(item.collocation)}</div>` : ""}
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <button class="vocab-add-btn ${saved ? "is-saved" : ""}" data-intensive-vocab="${escapeHtml(item.word)}">
                ${saved ? "✓ 已在生词本" : "+ 加入生词本"}
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="intensive-hero">
        <div class="intensive-hero-top">
          <div>
            <h1 class="intensive-title">${escapeHtml(section.title)} · 整页深度精读</h1>
            <p class="intensive-subtitle">${escapeHtml(section.subtitle || "")}</p>
          </div>
          <button class="btn-secondary-pill" id="backToQuizBtn">← 返回答题模式</button>
        </div>
        <div class="intensive-stats-row">
          <span class="stat-chip is-blue">共 ${section.paragraphs.length} 段双语精读</span>
          <span class="stat-chip is-green">${keyCount} 道题关键句与考点解析</span>
          <span class="stat-chip">${longCount} 句长难句拆解</span>
          <span class="stat-chip is-purple">${outSyllabusCount} 个超纲词汇已标记</span>
        </div>
      </div>

      <div class="intensive-sticky" id="intensiveStickyBar">
        <div class="intensive-nav-bar">
          <div class="intensive-tabs" id="intensiveFilterTabs">
            <button class="intensive-tab-btn ${activeFilter === "all" ? "is-active" : ""}" data-filter="all">全部精读</button>
            <button class="intensive-tab-btn ${activeFilter === "lab" ? "is-active" : ""}" data-filter="lab">逐句手术台</button>
            <button class="intensive-tab-btn ${activeFilter === "verb" ? "is-active" : ""}" data-filter="verb">动词方向分析</button>
            <button class="intensive-tab-btn ${activeFilter === "full" ? "is-active" : ""}" data-filter="full">整篇双语</button>
            <button class="intensive-tab-btn ${activeFilter === "key" ? "is-active" : ""}" data-filter="key">关键句精读</button>
            <button class="intensive-tab-btn ${activeFilter === "long" ? "is-active" : ""}" data-filter="long">长难句拆解</button>
            <button class="intensive-tab-btn ${activeFilter === "vocab" ? "is-active" : ""}" data-filter="vocab">超纲词库 (${outSyllabusCount})</button>
          </div>
        </div>
        ${renderJumpBar(section, sentenceIndex)}
      </div>

      <div class="vocab-legend vocab-legend-row">
        <span><span class="dict-tag out-syllabus">超纲</span> 紫色虚线</span>
        <span><span class="dict-tag core">核心</span> 蓝色下划线</span>
        <span>点击任意标注词可查词收藏</span>
      </div>

      <section class="intensive-section ${activeFilter !== "all" && activeFilter !== "lab" ? "is-hidden" : ""}" data-sec="lab">
        <h2 class="intensive-section-heading"><span class="section-bar-accent is-blue"></span>一、逐句手术台（修剪法五步拆解）</h2>
        ${renderLabSection(section)}
      </section>

      <section class="intensive-section ${activeFilter !== "all" && activeFilter !== "verb" ? "is-hidden" : ""}" data-sec="verb">
        <h2 class="intensive-section-heading"><span class="section-bar-accent is-red"></span>二、动词方向分析（判方向 · 预测正确项）</h2>
        ${renderVerbSection(section)}
      </section>

      <section class="intensive-section ${activeFilter !== "all" && activeFilter !== "full" ? "is-hidden" : ""}" data-sec="full">
        <h2 class="intensive-section-heading"><span class="section-bar-accent"></span>三、整篇文章双语精读（含超纲词汇标记）</h2>
        ${fullPassageHtml}
      </section>

      <section class="intensive-section ${activeFilter !== "all" && activeFilter !== "key" ? "is-hidden" : ""}" data-sec="key">
        <h2 class="intensive-section-heading"><span class="section-bar-accent is-green"></span>四、关键句精读（考点定位与同义替换）</h2>
        ${keySentencesHtml}
      </section>

      <section class="intensive-section ${activeFilter !== "all" && activeFilter !== "long" ? "is-hidden" : ""}" data-sec="long">
        <h2 class="intensive-section-heading"><span class="section-bar-accent is-amber"></span>五、长难句语法精读与结构拆解</h2>
        ${longSentencesHtml}
      </section>

      <section class="intensive-section ${activeFilter !== "all" && activeFilter !== "vocab" ? "is-hidden" : ""}" data-sec="vocab">
        <h2 class="intensive-section-heading"><span class="section-bar-accent is-purple"></span>六、超纲词汇与高频考点词库</h2>
        <div class="vocab-cards-grid">${vocabGridHtml}</div>
      </section>
    `;

    const backBtn = document.getElementById("backToQuizBtn");
    if (backBtn && callbacks && typeof callbacks.onBackToQuiz === "function") {
      backBtn.addEventListener("click", callbacks.onBackToQuiz);
    }

    // 逐句手术台：查看规格 / 复制生成提示词
    const specBtn = document.getElementById("openSpecBtn");
    if (specBtn) specBtn.addEventListener("click", openSpecModal);
    const copyBtn = document.getElementById("copyLabPromptBtn");
    if (copyBtn) copyBtn.addEventListener("click", () => copyLabPrompt(section));

    // 动词方向分析：查看角色要求 / 复制生成提示词
    const verbRoleBtn = document.getElementById("openVerbRoleBtn");
    if (verbRoleBtn) verbRoleBtn.addEventListener("click", openVerbRoleModal);
    const copyVerbBtn = document.getElementById("copyVerbPromptBtn");
    if (copyVerbBtn) copyVerbBtn.addEventListener("click", () => copyVerbPrompt(section));
    bindSpecModalOnce();
    bindJumpBar();

    container.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        container.querySelectorAll("[data-filter]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-filter") === activeFilter);
        });
        container.querySelectorAll(".intensive-section").forEach((sec) => {
          const name = sec.getAttribute("data-sec");
          sec.classList.toggle("is-hidden", activeFilter !== "all" && activeFilter !== name);
        });
        const jumpbar = document.getElementById("sentenceJumpBar");
        if (jumpbar) {
          jumpbar.classList.toggle("is-hidden", JUMP_FILTERS.indexOf(activeFilter) === -1);
        }
        window.setTimeout(syncJumpChipByScroll, 90);
      });
    });

    container.querySelectorAll("[data-lookup-word]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const w = el.getAttribute("data-lookup-word");
        window.DictionaryModule && window.DictionaryModule.showWordPopup(w, e.clientX, e.clientY);
      });
    });

    container.querySelectorAll("[data-intensive-vocab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const w = btn.getAttribute("data-intensive-vocab");
        const entry = window.KAOYAN_DATA.lookupWord(w);
        if (entry && window.DictionaryModule) {
          const saved = window.DictionaryModule.toggleVocab(entry);
          btn.classList.toggle("is-saved", saved);
          btn.textContent = saved ? "✓ 已在生词本" : "+ 加入生词本";
          window.AppToast && window.AppToast(saved ? `已收藏：${entry.word}` : `已移除：${entry.word}`);
        }
      });
    });
  }

  return {
    render,
    setFilter: (f) => { activeFilter = f; }
  };
})();
