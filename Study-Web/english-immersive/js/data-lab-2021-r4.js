/* ==========================================================================
   逐句手术台数据 · 2021 Reading Text 4（薄片截取与直觉）
   字段约定见 docs/精读教练规格.md 第 6 节
   ========================================================================== */

window.KAOYAN_LAB_2021 = window.KAOYAN_LAB_2021 || {};

window.KAOYAN_LAB_2021.reading4 = {
  "y21-r4-p1-s1": {
    trim: `We're fairly good (at judging people) [based (on first impressions)], <thin slices (of experience) [ranging (from a glimpse of a photo) (to a five-minute interaction)]>, and deliberation can be not only extraneous but intrusive.`,
    trunk: `We're good at judging people, and deliberation can be extraneous but intrusive.`,
    trunkZh: `我们擅长判断他人，而深思可能既多余又干扰。`,
    translation: `我们相当擅长凭第一印象判断他人——这些经验切片短到瞥一眼照片、长到五分钟互动——而深思熟虑不仅多余，还可能造成干扰。`,
    grammar: [
      `主句一：主语 We，系动词 are，表语 fairly good (at judging people)。`,
      `[based on first impressions] 过去分词短语作方式状语。`,
      `「<thin slices of experience ...>」为 first impressions 的同位语；[ranging from ... to ...] 现在分词短语修饰 slices。`,
      `and 并列第二个分句：deliberation can be not only extraneous but intrusive（not only ... but ... 表递进）。`
    ],
    pitfall: `thin slices 是 impressions 的同位语，不是宾语；not only ... but ... 表递进（不仅多余，而且干扰），不是转折。`,
    logic: `并列递进：先立“直觉很准”，再补“深思反而有害”。`,
    pairs: [
      [`thin slices`, `薄片式片段`],
      [`deliberation`, `careful thinking / 深思`],
      [`extraneous`, `irrelevant / 多余`],
      [`intrusive`, `interfering / 干扰性`]
    ],
    quiz: `not only extraneous but intrusive 是递进还是转折？（递进：不仅多余，而且有干扰）`
  },

  "y21-r4-p1-s2": {
    trim: `(In one study) (of the ability) {she dubbed "thin slicing"}, the late psychologist Nalini Ambady asked participants [to watch silent 10-second video clips (of professors)] and [to rate the instructor's overall effectiveness]. Their ratings correlated strongly (with students' end-of-semester ratings).`,
    trunk: `Nalini Ambady asked participants to watch clips and to rate effectiveness. / Their ratings correlated with students' ratings.`,
    trunkZh: `安巴迪让受试者观看片段并给效果打分。/ 评分与学生的评分相关。`,
    translation: `在一项被她称为“薄片截取”的能力研究中，已故心理学家纳利尼·安巴迪让受试者观看教授们 10 秒钟的无声视频片段，并评价这些教师的整体教学效果。受试者的评分与学期末学生的评分高度相关。`,
    grammar: [
      `(In one study) (of the ability) 状语；(of the ability) 修饰 study。`,
      `{she dubbed "thin slicing"} 为省略关系代词的定语从句，修饰 the ability（dub A B = 把 A 称作 B）。`,
      `主句：主语 the late psychologist Nalini Ambady，谓语 asked，宾语 participants，后接两个并列不定式作宾补。`,
      `correlated strongly (with ...) 为搭配结构。`
    ],
    pitfall: `{she dubbed ...} 是定语从句而非插入语，先行词是 the ability；asked participants to watch and to rate 是两个并列宾补。`,
    logic: `实验一：薄片判断与长期评价高度一致。`,
    pairs: [
      [`dubbed`, `called / 称为`],
      [`overall effectiveness`, `整体教学效果`],
      [`correlated strongly with`, `与……高度相关`]
    ],
    quiz: `she dubbed "thin slicing" 这个从句修饰哪个词？（the ability，省略了关系代词 that/which）`
  },

  "y21-r4-p1-s3": {
    trim: `Another set (of participants) had [to count backward (from 1,000) (by nines)] {as they watched the clips}, [occupying their conscious working memory]. Their ratings were just as accurate, [demonstrating the intuitive nature (of the social processing)].`,
    trunk: `Another set had to count backward. / Their ratings were accurate.`,
    trunkZh: `另一组必须倒数。/ 他们的评分同样准确。`,
    translation: `另一组受试者在观看片段时必须从 1000 开始每次减 9 倒数，从而占用他们的有意识工作记忆。他们的评分同样准确，说明这种社会判断过程具有直觉性质。`,
    grammar: [
      `主语 Another set (of participants)；谓语 had to count backward。`,
      `(from 1,000) (by nines) 说明倒数的方式。`,
      `{as they watched the clips} 时间状语从句。`,
      `[occupying ...] 现在分词作结果状语。`,
      `[demonstrating ...] 现在分词作结果状语，逻辑主语是“评分同样准确”这件事。`
    ],
    pitfall: `occupying 与 demonstrating 都是结果状语，但逻辑主语不同（前者是受试者的倒数行为，后者是“评分准确”）。`,
    logic: `实验二：占用工作记忆仍准确 → 直觉不依赖意识加工。`,
    pairs: [
      [`count backward`, `倒数`],
      [`working memory`, `工作记忆`],
      [`just as accurate`, `同样准确`]
    ],
    quiz: `occupying their conscious working memory 的逻辑主语是什么？（“受试者边看边倒数”这个行为）`
  },

  "y21-r4-p2-s1": {
    trim: `Critically, another group was asked [to spend a minute [writing down reasons (for their judgment)]], {before giving the rating}. Accuracy dropped dramatically.`,
    trunk: `another group was asked to spend a minute. / Accuracy dropped.`,
    trunkZh: `另一组被要求花一分钟。/ 准确率下降了。`,
    translation: `关键在于，还有一组受试者被要求在打分之前先花一分钟写下自己判断的理由。结果准确率大幅下降。`,
    grammar: [
      `[to spend a minute ...] 不定式作主语补足语（was asked to do）。`,
      `[writing down reasons] 现在分词作 spend time doing 结构中的补足成分。`,
      `{before giving the rating} 时间状语，省略了与主句相同的主语。`,
      `末句 Accuracy dropped dramatically 为独立分句，交代结果。`
    ],
    pitfall: `spend a minute writing 是 spend time doing 固定结构；before giving 省略了 they were，不要误当成修饰 rating 的介词短语。`,
    logic: `对照实验三：给出理由 → 准确率下降。`,
    pairs: [
      [`writing down reasons`, `articulating reasons`],
      [`dropped dramatically`, `fell sharply`]
    ],
    quiz: `spend a minute writing down 属于哪个固定结构？（spend time doing sth）`
  },

  "y21-r4-p2-s2": {
    trim: `Ambady suspected {that deliberation focused them (on vivid but misleading cues), (such as certain gestures or utterances), rather than [letting the complex interplay (of subtle signals) form a holistic impression]}.`,
    trunk: `Ambady suspected that deliberation focused them on cues.`,
    trunkZh: `安巴迪推测，深思让他们聚焦于某些线索。`,
    translation: `安巴迪推测，深思让他们把注意力集中在鲜明却具误导性的线索上——例如某些手势或话语——而不是让微妙信号之间复杂的相互作用自然形成整体印象。`,
    grammar: [
      `suspected 后接 that 宾语从句。`,
      `从句谓语 focused them on ...（focus sb on sth）。`,
      `(such as ...) 举例说明 cues。`,
      `rather than 连接两种机制：[letting ... form ...] 与前面的“聚焦线索”形成取舍。`,
      `form a holistic impression 为 letting 的宾语补足语（let sth do）。`
    ],
    pitfall: `rather than 在此连接的是“聚焦线索”与“任由整体印象形成”两种机制，不是两个并列谓语；letting ... form 是 let + 宾语 + 动词原形。`,
    logic: `因果解释：深思 → 抓显眼线索 → 丢失整体感。`,
    pairs: [
      [`vivid but misleading cues`, `鲜活却误导的线索`],
      [`utterances`, `话语`],
      [`holistic impression`, `整体印象`],
      [`interplay`, `相互作用`]
    ],
    quiz: `letting the complex interplay ... form 是什么结构？（let + 宾语 + 动词原形作宾补）`
  },

  "y21-r4-p2-s3": {
    trim: `She found similar interference {when participants watched 15-second clips (of pairs of people) and judged {whether they were strangers, friends, or dating partners}}.`,
    trunk: `She found similar interference.`,
    trunkZh: `她发现了类似的干扰。`,
    translation: `当受试者观看 15 秒的双人互动片段并判断两人是陌生人、朋友还是恋人时，她也发现了类似的干扰。`,
    grammar: [
      `主句：主语 She，谓语 found，宾语 similar interference。`,
      `{when ...} 时间状语从句，内部并列两个谓语 watched 与 judged。`,
      `{whether they were ...} 为 judged 的宾语从句（whether 引导选择)。`,
      `(of pairs of people) 修饰 clips。`
    ],
    pitfall: `whether 从句是 judged 的宾语，不是 watched 的；they 指 pairs of people 中的两个人。`,
    logic: `实验复现：同类干扰在人际关系判断中再次出现。`,
    pairs: [
      [`similar interference`, `同样的干扰`],
      [`dating partners`, `恋人 / 约会对象`]
    ],
    quiz: `whether they were strangers... 这个从句是谁的宾语？（judged 的宾语从句）`
  },

  "y21-r4-p3-s1": {
    trim: `Other research shows {we're better (at detecting deception and sexual orientation) (from thin slices) {when we rely (on intuition) instead of reflection}}.`,
    trunk: `Other research shows ...`,
    trunkZh: `其他研究表明……`,
    hidden: `宾语从句主干：we're better at detecting deception and sexual orientation。`,
    translation: `其他研究表明，当我们依靠直觉而不是反复思索时，更能从短暂片段中识别欺骗、判断性取向。`,
    grammar: [
      `shows 后接省略 that 的宾语从句。`,
      `从句为比较结构 be better at doing ...；[detecting ...] 动名词作介词 at 的宾语。`,
      `{when we rely on intuition instead of reflection} 时间/条件状语从句。`,
      `instead of 为介词短语，后接名词 reflection，与 on intuition 保持对称。`
    ],
    pitfall: `instead of 是介词，后接名词，不能接句子；at 后接动名词 detecting。`,
    logic: `证据扩展：更多领域支持直觉优势。`,
    pairs: [
      [`detecting deception`, `识破欺骗`],
      [`rely on intuition`, `depend on gut feeling`],
      [`reflection`, `反复思索`]
    ],
    quiz: `instead of 后面接的是什么词性？（名词 reflection，介词短语，不能接句子）`
  },

  "y21-r4-p3-s2": {
    trim: `"It's as if {you're driving a stick shift}," says Judith Hall, <a psychologist (at Northeastern University)>, "and {if you start thinking (about it) too much}, you can't remember {what you're doing}. But {if you go (on automatic pilot)}, you're fine. Much (of our social life) is like that."`,
    trunk: `Judith Hall says ...（引语为主）`,
    trunkZh: `朱迪思·霍尔说……`,
    hidden: `引语内主干：you can't remember what you're doing / you're fine。`,
    translation: `东北大学心理学家朱迪思·霍尔说：“这就像开手动挡汽车：如果你想得太多，反而会忘记自己在做什么；可如果你进入‘自动驾驶’状态，就一切正常。我们的社交生活大多如此。”`,
    grammar: [
      `引语前置 + says Judith Hall 倒装（谓语 + 主语）。`,
      `「<a psychologist at ...>」为同位语。`,
      `as if 引导表语从句（It's as if ...）。`,
      `{if you start thinking ...} 与 {if you go on automatic pilot} 均为条件状语从句。`,
      `{what you're doing} 为 remember 的宾语从句。`
    ],
    pitfall: `says Judith Hall 为倒装；as if 后接完整从句，此处是陈述事实的比喻，不是虚拟语气。`,
    logic: `类比论证：手动挡 / 自动驾驶 → 直觉与过度思考的分野。`,
    pairs: [
      [`as if`, `仿佛`],
      [`stick shift`, `手动挡`],
      [`on automatic pilot`, `凭习惯自动运行`],
      [`thinking about it too much`, `overthinking`]
    ],
    quiz: `says Judith Hall 是什么语序？（引语前置造成的“谓语 + 主语”倒装）`
  },

  "y21-r4-p4-s1": {
    trim: `[Thinking too much] can also harm our ability [to form preferences]. College students' ratings (of strawberry jams and college courses) aligned better (with experts' opinions) {when the students weren't asked [to analyze their rationale]}.`,
    trunk: `Thinking too much can harm our ability. / ratings aligned better with experts' opinions.`,
    trunkZh: `想太多会损害我们的能力。/ 评分与专家意见更一致。`,
    translation: `想得太多也会损害我们形成偏好的能力。当学生不被要求分析自己的理由时，他们对草莓酱和大学课程的评分反而与专家的意见更为一致。`,
    grammar: [
      `[Thinking too much] 动名词短语作主语。`,
      `[to form preferences] 不定式作 ability 的后置定语。`,
      `第二句：主语 ratings，(of ...) 后置修饰；谓语 aligned，(with ...) 为搭配。`,
      `{when the students weren't asked to analyze ...} 时间状语从句，[to analyze] 作主语补足语。`
    ],
    pitfall: `when 从句是被动语态（weren't asked），不是学生主动分析；ratings of A and B 的 of 同时管两个宾语。`,
    logic: `证据推进：思考损害偏好形成。`,
    pairs: [
      [`form preferences`, `形成偏好`],
      [`aligned with`, `与……一致`],
      [`rationale`, `理由 / 依据`]
    ],
    quiz: `when the students weren't asked to analyze 中，学生是主动分析还是被要求？（被动：没被要求去分析）`
  },

  "y21-r4-p4-s2": {
    trim: `And people made car-buying decisions {that were both objectively better and more personally satisfying} {when asked [to focus (on their feelings) rather than (on details)]}, but only {if the decision was complex} – {when they had a lot (of information) [to process]}.`,
    trunk: `people made car-buying decisions.`,
    trunkZh: `人们做出购车决定。`,
    hidden: `定语从句主干：decisions were both better and more satisfying。`,
    translation: `而且，当被要求关注自身感受而非细节时，人们做出的购车决定既在客观上更优，也让他们个人更满意——但前提是决策本身足够复杂，也就是有大量信息需要处理。`,
    grammar: [
      `主句：主语 people，谓语 made，宾语 car-buying decisions。`,
      `{that were both ... and ...} 定语从句修饰 decisions。`,
      `{when asked to focus ...} 为状语从句省略形式（when they were asked to ...）。`,
      `rather than 连接两个介词短语 (on their feelings) / (on details)，保持对称。`,
      `but only if ... 引出必要条件；破折号后 when ... 进一步解释 complex；[to process] 作 information 的后置定语。`
    ],
    pitfall: `when asked 省略了 they were；rather than 两侧都是 on 短语，注意对称；only if 强调“唯一条件”。`,
    logic: `条件限定（only if）：直觉优势只适用于复杂决策。`,
    pairs: [
      [`objectively better`, `客观上更优`],
      [`personally satisfying`, `个人更满意`],
      [`only if`, `只有当`],
      [`process information`, `处理信息`]
    ],
    quiz: `when asked to focus ... 补全后是什么？（when they were asked to focus ...，省略了 they were）`
  },

  "y21-r4-p5-s1": {
    trim: `Intuition's special powers are unleashed only (in certain circumstances). (In one study), participants completed a battery (of eight tasks), [including four {that tapped reflective thinking} (discerning rules, comprehending vocabulary) and four {that tapped intuition and creativity} (generating new products or figures of speech)].`,
    trunk: `powers are unleashed only in certain circumstances. / participants completed a battery of eight tasks.`,
    trunkZh: `这些力量只在特定情境下释放。/ 受试者完成了一组八项任务。`,
    translation: `直觉的特殊力量只在特定情境下才会被释放。在一项研究中，受试者完成了一组共八项任务，其中四项考察反思性思维（辨别规则、理解词汇），另外四项考察直觉与创造力（构思新产品或修辞）。`,
    grammar: [
      `第一句为被动语态，only (in certain circumstances) 限定范围。`,
      `第二句：completed a battery (of eight tasks)，a battery of = 一组。`,
      `[including four ... and four ...] 现在分词作补充说明。`,
      `两个 {that tapped ...} 定语从句分别修饰 four（省略了 tasks）。`,
      `括号内 (discerning rules ...) (generating ...) 为动名词短语，举例说明任务内容。`
    ],
    pitfall: `第二个 four 后省略了 tasks；括号里的动名词是举例，不是与谓语并列的动作。`,
    logic: `限定条件：直觉并非万能，只在特定任务中有效。`,
    pairs: [
      [`a battery of`, `一组 / 一系列`],
      [`tapped`, `tested / 考察`],
      [`reflective thinking`, `反思性思维`],
      [`figures of speech`, `修辞格`]
    ],
    quiz: `第二个 four 后面省略了什么？（tasks，即 four (tasks) that tapped intuition and creativity）`
  },

  "y21-r4-p5-s2": {
    trim: `Then they rated the degree (to which they had used intuition) ("gut feelings," "hunches," "my heart"). Use (of their gut) hurt their performance (on the first four tasks), (as expected), and helped them (on the rest). Sometimes the heart is smarter (than the head).`,
    trunk: `they rated the degree. / Use of their gut hurt their performance and helped them.`,
    trunkZh: `他们评估了这一程度。/ 凭直觉损害了表现，也帮助了表现。`,
    translation: `随后，他们评估了自己在多大程度上运用了直觉（“直觉感受”“预感”“内心”）。不出所料，凭直觉有损他们在前四项任务中的表现，却有助于其余任务。有时心比脑更聪明。`,
    grammar: [
      `the degree (to which ...) 为“介词 + which”引导的定语从句，修饰 degree。`,
      `括号内三个引号短语为 intuition 的举例说明。`,
      `第二句：主语 Use (of their gut)，并列谓语 hurt ... and helped ...；(as expected) 为插入语。`,
      `末句为比较结构 the heart is smarter than the head，比喻收尾。`
    ],
    pitfall: `to which 是“介词 + which”定语从句，不能拆成两句；hurt 与 helped 共用主语 Use of their gut，对比两类任务。`,
    logic: `结论收束：直觉的利弊取决于任务类型。`,
    pairs: [
      [`the degree to which`, `在多大程度上`],
      [`gut feelings`, `直觉感受`],
      [`as expected`, `不出所料`],
      [`the rest`, `其余（任务）`]
    ],
    quiz: `to which they had used intuition 是什么从句？（“介词 + which”引导的定语从句，修饰 the degree）`
  }
};
