/* ==========================================================================
   考研英语二沉浸式刷题主控制器 (v2)
   - 默认加载完整 2021 年真题（完形/阅读1-4/新题型/翻译/写作），同时保留 2023 年真题
   - 左右自适应宽度 + 左侧顶部自然阅读流 + 右侧放大上下居中答题卡
   - 智能合体模式（绿色鼠标箭头：点击=选择，拖动=画笔）
   ========================================================================== */

window.AppToast = function (msg) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast-msg";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s";
    setTimeout(() => el.remove(), 260);
  }, 2200);
};

window.KaoyanApp = (function () {
  const SETTINGS_KEY = "kaoyan_reader_settings_v3";
  const DEFAULT_READING_FONT_SIZE = 26; // 阅读正文默认字号（21 → 24 → 26，整体两轮上调）
  const LEGACY_READING_FONT_SIZE = 21;  // 初版默认值
  const PREV_READING_FONT_SIZE = 24;    // 上一版默认值
  const FONT_SIZE_MIN = 16;
  const FONT_SIZE_MAX = 34;

  const state = {
    year: "2021",
    sectionId: "reading1", // 默认打开 2021 第一篇阅读（全 8 题型均可自由切换）
    questionIndex: 0,
    mode: "quiz",          // quiz | intensive
    doubtMode: false,

    settings: {
      theme: "white",
      readingFontSize: DEFAULT_READING_FONT_SIZE,
      readingLineHeight: 1.9,
      readingParaGap: 24,
      readingWidthMode: "adaptive", // adaptive(默认，铺满左栏) | fixed(固定行宽)
      readingMaxWidth: 640,
      leftPaneRatio: 46, // 左栏占比 46%，把更多宽度让给右侧答题区（可在设置里 35%–65% 调节）
      hideCorrectAnswerOnWrong: true
    },

    answers: {},
    submitted: {},
    revealedWrong: {},
    eliminated: {},
    flaggedParagraphs: {},
    highlightedSentenceId: null,

    timerSeconds: 0,
    timerRunning: true,
    timerInterval: null
  };

  function getQuestionKey(qNum) {
    return `${state.year}:${state.sectionId}:${qNum}`;
  }

  function getCurrentSection() {
    const exam = window.KAOYAN_DATA.EXAMS[state.year];
    if (!exam) return null;
    return exam.sections[state.sectionId] || Object.values(exam.sections)[0];
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) || {};
      // 一次性迁移：历次旧默认字号（21 / 24）会一直留在本地缓存里覆盖新默认值，统一上调到 26；
      // 用户自己手动调过的其他字号（22 / 28…）保持不变
      if (!saved.fontSizeMigratedV4) {
        if (
          saved.readingFontSize === LEGACY_READING_FONT_SIZE ||
          saved.readingFontSize === PREV_READING_FONT_SIZE
        ) {
          saved.readingFontSize = DEFAULT_READING_FONT_SIZE;
        }
      }
      saved.fontSizeMigratedV4 = true;

      // 一次性迁移：旧默认分栏 50% 会让答题区偏窄，统一改为 46%；用户手动拖过的其他比例保留
      if (!saved.paneRatioMigratedV1 && saved.leftPaneRatio === 50) {
        saved.leftPaneRatio = 46;
      }
      saved.paneRatioMigratedV1 = true;
      Object.assign(state.settings, saved);
      saveSettings();
    } catch (_) {}
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
    } catch (_) {}
  }

  // 阅读区宽度模式：adaptive（默认，随左栏自适应铺满）| fixed（固定行宽）
  function isAdaptiveWidth() {
    return state.settings.readingWidthMode !== "fixed";
  }

  // 答题卡整体上移量（px）。居中盒每加 2px 底部内边距才上移 1px，
  // 因此这里按「实际可用余量 / 2」自适应收敛，绝不让卡片顶部被裁掉或冒出滚动条。
  const ANSWER_CARD_TOTAL_LIFT = 60;

  function applyAnswerCardLift() {
    const area = document.querySelector(".question-scroll-area");
    const card = document.getElementById("questionCard");
    if (!area || !card) return;
    if (!area.clientHeight) return; // 整页精读模式下右侧被隐藏，不测量，保留上次值

    const areaStyle = getComputedStyle(area);
    const innerH =
      area.clientHeight - parseFloat(areaStyle.paddingTop) - parseFloat(areaStyle.paddingBottom);
    const maxLift = Math.max(0, (innerH - card.offsetHeight) / 2);
    const lift = Math.min(ANSWER_CARD_TOTAL_LIFT, maxLift);

    document.documentElement.style.setProperty("--answer-card-lift", `${Math.round(lift * 2)}px`);
  }

  function applyTypographyAndTheme() {
    const root = document.documentElement;
    const s = state.settings;

    if (s.theme === "white") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", s.theme);

    root.style.setProperty("--reading-font-size", `${s.readingFontSize}px`);
    root.style.setProperty("--reading-line-height", String(s.readingLineHeight));
    root.style.setProperty("--reading-para-gap", `${s.readingParaGap}px`);
    root.style.setProperty("--reading-max-width", isAdaptiveWidth() ? "100%" : `${s.readingMaxWidth}px`);
    root.style.setProperty("--left-pane-ratio", `${s.leftPaneRatio}%`);
    root.setAttribute("data-reading-width", isAdaptiveWidth() ? "adaptive" : "fixed");

    const readout = document.getElementById("fontSizeReadout");
    if (readout) readout.textContent = `${s.readingFontSize}px`;

    const widthVal = document.getElementById("columnRatioVal");
    if (widthVal) widthVal.textContent = `${s.leftPaneRatio}%`;
    const widthSlider = document.getElementById("columnRatioSlider");
    if (widthSlider) widthSlider.value = String(s.leftPaneRatio);

    const measureVal = document.getElementById("measureVal");
    if (measureVal) {
      measureVal.textContent = isAdaptiveWidth() ? "自适应铺满" : `${s.readingMaxWidth}px`;
    }
    const measureSlider = document.getElementById("measureSlider");
    if (measureSlider) {
      measureSlider.value = String(s.readingMaxWidth);
      measureSlider.disabled = isAdaptiveWidth();
    }
    document.querySelectorAll("[data-width-mode]").forEach((btn) => {
      const mode = btn.getAttribute("data-width-mode");
      btn.classList.toggle("is-active", (mode === "fixed") === !isAdaptiveWidth());
    });

    const foldToggle = document.getElementById("hideWrongAnswerToggle");
    if (foldToggle) foldToggle.checked = Boolean(s.hideCorrectAnswerOnWrong);

    document.querySelectorAll("[data-theme-opt]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-theme-opt") === s.theme);
    });
    document.querySelectorAll("[data-lineheight-opt]").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.getAttribute("data-lineheight-opt")) === Number(s.readingLineHeight));
    });

    window.AnnotationEngine && window.AnnotationEngine.refreshAllSurfaces();
  }

  function adjustFontSize(delta) {
    const next = Math.max(FONT_SIZE_MIN, Math.min(FONT_SIZE_MAX, state.settings.readingFontSize + delta));
    if (next === state.settings.readingFontSize) return;
    state.settings.readingFontSize = next;
    saveSettings();
    applyTypographyAndTheme();
  }

  // --- 计时器 ---
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerDisplay() {
    const textEl = document.getElementById("timerDisplay");
    const pillEl = document.getElementById("timerPill");
    const toggleBtn = document.getElementById("timerToggleBtn");
    if (textEl) textEl.textContent = formatTime(state.timerSeconds);
    if (pillEl) pillEl.classList.toggle("is-paused", !state.timerRunning);
    if (toggleBtn) {
      toggleBtn.title = state.timerRunning ? "暂停计时" : "继续计时";
      toggleBtn.innerHTML = state.timerRunning
        ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`
        : `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>`;
    }
  }

  function startTimerLoop() {
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      if (state.timerRunning) {
        state.timerSeconds += 1;
        updateTimerDisplay();
      }
    }, 1000);
    updateTimerDisplay();
  }

  function toggleTimer() {
    state.timerRunning = !state.timerRunning;
    updateTimerDisplay();
  }

  function resetTimer() {
    state.timerSeconds = 0;
    updateTimerDisplay();
    window.AppToast("专注计时器已重置");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // --- 真题导航 ---
  // 年份下拉按 EXAMS 实际已注册的年份生成，导入新真题后无需改 HTML
  function renderYearOptions() {
    const sel = document.getElementById("yearSelect");
    if (!sel) return;
    const years = Object.keys(window.KAOYAN_DATA.EXAMS).sort((a, b) => Number(b) - Number(a));
    if (state.year !== "2021" && !years.includes(state.year)) state.year = "2021";
    sel.innerHTML = years
      .map((y) => {
        const exam = window.KAOYAN_DATA.EXAMS[y];
        const secCount = exam && exam.sections ? Object.keys(exam.sections).length : 0;
        const label = `${y}年${secCount >= 8 ? "（全卷）" : `（${secCount} 个题型）`}`;
        return `<option value="${y}" ${y === state.year ? "selected" : ""}>${label}</option>`;
      })
      .join("");
  }

  function renderSectionTabs() {
    const tabsWrap = document.getElementById("sectionTabs");
    const yearSelect = document.getElementById("yearSelect");
    const exam = window.KAOYAN_DATA.EXAMS[state.year];
    if (yearSelect && yearSelect.value !== state.year) yearSelect.value = state.year;
    if (!tabsWrap || !exam) return;

    tabsWrap.innerHTML = window.KAOYAN_DATA.SECTION_ORDER.map((item) => {
      const available = Boolean(exam.sections[item.id]);
      const isActive = item.id === state.sectionId;
      return `
        <button class="section-tab ${isActive ? "is-active" : ""}"
                data-section-id="${item.id}"
                ${available ? "" : 'style="opacity:0.42;" title="2021年已收录全8个题型，可切换2021体验"'}>
          ${item.name}
        </button>
      `;
    }).join("");

    tabsWrap.querySelectorAll("[data-section-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-section-id");
        if (!exam.sections[sid]) {
          window.AppToast(`${exam.label}暂未录入该题型（可用「复制生成提示词」按规格补齐）`);
          return;
        }
        state.sectionId = sid;
        state.questionIndex = 0;
        state.highlightedSentenceId = null;
        renderAll();
        const lp = document.getElementById("leftPane");
        if (lp) lp.scrollTop = 0;
      });
    });
  }

  // 将英文句渲染为可双击查词的词元，并支持完形填空交互式空格
  function tokenizeSentenceHtml(text, section) {
    const parts = text.split(/(___\d+___)/g);
    const activeQ = section && section.questions && section.questions[state.questionIndex];

    return parts
      .map((part) => {
        const blankMatch = part.match(/^___(\d+)___$/);
        if (blankMatch) {
          const num = Number(blankMatch[1]);
          const qObj = section.questions.find((q) => q.num === num);
          const qKey = getQuestionKey(num);
          const chosen = state.answers[qKey];
          const isSub = Boolean(state.submitted[qKey]);
          const chosenOpt = qObj && chosen ? qObj.options.find((o) => o.key === chosen) : null;
          const isCurrent = activeQ && activeQ.num === num;

          const cls = ["cloze-blank"];
          if (isCurrent) cls.push("is-active");
          else if (isSub && chosen === qObj.answer) cls.push("is-correct");
          else if (isSub && chosen !== qObj.answer) cls.push("is-wrong");

          const label = chosenOpt ? `${num}. ${chosenOpt.text}` : `${num}`;
          return `<span class="${cls.join(" ")}" data-blank-num="${num}" title="点击跳转第 ${num} 题">${escapeHtml(label)}</span>`;
        }
        return part.replace(/([A-Za-z][A-Za-z'-]*)/g, (m) => `<span class="passage-word">${escapeHtml(m)}</span>`);
      })
      .join("");
  }

  // --- 左侧英文阅读原文区（自然顶对齐，不强行上下居中） ---
  function renderPassage() {
    const section = getCurrentSection();
    const container = document.getElementById("passageArticle");
    const kicker = document.getElementById("passageKicker");
    if (!section || !container) return;

    if (kicker) kicker.textContent = section.title;

    let html = section.paragraphs
      .map((p, idx) => {
        const flagKey = `${state.year}:${state.sectionId}:${p.id}`;
        const isFlagged = Boolean(state.flaggedParagraphs[flagKey]);
        const showRoleTag = section.type === "newtype" || section.type === "writing";
        const sentencesHtml = p.sentences
          .map((s) => {
            const hl = state.highlightedSentenceId === s.id ? "is-evidence-highlight" : "";
            return `<span class="passage-sentence ${hl}" data-sentence-id="${s.id}">${tokenizeSentenceHtml(s.en, section)}</span>`;
          })
          .join(" ");

        return `
          <p class="passage-paragraph ${state.doubtMode ? "is-doubt-mode" : ""} ${isFlagged ? "is-flagged" : ""}"
             data-para-id="${p.id}" data-flag-key="${flagKey}">
            ${showRoleTag ? `<span class="para-section-tag">${escapeHtml(p.role)}</span><br/>` : ""}
            ${isFlagged ? `<span class="para-flag-badge">⚑ 难点段落 · P${idx + 1}</span><br/>` : ""}
            ${sentencesHtml}
          </p>
        `;
      })
      .join("");

    // 若为写作图表题（如 2021 Part B），附带高保真柱状图渲染
    if (section.chartData && Array.isArray(section.chartData.bars)) {
      const barsHtml = section.chartData.bars
        .map(
          (b) => `
        <div class="chart-bar-row">
          <span class="chart-bar-label">${escapeHtml(b.label)}</span>
          <div class="chart-bar-track">
            <div class="chart-bar-fill" style="width:${Math.min(100, (b.value / 60) * 100)}%;"></div>
          </div>
          <span class="chart-bar-val">${b.value}%</span>
        </div>
      `
        )
        .join("");

      html += `
        <div class="writing-chart-box">
          <div class="writing-chart-title">${escapeHtml(section.chartData.title)}</div>
          ${barsHtml}
        </div>
      `;
    }

    container.innerHTML = html;

    // 完形填空点击空格直接切换对应题号
    container.querySelectorAll("[data-blank-num]").forEach((blankEl) => {
      blankEl.addEventListener("click", (e) => {
        e.stopPropagation();
        const num = Number(blankEl.getAttribute("data-blank-num"));
        const idx = section.questions.findIndex((q) => q.num === num);
        if (idx !== -1) {
          state.questionIndex = idx;
          renderPassage();
          renderQuestionCard();
        }
      });
    });

    // 双击单词查词
    container.querySelectorAll(".passage-word").forEach((wordEl) => {
      wordEl.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        window.DictionaryModule && window.DictionaryModule.showWordPopup(wordEl.textContent, e.clientX, e.clientY);
      });
    });

    // 难点段落点击标记
    container.querySelectorAll(".passage-paragraph").forEach((pEl) => {
      pEl.addEventListener("click", () => {
        if (!state.doubtMode) return;
        const fk = pEl.getAttribute("data-flag-key");
        state.flaggedParagraphs[fk] = !state.flaggedParagraphs[fk];
        renderPassage();
        updateDoubtButtonCount();
        window.AppToast(state.flaggedParagraphs[fk] ? "已标记为难点段落" : "已取消难点标记");
      });
    });

    window.AnnotationEngine && window.AnnotationEngine.setSurfaceScope("passage", `passage:${state.year}:${state.sectionId}`);
  }

  function highlightEvidenceSentence(sentenceId) {
    state.highlightedSentenceId = sentenceId;
    document.querySelectorAll(".passage-sentence").forEach((el) => {
      const match = el.getAttribute("data-sentence-id") === sentenceId;
      el.classList.toggle("is-evidence-highlight", match);
      if (match) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  function findSentenceObj(section, sentenceId) {
    for (const p of section.paragraphs) {
      for (const s of p.sentences) {
        if (s.id === sentenceId) return s;
      }
    }
    return null;
  }

  // 翻译 / 写作等无客观题的题型：右侧给出说明，避免残留上一题的卡片
  function renderQuestionPlaceholder(section) {
    const navRow = document.getElementById("questionNavRow");
    if (navRow) {
      navRow.innerHTML = "";
      navRow.classList.remove("is-many");
    }
    const stemEl = document.getElementById("questionStem");
    if (stemEl) {
      stemEl.innerHTML = `<span class="question-num-prefix">${escapeHtml(section.name)}</span>本题型为笔答，没有客观选项`;
    }
    const optionsList = document.getElementById("optionsList");
    if (optionsList) {
      optionsList.classList.remove("is-compact-7");
      optionsList.innerHTML = `
        <div style="padding:16px 18px;border-radius:12px;background:var(--bg-subtle);
                    color:var(--text-secondary);font-size:15.5px;line-height:1.9;">
          左侧已给出本部分的<b>题目要求与原文</b>。请按考试要求动笔（或在作文本上）完成，本页不设选项、不参与客观题判分。<br/>
          需要逐句拆解时，可切到「整页精读」用逐句手术台 / 动词方向分析（该年份需先录入对应数据）。
        </div>`;
    }
    const feedbackSlot = document.getElementById("feedbackSlot");
    if (feedbackSlot) feedbackSlot.innerHTML = "";
    const singleBtn = document.getElementById("singleSubmitBtn");
    const allBtn = document.getElementById("submitAllBtn");
    if (singleBtn) {
      singleBtn.disabled = true;
      singleBtn.textContent = "本题型无客观题";
    }
    if (allBtn) {
      allBtn.disabled = true;
      allBtn.textContent = "本题型无客观题";
    }
    window.AnnotationEngine &&
      window.AnnotationEngine.setSurfaceScope("question", `question:${state.year}:${state.sectionId}:none`);
    applyAnswerCardLift();
  }

  // --- 右侧放大版、上下居中的答题卡片 ---
  function renderQuestionCard() {
    const section = getCurrentSection();
    if (!section) return;
    if (!section.questions || !section.questions.length) {
      renderQuestionPlaceholder(section);
      return;
    }
    if (state.questionIndex >= section.questions.length) state.questionIndex = 0;

    const q = section.questions[state.questionIndex];
    const qKey = getQuestionKey(q.num);
    const chosen = state.answers[qKey] || null;
    const isSubmitted = Boolean(state.submitted[qKey]);
    const isCorrect = isSubmitted && chosen === q.answer;
    const isWrong = isSubmitted && chosen !== q.answer;
    const shouldFoldCorrect = Boolean(state.settings.hideCorrectAnswerOnWrong);
    const isRevealed = isCorrect || (isWrong && (!shouldFoldCorrect || Boolean(state.revealedWrong[qKey])));
    const elimSet = state.eliminated[qKey] || [];

    // 1. 题号导航胶囊
    const navRow = document.getElementById("questionNavRow");
    if (navRow) {
      navRow.classList.toggle("is-many", section.questions.length > 8);
      navRow.innerHTML = section.questions
        .map((item, idx) => {
          const k = getQuestionKey(item.num);
          const ans = state.answers[k];
          const sub = Boolean(state.submitted[k]);
          const classes = ["q-pill"];
          if (idx === state.questionIndex) classes.push("is-current");
          else if (sub && ans === item.answer) classes.push("is-correct");
          else if (sub && ans !== item.answer) classes.push("is-wrong");
          else if (ans) classes.push("is-answered");

          const label = ans && idx !== state.questionIndex ? `${item.num}·${ans}` : String(item.num);
          return `<button class="${classes.join(" ")}" data-q-index="${idx}" title="第 ${item.num} 题">${label}</button>`;
        })
        .join("");

      navRow.querySelectorAll("[data-q-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.questionIndex = Number(btn.getAttribute("data-q-index"));
          if (section.type === "cloze") renderPassage();
          renderQuestionCard();
        });
      });
    }

    // 2. 题干
    const stemEl = document.getElementById("questionStem");
    if (stemEl) {
      stemEl.innerHTML = `<span class="question-num-prefix">${q.num}.</span>${escapeHtml(q.stem)}`;
    }

    // 3. 选项卡片（兼容 4 选 1 及新题型 7 选 5）
    const optionsList = document.getElementById("optionsList");
    if (optionsList) {
      optionsList.classList.toggle("is-compact-7", q.options.length > 4);
      optionsList.innerHTML = q.options
        .map((opt) => {
          const cls = ["option-card"];
          let statusTag = "";

          if (elimSet.includes(opt.key) && !isSubmitted) {
            cls.push("is-eliminated");
          }

          if (isSubmitted) {
            if (opt.key === chosen && isCorrect) {
              cls.push("is-correct-reveal");
              statusTag = `<span class="option-status-tag">✓ 回答正确</span>`;
            } else if (opt.key === chosen && isWrong) {
              cls.push("is-wrong-choice");
              statusTag = `<span class="option-status-tag">✗ 你的选择</span>`;
            } else if (opt.key === q.answer && isRevealed) {
              cls.push("is-correct-reveal");
              statusTag = `<span class="option-status-tag">✓ 正确答案</span>`;
            }
          } else if (opt.key === chosen) {
            cls.push("is-selected");
          }

          return `
            <button type="button" class="${cls.join(" ")}" data-option-key="${opt.key}">
              <span class="option-letter">${opt.key}.</span>
              <span class="option-text">${escapeHtml(opt.text)}</span>
              ${statusTag}
            </button>
          `;
        })
        .join("");

      optionsList.querySelectorAll("[data-option-key]").forEach((btn) => {
        const optKey = btn.getAttribute("data-option-key");

        btn.addEventListener("click", () => {
          if (isSubmitted) return;
          state.answers[qKey] = optKey;
          if (state.eliminated[qKey]) {
            state.eliminated[qKey] = state.eliminated[qKey].filter((x) => x !== optKey);
          }
          if (section.type === "cloze") renderPassage();
          renderQuestionCard();
        });

        btn.addEventListener("contextmenu", (e) => {
          e.preventDefault();
          if (isSubmitted) return;
          toggleEliminateOption(qKey, optKey);
        });

        let pressTimer = null;
        btn.addEventListener("pointerdown", (e) => {
          if (e.pointerType === "mouse" || isSubmitted) return;
          pressTimer = setTimeout(() => toggleEliminateOption(qKey, optKey), 450);
        });
        const cancelPress = () => clearTimeout(pressTimer);
        btn.addEventListener("pointerup", cancelPress);
        btn.addEventListener("pointercancel", cancelPress);
        btn.addEventListener("pointermove", cancelPress);
      });
    }

    // 4. 提交按钮状态与进度
    const answeredCount = section.questions.filter((item) => Boolean(state.answers[getQuestionKey(item.num)])).length;
    const singleBtn = document.getElementById("singleSubmitBtn");
    const allBtn = document.getElementById("submitAllBtn");

    const hasAnswerKey = section.questions.some((item) => Boolean(item.answer));
    if (singleBtn) {
      singleBtn.disabled = !hasAnswerKey || !chosen || isSubmitted;
      singleBtn.textContent = !hasAnswerKey
        ? "该年份暂无答案"
        : isSubmitted
        ? "本题已提交"
        : "单题提交";
    }
    if (allBtn) {
      allBtn.disabled = !hasAnswerKey;
      allBtn.textContent = hasAnswerKey
        ? `整篇提交 (${answeredCount}/${section.questions.length})`
        : "该年份暂无答案";
    }

    // 5. 答题反馈面板（答错先折叠正确答案，点击后展开正确选项与原文依据句）
    const feedbackSlot = document.getElementById("feedbackSlot");
    if (feedbackSlot && !hasAnswerKey) {
      feedbackSlot.innerHTML = `
        <div class="feedback-note">
          本年份未收录官方答案：选项可自由作答与标记，但<b>不判分</b>、不显示正确项。
          需要逐题依据可切到「整页精读」，或参考 2019 / 2022–2026 的完整版本。
        </div>`;
    } else if (feedbackSlot) {
      if (!isSubmitted) {
        feedbackSlot.innerHTML = "";
      } else {
        const evidenceObj = findSentenceObj(section, q.evidenceSentenceId);
        const correctOpt = q.options.find((o) => o.key === q.answer);

        if (isCorrect) {
          feedbackSlot.innerHTML = `
            <div class="feedback-panel is-correct">
              <div class="revealed-answer-line" style="margin-bottom:10px;">
                <span style="font-weight:800;color:var(--success);font-size:16.5px;">✓ 回答正确！精准命中第 ${q.num} 题</span>
                <button type="button" class="locate-evidence-btn" id="locateEvidenceBtn">定位原文依据句</button>
              </div>
              ${
                evidenceObj
                  ? `<div class="evidence-quote-box">
                      <div class="evidence-quote-en">${escapeHtml(evidenceObj.en)}</div>
                      <div class="evidence-quote-zh">${escapeHtml(evidenceObj.zh)}</div>
                    </div>`
                  : ""
              }
              <div class="evidence-explain">${escapeHtml(q.explanation)}</div>
            </div>
          `;
        } else {
          const expanded = isRevealed;
          feedbackSlot.innerHTML = `
            <div class="feedback-panel is-wrong" id="wrongFeedbackPanel">
              <button type="button"
                      class="collapse-trigger-btn"
                      id="revealCorrectCollapseBtn"
                      aria-expanded="${expanded ? "true" : "false"}">
                <span>✗ 回答有误（你的选择：${chosen}） · ${expanded ? "收起正确答案与原文依据" : "点击展开折叠的正确答案与对应原文句子"}</span>
                <svg class="collapse-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="collapse-body ${expanded ? "is-expanded" : ""}" id="wrongCollapseBody">
                <div class="revealed-answer-line">
                  <span class="revealed-option-badge">✓ 正确答案：${q.answer}. ${escapeHtml(correctOpt ? correctOpt.text : "")}</span>
                  <button type="button" class="locate-evidence-btn" id="locateEvidenceBtn">定位并高亮原文句</button>
                </div>
                ${
                  evidenceObj
                    ? `<div class="evidence-quote-box">
                        <div class="evidence-quote-en">${escapeHtml(evidenceObj.en)}</div>
                        <div class="evidence-quote-zh">${escapeHtml(evidenceObj.zh)}</div>
                      </div>`
                    : ""
                }
                <div class="evidence-explain"><strong>解析：</strong>${escapeHtml(q.explanation)}</div>
              </div>
            </div>
          `;

          const collapseBtn = document.getElementById("revealCorrectCollapseBtn");
          if (collapseBtn) {
            collapseBtn.addEventListener("click", () => {
              state.revealedWrong[qKey] = !state.revealedWrong[qKey];
              renderQuestionCard();
              if (state.revealedWrong[qKey] && q.evidenceSentenceId) {
                highlightEvidenceSentence(q.evidenceSentenceId);
              }
            });
          }
        }

        const locateBtn = document.getElementById("locateEvidenceBtn");
        if (locateBtn && q.evidenceSentenceId) {
          locateBtn.addEventListener("click", () => highlightEvidenceSentence(q.evidenceSentenceId));
        }
      }
    }

    window.AnnotationEngine &&
      window.AnnotationEngine.setSurfaceScope("question", `question:${state.year}:${state.sectionId}:${q.num}`);

    // 题干/选项文案长度会影响卡片高度，渲染完立刻重算上移量
    applyAnswerCardLift();
  }

  function toggleEliminateOption(qKey, optKey) {
    if (!Array.isArray(state.eliminated[qKey])) state.eliminated[qKey] = [];
    const arr = state.eliminated[qKey];
    const idx = arr.indexOf(optKey);
    if (idx === -1) {
      arr.push(optKey);
      if (state.answers[qKey] === optKey) delete state.answers[qKey];
    } else {
      arr.splice(idx, 1);
    }
    renderQuestionCard();
  }

  function submitSingleQuestion() {
    const section = getCurrentSection();
    if (!section) return;
    if (!section.questions.some((item) => item.answer)) {
      window.AppToast("该年份暂未收录官方答案，仅可作答与阅读");
      return;
    }
    const q = section.questions[state.questionIndex];
    const qKey = getQuestionKey(q.num);
    if (!state.answers[qKey]) {
      window.AppToast("请先选择一个选项再提交");
      return;
    }
    state.submitted[qKey] = true;
    if (section.type === "cloze") renderPassage();
    renderQuestionCard();
    if (state.answers[qKey] === q.answer) {
      highlightEvidenceSentence(q.evidenceSentenceId);
      window.AppToast(`第 ${q.num} 题回答正确！`);
    } else if (state.settings.hideCorrectAnswerOnWrong) {
      window.AppToast(`第 ${q.num} 题有误，正确答案已折叠，可点击展开核对原文`);
    } else {
      highlightEvidenceSentence(q.evidenceSentenceId);
    }
  }

  function submitAllQuestions() {
    const section = getCurrentSection();
    if (!section) return;
    if (!section.questions.some((item) => item.answer)) {
      window.AppToast("该年份暂未收录官方答案，仅可作答与阅读");
      return;
    }
    let answered = 0;
    let correct = 0;
    section.questions.forEach((q) => {
      const k = getQuestionKey(q.num);
      if (state.answers[k]) {
        answered += 1;
        state.submitted[k] = true;
        if (state.answers[k] === q.answer) correct += 1;
      }
    });
    if (answered === 0) {
      window.AppToast("请至少完成一道题后再整篇提交");
      return;
    }
    if (section.type === "cloze") renderPassage();
    renderQuestionCard();
    window.AppToast(`已提交 ${answered}/${section.questions.length} 题，正确 ${correct} 题`);
  }

  function updateDoubtButtonCount() {
    const btn = document.getElementById("doubtModeBtn");
    if (!btn) return;
    const prefix = `${state.year}:${state.sectionId}:`;
    const count = Object.keys(state.flaggedParagraphs).filter((k) => k.startsWith(prefix) && state.flaggedParagraphs[k]).length;
    btn.classList.toggle("is-active", state.doubtMode);
    btn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
      <span>${state.doubtMode ? "完成标记" : "没读懂 / 难点标记"}${count > 0 ? ` (${count})` : ""}</span>
    `;
  }

  function setMode(nextMode) {
    state.mode = nextMode;
    const quizWorkspace = document.getElementById("quizWorkspace");
    const intensivePage = document.getElementById("intensivePage");

    document.querySelectorAll("[data-app-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-app-mode") === nextMode);
    });

    if (nextMode === "intensive") {
      if (quizWorkspace) quizWorkspace.classList.add("is-hidden");
      if (intensivePage) intensivePage.classList.add("is-active");
      window.IntensiveModule &&
        window.IntensiveModule.render(getCurrentSection(), {
          onBackToQuiz: () => setMode("quiz")
        });
    } else {
      if (intensivePage) intensivePage.classList.remove("is-active");
      if (quizWorkspace) quizWorkspace.classList.remove("is-hidden");
      setTimeout(() => {
        window.AnnotationEngine && window.AnnotationEngine.refreshAllSurfaces();
        applyAnswerCardLift();
      }, 30);
    }
  }

  function renderAll() {
    renderSectionTabs();
    renderPassage();
    renderQuestionCard();
    updateDoubtButtonCount();
    if (state.mode === "intensive") {
      window.IntensiveModule &&
        window.IntensiveModule.render(getCurrentSection(), {
          onBackToQuiz: () => setMode("quiz")
        });
    }
  }

  // --- 自适应拖拽分栏 ---
  function initResizer() {
    const resizer = document.getElementById("paneResizer");
    const workspace = document.getElementById("quizWorkspace");
    if (!resizer || !workspace) return;

    let dragging = false;
    resizer.addEventListener("pointerdown", (e) => {
      dragging = true;
      resizer.classList.add("is-dragging");
      resizer.setPointerCapture(e.pointerId);
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const rect = workspace.getBoundingClientRect();
      const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
      state.settings.leftPaneRatio = Math.max(35, Math.min(65, pct));
      applyTypographyAndTheme();
    });
    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      resizer.classList.remove("is-dragging");
      saveSettings();
    });
  }

  function bindGlobalEvents() {
    const decBtn = document.getElementById("fontDecreaseBtn");
    const incBtn = document.getElementById("fontIncreaseBtn");
    if (decBtn) decBtn.addEventListener("click", () => adjustFontSize(-1));
    if (incBtn) incBtn.addEventListener("click", () => adjustFontSize(1));

    const settingsBtn = document.getElementById("openSettingsBtn");
    const settingsPop = document.getElementById("settingsPopover");
    if (settingsBtn && settingsPop) {
      settingsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        settingsPop.classList.toggle("is-open");
        settingsBtn.classList.toggle("is-active", settingsPop.classList.contains("is-open"));
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest("#settingsAnchor")) {
          settingsPop.classList.remove("is-open");
          settingsBtn.classList.remove("is-active");
        }
      });
    }

    document.querySelectorAll("[data-theme-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.theme = btn.getAttribute("data-theme-opt");
        saveSettings();
        applyTypographyAndTheme();
      });
    });

    document.querySelectorAll("[data-lineheight-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.readingLineHeight = Number(btn.getAttribute("data-lineheight-opt"));
        saveSettings();
        applyTypographyAndTheme();
      });
    });

    const widthSlider = document.getElementById("columnRatioSlider");
    if (widthSlider) {
      widthSlider.addEventListener("input", (e) => {
        state.settings.leftPaneRatio = Number(e.target.value);
        applyTypographyAndTheme();
      });
      widthSlider.addEventListener("change", saveSettings);
    }

    // 阅读区宽度模式：自适应 / 固定行宽
    document.querySelectorAll("[data-width-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.settings.readingWidthMode = btn.getAttribute("data-width-mode") === "fixed" ? "fixed" : "adaptive";
        saveSettings();
        applyTypographyAndTheme();
        window.AppToast(
          isAdaptiveWidth()
            ? "阅读区已改为自适应，随窗口与分栏实时铺满"
            : `阅读区已固定为 ${state.settings.readingMaxWidth}px 行宽`
        );
      });
    });

    const measureSlider = document.getElementById("measureSlider");
    if (measureSlider) {
      measureSlider.addEventListener("input", (e) => {
        state.settings.readingMaxWidth = Number(e.target.value);
        // 拖动行宽滑块即视为切到固定行宽模式
        state.settings.readingWidthMode = "fixed";
        applyTypographyAndTheme();
      });
      measureSlider.addEventListener("change", saveSettings);
    }

    const foldToggle = document.getElementById("hideWrongAnswerToggle");
    if (foldToggle) {
      foldToggle.addEventListener("change", (e) => {
        state.settings.hideCorrectAnswerOnWrong = e.target.checked;
        saveSettings();
        renderQuestionCard();
        window.AppToast(e.target.checked ? "已开启：答错先折叠正确答案" : "已关闭：答错直接显示正确答案");
      });
    }

    const tToggle = document.getElementById("timerToggleBtn");
    const tReset = document.getElementById("timerResetBtn");
    if (tToggle) tToggle.addEventListener("click", toggleTimer);
    if (tReset) tReset.addEventListener("click", resetTimer);

    document.querySelectorAll("[data-app-mode]").forEach((btn) => {
      btn.addEventListener("click", () => setMode(btn.getAttribute("data-app-mode")));
    });

    const yearSelect = document.getElementById("yearSelect");
    if (yearSelect) {
      yearSelect.addEventListener("change", (e) => {
        state.year = e.target.value;
        const exam = window.KAOYAN_DATA.EXAMS[state.year];
        if (exam && !exam.sections[state.sectionId]) {
          state.sectionId = Object.keys(exam.sections)[0];
        }
        state.questionIndex = 0;
        state.highlightedSentenceId = null;
        renderAll();
      });
    }

    const doubtBtn = document.getElementById("doubtModeBtn");
    if (doubtBtn) {
      doubtBtn.addEventListener("click", () => {
        state.doubtMode = !state.doubtMode;
        updateDoubtButtonCount();
        renderPassage();
        if (state.doubtMode) window.AppToast("已进入难点标记模式：点击左侧段落可标记“没读懂”");
      });
    }

    const singleBtn = document.getElementById("singleSubmitBtn");
    const allBtn = document.getElementById("submitAllBtn");
    if (singleBtn) singleBtn.addEventListener("click", submitSingleQuestion);
    if (allBtn) allBtn.addEventListener("click", submitAllQuestions);

    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
      const key = e.key.toLowerCase();

      if ((e.ctrlKey || e.metaKey) && key === "z") {
        e.preventDefault();
        if (e.shiftKey) window.AnnotationEngine.redo();
        else window.AnnotationEngine.undo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && key === "y") {
        e.preventDefault();
        window.AnnotationEngine.redo();
        return;
      }

      if (key === "v" || key === "b") window.AnnotationEngine.setTool("smart");
      else if (key === "h") window.AnnotationEngine.setTool("highlighter");
      else if (key === "l") window.AnnotationEngine.setTool("line");
      else if (key === "e") window.AnnotationEngine.setTool("eraser");
    });
  }

  function init() {
    loadSettings();
    window.DictionaryModule.init({
      onVocabChange: () => {
        if (state.mode === "intensive") {
          window.IntensiveModule.render(getCurrentSection(), {
            onBackToQuiz: () => setMode("quiz")
          });
        }
      }
    });

    window.AnnotationEngine.init();
    window.AnnotationEngine.registerSurface(
      "passage",
      document.getElementById("passageCanvas"),
      document.getElementById("passageFlowWrap")
    );
    window.AnnotationEngine.registerSurface(
      "question",
      document.getElementById("questionCanvas"),
      document.getElementById("questionCard")
    );

    bindGlobalEvents();
    initResizer();
    applyTypographyAndTheme();
    renderYearOptions();
    renderAll();
    startTimerLoop();

    // 窗口尺寸变化会改变卡片可用高度，节流重算答题卡上移量
    let liftRaf = null;
    window.addEventListener("resize", () => {
      if (liftRaf) cancelAnimationFrame(liftRaf);
      liftRaf = requestAnimationFrame(() => {
        liftRaf = null;
        applyAnswerCardLift();
      });
    });
  }

  return {
    init,
    getState: () => state,
    setMode,
    adjustFontSize,
    toggleTimer,
    resetTimer,
    submitSingleQuestion,
    submitAllQuestions,
    highlightEvidenceSentence,
    renderAll
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  window.KaoyanApp.init();
  window.SelfTestSuite && window.SelfTestSuite.init();
});
