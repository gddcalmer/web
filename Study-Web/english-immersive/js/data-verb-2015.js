/* 2015 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2015 = window.KAOYAN_VERB_2015 || {};

window.KAOYAN_VERB_2015.reading1 = {
  "y2015-r1-p1-s1": {
    "clauses": [
      "主句：A new study suggests that …",
      "宾语从句：people are actually more stressed at home than at work",
      "插入状语（介词短语）：contrary to most surveys",
      "比较结构：more stressed … than (they are stressed) at work"
    ],
    "verbs": [
      {
        "chunk": "suggests",
        "gloss": "表明、显示（抛出结论）",
        "dir": "flat"
      },
      {
        "chunk": "are stressed",
        "gloss": "处于压力之下（状态）",
        "dir": "flat"
      },
      {
        "chunk": "more stressed … than",
        "gloss": "比……压力更大（比较）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "contrary to",
        "judge": "取前舍后：舍掉多数调查的旧结论，重心落在新研究的相反发现"
      },
      {
        "word": "actually",
        "judge": "钉范围：把判断钉在「真实情况」，用以纠正普遍印象"
      },
      {
        "word": "than",
        "judge": "比较基准：以 at work 作为压力的参照点"
      }
    ],
    "reading": "新研究 对 家庭与职场 做了压力比较，方向反（推翻「家里更放松」的常识）",
    "predict": "若出题，正确项必是「家里压力大于职场」方向",
    "gist10": "家里压力反而更大",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "多数调查发现家里压力更大",
        "by": "contrary to most surveys（多数调查的结论正好相反）"
      },
      {
        "type": "偷换概念",
        "text": "新研究测的是职场压力",
        "by": "more stressed at home than at work（比较重心在 home）"
      },
      {
        "type": "无中生有",
        "text": "研究发现压力会损害健康",
        "by": "原句只到 more stressed，未提健康后果"
      }
    ]
  },
  "y2015-r1-p1-s2": {
    "clauses": [
      "主句：Researchers measured … and found …",
      "定语从句：which is stress marker",
      "时间状语从句：while they were at work / while they were at home",
      "名词性从句：what is supposed to be a place of refuge（作 at 的宾语）",
      "被动结构：is supposed to be"
    ],
    "verbs": [
      {
        "chunk": "measured",
        "gloss": "测量（取样读数）",
        "dir": "flat"
      },
      {
        "chunk": "found",
        "gloss": "发现（得出结论）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（判定身份）",
        "dir": "flat"
      },
      {
        "chunk": "is supposed to be",
        "gloss": "本应是（名义上的定位）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "while … and while",
        "judge": "比较基准：两个时间场景并列对照"
      },
      {
        "word": "and",
        "judge": "并列：measured 与 found 同属 Researchers 的动作"
      },
      {
        "word": "at what is supposed to be",
        "judge": "取前舍后：名义上的避风港让位于实测的高数值"
      }
    ],
    "reading": "研究者 对 受试者 测出「在家皮质醇更高」，方向反（家庭并非减压地）",
    "predict": "若出题，正确项必是「在家时压力指标更高」方向",
    "gist10": "在家皮质醇反而更高",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "家确实是最有效的避风港",
        "by": "is supposed to be（只是「本应」，实测相反）"
      },
      {
        "type": "偷换概念",
        "text": "研究测的是人的情绪感受",
        "by": "cortisol … stress marker（测的是激素）"
      },
      {
        "type": "过度推断",
        "text": "在家工作一定会致病",
        "by": "found it higher（只说更高，未断言疾病）"
      }
    ]
  },
  "y2015-r1-p2-s1": {
    "clauses": [
      "主句（引语）：we found that …",
      "宾语从句：women as well as men have lower levels of stress",
      "非谓语（现在分词）：Further contradicting conventional wisdom（作状语）",
      "引述倒装：writes one of the researchers",
      "比较结构：lower … at work than at home"
    ],
    "verbs": [
      {
        "chunk": "contradicting",
        "gloss": "反驳、与……相悖",
        "dir": "flat"
      },
      {
        "chunk": "found",
        "gloss": "发现（给出结论）",
        "dir": "flat"
      },
      {
        "chunk": "have lower levels",
        "gloss": "处于更低水平",
        "dir": "flat"
      },
      {
        "chunk": "writes",
        "gloss": "写道（引述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Further",
        "judge": "递进：在上文反常识之上再加一层"
      },
      {
        "word": "as well as",
        "judge": "递进：男女一并纳入，重心在前项 women"
      },
      {
        "word": "than",
        "judge": "比较基准：以 at home 为对照"
      }
    ],
    "reading": "研究 对 两性 得出「职场压力更低」，方向正（支持职场减负的一面）",
    "predict": "若出题，正确项必是「男女都是职场压力低于家庭」方向",
    "gist10": "男女都是职场更轻松",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "女性在家比在职场轻松",
        "by": "lower levels of stress at work than at home"
      },
      {
        "type": "偷换概念",
        "text": "只有女性压力更低",
        "by": "women as well as men（男女都包含）"
      },
      {
        "type": "答非所问",
        "text": "研究解释了压力差异的成因",
        "by": "原句只报告 found 的结果，成因在 P3"
      }
    ]
  },
  "y2015-r1-p2-s2": {
    "clauses": [
      "主句一：women say (that) …",
      "宾语从句：they feel better at work",
      "插入主谓：she notes",
      "强调句：It is men … who report …",
      "非谓语（动名词）：being happier at home than at work（作 report 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "feel better",
        "gloss": "感觉更好（主观感受）",
        "dir": "flat"
      },
      {
        "chunk": "say",
        "gloss": "说（转述）",
        "dir": "flat"
      },
      {
        "chunk": "notes",
        "gloss": "指出（补充出处）",
        "dir": "flat"
      },
      {
        "chunk": "report being happier",
        "gloss": "自称更快乐（报告状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In fact",
        "judge": "递进：用事实进一步加码"
      },
      {
        "word": "even",
        "judge": "递进：程度超出预期，女性主动说职场更好"
      },
      {
        "word": "not women",
        "judge": "取前舍后：肯定 men，舍掉 women"
      }
    ],
    "reading": "女性 对 自身感受 说职场更好；男性 对 家庭 报告更快乐，方向正（各得其所）",
    "predict": "若出题，正确项必是「男性在家更快乐、女性在职更快乐」方向",
    "gist10": "男人在家才更快乐",
    "traps": [
      {
        "type": "偷换概念",
        "text": "女性在家更快乐",
        "by": "It is men, not women"
      },
      {
        "type": "正反颠倒",
        "text": "男女都认为职场更快乐",
        "by": "men … happier at home（男性是例外）"
      },
      {
        "type": "过度推断",
        "text": "男性在家完全没有压力",
        "by": "happier（只说更快乐，未说无压力）"
      }
    ]
  },
  "y2015-r1-p2-s3": {
    "clauses": [
      "主句：Another surprise is that …",
      "表语从句：the findings hold true …",
      "省略并列：and (those) without (children)",
      "补充状语：but more so for nonparents"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "hold true",
        "gloss": "成立、站得住",
        "dir": "flat"
      },
      {
        "chunk": "more so",
        "gloss": "更是如此（代 hold true，程度更高）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：普遍成立让位于「无子女者更明显」"
      },
      {
        "word": "both … and",
        "judge": "并列：有子女与无子女两类都被纳入"
      },
      {
        "word": "more",
        "judge": "比较基准：nonparents 与 parents 相比程度更高"
      }
    ],
    "reading": "结论 对 两类人群 均成立，方向中性（无子女者差异更显著）",
    "predict": "若出题，正确项必是「有无子女都成立、无子女者更明显」方向",
    "gist10": "无子女者压力差更大",
    "traps": [
      {
        "type": "以偏概全",
        "text": "结论只适用于无子女者",
        "by": "hold true for both those with children and without"
      },
      {
        "type": "正反颠倒",
        "text": "有子女者差异更明显",
        "by": "more so for nonparents"
      },
      {
        "type": "字面含义",
        "text": "more so 表示「因此更加」",
        "by": "so 代指 hold true，是程度比较而非因果"
      }
    ]
  },
  "y2015-r1-p2-s4": {
    "clauses": [
      "主句：This is why …",
      "表语从句：people have better health",
      "定语从句：who work outside the home"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "have",
        "gloss": "拥有（身体状况）",
        "dir": "flat"
      },
      {
        "chunk": "work",
        "gloss": "工作（在外谋职）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "why",
        "judge": "因果：把上文现象与健康结果连成因果"
      },
      {
        "word": "better",
        "judge": "比较基准：与不外出的在家者相比更健康"
      }
    ],
    "reading": "外出工作 对 健康 形成正向关联，方向正（职场反而养人）",
    "predict": "若出题，正确项必是「外出工作者身体更好」方向",
    "gist10": "外出工作者更健康",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "在家工作的人更健康",
        "by": "work outside the home"
      },
      {
        "type": "偷换概念",
        "text": "外出工作能治百病",
        "by": "better health（只是更好，不是治病）"
      },
      {
        "type": "过度推断",
        "text": "只要外出工作就一定健康",
        "by": "原句为概括陈述，未言必然"
      }
    ]
  },
  "y2015-r1-p3-s1": {
    "clauses": [
      "主语从句：What the study doesn’t measure",
      "主句：… is whether …",
      "表语从句一：whether people are still doing work",
      "时间状语从句：when they’re at home",
      "表语从句二：whether it is household work or work",
      "非谓语（过去分词）：brought home from the office"
    ],
    "verbs": [
      {
        "chunk": "doesn’t measure",
        "gloss": "未测量（空着一块）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "are doing",
        "gloss": "正在做（进行中）",
        "dir": "flat"
      },
      {
        "chunk": "brought home",
        "gloss": "带回家（把工作收进家里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "whether … whether",
        "judge": "并列：两个待测问题平行罗列"
      },
      {
        "word": "or",
        "judge": "并列选择：家务或带回的办公室工作"
      },
      {
        "word": "when",
        "judge": "钉范围：限定「在家时」这一时间条件"
      }
    ],
    "reading": "研究 对 在家是否继续工作 未作测量，方向中性（留下空白）",
    "predict": "若出题，正确项必是「研究未考察在家是否仍在工作」方向",
    "gist10": "研究没测在家是否干活",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究证明人们在家不工作",
        "by": "doesn’t measure（是未测，不是证明没有）"
      },
      {
        "type": "无中生有",
        "text": "研究区分了家务与办公室工作",
        "by": "两个 whether 表「是否」，并未作出区分"
      },
      {
        "type": "正反颠倒",
        "text": "研究发现人们在家仍在工作",
        "by": "doesn’t measure"
      }
    ]
  },
  "y2015-r1-p3-s2": {
    "clauses": [
      "主句：the end is a time",
      "介词短语状语：For many men / of the workday",
      "非谓语（不定式）：to kick back（作 time 的后置定语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "the end of the workday",
        "gloss": "下班收工（一天工作结束）",
        "dir": "flat"
      },
      {
        "chunk": "to kick back",
        "gloss": "放松歇着（往后一靠）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "For many men",
        "judge": "钉范围：只限定多数男性，不涵盖女性"
      }
    ],
    "reading": "许多男性 把 下班 当作放松时刻，方向中性（描述状态）",
    "predict": "若出题，正确项必是「男性下班后能放松」方向",
    "gist10": "男人下班就能放松",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有人都一下班就放松",
        "by": "For many men"
      },
      {
        "type": "偷换概念",
        "text": "男性在家也继续工作",
        "by": "a time to kick back（意思相反）"
      },
      {
        "type": "无中生有",
        "text": "男性比女性更爱放松",
        "by": "原句未作性别比较"
      }
    ]
  },
  "y2015-r1-p3-s3": {
    "clauses": [
      "主句：they never get to leave the office",
      "定语从句：who stay home",
      "非谓语（不定式）：to leave the office（作 get 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "stay home",
        "gloss": "待在家里（不外出工作）",
        "dir": "flat"
      },
      {
        "chunk": "get to",
        "gloss": "得以（有机会做）",
        "dir": "flat"
      },
      {
        "chunk": "leave",
        "gloss": "离开（走出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "never",
        "judge": "钉范围：把可能性压到零"
      },
      {
        "word": "For women who stay home",
        "judge": "钉范围：限定全职在家的女性"
      }
    ],
    "reading": "全职主妇 对 工作 始终无法脱身，方向反（被困住）",
    "predict": "若出题，正确项必是「全职主妇无法真正下班」方向",
    "gist10": "全职主妇无法下班",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "全职主妇能轻松脱离工作",
        "by": "never get to leave"
      },
      {
        "type": "偷换概念",
        "text": "她们根本没有办公室",
        "by": "leave the office（比喻工作状态，非实指）"
      },
      {
        "type": "字面含义",
        "text": "她们从未到过办公室",
        "by": "get to leave 是「得以离开」，不是「到过」"
      }
    ]
  },
  "y2015-r1-p3-s4": {
    "clauses": [
      "主句：they often are playing catch-up-with-household tasks",
      "定语从句：who work outside the home",
      "介词短语状语：for women …"
    ],
    "verbs": [
      {
        "chunk": "work",
        "gloss": "工作（在外谋职）",
        "dir": "flat"
      },
      {
        "chunk": "are playing",
        "gloss": "忙于（进行中的状态）",
        "dir": "flat"
      },
      {
        "chunk": "playing catch-up",
        "gloss": "补做、追赶（把落下的收回来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "并列：与上句全职主妇并列，同类递加"
      },
      {
        "word": "often",
        "judge": "钉范围：表频率，非「总是」"
      }
    ],
    "reading": "职场女性 对 家务 疲于补做，方向反（负担叠加）",
    "predict": "若出题，正确项必是「职场女性回家还要补家务」方向",
    "gist10": "职场女性回家补家务",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "职场女性回家即可休息",
        "by": "playing catch-up-with-household tasks"
      },
      {
        "type": "过度推断",
        "text": "所有职场女性都做不完家务",
        "by": "often（只是常常）"
      },
      {
        "type": "偷换概念",
        "text": "她们是在单位加班",
        "by": "household tasks（是家务不是工作）"
      }
    ]
  },
  "y2015-r1-p3-s5": {
    "clauses": [
      "主句：it’s not surprising that …",
      "原因状语（介词短语）：With the blurring of roles, and the fact …",
      "同位语从句：that the home front lags well behind the workplace",
      "真正主语从句：that women are more stressed at home",
      "非谓语（动名词）：making adjustments（作 in 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "blurring",
        "gloss": "模糊化（界限变淡）",
        "dir": "flat"
      },
      {
        "chunk": "lags behind",
        "gloss": "落后（被甩在后面）",
        "dir": "flat"
      },
      {
        "chunk": "is not surprising",
        "gloss": "不足为奇（判定）",
        "dir": "flat"
      },
      {
        "chunk": "are stressed",
        "gloss": "处于压力之下",
        "dir": "flat"
      },
      {
        "chunk": "making adjustments",
        "gloss": "作出调整（向内适应）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "With",
        "judge": "因果：把角色模糊与家庭滞后当作原因"
      },
      {
        "word": "and",
        "judge": "并列：两个原因并列"
      },
      {
        "word": "behind",
        "judge": "比较基准：家庭端与职场端比，落后一截"
      }
    ],
    "reading": "角色模糊与家庭滞后 对 女性 叠加压力，方向反（家庭端拖累女性）",
    "predict": "若出题，正确项必是「角色模糊使女性在家压力更大」方向",
    "gist10": "角色模糊压垮女性",
    "traps": [
      {
        "type": "偷换概念",
        "text": "男性也因角色模糊更累",
        "by": "for working women（限定职场女性）"
      },
      {
        "type": "正反颠倒",
        "text": "家庭已为职场女性做好调整",
        "by": "lags well behind"
      },
      {
        "type": "过度推断",
        "text": "角色模糊是压力的唯一原因",
        "by": "原文并列两项原因，未说唯一"
      }
    ]
  },
  "y2015-r1-p4-s1": {
    "clauses": [
      "主句：it’s not just a gender thing",
      "指代还原：it = women are more stressed at home（上段结论，非独立从句）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "is not just",
        "gloss": "不只是（把范围收窄，暗示另有原因）",
        "dir": "in"
      },
      {
        "chunk": "a gender thing",
        "gloss": "归为性别问题（贴一个笼统标签）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：撇开上文的性别解释，重心转向新原因"
      },
      {
        "word": "not just",
        "judge": "钉范围：部分否定，限定为「不止于此」"
      }
    ],
    "reading": "作者 对 性别归因 作出限定，方向中性（不否定，但不止于此）",
    "predict": "若出题，正确项必是「原因不止于性别」方向",
    "gist10": "原因不只在性别",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这根本不是性别问题",
        "by": "not just（只是「不只是」）"
      },
      {
        "type": "以偏概全",
        "text": "压力与性别完全无关",
        "by": "not just a gender thing"
      },
      {
        "type": "过度推断",
        "text": "性别对压力毫无影响",
        "by": "not just 仍保留了性别因素"
      }
    ]
  },
  "y2015-r1-p4-s2": {
    "clauses": [
      "主句：people know what …",
      "宾语从句：what they’re supposed to be doing",
      "定语从句：they have to do（修饰 the tasks，省略 that）",
      "非谓语（动名词并列）：working / making money / doing the tasks",
      "非谓语（不定式）：in order to draw an income（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "know",
        "gloss": "知道（心里有数）",
        "dir": "flat"
      },
      {
        "chunk": "are supposed to be doing",
        "gloss": "应该做（被规则约束）",
        "dir": "in"
      },
      {
        "chunk": "make money",
        "gloss": "挣钱（把钱赚进来）",
        "dir": "in"
      },
      {
        "chunk": "draw an income",
        "gloss": "领取收入（把钱取进来）",
        "dir": "in"
      },
      {
        "chunk": "have to do",
        "gloss": "不得不做（义务）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "At work",
        "judge": "钉范围：把场景锁定在职场"
      },
      {
        "word": "pretty much",
        "judge": "钉范围：表程度，基本如此而非绝对"
      },
      {
        "word": "in order to",
        "judge": "因果/目的：说明做任务是为了换收入"
      }
    ],
    "reading": "职场人 对 自己的工作 一清二楚，方向正（规则明确）",
    "predict": "若出题，正确项必是「职场目标与回报清晰」方向",
    "gist10": "职场目标一清二楚",
    "traps": [
      {
        "type": "偷换概念",
        "text": "人们知道如何把收入最大化",
        "by": "draw an income（只是挣钱，非最大化）"
      },
      {
        "type": "过度推断",
        "text": "职场工作因此毫无压力",
        "by": "只说知道做什么，未说无压力"
      },
      {
        "type": "答非所问",
        "text": "本句对比了家庭与职场",
        "by": "本句只讲 At work，未提家庭"
      }
    ]
  },
  "y2015-r1-p4-s3": {
    "clauses": [
      "主句一：The bargain is very pure",
      "冒号后并列句：Employee puts in … and employee draws out …",
      "介词短语：of physical or mental labor（修饰 hours）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "puts in",
        "gloss": "投入（把工时交进去）",
        "dir": "in"
      },
      {
        "chunk": "draws out",
        "gloss": "取出（把报酬领出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个方向相反的动作构成一次交换"
      },
      {
        "word": "very",
        "judge": "递进：强调「纯粹」的程度"
      }
    ],
    "reading": "员工 对 雇主 投入劳动、取回工资，方向相对（一进一出）",
    "predict": "若出题，正确项必是「出力换钱、规则清楚」方向",
    "gist10": "出力换钱交易清楚",
    "traps": [
      {
        "type": "字面含义",
        "text": "moola 指某种食物或营养",
        "by": "draws out … moola（与 labor 交换的是钱）"
      },
      {
        "type": "偷换概念",
        "text": "员工投入的是金钱",
        "by": "puts in hours of … labor"
      },
      {
        "type": "正反颠倒",
        "text": "员工先取钱再出力",
        "by": "puts in … and draws out 的先后顺序"
      }
    ]
  },
  "y2015-r1-p5-s1": {
    "clauses": [
      "主句：people have no such clarity",
      "介词短语状语：On the home front"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "有（状态）",
        "dir": "flat"
      },
      {
        "chunk": "have no such clarity",
        "gloss": "没有这种清晰（规则缺席）",
        "dir": "in"
      },
      {
        "chunk": "such clarity",
        "gloss": "这种清晰（回指职场规则）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "however",
        "judge": "取前舍后：职场清楚让位，重心转到家庭模糊"
      },
      {
        "word": "such",
        "judge": "钉范围：把清晰限定为职场那一种"
      }
    ],
    "reading": "家庭 对 成员 缺少明确规则，方向反（秩序缺位）",
    "predict": "若出题，正确项必是「家庭缺乏职场那样的清晰分工」方向",
    "gist10": "家庭没有这份清晰",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "家庭规则同样清楚",
        "by": "no such clarity"
      },
      {
        "type": "无中生有",
        "text": "家庭完全没有任务",
        "by": "只说没有清晰，下句即列出大量任务"
      },
      {
        "type": "偷换概念",
        "text": "人们不知道自己要什么",
        "by": "such clarity（指分工规则，非人生目标）"
      }
    ]
  },
  "y2015-r1-p5-s2": {
    "clauses": [
      "主句（倒装）：Rare is the household",
      "定语从句：in which the division of labor is laid out",
      "介词短语：of labor（修饰 division）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定罕见）",
        "dir": "flat"
      },
      {
        "chunk": "the division of labor",
        "gloss": "劳动分工（把活分出去）",
        "dir": "out"
      },
      {
        "chunk": "is laid out",
        "gloss": "被摊开安排（铺得清楚）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Rare",
        "judge": "钉范围：把范围压到极少数家庭"
      },
      {
        "word": "in which",
        "judge": "钉范围：限定「分工清楚」的是哪一种家庭"
      },
      {
        "word": "so",
        "judge": "递进：程度加码，强调清楚到极致"
      }
    ],
    "reading": "家庭 对 分工 极少做出清楚安排，方向反（缺秩序）",
    "predict": "若出题，正确项必是「家庭分工很少像职场那样清楚」方向",
    "gist10": "家庭分工少有清楚",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "家庭分工通常清楚有序",
        "by": "Rare is the household"
      },
      {
        "type": "字面含义",
        "text": "rare 是说这样的家庭数量稀少到没有",
        "by": "rare 指情况罕见，不等于不存在"
      },
      {
        "type": "以偏概全",
        "text": "所有家庭都没有分工",
        "by": "rare（罕见不等于没有）"
      }
    ]
  },
  "y2015-r1-p5-s3": {
    "clauses": [
      "并列句一：There are a lot of tasks",
      "非谓语（不定式被动）：to be done（修饰 tasks）",
      "并列句二：there are inadequate rewards for most of them"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "存在（有）",
        "dir": "flat"
      },
      {
        "chunk": "to be done",
        "gloss": "待完成（活压在身上）",
        "dir": "in"
      },
      {
        "chunk": "are inadequate",
        "gloss": "不足（回报不够）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "most of them",
        "judge": "钉范围：回报不足只针对多数任务，非全部"
      },
      {
        "word": "There are … there are",
        "judge": "并列：两个存在句并置，形成多与少的对照"
      }
    ],
    "reading": "家务 对 承担者 任务多而回报少，方向反（不对等）",
    "predict": "若出题，正确项必是「家务多、回报不足」方向",
    "gist10": "任务多回报却少",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "家务都有丰厚回报",
        "by": "inadequate rewards"
      },
      {
        "type": "以偏概全",
        "text": "所有任务都没有回报",
        "by": "most of them"
      },
      {
        "type": "偷换概念",
        "text": "这里说的是职场任务",
        "by": "段落在 the home front 之下"
      }
    ]
  },
  "y2015-r1-p5-s4": {
    "clauses": [
      "主句一：Your home colleagues have no clear rewards",
      "同位语：your family",
      "主句二：they need to be talked into it or threatened",
      "条件状语从句：if they’re teenagers",
      "非谓语（不定式被动）：to be talked into it / (to be) threatened with …"
    ],
    "verbs": [
      {
        "chunk": "have no",
        "gloss": "没有（回报收空）",
        "dir": "in"
      },
      {
        "chunk": "need",
        "gloss": "需要（客观要求）",
        "dir": "flat"
      },
      {
        "chunk": "to be talked into",
        "gloss": "被劝说去做（被拉进来）",
        "dir": "in"
      },
      {
        "chunk": "threatened with",
        "gloss": "被以……相威胁（施压）",
        "dir": "out"
      },
      {
        "chunk": "removal",
        "gloss": "没收、拿走（把东西收走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "并列选择：要么劝，要么威胁"
      },
      {
        "word": "if",
        "judge": "钉范围：威胁手段只对青少年适用"
      },
      {
        "word": "complete",
        "judge": "递进：强调没收的彻底性"
      }
    ],
    "reading": "家人 对 家务 缺乏回报，只能被劝或被威胁，方向反（动力不足）",
    "predict": "若出题，正确项必是「家务靠劝说和威胁推动」方向",
    "gist10": "家务靠劝或靠威胁",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这里说的是公司同事",
        "by": "your family（同位语点明是家人）"
      },
      {
        "type": "过度推断",
        "text": "青少年一定被没收设备",
        "by": "if they’re teenagers（条件句）"
      },
      {
        "type": "正反颠倒",
        "text": "家人做家务有明确报酬",
        "by": "no clear rewards"
      }
    ]
  },
  "y2015-r1-p5-s5": {
    "clauses": [
      "主句：they’re your family",
      "补充说明：Plus 为逻辑副词，非从句"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定归属）",
        "dir": "flat"
      },
      {
        "chunk": "your family",
        "gloss": "家人（血缘把人绑在一起）",
        "dir": "in"
      },
      {
        "chunk": "Plus",
        "gloss": "再说（在「无回报」外再追加一层）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Plus",
        "judge": "递进：在「没有回报」之外再加一条理由"
      }
    ],
    "reading": "家人 对 彼此 构成无法推开的义务，方向往里（关系绑定）",
    "predict": "若出题，正确项必是「因为是一家人，所以无法按雇佣关系处理」方向",
    "gist10": "家人不能被当外人",
    "traps": [
      {
        "type": "偷换概念",
        "text": "他们是可以替换的雇员",
        "by": "your family"
      },
      {
        "type": "无中生有",
        "text": "家人比外人更会做家务",
        "by": "原句只强调身份，未比较能力"
      },
      {
        "type": "过度推断",
        "text": "因为是家人就必须无偿付出",
        "by": "只说「是家人」，未推出义务结论"
      }
    ]
  },
  "y2015-r1-p5-s6": {
    "clauses": [
      "主句：You cannot fire your family",
      "补充说明：cannot 为情态否定，无从句"
    ],
    "verbs": [
      {
        "chunk": "cannot fire",
        "gloss": "无法解雇（被关系约束住）",
        "dir": "in"
      },
      {
        "chunk": "fire",
        "gloss": "解雇（把人推出门）",
        "dir": "out"
      },
      {
        "chunk": "your family",
        "gloss": "家人（辞不掉的对象）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "cannot",
        "judge": "钉范围：把「解雇」这条路彻底封死"
      }
    ],
    "reading": "你 对 家人 无法解雇，方向反（受关系约束）",
    "predict": "若出题，正确项必是「家人不能被辞退」方向",
    "gist10": "家人无法被解雇",
    "traps": [
      {
        "type": "字面含义",
        "text": "你不能对家人发火",
        "by": "fire 在句中意为「解雇」"
      },
      {
        "type": "正反颠倒",
        "text": "你可以随时换掉家人",
        "by": "cannot fire"
      },
      {
        "type": "过度推断",
        "text": "家人之间没有任何矛盾",
        "by": "只说不解雇，未说无冲突"
      }
    ]
  },
  "y2015-r1-p5-s7": {
    "clauses": [
      "主句：You never really get to go home from home",
      "非谓语（不定式）：to go home（作 get 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "get to",
        "gloss": "得以（有机会）",
        "dir": "flat"
      },
      {
        "chunk": "go home",
        "gloss": "回家（退回休息处）",
        "dir": "in"
      },
      {
        "chunk": "never",
        "gloss": "从未（把可能压到零）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "never",
        "judge": "钉范围：频率为零，彻底否定"
      },
      {
        "word": "really",
        "judge": "递进：强调「真正意义上」"
      }
    ],
    "reading": "你 对 家庭 始终无法真正「下班」，方向反（无处休整）",
    "predict": "若出题，正确项必是「在家也无法真正休息」方向",
    "gist10": "在家也无法真正下班",
    "traps": [
      {
        "type": "字面含义",
        "text": "你不能从家里走出去",
        "by": "go home from home（比喻「下班」，非实指出门）"
      },
      {
        "type": "正反颠倒",
        "text": "家是彻底放松的地方",
        "by": "never really"
      },
      {
        "type": "过度推断",
        "text": "人在家里永远不休息",
        "by": "只说无法「真正回家」，未说完全不休息"
      }
    ]
  },
  "y2015-r1-p6-s1": {
    "clauses": [
      "主句：it’s not surprising that …",
      "主语从句：people are more stressed at home"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "is not surprising",
        "gloss": "不足为奇（意料之中）",
        "dir": "flat"
      },
      {
        "chunk": "are more stressed",
        "gloss": "压力更大（比较）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "So",
        "judge": "因果：承接前文论证得出总论"
      },
      {
        "word": "not",
        "judge": "钉范围：否定「意外」，即在意料之中"
      }
    ],
    "reading": "前文原因 使 结论 水到渠成，方向正（结论成立）",
    "predict": "若出题，正确项必是「在家压力更大不足为奇」方向",
    "gist10": "结论一点不意外",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这个结论令人意外",
        "by": "not surprising"
      },
      {
        "type": "偷换概念",
        "text": "人们更爱在家工作",
        "by": "more stressed（说的是压力不是喜好）"
      },
      {
        "type": "过度推断",
        "text": "所有人都必然在家压力更大",
        "by": "原句为概括陈述，未限定群体"
      }
    ]
  },
  "y2015-r1-p6-s2": {
    "clauses": [
      "倒装分句：Not only are the tasks apparently infinite",
      "第二分句：the co-workers are much harder to motivate",
      "非谓语（不定式）：to motivate（补足 harder，含被动义）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "are much harder",
        "gloss": "难得多（比较）",
        "dir": "flat"
      },
      {
        "chunk": "to motivate",
        "gloss": "激励（把干劲送进去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Not only",
        "judge": "递进：在任务多之外再叠加人难管"
      },
      {
        "word": "much",
        "judge": "递进：程度加码"
      }
    ],
    "reading": "家务 对 承担者 双重施压，方向反（活多且人难劝）",
    "predict": "若出题，正确项必是「任务无限且家人难激励」方向",
    "gist10": "活干不完人还难劝",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "家人其实很容易被激励",
        "by": "much harder to motivate"
      },
      {
        "type": "字面含义",
        "text": "co-workers 指公司里的同事",
        "by": "全段讲 home front，此处指家人"
      },
      {
        "type": "以偏概全",
        "text": "所有家务都确实做不完",
        "by": "apparently（看似，非确实）"
      }
    ]
  }
};

window.KAOYAN_VERB_2015.reading2 = {
  "y2015-r2-p1-s1": {
    "clauses": [
      "主句：studies have found (that) …",
      "宾语从句：first-generation college students lag other students",
      "同位语（名词短语）：those who do not have a parent with a college degree",
      "定语从句：who do not have a parent with a college degree（修饰 those）",
      "介词短语：on a range of education achievement factors（限定落后维度）"
    ],
    "verbs": [
      {
        "chunk": "have found",
        "gloss": "发现（给出研究结论）",
        "dir": "flat"
      },
      {
        "chunk": "lag",
        "gloss": "落后于（被同龄人甩在后面）",
        "dir": "out"
      },
      {
        "chunk": "do not have",
        "gloss": "没有（家中缺一份学历资源）",
        "dir": "flat"
      },
      {
        "chunk": "have a college degree",
        "gloss": "持有大学学历（资源在握）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "For years",
        "judge": "钉范围：把结论限定在长期累积的研究里，不是一次调查"
      },
      {
        "word": "on a range of",
        "judge": "钉范围：落后只发生在列出的这些指标上"
      },
      {
        "word": "who",
        "judge": "钉范围：把「第一代」钉死在「父母无大学学历」这一条"
      }
    ],
    "reading": "研究 对 第一代大学生 判定其学业落后，方向反（把差距压在这群学生身上）",
    "predict": "若出题，正确项必是「第一代大学生整体学业表现落后」方向",
    "gist10": "第一代大学生学业落后",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "第一代大学生在学业上领先同龄人",
        "by": "lag other students"
      },
      {
        "type": "偷换概念",
        "text": "所有大学生都缺少父母的学业支持",
        "by": "first-generation college students（只限定这一群体）"
      },
      {
        "type": "过度推断",
        "text": "第一代大学生注定无法毕业",
        "by": "a range of education achievement factors（只是指标落后，未断言毕业结果）"
      }
    ]
  },
  "y2015-r2-p1-s2": {
    "clauses": [
      "主句一：Their grades are lower",
      "主句二（and 并列）：their dropout rates are higher",
      "省略成分：两个比较级后均省略 than those of other students"
    ],
    "verbs": [
      {
        "chunk": "are lower",
        "gloss": "更低（成绩被压在基准之下）",
        "dir": "out"
      },
      {
        "chunk": "are higher",
        "gloss": "更高（辍学比例偏高）",
        "dir": "flat"
      },
      {
        "chunk": "dropout",
        "gloss": "辍学（学生中途走出校门）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个指标同向恶化，叠加同一结论"
      },
      {
        "word": "lower / higher（省略 than）",
        "judge": "比较基准：基准是上句的 other students"
      },
      {
        "word": "Their",
        "judge": "钉范围：把两个指标都钉在第一代大学生身上"
      }
    ],
    "reading": "第一代大学生 的 成绩与辍学率 双双劣于他人，方向反（差距被继续拉大）",
    "predict": "若出题，正确项必是「该群体成绩更差、更易辍学」方向",
    "gist10": "成绩更低辍学率更高",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "第一代大学生成绩更好、更少辍学",
        "by": "are lower … are higher"
      },
      {
        "type": "以偏概全",
        "text": "第一代大学生全部辍学",
        "by": "dropout rates are higher（只是比率更高，非人人辍学）"
      },
      {
        "type": "偷换概念",
        "text": "成绩低是因为他们智力不足",
        "by": "grades / dropout rates（只给结果指标，未给原因）"
      }
    ]
  },
  "y2015-r2-p1-s3": {
    "clauses": [
      "主句：colleges and universities have pushed to recruit more of them",
      "原因状语从句：since such students are most likely to advance economically",
      "条件状语从句：if they succeed in higher education",
      "非谓语（不定式）：to advance economically（be likely to do 结构）",
      "非谓语（不定式）：to recruit more of them（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "are most likely to",
        "gloss": "最有可能（倾向判断）",
        "dir": "flat"
      },
      {
        "chunk": "advance economically",
        "gloss": "经济地位跃升（跃出原有阶层）",
        "dir": "out"
      },
      {
        "chunk": "succeed in",
        "gloss": "在……中成功（把学历拿到手）",
        "dir": "in"
      },
      {
        "chunk": "have pushed",
        "gloss": "持续力推（把招生口子往外开）",
        "dir": "out"
      },
      {
        "chunk": "recruit",
        "gloss": "招收（把人纳进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前文说他们落后，这里翻到「正因如此更该招」"
      },
      {
        "word": "since",
        "judge": "钉范围：主句动作只在这个理由成立时才成立（表因为）"
      },
      {
        "word": "if",
        "judge": "钉范围：经济跃升以「成功读完高等教育」为前提"
      },
      {
        "word": "most likely",
        "judge": "钉范围：只说「最可能」，不是必然发生"
      }
    ],
    "reading": "高校 对 第一代学生 持续扩招，方向正（把机会往学生那边给）",
    "predict": "若出题，正确项必是「高校为促其阶层上升而扩招」方向",
    "gist10": "高校为促其跃升而扩招",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "高校因这类学生成绩差而减少招生",
        "by": "have pushed … to recruit more"
      },
      {
        "type": "过度推断",
        "text": "上了大学就一定能实现经济跃升",
        "by": "most likely（只讲最有可能）"
      },
      {
        "type": "偷换概念",
        "text": "扩招是为了提升学校自身排名",
        "by": "advance economically（受益主体是学生，不是学校）"
      }
    ]
  },
  "y2015-r2-p1-s4": {
    "clauses": [
      "主句：This has created “a paradox”",
      "解释从句：in that … means that …",
      "动名词主语（并列）：recruiting first-generation students / watching many of them fail",
      "宾语从句：that higher education has continued to reproduce and widen, rather than close an achievement gap",
      "非谓语（过去分词）：based on social class（修饰 gap）"
    ],
    "verbs": [
      {
        "chunk": "has created",
        "gloss": "造成（把悖论造出来）",
        "dir": "out"
      },
      {
        "chunk": "recruiting",
        "gloss": "招收（把人纳进来）",
        "dir": "in"
      },
      {
        "chunk": "watching … fail",
        "gloss": "眼看失败（放手任其掉队）",
        "dir": "out"
      },
      {
        "chunk": "means",
        "gloss": "意味着（作出判定）",
        "dir": "flat"
      },
      {
        "chunk": "has continued to reproduce and widen",
        "gloss": "继续复制并扩大（把差距做大）",
        "dir": "out"
      },
      {
        "chunk": "close",
        "gloss": "缩小、合拢（把缺口收拢）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "in that",
        "judge": "钉范围：把「悖论」的内容钉死在后半句的解释上"
      },
      {
        "word": "but then",
        "judge": "取前舍后：招进来却任其失败，重心落在失败"
      },
      {
        "word": "rather than",
        "judge": "取前舍后：取 reproduce and widen，舍 close"
      },
      {
        "word": "according to",
        "judge": "钉范围：整句判断归于论文开篇，非本文作者自创"
      }
    ],
    "reading": "高校 对 第一代学生 招进来又任其失败，方向反（差距被越拉越大）",
    "predict": "若出题，正确项必是「扩招反而扩大而非缩小差距」方向",
    "gist10": "扩招反把差距拉大",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "扩招缩小了阶层成就差距",
        "by": "rather than close"
      },
      {
        "type": "偷换概念",
        "text": "悖论指高校招的第一代学生人数太少",
        "by": "a paradox（指招进来却任其失败）"
      },
      {
        "type": "过度推断",
        "text": "高校故意淘汰第一代学生",
        "by": "watching many of them fail（是坐视，未说故意）"
      }
    ]
  },
  "y2015-r2-p2-s1": {
    "clauses": [
      "主句：the article is actually quite optimistic",
      "原因状语从句：as it outlines a potential solution to this problem",
      "非谓语（现在分词）：suggesting that …（伴随状语）",
      "宾语从句：that an approach can close 63 percent of the achievement gap",
      "定语从句：which involves a one-hour, next-to-no-cost program"
    ],
    "verbs": [
      {
        "chunk": "is optimistic",
        "gloss": "持乐观态度（看好结果）",
        "dir": "flat"
      },
      {
        "chunk": "outlines",
        "gloss": "勾勒出（把方案摆出来）",
        "dir": "out"
      },
      {
        "chunk": "suggesting",
        "gloss": "提示、指出（把结论递出来）",
        "dir": "out"
      },
      {
        "chunk": "involves",
        "gloss": "包含、需要（把项目纳入）",
        "dir": "in"
      },
      {
        "chunk": "can close",
        "gloss": "能缩小（把差距收拢）",
        "dir": "in"
      },
      {
        "chunk": "measured by",
        "gloss": "以……衡量（口径判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前一段是沮丧的悖论，这里翻到乐观"
      },
      {
        "word": "actually",
        "judge": "取前舍后：纠正读者「文章在唱衰」的预期"
      },
      {
        "word": "as",
        "judge": "钉范围：乐观的理由钉在「它给出了解法」这一条上"
      },
      {
        "word": "such … as",
        "judge": "钉范围：衡量指标只是举例（成绩等），不是全部"
      }
    ],
    "reading": "文章 对 读者 递出乐观判断，方向正（把解法与希望给出来）",
    "predict": "若出题，正确项必是「问题有解、差距可大幅缩小」方向",
    "gist10": "文章其实乐观有解",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "文章对能否缩小差距持悲观态度",
        "by": "quite optimistic"
      },
      {
        "type": "过度推断",
        "text": "该项目能彻底消除成就差距",
        "by": "63 percent（只说六成三，不是全部）"
      },
      {
        "type": "偷换概念",
        "text": "这个项目成本高昂所以难以推广",
        "by": "next-to-no-cost"
      }
    ]
  },
  "y2015-r2-p3-s1": {
    "clauses": [
      "主句一：The authors are from different universities",
      "主句二（and 并列）：their findings are based on a study",
      "非谓语（现在分词）：involving 147 students（修饰 study）",
      "定语从句：who completed the project（修饰 students）"
    ],
    "verbs": [
      {
        "chunk": "are from",
        "gloss": "来自（出身于不同院校）",
        "dir": "flat"
      },
      {
        "chunk": "are based on",
        "gloss": "依据（把结论压在数据上）",
        "dir": "in"
      },
      {
        "chunk": "involving",
        "gloss": "涉及（把学生纳入样本）",
        "dir": "in"
      },
      {
        "chunk": "completed",
        "gloss": "完成（把项目做完）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：作者背景与研究基础两件事并置"
      },
      {
        "word": "at",
        "judge": "钉范围：把样本钉在一所不具名私立大学"
      },
      {
        "word": "who",
        "judge": "钉范围：只有「完成项目」的人才算进 147 人"
      }
    ],
    "reading": "研究者 对 147 名学生 取样，方向中性（只交代来源与规模）",
    "predict": "若出题，正确项必是「样本规模小、来自一所私立大学」方向",
    "gist10": "百余学生来自一所私校",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究覆盖了多所大学的学生",
        "by": "at an unnamed private university（只有一所）"
      },
      {
        "type": "以偏概全",
        "text": "这 147 人足以代表全美大学生",
        "by": "147 students（样本量极小）"
      },
      {
        "type": "答非所问",
        "text": "论文作者全都来自同一所大学",
        "by": "The authors … are from different universities（问的是作者，不是样本）"
      }
    ]
  },
  "y2015-r2-p3-s2": {
    "clauses": [
      "主句：First generation was defined as …",
      "非谓语（动名词）：not having a parent with a four-year college degree（作 as 的宾语）",
      "介词短语：with a four-year college degree（修饰 parent）"
    ],
    "verbs": [
      {
        "chunk": "was defined as",
        "gloss": "被界定为（把范围框死）",
        "dir": "in"
      },
      {
        "chunk": "not having",
        "gloss": "没有（家中缺这一项学历）",
        "dir": "flat"
      },
      {
        "chunk": "with a four-year college degree",
        "gloss": "持有四年制学历（学历在手）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：定义的外延由 as 后面这一条钉死"
      },
      {
        "word": "not",
        "judge": "钉范围：被否定的正是「有学历的家长」这一条"
      }
    ],
    "reading": "研究者 对「第一代」 下操作定义，方向中性（只划范围，不作评价）",
    "predict": "若出题，正确项必是「以父母学历界定第一代」方向",
    "gist10": "以父母学历界定第一代",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "父母有四年制学历者才算第一代",
        "by": "not having"
      },
      {
        "type": "偷换概念",
        "text": "只要父母没上大学就算第一代",
        "by": "a four-year college degree（标准是四年制学位，非随便上过大学）"
      },
      {
        "type": "无中生有",
        "text": "该定义还要求学生家庭收入偏低",
        "by": "was defined as（只给学历一条，未提收入）"
      }
    ]
  },
  "y2015-r2-p3-s3": {
    "clauses": [
      "主句：Most of the first-generation students were recipients of Pell Grants",
      "同位语（名词短语）：a federal grant for undergraduates with financial need",
      "对照状语从句：while this was true only for 8.6 percent of the students",
      "多层介词短语：with at least one parent with a four-year degree"
    ],
    "verbs": [
      {
        "chunk": "were",
        "gloss": "是（身份判定）",
        "dir": "flat"
      },
      {
        "chunk": "were recipients of",
        "gloss": "领取（把助学金收进来）",
        "dir": "in"
      },
      {
        "chunk": "was true only for",
        "gloss": "仅在……成立（把范围收窄）",
        "dir": "in"
      },
      {
        "chunk": "with financial need",
        "gloss": "有经济需要（资金缺口待补）",
        "dir": "out"
      },
      {
        "chunk": "with a four-year degree",
        "gloss": "拥有四年制学历（学历在手）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "while",
        "judge": "比较基准：把两个群体放在同一指标上对照"
      },
      {
        "word": "only",
        "judge": "钉范围：把 8.6% 钉成「仅仅」，突出反差"
      },
      {
        "word": "at least one",
        "judge": "钉范围：父母任一方有学历即归入对照组"
      },
      {
        "word": "Most of",
        "judge": "钉范围：说的是多数，不是全部"
      }
    ],
    "reading": "第一代学生 对 助学金 高度依赖，方向反（经济上的弱势被数据坐实）",
    "predict": "若出题，正确项必是「第一代学生更缺钱、更依赖资助」方向",
    "gist10": "第一代更依赖助学金",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "第一代学生中仅少数人领取助学金",
        "by": "Most … 59.1 percent"
      },
      {
        "type": "以偏概全",
        "text": "所有第一代学生都领佩尔助学金",
        "by": "Most（59.1%，不是全部）"
      },
      {
        "type": "偷换概念",
        "text": "父母有学历的学生家境更差",
        "by": "8.6 percent only（对照组比例低，说明家境更好）"
      }
    ]
  },
  "y2015-r2-p4-s1": {
    "clauses": [
      "主句：Their thesis was based on the view",
      "同位语从句：that a relatively modest intervention could have a big impact",
      "同位语从句：that first-generation students may be most lacking not in potential but in practical knowledge",
      "非谓语（不定式）：to deal with the issues（how 之后）",
      "定语从句：that face most college students（修饰 issues）"
    ],
    "verbs": [
      {
        "chunk": "was based on",
        "gloss": "建立在……之上（把论点压在看法上）",
        "dir": "in"
      },
      {
        "chunk": "could have",
        "gloss": "可能产生（把影响放出去）",
        "dir": "out"
      },
      {
        "chunk": "may be most lacking",
        "gloss": "也许最缺（缺口朝外）",
        "dir": "out"
      },
      {
        "chunk": "deal with",
        "gloss": "应对、处理（正面接住问题）",
        "dir": "flat"
      },
      {
        "chunk": "face",
        "gloss": "摆在……面前（压力落到学生身上）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "not … but …",
        "judge": "取前舍后：舍 potential，取 practical knowledge"
      },
      {
        "word": "about how to",
        "judge": "钉范围：把「实用知识」限定为「怎么处理问题」这一类"
      },
      {
        "word": "relatively",
        "judge": "钉范围：干预只是「相对」温和，不是绝对小"
      },
      {
        "word": "may",
        "judge": "钉范围：只说也许，未断言一定"
      }
    ],
    "reading": "作者 对 第一代学生 判定其缺的是实用知识，方向反（否定潜力论，把问题指向经验缺口）",
    "predict": "若出题，正确项必是「缺的是应对校园事务的经验而非能力」方向",
    "gist10": "缺的是实用而非潜力",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "第一代学生最缺的是学习潜力",
        "by": "not in potential but in practical knowledge"
      },
      {
        "type": "偷换概念",
        "text": "他们缺少申请研究项目的机会",
        "by": "practical knowledge about how to deal with the issues（是知识，不是机会）"
      },
      {
        "type": "过度推断",
        "text": "补上实用知识就一定能成功",
        "by": "could / may（都是可能性措辞）"
      }
    ]
  },
  "y2015-r2-p4-s2": {
    "clauses": [
      "主句：They cite past research",
      "非谓语（不定式）：to show that …（目的状语）",
      "宾语从句：that this is the gap",
      "定语从句：that must be narrowed（修饰 gap）",
      "非谓语（不定式）：to close the achievement gap（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "cite",
        "gloss": "引用（把前人研究搬出来）",
        "dir": "out"
      },
      {
        "chunk": "to show",
        "gloss": "以表明（把结论摆出来）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（作出判定）",
        "dir": "flat"
      },
      {
        "chunk": "must be narrowed",
        "gloss": "必须被缩小（把差距收窄）",
        "dir": "in"
      },
      {
        "chunk": "to close",
        "gloss": "以弥合（把缺口合上）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "this",
        "judge": "钉范围：回指上句那类差距，不是成就差距本身"
      },
      {
        "word": "must",
        "judge": "钉范围：把「缩小」钉成必要条件，不是可选项"
      },
      {
        "word": "to close",
        "judge": "钉范围：目的限定——缩小前者只为最终弥合"
      }
    ],
    "reading": "作者 对 读者 论证先后次序，方向正（先把关键差距收窄）",
    "predict": "若出题，正确项必是「缩小这类差距是弥合成就差距的前提」方向",
    "gist10": "先缩此差距才能弥合",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "只要扩大这类差距就能弥合成就差距",
        "by": "must be narrowed"
      },
      {
        "type": "答非所问",
        "text": "他们引研究是为了批评前人的方法",
        "by": "to show that …（目的是立论，不是批评）"
      },
      {
        "type": "偷换概念",
        "text": "句中的两个 gap 完全是一回事",
        "by": "this is the gap … the achievement gap（层级不同）"
      }
    ]
  },
  "y2015-r2-p5-s1": {
    "clauses": [
      "主句：Many first-generation students struggle",
      "非谓语（不定式，并列）：to navigate the middle-class culture of higher education",
      "非谓语（不定式，省略 to）：(to) learn the ‘rules of the game’",
      "非谓语（不定式，省略 to）：(to) take advantage of college resources",
      "插入主句：they write"
    ],
    "verbs": [
      {
        "chunk": "struggle",
        "gloss": "苦苦挣扎（被挡在文化门外）",
        "dir": "out"
      },
      {
        "chunk": "to navigate",
        "gloss": "摸索、穿行（在文化里找路）",
        "dir": "flat"
      },
      {
        "chunk": "learn",
        "gloss": "学会（把规则收进来）",
        "dir": "in"
      },
      {
        "chunk": "take advantage of",
        "gloss": "利用（把资源拿来用）",
        "dir": "in"
      },
      {
        "chunk": "write",
        "gloss": "写道（引述动作）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and … and",
        "judge": "并列：三项困境层层加码，同属一种挣扎"
      },
      {
        "word": "Many",
        "judge": "钉范围：说的是许多，不是所有第一代学生"
      }
    ],
    "reading": "学生 对 大学文化 艰难适应，方向反（人被主流文化挡在外面）",
    "predict": "若出题，正确项必是「第一代学生难以融入、难以利用资源」方向",
    "gist10": "难融入中产校园文化",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "第一代学生轻松掌握大学规则",
        "by": "struggle to navigate"
      },
      {
        "type": "字面含义",
        "text": "学生真在玩一场游戏并寻找规则手册",
        "by": "the ‘rules of the game’（引号内是比喻）"
      },
      {
        "type": "以偏概全",
        "text": "所有第一代学生都无法利用学校资源",
        "by": "Many（只是许多）"
      }
    ]
  },
  "y2015-r2-p5-s2": {
    "clauses": [
      "主句一：this becomes more of a problem",
      "时间/条件状语从句：when colleges don’t talk about the class advantages and disadvantages",
      "原因状语从句：Because US colleges and universities seldom acknowledge …",
      "主句二（引文）：many first-generation students lack insight and do not understand …",
      "宾语从句：how social class can affect students’ educational experiences",
      "宾语从句：how students ‘like them’ can improve"
    ],
    "verbs": [
      {
        "chunk": "becomes",
        "gloss": "变得（问题加重、扩散）",
        "dir": "out"
      },
      {
        "chunk": "don’t talk about",
        "gloss": "闭口不谈（把话题收起来）",
        "dir": "in"
      },
      {
        "chunk": "seldom acknowledge",
        "gloss": "很少承认（拒不认账）",
        "dir": "in"
      },
      {
        "chunk": "can affect",
        "gloss": "会影响（压力落到学生身上）",
        "dir": "in"
      },
      {
        "chunk": "lack insight about",
        "gloss": "看不清（认识上的缺口朝外）",
        "dir": "out"
      },
      {
        "chunk": "do not understand",
        "gloss": "不明白（判断缺失）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：在上一句的困境上再加一层"
      },
      {
        "word": "when",
        "judge": "钉范围：把「更严重」限定在高校沉默这一条件下"
      },
      {
        "word": "Because",
        "judge": "钉范围：把原因钉在「高校很少承认阶层作用」上"
      },
      {
        "word": "seldom",
        "judge": "钉范围：不是从不，而是很少，留有余地"
      }
    ],
    "reading": "高校 对 学生 回避阶层话题，方向反（沉默让学生更迷茫）",
    "predict": "若出题，正确项必是「高校对问题负部分责任」方向",
    "gist10": "高校不谈阶层加剧困境",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "高校已充分解释阶层差异的影响",
        "by": "seldom acknowledge"
      },
      {
        "type": "答非所问",
        "text": "学生自己不够努力才导致迷茫",
        "by": "lack insight about why（原因是信息缺失，不是不努力）"
      },
      {
        "type": "过度推断",
        "text": "高校是造成差距的唯一原因",
        "by": "seldom acknowledge（只讲很少承认，未说唯一责任）"
      }
    ]
  }
};

window.KAOYAN_VERB_2015.reading3 = {
  "y2015-r3-p1-s1": {
    "clauses": [
      "主句（直接引语）：the lingua franca has gotten much more emotional and much more right-brained",
      "比较状语从句：than it was 20 years ago",
      "介词短语：Even in traditional offices（前置范围状语）/ of corporate America（修饰 lingua franca）",
      "引述分句（倒装）：said Harvard Business School professor Nancy Koehn"
    ],
    "verbs": [
      {
        "chunk": "has gotten",
        "gloss": "已经变得（状态推移）",
        "dir": "flat"
      },
      {
        "chunk": "was",
        "gloss": "20年前是（比较基准的旧状态）",
        "dir": "flat"
      },
      {
        "chunk": "said",
        "gloss": "说道（引述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Even in",
        "judge": "让步只取主句：连传统办公室都如此，主句的“变感性”才是结论"
      },
      {
        "word": "than",
        "judge": "比较基准：与20年前的语言比，比的是感性程度"
      },
      {
        "word": "and",
        "judge": "递进：emotional 与 right-brained 两层加码，不是二选一"
      }
    ],
    "reading": "美国企业通用语 对 自身 变得更感性、更右脑，方向中性（描述状态变化，不带褒贬）",
    "predict": "若出题，正确项必是“更 emotional / 更不理性”方向（对应 Q31 D）",
    "gist10": "职场语言更感性",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "办公室语言变得更客观、更少情绪",
        "by": "much more emotional and much more right-brained"
      },
      {
        "type": "偷换概念",
        "text": "只有科技公司才出现了这种变化",
        "by": "Even in traditional offices（Even in 是让步，指向包括传统办公室在内的更大范围）"
      },
      {
        "type": "过度推断",
        "text": "20年前的语言里完全没有情绪",
        "by": "much more ... than it was（只是比较级，差距大不等于为零）"
      }
    ]
  },
  "y2015-r3-p1-s2": {
    "clauses": [
      "主句：She started spinning off examples",
      "非谓语（-ing）：spinning off examples 作 started 的宾语（start doing）",
      "动词短语内部：spin + off（副词小品词）+ examples（宾语）"
    ],
    "verbs": [
      {
        "chunk": "started",
        "gloss": "开始（启动叙述动作）",
        "dir": "flat"
      },
      {
        "chunk": "spinning off",
        "gloss": "接连抛出、列举（把例子甩出来）",
        "dir": "out"
      },
      {
        "chunk": "off",
        "gloss": "向外甩出的小品词（方向标记）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "off",
        "judge": "钉范围：把 spin 的动作钉在“向外抛出”这一层，而非“旋转”"
      }
    ],
    "reading": "她 对 例子 接连抛出，方向往外（把例证不断交出去）",
    "predict": "若出题，正确项必是“她开始举例说明”方向",
    "gist10": "她开始举例子",
    "traps": [
      {
        "type": "字面含义",
        "text": "她开始旋转，把一些例子甩掉",
        "by": "spin off（动词短语，义为列举；不是“旋转脱落”）"
      },
      {
        "type": "过度推断",
        "text": "她举了大量例子并逐一分析",
        "by": "started（只说开始举，未说数量与分析）"
      },
      {
        "type": "无中生有",
        "text": "她举的都是自己公司的案例",
        "by": "examples（未限定来源）"
      }
    ]
  },
  "y2015-r3-p1-s3": {
    "clauses": [
      "条件状语从句（虚拟）：If you and I parachuted back to Fortune 500 companies in 1990",
      "主句：we would see much less frequent use of terms",
      "介词短语：to Fortune 500 companies / in 1990 / of terms / like journey, mission, passion",
      "名词化动作：use（本为动词“使用”）"
    ],
    "verbs": [
      {
        "chunk": "parachuted back",
        "gloss": "空降回到（位移到某处）",
        "dir": "flat"
      },
      {
        "chunk": "would see",
        "gloss": "会看到（观察判断）",
        "dir": "flat"
      },
      {
        "chunk": "use",
        "gloss": "使用（把词拿来用）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：整句结论只在“回到1990年”这个假设里成立"
      },
      {
        "word": "much less",
        "judge": "比较基准：与今天的使用频率比，比的是频次高低"
      },
      {
        "word": "like",
        "judge": "钉范围：把 terms 限定为 journey / mission / passion 这一类"
      }
    ],
    "reading": "1990年的500强企业 对 这类词 用得少得多，方向中性（今昔对比，不带褒贬）",
    "predict": "若出题，正确项必是“过去用得少、如今用得多”方向",
    "gist10": "九零年这些词少见",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "1990年这类词比现在更常用",
        "by": "much less frequent use（是“少得多”，不是多）"
      },
      {
        "type": "过度推断",
        "text": "1990年的企业完全不用这些词",
        "by": "much less frequent（比较级，只说明少，不等于零）"
      },
      {
        "type": "偷换概念",
        "text": "说这些话的人变少了",
        "by": "use of terms（讲的是词的使用频率，不是说话者人数）"
      }
    ]
  },
  "y2015-r3-p1-s4": {
    "clauses": [
      "并列存在句一：There were goals",
      "并列存在句二：There were strategies",
      "并列存在句三：There were objectives",
      "转折后两个并列否定分句：we didn’t talk about energy / we didn’t talk about passion"
    ],
    "verbs": [
      {
        "chunk": "were (goals)",
        "gloss": "存在、有（列举硬指标）",
        "dir": "flat"
      },
      {
        "chunk": "were (strategies)",
        "gloss": "存在、有",
        "dir": "flat"
      },
      {
        "chunk": "didn’t talk about",
        "gloss": "不谈、避而不谈（把话题挡在外面）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：三个 there be 是铺垫，重心落在“不谈激情”上"
      },
      {
        "word": ";",
        "judge": "递进：分号把同一否定的两个宾语并置，加重“只字不提”的语气"
      }
    ],
    "reading": "1990年的企业 对 激情类词汇 避而不谈，方向反（把软性话题挡在门外）",
    "predict": "若出题，正确项必是“过去只谈硬指标、不提情感词”方向",
    "gist10": "过去只谈硬指标",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "过去的企业也常把激情挂在嘴边",
        "by": "didn’t talk about passion"
      },
      {
        "type": "以偏概全",
        "text": "过去的企业没有任何目标与战略",
        "by": "There were goals, there were strategies, there were objectives"
      },
      {
        "type": "字面含义",
        "text": "他们没讨论 energy 的物理含义",
        "by": "energy 与 passion 并列（指人的干劲，非物理能量）"
      }
    ]
  },
  "y2015-r3-p2-s1": {
    "clauses": [
      "主句：Koehn pointed out that …",
      "宾语从句：this new era of corporate vocabulary is very “team”-oriented",
      "省略的并列分句：(it is) and not by coincidence",
      "介词短语：of corporate vocabulary / by coincidence"
    ],
    "verbs": [
      {
        "chunk": "pointed out",
        "gloss": "指出（提出判断）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（给新时代定性）",
        "dir": "flat"
      },
      {
        "chunk": "is oriented",
        "gloss": "以……为导向（朝向某方向）",
        "dir": "in"
      },
      {
        "chunk": "is (not) by coincidence",
        "gloss": "（不）是巧合（判定成因）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：在“团队导向”之外再补一层“并非偶然”"
      },
      {
        "word": "not",
        "judge": "取前舍后：否定 coincidence，把解释重心推向“有其原因”"
      }
    ],
    "reading": "科恩 对 新时代企业词汇 判定为团队导向且非偶然，方向中性（陈述判断）",
    "predict": "若出题，正确项必是“团队导向背后有深层原因”方向",
    "gist10": "团队导向并非偶然",
    "traps": [
      {
        "type": "过度推断",
        "text": "这套词汇是被企业刻意设计出来的",
        "by": "not by coincidence（只说非偶然，未说刻意设计）"
      },
      {
        "type": "偷换概念",
        "text": "新词汇都以 team 这个词开头",
        "by": "very “team”-oriented（是导向，不是字面用词）"
      },
      {
        "type": "无中生有",
        "text": "科恩认为这种变化是件坏事",
        "by": "pointed out（只是陈述，未作评价）"
      }
    ]
  },
  "y2015-r3-p2-s2": {
    "clauses": [
      "祈使分句：Let’s not forget sports",
      "主句二：it’s still a big deal",
      "介词短语：in male-dominated corporate America"
    ],
    "verbs": [
      {
        "chunk": "Let’s not forget",
        "gloss": "别忘了（提醒把它留在视野里）",
        "dir": "in"
      },
      {
        "chunk": "male-dominated",
        "gloss": "男性占主导（一方压住另一方）",
        "dir": "in"
      },
      {
        "chunk": "is",
        "gloss": "是（判定重要性）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "still",
        "judge": "钉范围：把“重要”钉在“至今仍然”这个时间范围里"
      },
      {
        "word": "not",
        "judge": "钉范围：否定的是 forget，提醒读者不要漏掉 sports"
      }
    ],
    "reading": "体育 对 男性主导的企业界 至今仍然重要，方向中性（持续状态）",
    "predict": "若出题，正确项必是“体育仍是企业文化的重要成分”方向（对应 Q32 A）",
    "gist10": "体育仍是大事情",
    "traps": [
      {
        "type": "答非所问",
        "text": "美国企业界全部由男性构成",
        "by": "male-dominated（是主导，不是全部）"
      },
      {
        "type": "以偏概全",
        "text": "所有管理者都热爱体育运动",
        "by": "a big deal（重要，不等于人人热爱）"
      },
      {
        "type": "正反颠倒",
        "text": "体育在企业里已经不再重要",
        "by": "still a big deal"
      }
    ]
  },
  "y2015-r3-p2-s3": {
    "clauses": [
      "分句一：It’s not explicitly conscious",
      "分句二：it’s the idea",
      "同位语从句：that I’m a coach, and you’re my team, and we’re in this together",
      "从句内三个并列系表小句"
    ],
    "verbs": [
      {
        "chunk": "is not",
        "gloss": "不是（否定其自觉性）",
        "dir": "flat"
      },
      {
        "chunk": "is (the idea)",
        "gloss": "是（归为一种观念）",
        "dir": "flat"
      },
      {
        "chunk": "am / are",
        "gloss": "是（界定各自角色）",
        "dir": "flat"
      },
      {
        "chunk": "are in this together",
        "gloss": "共处同一处境、共担",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "not",
        "judge": "取前舍后：否定“明确意识”，重心移到后面的“观念”"
      },
      {
        "word": "and",
        "judge": "递进：三个小句层层加深，从角色到命运共同体"
      }
    ],
    "reading": "这种心态 对 教练与团队的角色关系 内化为不自觉的观念，方向中性（认知状态）",
    "predict": "若出题，正确项必是“这种团队意识是不自觉的”方向",
    "gist10": "团队观是不自觉的",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "管理者清楚意识到自己在扮演教练",
        "by": "not explicitly conscious"
      },
      {
        "type": "偷换概念",
        "text": "他们真的在带队进行体育训练",
        "by": "the idea（只是观念上的比喻）"
      },
      {
        "type": "过度推断",
        "text": "这种观念提高了公司业绩",
        "by": "in this together（只讲同舟共济的关系，未提业绩）"
      }
    ]
  },
  "y2015-r3-p2-s4": {
    "clauses": [
      "存在句：There are lots and lots of CEOs in very different companies",
      "转折后分句一：most think of themselves as coaches",
      "转折后分句二：this is their team",
      "转折后分句三：they want to win",
      "非谓语（不定式）：to win（作 want 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "There are",
        "gloss": "存在、有（列举对象）",
        "dir": "flat"
      },
      {
        "chunk": "think of … as",
        "gloss": "把……视为（自我定位）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（划定归属）",
        "dir": "flat"
      },
      {
        "chunk": "want to win",
        "gloss": "想赢（主动争取）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：公司差异是铺垫，重心是 CEO 想法一致"
      },
      {
        "word": "and",
        "judge": "递进：从“自视教练”推进到“要赢”的动机"
      }
    ],
    "reading": "CEO 们 对 自身角色 一致自视为教练并渴望取胜，方向正（主动争取）",
    "predict": "若出题，正确项必是“CEO 普遍以教练自居”方向",
    "gist10": "高管多自视为教练",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有 CEO 都认为自己是教练",
        "by": "most（多数，不是全部）"
      },
      {
        "type": "偷换概念",
        "text": "CEO 们真的去执教运动队",
        "by": "think of themselves as coaches（只是自我想象）"
      },
      {
        "type": "过度推断",
        "text": "只要想赢就一定能赢",
        "by": "want to win（只讲意愿，未讲结果）"
      }
    ]
  },
  "y2015-r3-p3-s1": {
    "clauses": [
      "主句（被动）：These terms are intended",
      "非谓语（不定式一）：to infuse work with meaning",
      "非谓语（不定式二）：(to) increase allegiance to the firm",
      "插入分句：as Rakesh Khurana, another professor, points out",
      "介词短语：with meaning / to the firm"
    ],
    "verbs": [
      {
        "chunk": "are intended",
        "gloss": "意在、被用来（指向目的）",
        "dir": "flat"
      },
      {
        "chunk": "infuse … with",
        "gloss": "把意义注入工作（灌进去）",
        "dir": "in"
      },
      {
        "chunk": "increase",
        "gloss": "增强、提升（加大分量）",
        "dir": "in"
      },
      {
        "chunk": "points out",
        "gloss": "指出（提出看法）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在前一层作用上再加一层意图"
      },
      {
        "word": "and",
        "judge": "递进：两个不定式并列，意图叠加"
      },
      {
        "word": "as",
        "judge": "比较基准：以库拉纳的说法为参照来支撑判断"
      }
    ],
    "reading": "这些词 对 工作与员工 注入意义并增强忠诚，方向正（把人心往公司里收）",
    "predict": "若出题，正确项必是“增强员工对公司的忠诚”方向（对应 Q33 D）",
    "gist10": "词汇意在凝聚人心",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这些词的目的是提升公司对外的形象",
        "by": "allegiance to the firm（是内部员工忠诚，不是外部形象）"
      },
      {
        "type": "过度推断",
        "text": "用了这些词员工就一定忠诚",
        "by": "are intended to（只讲意图，未讲效果）"
      },
      {
        "type": "答非所问",
        "text": "这些词最初来自宗教组织",
        "by": "本句只讲 intended to，来源是下一句的内容"
      }
    ]
  },
  "y2015-r3-p3-s2": {
    "clauses": [
      "主句：You have the importation of terminology",
      "定语从句：that historically used to be associated with non-profit organizations and religious organizations",
      "同位举例：terms like vision, values, passion, and purpose",
      "引述分句（倒装）：said Khurana"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "有、存在（引出对象）",
        "dir": "flat"
      },
      {
        "chunk": "importation",
        "gloss": "引进、搬入（把外部的词收进来）",
        "dir": "in"
      },
      {
        "chunk": "used to be associated with",
        "gloss": "过去常与……联系在一起",
        "dir": "flat"
      },
      {
        "chunk": "said",
        "gloss": "说道（引述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "historically",
        "judge": "钉范围：把“相关”限定在过去的历史阶段"
      },
      {
        "word": "like",
        "judge": "钉范围：把术语限定为 vision / values / passion / purpose 这几个"
      },
      {
        "word": "and",
        "judge": "递进：两类组织并列，扩大术语的旧归属范围"
      }
    ],
    "reading": "企业 对 外部术语 加以引进挪用，方向往里收（把别人的词收进自己的话语）",
    "predict": "若出题，正确项必是“企业借用了非营利与宗教领域的词”方向",
    "gist10": "企业借用宗教词汇",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这些词本来就是企业自己创造的",
        "by": "importation（引进，来自外部）"
      },
      {
        "type": "正反颠倒",
        "text": "这些词如今只用于非营利组织",
        "by": "used to be associated with（说的是过去）"
      },
      {
        "type": "以偏概全",
        "text": "企业照搬了宗教组织的整套话语",
        "by": "terms like …（只借了列举的这几个词）"
      }
    ]
  },
  "y2015-r3-p4-s1": {
    "clauses": [
      "主句：This new focus can help …",
      "宾补结构：help (to) keep employees motivated",
      "介词短语：on personal fulfillment / amid increasingly loud debates / over work-life balance"
    ],
    "verbs": [
      {
        "chunk": "can help",
        "gloss": "有助于（向外提供支持）",
        "dir": "out"
      },
      {
        "chunk": "keep … motivated",
        "gloss": "使保持干劲（维持内在动力）",
        "dir": "in"
      },
      {
        "chunk": "focus on",
        "gloss": "关注、把注意力放到（注意力收拢）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "amid",
        "judge": "钉范围：把作用限定在“争论激烈”这一背景之中"
      },
      {
        "word": "increasingly",
        "judge": "递进：争论声量持续加码，非静止状态"
      }
    ],
    "reading": "这种新关注 对 员工干劲 起到维持与提振作用，方向正（往里凝聚人心）",
    "predict": "若出题，正确项必是“有助于员工保持动力”方向",
    "gist10": "个人实现关注提振士气",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这种关注会削弱员工的干劲",
        "by": "can help keep employees motivated"
      },
      {
        "type": "过度推断",
        "text": "这种关注能彻底解决工作与生活的冲突",
        "by": "amid … debates（争论仍在，只是背景）"
      },
      {
        "type": "无中生有",
        "text": "企业为此提高了薪酬待遇",
        "by": "全句只提 focus 与 motivated，未提薪酬"
      }
    ]
  },
  "y2015-r3-p4-s2": {
    "clauses": [
      "主句：The “mommy wars” are still going on today",
      "非谓语（-ing 结果状语）：prompting arguments … and books …",
      "宾语从句（about 后）：why women still can’t have it all",
      "定语从句：whose title has become a buzzword in its own right",
      "介词短语：of the 1990s / about … / like …"
    ],
    "verbs": [
      {
        "chunk": "are going on",
        "gloss": "持续进行（状态延续）",
        "dir": "flat"
      },
      {
        "chunk": "prompting",
        "gloss": "引发、催生（向外扩散影响）",
        "dir": "out"
      },
      {
        "chunk": "can’t have it all",
        "gloss": "无法兼得（两头都想拿却拿不到）",
        "dir": "flat"
      },
      {
        "chunk": "has become",
        "gloss": "已成为（身份转变）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "still",
        "judge": "钉范围：把“继续”钉在从90年代到今天的跨度上"
      },
      {
        "word": "and",
        "judge": "递进：争论与畅销书是同一原因的两重结果"
      },
      {
        "word": "like",
        "judge": "比较基准：以 Lean In 为样本代表这一类书"
      }
    ],
    "reading": "妈妈大战 对 舆论与出版 催生争论和畅销书，方向往外（影响力向外扩散）",
    "predict": "若出题，正确项必是“该书为职场女性发声/代言”方向（对应 Q34 A）",
    "gist10": "妈妈大战催生畅销书",
    "traps": [
      {
        "type": "偷换概念",
        "text": "是《向前一步》这本书引发了妈妈大战",
        "by": "prompting（是 wars 引发书，因果方向相反）"
      },
      {
        "type": "以偏概全",
        "text": "这本书的观点已被所有人接受",
        "by": "whose title has become a buzzword（只是书名成了流行语）"
      },
      {
        "type": "字面含义",
        "text": "Lean In 是一本教人身体前倾的书",
        "by": "whose title has become a buzzword（书名已转义为流行口号）"
      }
    ]
  },
  "y2015-r3-p4-s3": {
    "clauses": [
      "主句（系表）：Terms are all about setting boundaries",
      "介词短语：like unplug, offline, life-hack, bandwidth, and capacity",
      "非谓语（-ing 动名词）：setting boundaries（作 about 的宾语）",
      "介词短语：between the office and the home"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（统一归纳）",
        "dir": "flat"
      },
      {
        "chunk": "setting",
        "gloss": "划出、设定（把两边隔开）",
        "dir": "in"
      },
      {
        "chunk": "unplug",
        "gloss": "拔掉插头、断网（从线上抽身）",
        "dir": "out"
      },
      {
        "chunk": "offline",
        "gloss": "下线（退出网络）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "like",
        "judge": "比较基准：以这几个词为样本说明 Terms 这一类"
      },
      {
        "word": "between … and …",
        "judge": "比较基准：以工作与家庭两端为界线的两侧"
      },
      {
        "word": "and",
        "judge": "递进：五个词并列堆叠，扩大举例面"
      }
    ],
    "reading": "这批新词 对 工作与家庭 划定分界，方向往里收（把边界收住、把生活圈回来）",
    "predict": "若出题，正确项必是“这些词用于划分工作与生活界限”方向",
    "gist10": "这些词在划工作边界",
    "traps": [
      {
        "type": "字面含义",
        "text": "bandwidth 指的是网络带宽的技术指标",
        "by": "are all about setting boundaries（此处取比喻义）"
      },
      {
        "type": "偷换概念",
        "text": "这些词被用来强化加班文化",
        "by": "between the office and the home（是划界，不是融合）"
      },
      {
        "type": "以偏概全",
        "text": "只有这五个词能表达划界",
        "by": "Terms like（举例，不是穷尽）"
      }
    ]
  },
  "y2015-r3-p4-s4": {
    "clauses": [
      "主句：you’ll be more likely to devote yourself to it",
      "条件状语从句：if your work is your “passion”",
      "让步状语从句：even if that means …",
      "非谓语（-ing 并列）：going home for dinner / working long after the kids are in bed",
      "时间状语从句：after the kids are in bed"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（把工作等同于激情）",
        "dir": "flat"
      },
      {
        "chunk": "will be more likely",
        "gloss": "更可能（倾向性判断）",
        "dir": "flat"
      },
      {
        "chunk": "devote yourself to",
        "gloss": "投身于（把全部精力投进去）",
        "dir": "in"
      },
      {
        "chunk": "means",
        "gloss": "意味着（付出代价）",
        "dir": "flat"
      },
      {
        "chunk": "going home",
        "gloss": "回家（暂时退出工作场）",
        "dir": "in"
      },
      {
        "chunk": "working long",
        "gloss": "长时间工作（持续投入）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前文的“划界”被这一转折推翻"
      },
      {
        "word": "if",
        "judge": "钉范围：只在“把工作当激情”这个前提下成立"
      },
      {
        "word": "even if",
        "judge": "让步只取主句：代价再大也要投入，主句的“更可能投入”才是立场"
      },
      {
        "word": "after",
        "judge": "钉范围：把加班钉在“孩子睡下之后”这个时间点"
      }
    ],
    "reading": "“激情”话语 对 员工时间 促其无限投入，方向往里收（把人和时间都收进工作）",
    "predict": "若出题，正确项必是“激情话语会让人过度投入、抹掉生活边界”方向",
    "gist10": "激情让人无限投入",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "把工作当激情的人更懂得划清界限",
        "by": "even if that means … working long（恰恰抹掉界限）"
      },
      {
        "type": "过度推断",
        "text": "所有把工作当激情的人都会牺牲家庭",
        "by": "more likely to（只是可能性更高，非必然）"
      },
      {
        "type": "偷换概念",
        "text": "回家吃饭说明他们重视家庭生活",
        "by": "even if that means（吃饭只是让步中的一环，重点在饭后继续工作）"
      }
    ]
  },
  "y2015-r3-p5-s1": {
    "clauses": [
      "主句：this seems to be the irony of office speak",
      "冒号后分句一：Everyone makes fun of it",
      "冒号后分句二：managers love it",
      "冒号后分句三：companies depend on it",
      "冒号后分句四：regular people willingly absorb it"
    ],
    "verbs": [
      {
        "chunk": "seems to be",
        "gloss": "似乎是（推测判断）",
        "dir": "flat"
      },
      {
        "chunk": "makes fun of",
        "gloss": "取笑、嘲讽（往外推开）",
        "dir": "out"
      },
      {
        "chunk": "love",
        "gloss": "喜爱（主动接纳）",
        "dir": "in"
      },
      {
        "chunk": "depend on",
        "gloss": "依赖（把支撑点放在它身上）",
        "dir": "in"
      },
      {
        "chunk": "absorb",
        "gloss": "吸收、全盘接受",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前文的“划界”说法被这一反讽推翻"
      },
      {
        "word": "but (第二个)",
        "judge": "取前舍后：嘲笑在前，真正的行为在后"
      },
      {
        "word": "and",
        "judge": "递进：依赖与接受层层加码，坐实反讽"
      }
    ],
    "reading": "职场话语 对 各色人等 既被嘲笑又被依赖吸收，方向反（态度与行为相反）",
    "predict": "若出题，正确项必是“普通人一边嘲笑一边接受”方向（对应 Q35 B）",
    "gist10": "人人嘲笑人人依赖",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "管理者厌恶职场套话",
        "by": "managers love it"
      },
      {
        "type": "以偏概全",
        "text": "所有人都真心相信这些词",
        "by": "willingly absorb（接受不等于相信）"
      },
      {
        "type": "答非所问",
        "text": "职场套话起源于语言学家的研究",
        "by": "本句只讲 irony，未提来源"
      }
    ]
  },
  "y2015-r3-p5-s2": {
    "clauses": [
      "主句：You can get people to think …",
      "非谓语（不定式）：to think it’s nonsense（get sb. to do 的补足）",
      "宾语从句：it’s nonsense",
      "时间从句：at the same time that you buy into it",
      "插入引述：As a linguist once said"
    ],
    "verbs": [
      {
        "chunk": "said",
        "gloss": "说过（引述来源）",
        "dir": "flat"
      },
      {
        "chunk": "can get (people to think)",
        "gloss": "使人以为（把看法塞进去）",
        "dir": "in"
      },
      {
        "chunk": "think",
        "gloss": "认为（判断）",
        "dir": "flat"
      },
      {
        "chunk": "buy into",
        "gloss": "买账、深信不疑",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "As",
        "judge": "比较基准：以语言学家的原话作为支撑依据"
      },
      {
        "word": "at the same time that",
        "judge": "钉范围：把“觉得是废话”与“自己买账”钉在同一时点"
      }
    ],
    "reading": "语言学家 对 人们 揭示“嘴上说废话、心里却买账”的悖论，方向中性（揭示现象）",
    "predict": "若出题，正确项必是“人们对职场话语既轻视又接受”方向",
    "gist10": "嘴上说废话心里买账",
    "traps": [
      {
        "type": "字面含义",
        "text": "人们花钱购买职场套话",
        "by": "buy into（是信服，不是购买）"
      },
      {
        "type": "正反颠倒",
        "text": "语言学家认为人们完全拒绝它",
        "by": "buy into it"
      },
      {
        "type": "偷换概念",
        "text": "只有语言学家才看穿了这套话术",
        "by": "You can get people（主语泛指所有人）"
      }
    ]
  },
  "y2015-r3-p5-s3": {
    "clauses": [
      "主句：office speak can help you figure out …",
      "介词短语（前置情境）：In a workplace …",
      "定语从句：that’s fundamentally indifferent to your life and its meaning",
      "宾语从句一：how you relate to your work",
      "宾语从句二：how your work defines who you are（内含 who you are）"
    ],
    "verbs": [
      {
        "chunk": "is indifferent to",
        "gloss": "漠视、不关心（把人往外推）",
        "dir": "out"
      },
      {
        "chunk": "can help",
        "gloss": "有助于（向外提供支撑）",
        "dir": "out"
      },
      {
        "chunk": "figure out",
        "gloss": "弄清、理清（把关系收进认知）",
        "dir": "in"
      },
      {
        "chunk": "relate to",
        "gloss": "与……相关、发生关联",
        "dir": "flat"
      },
      {
        "chunk": "defines",
        "gloss": "定义、界定",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In",
        "judge": "钉范围：整句结论限定在“冷漠职场”这一情境内"
      },
      {
        "word": "and",
        "judge": "递进：从“与工作的关系”推进到“工作如何定义你”"
      }
    ],
    "reading": "职场话语 对 员工 帮其厘清与工作的关系及自我定位，方向正（向内确立身份）",
    "predict": "若出题，正确项必是“职场话语有助于理解自我与工作的关系”方向",
    "gist10": "话语帮人定位自我",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "职场话语让人与工作更加疏离",
        "by": "can help you figure out how you relate to your work"
      },
      {
        "type": "偷换概念",
        "text": "职场本身就关心你的生活意义",
        "by": "fundamentally indifferent to"
      },
      {
        "type": "过度推断",
        "text": "职场话语能彻底改变你的身份",
        "by": "defines who you are（是界定，不是改变）"
      }
    ]
  }
};

window.KAOYAN_VERB_2015.reading4 = {
  "y2015-r4-p1-s1": {
    "clauses": [
      "主句：Many people talked of the 288,000 new jobs … as good news",
      "定语从句（省略 which/that）：the Labor Department reported for June",
      "介词短语（并列宾语）：along with the drop in the unemployment rate to 6.1 percent",
      "介词短语（宾补）：as good news"
    ],
    "verbs": [
      {
        "chunk": "talked of … as",
        "gloss": "把……当作……来谈（定性）",
        "dir": "flat"
      },
      {
        "chunk": "reported",
        "gloss": "报告、公布（把数据放出来）",
        "dir": "out"
      },
      {
        "chunk": "the drop in",
        "gloss": "下降（数值走低）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "along with",
        "judge": "递进：把失业率下降并入同一组好消息，扩大好评范围"
      },
      {
        "word": "as",
        "judge": "钉范围：把这一串数据定性为好消息，而非客观罗列"
      }
    ],
    "reading": "公众 对 6 月就业数据 给出正面评价，方向正",
    "predict": "若出题，正确项必是“就业数据被普遍视为利好”方向",
    "gist10": "众人称就业数据利好",
    "traps": [
      {
        "type": "偷换概念",
        "text": "失业率上升被视为好消息",
        "by": "the drop in the unemployment rate（是下降）"
      },
      {
        "type": "以偏概全",
        "text": "所有人都认为这是好消息",
        "by": "Many people（只是许多人，不是全部）"
      },
      {
        "type": "无中生有",
        "text": "劳工部同时公布了工资涨幅",
        "by": "原句只提 new jobs 与 unemployment rate 两项"
      }
    ]
  },
  "y2015-r4-p1-s2": {
    "clauses": [
      "主句：they were right",
      "省略成分：right 后省略 (in thinking so)，属介词短语省略，靠上文补全"
    ],
    "verbs": [
      {
        "chunk": "were",
        "gloss": "是（系动词，作判定）",
        "dir": "flat"
      },
      {
        "chunk": "were right",
        "gloss": "判断正确（对上句下结论）",
        "dir": "flat"
      },
      {
        "chunk": "were right（省略 in thinking so）",
        "gloss": "看法没错（评价对象是上句的判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：在陈述之后再加一句确认，把上句态度定死"
      }
    ],
    "reading": "作者 对 公众的判断 表示认可，方向正",
    "predict": "若出题，正确项必是“公众的乐观判断得到作者认可”方向",
    "gist10": "公众判断没错",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为公众过于乐观",
        "by": "were right（是认可，不是反讽）"
      },
      {
        "type": "答非所问",
        "text": "本句说明了新增岗位的具体数量",
        "by": "本句无数字，只评价对错"
      },
      {
        "type": "过度推断",
        "text": "作者认为就业形势已彻底好转",
        "by": "were right 只肯定对当下数据的判断"
      }
    ]
  },
  "y2015-r4-p1-s3": {
    "clauses": [
      "主句：It appears (that) …（it 为形式主语）",
      "主语从句：the economy is creating jobs at a decent pace",
      "介词短语（时间状语）：For now",
      "介词短语（方式状语）：at a decent pace"
    ],
    "verbs": [
      {
        "chunk": "appears",
        "gloss": "似乎（留有余地的判断）",
        "dir": "flat"
      },
      {
        "chunk": "is creating",
        "gloss": "正在创造（把岗位放出来）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "正在（进行体助动词，非谓语核心）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "For now",
        "judge": "钉范围：把“速度尚可”的判断限定在当前这一时点"
      }
    ],
    "reading": "经济 对 就业岗位 持续创造，方向正（势头尚可）",
    "predict": "若出题，正确项必是“当前增岗速度尚可”方向",
    "gist10": "当前增岗速度尚可",
    "traps": [
      {
        "type": "过度推断",
        "text": "经济已恢复充分就业",
        "by": "at a decent pace（只说速度尚可）"
      },
      {
        "type": "正反颠倒",
        "text": "经济正在减少就业岗位",
        "by": "is creating（是创造）"
      },
      {
        "type": "无中生有",
        "text": "新增岗位的质量也在同步提高",
        "by": "原句只提 pace（速度），未提质量"
      }
    ]
  },
  "y2015-r4-p1-s4": {
    "clauses": [
      "并列分句一：We still have a long way to go",
      "并列分句二：we are now finally moving forward at a faster pace",
      "非谓语（不定式）：to go（修饰 way）",
      "非谓语（不定式）：to get back to full employment（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "还有（持有差距）",
        "dir": "flat"
      },
      {
        "chunk": "to go",
        "gloss": "要走（剩余距离）",
        "dir": "flat"
      },
      {
        "chunk": "to get back to",
        "gloss": "回到（向目标收拢）",
        "dir": "in"
      },
      {
        "chunk": "are moving forward",
        "gloss": "向前推进（往外扩张）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：承认差距是让步，重心在“终于加速前进”"
      },
      {
        "word": "at least",
        "judge": "钉范围：把肯定压到最低限度，只保证这一点"
      }
    ],
    "reading": "美国经济 对 就业 仍存差距但已加速前进，方向正",
    "predict": "若出题，正确项必是“差距仍在但已在改善”方向",
    "gist10": "差距仍在但已加速",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "就业形势仍在继续恶化",
        "by": "moving forward at a faster pace"
      },
      {
        "type": "过度推断",
        "text": "美国已实现充分就业",
        "by": "a long way to go（明说还差得远）"
      },
      {
        "type": "以偏概全",
        "text": "所有行业都在加速招聘",
        "by": "本句只说整体在前进，未提任何行业"
      }
    ]
  },
  "y2015-r4-p2-s1": {
    "clauses": [
      "主句：there is another important part（There be 句型）",
      "定语从句：that was largely overlooked",
      "介词短语（后置定语）：of the jobs picture"
    ],
    "verbs": [
      {
        "chunk": "there is",
        "gloss": "存在（还有）",
        "dir": "flat"
      },
      {
        "chunk": "was overlooked",
        "gloss": "被忽视（被排除在视野之外）",
        "dir": "out"
      },
      {
        "chunk": "was",
        "gloss": "是（被动结构的助动词）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "However",
        "judge": "取前舍后：前段的乐观让位，本段转向被忽略的一面"
      }
    ],
    "reading": "作者 对 就业图景 指出被忽视的一面，方向反（对前段乐观的修正）",
    "predict": "若出题，正确项必是“存在一个被忽略的方面”方向",
    "gist10": "就业图景另有盲区",
    "traps": [
      {
        "type": "答非所问",
        "text": "就业数据整体被高估了",
        "by": "another important part（是补充，不是否定数据）"
      },
      {
        "type": "正反颠倒",
        "text": "这个部分已经被充分讨论",
        "by": "largely overlooked"
      },
      {
        "type": "偷换概念",
        "text": "被忽视的是失业率变化",
        "by": "part of the jobs picture（未点名失业率）"
      }
    ]
  },
  "y2015-r4-p2-s2": {
    "clauses": [
      "主句：There was a big jump",
      "介词短语（限定范围）：in the number of people",
      "定语从句：who report voluntarily working part-time",
      "非谓语（动名词）：working part-time（作 report 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "There was",
        "gloss": "出现（存在）",
        "dir": "flat"
      },
      {
        "chunk": "a big jump in",
        "gloss": "大幅上升（数量抬高）",
        "dir": "flat"
      },
      {
        "chunk": "report",
        "gloss": "自称、报告（把情况说出来）",
        "dir": "out"
      },
      {
        "chunk": "working",
        "gloss": "从事（在岗）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "who",
        "judge": "钉范围：把统计对象限定为“自称”的那部分人"
      }
    ],
    "reading": "统计 对 自愿兼职人数 显示大幅上升，方向中性（描述变化）",
    "predict": "若出题，正确项必是“自愿兼职人数明显增加”方向",
    "gist10": "自愿兼职人数大增",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "自愿兼职人数出现下降",
        "by": "a big jump（是上升）"
      },
      {
        "type": "偷换概念",
        "text": "失业人数大幅上升",
        "by": "voluntarily working part-time（是自愿兼职）"
      },
      {
        "type": "字面含义",
        "text": "很多人在岗位之间跳来跳去",
        "by": "jump in the number（是数量跳升，不是人跳跃）"
      }
    ]
  },
  "y2015-r4-p2-s3": {
    "clauses": [
      "主句：This figure is now 830,000（4.4 percent）",
      "介词短语（比较状语）：above its year ago level",
      "同位补充：830,000 与（4.4 percent）互为绝对量与相对量表述"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定数值）",
        "dir": "flat"
      },
      {
        "chunk": "is … above",
        "gloss": "高出（位于基准之上）",
        "dir": "flat"
      },
      {
        "chunk": "（4.4 percent）above",
        "gloss": "以 4.4% 的幅度高出（相对增幅）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "above",
        "judge": "比较基准：以一年前水平作为参照"
      },
      {
        "word": "now",
        "judge": "钉范围：把数值锁定在当前时点"
      }
    ],
    "reading": "自愿兼职人数 对 一年前水平 高出 83 万，方向中性（描述增幅）",
    "predict": "若出题，正确项必是“比一年前明显增加”方向",
    "gist10": "比一年前多八十三万",
    "traps": [
      {
        "type": "偷换概念",
        "text": "该数字的当前总量为 83 万",
        "by": "above its year ago level（是增量不是总量）"
      },
      {
        "type": "正反颠倒",
        "text": "这一数字比一年前下降",
        "by": "above（是高于）"
      },
      {
        "type": "过度推断",
        "text": "增幅已超过衰退前水平",
        "by": "原句只与 year ago level 比较，未提衰退前"
      }
    ]
  },
  "y2015-r4-p3-s1": {
    "clauses": [
      "主句：It is worth making an important distinction（it 为形式主语）",
      "非谓语（动名词）：making an important distinction（真正主语）",
      "非谓语（介词 + 动名词）：Before explaining the connection to the Obamacare（时间状语）"
    ],
    "verbs": [
      {
        "chunk": "is worth",
        "gloss": "值得（作出评价）",
        "dir": "flat"
      },
      {
        "chunk": "explaining",
        "gloss": "解释（把信息说清、说明白）",
        "dir": "out"
      },
      {
        "chunk": "making",
        "gloss": "作出（完成一次区分动作）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（系动词）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Before",
        "judge": "钉范围：把“作区分”限定在解释关联之前"
      }
    ],
    "reading": "作者 对 读者 要求在解释关联前先作区分，方向中性（方法性提示）",
    "predict": "若出题，正确项必是“先区分两类兼职再谈关联”方向",
    "gist10": "先区分两类兼职",
    "traps": [
      {
        "type": "答非所问",
        "text": "本句解释了奥巴马医改的具体内容",
        "by": "Before explaining（尚未开始解释）"
      },
      {
        "type": "过度推断",
        "text": "兼职与医改其实毫无关系",
        "by": "the connection to the Obamacare（承认有关联）"
      },
      {
        "type": "字面含义",
        "text": "distinction 指两类兼职差别很大",
        "by": "making a distinction（是人作出的划分动作）"
      }
    ]
  },
  "y2015-r4-p3-s2": {
    "clauses": [
      "主句：Many people want full-time jobs",
      "定语从句：who work part-time jobs"
    ],
    "verbs": [
      {
        "chunk": "work part-time jobs",
        "gloss": "在做兼职（当前状态）",
        "dir": "flat"
      },
      {
        "chunk": "want",
        "gloss": "想要（把全职岗位要进来）",
        "dir": "in"
      },
      {
        "chunk": "actually want full-time jobs",
        "gloss": "其实想要全职（与现状相反）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "actually",
        "judge": "取前舍后：表面在做兼职，重心落在“真想干全职”"
      }
    ],
    "reading": "兼职者 对 全职岗位 抱有明确意愿，方向正（与现状相反）",
    "predict": "若出题，正确项必是“做兼职并非出于自愿”方向",
    "gist10": "兼职者其实想全职",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "兼职者更偏爱兼职工作",
        "by": "actually want full-time jobs"
      },
      {
        "type": "偷换概念",
        "text": "所有人都想换成全职",
        "by": "Many people（只是许多人）"
      },
      {
        "type": "过度推断",
        "text": "他们很快就能找到全职工作",
        "by": "本句只说 want，未说能找到"
      }
    ]
  },
  "y2015-r4-p3-s3": {
    "clauses": [
      "主句：They take part-time work",
      "原因状语从句：because this is all (that) they can get",
      "定语从句（省略 that）：they can get"
    ],
    "verbs": [
      {
        "chunk": "take",
        "gloss": "接受（把工作接下来）",
        "dir": "in"
      },
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "can get",
        "gloss": "能得到（拿到手）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "钉范围：把“做兼职”的原因锁定为别无选择"
      }
    ],
    "reading": "现实 对 兼职者 只提供兼职机会，方向反（可选项被压到极限）",
    "predict": "若出题，正确项必是“被迫做兼职”方向",
    "gist10": "只能拿到兼职",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他们是主动选择做兼职",
        "by": "all they can get（是只能拿到这些）"
      },
      {
        "type": "过度推断",
        "text": "他们永远找不到全职工作",
        "by": "本句只讲当下的可得范围"
      },
      {
        "type": "无中生有",
        "text": "他们拒绝过全职工作",
        "by": "原句无任何拒绝之意"
      }
    ]
  },
  "y2015-r4-p3-s4": {
    "clauses": [
      "并列分句一：An increase in involuntary part-time work is evidence of weakness in the labor market",
      "并列分句二：it means that …",
      "宾语从句：many people will be having a very hard time making ends meet",
      "非谓语（动名词）：making ends meet（紧跟 a hard time）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定为证据）",
        "dir": "flat"
      },
      {
        "chunk": "means",
        "gloss": "意味着（推出后果）",
        "dir": "out"
      },
      {
        "chunk": "will be having",
        "gloss": "将会经历（困难落到人身上）",
        "dir": "in"
      },
      {
        "chunk": "making ends meet",
        "gloss": "维持收支相抵",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：由“是证据”加码到“意味着什么后果”"
      },
      {
        "word": "that",
        "judge": "钉范围：把 means 的内容限定为一个具体后果"
      }
    ],
    "reading": "非自愿兼职增加 对 劳动力市场 证明其疲软并压向民众生计，方向反",
    "predict": "若出题，正确项必是“市场疲软、民众生计艰难”方向",
    "gist10": "非自愿兼职务工艰难",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "非自愿兼职增加说明市场在走强",
        "by": "evidence of weakness"
      },
      {
        "type": "偷换概念",
        "text": "自愿兼职增加是市场疲软的证据",
        "by": "involuntary（是非自愿）"
      },
      {
        "type": "过度推断",
        "text": "所有人都将陷入贫困",
        "by": "many people（只是许多人）"
      }
    ]
  },
  "y2015-r4-p4-s1": {
    "clauses": [
      "并列分句一：There was an increase in involuntary part-time in June",
      "并列分句二：the general direction has been down",
      "介词短语：in involuntary part-time / in June（限定对象与时间）"
    ],
    "verbs": [
      {
        "chunk": "There was",
        "gloss": "出现（存在）",
        "dir": "flat"
      },
      {
        "chunk": "an increase in",
        "gloss": "增加（数值上行）",
        "dir": "flat"
      },
      {
        "chunk": "has been down",
        "gloss": "持续走低（长期往下）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：单月上升是让步，长期下行才是结论"
      },
      {
        "word": "in June",
        "judge": "钉范围：把这次上升锁定在单个月份"
      }
    ],
    "reading": "数据 对 非自愿兼职 呈现单月上升但长期下降，方向中性偏正",
    "predict": "若出题，正确项必是“总体趋于下降”方向",
    "gist10": "单月升但总体降",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "非自愿兼职在持续上升",
        "by": "the general direction has been down"
      },
      {
        "type": "以偏概全",
        "text": "6 月上升说明趋势已经反转",
        "by": "general direction（总体趋势未变）"
      },
      {
        "type": "答非所问",
        "text": "6 月失业率出现上升",
        "by": "本句对象是 involuntary part-time，不是失业率"
      }
    ]
  },
  "y2015-r4-p4-s2": {
    "clauses": [
      "并列分句一：Involuntary part-time employment is still far higher than before the recession",
      "并列分句二：it is down by 640,000（7.9 percent）from its year ago level",
      "介词短语（比较基准）：than before the recession / from its year ago level"
    ],
    "verbs": [
      {
        "chunk": "is still far higher",
        "gloss": "仍远高于（比较中处高位）",
        "dir": "flat"
      },
      {
        "chunk": "is down",
        "gloss": "下降（走低）",
        "dir": "flat"
      },
      {
        "chunk": "down by",
        "gloss": "减少了（差量表述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：仍偏高让位，同比改善才是重心"
      },
      {
        "word": "still",
        "judge": "让步只取主句：承认水平依旧高，但不改主句判断"
      },
      {
        "word": "than",
        "judge": "比较基准：以衰退前水平作参照"
      }
    ],
    "reading": "非自愿兼职 对 衰退前水平 仍偏高但同比下降，方向中性偏正",
    "predict": "若出题，正确项必是“仍高于衰退前但已在下降”方向",
    "gist10": "仍高于衰退前但在降",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "已低于衰退前水平",
        "by": "far higher than before the recession"
      },
      {
        "type": "偷换概念",
        "text": "比一年前增加了 64 万",
        "by": "down by（是减少）"
      },
      {
        "type": "以偏概全",
        "text": "已完全恢复到衰退前状态",
        "by": "still far higher（仍远高）"
      }
    ]
  },
  "y2015-r4-p5-s1": {
    "clauses": [
      "主句：We know the difference",
      "原因状语从句：because people tell us",
      "介词短语（后置定语）：between voluntary and involuntary part-time employment"
    ],
    "verbs": [
      {
        "chunk": "know",
        "gloss": "知道（掌握判断标准）",
        "dir": "flat"
      },
      {
        "chunk": "tell",
        "gloss": "告诉（把信息给出来）",
        "dir": "out"
      },
      {
        "chunk": "know the difference",
        "gloss": "能区分（作出辨别）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "钉范围：把认知来源限定为“人们自述”"
      },
      {
        "word": "between … and",
        "judge": "比较基准：被区分的是自愿与非自愿两端"
      }
    ],
    "reading": "受访者 对 统计者 提供自述信息，方向中性（说明信息来源）",
    "predict": "若出题，正确项必是“分类依据是本人自述”方向",
    "gist10": "分类靠本人自述",
    "traps": [
      {
        "type": "偷换概念",
        "text": "分类由劳工部自行主观判定",
        "by": "people tell us（靠本人说）"
      },
      {
        "type": "无中生有",
        "text": "调查还核对了工资单记录",
        "by": "原句只说 people tell us"
      },
      {
        "type": "答非所问",
        "text": "本句解释了自愿兼职增加的原因",
        "by": "know the difference（讲的是怎么区分）"
      }
    ]
  },
  "y2015-r4-p5-s2": {
    "clauses": [
      "主句：The survey asks people",
      "非谓语（过去分词）：used by the Labor Department（后置定语）",
      "宾语从句（if 引导）：they worked less than 35 hours in the reference week"
    ],
    "verbs": [
      {
        "chunk": "used",
        "gloss": "被采用（被拿来使用）",
        "dir": "flat"
      },
      {
        "chunk": "asks",
        "gloss": "询问（向人索取信息）",
        "dir": "in"
      },
      {
        "chunk": "worked",
        "gloss": "工作（在岗）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "if",
        "judge": "钉范围：把问题限定为“工时是否少于 35 小时”"
      },
      {
        "word": "less than",
        "judge": "钉范围：35 小时是判定门槛"
      }
    ],
    "reading": "调查 对 受访者 询问工时是否不足 35 小时，方向中性（口径说明）",
    "predict": "若出题，正确项必是“以 35 小时为界判定兼职”方向",
    "gist10": "以三十五小时为界",
    "traps": [
      {
        "type": "字面含义",
        "text": "used 是过去式谓语，句子有两个谓语",
        "by": "The survey used by … asks（asks 才是谓语）"
      },
      {
        "type": "偷换概念",
        "text": "调查询问受访者是否愿意做兼职",
        "by": "本句只问工时长短"
      },
      {
        "type": "过度推断",
        "text": "少于 35 小时即属自愿兼职",
        "by": "less than 35 hours（只定兼职，未定自愿）"
      }
    ]
  },
  "y2015-r4-p5-s3": {
    "clauses": [
      "条件状语从句：If the answer is “yes”",
      "主句：they are classified as working part-time（被动语态）",
      "非谓语（动名词）：working part-time（介词 as 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定回答内容）",
        "dir": "flat"
      },
      {
        "chunk": "are classified",
        "gloss": "被归类（被放进某一类）",
        "dir": "in"
      },
      {
        "chunk": "working",
        "gloss": "从事（在岗）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：只有回答“是”才进入兼职统计"
      }
    ],
    "reading": "调查 对 受访者 按回答归入兼职类，方向中性（口径动作）",
    "predict": "若出题，正确项必是“回答是即计为兼职”方向",
    "gist10": "答是即归为兼职",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "回答“是”的人被排除在兼职之外",
        "by": "are classified as working part-time"
      },
      {
        "type": "过度推断",
        "text": "被归为兼职就等于自愿兼职",
        "by": "本句只到“兼职”，未定自愿"
      },
      {
        "type": "偷换概念",
        "text": "分类直接按工时长短判定",
        "by": "the answer（本句依据是回答）"
      }
    ]
  },
  "y2015-r4-p5-s4": {
    "clauses": [
      "主句：The survey asks whether …",
      "宾语从句：whether they worked less than 35 hours in that week",
      "原因状语从句一：because they wanted to work less than full time",
      "原因状语从句二：because they had no choice",
      "非谓语（不定式）：to work less than full time（wanted 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "asks",
        "gloss": "追问（向人索取信息）",
        "dir": "in"
      },
      {
        "chunk": "worked",
        "gloss": "工作（在岗）",
        "dir": "flat"
      },
      {
        "chunk": "wanted",
        "gloss": "想要（意愿指向少工作）",
        "dir": "in"
      },
      {
        "chunk": "had (no choice)",
        "gloss": "有（选项被清零）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "whether … or",
        "judge": "比较基准：两套原因互为对照，只能取其一"
      },
      {
        "word": "because",
        "judge": "钉范围：把工时短的原因拆成两类来判断"
      }
    ],
    "reading": "调查 对 受访者 追问少工时的原因，方向中性（区分自愿与否）",
    "predict": "若出题，正确项必是“原因二分决定归类”方向",
    "gist10": "追问少工时原因",
    "traps": [
      {
        "type": "偷换概念",
        "text": "只要工时少于 35 小时就算自愿兼职",
        "by": "because（本句还要追问原因）"
      },
      {
        "type": "正反颠倒",
        "text": "两种原因可以同时成立",
        "by": "or（二选一）"
      },
      {
        "type": "无中生有",
        "text": "调查还询问了工资水平",
        "by": "原句只问工时与原因"
      }
    ]
  },
  "y2015-r4-p5-s5": {
    "clauses": [
      "主句：They are only classified as voluntary part-time workers",
      "条件状语从句：if they tell the survey taker …",
      "宾语从句（省略 that）：they chose to work less than 35 hours a week",
      "非谓语（不定式）：to work less than 35 hours a week（chose 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "are classified",
        "gloss": "被归类（被纳入某一类）",
        "dir": "in"
      },
      {
        "chunk": "tell",
        "gloss": "告诉（把情况给出去）",
        "dir": "out"
      },
      {
        "chunk": "chose",
        "gloss": "选择（主动作出决定）",
        "dir": "flat"
      },
      {
        "chunk": "to work",
        "gloss": "工作（在岗）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "only if",
        "judge": "钉范围：唯一条件，缺此就不进自愿类"
      },
      {
        "word": "as",
        "judge": "钉范围：限定归入的具体类别"
      }
    ],
    "reading": "受访者 对 调查员 自述系主动选择，方向中性（归类条件）",
    "predict": "若出题，正确项必是“自愿须本人明确自述”方向",
    "gist10": "自愿须本人自述",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "工时不长就自动算作自愿兼职",
        "by": "only … if（还须自述为主动选择）"
      },
      {
        "type": "过度推断",
        "text": "调查员会替受访者判断是否自愿",
        "by": "they tell the survey taker（须本人说）"
      },
      {
        "type": "偷换概念",
        "text": "分类门槛是每周工作满 35 小时",
        "by": "less than 35 hours（是少于）"
      }
    ]
  },
  "y2015-r4-p6-s1": {
    "clauses": [
      "主句：The issue relates to Obamacare",
      "原因状语从句：because one of the main purposes was to allow …",
      "非谓语（不定式）：to allow people to get insurance outside of employment（表语）",
      "介词短语：outside of employment（修饰 get insurance）"
    ],
    "verbs": [
      {
        "chunk": "relates to",
        "gloss": "与……相关（建立联系）",
        "dir": "flat"
      },
      {
        "chunk": "was",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "to allow",
        "gloss": "允许（放开限制）",
        "dir": "out"
      },
      {
        "chunk": "to get",
        "gloss": "获得（把保障收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "钉范围：把两者的关联原因锁定为医改目的"
      },
      {
        "word": "outside of",
        "judge": "钉范围：排除“通过雇主投保”这一途径"
      }
    ],
    "reading": "医改 对 民众 放开就业外参保，方向正（制度松绑）",
    "predict": "若出题，正确项必是“医改意在让人脱离雇主也能参保”方向",
    "gist10": "医改放开就业外参保",
    "traps": [
      {
        "type": "偷换概念",
        "text": "推动医改的是兼职者一方",
        "by": "one of the main purposes（主语是医改）"
      },
      {
        "type": "正反颠倒",
        "text": "医改要求必须通过雇主参保",
        "by": "outside of employment"
      },
      {
        "type": "过度推断",
        "text": "医改已让所有人都有保险",
        "by": "to allow … to get（只提供可能）"
      }
    ]
  },
  "y2015-r4-p6-s2": {
    "clauses": [
      "主句：the only way was through a job",
      "同位语：especially those with serious health conditions or family members with serious health conditions",
      "非谓语（不定式）：to get insurance（修饰 way）",
      "定语从句：that provided health insurance（修饰 job）"
    ],
    "verbs": [
      {
        "chunk": "was",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "to get",
        "gloss": "获得（把保险拿到手）",
        "dir": "in"
      },
      {
        "chunk": "provided",
        "gloss": "提供（把医保给出去）",
        "dir": "out"
      },
      {
        "chunk": "was through",
        "gloss": "经由（途径判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "before Obamacare",
        "judge": "钉范围：把结论限定在医改之前"
      },
      {
        "word": "especially",
        "judge": "递进：把人群聚焦到重症者及其家属"
      },
      {
        "word": "only",
        "judge": "钉范围：唯一途径，排除其他可能"
      }
    ],
    "reading": "旧制度 对 重症者 只留“靠雇主投保”一条路，方向反（选择被收紧）",
    "predict": "若出题，正确项必是“医改前只能靠工作获得保险”方向",
    "gist10": "医改前只能靠工作",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "医改前人们可以自行购买保险",
        "by": "the only way … through a job"
      },
      {
        "type": "以偏概全",
        "text": "所有人都必须靠工作参保",
        "by": "For many people, especially those …（只限特定人群）"
      },
      {
        "type": "偷换概念",
        "text": "工作是获得收入的唯一途径",
        "by": "to get insurance（是保险不是收入）"
      }
    ]
  },
  "y2015-r4-p7-s1": {
    "clauses": [
      "主句：Obamacare has allowed more than 12 million people …",
      "非谓语（不定式）：to get insurance（宾补）",
      "介词短语：through Medicaid or the exchanges（渠道）"
    ],
    "verbs": [
      {
        "chunk": "has allowed",
        "gloss": "使……得以（放开限制）",
        "dir": "out"
      },
      {
        "chunk": "to get insurance",
        "gloss": "获得保险（把保障收进来）",
        "dir": "in"
      },
      {
        "chunk": "get insurance through",
        "gloss": "经由某渠道参保",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "However",
        "judge": "取前舍后：与上段“只能靠工作”形成反转"
      },
      {
        "word": "more than",
        "judge": "钉范围：规模下限为一千二百万"
      },
      {
        "word": "either … or",
        "judge": "比较基准：两条参保渠道任选其一"
      }
    ],
    "reading": "医改 对 逾千万人 打开两条参保通道，方向正",
    "predict": "若出题，正确项必是“参保渠道增多、不再依赖雇主”方向",
    "gist10": "千万人获参保通道",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "医改让人更难买到保险",
        "by": "has allowed … to get insurance"
      },
      {
        "type": "以偏概全",
        "text": "所有美国人都已经参保",
        "by": "more than 12 million people（只是这一部分人）"
      },
      {
        "type": "偷换概念",
        "text": "只能通过保险交易所参保",
        "by": "either … or（有两条渠道）"
      }
    ]
  },
  "y2015-r4-p7-s2": {
    "clauses": [
      "主句：These are people",
      "定语从句：who may previously have felt the need …",
      "非谓语（不定式）：to get a full-time job（修饰 need）",
      "非谓语（不定式）：in order to cover themselves and their families（目的状语）",
      "定语从句：that provided insurance（修饰 job）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "may have felt",
        "gloss": "可能感到（推测过去状态）",
        "dir": "flat"
      },
      {
        "chunk": "to get",
        "gloss": "找到（把岗位拿到手）",
        "dir": "in"
      },
      {
        "chunk": "provided",
        "gloss": "提供（把医保给出去）",
        "dir": "out"
      },
      {
        "chunk": "to cover",
        "gloss": "保障（把家人纳入覆盖）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "previously",
        "judge": "钉范围：把状态限定在医改之前"
      },
      {
        "word": "in order to",
        "judge": "钉范围：明确找工作是为了覆盖自己和家人"
      },
      {
        "word": "may",
        "judge": "钉范围：推测语气，不当作事实断言"
      }
    ],
    "reading": "这些人 对 全职工作 曾抱有刚性需求，方向反（受制度所迫）",
    "predict": "若出题，正确项必是“过去为保险被迫找全职”方向",
    "gist10": "过去为保险求全职",
    "traps": [
      {
        "type": "过度推断",
        "text": "这些人现在仍然必须找全职",
        "by": "previously（指的是过去）"
      },
      {
        "type": "正反颠倒",
        "text": "他们找全职是为了更高收入",
        "by": "in order to cover … 与 that provided insurance"
      },
      {
        "type": "偷换概念",
        "text": "他们需要的是兼职岗位",
        "by": "a full-time job（是全职）"
      }
    ]
  },
  "y2015-r4-p7-s3": {
    "clauses": [
      "主句：there is no longer a link（There be 句型）",
      "介词短语（条件/伴随）：With Obamacare",
      "介词短语（后置定语）：between employment and insurance"
    ],
    "verbs": [
      {
        "chunk": "there is",
        "gloss": "存在（有）",
        "dir": "flat"
      },
      {
        "chunk": "is no longer",
        "gloss": "不再有（联系被解除）",
        "dir": "out"
      },
      {
        "chunk": "a link between（还原 be linked）",
        "gloss": "把两端绑在一起（现已解开）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "With Obamacare",
        "judge": "钉范围：把结论限定在医改实施之后"
      },
      {
        "word": "no longer",
        "judge": "取前舍后：过去挂钩，现在不挂钩，重心在后"
      },
      {
        "word": "between … and",
        "judge": "比较基准：被比较的两端是就业与保险"
      }
    ],
    "reading": "医改 对 就业与保险 解除绑定，方向正（松绑）",
    "predict": "若出题，正确项必是“就业不再是投保前提”方向",
    "gist10": "就业与保险已脱钩",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "就业与保险的绑定更加紧密",
        "by": "no longer a link"
      },
      {
        "type": "过度推断",
        "text": "就业与收入也不再相关",
        "by": "between employment and insurance（只讲保险）"
      },
      {
        "type": "以偏概全",
        "text": "人们从此都不需要工作了",
        "by": "a link（只否掉关联，未否工作）"
      }
    ]
  }
};
