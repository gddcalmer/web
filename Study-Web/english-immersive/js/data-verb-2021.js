/* ==========================================================================
   动词方向分析数据（角色：考研英语二阅读教练 · 判方向 + 预测正确项）
   六项输出：断句 / 红词 / 蓝词 / 方向读数 / 10 字复述 / 反方向陷阱
   字段约定见 js/coach-spec.js 中的 VERB_ROLE
   ========================================================================== */

window.KAOYAN_VERB_2021 = window.KAOYAN_VERB_2021 || {};

window.KAOYAN_VERB_2021.reading1 = {
  "y21-r1-p1-s1": {
    clauses: [
      `主句：Reskilling is something`,
      `定语从句：that sounds like a buzzword but is actually a requirement`,
      `条件状语从句：if we plan to have a future`,
      `非谓语（不定式）：to have a future（作 plan 的宾语）`,
      `定语从句：where a lot of would-be workers do not get left behind`
    ],
    verbs: [
      { chunk: `is`, gloss: `是（判定归类）`, dir: `flat` },
      { chunk: `sounds like`, gloss: `听起来像（表面印象）`, dir: `flat` },
      { chunk: `is a requirement`, gloss: `是刚性要求（对主体形成约束）`, dir: `in` },
      { chunk: `plan to have`, gloss: `计划拥有（意图）`, dir: `flat` },
      { chunk: `get left behind`, gloss: `被落下、掉队（被人甩出队伍）`, dir: `out` }
    ],
    connectors: [
      { word: `but`, judge: `取前舍后：听上去像时髦词是让步，真判断在后半` },
      { word: `if`, judge: `钉范围：只在"想让人不掉队"这个前提下成立` },
      { word: `where`, judge: `钉范围：限定未来是什么样子的未来` }
    ],
    reading: `Reskilling 对 劳动者 提出硬性要求，方向正（作者肯定再培训的必要性）`,
    predict: `若出题，正确项必是"再培训是刚需、不是空话"方向`,
    gist10: `再培训不是空话是刚需`,
    traps: [
      { type: `正反颠倒`, text: `再培训只是个时髦词，没有实际必要`, by: `but 后的 is actually a requirement` },
      { type: `过度推断`, text: `不参加再培训的人一定会失业`, by: `do not get left behind（只说不掉队，未断言必失业）` },
      { type: `偷换概念`, text: `再培训能解决所有就业问题`, by: `a requirement（只限定为一项要求，未夸大成万能）` }
    ]
  },

  "y21-r1-p1-s2": {
    clauses: [
      `主句：We know (that) …`,
      `宾语从句：we are moving into a period`,
      `定语从句：where the jobs in demand will change rapidly`,
      `定语从句：that remain`,
      `倒装（部分倒装）：as will the requirements …（省略 change rapidly）`
    ],
    verbs: [
      { chunk: `know`, gloss: `知道（判断）`, dir: `flat` },
      { chunk: `are moving into`, gloss: `正进入（阶段推移）`, dir: `flat` },
      { chunk: `will change`, gloss: `将会变化`, dir: `flat` },
      { chunk: `will (change)`, gloss: `同样也会变（as will 中的省略）`, dir: `flat` },
      { chunk: `remain`, gloss: `保留下来`, dir: `flat` }
    ],
    connectors: [
      { word: `as will`, judge: `比较基准 + 递进：后者与前者同向变化` },
      { word: `where`, judge: `钉范围：限定"时期"的具体特征` },
      { word: `and`, judge: `并列：两句共用同一谓语方向` }
    ],
    reading: `岗位需求 对 技能要求 同步施压，方向中性偏正（变化不可避免）`,
    predict: `若出题，正确项必是"需求与要求一起快速变化"方向`,
    gist10: `岗位与要求都在快变`,
    traps: [
      { type: `偷换概念`, text: `只有热门岗位的要求会变`, by: `as will the requirements of the jobs that remain` },
      { type: `过度推断`, text: `现有岗位都会消失`, by: `will change（只讲变化，未讲消失）` },
      { type: `字面含义`, text: `因为要求会变，所以岗位会变`, by: `as will 是"同样也会"，不是因果关系` }
    ]
  },

  "y21-r1-p1-s3": {
    clauses: [
      `主句：Research finds that …`,
      `宾语从句：42 per cent of the "core skills" will change by 2022`,
      `非谓语（过去分词）：detailed in the Harvard Business Review（修饰 Research）`,
      `宾语从句（what 引导）：what the changes will be（作 imagine 的宾语）`,
      `主句二：That is a very short timeline, so we can only imagine …`
    ],
    verbs: [
      { chunk: `finds`, gloss: `研究发现（给出证据）`, dir: `flat` },
      { chunk: `will change`, gloss: `将会变化`, dir: `flat` },
      { chunk: `is`, gloss: `是（判定）`, dir: `flat` },
      { chunk: `can only imagine`, gloss: `只能想象（能力受限）`, dir: `in` }
    ],
    connectors: [
      { word: `so`, judge: `因果：前因（42% 要变）→ 后果（时间太短）` },
      { word: `only`, judge: `钉范围：把判断收窄到"只能想象"` },
      { word: `by 2022`, judge: `钉范围：变化的截止时间点` }
    ],
    reading: `技能 对 岗位 发生 42% 的更替，方向正（变化确定且紧迫）`,
    predict: `若出题，正确项必是"技能更新规模大、时间紧"方向`,
    gist10: `四成核心技能要变`,
    traps: [
      { type: `偷换概念`, text: `42% 的岗位将消失`, by: `of the "core skills"（是技能不是岗位）` },
      { type: `过度推断`, text: `2022 年之后就不再变化`, by: `by 2022 只是时间点，未说停止` },
      { type: `无中生有`, text: `研究列出了具体的新技能清单`, by: `can only imagine what the changes will be` }
    ]
  },

  "y21-r1-p2-s1": {
    clauses: [
      `主句：The question is a thorny one`,
      `宾语从句（介词 of 后）：who should pay for reskilling`,
      `主句二：the temptation is always to let go … and replace …`,
      `非谓语（不定式）：to let go of … / (to) replace …（作表语）`,
      `定语从句：whose skills are no longer in demand`,
      `定语从句：whose skills are（省略 in demand）`
    ],
    verbs: [
      { chunk: `should pay`, gloss: `该付钱（向谁收成本）`, dir: `in` },
      { chunk: `is`, gloss: `是（判定棘手）`, dir: `flat` },
      { chunk: `let go of`, gloss: `解雇、放手（把人推出门外）`, dir: `out` },
      { chunk: `replace them with those`, gloss: `用新人替换（把人换进来）`, dir: `in` }
    ],
    connectors: [
      { word: `For individual companies`, judge: `钉范围：限定企业视角，不代表全社会` },
      { word: `no longer`, judge: `钉范围：技能已不被需要` },
      { word: `and`, judge: `并列：解雇与替换是同一套动作` }
    ],
    reading: `企业 对 员工 解雇并换人，方向往外（把成本甩给社会）`,
    predict: `若出题，正确项必是"企业倾向换人而非培训"方向`,
    gist10: `企业宁可换人不愿培训`,
    traps: [
      { type: `正反颠倒`, text: `企业普遍愿意为培训买单`, by: `let go of … and replace` },
      { type: `以偏概全`, text: `所有公司都这么干`, by: `the temptation（倾向而已，且下句有反例）` },
      { type: `答非所问`, text: `文章回答了"该由谁付钱"`, by: `a thorny one（只说棘手，未给答案）` }
    ]
  },

  "y21-r1-p2-s2": {
    clauses: [
      `主句：AT&T is given as the gold standard`,
      `定语从句：who decided to do … rather than go with …`,
      `非谓语（不定式）：to do a massive reskilling program / (to) go with a strategy`,
      `非谓语（现在分词）：retraining 18,000 employees（结果状语）`,
      `主句二：other companies had pledged to create their own plans`
    ],
    verbs: [
      { chunk: `is given as`, gloss: `被当作（被列为典范）`, dir: `flat` },
      { chunk: `decided`, gloss: `决定`, dir: `flat` },
      { chunk: `do a program`, gloss: `实施项目（投入资源）`, dir: `out` },
      { chunk: `go with`, gloss: `采取（某种策略）`, dir: `flat` },
      { chunk: `retraining`, gloss: `再培训（往人身上投资）`, dir: `in` },
      { chunk: `had pledged`, gloss: `曾承诺（给出承诺）`, dir: `out` }
    ],
    connectors: [
      { word: `rather than`, judge: `取前舍后：要 do，不要 go with` },
      { word: `including`, judge: `举例：亚马逊、迪士尼只是例子` },
      { word: `also`, judge: `递进：不止 AT&T 一家` }
    ],
    reading: `AT&T 对 员工 投入再培训而非解雇，方向正（把钱花在人身上）`,
    predict: `若出题，正确项必是"确有企业主动培训员工"方向`,
    gist10: `有企业选择培训非换人`,
    traps: [
      { type: `偷换概念`, text: `AT&T 是因疫情才做培训`, by: `Prepandemic（疫情之前就已承诺）` },
      { type: `正反颠倒`, text: `AT&T 采用 fire-and-hire 策略`, by: `rather than` },
      { type: `以偏概全`, text: `所有大公司都效仿 AT&T`, by: `often given as the gold standard（是个例典范）` }
    ]
  },

  "y21-r1-p2-s3": {
    clauses: [
      `时间状语从句：When the skills mismatch is in the broader economy`,
      `主句：the focus usually turns to government`,
      `非谓语（不定式）：to handle`,
      `主句二：Efforts have been languid, and have given us a situation`,
      `定语从句：where we frequently hear of employers begging for workers`,
      `非谓语（现在分词）：begging for workers（宾补）`,
      `定语从句：where unemployment is high`
    ],
    verbs: [
      { chunk: `is`, gloss: `存在（错配）`, dir: `flat` },
      { chunk: `turns to`, gloss: `转向（把责任交出去）`, dir: `out` },
      { chunk: `have been`, gloss: `一直是（评价状态）`, dir: `flat` },
      { chunk: `have given us`, gloss: `造成（产生某种局面）`, dir: `out` },
      { chunk: `hear of`, gloss: `听说`, dir: `flat` },
      { chunk: `begging for`, gloss: `苦苦求（向人讨要）`, dir: `in` }
    ],
    connectors: [
      { word: `though`, judge: `让步只取主句：转折落在"焦点转向政府"` },
      { word: `at best`, judge: `钉范围：给出贬义上限——充其量只是迟缓` },
      { word: `even`, judge: `递进：连失业高的地方也在招不到人` },
      { word: `where`, judge: `钉范围：限定时期与地区` }
    ],
    reading: `政策 对 技能错配 束手无策，方向反（措施迟缓、局面反常）`,
    predict: `若出题，正确项必是"政府举措乏力"方向`,
    gist10: `政府应对技能错配乏力`,
    traps: [
      { type: `正反颠倒`, text: `加拿大等地的举措已见成效`, by: `languid at best` },
      { type: `无中生有`, text: `只有加拿大应对失败`, by: `and elsewhere` },
      { type: `过度推断`, text: `失业率高就必然招不到人`, by: `even at times…（讲的是反常并存，不是必然因果）` }
    ]
  },

  "y21-r1-p3-s1": {
    clauses: [
      `主句：unemployment is very high indeed`,
      `介词短语状语：(With the pandemic) (In February) (at 3.5 per cent and 5.5 per cent respectively) (in Canada and the United States)`,
      `主句二：worker shortages were everywhere`
    ],
    verbs: [
      { chunk: `is`, gloss: `是（程度判断）`, dir: `flat` },
      { chunk: `were at`, gloss: `处于（低位）`, dir: `flat` },
      { chunk: `were`, gloss: `到处都是`, dir: `flat` }
    ],
    connectors: [
      { word: `With`, judge: `伴随/起因：钉住"疫情"这个背景` },
      { word: `respectively`, judge: `一一对应：3.5% 对加拿大、5.5% 对美国` },
      { word: `and`, judge: `并列：失业与用工荒同时存在` }
    ],
    reading: `疫情 对 失业率 推高，方向正（数值上行）`,
    predict: `若出题，正确项必是"疫情使失业率大幅上升"方向`,
    gist10: `疫情把失业率推高`,
    traps: [
      { type: `正反颠倒`, text: `疫情前失业率就已经很高`, by: `were at generational lows` },
      { type: `偷换概念`, text: `3.5% 对应的是美国`, by: `respectively 的对应顺序` },
      { type: `以偏概全`, text: `两国失业率完全相同`, by: `3.5 与 5.5 两个不同数字` }
    ]
  },

  "y21-r1-p3-s2": {
    clauses: [
      `主句：those rates had spiked up to 13.3 and 13.7 per cent`,
      `让步状语从句：although many worker shortages had disappeared`,
      `主句二：not all had done so`,
      `非谓语（不定式）：to take an obvious example（插入语）`,
      `宾语从句：that there were still clear shortages`
    ],
    verbs: [
      { chunk: `had spiked up`, gloss: `飙升至（数值冲高）`, dir: `out` },
      { chunk: `had disappeared`, gloss: `消失（短缺被消除）`, dir: `out` },
      { chunk: `had done so`, gloss: `也是如此（替代 disappeared）`, dir: `flat` },
      { chunk: `meant`, gloss: `意味着`, dir: `flat` },
      { chunk: `were`, gloss: `存在（仍有短缺）`, dir: `flat` }
    ],
    connectors: [
      { word: `As of`, judge: `钉范围：截至 5 月这个时间点` },
      { word: `although`, judge: `让步只取主句：主句 not all 才是重点` },
      { word: `not all`, judge: `部分否定：并非全部，不是全都不` },
      { word: `to take an obvious example`, judge: `举例：医疗只是例证之一` }
    ],
    reading: `短缺 对 医疗系统 仍未解除，方向反（好转不彻底）`,
    predict: `若出题，正确项必是"部分短缺依然存在"方向`,
    gist10: `短缺缓解但未清零`,
    traps: [
      { type: `正反颠倒`, text: `用工短缺已全部消失`, by: `not all had done so` },
      { type: `以偏概全`, text: `只有医疗行业还缺人`, by: `to take an obvious example` },
      { type: `偷换概念`, text: `13.3% 是医疗行业的失业率`, by: `those rates（指两国整体失业率）` }
    ]
  },

  "y21-r1-p4-s1": {
    clauses: [
      `主句：it is not like …`,
      `宾语从句：you can take an unemployed waiter and train him …`,
      `非谓语（不定式）：to be a doctor（宾补）`,
      `让步状语从句：no matter who pays for it`,
      `让步状语从句：even if you cannot close that gap`,
      `主句二：maybe you can close others, and doing so would be to the benefit …`,
      `非谓语（动名词）：doing so（作主语）`
    ],
    verbs: [
      { chunk: `is not like`, gloss: `并不是说（否定判断）`, dir: `flat` },
      { chunk: `take … and train`, gloss: `拿来并培训（把人收进来培养）`, dir: `in` },
      { chunk: `pays`, gloss: `付钱（掏钱）`, dir: `out` },
      { chunk: `can close`, gloss: `能填补（把缺口合上）`, dir: `in` },
      { chunk: `would be`, gloss: `将是（结果判断）`, dir: `flat` }
    ],
    connectors: [
      { word: `not like`, judge: `否定判断：钉住"并不是说"` },
      { word: `no matter who`, judge: `让步：无论谁付钱都一样` },
      { word: `But`, judge: `取前舍后：前半否定，后半才是主张` },
      { word: `even if`, judge: `让步只取主句：填不上大缺口，仍可填其他` }
    ],
    reading: `培训 对 跨行大缺口 无效，对 其他缺口 有效，方向正（务实可补）`,
    predict: `若出题，正确项必是"可先填补其他可行缺口"方向`,
    gist10: `大缺口补不上就补小的`,
    traps: [
      { type: `过度推断`, text: `任何再培训都毫无意义`, by: `But … maybe you can close others` },
      { type: `正反颠倒`, text: `几周就能把服务员培养成医生`, by: `it is not like` },
      { type: `答非所问`, text: `文章在讨论该由谁付培训费`, by: `no matter who pays（明确说与谁付无关）` }
    ]
  },

  "y21-r1-p4-s2": {
    clauses: [
      `主句：That seems to be the case`,
      `状语从句（省略）：when forced to furlough …（= when it was forced to …）`,
      `非谓语（不定式）：to furlough（宾补）/ to start up（宾语）/ to support（目的）`,
      `定语从句：that reskilled the laid-off workers`,
      `主句二：The effort was a collective one and involved other companies`
    ],
    verbs: [
      { chunk: `seems`, gloss: `似乎是（判断）`, dir: `flat` },
      { chunk: `forced`, gloss: `被迫（受压）`, dir: `in` },
      { chunk: `furlough`, gloss: `停职休假（把人推出岗位）`, dir: `out` },
      { chunk: `start up`, gloss: `启动（投入资源）`, dir: `out` },
      { chunk: `reskilled`, gloss: `再培训（把人重新培养）`, dir: `in` },
      { chunk: `support`, gloss: `支援（向医院输出人力）`, dir: `out` },
      { chunk: `involved`, gloss: `涉及（把多方纳进来）`, dir: `in` }
    ],
    connectors: [
      { word: `when`, judge: `钉范围：在被迫裁员的处境下` },
      { word: `as well as`, judge: `并列补充：重心在前的 companies` },
      { word: `and`, judge: `并列：两件事同时成立` }
    ],
    reading: `北欧航空 对 下岗乘务员 再培训并输出到医院，方向正（人力跨行业再配置）`,
    predict: `若出题，正确项必是"企业把冗余人力转训到缺人行业"方向`,
    gist10: `航司把空乘培训成护工`,
    traps: [
      { type: `偷换概念`, text: `培训完全由瑞典政府主导`, by: `a collective one … involved other companies` },
      { type: `过度推断`, text: `空乘全部转行做医护`, by: `90 per cent 之外的 support hospital staff（协助而非转行）` },
      { type: `无中生有`, text: `培训持续了数月之久`, by: `a short retraining program` }
    ]
  }
};
