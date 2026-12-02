/* ==========================================================================
   逐句手术台数据（按 docs/精读教练规格.md 第 6 节字段约定）
   - 键：sectionId → 句子 id → 五步拆解 + 词对 + 自测
   - 目前录满 2021 Reading Text 1；其余篇目在页面点「复制生成提示词」即可批量补齐
   ========================================================================== */

window.KAOYAN_LAB_2021 = window.KAOYAN_LAB_2021 || {};

window.KAOYAN_LAB_2021.reading1 = {
    "y21-r1-p1-s1": {
      trim: '"Reskilling" is something {that sounds (like a buzzword) but is actually a requirement} {if we plan [to have a future] {where a lot (of would-be workers) do not get left behind}}.',
      trunk: '"Reskilling" is something.',
      trunkZh: '“技能再培训”是某种东西。（真正的语义重心在 but 之后：它其实是一项刚性要求。）',
      hidden: '条件从句内隐藏主干：we plan to have a future；定语从句内隐藏主干：a lot of workers do not get left behind。',
      translation: '“技能再培训”听起来像个时髦词，但如果我们希望让大量潜在劳动者在未来不掉队，它其实是一项刚性要求。',
      verbRestore: 'requirement 是名词化的“要求”，还原成动作即“我们要求自己必须去做”，而不是一个静态标签。',
      grammar: [
        '主句：主语 "Reskilling"，系动词 is，表语 something。',
        '定语从句：{that sounds like a buzzword but is actually a requirement} 修饰 something，从句内部 but 并列 sounds 与 is 两个谓语。',
        '条件状语从句：{if we plan to have a future ...} 修饰 is a requirement，说明“什么前提下才算刚性要求”。',
        '非谓语：不定式 [to have a future] 作 plan 的宾语。',
        '定语从句：{where a lot of would-be workers do not get left behind} 修饰 future；(of would-be workers) 介词短语修饰 a lot。'
      ],
      pitfall: '两个从句层层套（if → where），中间还夹着 but 的谓语并列。先抓 “Reskilling is … a requirement”，把 but 当语义开关：前半是让步性的“听起来像”，后半才是作者判断。',
      logic: '转折（but）：从“听起来像时髦词”翻转到“其实是刚性要求”，作者态度偏支持再培训。',
      pairs: [
        ['buzzword', 'fashionable but empty term（时髦却空洞的说法）'],
        ['would-be workers', 'potential workers / 潜在劳动者'],
        ['get left behind', 'be left out / 掉队']
      ],
      quiz: '句中的 but 连接的是哪两个成分？（sounds like a buzzword 与 is actually a requirement 两个谓语，不是两个句子）'
    },

    "y21-r1-p1-s2": {
      trim: 'We know {we are moving (into a period) {where the jobs (in demand) will change rapidly}, as will the requirements (of the jobs) {that remain}}.',
      trunk: 'We know (that) …',
      trunkZh: '我们知道……（整个宾语从句作 know 的宾语）',
      hidden: '宾语从句主干：we are moving into a period。',
      translation: '我们知道，我们正步入一个热门岗位需求快速变化的时期，而那些保留下来的岗位，其要求也会随之迅速改变。',
      grammar: [
        '主句：主语 We，谓语 know，宾语为省略 that 的宾语从句。',
        '宾语从句主干：we are moving into a period；(into a period) 作方向状语。',
        '定语从句：{where the jobs in demand will change rapidly} 修饰 period；(in demand) 后置修饰 jobs。',
        '倒装：as will the requirements … 是“as + 助动词 + 主语”的部分倒装，等于 the requirements … will change rapidly too。',
        '定语从句：{that remain} 修饰 the jobs。'
      ],
      pitfall: '句尾 as will … 不是“因为/当……时”，而是“同样也会”的倒装，且省掉了重复的谓语 change rapidly。看到 as + 助动词 + 名词，先补全成“……也会如此”。',
      logic: '并列递进（as will）：岗位在变，留任岗位的要求同样在变。',
      pairs: [
        ['jobs in demand', 'in-demand jobs / 需求旺盛的岗位'],
        ['as will the requirements', 'the requirements will also change'],
        ['the jobs that remain', 'remaining jobs / 留任岗位']
      ],
      quiz: '把 as will the requirements of the jobs that remain 补全成正常语序是什么？（the requirements of the jobs that remain will also change rapidly）'
    },

    "y21-r1-p1-s3": {
      trim: 'Research (by WEF) [detailed (in the Harvard Business Review)] finds {that (on average) 42 per cent (of the "core skills") (within job roles) will change (by 2022)}. That is a very short timeline, so we can only imagine {what the changes will be} (in the future).',
      trunk: 'Research finds that …',
      trunkZh: '研究（发现）……',
      hidden: '宾语从句主干：42 per cent of the "core skills" will change by 2022。',
      translation: '《哈佛商业评论》详述的世界经济论坛研究显示，到 2022 年，各类岗位中平均 42% 的“核心技能”将发生变化。这个时间跨度短得惊人，所以更远的未来会变成什么样，我们只能凭想象。',
      grammar: [
        '主句：主语 Research，谓语 finds，后接 that 引导的宾语从句。',
        '后置修饰：(by WEF) 与 [detailed in the Harvard Business Review] 均修饰 Research，把主语和谓语 finds 隔开。',
        '宾语从句：主语 42 per cent (of the "core skills")，谓语 will change，(by 2022) 时间状语；(on average) 插入语；(within job roles) 修饰 core skills。',
        '第二句：so 引出结果分句；{what the changes will be} 为 what 引导的宾语从句，用陈述语序。'
      ],
      pitfall: '主语 Research 后面挂了两个修饰成分，谓语 finds 被推得很远，容易读丢主语；what the changes will be 不要按疑问句语序理解，它整体是 imagine 的宾语。',
      logic: '因果（so）：42% 技能要变 → 时间太短 → 未来更不可测。',
      pairs: [
        ['core skills', 'essential skills / 核心技能'],
        ['will change by 2022', 'will be different by 2022'],
        ['a very short timeline', 'a very short window / 极短的时间窗口']
      ],
      quiz: 'Research 和 finds 之间插入了哪两个修饰成分？（by WEF 介词短语、detailed in the Harvard Business Review 过去分词短语）'
    },

    "y21-r1-p2-s1": {
      trim: 'The question (of {who should pay (for reskilling)}) is a thorny one. (For individual companies), the temptation is always [to let go (of workers) {whose skills are no longer (in demand)}] and [replace them (with those) {whose skills are}].',
      trunk: 'The question is a thorny one. / The temptation is to let go … and replace …',
      trunkZh: '这个问题很棘手。/ 这种倾向始终是：解雇……并替换……。',
      hidden: 'of 后的宾语从句主干：who should pay for reskilling。',
      translation: '由谁来为技能再培训买单，是个棘手的问题。对单个企业而言，它们总是倾向于解雇技能不再吃香的员工，再换成技能正被需要的人。',
      grammar: [
        '第一句：主语 The question，(of {who should pay for reskilling}) 中 who 从句作介词 of 的宾语；表语 a thorny one，one 代指 question。',
        '第二句：(For individual companies) 状语；主语 the temptation；系动词 is；表语是并列的两个不定式 [to let go of …] and [(to) replace …]。',
        '定语从句：{whose skills are no longer in demand} 修饰 workers；{whose skills are} 修饰 those，are 后省略 in demand。',
        '(with those) 中 those 代指 workers，避免重复。'
      ],
      pitfall: 'and replace 与前面的 to let go 并列（第二个 to 省略），不是与 is 并列；句尾 whose skills are 是省略结构，必须补出 in demand 才读得通。',
      logic: '对比铺垫：企业“解雇再招”的天然倾向，与下文 AT&T 的反例形成对照。',
      pairs: [
        ['thorny', 'difficult / tricky'],
        ['let go of workers', 'dismiss / lay off workers'],
        ['no longer in demand', 'out of demand'],
        ['those whose skills are', 'workers whose skills are in demand']
      ],
      quiz: 'and replace 与前面哪个成分并列？（与 to let go 并列，一起作 is 的表语）'
    },

    "y21-r1-p2-s2": {
      trim: 'AT&T is often given (as the gold standard) (of a company) {who decided [to do a massive reskilling program] rather than [go (with a fire-and-hire strategy)]}, [ultimately retraining 18,000 employees]. (Prepandemic), other companies [including Amazon and Disney] had also pledged [to create their own plans].',
      trunk: 'AT&T is given as the gold standard. / other companies had pledged to create plans.',
      trunkZh: 'AT&T 被视为黄金标准。/ 其他公司也曾承诺制定计划。',
      translation: 'AT&T 常被当作典范：它选择实施大规模再培训，而不是“解雇再招聘”，最终重新培训了 18,000 名员工。疫情之前，亚马逊、迪士尼等公司也曾承诺推出自己的再培训计划。',
      grammar: [
        '主句：AT&T 作主语，is given 为被动谓语，(as the gold standard) 作主语补足语。',
        '(of a company) 修饰 the gold standard，说明“什么的标准”。',
        '定语从句：{who decided to do … rather than go with …} 修饰 company。',
        '并列不定式：to do 与 (to) go 由 rather than 连接，表取舍，rather than 后习惯接动词原形。',
        '非谓语：[ultimately retraining 18,000 employees] 现在分词作结果状语；[including Amazon and Disney] 作后置定语。',
        '(Prepandemic) 名词作时间状语，等于 before the pandemic。'
      ],
      pitfall: 'rather than 两边形式不对称（to do / go）是固定省略，不是语病；retraining 是结果状语，不要误当成与 decided 并列的谓语。',
      logic: '例证 + 对比：用 AT&T 反证上段“企业只顾解雇再招”的判断。',
      pairs: [
        ['gold standard', 'model / best example'],
        ['fire-and-hire', 'dismiss and then recruit'],
        ['pledged', 'promised'],
        ['Prepandemic', 'before the pandemic']
      ],
      quiz: 'ultimately retraining 18,000 employees 在句中作什么成分？（现在分词短语作结果状语，说明前面决定的最终结果）'
    },

    "y21-r1-p2-s3": {
      trim: '{When the skills mismatch is (in the broader economy)} though, the focus usually turns (to government) [to handle]. Efforts (in Canada and elsewhere) have been arguably languid (at best), and have given us a situation {where we frequently hear (of employers) [begging (for workers)], even (at times and in regions) {where unemployment is high}}.',
      trunk: 'the focus turns to government. / Efforts have been languid and have given us a situation.',
      trunkZh: '焦点转向政府。/ 各项举措一直迟缓，并造成了这样一种局面。',
      translation: '然而，当技能错配出现在更广泛的经济层面时，焦点通常转向由政府来解决。加拿大等地的举措充其量只能说是迟缓乏力，结果造成了这样一种局面：即便在失业率高企的时期和地区，我们也屡屡听说雇主在苦苦招人。',
      grammar: [
        '第一句：{When the skills mismatch is in the broader economy} 时间状语从句；though 为副词作插入语，表转折（= however）。',
        '主句：主语 the focus，谓语 turns，(to government) 作方向状语，[to handle] 不定式表目的。',
        '第二句：并列谓语 have been … and have given …，主语同为 Efforts。',
        '定语从句：{where we frequently hear of employers begging for workers} 修饰 situation。',
        '非谓语：[begging for workers] 现在分词作宾语补足语（hear sb doing sth）。',
        '定语从句：{where unemployment is high} 修饰 regions；(even at times and in regions) 为让步性状语。'
      ],
      pitfall: 'though 在这里不是连词而是副词，位置在从句末尾，等于 however；hear of employers begging 是“hear + 宾语 + 分词作宾补”，不是两个并列动作。',
      logic: '转折（though）+ 让步（even at times…）：政策迟缓 → 出现“失业高、招人难”并存的怪象。',
      pairs: [
        ['skills mismatch', 'mismatch between skills and demand'],
        ['languid', 'sluggish / slow'],
        ['at best', '充其量'],
        ['begging for workers', 'desperate for workers']
      ],
      quiz: '句中的 though 是什么词性？（副词，作插入语表转折，相当于 however，不是连词）'
    },

    "y21-r1-p3-s1": {
      trim: '(With the pandemic), unemployment is very high indeed. (In February), (at 3.5 per cent and 5.5 per cent respectively), unemployment rates (in Canada and the United States) were (at generational lows) and worker shortages were everywhere.',
      trunk: 'unemployment is very high. / unemployment rates were at generational lows and worker shortages were everywhere.',
      trunkZh: '失业率确实很高。/ 失业率处于历史低位，用工荒随处可见。',
      translation: '疫情一来，失业率确实变得非常高。而在 2 月，加拿大和美国的失业率分别为 3.5% 和 5.5%，处于几十年来的低位，用工荒遍地都是。',
      grammar: [
        '(With the pandemic) 伴随状语交代背景；(In February) 时间状语。',
        '(at 3.5 per cent and 5.5 per cent respectively) 插入状语，respectively 表“一一对应”。',
        '主句一：主语 unemployment rates，(in Canada and the United States) 后置定语，系动词 were，(at generational lows) 表语。',
        'and 并列两个独立分句：unemployment rates were … / worker shortages were everywhere。'
      ],
      pitfall: 'respectively 要求前后一一对应：3.5% 对加拿大、5.5% 对美国，顺序不可对调；at generational lows 中 low 是名词“低点”，不是形容词。',
      logic: '对比铺垫：2 月的“历史低位”为下文 5 月的“飙升”做反差。',
      pairs: [
        ['generational lows', 'lowest levels in a generation'],
        ['respectively', '分别（一一对应）'],
        ['worker shortages', 'labour shortages']
      ],
      quiz: '3.5% 和 5.5% 分别对应哪个国家？（按前文 Canada and the United States 顺序：3.5% 加拿大，5.5% 美国）'
    },

    "y21-r1-p3-s2": {
      trim: '(As of May), those rates had spiked up (to 13.3 per cent and 13.7 per cent), and {although many worker shortages had disappeared}, not all had done so. (In the medical field), [to take an obvious example], the pandemic meant {that there were still clear shortages (of doctors, nurses and other medical personnel)}.',
      trunk: 'those rates had spiked up … and not all had done so. / the pandemic meant that …',
      trunkZh: '这些失业率飙升……而并非所有短缺都消失了。/ 疫情意味着……',
      translation: '到了 5 月，这两国的失业率已飙升至 13.3% 和 13.7%；尽管许多用工短缺消失了，但并非全部如此。举个最明显的例子，在医疗领域，疫情意味着医生、护士等医护人员的短缺依然明显。',
      grammar: [
        '(As of May) 时间状语；主句一：those rates had spiked up (to …)。',
        'and 并列两个分句；后一分句含 {although many worker shortages had disappeared} 让步状语从句。',
        'not all had done so：部分否定 + 代动词 do so 替代前文的 disappeared。',
        '[to take an obvious example] 不定式作插入语。',
        '宾语从句：{that there were still clear shortages of …} 为 there be 句型；(of doctors, nurses and other medical personnel) 修饰 shortages。'
      ],
      pitfall: 'not all 是部分否定（并非全部），不是“全都不”；done so 的 so 指代 disappeared 这个动作，不是指“短缺”。',
      logic: '让步（although）+ 转折：整体短缺缓解，但结构性短缺仍在，医疗即为例证。',
      pairs: [
        ['spiked up', 'surged / soared'],
        ['not all had done so', 'not all shortages had disappeared'],
        ['medical personnel', 'medical staff']
      ],
      quiz: 'done so 中的 so 替代的是什么？（替代上文的 disappeared，即“消失”这个动作）'
    },

    "y21-r1-p4-s1": {
      trim: '(Of course), it is not like {you can take an unemployed waiter and train him [to be a doctor] (in a few weeks)}, {no matter who pays (for it)}. But {even if you cannot close that gap}, maybe you can close others, and [doing so] would be (to the benefit) (of all concerned).',
      trunk: 'it is not like … / you can close others.',
      trunkZh: '并不是说…… / 你可以填补其他缺口。',
      hidden: '从句主干：you can take … and train …，两个动词原形并列。',
      translation: '当然，这并不是说，不管由谁买单，你都能在几周内把一名失业的服务员培训成医生。但即便填不上这个缺口，你也许能填上别的缺口，而这样做对各方都有好处。',
      grammar: [
        'it is not like {…}：口语化的否定判断，like 后接完整从句，意为“并不是说……”。',
        '从句内部 take … and train … 为并列谓语，共用主语 you。',
        '[to be a doctor] 不定式作宾语补足语（train him to be …）；(in a few weeks) 时间状语。',
        '{no matter who pays for it} 让步状语从句。',
        '第二句：{even if you cannot close that gap} 让步状语从句；[doing so] 动名词短语作主语；(to the benefit of all concerned) 作表语。'
      ],
      pitfall: 'it is not like 里的 like 不是“像”，整句是“并不是说”的固定口语结构；no matter who 与 even if 都表让步，不要与宾语从句混淆。',
      logic: '让步（even if）+ 转折（But）：承认极端跨行不可能，转向“可填补其他缺口”的务实结论。',
      pairs: [
        ['close that gap', 'fill that gap / 填补缺口'],
        ['to the benefit of all concerned', 'benefiting everyone involved'],
        ['no matter who', 'regardless of who']
      ],
      quiz: 'take … and train … 中的 and 连接的是什么？（两个并列的谓语动词原形，共用主语 you）'
    },

    "y21-r1-p4-s2": {
      trim: 'That seems to be the case (in Sweden): {when [forced to furlough 90 per cent (of their cabin staff)]}, Scandinavian Airlines decided [to start up a short retraining program] {that reskilled the laid-off workers [to support hospital staff]}. The effort was a collective one and involved other companies as well as a Swedish university.',
      trunk: 'Scandinavian Airlines decided to start up a program. / The effort was a collective one and involved other companies …',
      trunkZh: '北欧航空决定启动一个项目。/ 这项举措是集体性的，并涉及其他公司……',
      translation: '瑞典似乎就是如此：在被强制要求让 90% 的客舱乘务员停职休假时，北欧航空决定启动一个短期再培训项目，让下岗员工掌握技能去支援医院工作人员。这项举措是集体性的，除其他公司外还有一所瑞典高校参与。',
      grammar: [
        '{when forced to furlough …} 是状语从句的省略形式，完整为 when it was forced to …，主语与主句一致故省略。',
        'to furlough 为不定式作主语补足语；(of their cabin staff) 修饰 90 per cent。',
        '主句：主语 Scandinavian Airlines，谓语 decided，宾语 [to start up a short retraining program]。',
        '定语从句：{that reskilled the laid-off workers} 修饰 program，内部 [to support hospital staff] 表目的。',
        '第二句：was a collective one 与 involved other companies 并列；as well as 连接并列宾语，语义重心在前者。'
      ],
      pitfall: 'when forced to 是省略了“主语 + be”的状语从句，读时要补回 when it was forced to；as well as 连接的成分看似并列，实际强调前面的 companies。',
      logic: '例证（瑞典 / 北欧航空）：呼应上段“可以填补其他缺口”的判断。',
      pairs: [
        ['furlough', '强制休假 / 停职'],
        ['laid-off workers', 'redundant workers / 下岗员工'],
        ['as well as', 'in addition to / 以及'],
        ['start up', 'launch / set up']
      ],
      quiz: 'when forced to furlough … 补全后是什么？（when it was forced to furlough …，省略了主语 it 和 be 动词 was）'
    }
};
