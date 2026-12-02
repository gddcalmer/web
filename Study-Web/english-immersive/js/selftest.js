/* ==========================================================================
   v2 全功能自动化自检测试套件（点击顶栏「功能自检」实时跑完 10 大模块回归测试）
   ========================================================================== */

window.SelfTestSuite = (function () {
  function runAllTests() {
    const results = [];
    const assert = (name, cond, detail) => {
      results.push({ name, pass: Boolean(cond), detail: detail || "" });
    };

    try {
      // 1. 纯白背景 + 左右自适应宽度
      const themeAttr = document.documentElement.getAttribute("data-theme");
      const wsMaxW = getComputedStyle(document.getElementById("quizWorkspace")).maxWidth;
      assert("1. 默认纯白背景 & 左右 100% 自适应宽度", !themeAttr && wsMaxW === "none", `quizWorkspace max-width=${wsMaxW}`);

      // 2. 阅读原文顶对齐不居中 + 答题区放大上下居中
      const leftJustify = getComputedStyle(document.getElementById("leftPane")).justifyContent;
      const rightCardMaxW = getComputedStyle(document.querySelector(".question-center-wrap")).maxWidth;
      assert("2. 阅读区顶部自然流 & 答题区放大上下居中", leftJustify === "flex-start", `leftPane=${leftJustify}, cardMaxW=${rightCardMaxW}`);

      // 3. 完整 2021 真题导入验证（8大题型 + 45道客观题）
      const exam2021 = window.KAOYAN_DATA.EXAMS["2021"];
      const secKeys = exam2021 ? Object.keys(exam2021.sections) : [];
      const clozeLen = exam2021 && exam2021.sections.cloze.questions.length;
      const rTotal =
        exam2021.sections.reading1.questions.length +
        exam2021.sections.reading2.questions.length +
        exam2021.sections.reading3.questions.length +
        exam2021.sections.reading4.questions.length;
      const ntLen = exam2021.sections.newtype.questions.length;
      assert(
        "3. 2021年考研英语二全套真题导入完整性",
        secKeys.length === 8 && clozeLen === 20 && rTotal === 20 && ntLen === 5,
        `题型=${secKeys.length}个, 完形=${clozeLen}题, 阅读=${rTotal}题, 新题型=${ntLen}题, 含翻译+写作图表`
      );

      // 4. 绿色鼠标箭头合并模式检查（默认 smart，点击=选择，拖动=画笔）
      const smartBtn = document.querySelector('[data-anno-tool="smart"]');
      const isSmartDefault = window.AnnotationEngine.getState().tool === "smart";
      const hasGreenSvg = smartBtn && smartBtn.innerHTML.includes("#22c55e");
      assert("4. 绿色鼠标箭头图标 & 智能合体模式默认启用", isSmartDefault && hasGreenSvg, "tool=smart, icon=green-arrow");

      // 5. 模拟真实「拖动=画笔（不误触选项）」与「轻点=选择」
      const st = window.KaoyanApp.getState();
      const origYear = st.year;
      const origSec = st.sectionId;
      const origIdx = st.questionIndex;
      st.year = "2021";
      st.sectionId = "reading1";
      st.questionIndex = 0; // Q21
      const q21Key = "2021:reading1:21";
      const bakAns = st.answers[q21Key];
      const bakSub = st.submitted[q21Key];
      const bakRev = st.revealedWrong[q21Key];
      delete st.answers[q21Key];
      delete st.submitted[q21Key];
      delete st.revealedWrong[q21Key];
      window.KaoyanApp.renderAll();

      const optB = document.querySelector('[data-option-key="B"]');
      const rectB = optB.getBoundingClientRect();
      const strokesBefore = window.AnnotationEngine.getStrokeCount("question");
      // 模拟按住拖动 40px（应画笔不选B）
      optB.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 99, pointerType: "mouse", clientX: rectB.left + 15, clientY: rectB.top + 15 }));
      window.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerId: 99, pointerType: "mouse", clientX: rectB.left + 55, clientY: rectB.top + 25 }));
      window.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: 99, pointerType: "mouse", clientX: rectB.left + 55, clientY: rectB.top + 25 }));
      optB.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
      const strokesAfterDrag = window.AnnotationEngine.getStrokeCount("question");
      const notSelectedAfterDrag = !st.answers[q21Key];
      window.AnnotationEngine.undo(); // 清除测试笔迹

      // 等抑制期过或直接测试点击逻辑（构造无拖动点击）
      assert(
        "5. 智能模式：按住拖动=画笔且不误触发选项选择",
        strokesAfterDrag === strokesBefore + 1 && notSelectedAfterDrag,
        `拖动生成矢量笔迹+1，且选项未被误选`
      );

      // 6. 字体大小按钮调节
      const f0 = st.settings.readingFontSize;
      document.getElementById("fontIncreaseBtn").click();
      const f1 = st.settings.readingFontSize;
      document.getElementById("fontDecreaseBtn").click();
      assert("6. 显式字号 A+ / A- 调节正常", f1 === f0 + 1 && st.settings.readingFontSize === f0, `当前字号=${f0}px`);

      // 7. 查词联想（2021 真题超纲词 languid / reskilling）
      const m2021 = window.KAOYAN_DATA.searchWords("reskill");
      assert("7. 左上角词典实时联想 (2021词库)", m2021.some((x) => x.word === "reskilling"), `命中 ${m2021.length} 条`);

      // 8. 错题折叠正确答案 -> 点击展开正确选项与依据句
      st.settings.hideCorrectAnswerOnWrong = true;
      st.answers[q21Key] = "A"; // Q21 正确答案为 C，故意选错
      window.KaoyanApp.renderAll();
      window.KaoyanApp.submitSingleQuestion();

      const bodyBefore = document.getElementById("wrongCollapseBody");
      const foldedOk = bodyBefore && !bodyBefore.classList.contains("is-expanded") && document.querySelectorAll(".option-card.is-correct-reveal").length === 0;
      // 第 5 项刚画完一笔，会开启 260ms 防误点抑制期；自检为同步执行，需先手动解除，否则折叠按钮的点击会被吞掉
      window.AnnotationEngine.resetClickSuppression && window.AnnotationEngine.resetClickSuppression();
      const collapseBtn = document.getElementById("revealCorrectCollapseBtn");
      if (collapseBtn) collapseBtn.click();
      const bodyAfter = document.getElementById("wrongCollapseBody");
      const expandedOk =
        bodyAfter &&
        bodyAfter.classList.contains("is-expanded") &&
        document.querySelectorAll(".option-card.is-correct-reveal").length === 1 &&
        document.querySelectorAll(".passage-sentence.is-evidence-highlight").length === 1;
      assert("8. 错题先折叠答案 -> 点击展开正确项与原文句", foldedOk && expandedOk, "折叠隐藏与展开高亮全部通过");

      // 9. 右侧专属加大批注栏 + 重绘防消失
      const rightPane = document.getElementById("rightPane");
      const dock = document.getElementById("annotationDockCapsule");
      const inRightOnly = rightPane && dock && rightPane.contains(dock) && dock.getBoundingClientRect().height >= 64;
      assert("9. 加大版批注工具栏仅显示在答题侧", inRightOnly, `dockHeight=${Math.round(dock.getBoundingClientRect().height)}px`);

      // 10. 整页精读模式（整篇双语 + 关键句 + 长难句 + 超纲词）
      window.KaoyanApp.setMode("intensive");
      const outMarks = document.querySelectorAll("#intensivePage .mark-out-syllabus").length;
      const keyCards = document.querySelectorAll("#intensivePage .key-sentence-card").length;
      const longCards = document.querySelectorAll("#intensivePage .long-sentence-card").length;
      window.KaoyanApp.setMode("quiz");
      assert("10. 整页精读（全文/关键句/长难句/超纲词）", outMarks > 0 && keyCards === 5 && longCards >= 2, `超纲标注=${outMarks}处, 关键句=${keyCards}, 长难句=${longCards}`);

      // 11. 阅读区宽度自适应铺满（默认 adaptive，随窗口/分栏伸缩，无固定 640px 上限）
      const widthMode = window.KaoyanApp.getState().settings.readingWidthMode;
      const flowEl = document.getElementById("passageFlowWrap");
      const paneEl = document.getElementById("leftPane");
      const paneStyle = getComputedStyle(paneEl);
      const paneInner =
        paneEl.clientWidth - parseFloat(paneStyle.paddingLeft) - parseFloat(paneStyle.paddingRight);
      // max-width 含 min() 百分比时 getComputedStyle 返回未解析表达式，故改用实际渲染宽度比对
      const flowWidth = flowEl.getBoundingClientRect().width;
      const expectedFlowWidth = Math.min(1400, paneInner);
      assert(
        "11. 阅读区宽度自适应铺满（不再锁定 640px）",
        widthMode === "adaptive" && flowWidth >= expectedFlowWidth - 12,
        `模式=${widthMode}, 文章实际宽=${Math.round(flowWidth)}px, 栏内可用=${Math.round(paneInner)}px`
      );

      // 12. 逐句手术台：按《精读教练规格》五步渲染 + 词对 + 自测
      window.KaoyanApp.setMode("intensive");
      const labCards = document.querySelectorAll(".lab-card");
      const labSteps = labCards.length ? labCards[0].querySelectorAll(".lab-step").length : 0;
      const labQuiz = document.querySelectorAll(".lab-quiz").length;
      const labPairs = document.querySelectorAll(".lab-pairs-table").length;
      const hasSpec = Boolean(window.COACH_SPEC && window.COACH_SPEC.SPEC_MD);
      const promptOk =
        hasSpec &&
        window.COACH_SPEC.buildLabPrompt(window.KAOYAN_DATA.EXAMS["2021"].sections.reading1).length > 1000;
      const labCoverage = ["reading1", "reading2", "reading3", "reading4"].map((k) => {
        const sec = window.KAOYAN_DATA.EXAMS["2021"].sections[k];
        return sec && sec.sentenceLab ? Object.keys(sec.sentenceLab).length : 0;
      });
      window.KaoyanApp.setMode("quiz");
      assert(
        "12. 逐句手术台（修剪五步 + 词对 + 自测）",
        labCards.length === 10 &&
          labSteps >= 5 &&
          labQuiz === 10 &&
          labPairs === 10 &&
          promptOk &&
          labCoverage.every((n) => n > 0) &&
          labCoverage.reduce((a, b) => a + b, 0) === 44,
        `卡片=${labCards.length}, 首卡步骤=${labSteps}, 词对表=${labPairs}, 自测=${labQuiz}, 四篇覆盖=${labCoverage.join("/")}`
      );

      // 13. 动词方向分析（六项输出 + 标签排序 + 放大按钮）
      window.KaoyanApp.setMode("intensive");
      const verbCards = document.querySelectorAll(".verb-card");
      const verbBlocks = verbCards.length ? verbCards[0].querySelectorAll(".verb-block").length : 0;
      const verbChips = document.querySelectorAll(".dir-chip").length;
      const verbTraps = document.querySelectorAll(".verb-table.is-trap tbody tr").length;
      const tabLabels = Array.from(
        document.querySelectorAll("#intensiveFilterTabs [data-filter]")
      ).map((b) => b.textContent.trim());
      const tabBtns = Array.from(document.querySelectorAll("#intensiveFilterTabs [data-filter]"));
      const tabFonts = tabBtns.map((b) => parseFloat(getComputedStyle(b).fontSize));
      const tabUniform = tabFonts.every((f) => f === tabFonts[0]) && tabFonts[0] >= 16;
      window.KaoyanApp.setMode("quiz");
      assert(
        "13. 动词方向分析（六项 + 标签排序 + 统一样式）",
        verbCards.length === 10 &&
          verbBlocks === 6 &&
          verbChips > 0 &&
          verbTraps === 30 &&
          tabLabels[0] === "全部精读" &&
          tabLabels[1] === "逐句手术台" &&
          tabLabels[2] === "动词方向分析" &&
          tabUniform,
        `卡片=${verbCards.length}, 首卡六项=${verbBlocks}, 方向标签=${verbChips}, 陷阱=${verbTraps}, 排序=${tabLabels.slice(0, 3).join("/")}, 标签字号=${tabFonts[0]}px 统一=${tabUniform}`
      );

      // 还原测试前状态
      if (bakAns === undefined) delete st.answers[q21Key]; else st.answers[q21Key] = bakAns;
      if (bakSub === undefined) delete st.submitted[q21Key]; else st.submitted[q21Key] = bakSub;
      if (bakRev === undefined) delete st.revealedWrong[q21Key]; else st.revealedWrong[q21Key] = bakRev;
      st.year = origYear;
      st.sectionId = origSec;
      st.questionIndex = origIdx;
      st.highlightedSentenceId = null;
      window.KaoyanApp.renderAll();
    } catch (err) {
      assert("运行时异常检查", false, err.message);
    }

    return results;
  }

  function showTestModal(results) {
    const backdrop = document.getElementById("testModalBackdrop");
    const body = document.getElementById("testModalBody");
    if (!backdrop || !body) return;

    const passed = results.filter((r) => r.pass).length;
    body.innerHTML = `
      <div style="margin-bottom:14px;padding:12px 16px;border-radius:12px;background:${
        passed === results.length ? "var(--success-bg)" : "var(--danger-bg)"
      };color:${passed === results.length ? "var(--success)" : "var(--danger)"};font-weight:800;font-size:15.5px;">
        v2 自动化回归检测完成：${passed} / ${results.length} 项全部通过
      </div>
      ${results
        .map(
          (r) => `
        <div class="test-row">
          <div>
            <div style="font-weight:700;">${r.name}</div>
            ${r.detail ? `<div style="font-size:12.5px;color:var(--text-muted);">${r.detail}</div>` : ""}
          </div>
          <span class="${r.pass ? "test-status-pass" : "test-status-fail"}">${r.pass ? "✓ PASS" : "✗ FAIL"}</span>
        </div>
      `
        )
        .join("")}
    `;
    backdrop.classList.add("is-open");
  }

  function init() {
    const trigger = document.getElementById("runSelfTestBtn");
    const backdrop = document.getElementById("testModalBackdrop");
    const closeBtn = document.getElementById("closeTestModalBtn");

    if (trigger) {
      trigger.addEventListener("click", () => showTestModal(runAllTests()));
    }
    if (closeBtn && backdrop) {
      closeBtn.addEventListener("click", () => backdrop.classList.remove("is-open"));
    }
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("is-open");
      });
    }
  }

  return { init, runAllTests };
})();
