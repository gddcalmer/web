/* Unified Exam Registry (2021 Complete Exam + 2023 Text 4) & Dictionary Helpers */
window.KAOYAN_DATA = (function () {
  const DICTIONARY = window.KAOYAN_DICT || {};
  const EXAMS = {
    '2021': window.KAOYAN_EXAM_2021,
    '2023': {
      label: '2023年真题',
      sections: {
        reading4: {"id": "reading4", "name": "第四篇阅读", "type": "reading", "title": "2023年英语二 · Reading Comprehension Text 4", "subtitle": "话题：学术引用卡特尔（Citation Cartels）与支持服务咨询机构的操纵行为", "paragraphs": [{"id": "r4-p1", "role": "P1 · 背景引入", "gist": "学术界高度依赖期刊影响因子和论文引用量来评价学者与机构声誉。", "sentences": [{"id": "r4-p1-s1", "en": "In the past few decades, scientific research has become increasingly competitive.", "zh": "在过去的几十年里，科学研究变得越来越具有竞争性。"}, {"id": "r4-p1-s2", "en": "Today, scientists are judged by a variety of quantitative metrics, including the perceived quality of the journal (as reflected by the title's impact factor) and the number of citations a specific paper accumulates.", "zh": "如今，科学家受到多种量化指标的评判，包括期刊的公认质量（由该期刊的影响因子体现）以及某篇特定论文所积累的引用次数。"}, {"id": "r4-p1-s3", "en": "The careers of scientists and the reputation of their institutions depend on the number and prestige of the papers they produce, but even more so on the citations attracted by these papers.", "zh": "科学家的职业生涯及其所属机构的声誉，取决于他们所发表论文的数量与声望，但更取决于这些论文所吸引到的引用量。", "evidenceFor": 36}]}, {"id": "r4-p2", "role": "P2 · 核心现象", "gist": "揭露传统引文卡特尔与新兴支持服务咨询机构诱导作者增加额外引用的掠夺性行为。", "sentences": [{"id": "r4-p2-s1", "en": "Citation cartels, where journals, authors, and institutions conspire to inflate citation numbers, have existed for a long time.", "zh": "由期刊、作者和机构串通抬高引用数量的“引文卡特尔”已经存在很长时间了。"}, {"id": "r4-p2-s2", "en": "In 2016, researchers developed an algorithm to recognize suspicious citation patterns, including groups of authors that disproportionately cite one another and groups of journals that cite each other frequently to increase the impact factors of their publications.", "zh": "2016年，研究人员开发了一种算法，用于识别可疑的引用模式，其中包括不成比例地互相引用的作者群体以及频繁互引的期刊群体。"}, {"id": "r4-p2-s3", "en": "Recently, another expression of this predatory behavior has emerged: so-called support service consultancies that provide language and other editorial support to individual authors and to journals sometimes advise contributors to add a number of citations to their articles.", "zh": "最近，这种掠夺性行为出现了另一种表现形式：所谓的支持服务咨询机构——为个体作者和期刊提供语言及其他编辑支持——有时会建议投稿人在文章中添加若干引用。", "evidenceFor": 37}]}, {"id": "r4-p3", "role": "P3 · 危害与识别难点", "gist": "商业润色机构将无关引用跨领域分散植入，令编辑与审稿人极难察觉。", "sentences": [{"id": "r4-p3-s1", "en": "The advent of these consultancies poses a serious challenge to academic integrity.", "zh": "这些咨询机构的出现对学术诚信构成了严峻挑战。"}, {"id": "r4-p3-s2", "en": "Unlike traditional citation rings, which leave detectable statistical trails across specific journals, commercial editing services can scatter irrelevant citations across completely unrelated fields.", "zh": "与留下可检测统计痕迹的传统互引圈不同，商业编辑服务机构可以将无关引用分散植入完全不相关的学科领域。", "evidenceFor": 38}, {"id": "r4-p3-s3", "en": "Because these references are often subtly inserted during the final stages of manuscript preparation, peer reviewers and journal editors rarely have the time or specialized tools to verify whether every single citation is genuinely warranted.", "zh": "由于这些参考文献常在稿件准备的最后阶段被隐蔽插入，审稿人和编辑很少有时间或工具核实每条引用是否必要。"}]}, {"id": "r4-p4", "role": "P4 · 深层根源", "gist": "“不发表就出局”文化与紧绑引用数的晋升经费体系催生虚假引用需求。", "sentences": [{"id": "r4-p4-s1", "en": "What makes this malpractice even harder to curb is the pervasive 'publish or perish' culture within academia.", "zh": "让这种违规行为更难遏制的，是学术界普遍盛行的“不发表就出局”文化。"}, {"id": "r4-p4-s2", "en": "Funding agencies and university promotion committees rely heavily on citation counts as a convenient shortcut to evaluate research impact.", "zh": "资助机构和高校晋升委员会严重依赖引用次数作为评估研究影响力的便捷捷径。"}, {"id": "r4-p4-s3", "en": "As long as career advancement and grant allocations remain tightly linked to raw citation metrics rather than substantive scientific contribution, the demand for artificial citation boosting will inevitably persist.", "zh": "只要职业晋升和经费分配仍紧绑原始引用指标而非实质科学贡献，刷引用的需求就必然持续存在。", "evidenceFor": 39}]}, {"id": "r4-p5", "role": "P5 · 解决之道", "gist": "出版商需升级筛查并强制披露第三方服务，最根本的是改革学术机构评价框架。", "sentences": [{"id": "r4-p5-s1", "en": "Tackling citation manipulation requires a coordinated response from the entire scholarly ecosystem.", "zh": "应对引用操纵需要整个学术生态协同行动。"}, {"id": "r4-p5-s2", "en": "Publishers must invest in more sophisticated screening software and enforce transparent guidelines that require authors to declare any third-party editorial assistance.", "zh": "出版商必须研发更精密的筛查软件并要求作者申报第三方编辑协助。"}, {"id": "r4-p5-s3", "en": "More fundamentally, however, academic institutions need to reform their assessment frameworks—shifting away from narrow numerical indicators toward qualitative peer evaluation that rewards originality, rigor, and real-world value.", "zh": "更根本的是，学术机构需要改革评估框架——从狭隘数字指标转向定性同行评议，奖励原创性、严谨性与现实价值。", "evidenceFor": 40}]}], "questions": [{"num": 36, "stem": "According to Paragraph 1, what matters most to a scientist's career?", "options": [{"key": "A", "text": "The total number of journals they edit."}, {"key": "B", "text": "The citations their published papers receive."}, {"key": "C", "text": "The speed at which they submit manuscripts."}, {"key": "D", "text": "The personal background of their reviewers."}], "answer": "B", "evidenceSentenceId": "r4-p1-s3", "paraphrase": "even more so on the citations attracted by these papers ⇄ matters most: citations received", "explanation": "首段末句通过递进结构 even more so 指出论文获得的引用量最为关键。"}, {"num": 37, "stem": "The support service consultancies tend to _____.", "options": [{"key": "A", "text": "recommend journals to their clients"}, {"key": "B", "text": "list citation patterns for their clients"}, {"key": "C", "text": "ask authors to include extra citations"}, {"key": "D", "text": "advise contributors to cite each other"}], "answer": "C", "evidenceSentenceId": "r4-p2-s3", "paraphrase": "advise contributors to add a number of citations ⇄ ask authors to include extra citations", "explanation": "第二段末句明确指出支持服务咨询机构建议投稿人在文章中额外增加若干引用，选 C。"}, {"num": 38, "stem": "Why is it difficult for editors to spot citations added by consultancies?", "options": [{"key": "A", "text": "They are scattered across unrelated fields late in preparation."}, {"key": "B", "text": "Peer reviewers are forbidden to read reference lists."}, {"key": "C", "text": "Consultancies only operate inside a single journal."}, {"key": "D", "text": "Editors rely exclusively on automated grammar checkers."}], "answer": "A", "evidenceSentenceId": "r4-p3-s2", "paraphrase": "scatter irrelevant citations across unrelated fields + final stages ⇄ scattered across unrelated fields late in preparation", "explanation": "第三段指出商业机构将无关引用跨领域分散植入且在定稿阶段完成，难以被察觉。"}, {"num": 39, "stem": "The author mentions the 'publish or perish' culture to show that _____.", "options": [{"key": "A", "text": "universities have abandoned numerical shortcuts"}, {"key": "B", "text": "funding agencies prefer qualitative evaluations"}, {"key": "C", "text": "existing evaluation systems fuel artificial citation demand"}, {"key": "D", "text": "researchers seldom care about career advancement"}], "answer": "C", "evidenceSentenceId": "r4-p4-s3", "paraphrase": "tightly linked to raw citation metrics → demand for artificial boosting will persist", "explanation": "第四段表明现行偏重引用数字的评价制度持续助推人为刷引用的需求。"}, {"num": 40, "stem": "Which of the following is considered most fundamental to solving the problem?", "options": [{"key": "A", "text": "Banning all third-party language editing services."}, {"key": "B", "text": "Building faster citation-counting databases."}, {"key": "C", "text": "Requiring every paper to cite fewer than ten sources."}, {"key": "D", "text": "Reforming how academic institutions evaluate research."}], "answer": "D", "evidenceSentenceId": "r4-p5-s3", "paraphrase": "More fundamentally, academic institutions need to reform their assessment frameworks", "explanation": "末段尾句直指根本举措在于改革学术机构的研究评估框架，选 D。"}], "longSentences": [{"id": "r4-ls3", "para": "第 2 段 第 3 句（Q37 命题句）", "grammarTag": "冒号同位解释 + 定语从句分隔主谓", "chunks": [{"type": "modifier", "text": "Recently, another expression of this predatory behavior has emerged:"}, {"type": "main", "text": "so-called support service consultancies"}, {"type": "clause", "text": "that provide language and other editorial support to individual authors and to journals"}, {"type": "main", "text": "sometimes advise contributors to add a number of citations to their articles."}], "steps": ["主干：support service consultancies sometimes advise contributors to add a number of citations。", "阅读策略：先跳过中间 12 词的 that 定语从句直抓主谓宾，秒解第 37 题。"], "translation": "最近这种掠夺性行为出现了新形式：所谓为作者和期刊提供语言及编辑支持的支持服务咨询机构，有时会建议投稿人在文章中添加若干引用。"}], "vocabList": ["cartel", "citation", "conspire", "quantitative", "metrics", "algorithm", "disproportionately", "predatory", "consultancy", "advent", "subtly", "warranted", "malpractice", "pervasive", "substantive", "qualitative", "rigor", "accumulate", "perceived", "prestige", "inflate"]}
      }
    }
  };

  // 合并自动导入的年份（tools/import_exams.py 生成 js/data-exam-YYYY.js）
  Object.assign(EXAMS, window.KAOYAN_EXAMS || {});

  const SECTION_ORDER = [
    { id: 'cloze', name: '完形填空' },
    { id: 'reading1', name: '第一篇阅读' },
    { id: 'reading2', name: '第二篇阅读' },
    { id: 'reading3', name: '第三篇阅读' },
    { id: 'reading4', name: '第四篇阅读' },
    { id: 'newtype', name: '新题型' },
    { id: 'translation', name: '翻译' },
    { id: 'writing', name: '写作' }
  ];

  // 把「逐句手术台」数据挂到对应 section 上（规格见 docs/精读教练规格.md）
  // 支持两种结构：
  //   1) 2021 手工数据：sectionId → { sentenceId: lab }
  //   2) 批量生成数据：sectionId → { paragraphs, sentences: { sentenceId: lab } }
  Object.keys(EXAMS).forEach((year) => {
    const lab = window["KAOYAN_LAB_" + year];
    const exam = EXAMS[year];
    if (!lab || !exam || !exam.sections) return;
    Object.keys(lab).forEach((sectionId) => {
      const sec = exam.sections[sectionId];
      const pack = lab[sectionId];
      if (!sec || !pack) return;
      if (pack.sentences) {
        sec.sentenceLab = pack.sentences;
        sec.labParagraphs = pack.paragraphs || {};
      } else {
        sec.sentenceLab = pack;
      }
      // 用精读数据补齐段落角色 / 主旨 / 逐句译文，整篇双语与关键句模块直接受益
      (sec.paragraphs || []).forEach((p) => {
        const meta = (sec.labParagraphs || {})[p.id];
        if (meta) {
          if (!p.role && meta.role) p.role = meta.role;
          if (!p.gist && meta.gist) p.gist = meta.gist;
        }
        (p.sentences || []).forEach((s) => {
          const d = sec.sentenceLab[s.id];
          if (!s.zh && d && d.translation) s.zh = d.translation;
        });
      });
    });
  });

  // 把「动词方向分析」数据挂到对应 section 上（角色见 js/coach-spec.js 的 VERB_ROLE）
  Object.keys(EXAMS).forEach((year) => {
    const verb = window["KAOYAN_VERB_" + year];
    const exam = EXAMS[year];
    if (!verb || !exam || !exam.sections) return;
    Object.keys(verb).forEach((sectionId) => {
      const sec = exam.sections[sectionId];
      if (sec) sec.verbDirection = verb[sectionId];
    });
  });

  function lookupWord(raw) {
    if (!raw) return null;
    const clean = raw.toLowerCase().replace(/[^a-z-]/g, '');
    if (!clean) return null;
    let entry = DICTIONARY[clean];
    if (!entry && clean.endsWith('s')) entry = DICTIONARY[clean.slice(0, -1)];
    if (!entry && clean.endsWith('es')) entry = DICTIONARY[clean.slice(0, -2)];
    if (!entry && clean.endsWith('ed')) entry = DICTIONARY[clean.slice(0, -2)] || DICTIONARY[clean.slice(0, -1)];
    if (!entry && clean.endsWith('ing')) entry = DICTIONARY[clean.slice(0, -3)] || DICTIONARY[clean.slice(0, -3) + 'e'];
    if (!entry) return null;
    if (entry.ref) return DICTIONARY[entry.ref] || null;
    return entry;
  }

  function searchWords(prefix) {
    const q = (prefix || '').trim().toLowerCase();
    if (!q) return [];
    const seen = new Set();
    const results = [];
    Object.keys(DICTIONARY).forEach((k) => {
      const item = DICTIONARY[k];
      if (!item || item.ref || seen.has(item.word)) return;
      if (item.word.toLowerCase().includes(q) || (item.meaning && item.meaning.includes(q))) {
        seen.add(item.word);
        results.push(item);
      }
    });
    results.sort((a, b) => {
      const as = a.word.toLowerCase().startsWith(q) ? 0 : 1;
      const bs = b.word.toLowerCase().startsWith(q) ? 0 : 1;
      return as - bs || a.word.localeCompare(b.word);
    });
    return results.slice(0, 8);
  }

  return { DICTIONARY, EXAMS, SECTION_ORDER, lookupWord, searchWords };
})();
