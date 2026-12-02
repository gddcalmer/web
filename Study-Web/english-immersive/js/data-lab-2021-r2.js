/* ==========================================================================
   逐句手术台数据 · 2021 Reading Text 2（英国粮食自给自足）
   字段约定见 docs/精读教练规格.md 第 6 节
   ========================================================================== */

window.KAOYAN_LAB_2021 = window.KAOYAN_LAB_2021 || {};

window.KAOYAN_LAB_2021.reading2 = {
  "y21-r2-p1-s1": {
    trim: `(With the global population [predicted to hit close (to 10 billion) (by 2050)] and forecasts {that agricultural production (in some regions) will need to nearly double [to keep pace]}), food security is increasingly making headlines.`,
    trunk: `food security is making headlines.`,
    trunkZh: `粮食安全正日益成为头条新闻。`,
    hidden: `with 结构内部并列两个名词：the global population 与 forecasts；同位语从句主干 agricultural production will need to nearly double。`,
    translation: `预计到 2050 年全球人口将逼近 100 亿，同时有预测称部分地区的农业产量需几乎翻倍才能跟上需求，粮食安全正日益成为头条新闻。`,
    grammar: [
      `主句：主语 food security，谓语 is making，宾语 headlines（make headlines 为固定搭配，意为“成为新闻焦点”）。`,
      `句首 (With ...) 为 with 复合结构（独立主格），作背景状语，内部并列两个名词：the global population 与 forecasts。`,
      `[predicted to hit ...] 过去分词短语修饰 population，表被动与将来。`,
      `不定式 to hit 后的 (to 10 billion) (by 2050) 分别表程度与时间；[to keep pace] 表目的。`,
      `{that agricultural production ... will need to nearly double} 为 forecasts 的同位语从句，说明预测内容。`
    ],
    pitfall: `with 结构里并列的是两个名词（population 和 forecasts），不是一个从句；主干被三十余词的状语推到句末，读时先扫到逗号后的 food security。`,
    logic: `因果铺垫：人口增长 + 产量压力 → 粮食安全成为焦点。`,
    pairs: [
      [`hit close to 10 billion`, `approach 10 billion`],
      [`nearly double`, `almost double`],
      [`keep pace`, `keep up / 跟上`],
      [`making headlines`, `becoming big news`]
    ],
    quiz: `句首 with 结构内部并列的是哪两个名词？（the global population 与 forecasts）`
  },

  "y21-r2-p1-s2": {
    trim: `(In the UK), it has become a big talking point recently too, (for a rather particular reason): Brexit.`,
    trunk: `it has become a big talking point.`,
    trunkZh: `它已成为一个热议话题。（it 指代上文的粮食安全）`,
    translation: `在英国，这个话题近来也成了热门议题，原因颇为特殊：脱欧。`,
    grammar: [
      `(In the UK) 地点状语；it 指代上一句的 food security。`,
      `主句：主语 it，系动词 has become，表语 a big talking point。`,
      `(for a rather particular reason) 原因状语。`,
      `冒号后的 Brexit 为同位语，具体说明 reason 的内容。`
    ],
    pitfall: `冒号后的 Brexit 是 reason 的同位语，不是新句子；it 指代前文的粮食安全，不是形式主语。`,
    logic: `话题收窄：从全球议题聚焦到英国，并抛出“脱欧”这一特殊性。`,
    pairs: [
      [`talking point`, `topic of conversation / 热议话题`],
      [`a rather particular reason`, `a very specific reason`]
    ],
    quiz: `冒号后的 Brexit 在句中作什么成分？（解释 reason 的同位语）`
  },

  "y21-r2-p2-s1": {
    trim: `Brexit is seen (by some) (as an opportunity) [to reverse a recent trend] (towards the UK importing food). The country produces only about 60 per cent (of the food) {it eats}, [down (from almost three-quarters) (in the late 1980s)].`,
    trunk: `Brexit is seen as an opportunity. / The country produces 60 per cent of the food.`,
    trunkZh: `脱欧被视为一个机会。/ 英国生产所消费食物的 60%。`,
    translation: `一些人把脱欧看作扭转英国进口食品这一近期趋势的契机。英国只生产自己所消费食物的约 60%，而 20 世纪 80 年代末这一比例还接近四分之三。`,
    grammar: [
      `被动语态：is seen (by some) (as ...)，as 短语作主语补足语。`,
      `[to reverse a recent trend] 不定式作 opportunity 的后置定语。`,
      `(towards the UK importing food) 修饰 trend，其中 the UK importing food 为动名词复合结构（名词 + doing）。`,
      `第二句：{it eats} 为省略关系词的定语从句，修饰 the food。`,
      `[down from ...] 形容词性短语作补充说明，交代比例的变化方向。`
    ],
    pitfall: `towards 后接的是“名词 + 动名词”的复合结构，不是从句；down from 是补充说明，不是谓语。`,
    logic: `观点 + 数据：脱欧派视其为机会，数据佐证进口依赖之深。`,
    pairs: [
      [`reverse a trend`, `turn around a trend`],
      [`self-sufficiency`, `自给自足`],
      [`down from`, `低于（此前水平）`]
    ],
    quiz: `towards 后面的 the UK importing food 是什么结构？（动名词复合结构，不是从句）`
  },

  "y21-r2-p2-s2": {
    trim: `A move (back to self-sufficiency), the argument goes, would boost the farming industry, political sovereignty and even the nation's health. Sounds great – but how feasible is this vision?`,
    trunk: `A move would boost the industry, sovereignty and health.`,
    trunkZh: `这一转变将提振农业、主权与健康。`,
    translation: `这种论调认为，回归自给自足将提振农业、增强政治主权，甚至改善国民健康。听起来很美妙——但这一构想究竟有多可行？`,
    grammar: [
      `主语 A move + (back to self-sufficiency) 后置修饰。`,
      `the argument goes 为插入语，意为“这种论调认为”，不影响主句结构。`,
      `谓语 would boost 后接三个并列宾语：the farming industry / political sovereignty / the nation's health。`,
      `第二句 Sounds great 省略主语 it，为口语表达；but 引出疑问句，how feasible 作表语前置。`
    ],
    pitfall: `the argument goes 是插入语，不是主句谓语；Sounds great 省略了 it，属口语省略而非病句。`,
    logic: `先让步（承认好处）再转折（but 质疑可行性），作者态度由中立转向质疑。`,
    pairs: [
      [`self-sufficiency`, `自给自足`],
      [`boost`, `promote / 提振`],
      [`feasible`, `workable / 可行的`],
      [`vision`, `构想 / 愿景`]
    ],
    quiz: `the argument goes 在句中作什么成分？（插入语，表示“这种论调认为”）`
  },

  "y21-r2-p3-s1": {
    trim: `(According to a report) (on UK food production) (from the University of Leeds, UK), 85 per cent (of the country's total land area) is associated (with meat and dairy production). That supplies 80 per cent (of {what is consumed}), so even [covering the whole country (in livestock farms)] would not allow us [to cover all our meat and dairy needs].`,
    trunk: `85 per cent is associated with production. / That supplies 80 per cent, so covering ... would not allow us to cover needs.`,
    trunkZh: `85% 的土地与肉奶生产相关。/ 它只供应 80%，所以即便全部改牧场也满足不了需求。`,
    translation: `根据利兹大学一份关于英国食品生产的报告，英国全部土地面积的 85% 都与肉类和乳制品生产相关。而这些土地只供应了消费量的 80%，因此即便把全国都变成牧场，也无法满足我们对肉奶的全部需求。`,
    grammar: [
      `(According to ...) 状语，内部 (on ...) (from ...) 层层修饰 report。`,
      `主句一：主语 85 per cent (of the land area)，谓语 is associated，(with ...) 为搭配状语。`,
      `主句二：That 指代上句的“85% 土地”，supplies 的宾语是 80 per cent (of what is consumed)。`,
      `{what is consumed} 为介词 of 的宾语从句，what = the things that。`,
      `so 引出结果；[covering the whole country in livestock farms] 动名词短语作主语；[to cover all our needs] 不定式作 allow 的宾语补足语。`
    ],
    pitfall: `what is consumed 是 of 的宾语从句而非定语从句；allow us to cover 中 to cover 是宾补，不要读成目的状语。`,
    logic: `数据递进 + 因果（so）：土地利用率低 → 即便极端也无法自给。`,
    pairs: [
      [`is associated with`, `is linked to / 与……相关`],
      [`livestock farms`, `畜牧场`],
      [`cover needs`, `meet needs / 满足需求`]
    ],
    quiz: `what is consumed 在句中作什么？（介词 of 的宾语从句，what = the things that）`
  },

  "y21-r2-p4-s1": {
    trim: `There are many caveats (to those figures), but they are still grave. [To become much more self-sufficient], the UK would need [to drastically reduce its consumption (of animal foods)], and probably also [farm more intensively] – [meaning fewer green fields, and more factory-style production].`,
    trunk: `There are caveats, but they are still grave. / the UK would need to reduce consumption and farm more intensively.`,
    trunkZh: `数据有保留，但依然严峻。/ 英国需要减少消费并更集约化耕作。`,
    translation: `这些数据虽有不少限定条件，但依然触目惊心。要想大幅提高自给率，英国就必须大幅减少动物性食品的消费，很可能还要更集约化地耕作——这意味着绿地减少、工厂化生产增多。`,
    grammar: [
      `There be 句型 + (to those figures) 修饰 caveats；but 转折，they 指 figures，grave 作表语。`,
      `[To become ...] 不定式作目的状语。`,
      `谓语 would need 后接两个并列不定式：[to reduce ...] and [(to) farm ...]，第二个 to 省略。`,
      `[meaning ...] 现在分词作结果/解释状语，破折号后补充说明集约化的代价。`
    ],
    pitfall: `need 后的第二个不定式省略了 to；meaning 的逻辑主语是“更集约化耕作”这件事，不是 the UK。`,
    logic: `转折（but）+ 推进：数据有保留但仍严峻 → 自给的代价明确。`,
    pairs: [
      [`caveats`, `qualifications / 限定条件`],
      [`grave`, `serious / 严峻`],
      [`intensively`, `集约化地`],
      [`factory-style production`, `工厂化生产`]
    ],
    quiz: `meaning fewer green fields 的逻辑主语是什么？（前面“更集约化耕作”这一整件事）`
  },

  "y21-r2-p5-s1": {
    trim: `But [switching (to a mainly plant-based diet)] would not help. There is a good reason {why the UK is dominated (by animal husbandry)}: most (of its terrain) does not have the right soil or climate [to grow crops (on a commercial basis)].`,
    trunk: `switching to a diet would not help. / most of its terrain does not have the right soil or climate.`,
    trunkZh: `改吃植物性饮食也无济于事。/ 大部分地形没有合适的土壤或气候。`,
    translation: `但改吃以植物为主的饮食也无济于事。英国以畜牧业为主是有充分理由的：其大部分地形既没有合适的土壤，也没有合适的气候来进行商业化作物种植。`,
    grammar: [
      `[switching to ...] 动名词短语作主语，wouldn't help 为谓语。`,
      `There is a good reason {why ...}：why 引导定语从句修饰 reason。`,
      `(by animal husbandry) 为被动结构中的施动者。`,
      `冒号后解释 reason；主语 most (of its terrain)，谓语 does not have，宾语 the right soil or climate。`,
      `[to grow crops (on a commercial basis)] 不定式作后置定语，修饰 soil or climate。`
    ],
    pitfall: `why 从句修饰的是 reason（定语从句），不是同位语从句；to grow crops 修饰 soil or climate，不是目的状语。`,
    logic: `转折（But）+ 因果解释：植物性饮食同样行不通，瓶颈在自然条件。`,
    pairs: [
      [`plant-based diet`, `以植物为主的饮食`],
      [`animal husbandry`, `livestock farming / 畜牧业`],
      [`on a commercial basis`, `商业化地`]
    ],
    quiz: `why 引导的从句修饰哪个词？（reason，作定语从句）`
  },

  "y21-r2-p5-s2": {
    trim: `Just 25 per cent (of the country's land) is suitable (for crop-growing), most (of which) is already occupied (by arable fields). {Even if we converted all the suitable land (to fields of fruit and veg)} – {which would involve [taking out all the nature reserves] and [removing thousands (of people) (from their homes)]} – we would achieve only a 30 per cent boost (in crop production).`,
    trunk: `25 per cent is suitable, most of which is occupied. / we would achieve only a 30 per cent boost.`,
    trunkZh: `25% 土地适宜，其中大部分已被占用。/ 我们只能提高 30%。`,
    translation: `全国只有 25% 的土地适合种植作物，而其中大部分已被耕地占用。即便把所有适宜的土地都改成蔬果田——这需要取消所有自然保护区、让数千人搬离家园——作物产量也只能提高 30%。`,
    grammar: [
      `most of which 引导非限制性定语从句，which 指代 25 per cent of the land。`,
      `{Even if ...} 让步状语从句；(to fields of fruit and veg) 作宾语补足语（convert A to B）。`,
      `破折号中的 {which would involve ...} 为非限制性定语从句，which 指代“全部改种”这件事。`,
      `[taking out ...] 与 [removing ...] 并列作 involve 的宾语。`,
      `主句：we would achieve only a 30 per cent boost (in crop production)。`
    ],
    pitfall: `第二个 which 指代的是“把所有土地改种”这件事，不是某个名词；even if 从句与主句之间被插入语隔开，读时先跳过破折号内容。`,
    logic: `让步（Even if）+ 极限推演：即便最极端，产量也只增 30%。`,
    pairs: [
      [`arable fields`, `耕地`],
      [`nature reserves`, `自然保护区`],
      [`boost`, `increase / 提升`]
    ],
    quiz: `破折号里 which would involve 的 which 指代什么？（“把所有适宜土地改种蔬果”这件事）`
  },

  "y21-r2-p6-s1": {
    trim: `Just 23 per cent (of the fruit and vegetables) [consumed (in the UK)] are currently home-grown, so even (with the most extreme measures) we could meet only 30 per cent (of our fresh produce needs).`,
    trunk: `23 per cent are home-grown, so we could meet only 30 per cent.`,
    trunkZh: `23% 是本土种植，所以我们只能满足 30%。`,
    translation: `目前英国消费的蔬果中只有 23% 是本土种植的，所以即便采取最极端的措施，我们也只能满足 30% 的新鲜农产品需求。`,
    grammar: [
      `主语 Just 23 per cent (of the fruit and vegetables)，[consumed in the UK] 过去分词后置修饰 fruit and vegetables。`,
      `谓语 are home-grown（复合形容词作表语）。`,
      `so 引出结果分句；(even with the most extreme measures) 为让步状语。`,
      `meet only 30 per cent (of our fresh produce needs)：of 短语修饰比例。`
    ],
    pitfall: `consumed in the UK 修饰的是蔬果，不是 23 per cent；home-grown 是复合形容词，不是被动语态。`,
    logic: `因果（so）+ 让步（even with）：本土供给极低，极限也只能到 30%。`,
    pairs: [
      [`home-grown`, `locally produced`],
      [`fresh produce`, `新鲜农产品`],
      [`extreme measures`, `极端措施`]
    ],
    quiz: `consumed in the UK 修饰的是哪个成分？（the fruit and vegetables，而不是 23 per cent）`
  },

  "y21-r2-p6-s2": {
    trim: `That is before {we look (for the space) [to grow the grains, sugars, seeds and oils] {that provide us (with the vast bulk) (of our current calorie intake)}}.`,
    trunk: `That is before we look for the space.`,
    trunkZh: `而这还没算上我们要去找地（种这些作物）。`,
    translation: `而这还没有算上要去找地方种植谷物、糖料、种子和油料作物——它们提供了我们目前绝大部分的热量摄入。`,
    grammar: [
      `That 指代上句“只能满足 30%”这件事；is before ... 表“还没到那一步”。`,
      `{we look for the space ...} 为 before 引导的从句。`,
      `[to grow the grains ...] 不定式作 space 的后置定语。`,
      `{that provide us with ...} 定语从句修饰四类作物；provide sb with sth 结构。`,
      `(of our current calorie intake) 修饰 the vast bulk。`
    ],
    pitfall: `before 在此不是时间点先后，而是“还没算上”的递进；that provide 修饰四类作物，不是 space。`,
    logic: `递进补充：连主食热量都还没算，缺口更大。`,
    pairs: [
      [`the vast bulk of`, `绝大部分`],
      [`calorie intake`, `热量摄入`],
      [`before we look for`, `还没算上`]
    ],
    quiz: `that provide us with ... 的先行词是什么？（the grains, sugars, seeds and oils 四类作物）`
  }
};
