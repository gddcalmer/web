/* ==========================================================================
   逐句手术台数据 · 2021 Reading Text 3（科技巨头的小型收购）
   字段约定见 docs/精读教练规格.md 第 6 节
   ========================================================================== */

window.KAOYAN_LAB_2021 = window.KAOYAN_LAB_2021 || {};

window.KAOYAN_LAB_2021.reading3 = {
  "y21-r3-p1-s1": {
    trim: `{When Microsoft bought task management app Wunderlist and mobile calendar Sunrise (in 2015)}, it picked up two newcomers {that were attracting considerable buzz (in Silicon Valley)}.`,
    trunk: `it picked up two newcomers.`,
    trunkZh: `它收入了两家新锐公司。（it 指 Microsoft）`,
    translation: `2015 年微软收购任务管理应用 Wunderlist 和移动日历应用 Sunrise 时，一并收入了硅谷两家备受热议的新锐公司。`,
    grammar: [
      `{When ...} 时间状语从句，(in 2015) 时间状语。`,
      `主句：主语 it（指 Microsoft），谓语 picked up，宾语 two newcomers。`,
      `task management app Wunderlist / mobile calendar Sunrise 均为“名词短语 + 专名”的同位语式前置修饰。`,
      `{that were attracting considerable buzz} 定语从句修饰 newcomers。`
    ],
    pitfall: `it 指代从句主语 Microsoft；two newcomers 指被收购的两家公司，不是“新员工”。`,
    logic: `事件引入：以两起收购开局。`,
    pairs: [
      [`picked up`, `acquired / 收购`],
      [`considerable buzz`, `a lot of attention`],
      [`newcomers`, `start-ups / 新锐公司`]
    ],
    quiz: `it 指代谁？（前文从句的主语 Microsoft）`
  },

  "y21-r3-p1-s2": {
    trim: `Microsoft's own Office dominates the market (for "productivity" software), but the start-ups represented a new wave (of technology) [designed (from the ground up) (for the smartphone world)].`,
    trunk: `Office dominates the market, but the start-ups represented a new wave.`,
    trunkZh: `Office 主导市场，但这些初创公司代表了一股新浪潮。`,
    translation: `微软自家的 Office 统治着“生产力”软件市场，但这些初创公司代表了一股为智能手机世界从零开始设计的新技术浪潮。`,
    grammar: [
      `but 并列两个分句，形成对比。`,
      `(for "productivity" software) 修饰 market。`,
      `[designed from the ground up for the smartphone world] 过去分词短语作后置定语，修饰 technology。`,
      `(from the ground up) 方式状语，意为“从零开始”。`
    ],
    pitfall: `designed 修饰 technology 而非 start-ups；from the ground up 是固定短语，不能按字面拆成“从地面向上”。`,
    logic: `对比（but）：巨头的桌面优势 ↔ 初创的移动原生基因。`,
    pairs: [
      [`dominates`, `controls / 主导`],
      [`a new wave of`, `一股新的……浪潮`],
      [`from the ground up`, `从零开始`]
    ],
    quiz: `designed from the ground up 修饰的是哪个词？（technology，而非 the start-ups）`
  },

  "y21-r3-p2-s1": {
    trim: `Both apps, however, were later scrapped, {after Microsoft said [it had used their best features (in its own products)]}.`,
    trunk: `Both apps were scrapped.`,
    trunkZh: `两款应用都被关停了。`,
    translation: `然而，在微软表示已把它们最优秀的功能用到自家产品中之后，这两款应用后来都被关停了。`,
    grammar: [
      `主句为被动语态 Both apps were scrapped；however 作插入语表转折。`,
      `{after ...} 时间状语从句。`,
      `从句内部 Microsoft said 后接省略 that 的宾语从句 [it had used ...]。`,
      `had used 为过去完成时，表示“废弃”之前已完成的动作。`
    ],
    pitfall: `宾语从句省略了 that；had used 的参照点是 scrapped——先取用功能，后关停产品。`,
    logic: `转折（however）+ 因果：功能被吸收 → 产品被废弃。`,
    pairs: [
      [`scrapped`, `discontinued / 关停`],
      [`best features`, `top functions`],
      [`had used`, `已经用过（先于关停）`]
    ],
    quiz: `had used 这个过去完成时的参照动作是什么？（were scrapped，即“先取用功能，后关停”）`
  },

  "y21-r3-p2-s2": {
    trim: `Their teams (of engineers) stayed on, [making them two (of the many "acqui-hires") {that the biggest companies have used [to feed their insatiable hunger (for tech-talent)]}].`,
    trunk: `Their teams stayed on.`,
    trunkZh: `它们的工程师团队留了下来。`,
    hidden: `定语从句主干：the biggest companies have used [them]（that 作 used 的宾语）。`,
    translation: `它们的工程师团队留了下来，这使这两起交易成为巨头们为满足对科技人才无尽渴求而采用的众多“人才收购”中的两例。`,
    grammar: [
      `主句：主语 Their teams (of engineers)，谓语 stayed on。`,
      `[making them ...] 现在分词短语作结果状语，逻辑主语是“团队留下”这件事。`,
      `{that the biggest companies have used ...} 定语从句修饰 acqui-hires，that 在从句中作 used 的宾语。`,
      `[to feed their insatiable hunger (for tech-talent)] 不定式表目的。`
    ],
    pitfall: `making 的逻辑主语不是 teams，而是“团队留任”这件事；that 在定语从句里作宾语，容易被误读为主语。`,
    logic: `结果（making）：人留下来 → 构成“人才收购”案例。`,
    pairs: [
      [`stayed on`, `remained / 留任`],
      [`acqui-hires`, `talent-driven acquisitions`],
      [`insatiable hunger`, `永不满足的渴求`],
      [`tech-talent`, `technology talent`]
    ],
    quiz: `making 的逻辑主语是什么？（“工程师团队留了下来”这一整件事）`
  },

  "y21-r3-p3-s1": {
    trim: `(To Microsoft's critics), the fates (of Wunderlist and Sunrise) are examples (of a remorseless drive) (by Big Tech) [to chew up any innovative companies] {that lie (in their path)}.`,
    trunk: `the fates are examples.`,
    trunkZh: `这些命运就是例证。`,
    translation: `在微软的批评者看来，Wunderlist 与 Sunrise 的命运，正是科技巨头冷酷无情地吞并任何挡路创新企业的例证。`,
    grammar: [
      `(To Microsoft's critics) 状语，表“在……看来”。`,
      `主句：主语 the fates (of ...)，系动词 are，表语 examples。`,
      `(of a remorseless drive) 修饰 examples，说明例证内容；(by Big Tech) 修饰 drive。`,
      `[to chew up any innovative companies] 不定式作 drive 的后置定语。`,
      `{that lie in their path} 定语从句修饰 companies，their 指 Big Tech。`
    ],
    pitfall: `examples of 后面才是被举例的内容；their 指代 Big Tech，不是 companies。`,
    logic: `立场引入：站到批评者视角给行为定性。`,
    pairs: [
      [`remorseless drive`, `relentless push / 冷酷扩张`],
      [`chew up`, `swallow up / 吞并`],
      [`lie in their path`, `挡在路上 / 构成竞争`]
    ],
    quiz: `that lie in their path 中的 their 指谁？（Big Tech，科技巨头）`
  },

  "y21-r3-p3-s2": {
    trim: `"They bought the seedlings and closed them down," complained Paul Arnold, <a partner (at San Francisco-based Switch Ventures)>, [putting paid (to businesses) {that might one day turn into competitors}]. Microsoft declined [to comment].`,
    trunk: `Paul Arnold complained ... / Microsoft declined to comment.`,
    trunkZh: `阿诺德抱怨……/ 微软拒绝置评。`,
    translation: `旧金山风投机构 Switch Ventures 的合伙人保罗·阿诺德抱怨说：“他们买下幼苗，然后把它们关掉”，让那些有朝一日可能成为竞争对手的企业就此终结。微软拒绝置评。`,
    grammar: [
      `引语前置，主句 complained Paul Arnold 为“谓语 + 主语”倒装（引语作宾语前置）。`,
      `「<a partner at ...>」为同位语，解释 Arnold 的身份。`,
      `[putting paid to businesses ...] 现在分词作伴随/结果状语；put paid to 意为“彻底终结”。`,
      `{that might one day turn into competitors} 定语从句修饰 businesses。`,
      `末句 declined [to comment]：不定式作宾语。`
    ],
    pitfall: `complained Paul Arnold 是倒装（正常语序 Paul Arnold complained）；putting paid to 的逻辑主语是引语所述的行为。`,
    logic: `直接引语 + 定性：买下幼苗即掐断竞争。`,
    pairs: [
      [`seedlings`, `young start-ups / 幼苗型初创`],
      [`putting paid to`, `putting an end to / 终结`],
      [`declined to comment`, `refused to comment`]
    ],
    quiz: `complained Paul Arnold 是什么语序？（引语前置导致的“谓语 + 主语”倒装）`
  },

  "y21-r3-p4-s1": {
    trim: `(Like other start-up investors), Mr. Arnold's own business often depends (on selling start-ups to larger tech companies), {though he admits (to mixed feelings) (about the result)}: "I think {these things are good (for me)}, {if I put my selfish hat on}. But are they good (for the American economy)? I don't know."`,
    trunk: `Mr. Arnold's own business depends on selling start-ups.`,
    trunkZh: `阿诺德自己的生意依赖出售初创公司。`,
    translation: `与其他初创投资人一样，阿诺德先生自己的生意常常依赖于把初创公司卖给大型科技企业，尽管他承认对结果心情复杂：“如果戴上自私的帽子（站在自身利益角度），我认为这些事对我有好处。但它们对美国经济有好处吗？我不知道。”`,
    grammar: [
      `(Like other start-up investors) 状语表类比；(on selling ...) 介词短语作 depends 的搭配。`,
      `{though he admits to mixed feelings} 让步状语从句，admit to 中的 to 是介词。`,
      `冒号后为直接引语：{these things are good for me} 是省略 that 的宾语从句；{if I put my selfish hat on} 为条件状语从句。`,
      `末句 are they good ...? 为疑问句，前省略了 I wonder 之类的主句。`
    ],
    pitfall: `admit to 的 to 是介词，后接名词 mixed feelings；put my selfish hat on 是比喻“站在自身利益角度”，不是实指。`,
    logic: `让步（though）+ 自省：既得利益者身份与公共利益的冲突。`,
    pairs: [
      [`depends on`, `relies on`],
      [`mixed feelings`, `复杂心情`],
      [`put my selfish hat on`, `从自身利益出发`]
    ],
    quiz: `admit to 中的 to 是什么词性？（介词，后接名词 mixed feelings）`
  },

  "y21-r3-p5-s1": {
    trim: `The US Federal Trade Commission says {it wants [to find the answer (to that question)]}. This week, it asked the five most valuable US tech companies (for information) (about their many small acquisitions) (over the past decade).`,
    trunk: `The FTC says it wants to find the answer. / it asked the five companies for information.`,
    trunkZh: `FTC 表示想找到答案。/ 它向五家公司索取信息。`,
    translation: `美国联邦贸易委员会表示，它希望找到这个问题的答案。本周，它要求美国市值最高的五家科技公司提供过去十年间众多小型收购的信息。`,
    grammar: [
      `says 后接省略 that 的宾语从句；[to find the answer] 不定式作 wants 的宾语。`,
      `第二句为 ask sb for sth 双宾结构：asked the five companies (for information)。`,
      `(about their many small acquisitions) (over the past decade) 均后置修饰 information。`
    ],
    pitfall: `ask ... for ... 是固定搭配，被索取的是 information，companies 是对象；over the past decade 修饰 acquisitions 而非 asked。`,
    logic: `承接上文：把“是否伤害经济”的疑问变成官方调查。`,
    pairs: [
      [`the five most valuable`, `市值最高的五家`],
      [`asked ... for information`, `requested information`],
      [`small acquisitions`, `小型并购`]
    ],
    quiz: `ask the five companies for information 中，被索取的是什么？（information，companies 只是被索取的对象）`
  },

  "y21-r3-p5-s2": {
    trim: `{Although (only a research project) (at this stage)}, the request has raised the prospect (of regulators wading into early-stage tech markets) {that until now have been beyond their reach}.`,
    trunk: `the request has raised the prospect.`,
    trunkZh: `这一要求提升了这样一种可能性。`,
    translation: `尽管现阶段它只是一项调研项目，但这一要求已经让人们看到一种可能：监管机构将介入此前一直够不着的早期科技市场。`,
    grammar: [
      `{Although ...} 为让步状语从句的省略形式，完整为 Although it is only a research project。`,
      `主句：主语 the request，谓语 has raised，宾语 the prospect。`,
      `(of regulators wading into ...) 修饰 prospect，其中 regulators wading into 为动名词复合结构。`,
      `{that until now have been beyond their reach} 定语从句修饰 markets，their 指 regulators。`
    ],
    pitfall: `Although 从句省略了“主语 + be”（it is）；of regulators wading 是动名词复合结构，不是从句。`,
    logic: `让步（Although）+ 转折推进：虽只是调研，却释放监管信号。`,
    pairs: [
      [`raised the prospect of`, `made ... more likely`],
      [`wading into`, `stepping into / 介入`],
      [`beyond their reach`, `监管够不着`]
    ],
    quiz: `Although 从句省略了什么？（主语 it 和 be 动词 is，完整为 Although it is only a research project）`
  },

  "y21-r3-p6-s1": {
    trim: `[Given their combined market value (of more than $5.5tn)], [rifling through such small deals] – many (of them) much less prominent (than Wunderlist and Sunrise) – might seem (beside the point).`,
    trunk: `rifling through such small deals might seem beside the point.`,
    trunkZh: `翻查这类小型交易似乎无关紧要。`,
    translation: `考虑到它们合计超过 5.5 万亿美元的市值，去翻查这类小型交易——其中许多远不如 Wunderlist 和 Sunrise 出名——似乎有些无关紧要。`,
    grammar: [
      `[Given ...] 过去分词短语作原因状语（given = 考虑到）。`,
      `主语为动名词短语 [rifling through such small deals]；谓语 might seem，表语 beside the point。`,
      `破折号中 many of them much less prominent ... 为独立主格结构（代词 + 形容词短语），无谓语，补充说明 deals。`
    ],
    pitfall: `主语是动名词短语而非 deals；破折号内是独立主格，不能当句子读。`,
    logic: `让步（Given）+ 表面判断：金额小 → 看似不要紧（为下段反转铺垫）。`,
    pairs: [
      [`combined market value`, `合计市值`],
      [`rifling through`, `翻查`],
      [`beside the point`, `irrelevant / 无关紧要`],
      [`prominent`, `well-known / 知名`]
    ],
    quiz: `破折号内 many of them much less prominent 是什么结构？（独立主格，没有谓语）`
  },

  "y21-r3-p6-s2": {
    trim: `(Between them), the five companies <Apple, Microsoft, Google, Amazon and Facebook> have spent an average (of only $3.4bn a year) (on sub-$1bn acquisitions) (over the past five years) – a drop (in the ocean) [compared (with their massive financial reserves), and the more than $130bn (of venture capital) {that was invested (in the US) (last year)}].`,
    trunk: `the five companies have spent an average of $3.4bn a year.`,
    trunkZh: `这五家公司年均支出 34 亿美元。`,
    translation: `这五家公司（苹果、微软、谷歌、亚马逊、脸书）过去五年在 10 亿美元以下并购上的年均支出仅为 34 亿美元——与它们庞大的资金储备以及去年美国逾 1300 亿美元的风险投资相比，不过是沧海一粟。`,
    grammar: [
      `(Between them) 状语，意为“合计起来”。`,
      `「<Apple, Microsoft, Google, Amazon and Facebook>」为同位语，说明 the five companies。`,
      `谓语 have spent，宾语 an average (of ...)；(on ...) 说明花费方向，(over the past five years) 时间。`,
      `破折号后 a drop in the ocean 为同位语，[compared with ...] 过去分词短语作比较状语。`,
      `{that was invested in the US last year} 定语从句修饰 venture capital。`
    ],
    pitfall: `a drop in the ocean 是同位语（解释前面的 34 亿），不是表语；compared with 后并列两个比较对象（reserves 与 venture capital）。`,
    logic: `数据反差：金额相对体量微不足道 → 与下段“真正威胁”形成张力。`,
    pairs: [
      [`a drop in the ocean`, `沧海一粟 / 微不足道`],
      [`financial reserves`, `资金储备`],
      [`venture capital`, `风险投资`]
    ],
    quiz: `破折号后的 a drop in the ocean 在句中作什么成分？（同位语，解释前面的 34 亿美元）`
  },

  "y21-r3-p7-s1": {
    trim: `However, critics say {that the big companies use such deals [to buy their most threatening potential competitors] {before their businesses have a chance [to gain momentum]}, (in some cases) (as part (of a "buy and kill" tactic)) [to simply close them down]}.`,
    trunk: `critics say that ...`,
    trunkZh: `批评者说……`,
    hidden: `宾语从句主干：the big companies use such deals，其后 [to buy ...] 表目的。`,
    translation: `然而，批评者指出，大公司利用这类交易，在最具威胁的潜在竞争对手还没机会形成势头之前就把它们买下；某些情况下，这正是“买下即扼杀”策略的一部分，目的就是直接把它们关掉。`,
    grammar: [
      `主句：主语 critics，谓语 say，后接 that 宾语从句。`,
      `从句主干 the big companies use such deals，[to buy ...] 为目的状语。`,
      `{before their businesses have a chance to gain momentum} 时间状语从句。`,
      `(in some cases) (as part of ...) 状语，说明行为的性质。`,
      `[to simply close them down] 不定式作后置修饰/目的。`
    ],
    pitfall: `their 指 competitors 而非 big companies；in some cases 与 as part of 都是状语，不构成谓语。`,
    logic: `转折（However）收束全文：真正的隐忧是扼杀潜在竞争。`,
    pairs: [
      [`threatening potential competitors`, `潜在威胁型竞争对手`],
      [`gain momentum`, `形成势头`],
      [`buy and kill`, `买下即扼杀`],
      [`close them down`, `shut them down`]
    ],
    quiz: `before their businesses have a chance 中的 their 指谁？（most threatening potential competitors，即被收购的初创企业）`
  }
};
