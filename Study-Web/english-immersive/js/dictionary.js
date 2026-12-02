/* ==========================================================================
   实时查词、划词/双击浮窗与生词本管理（支持本地持久化与欧陆词典格式导出）
   ========================================================================== */

window.DictionaryModule = (function () {
  const STORAGE_KEY = "kaoyan_vocab_book_v2";
  let vocabMap = {};
  let popupEl = null;
  let onVocabChange = null;

  function loadVocab() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      vocabMap = raw ? JSON.parse(raw) : {};
    } catch (e) {
      vocabMap = {};
    }
  }

  function saveVocab() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(vocabMap));
    } catch (e) {}
    updateVocabBadge();
    if (typeof onVocabChange === "function") onVocabChange(getVocabList());
  }

  function getVocabList() {
    return Object.values(vocabMap).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  }

  function isSaved(word) {
    if (!word) return false;
    return Boolean(vocabMap[word.toLowerCase()]);
  }

  function toggleVocab(entry) {
    if (!entry || !entry.word) return false;
    const key = entry.word.toLowerCase();
    if (vocabMap[key]) {
      delete vocabMap[key];
      saveVocab();
      return false;
    } else {
      vocabMap[key] = {
        word: entry.word,
        phonetic: entry.phonetic || "",
        pos: entry.pos || "",
        meaning: entry.meaning || "",
        level: entry.level || "core",
        collocation: entry.collocation || "",
        savedAt: Date.now()
      };
      saveVocab();
      return true;
    }
  }

  function updateVocabBadge() {
    const badge = document.getElementById("vocabCountBadge");
    if (badge) badge.textContent = String(Object.keys(vocabMap).length);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDropdown(query) {
    const dropdown = document.getElementById("searchDropdown");
    if (!dropdown) return;
    const trimmed = (query || "").trim();
    if (!trimmed) {
      dropdown.classList.remove("is-open");
      dropdown.innerHTML = "";
      return;
    }

    const matches = window.KAOYAN_DATA.searchWords(trimmed);
    if (!matches.length) {
      dropdown.innerHTML = `
        <div class="dict-item">
          <div>
            <div class="dict-word">${escapeHtml(trimmed)}</div>
            <div class="dict-meaning">本地真题词库暂未收录，可先加入生词本稍后查阅</div>
          </div>
          <button class="vocab-add-btn" data-add-custom="${escapeHtml(trimmed)}">+ 生词本</button>
        </div>
      `;
    } else {
      dropdown.innerHTML = matches
        .map((item) => {
          const saved = isSaved(item.word);
          const tagHtml =
            item.level === "out-syllabus"
              ? `<span class="dict-tag out-syllabus">超纲</span>`
              : `<span class="dict-tag core">核心</span>`;
          return `
            <div class="dict-item" data-word="${escapeHtml(item.word)}">
              <div>
                <div class="dict-word-row">
                  <span class="dict-word">${escapeHtml(item.word)}</span>
                  <span class="dict-phonetic">${escapeHtml(item.phonetic)}</span>
                  ${tagHtml}
                </div>
                <div class="dict-meaning">${escapeHtml(item.pos)} ${escapeHtml(item.meaning)}</div>
              </div>
              <button class="vocab-add-btn ${saved ? "is-saved" : ""}" data-toggle-word="${escapeHtml(item.word)}">
                ${saved ? "✓ 已收藏" : "+ 生词本"}
              </button>
            </div>
          `;
        })
        .join("");
    }
    dropdown.classList.add("is-open");
  }

  function showWordPopup(rawWord, clientX, clientY) {
    if (!popupEl) return;
    const clean = (rawWord || "").trim().replace(/[^a-zA-Z-]/g, "");
    if (!clean || clean.length < 2) return;

    const entry = window.KAOYAN_DATA.lookupWord(clean) || {
      word: clean.toLowerCase(),
      phonetic: "",
      pos: "",
      meaning: "暂未命中内置高频词条，建议加入生词本集中复习。",
      level: "core",
      collocation: ""
    };

    const saved = isSaved(entry.word);
    const levelTag =
      entry.level === "out-syllabus"
        ? `<span class="dict-tag out-syllabus">超纲词</span>`
        : `<span class="dict-tag core">考研核心</span>`;

    popupEl.innerHTML = `
      <div class="word-popup-header">
        <div>
          <div class="dict-word-row">
            <span class="word-popup-title">${escapeHtml(entry.word)}</span>
            ${levelTag}
          </div>
          <div class="word-popup-phonetic">${escapeHtml(entry.phonetic)} ${escapeHtml(entry.pos)}</div>
        </div>
        <button id="closeWordPopupBtn" aria-label="关闭" style="font-size:18px;color:var(--text-muted);padding:2px 6px;">✕</button>
      </div>
      <div class="word-popup-meaning">${escapeHtml(entry.meaning)}</div>
      ${entry.collocation ? `<div class="word-popup-colloc">真题搭配：${escapeHtml(entry.collocation)}</div>` : ""}
      <div class="word-popup-footer">
        <button class="vocab-add-btn ${saved ? "is-saved" : ""}" id="popupSaveVocabBtn">
          ${saved ? "✓ 已在生词本" : "+ 加入生词本"}
        </button>
        <button class="locate-evidence-btn" id="popupCopyWordBtn">复制单词</button>
      </div>
    `;

    popupEl.classList.add("is-open");
    const pad = 16;
    const rect = popupEl.getBoundingClientRect();
    let left = Math.min(window.innerWidth - rect.width - pad, Math.max(pad, clientX - rect.width / 2));
    let top = clientY + 18;
    if (top + rect.height + pad > window.innerHeight) {
      top = Math.max(pad, clientY - rect.height - 16);
    }
    popupEl.style.left = `${left}px`;
    popupEl.style.top = `${top}px`;

    const closeBtn = document.getElementById("closeWordPopupBtn");
    if (closeBtn) closeBtn.addEventListener("click", hideWordPopup);

    const saveBtn = document.getElementById("popupSaveVocabBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const nowSaved = toggleVocab(entry);
        saveBtn.classList.toggle("is-saved", nowSaved);
        saveBtn.textContent = nowSaved ? "✓ 已在生词本" : "+ 加入生词本";
        window.AppToast && window.AppToast(nowSaved ? `已将 “${entry.word}” 加入生词本` : `已从生词本移除 “${entry.word}”`);
      });
    }

    const copyBtn = document.getElementById("popupCopyWordBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(entry.word).catch(() => {});
        }
        window.AppToast && window.AppToast(`已复制：${entry.word}`);
      });
    }
  }

  function hideWordPopup() {
    if (popupEl) popupEl.classList.remove("is-open");
  }

  function renderVocabModal() {
    const body = document.getElementById("vocabModalBody");
    if (!body) return;
    const list = getVocabList();
    if (!list.length) {
      body.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:32px 0;">生词本还是空的。双击文章单词或使用左上角查词框即可一键收藏。</p>`;
      return;
    }
    body.innerHTML = list
      .map(
        (item) => `
      <div class="dict-item" style="border-bottom:1px solid var(--border-light);border-radius:0;">
        <div>
          <div class="dict-word-row">
            <span class="dict-word">${escapeHtml(item.word)}</span>
            <span class="dict-phonetic">${escapeHtml(item.phonetic)}</span>
            ${
              item.level === "out-syllabus"
                ? `<span class="dict-tag out-syllabus">超纲</span>`
                : `<span class="dict-tag core">核心</span>`
            }
          </div>
          <div class="dict-meaning">${escapeHtml(item.pos)} ${escapeHtml(item.meaning)}</div>
        </div>
        <button class="vocab-add-btn is-saved" data-remove-vocab="${escapeHtml(item.word)}">移除</button>
      </div>
    `
      )
      .join("");
  }

  function exportVocabTxt() {
    const list = getVocabList();
    if (!list.length) {
      window.AppToast && window.AppToast("生词本为空，暂无可导出单词");
      return;
    }
    const content = list.map((i) => i.word).join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kaoyan-english2-vocab.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
    window.AppToast && window.AppToast(`已导出 ${list.length} 个单词（支持欧陆词典直接导入）`);
  }

  function init(options) {
    onVocabChange = options && options.onVocabChange;
    loadVocab();
    updateVocabBadge();

    popupEl = document.getElementById("wordPopup");
    const input = document.getElementById("dictSearchInput");
    const dropdown = document.getElementById("searchDropdown");

    if (input) {
      input.addEventListener("input", (e) => renderDropdown(e.target.value));
      input.addEventListener("focus", (e) => {
        if (e.target.value.trim()) renderDropdown(e.target.value);
      });
    }

    if (dropdown) {
      dropdown.addEventListener("click", (e) => {
        const toggleBtn = e.target.closest("[data-toggle-word]");
        if (toggleBtn) {
          e.stopPropagation();
          const w = toggleBtn.getAttribute("data-toggle-word");
          const entry = window.KAOYAN_DATA.lookupWord(w);
          if (entry) {
            const saved = toggleVocab(entry);
            toggleBtn.classList.toggle("is-saved", saved);
            toggleBtn.textContent = saved ? "✓ 已收藏" : "+ 生词本";
            window.AppToast && window.AppToast(saved ? `已加入生词本：${entry.word}` : `已移除：${entry.word}`);
          }
          return;
        }
        const customBtn = e.target.closest("[data-add-custom]");
        if (customBtn) {
          e.stopPropagation();
          const w = customBtn.getAttribute("data-add-custom");
          toggleVocab({ word: w, meaning: "自定义收藏词" });
          renderDropdown(input ? input.value : "");
          window.AppToast && window.AppToast(`已加入生词本：${w}`);
        }
      });
    }

    const vocabBtn = document.getElementById("openVocabModalBtn");
    const vocabBackdrop = document.getElementById("vocabModalBackdrop");
    const closeVocabBtn = document.getElementById("closeVocabModalBtn");
    const exportBtn = document.getElementById("exportVocabBtn");

    if (vocabBtn && vocabBackdrop) {
      vocabBtn.addEventListener("click", () => {
        renderVocabModal();
        vocabBackdrop.classList.add("is-open");
      });
    }
    if (closeVocabBtn && vocabBackdrop) {
      closeVocabBtn.addEventListener("click", () => vocabBackdrop.classList.remove("is-open"));
    }
    if (vocabBackdrop) {
      vocabBackdrop.addEventListener("click", (e) => {
        if (e.target === vocabBackdrop) vocabBackdrop.classList.remove("is-open");
        const rmBtn = e.target.closest("[data-remove-vocab]");
        if (rmBtn) {
          const w = rmBtn.getAttribute("data-remove-vocab");
          toggleVocab({ word: w });
          renderVocabModal();
        }
      });
    }
    if (exportBtn) exportBtn.addEventListener("click", exportVocabTxt);

    document.addEventListener("click", (e) => {
      if (dropdown && !e.target.closest(".search-box-wrap")) {
        dropdown.classList.remove("is-open");
      }
      if (
        popupEl &&
        popupEl.classList.contains("is-open") &&
        !e.target.closest("#wordPopup") &&
        !e.target.closest(".passage-word") &&
        !e.target.closest(".mark-out-syllabus") &&
        !e.target.closest(".mark-core-vocab")
      ) {
        hideWordPopup();
      }
    });
  }

  return {
    init,
    isSaved,
    toggleVocab,
    getVocabList,
    showWordPopup,
    hideWordPopup,
    renderDropdown,
    exportVocabTxt
  };
})();
