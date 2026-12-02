/* 2026 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2026 = window.KAOYAN_VERB_2026 || {};

window.KAOYAN_VERB_2026.reading1 = {
  "y2026-r1-p1-s1": {
    "clauses": [
      "条件句（祈使句）：Ask people about public libraries",
      "主句二：a certain image springs to mind",
      "定语从句：you enjoyed (the sort of place) as a child（关系词省略）",
      "插入语（介词短语）：rather like a British seaside town",
      "反问句：would you go there now"
    ],
    "verbs": [
      {
        "chunk": "Ask … about",
        "gloss": "向人打听（把看法收进来）",
        "dir": "in"
      },
      {
        "chunk": "springs to mind",
        "gloss": "浮现（画面自己冒出来）",
        "dir": "out"
      },
      {
        "chunk": "enjoyed",
        "gloss": "喜欢（当时受用）",
        "dir": "flat"
      },
      {
        "chunk": "would you go",
        "gloss": "还会去吗（当下的取舍）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "取前舍后：前为条件，重心落在后面的结果分句"
      },
      {
        "word": "but",
        "judge": "取前舍后：小时候喜欢只是让步，重心是现在还会不会去"
      },
      {
        "word": "rather like",
        "judge": "比较基准：把图书馆比作英国海滨小镇"
      },
      {
        "word": "now",
        "judge": "钉范围：把判断钉在当下，不含过去"
      }
    ],
    "reading": "提问 对 图书馆形象 引出「积灰过时」的旧印象，方向反（负面刻板印象）",
    "predict": "若出题，正确项必是「人们对图书馆存有过时印象」方向",
    "gist10": "图书馆印象过时",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认定图书馆确实已经过时",
        "by": "a certain image（只是人们的印象，不是作者判断）"
      },
      {
        "type": "字面含义",
        "text": "人们向图书馆询问公共事务",
        "by": "Ask people about public libraries（问的是人，不是问图书馆）"
      },
      {
        "type": "过度推断",
        "text": "如今已没有人再去图书馆",
        "by": "would you go there now?（只是设问，未给任何统计）"
      }
    ]
  },
  "y2026-r1-p1-s2": {
    "clauses": [
      "主句（反问句）：aren’t they all closing",
      "并列承接：And anyway 承接上句判断，省略重复谓语（they are closing, and anyway …）"
    ],
    "verbs": [
      {
        "chunk": "aren’t … closing",
        "gloss": "不都在关门吗（反问式断定）",
        "dir": "out"
      },
      {
        "chunk": "close",
        "gloss": "关停、歇业（把读者挡在门外）",
        "dir": "out"
      },
      {
        "chunk": "are (closing)",
        "gloss": "正在（进行时助动词，表状态延续）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "And anyway",
        "judge": "递进：在「过时」之上再加一句「而且都在关门」"
      },
      {
        "word": "all",
        "judge": "钉范围：把范围推到全部，正是被后文推翻的点"
      }
    ],
    "reading": "公众 对 图书馆 判定「全都在关门」，方向往外（服务被撤走）",
    "predict": "若出题，正确项必是「这是待被推翻的普遍误解」方向",
    "gist10": "图书馆都在关门吗",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认定图书馆已全部关闭",
        "by": "aren’t they all closing?（反问，是引述公众怀疑）"
      },
      {
        "type": "以偏概全",
        "text": "所有图书馆都已停业",
        "by": "all（反问里的夸张，下文有 2,892 家）"
      },
      {
        "type": "答非所问",
        "text": "本句回答了图书馆为何关门",
        "by": "closing（只提出疑问，未给原因）"
      }
    ]
  },
  "y2026-r1-p2-s1": {
    "clauses": [
      "主句：The reality is startlingly different",
      "比较/方式从句：as I discovered",
      "时间状语从句：when the culture department commissioned me …",
      "非谓语（不定式）：to conduct an independent review（宾补）",
      "非谓语（过去分词）：published yesterday（修饰 review）"
    ],
    "verbs": [
      {
        "chunk": "is different",
        "gloss": "截然不同（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "discovered",
        "gloss": "发现（把事实查明收进认知）",
        "dir": "in"
      },
      {
        "chunk": "commissioned",
        "gloss": "委托（把任务派出去）",
        "dir": "out"
      },
      {
        "chunk": "to conduct",
        "gloss": "开展（把调查铺开）",
        "dir": "out"
      },
      {
        "chunk": "published",
        "gloss": "发布（把报告公之于众）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "比较基准：as 引出「现实不同」这一被发现的基准事实"
      },
      {
        "word": "when",
        "judge": "钉范围：限定「发现」的时间点"
      },
      {
        "word": "independent",
        "judge": "钉范围：限定评估的独立性，排除部门自评"
      }
    ],
    "reading": "文化部门 对 我 委托开展独立评估，方向往外（把调研任务派给我）",
    "predict": "若出题，正确项必是「作者受托调研图书馆现状」方向",
    "gist10": "受托评估图书馆现状",
    "traps": [
      {
        "type": "偷换概念",
        "text": "作者受托推广图书馆",
        "by": "an independent review（是评估不是宣传）"
      },
      {
        "type": "答非所问",
        "text": "作者受托撰写图书馆发展史",
        "by": "review（评估现状，未提历史）"
      },
      {
        "type": "无中生有",
        "text": "报告由作者自费完成",
        "by": "the culture department commissioned me（委托方是文化部门）"
      }
    ]
  },
  "y2026-r1-p2-s2": {
    "clauses": [
      "时间状语从句：As I visited libraries up and down the country",
      "主句：I was surprised",
      "非谓语（不定式）：to learn …（说明惊讶的原因）",
      "宾语从句：there are more than twice the number …（there be 存在句）",
      "比较结构：as there are branches of McDonald’s"
    ],
    "verbs": [
      {
        "chunk": "visited",
        "gloss": "走访（把地方一处处跑过）",
        "dir": "flat"
      },
      {
        "chunk": "was surprised",
        "gloss": "感到惊讶（被事实触动）",
        "dir": "flat"
      },
      {
        "chunk": "to learn",
        "gloss": "得知（把信息收进来）",
        "dir": "in"
      },
      {
        "chunk": "there are",
        "gloss": "存在、有（数量陈列）",
        "dir": "flat"
      },
      {
        "chunk": "there are (branches)",
        "gloss": "有（作为比较的另一端）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "As",
        "judge": "钉范围：把观察限定在走访期间"
      },
      {
        "word": "more than twice",
        "judge": "比较基准：以麦当劳门店数为比照，且倍数超过两倍"
      },
      {
        "word": "up and down",
        "judge": "钉范围：把走访范围铺到全国"
      }
    ],
    "reading": "图书馆 对 麦当劳门店 在数量上以两倍余胜出，方向中性（以数字纠偏）",
    "predict": "若出题，正确项必是「图书馆数量远超一般想象」方向",
    "gist10": "图书馆是麦当劳两倍多",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "图书馆数量不及麦当劳",
        "by": "more than twice"
      },
      {
        "type": "偷换概念",
        "text": "英国有 2,892 家麦当劳",
        "by": "（2,892）紧跟在 libraries 之后"
      },
      {
        "type": "以偏概全",
        "text": "作者走访了全国所有图书馆",
        "by": "up and down the country（只讲走南闯北，未说全部）"
      }
    ]
  },
  "y2026-r1-p3-s1": {
    "clauses": [
      "条件句（祈使句）：Enter any one of them",
      "主句：you will find a hive of activity",
      "并列连接：and 把条件与结果扣在一起（相当于 if …, …）"
    ],
    "verbs": [
      {
        "chunk": "Enter",
        "gloss": "走进（人往馆里进）",
        "dir": "in"
      },
      {
        "chunk": "will find",
        "gloss": "将会发现（看到眼前景象）",
        "dir": "flat"
      },
      {
        "chunk": "find a hive of activity",
        "gloss": "见到一派繁忙（把场面呈现出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "取前舍后：前面是条件，重心在后面的结果"
      },
      {
        "word": "any",
        "judge": "钉范围：不限具体哪一家，语气上是任取其一"
      },
      {
        "word": "of them",
        "judge": "钉范围：把范围限定在图书馆之内"
      }
    ],
    "reading": "读者 对 图书馆 一走进去就撞见繁忙，方向正（正面评价）",
    "predict": "若出题，正确项必是「馆内活动丰富、人气很旺」方向",
    "gist10": "馆内一派繁忙",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "图书馆里冷冷清清",
        "by": "a hive of activity"
      },
      {
        "type": "字面含义",
        "text": "图书馆里养着蜜蜂",
        "by": "a hive（比喻，指繁忙景象）"
      },
      {
        "type": "过度推断",
        "text": "繁忙说明借书的人最多",
        "by": "activity（只讲活动多，未说都是借书）"
      }
    ]
  },
  "y2026-r1-p3-s2": {
    "clauses": [
      "让步状语从句：While books are, and should always be, at the heart of any library",
      "主句：a multitude of other services are offered",
      "省略谓语部分：should always be (at the heart …)",
      "列举：employment advice, language classes or digital access and support（无谓语）"
    ],
    "verbs": [
      {
        "chunk": "are (at the heart)",
        "gloss": "是、处于核心（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "should always be",
        "gloss": "应始终居于核心（把书摆在中心）",
        "dir": "in"
      },
      {
        "chunk": "are offered",
        "gloss": "被提供（服务端出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：书是核心只是让路，立场在「还有很多服务」"
      },
      {
        "word": "always",
        "judge": "钉范围：把「核心地位」钉成无条件、无例外"
      },
      {
        "word": "or",
        "judge": "钉范围：列举中任选其一，不排他、不穷尽"
      }
    ],
    "reading": "图书馆 对 读者 提供多元服务，方向往外（把服务一项项给出去）",
    "predict": "若出题，正确项必是「图书馆功能多样化」方向（对应 22 题 C）",
    "gist10": "服务多元不止借书",
    "traps": [
      {
        "type": "偷换概念",
        "text": "图书馆已不再重视书籍",
        "by": "While books are … at the heart（让步里承认书仍是核心）"
      },
      {
        "type": "以偏概全",
        "text": "图书馆只提供这三项服务",
        "by": "a multitude of（列举只是举例，不是全部）"
      },
      {
        "type": "无中生有",
        "text": "这些附加服务都要收费",
        "by": "本句未提费用（免费之说在第五段）"
      }
    ]
  },
  "y2026-r1-p4-s1": {
    "clauses": [
      "主句（存在句）：There are libraries",
      "定语从句：which can help business owners and entrepreneurs",
      "介词短语作后置定语：with business and intellectual property centres"
    ],
    "verbs": [
      {
        "chunk": "There are",
        "gloss": "有、存在（部分图书馆）",
        "dir": "flat"
      },
      {
        "chunk": "can help",
        "gloss": "能够帮助（把支持给出去）",
        "dir": "out"
      },
      {
        "chunk": "can (help)",
        "gloss": "有能力（情态，表可行而非必然）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：只限「设有这类中心」的图书馆"
      },
      {
        "word": "and",
        "judge": "钉范围：商业与知识产权两类中心并列，缺一不可"
      },
      {
        "word": "can",
        "judge": "钉范围：限定在能力范围，不外推为实际成效"
      }
    ],
    "reading": "图书馆 对 创业者 提供帮助，方向往外（把支持给出去）",
    "predict": "若出题，正确项必是「图书馆设有服务企业的设施」方向",
    "gist10": "馆内设企业服务中心",
    "traps": [
      {
        "type": "偷换概念",
        "text": "所有图书馆都有知识产权中心",
        "by": "There are libraries with …（只是部分有）"
      },
      {
        "type": "答非所问",
        "text": "该中心由企业家出资设立",
        "by": "which can help business owners（只讲帮助对象）"
      },
      {
        "type": "过度推断",
        "text": "这些中心能解决所有商业纠纷",
        "by": "can help（只讲提供帮助）"
      }
    ]
  },
  "y2026-r1-p4-s2": {
    "clauses": [
      "主句：Many have nurses on site",
      "非谓语（不定式）：to carry out basic health checks（说明护士职责）",
      "介词短语作伴随状语：with a link to the GP’s surgery"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "配有（把资源配进来）",
        "dir": "in"
      },
      {
        "chunk": "to carry out",
        "gloss": "开展（把检查做出去）",
        "dir": "out"
      },
      {
        "chunk": "a link to",
        "gloss": "与……建立对接（把服务接入医疗系统）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "on site",
        "judge": "钉范围：限定服务发生的地点就在馆内"
      },
      {
        "word": "with",
        "judge": "递进：在前项之外再附带一层医疗衔接"
      },
      {
        "word": "to",
        "judge": "钉范围：把对接对象钉在 GP 诊室"
      }
    ],
    "reading": "图书馆 对 读者 提供现场健康检查，方向往外（把医疗服务送上门）",
    "predict": "若出题，正确项必是「图书馆承担基层健康服务」方向",
    "gist10": "馆内可做健康检查",
    "traps": [
      {
        "type": "无中生有",
        "text": "图书馆可以开药治病",
        "by": "basic health checks（只做基础检查）"
      },
      {
        "type": "偷换概念",
        "text": "馆里的护士就是全科医生",
        "by": "a link to the GP’s surgery（只是与诊室对接）"
      },
      {
        "type": "以偏概全",
        "text": "每家图书馆都配护士",
        "by": "Many（只是许多）"
      }
    ]
  },
  "y2026-r1-p4-s3": {
    "clauses": [
      "主句（存在句）：There are libraries",
      "定语从句：where young people can borrow a Fifa-standard football free",
      "状语：free（形容词作状语，表免费）"
    ],
    "verbs": [
      {
        "chunk": "There are",
        "gloss": "有、存在（部分图书馆）",
        "dir": "flat"
      },
      {
        "chunk": "can (borrow)",
        "gloss": "可以（情态表许可）",
        "dir": "flat"
      },
      {
        "chunk": "borrow",
        "gloss": "借走（把东西从馆里拿出去用）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "where",
        "judge": "钉范围：限定是哪一类图书馆"
      },
      {
        "word": "free",
        "judge": "钉范围：把费用钉为零"
      },
      {
        "word": "can",
        "judge": "钉范围：表许可，不是必须"
      }
    ],
    "reading": "图书馆 对 年轻人 免费出借足球，方向往外（把物品借出门）",
    "predict": "若出题，正确项必是「图书馆提供意想不到的便民服务」方向",
    "gist10": "图书馆可免费借球",
    "traps": [
      {
        "type": "字面含义",
        "text": "Fifa-standard 指的是足球场",
        "by": "a Fifa-standard football（是球，不是场地）"
      },
      {
        "type": "偷换概念",
        "text": "free 指足球是别人捐赠的",
        "by": "borrow … free（是免费借阅，不是捐赠）"
      },
      {
        "type": "以偏概全",
        "text": "只有年轻人才会进图书馆",
        "by": "young people can borrow（只讲一类人的一项服务）"
      }
    ]
  },
  "y2026-r1-p5-s1": {
    "clauses": [
      "主句：you’ll be asked for precisely nothing",
      "介词短语作状语：In return for all of this",
      "被动语态：will be asked（省略 by 施事者，暗指馆方）"
    ],
    "verbs": [
      {
        "chunk": "will be asked for",
        "gloss": "将被索要（本应往馆方收）",
        "dir": "in"
      },
      {
        "chunk": "be asked for nothing",
        "gloss": "分文不取（否定后实为白给）",
        "dir": "out"
      },
      {
        "chunk": "will be (asked)",
        "gloss": "将会（被动助动词，表将来必然）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In return for",
        "judge": "比较基准：以「回报」对照前文所列的一堆服务"
      },
      {
        "word": "precisely",
        "judge": "钉范围：把「免费」钉到绝对程度"
      },
      {
        "word": "nothing",
        "judge": "钉范围：把索取量钉为零"
      }
    ],
    "reading": "图书馆 对 读者 分文不取，方向往外（把服务白送）",
    "predict": "若出题，正确项必是「图书馆服务完全免费」方向",
    "gist10": "全部服务分文不取",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "读者需要支付少量费用",
        "by": "precisely nothing"
      },
      {
        "type": "字面含义",
        "text": "读者被问了一个空问题",
        "by": "be asked for（是索取，不是提问）"
      },
      {
        "type": "无中生有",
        "text": "免费是因为政府全额补贴",
        "by": "本句未提任何资金来源"
      }
    ]
  },
  "y2026-r1-p5-s2": {
    "clauses": [
      "分句一（存在句）：There will be no charge",
      "分句二：you will never be asked to justify or explain yourself",
      "分句三：you will simply be welcomed in, (be) offered help …, and (be) left alone …",
      "条件状语从句：if you need it",
      "条件状语从句（省略）：if you do not (need it)"
    ],
    "verbs": [
      {
        "chunk": "will be no charge",
        "gloss": "不收取费用（把服务白给）",
        "dir": "out"
      },
      {
        "chunk": "will never be asked",
        "gloss": "永远不会被要求（约束被取消）",
        "dir": "in"
      },
      {
        "chunk": "to justify or explain",
        "gloss": "说明理由（本应自证，此处被免）",
        "dir": "in"
      },
      {
        "chunk": "will be welcomed in",
        "gloss": "被迎进门（把人请进来）",
        "dir": "in"
      },
      {
        "chunk": "offered help",
        "gloss": "得到帮助（把帮助递上去）",
        "dir": "out"
      },
      {
        "chunk": "left alone",
        "gloss": "不被打扰（人手撤开）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个分句同向——既不收费也不追问"
      },
      {
        "word": "never",
        "judge": "钉范围：把「不被要求」钉成绝对"
      },
      {
        "word": "if you need it / if you do not",
        "judge": "钉范围：按「需不需要」分情况处理"
      },
      {
        "word": "simply",
        "judge": "钉范围：把待遇收窄为「仅此而已」，不附加条件"
      }
    ],
    "reading": "图书馆 对 读者 不收费且不追问，方向往外（无条件给予）",
    "predict": "若出题，正确项必是「图书馆无条件接纳、不设门槛」方向",
    "gist10": "免费且不追问理由",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "进馆要登记并说明来意",
        "by": "never be asked to justify"
      },
      {
        "type": "以偏概全",
        "text": "读者的一切需求都能被满足",
        "by": "offered help if you need it（带条件）"
      },
      {
        "type": "过度推断",
        "text": "馆员会一直陪在读者身边",
        "by": "left alone if you do not（只是不需要时不打扰）"
      }
    ]
  },
  "y2026-r1-p5-s3": {
    "clauses": [
      "主句（否定存在句）：There is no other institution",
      "同位语：public or private",
      "定语从句：that can say the same"
    ],
    "verbs": [
      {
        "chunk": "There is no",
        "gloss": "不存在（排他判定）",
        "dir": "flat"
      },
      {
        "chunk": "can say",
        "gloss": "能够说（对外宣称）",
        "dir": "out"
      },
      {
        "chunk": "say the same",
        "gloss": "说同样的话（把同样的承诺讲出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "no other",
        "judge": "钉范围：把所有其他机构一并排除"
      },
      {
        "word": "that",
        "judge": "钉范围：限定「能这样说」的机构"
      },
      {
        "word": "or",
        "judge": "钉范围：公立私立两类都被圈进排除范围"
      }
    ],
    "reading": "图书馆 对 其他机构 形成排他比较，方向正（独一无二）",
    "predict": "若出题，正确项必是「图书馆的待遇无可比拟」方向",
    "gist10": "别无机构能如此",
    "traps": [
      {
        "type": "以偏概全",
        "text": "只有公立机构才这样待客",
        "by": "public or private（公私一并算）"
      },
      {
        "type": "正反颠倒",
        "text": "其他机构也能提供同等待遇",
        "by": "no other"
      },
      {
        "type": "无中生有",
        "text": "其他机构的收费更高",
        "by": "本句只说不「same」，未比较价格"
      }
    ]
  },
  "y2026-r1-p5-s4": {
    "clauses": [
      "主句：our libraries are overlooked and underappreciated",
      "并列表语：overlooked / underappreciated（两个过去分词并列）",
      "状语：Yet still（转折副词，无谓语）"
    ],
    "verbs": [
      {
        "chunk": "are overlooked",
        "gloss": "被忽视（被晾出视野）",
        "dir": "out"
      },
      {
        "chunk": "are underappreciated",
        "gloss": "未被充分重视（价值被压低）",
        "dir": "in"
      },
      {
        "chunk": "are",
        "gloss": "是（系动词，把两个分词判为状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Yet",
        "judge": "取前舍后：前文盛赞只是铺垫，重心落在「却仍被忽视」"
      },
      {
        "word": "still",
        "judge": "递进：把转折再推一层，强调至今未改"
      },
      {
        "word": "often",
        "judge": "钉范围：限定频率，不说成总是"
      }
    ],
    "reading": "社会 对 图书馆 评价偏低，方向反（该给的重视没给）",
    "predict": "若出题，正确项必是「图书馆价值被低估、应受更多关注」方向（对应 23 题 A）",
    "gist10": "图书馆被忽视低估",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "图书馆如今广受重视",
        "by": "overlooked"
      },
      {
        "type": "过度推断",
        "text": "图书馆已被彻底抛弃",
        "by": "often（只是常常，不是全部情况）"
      },
      {
        "type": "答非所问",
        "text": "本句解释了图书馆为何被忽视",
        "by": "只说被忽视（原因在下一句）"
      }
    ]
  },
  "y2026-r1-p5-s5": {
    "clauses": [
      "分句一（存在句）：There is an overall decline in visits",
      "分句二：many are struggling",
      "原因/时间状语从句：as local authorities come under continued financial pressure"
    ],
    "verbs": [
      {
        "chunk": "There is a decline",
        "gloss": "出现下滑（流量收窄）",
        "dir": "in"
      },
      {
        "chunk": "are struggling",
        "gloss": "艰难维持（硬撑）",
        "dir": "flat"
      },
      {
        "chunk": "come under pressure",
        "gloss": "承受压力（压力从外面压进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个负面事实叠加"
      },
      {
        "word": "as",
        "judge": "钉范围：引出困境的背景条件（兼含因果）"
      },
      {
        "word": "overall",
        "judge": "钉范围：强调整体趋势而非个别馆"
      }
    ],
    "reading": "财政压力 对 图书馆 形成挤压，方向反（资源被抽走）",
    "predict": "若出题，正确项必是「图书馆面临到访下滑与经费压力」方向",
    "gist10": "到访降经费紧",
    "traps": [
      {
        "type": "偷换概念",
        "text": "读者已不再需要图书馆",
        "by": "decline in visits（只是人次下降，未说需求消失）"
      },
      {
        "type": "过度推断",
        "text": "所有图书馆都将关门",
        "by": "many are struggling（只是许多在挣扎）"
      },
      {
        "type": "正反颠倒",
        "text": "图书馆难撑导致政府财政紧张",
        "by": "as local authorities come under … pressure（因果方向相反）"
      }
    ]
  },
  "y2026-r1-p6-s1": {
    "clauses": [
      "主句：The number is disputed",
      "定语从句：that have closed since 2010（修饰 libraries）",
      "介词短语：of libraries（修饰 The number）"
    ],
    "verbs": [
      {
        "chunk": "is disputed",
        "gloss": "存在争议（各方各执一词）",
        "dir": "flat"
      },
      {
        "chunk": "have closed",
        "gloss": "已经关闭（门对读者关上）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（判定其在争议中）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "since 2010",
        "judge": "钉范围：把统计起点钉在 2010 年"
      },
      {
        "word": "that",
        "judge": "钉范围：限定「已关闭的」那一类图书馆"
      },
      {
        "word": "of",
        "judge": "钉范围：限定数量所指的对象"
      }
    ],
    "reading": "各方 对 关闭数量 说法不一，方向中性（事实未定）",
    "predict": "若出题，正确项必是「关闭数量存在不同统计口径」方向",
    "gist10": "关闭数量说法不一",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "关闭数量已确切无疑",
        "by": "is disputed"
      },
      {
        "type": "偷换概念",
        "text": "2010 年以来图书馆总量翻倍",
        "by": "The number of libraries that have closed（是关闭数，不是总量）"
      },
      {
        "type": "过度推断",
        "text": "争议说明数据造假",
        "by": "disputed（只是口径不同，未指造假）"
      }
    ]
  },
  "y2026-r1-p6-s2": {
    "clauses": [
      "分句一：An annual survey puts it at nearly 800 across the UK",
      "分句二：official statistics record 230 in England",
      "非谓语（过去分词）：held by the Arts Council（修饰 statistics）"
    ],
    "verbs": [
      {
        "chunk": "puts",
        "gloss": "估计为（把数字定在某个量级）",
        "dir": "flat"
      },
      {
        "chunk": "record",
        "gloss": "记录为（把数字登进册子）",
        "dir": "in"
      },
      {
        "chunk": "held",
        "gloss": "掌握（数据被一方持有）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "by",
        "judge": "钉范围：标明调查与统计各自的实施方"
      },
      {
        "word": "nearly",
        "judge": "钉范围：约数，不是精确值"
      },
      {
        "word": "across the UK / in England",
        "judge": "比较基准：两个统计范围对照，解释数字差异"
      }
    ],
    "reading": "两家机构 对 关闭数量 各报一套，方向中性（数据并存）",
    "predict": "若出题，正确项必是「统计数据口径不一」方向",
    "gist10": "两套数据口径不同",
    "traps": [
      {
        "type": "偷换概念",
        "text": "800 与 230 互相矛盾",
        "by": "across the UK / in England（范围不同）"
      },
      {
        "type": "答非所问",
        "text": "这项调查由艺术委员会完成",
        "by": "by the Chartered Institute …（主体张冠李戴）"
      },
      {
        "type": "过度推断",
        "text": "实际关闭数就是 800 家",
        "by": "nearly（约数，且只是一方说法）"
      }
    ]
  },
  "y2026-r1-p6-s3": {
    "clauses": [
      "主句：It is 230 libraries too many",
      "插入语：of course（评注性短语，无谓语）",
      "表语：230 libraries too many（数量 + too many 的固定表达）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（把 230 定性）",
        "dir": "flat"
      },
      {
        "chunk": "is 230 libraries too many",
        "gloss": "多出 230 家（超额部分该被剔除）",
        "dir": "out"
      },
      {
        "chunk": "too many",
        "gloss": "过多（超出应有量，含应归零之意）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "of course",
        "judge": "递进：把语气加码，表明这是理所当然的判断"
      },
      {
        "word": "too",
        "judge": "钉范围：把「多」钉成超出应有量，而非单纯数量大"
      }
    ],
    "reading": "作者 对 230 这个数字 判定为超额，方向反（强烈批评）",
    "predict": "若出题，正确项必是「关闭数量已到无法接受的程度」方向（对应 24 题 A）",
    "gist10": "多一家都不该",
    "traps": [
      {
        "type": "字面含义",
        "text": "230 家图书馆规模太大",
        "by": "230 libraries too many（是数量多出，不是规模大）"
      },
      {
        "type": "正反颠倒",
        "text": "230 家是可以接受的",
        "by": "too many"
      },
      {
        "type": "过度推断",
        "text": "作者认为 800 家才是准确数字",
        "by": "本句只评 230，未认可 800"
      }
    ]
  },
  "y2026-r1-p6-s4": {
    "clauses": [
      "条件状语从句：if we are to protect our libraries for future generations",
      "主句：we must raise awareness of them and the work they do",
      "非谓语（不定式）：to protect our libraries（be to do 结构）",
      "定语从句：they do（修饰 the work，关系词省略）"
    ],
    "verbs": [
      {
        "chunk": "are to protect",
        "gloss": "若要保护（守住不放）",
        "dir": "in"
      },
      {
        "chunk": "must raise",
        "gloss": "必须提升（把认知推高、传开）",
        "dir": "out"
      },
      {
        "chunk": "do",
        "gloss": "做（从事的日常工作）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "So",
        "judge": "取前舍后：承上文「关得太多」，重心落在结论"
      },
      {
        "word": "if",
        "judge": "钉范围：把行动限定在「要保护」这个前提内"
      },
      {
        "word": "must",
        "judge": "钉范围：把建议升格为必须，不留余地"
      },
      {
        "word": "and",
        "judge": "并列：图书馆与其所做的事一并被认识"
      }
    ],
    "reading": "我们 对 公众认知 必须加以提升，方向往外（把图书馆的价值讲出去）",
    "predict": "若出题，正确项必是「应提高公众对图书馆的认识」方向",
    "gist10": "必须提升公众认知",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "应减少图书馆的开放",
        "by": "raise awareness"
      },
      {
        "type": "答非所问",
        "text": "政府应增加财政拨款",
        "by": "本句只讲提升认知，未提拨款"
      },
      {
        "type": "以偏概全",
        "text": "只要宣传就能保住图书馆",
        "by": "if we are to protect … we must raise（是必要条件，非充分条件）"
      }
    ]
  },
  "y2026-r1-p7-s1": {
    "clauses": [
      "主句：The review recommends A, B and C（三个并列宾语）",
      "非谓语（不定式）：to give libraries a stronger physical presence（目的定语）",
      "非谓语（不定式）：to enable members to use their card …（目的定语）",
      "不定式补语：to use their card（enable sb. to do 结构）"
    ],
    "verbs": [
      {
        "chunk": "recommends",
        "gloss": "建议（把方案推出来）",
        "dir": "out"
      },
      {
        "chunk": "to give",
        "gloss": "赋予（把形象给图书馆）",
        "dir": "out"
      },
      {
        "chunk": "to enable",
        "gloss": "使能够（把权限开放出去）",
        "dir": "out"
      },
      {
        "chunk": "to use",
        "gloss": "使用（把卡用出去）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：三项建议同级并列，不分主次"
      },
      {
        "word": "in any library / in the country",
        "judge": "钉范围：把使用范围放到全国任意一家"
      },
      {
        "word": "for children",
        "judge": "钉范围：自动入会只给儿童"
      }
    ],
    "reading": "报告 对 图书馆 提出三项改进措施，方向往外（把资源与便利给出去）",
    "predict": "若出题，正确项必是「提升使用便利、扩大服务范围」方向（对应 25 题 C）",
    "gist10": "报告建议三招便民",
    "traps": [
      {
        "type": "偷换概念",
        "text": "建议向公众募捐",
        "by": "a national branding campaign（是宣传，不是募捐）"
      },
      {
        "type": "以偏概全",
        "text": "自动入会面向所有读者",
        "by": "for children（只限儿童）"
      },
      {
        "type": "无中生有",
        "text": "建议关闭分馆以节省开支",
        "by": "本句三项均为扩展性措施"
      }
    ]
  },
  "y2026-r1-p7-s2": {
    "clauses": [
      "条件状语从句：If we don’t use them",
      "主句：we will end up losing them",
      "非谓语（动名词）：losing them（作 end up 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "don’t use",
        "gloss": "不使用（把资源搁置弃用）",
        "dir": "out"
      },
      {
        "chunk": "will end up",
        "gloss": "最终落到（结果判定）",
        "dir": "flat"
      },
      {
        "chunk": "losing",
        "gloss": "失去（东西从手里走掉）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：设定前提条件"
      },
      {
        "word": "don’t",
        "judge": "钉范围：把前提设成否定（不用）"
      }
    ],
    "reading": "公众 对 图书馆 停用导致失去，方向反（自己把资源推开）",
    "predict": "若出题，正确项必是「不用就会失去」方向",
    "gist10": "不用就会失去",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "图书馆会主动关停以节省开支",
        "by": "we will end up losing them（主语是我们）"
      },
      {
        "type": "过度推断",
        "text": "少去几次就会关门",
        "by": "use（讲的是用不用，不是次数）"
      },
      {
        "type": "偷换概念",
        "text": "失去的是借书卡",
        "by": "them（指 libraries）"
      }
    ]
  },
  "y2026-r1-p7-s3": {
    "clauses": [
      "定语从句：who haven’t been to a library for some time（修饰 those）",
      "主句：they may be surprised by what they find",
      "宾语从句（what 引导）：what they find（作 by 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "haven’t been to",
        "gloss": "没去过（长时间未踏入）",
        "dir": "out"
      },
      {
        "chunk": "may be surprised",
        "gloss": "可能会惊讶（被所见触动）",
        "dir": "flat"
      },
      {
        "chunk": "find",
        "gloss": "看到、发现（把眼前景象收进眼里）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：在呼吁之上再加一层期待"
      },
      {
        "word": "for some time",
        "judge": "钉范围：限定「有一阵子」这段时长"
      },
      {
        "word": "may",
        "judge": "钉范围：把判断限定为可能，不写成必然"
      }
    ],
    "reading": "久未到馆者 对 图书馆新貌 会感到意外，方向正（正面惊喜）",
    "predict": "若出题，正确项必是「亲身到馆会改变旧印象」方向",
    "gist10": "久未到馆会吃惊",
    "traps": [
      {
        "type": "过度推断",
        "text": "所有人都会对图书馆满意",
        "by": "may（只是可能）"
      },
      {
        "type": "偷换概念",
        "text": "他们惊讶的是借书要收费",
        "by": "what they find（未说明具体内容）"
      },
      {
        "type": "答非所问",
        "text": "本句列举了让人惊讶的具体变化",
        "by": "what they find（用名词性从句笼统指代，未列举）"
      }
    ]
  }
};

window.KAOYAN_VERB_2026.reading2 = {
  "y2026-r2-p1-s1": {
    "clauses": [
      "主句：around one in five workers in the UK talk to AI like a friend",
      "非谓语（现在分词）：looking for guidance on personal and professional problems（伴随状语）",
      "介词短语（状语）：According to our research（信息来源）"
    ],
    "verbs": [
      {
        "chunk": "talk to AI",
        "gloss": "对 AI 说话（把私事说出去）",
        "dir": "out"
      },
      {
        "chunk": "looking for guidance",
        "gloss": "寻求指导（向对方索取）",
        "dir": "in"
      },
      {
        "chunk": "like a friend",
        "gloss": "当作朋友（关系定位，不决定信息流向）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "According to",
        "judge": "钉范围：结论只限于「我们的研究」这一来源"
      },
      {
        "word": "around",
        "judge": "钉范围：约数，不是精确的五分之一"
      },
      {
        "word": "like",
        "judge": "钉范围：限定为「以朋友的方式」，并非真是朋友"
      }
    ],
    "reading": "员工 对 AI 倾诉私人与工作难题，方向往外（信息由人流向平台）；若出题，正确项必是「员工把 AI 当朋友、从中得到回应」方向",
    "predict": "若出题，正确项必是「与 AI 的准社交关系能带来陪伴感」方向",
    "gist10": "两成员工向机器倾诉",
    "traps": [
      {
        "type": "偷换概念",
        "text": "五分之一的人把 AI 当恋人",
        "by": "like a friend（是朋友定位，不是恋人）"
      },
      {
        "type": "过度推断",
        "text": "多数英国员工已离不开 AI",
        "by": "one in five（只是五分之一，不是多数）"
      },
      {
        "type": "答非所问",
        "text": "研究解释了 AI 的技术原理",
        "by": "talk to … looking for guidance（讲的是使用行为，与原理无关）"
      }
    ]
  },
  "y2026-r2-p1-s2": {
    "clauses": [
      "主句：Our data shows (that) …",
      "宾语从句：engaging with AI like this can leave us feeling heard and less isolated",
      "非谓语（动名词）：engaging with AI（从句主语）",
      "非谓语（现在分词）：feeling heard and less isolated（宾语补足语）"
    ],
    "verbs": [
      {
        "chunk": "shows",
        "gloss": "显示（拿出证据）",
        "dir": "flat"
      },
      {
        "chunk": "engaging with",
        "gloss": "与……互动（投入交流）",
        "dir": "in"
      },
      {
        "chunk": "can leave us feeling heard",
        "gloss": "让人感到被倾听（回赠情感回应）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把「数据显示」的内容限定为后面整个从句"
      },
      {
        "word": "like this",
        "judge": "钉范围：只指上句「像对朋友那样」的用法，不是所有用法"
      },
      {
        "word": "and",
        "judge": "并列：feeling heard 与 less isolated 是同一结果的两面"
      }
    ],
    "reading": "AI 对 使用者 给出情感回应，方向往外（平台向人回赠陪伴感）；若出题，正确项必是「互动带来情感支持」方向",
    "predict": "若出题，正确项必是「与 AI 互动能获得情感支持」方向",
    "gist10": "陪聊让人感到被倾听",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "与 AI 互动会加重孤独感",
        "by": "less isolated（是减轻，不是加重）"
      },
      {
        "type": "偷换概念",
        "text": "AI 已能替代真实的朋友关系",
        "by": "like this（只说这种用法下的感受，未说替代）"
      },
      {
        "type": "过度推断",
        "text": "所有人都会因此不再孤独",
        "by": "can leave us（只是可能，不是必然）"
      }
    ]
  },
  "y2026-r2-p1-s3": {
    "clauses": [
      "主句：many of us share sensitive, sometimes highly confidential information",
      "让步状语从句：even though over a third of people don’t realise …",
      "宾语从句：that AI platforms may not be very good at keeping our secrets secret",
      "非谓语（动名词）：keeping our secrets secret（介词 at 的宾语）",
      "介词短语（状语）：with this newfound connection"
    ],
    "verbs": [
      {
        "chunk": "share",
        "gloss": "分享、说出（把私密内容交出去）",
        "dir": "out"
      },
      {
        "chunk": "don’t realise",
        "gloss": "没有意识到（认知缺失）",
        "dir": "flat"
      },
      {
        "chunk": "may not be very good at",
        "gloss": "可能并不擅长（能力不足）",
        "dir": "flat"
      },
      {
        "chunk": "keeping … secret",
        "gloss": "把秘密守住（把信息收住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前面「陪伴有益」只是铺垫，转折后才是风险"
      },
      {
        "word": "even though",
        "judge": "让步只取主句：从句说「三分之一不知情」，主句「我们照样分享」才是立场"
      },
      {
        "word": "sometimes",
        "judge": "钉范围：机密程度有波动，不是全部都属高度机密"
      },
      {
        "word": "over a third",
        "judge": "钉范围：只覆盖三分之一以上，不是多数"
      }
    ],
    "reading": "用户 对 AI 平台 交出敏感信息，方向往外（信息外流且平台守不住）；若出题，正确项必是「倾诉习惯带来无意泄密」方向",
    "predict": "若出题，正确项必是「分享行为制造泄密风险」方向",
    "gist10": "倾诉变泄密风险",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "多数人都清楚 AI 存不住秘密",
        "by": "over a third … don’t realise（是三分之一以上不知情）"
      },
      {
        "type": "以偏概全",
        "text": "所有人都会把机密交给 AI",
        "by": "many of us（只是许多人）"
      },
      {
        "type": "无中生有",
        "text": "AI 平台会把秘密卖给广告商",
        "by": "may not be very good at keeping（只说守不住，未说转卖）"
      }
    ]
  },
  "y2026-r2-p2-s1": {
    "clauses": [
      "主句：the implications are worrying",
      "介词短语（状语）：For businesses（视角限定，非主语）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定归类）",
        "dir": "flat"
      },
      {
        "chunk": "are worrying",
        "gloss": "令人担忧（风险向企业外溢）",
        "dir": "out"
      },
      {
        "chunk": "For businesses",
        "gloss": "对企业而言（把视角收进企业）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "For businesses",
        "judge": "钉范围：视角只限企业，不含个人用户"
      }
    ],
    "reading": "文章 对 企业 发出风险提示，方向往外（风险由个人层面外溢到企业）；若出题，正确项必是「AI 使用给企业带来隐忧」方向",
    "predict": "若出题，正确项必是「对企业构成隐忧」方向",
    "gist10": "企业层面隐忧浮现",
    "traps": [
      {
        "type": "无中生有",
        "text": "企业已因 AI 遭受重大损失",
        "by": "worrying（只是令人担忧，未说已发生）"
      },
      {
        "type": "偷换概念",
        "text": "员工个人更担心 AI 的影响",
        "by": "For businesses（视角被限定在企业）"
      },
      {
        "type": "过度推断",
        "text": "企业将全面禁用 AI",
        "by": "implications（只说影响令人担忧，未及措施）"
      }
    ]
  },
  "y2026-r2-p2-s2": {
    "clauses": [
      "主句：Consider Microsoft Copilot（祈使句，主语 you 省略）",
      "插入语：for example（例证标记）"
    ],
    "verbs": [
      {
        "chunk": "Consider",
        "gloss": "把……摆出来看（提出实例）",
        "dir": "out"
      },
      {
        "chunk": "for example",
        "gloss": "举例（例证标记，本身不带方向）",
        "dir": "flat"
      },
      {
        "chunk": "Microsoft Copilot",
        "gloss": "微软 Copilot（被点名的风险样本）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "for example",
        "judge": "钉范围：本句只是举例，不构成独立论断"
      }
    ],
    "reading": "作者 把 微软 Copilot 摆上台面，方向中性（引出实例）；若出题，正确项必是「以 Copilot 为反面例证」方向",
    "predict": "若出题，正确项必是「以 Copilot 作为风险实例」方向",
    "gist10": "以微软产品为例",
    "traps": [
      {
        "type": "无中生有",
        "text": "Copilot 已被证实泄露数据",
        "by": "Consider … for example（只是举例，结论要看下句）"
      },
      {
        "type": "答非所问",
        "text": "本句说明 Copilot 的功能优势",
        "by": "for example（是举证信号，不是功能评价）"
      },
      {
        "type": "过度推断",
        "text": "微软是唯一有此类问题的公司",
        "by": "for example（一个例子，不代表唯一）"
      }
    ]
  },
  "y2026-r2-p2-s3": {
    "clauses": [
      "主句一：It gains Microsoft broad rights",
      "非谓语（过去分词）：inputted or outputted by any user（修饰 the data）",
      "非谓语（不定式）：to use this data in any way it sees fit（修饰 rights）",
      "定语从句：it sees fit（修饰 way）",
      "主句二：it can even share it with third parties"
    ],
    "verbs": [
      {
        "chunk": "gains Microsoft … rights",
        "gloss": "使微软获得权利（把权限交出去）",
        "dir": "out"
      },
      {
        "chunk": "inputted or outputted",
        "gloss": "输入或输出（数据双向流经）",
        "dir": "flat"
      },
      {
        "chunk": "to use this data",
        "gloss": "使用这些数据（把数据拿来用）",
        "dir": "in"
      },
      {
        "chunk": "share it with third parties",
        "gloss": "分享给第三方（把数据外传）",
        "dir": "out"
      },
      {
        "chunk": "sees fit",
        "gloss": "认为合适（自行裁量）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "even",
        "judge": "递进：从「自己用」加码到「还能外传」"
      },
      {
        "word": "or",
        "judge": "并列：输入与输出两类数据都算在内"
      },
      {
        "word": "in any way",
        "judge": "钉范围：范围放到最大，使用方式不受限"
      }
    ],
    "reading": "Copilot 对 微软 交出数据使用权，方向往外（数据从用户流向平台并可再外传）；若出题，正确项必是「平台权限过大、数据可外泄」方向",
    "predict": "若出题，正确项必是「数据可能被平台随意使用或转给第三方」方向",
    "gist10": "平台获权可随意用数据",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Copilot 保护用户数据不被微软使用",
        "by": "gains Microsoft broad rights"
      },
      {
        "type": "无中生有",
        "text": "第三方已经实际拿到了这些数据",
        "by": "can even share（只是「可以」，未说已发生）"
      },
      {
        "type": "以偏概全",
        "text": "只有付费用户的数据会被使用",
        "by": "any user（覆盖所有用户）"
      }
    ]
  },
  "y2026-r2-p2-s4": {
    "clauses": [
      "主句：This means that …",
      "宾语从句：any sensitive business information could potentially be exposed to the world"
    ],
    "verbs": [
      {
        "chunk": "means",
        "gloss": "意味着（推出结论）",
        "dir": "flat"
      },
      {
        "chunk": "could potentially",
        "gloss": "有可能（弱化确定性）",
        "dir": "flat"
      },
      {
        "chunk": "be exposed",
        "gloss": "被暴露（信息被甩到外面）",
        "dir": "out"
      },
      {
        "chunk": "to the world",
        "gloss": "向全世界（暴露范围）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "any",
        "judge": "钉范围：不限于某类信息，范围放到全部"
      },
      {
        "word": "could",
        "judge": "钉范围：只是可能，不保证发生"
      },
      {
        "word": "potentially",
        "judge": "钉范围：再弱化一层，是可能性而非事实"
      }
    ],
    "reading": "平台 对 企业信息 造成外泄风险，方向往外（信息可能被推出企业边界）；若出题，正确项必是「企业信息面临泄露威胁」方向",
    "predict": "若出题，正确项必是「威胁企业信息安全」方向",
    "gist10": "企业信息或遭外泄",
    "traps": [
      {
        "type": "过度推断",
        "text": "企业信息已经全部泄露",
        "by": "could potentially（只是可能）"
      },
      {
        "type": "偷换概念",
        "text": "个人隐私被公开",
        "by": "business information（对象是企业信息）"
      },
      {
        "type": "正反颠倒",
        "text": "AI 能保护敏感商业信息",
        "by": "be exposed to the world"
      }
    ]
  },
  "y2026-r2-p2-s5": {
    "clauses": [
      "主句：Employers are taking note and (are) taking action",
      "并列谓语：are taking note / are taking action"
    ],
    "verbs": [
      {
        "chunk": "are taking note",
        "gloss": "注意到（把信息收进来）",
        "dir": "in"
      },
      {
        "chunk": "taking action",
        "gloss": "采取行动（向外出手）",
        "dir": "out"
      },
      {
        "chunk": "are",
        "gloss": "正在（进行体，强调当下）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：先察觉再行动，动作升级"
      }
    ],
    "reading": "雇主 对 AI 风险 先察觉后出手，方向由内转外；若出题，正确项必是「企业开始管控 AI」方向",
    "predict": "若出题，正确项必是「雇主已着手应对」方向",
    "gist10": "雇主察觉并出手",
    "traps": [
      {
        "type": "过度推断",
        "text": "雇主已彻底解决 AI 风险",
        "by": "taking action（只说行动，未说见效）"
      },
      {
        "type": "偷换概念",
        "text": "员工开始注意 AI 的用法",
        "by": "Employers（主体是雇主）"
      },
      {
        "type": "无中生有",
        "text": "雇主已全面禁用 AI",
        "by": "taking note and taking action（未提手段，下句才给）"
      }
    ]
  },
  "y2026-r2-p2-s6": {
    "clauses": [
      "主句：25% have decided to …",
      "非谓语（不定式）：to either outright ban AI or regulate its use（作 decided 的宾语）",
      "介词短语：within their organisations（范围限定）"
    ],
    "verbs": [
      {
        "chunk": "have decided",
        "gloss": "已决定（立场落定）",
        "dir": "flat"
      },
      {
        "chunk": "outright ban",
        "gloss": "彻底禁用（把 AI 挡在门外）",
        "dir": "out"
      },
      {
        "chunk": "regulate its use",
        "gloss": "规范使用（把使用收进规则）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "either … or",
        "judge": "钉范围：两种做法二选一，不是兼有"
      },
      {
        "word": "According to",
        "judge": "钉范围：结论限于本研究样本"
      },
      {
        "word": "within",
        "judge": "钉范围：只管企业内部，不涉外部"
      }
    ],
    "reading": "四分之一企业 对 AI 施加限制，方向往内（收权、立规或禁用）；若出题，正确项必是「部分企业已开始约束 AI 使用」方向",
    "predict": "若出题，正确项必是「企业以禁用或立规管控 AI」方向",
    "gist10": "四分之一企业已管控",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有企业都已禁用 AI",
        "by": "25%（只是四分之一）"
      },
      {
        "type": "偷换概念",
        "text": "25% 的员工违规使用 AI",
        "by": "within their organisations（25% 指企业）"
      },
      {
        "type": "正反颠倒",
        "text": "企业普遍支持自由使用 AI",
        "by": "ban … or regulate"
      }
    ]
  },
  "y2026-r2-p2-s7": {
    "clauses": [
      "主句：some employees choose to break the rules",
      "让步状语（with 复合结构）：with these policies in place",
      "非谓语（不定式）：to break the rules（choose 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "choose",
        "gloss": "选择（主动取向）",
        "dir": "flat"
      },
      {
        "chunk": "to break the rules",
        "gloss": "违反规定（把约束顶开）",
        "dir": "out"
      },
      {
        "chunk": "in place",
        "gloss": "已落实到位（把政策收进制度）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前面「企业已管控」被这句推翻，重心在违规仍发生"
      },
      {
        "word": "even",
        "judge": "递进：把让步推到「政策已到位」的极限"
      },
      {
        "word": "some",
        "judge": "钉范围：只是部分员工，不是全部"
      }
    ],
    "reading": "部分员工 对 企业政策 违抗，方向往外（把约束顶开）；若出题，正确项必是「管控之下仍有违规」方向",
    "predict": "若出题，正确项必是「政策未能阻止部分员工使用 AI」方向",
    "gist10": "政策到位仍有人违规",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "政策到位后违规现象消失",
        "by": "But … choose to break the rules"
      },
      {
        "type": "以偏概全",
        "text": "所有员工都不守规矩",
        "by": "some employees"
      },
      {
        "type": "无中生有",
        "text": "企业因此撤销了 AI 政策",
        "by": "with these policies in place（政策仍在）"
      }
    ]
  },
  "y2026-r2-p2-s8": {
    "clauses": [
      "主句一：They have their reasons",
      "宾语从句：that using AI increases their productivity",
      "非谓语（动名词）：using AI（从句主语）",
      "主句二：some even feel (that) AI offers more help than their human colleagues"
    ],
    "verbs": [
      {
        "chunk": "have their reasons",
        "gloss": "自有理由（为行为找依据）",
        "dir": "flat"
      },
      {
        "chunk": "report",
        "gloss": "报告、表示（给出说法）",
        "dir": "flat"
      },
      {
        "chunk": "using AI increases",
        "gloss": "使用 AI 提升（把产出做大）",
        "dir": "out"
      },
      {
        "chunk": "offers more help",
        "gloss": "提供更多帮助（向外给出）",
        "dir": "out"
      },
      {
        "chunk": "feel",
        "gloss": "觉得（主观判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：从「提高效率」加码到「胜过同事」"
      },
      {
        "word": "even",
        "judge": "递进：程度再上一层，出乎意料"
      },
      {
        "word": "than",
        "judge": "比较基准：与人类同事提供的帮助相比"
      },
      {
        "word": "around",
        "judge": "钉范围：约数，非精确 63%"
      }
    ],
    "reading": "员工 从 AI 获得效率与帮助，方向往外（AI 向人输出帮助，人因此更愿用）；若出题，正确项必是「AI 在工作中作用显著」方向",
    "predict": "若出题，正确项必是「AI 对工作帮助大」方向",
    "gist10": "违规因工具提效明显",
    "traps": [
      {
        "type": "偷换概念",
        "text": "员工违规是为了与同事竞争",
        "by": "than their human colleagues（比的是帮助多少，不是竞争）"
      },
      {
        "type": "过度推断",
        "text": "AI 已能完全取代人类同事",
        "by": "offers more help（只说帮助更多，未说取代）"
      },
      {
        "type": "无中生有",
        "text": "63% 的员工因违规被处罚",
        "by": "report that using AI increases their productivity（只说提效，未提处罚）"
      }
    ]
  },
  "y2026-r2-p3-s1": {
    "clauses": [
      "主句：The situation presents a delicate balance",
      "非谓语（动名词）：leveraging AI for its productivity gains",
      "非谓语（动名词）：risking confidential data exposure",
      "介词短语：between … and …（天平两端）"
    ],
    "verbs": [
      {
        "chunk": "presents",
        "gloss": "呈现（摆出局面）",
        "dir": "flat"
      },
      {
        "chunk": "leveraging",
        "gloss": "借力利用（把 AI 拉来用）",
        "dir": "in"
      },
      {
        "chunk": "risking",
        "gloss": "冒着……风险（把风险揽下来）",
        "dir": "in"
      },
      {
        "chunk": "data exposure",
        "gloss": "数据外泄（信息被推到外面）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "between … and",
        "judge": "比较基准：把收益与风险放上同一架天平"
      }
    ],
    "reading": "局面 对 企业 摆出两难，方向中性（收益与风险对拉）；若出题，正确项必是「用 AI 需在效率与泄密间权衡」方向",
    "predict": "若出题，正确项必是「效率与风险并存、需要权衡」方向",
    "gist10": "效率与泄密两难",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "AI 只有效率收益、没有风险",
        "by": "risking confidential data exposure"
      },
      {
        "type": "过度推断",
        "text": "企业因此应当放弃使用 AI",
        "by": "a delicate balance（只说要平衡，未说放弃）"
      },
      {
        "type": "偷换概念",
        "text": "个人隐私泄露是主要问题",
        "by": "confidential data（说的是企业机密数据）"
      }
    ]
  },
  "y2026-r2-p3-s2": {
    "clauses": [
      "主句：Employers need to manage AI tools",
      "非谓语（不定式）：to manage AI tools（need 的宾语）",
      "介词短语：with the same level of care as any other form of data sharing or storage"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（提出义务）",
        "dir": "in"
      },
      {
        "chunk": "to manage",
        "gloss": "管理（把工具纳入掌控）",
        "dir": "in"
      },
      {
        "chunk": "data sharing",
        "gloss": "数据共享（把数据给出去）",
        "dir": "out"
      },
      {
        "chunk": "storage",
        "gloss": "存储（把数据收起来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "the same … as",
        "judge": "比较基准：AI 工具与既有数据管理同等对待"
      },
      {
        "word": "any other",
        "judge": "钉范围：把 AI 归入「数据」这一整类，不搞特殊"
      }
    ],
    "reading": "雇主 对 AI 工具 施加同等管控，方向往内（收进既有数据管理框架）；若出题，正确项必是「AI 应按数据处理标准管理」方向",
    "predict": "若出题，正确项必是「把 AI 纳入常规数据管理」方向",
    "gist10": "工具管理比照数据",
    "traps": [
      {
        "type": "偷换概念",
        "text": "雇主应禁止员工共享数据",
        "by": "the same level of care（是同等谨慎，不是禁止）"
      },
      {
        "type": "过度推断",
        "text": "AI 工具比其他数据更危险",
        "by": "the same … as（是同等对待，未分高下）"
      },
      {
        "type": "无中生有",
        "text": "雇主须购买专门的数据存储设备",
        "by": "manage AI tools（未提设备）"
      }
    ]
  },
  "y2026-r2-p3-s3": {
    "clauses": [
      "主句一：There’s also a knowledge gap",
      "定语从句：that needs to be addressed",
      "主句二：40% of individuals surveyed are unsure about …",
      "宾语从句（介词 about 后）：who retains ownership over the content",
      "非谓语（过去分词）：produced by AI / surveyed"
    ],
    "verbs": [
      {
        "chunk": "needs to be addressed",
        "gloss": "需要被解决（把缺口补上）",
        "dir": "in"
      },
      {
        "chunk": "are unsure about",
        "gloss": "不确定（认知悬空）",
        "dir": "flat"
      },
      {
        "chunk": "retains ownership",
        "gloss": "保有所有权（把权利留住）",
        "dir": "in"
      },
      {
        "chunk": "produced by AI",
        "gloss": "由 AI 生成（内容被产出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在管理问题之外再加一层认知问题"
      },
      {
        "word": "about",
        "judge": "钉范围：不确定的对象被限定为「谁拥有内容」"
      },
      {
        "word": "over",
        "judge": "钉范围：所有权针对的标的物是内容"
      }
    ],
    "reading": "四成受访者 对 内容归属 说不清，方向中性（认知缺口）；若出题，正确项必是「AI 内容归属存在认知盲区」方向",
    "predict": "若出题，正确项必是「人们对 AI 内容权属不清楚」方向",
    "gist10": "四成人不知内容归谁",
    "traps": [
      {
        "type": "偷换概念",
        "text": "40% 的人不知道如何使用 AI",
        "by": "who retains ownership over the content（是不知归属，不是不会用）"
      },
      {
        "type": "以偏概全",
        "text": "所有人都搞不清内容归属",
        "by": "40% of individuals surveyed（四成受访者）"
      },
      {
        "type": "无中生有",
        "text": "法律已明确 AI 内容的归属",
        "by": "needs to be addressed（缺口仍需解决）"
      }
    ]
  },
  "y2026-r2-p3-s4": {
    "clauses": [
      "主句：businesses can positively shift the AI landscape",
      "非谓语（动名词）：instilling best practices in AI engagement",
      "非谓语（动名词）：creating policies that evolve with the technology",
      "定语从句：that evolve with the technology"
    ],
    "verbs": [
      {
        "chunk": "instilling",
        "gloss": "灌输（把规范灌进人心）",
        "dir": "in"
      },
      {
        "chunk": "creating policies",
        "gloss": "制定政策（把规则立起来）",
        "dir": "in"
      },
      {
        "chunk": "evolve with",
        "gloss": "随……演进（跟着技术变）",
        "dir": "flat"
      },
      {
        "chunk": "can positively shift",
        "gloss": "积极改变（把局面推过去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "By",
        "judge": "钉范围：手段被限定为「灌输实践 + 制定政策」两件事"
      },
      {
        "word": "that",
        "judge": "钉范围：政策必须是会随技术更新的那种"
      },
      {
        "word": "positively",
        "judge": "钉范围：改变的方向被限定为正面"
      }
    ],
    "reading": "企业 对 AI 格局 施加正向改造，方向往外（把好实践推出去）；若出题，正确项必是「企业以实践加动态政策改善 AI 应用」方向",
    "predict": "若出题，正确项必是「企业主动调整管理以适应 AI」方向",
    "gist10": "立规灌实践可改格局",
    "traps": [
      {
        "type": "偷换概念",
        "text": "企业应提高 AI 生成内容的质量",
        "by": "policies that evolve with the technology（讲政策更新，不是内容质量）"
      },
      {
        "type": "过度推断",
        "text": "企业能彻底消除 AI 风险",
        "by": "positively shift（只是改善格局，未说消除）"
      },
      {
        "type": "无中生有",
        "text": "企业应公开数据来源",
        "by": "instilling best practices（未提数据来源透明）"
      }
    ]
  },
  "y2026-r2-p4-s1": {
    "clauses": [
      "主句：it’s up to us to navigate its usage cautiously",
      "非谓语（不定式，真主语）：to navigate its usage cautiously",
      "非谓语（不定式，potential 的后置定语）：to simplify …, do the admin and enhance the work experience",
      "目的状语从句：so it supports us without compromising our privacy",
      "介词短语（状语）：With AI’s potential …"
    ],
    "verbs": [
      {
        "chunk": "to simplify",
        "gloss": "简化（把复杂收拢）",
        "dir": "in"
      },
      {
        "chunk": "do the admin",
        "gloss": "处理行政杂务（把活干完）",
        "dir": "out"
      },
      {
        "chunk": "enhance",
        "gloss": "提升（把体验往上推）",
        "dir": "out"
      },
      {
        "chunk": "navigate its usage",
        "gloss": "把握用法（驾驭、掌舵）",
        "dir": "in"
      },
      {
        "chunk": "without compromising",
        "gloss": "不损害（守住底线）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "With",
        "judge": "钉范围：整句结论建立在「AI 有这些潜力」的前提上"
      },
      {
        "word": "so",
        "judge": "钉范围：目的被限定为「帮我们但不牺牲隐私」"
      },
      {
        "word": "without",
        "judge": "钉范围：以「不损害隐私」为底线条件"
      }
    ],
    "reading": "我们 对 AI 用法 主动驾驭，方向往内（收紧使用边界）；若出题，正确项必是「使用 AI 需自我约束以护隐私」方向",
    "predict": "若出题，正确项必是「谨慎使用、隐私优先」方向",
    "gist10": "用工具须自守分寸",
    "traps": [
      {
        "type": "无中生有",
        "text": "AI 会自动保护用户隐私",
        "by": "without compromising our privacy（是我们做到，不是 AI 保证）"
      },
      {
        "type": "偷换概念",
        "text": "应由企业替员工把握 AI 用法",
        "by": "it’s up to us（责任在我们自己）"
      },
      {
        "type": "过度推断",
        "text": "AI 的潜力必然带来隐私损失",
        "by": "potential … so it supports us（是两面可能，非必然）"
      }
    ]
  },
  "y2026-r2-p4-s2": {
    "clauses": [
      "主句：There’s no need to back away from progress",
      "非谓语（不定式）：to back away from progress（need 的后置定语）",
      "条件状语从句：as long as we’re equipped with the knowledge and tools to make sure …",
      "非谓语（不定式）：to make sure AI remains a friend（目的状语）",
      "宾语从句：AI remains a friend"
    ],
    "verbs": [
      {
        "chunk": "back away from",
        "gloss": "从……退缩（往后撤）",
        "dir": "in"
      },
      {
        "chunk": "are equipped with",
        "gloss": "具备（把知识工具配齐）",
        "dir": "in"
      },
      {
        "chunk": "to make sure",
        "gloss": "确保（把结果钉住）",
        "dir": "in"
      },
      {
        "chunk": "remains a friend",
        "gloss": "仍是朋友（状态延续）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "as long as",
        "judge": "钉范围：只在「具备知识工具」的前提下成立"
      },
      {
        "word": "no need",
        "judge": "钉范围：否定的是必要性，不是可能性"
      }
    ],
    "reading": "我们 对 技术进展 选择不退缩，方向往内（先武装自己再前行）；若出题，正确项必是「有准备就不必回避 AI」方向",
    "predict": "若出题，正确项必是「不必排斥进步，前提是备好知识工具」方向",
    "gist10": "有备则不必退避",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "我们应当远离 AI 以求安全",
        "by": "no need to back away"
      },
      {
        "type": "过度推断",
        "text": "只要有好工具，AI 就一定安全",
        "by": "as long as … to make sure（是条件，不是保证）"
      },
      {
        "type": "偷换概念",
        "text": "AI 本身已经是可靠的朋友",
        "by": "remains a friend（要靠我们确保，才可能仍是）"
      }
    ]
  },
  "y2026-r2-p4-s3": {
    "clauses": [
      "主句：this is …",
      "表语从句：where the challenge lies"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "lies",
        "gloss": "在于（把难点定位在此）",
        "dir": "flat"
      },
      {
        "chunk": "this is where",
        "gloss": "正是在此处（把焦点收拢）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：肯定之后继续推进到难点"
      },
      {
        "word": "where",
        "judge": "钉范围：把挑战限定在「此处」这一点上"
      }
    ],
    "reading": "作者 把 挑战 定位在此处，方向中性（点明难点位置）；若出题，正确项必是「真正的难点还在后面」方向",
    "predict": "若出题，正确项必是「难点在于辨别产品」方向",
    "gist10": "难点正在这里",
    "traps": [
      {
        "type": "答非所问",
        "text": "本句提出了解决办法",
        "by": "the challenge lies（只点难点，未给方案）"
      },
      {
        "type": "过度推断",
        "text": "挑战已经无法克服",
        "by": "lies（只说存在，未说无解）"
      },
      {
        "type": "偷换概念",
        "text": "这是 AI 带来的好处",
        "by": "challenge（是挑战不是好处）"
      }
    ]
  },
  "y2026-r2-p4-s4": {
    "clauses": [
      "主句：There are so many products out there",
      "非谓语（现在分词被动）：being promoted with huge advertising and marketing budgets",
      "结果状语从句：that it’s easy to fall victim",
      "非谓语（不定式）：to fall victim（真主语）"
    ],
    "verbs": [
      {
        "chunk": "are … products",
        "gloss": "存在（产品大量在市面上）",
        "dir": "flat"
      },
      {
        "chunk": "being promoted",
        "gloss": "被推广（往外推销）",
        "dir": "out"
      },
      {
        "chunk": "fall victim",
        "gloss": "成为受害者（被卷进去）",
        "dir": "in"
      },
      {
        "chunk": "is easy",
        "gloss": "很容易（门槛极低）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "so … that",
        "judge": "钉范围：产品多到「容易受害」的程度才触发结果"
      },
      {
        "word": "with",
        "judge": "钉范围：推广靠的是广告与营销预算这一手段"
      }
    ],
    "reading": "商家 对 消费者 强力推销，方向往外（产品被推出来，人被卷进去）；若出题，正确项必是「产品太多让人难辨而上当」方向",
    "predict": "若出题，正确项必是「认知不足使人容易上当」方向",
    "gist10": "产品太多易上当",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "产品太少所以人容易挑错",
        "by": "so many products"
      },
      {
        "type": "偷换概念",
        "text": "广告预算高说明产品质量好",
        "by": "being promoted with huge … budgets（只说推广力度，未说质量）"
      },
      {
        "type": "过度推断",
        "text": "所有人都会上当受害",
        "by": "it’s easy to fall victim（只是容易，非必然）"
      }
    ]
  },
  "y2026-r2-p5-s1": {
    "clauses": [
      "主句：we can create a future",
      "非谓语（动名词）：building a culture of digital responsibility（by 的宾语）",
      "定语从句：where AI can help us without spilling the beans",
      "介词短语：without spilling the beans（伴随否定）"
    ],
    "verbs": [
      {
        "chunk": "building a culture",
        "gloss": "培育文化（一点点往里养成）",
        "dir": "in"
      },
      {
        "chunk": "can create",
        "gloss": "创造（把未来做出来）",
        "dir": "out"
      },
      {
        "chunk": "can help",
        "gloss": "帮助（向外给予）",
        "dir": "out"
      },
      {
        "chunk": "spilling the beans",
        "gloss": "泄密、说漏嘴（把秘密倒出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前面「风险重重」被这句转向出路，重心在此"
      },
      {
        "word": "by",
        "judge": "钉范围：出路被限定为「培育数字责任文化」这一手段"
      },
      {
        "word": "without",
        "judge": "钉范围：帮忙必须以「不泄密」为边界"
      }
    ],
    "reading": "我们 对 未来 主动塑造，方向先内后外（先建责任文化，再创造新格局）；若出题，正确项必是「建文化可兼顾效率与保密」方向",
    "predict": "若出题，正确项必是「内部培育责任文化是可行出路」方向",
    "gist10": "建责任文化可两全",
    "traps": [
      {
        "type": "字面含义",
        "text": "我们会把豆子撒出去",
        "by": "spilling the beans（习语，意为泄密）"
      },
      {
        "type": "正反颠倒",
        "text": "AI 无法既帮忙又保密",
        "by": "without spilling the beans（明确说可以两全）"
      },
      {
        "type": "无中生有",
        "text": "应彻底停止使用 AI",
        "by": "can help us（仍要用 AI，只是不泄密）"
      }
    ]
  }
};

window.KAOYAN_VERB_2026.reading3 = {
  "y2026-r3-p1-s1": {
    "clauses": [
      "时间状语（介词短语）：Since the 2008 launch of the high-speed rail network between Rome and Milan",
      "主句：trains have become the preferred means of travel across Italy",
      "非谓语（过去分词作定语）：preferred（修饰 means）",
      "介词短语后置：for locals and tourists alike（限定受益人群）"
    ],
    "verbs": [
      {
        "chunk": "the 2008 launch",
        "gloss": "2008 年开通（网络被推出）",
        "dir": "out"
      },
      {
        "chunk": "have become",
        "gloss": "已成为（地位转变）",
        "dir": "flat"
      },
      {
        "chunk": "preferred",
        "gloss": "被人们优先选中（人往它这边靠）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Since",
        "judge": "钉范围：把「首选地位」限定在 2008 年开通之后"
      },
      {
        "word": "alike",
        "judge": "递进：本地人与游客一并适用，不分人群"
      }
    ],
    "reading": "高铁网络 对 意大利出行 完成替代，方向正（火车变成首选，人被收进铁路）",
    "predict": "若出题，正确项必是「高铁广受欢迎、成为主流选择」方向",
    "gist10": "高铁成出行首选",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "高铁被游客视为过时设施",
        "by": "preferred means of travel（首选，不是过时）"
      },
      {
        "type": "偷换概念",
        "text": "高铁只服务本地通勤者",
        "by": "for locals and tourists alike（两类人都在内）"
      },
      {
        "type": "无中生有",
        "text": "高铁票价低于普通列车",
        "by": "全句只提 preferred，未比较任何票价"
      }
    ]
  },
  "y2026-r3-p1-s2": {
    "clauses": [
      "主句：Fast trains can cover the 500km",
      "非谓语：无（can cover 即谓语）",
      "介词短语作定语：between the two cities",
      "介词短语作状语：in three hours"
    ],
    "verbs": [
      {
        "chunk": "can cover",
        "gloss": "能跑完（能力判定）",
        "dir": "flat"
      },
      {
        "chunk": "cover the 500km",
        "gloss": "把 500 公里整段吃下",
        "dir": "in"
      },
      {
        "chunk": "in three hours",
        "gloss": "把行程压进三小时（时间被收窄）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "in three hours",
        "judge": "钉范围：限定跑完这段距离所需的时间"
      }
    ],
    "reading": "快速列车 对 500 公里路程 三小时跑完，方向中性（纯能力描述）",
    "predict": "若出题，正确项必是「高铁用时短、效率高」方向",
    "gist10": "高铁三小时跑五百公里",
    "traps": [
      {
        "type": "字面含义",
        "text": "高铁覆盖了 500 公里的铁路网",
        "by": "cover the 500km（宾语是距离，意为跑完）"
      },
      {
        "type": "偷换概念",
        "text": "两城之间相距三小时车程",
        "by": "the 500km 与 in three hours（距离与时间分开给）"
      },
      {
        "type": "过度推断",
        "text": "所有列车都能三小时到达",
        "by": "Fast trains（只限定快速列车）"
      }
    ]
  },
  "y2026-r3-p1-s3": {
    "clauses": [
      "主句：The network also connects Naples, Bologna, Florence and Turin",
      "并列宾语：Naples, Bologna, Florence and Turin（四个专名并列，非从句）",
      "无从句、无非谓语：全句只有一套主谓"
    ],
    "verbs": [
      {
        "chunk": "connects",
        "gloss": "连接（把城市收进同一张网）",
        "dir": "in"
      },
      {
        "chunk": "also connects",
        "gloss": "还连接（覆盖面继续加码）",
        "dir": "in"
      },
      {
        "chunk": "connects … and …",
        "gloss": "四城并联（受事被串成一线）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在已提到的两城之外继续追加覆盖"
      },
      {
        "word": "and",
        "judge": "并列：四个城市同作宾语，无主次之分"
      }
    ],
    "reading": "铁路网 对 四座城市 完成接入，方向往里（更多城市被纳入网络）",
    "predict": "若出题，正确项必是「网络覆盖多城」方向",
    "gist10": "网络覆盖四座城市",
    "traps": [
      {
        "type": "以偏概全",
        "text": "该网络只连接罗马和米兰",
        "by": "also connects Naples, Bologna, Florence and Turin"
      },
      {
        "type": "无中生有",
        "text": "这四座城市之间也通高铁",
        "by": "全句只说被 network 连接，未说彼此直连"
      },
      {
        "type": "偷换概念",
        "text": "网络连接的是四座机场",
        "by": "Naples、Bologna 等均为城市名"
      }
    ]
  },
  "y2026-r3-p1-s4": {
    "clauses": [
      "主句：it is the best option",
      "介词短语作状语：In many cases",
      "插入介词短语：in terms of travel time and cost",
      "介词短语：for both leisure and business travellers"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定为最佳）",
        "dir": "flat"
      },
      {
        "chunk": "In many cases",
        "gloss": "多数情形下（把结论收窄）",
        "dir": "in"
      },
      {
        "chunk": "in terms of travel time and cost",
        "gloss": "按时间与成本衡量（限定比较基准）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In many cases",
        "judge": "钉范围：结论只在多数情形成立，不是全部"
      },
      {
        "word": "both … and",
        "judge": "并列：休闲与商务两类旅客一并适用"
      }
    ],
    "reading": "高铁 对 两类旅客 提供最优选择，方向正（人往铁路这边选）",
    "predict": "若出题，正确项必是「高铁是主流优选」方向",
    "gist10": "高铁是多数人的最优选",
    "traps": [
      {
        "type": "过度推断",
        "text": "高铁在任何情况下都是最佳选择",
        "by": "In many cases（只限多数情形）"
      },
      {
        "type": "偷换概念",
        "text": "高铁只在时间上占优",
        "by": "travel time and cost（时间与成本两项）"
      },
      {
        "type": "答非所问",
        "text": "本句比较了高铁与飞机的票价",
        "by": "全句未出现飞机或其他交通工具"
      }
    ]
  },
  "y2026-r3-p3-s1": {
    "clauses": [
      "主句：This is why …（why 引导表语从句）",
      "表语从句主干：the recent severe delays have thrown the rail industry into chaos",
      "非谓语（过去分词）：caused by numerous maintenance works（修饰 delays）",
      "定语从句：when most people head on holiday（修饰 a time）",
      "非限定定语从句：which matters for business in a country where …"
    ],
    "verbs": [
      {
        "chunk": "have thrown … into chaos",
        "gloss": "把行业甩进混乱",
        "dir": "out"
      },
      {
        "chunk": "caused by",
        "gloss": "由……造成（把混乱推出来）",
        "dir": "out"
      },
      {
        "chunk": "head on holiday",
        "gloss": "奔赴度假（人往外走）",
        "dir": "out"
      },
      {
        "chunk": "matters for business",
        "gloss": "事关生意成败",
        "dir": "flat"
      },
      {
        "chunk": "accounts for",
        "gloss": "占（比例）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "This is why",
        "judge": "取前舍后：前半只是现象，重心落在 why 之后的后果"
      },
      {
        "word": "at a time when",
        "judge": "钉范围：延误正好落在出行高峰这个时点"
      },
      {
        "word": "which",
        "judge": "递进：把后果从交通层面推到经济层面"
      }
    ],
    "reading": "维修工程 对 铁路行业 造成严重延误并推入混乱，方向反（负面），且恰逢假期放大经济冲击",
    "predict": "若出题，正确项必是「延误严重、波及经济」方向",
    "gist10": "维修致延误全国混乱",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "维修工程提升了准点率与运力",
        "by": "severe delays 与 thrown … into chaos"
      },
      {
        "type": "偷换概念",
        "text": "混乱的起因是假期旅客太多",
        "by": "caused by numerous maintenance works"
      },
      {
        "type": "过度推断",
        "text": "意大利旅游业将因此崩溃",
        "by": "matters for business（只说事关重大，未言崩溃）"
      }
    ]
  },
  "y2026-r3-p4-s1": {
    "clauses": [
      "主句：Disruptions have become increasingly frequent",
      "with 复合结构（伴随状语）：with train delays now a fixture",
      "介词短语：in Italian media coverage",
      "无从句：全句只有一套主谓"
    ],
    "verbs": [
      {
        "chunk": "have become",
        "gloss": "已变得（状态演变）",
        "dir": "flat"
      },
      {
        "chunk": "increasingly frequent",
        "gloss": "越来越频繁（频率加码）",
        "dir": "in"
      },
      {
        "chunk": "now a fixture",
        "gloss": "如今成了固定节目（常态化）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：把主句判断放进「晚点已常态化」这个背景"
      },
      {
        "word": "now",
        "judge": "钉范围：限定为当下的状态"
      },
      {
        "word": "increasingly",
        "judge": "递进：程度还在往上加"
      }
    ],
    "reading": "运营中断 对 铁路服务 持续加剧并常态化，方向反（负面固化）",
    "predict": "若出题，正确项必是「晚点已成常态」方向",
    "gist10": "晚点成了媒体常客",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "列车晚点已明显减少",
        "by": "increasingly frequent"
      },
      {
        "type": "以偏概全",
        "text": "所有列车每天都会晚点",
        "by": "a fixture in media coverage（只说报道常见）"
      },
      {
        "type": "偷换概念",
        "text": "是媒体炒作制造了晚点",
        "by": "with train delays … a fixture（晚点是被报道的对象）"
      }
    ]
  },
  "y2026-r3-p4-s2": {
    "clauses": [
      "主句：Ferrovie dello Stato Italiane said …",
      "同位语：the publicly controlled group",
      "定语从句：that owns train operator Trenitalia and the national train network RFI",
      "宾语从句：23 percent of all high-speed trains were late in 2023",
      "省略关系词的定语从句：it operated（修饰 trains）"
    ],
    "verbs": [
      {
        "chunk": "said",
        "gloss": "表示（给出官方口径）",
        "dir": "flat"
      },
      {
        "chunk": "owns",
        "gloss": "旗下拥有（把两家机构收进集团）",
        "dir": "in"
      },
      {
        "chunk": "operated",
        "gloss": "运营（日常开行）",
        "dir": "flat"
      },
      {
        "chunk": "were late",
        "gloss": "晚点（没按时到）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：运营商与路网公司同属该集团"
      },
      {
        "word": "in 2023",
        "judge": "钉范围：数据只覆盖 2023 年"
      }
    ],
    "reading": "铁路集团 对 自身服务 承认近四分之一晚点，方向反（自曝负面数据）",
    "predict": "若出题，正确项必是「晚点普遍存在」方向",
    "gist10": "近四分之一高铁晚点",
    "traps": [
      {
        "type": "偷换概念",
        "text": "23% 的高铁线路已经停运",
        "by": "were late（晚点，不是停运）"
      },
      {
        "type": "答非所问",
        "text": "集团解释了晚点的根本原因",
        "by": "said … were late（只给数据，原因在下一段）"
      },
      {
        "type": "以偏概全",
        "text": "意大利全部列车都晚点",
        "by": "23 percent of all high-speed trains"
      }
    ]
  },
  "y2026-r3-p5-s1": {
    "clauses": [
      "主句：The huge improvements partly explained the disruption",
      "倒装引述：said Ferrovie（即 Ferrovie said）",
      "介词短语作定语：in Italy’s obsolete infrastructure",
      "非谓语：无"
    ],
    "verbs": [
      {
        "chunk": "explained",
        "gloss": "解释了（把原因归到某处）",
        "dir": "flat"
      },
      {
        "chunk": "partly explained",
        "gloss": "部分归因（原因只收一部分进来）",
        "dir": "in"
      },
      {
        "chunk": "said",
        "gloss": "表示（转述口径）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "partly",
        "judge": "钉范围：只承认部分原因，排除「唯一原因」"
      }
    ],
    "reading": "铁路公司 对 运营中断 作出部分归因，方向中性（承认施工是原因之一）",
    "predict": "若出题，正确项必是「升级改造是延误的部分原因」方向",
    "gist10": "改造是延误部分原因",
    "traps": [
      {
        "type": "过度推断",
        "text": "施工改造是延误的唯一原因",
        "by": "partly"
      },
      {
        "type": "偷换概念",
        "text": "是陈旧的设施本身导致了延误",
        "by": "improvements in … infrastructure（说的是改造，不是设施老化）"
      },
      {
        "type": "正反颠倒",
        "text": "升级工程与延误毫无关系",
        "by": "explained（明确建立因果关系）"
      }
    ]
  },
  "y2026-r3-p5-s2": {
    "clauses": [
      "主句：RFI is the single largest European recovery fund beneficiary",
      "同位语：the network operator",
      "with 介词短语：with planned investments of €24bn by 2026",
      "非谓语：无"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（身份判定）",
        "dir": "flat"
      },
      {
        "chunk": "beneficiary",
        "gloss": "受益（从基金里收进资金）",
        "dir": "in"
      },
      {
        "chunk": "planned investments",
        "gloss": "计划投入（把钱投进基建）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：用投资计划限定「最大受益方」的具体内容"
      },
      {
        "word": "by 2026",
        "judge": "钉范围：把投资额钉在 2026 年这个截止点"
      }
    ],
    "reading": "RFI 从 复苏基金 收进最大份额并计划投出，方向往里（资金被纳入基建）",
    "predict": "若出题，正确项必是「投资规模大、资金已落实」方向",
    "gist10": "复苏基金最大受益方",
    "traps": [
      {
        "type": "偷换概念",
        "text": "RFI 是欧洲最大的铁路公司",
        "by": "recovery fund beneficiary（是基金受益方，不是规模第一）"
      },
      {
        "type": "过度推断",
        "text": "240 亿欧元已经全部到账",
        "by": "planned investments（只是计划）"
      },
      {
        "type": "正反颠倒",
        "text": "RFI 是复苏基金的出资方",
        "by": "beneficiary（受益方）"
      }
    ]
  },
  "y2026-r3-p5-s3": {
    "clauses": [
      "主句：Ferrovie will invest a total of €124bn in infrastructure",
      "介词短语：of €124bn（说明 total 的数额）",
      "介词短语：in infrastructure（投资去向）",
      "介词短语：over the next 10 years（时间跨度）"
    ],
    "verbs": [
      {
        "chunk": "will invest",
        "gloss": "将投入（把钱投出去）",
        "dir": "out"
      },
      {
        "chunk": "invest … in infrastructure",
        "gloss": "投向基建（资金外流到工程）",
        "dir": "out"
      },
      {
        "chunk": "a total of €124bn",
        "gloss": "总额一千二百四十亿（资金规模）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "over the next 10 years",
        "judge": "钉范围：限定投资发生的时间跨度"
      },
      {
        "word": "in infrastructure",
        "judge": "钉范围：限定资金去向"
      }
    ],
    "reading": "铁路公司 对 基础设施 投出巨额资金，方向往外（资金流向建设）",
    "predict": "若出题，正确项必是「长期大额投入基建」方向",
    "gist10": "十年投千亿欧元",
    "traps": [
      {
        "type": "偷换概念",
        "text": "1240 亿欧元用于补贴票价",
        "by": "in infrastructure"
      },
      {
        "type": "过度推断",
        "text": "投资效果已经显现",
        "by": "will invest（将来时，尚未发生）"
      },
      {
        "type": "字面含义",
        "text": "over 表示「超过十年」",
        "by": "over the next 10 years（表跨度）"
      }
    ]
  },
  "y2026-r3-p6-s1": {
    "clauses": [
      "主句：But lack of capacity is another problem",
      "介词短语作定语：of capacity",
      "非谓语：无"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定为问题）",
        "dir": "flat"
      },
      {
        "chunk": "lack of capacity",
        "gloss": "运力不足（供给收不上来）",
        "dir": "in"
      },
      {
        "chunk": "is another problem",
        "gloss": "又是一个卡点（问题叠加）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前段的改造利好让位，重心落在新问题上"
      },
      {
        "word": "another",
        "judge": "递进：这是叠加的第二个问题，不是替代"
      }
    ],
    "reading": "运力 对 铁路网络 构成新瓶颈，方向反（供给不足）",
    "predict": "若出题，正确项必是「运力有限是又一成因」方向",
    "gist10": "运力不足是新问题",
    "traps": [
      {
        "type": "偷换概念",
        "text": "基础设施老化是另一个问题",
        "by": "lack of capacity"
      },
      {
        "type": "答非所问",
        "text": "本句解释了运力不足的成因",
        "by": "another problem（只点出问题，未解释原因）"
      },
      {
        "type": "过度推断",
        "text": "运力不足根本无法解决",
        "by": "全句未出现任何「无解」表述"
      }
    ]
  },
  "y2026-r3-p6-s2": {
    "clauses": [
      "主句：Transport economist Andrea Giuricin said …",
      "宾语从句分句一：the planned investments would bring improvements",
      "宾语从句分句二：disruptions in the meantime were inevitable",
      "介词短语作状语：in the meantime"
    ],
    "verbs": [
      {
        "chunk": "said",
        "gloss": "表示（转述判断）",
        "dir": "flat"
      },
      {
        "chunk": "would bring improvements",
        "gloss": "会带来改善",
        "dir": "out"
      },
      {
        "chunk": "were inevitable",
        "gloss": "不可避免（收不住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：改善只是铺垫，重心在「中断难免」"
      },
      {
        "word": "in the meantime",
        "judge": "钉范围：限定在投资见效前的过渡期"
      }
    ],
    "reading": "经济学家 对 投资效果 给出「长期利好、短期阵痛」判断，方向中性",
    "predict": "若出题，正确项必是「改善需时间、短期中断难免」方向",
    "gist10": "长期改善短期难免中断",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "投资会立刻消除所有中断",
        "by": "in the meantime … were inevitable"
      },
      {
        "type": "偷换概念",
        "text": "中断是投资不足造成的",
        "by": "本句只说投资带来改善，未把中断归因于投资不足"
      },
      {
        "type": "过度推断",
        "text": "投资最终也无法改善服务",
        "by": "would bring improvements"
      }
    ]
  },
  "y2026-r3-p6-s3": {
    "clauses": [
      "分句一：We have a mixed system",
      "存在句：there is no spare capacity",
      "时间状语从句：as soon as there’s a hiccup on the line",
      "分句三：the situation becomes highly complex",
      "引述：he said"
    ],
    "verbs": [
      {
        "chunk": "have a mixed system",
        "gloss": "采用混合系统（拥有）",
        "dir": "flat"
      },
      {
        "chunk": "there is no spare capacity",
        "gloss": "没有备用运力（余量收不上来）",
        "dir": "in"
      },
      {
        "chunk": "becomes highly complex",
        "gloss": "变得极其复杂",
        "dir": "flat"
      },
      {
        "chunk": "said",
        "gloss": "说（转述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：三个分句同向叠加，把困境层层加码"
      },
      {
        "word": "as soon as",
        "judge": "钉范围：限定触发条件是「一出小故障」"
      }
    ],
    "reading": "混合系统 对 故障 毫无缓冲，方向反（小故障被放大成复杂局面）",
    "predict": "若出题，正确项必是「系统缺乏冗余、易连锁反应」方向",
    "gist10": "无备用运力易连锁",
    "traps": [
      {
        "type": "字面含义",
        "text": "hiccup 指司机打嗝",
        "by": "on the line（线路上，指小故障）"
      },
      {
        "type": "正反颠倒",
        "text": "系统保有充足备用运力",
        "by": "no spare capacity"
      },
      {
        "type": "过度推断",
        "text": "任何故障都会导致全网瘫痪",
        "by": "becomes highly complex（只是变复杂，未说瘫痪）"
      }
    ]
  },
  "y2026-r3-p6-s4": {
    "clauses": [
      "主句：A mixed system means …",
      "宾语从句：high-speed trains must travel on the regular tracks",
      "并列状语：on certain routes／when passing through large cities",
      "非谓语（现在分词）：passing through large cities"
    ],
    "verbs": [
      {
        "chunk": "means",
        "gloss": "意味着（逻辑蕴含）",
        "dir": "flat"
      },
      {
        "chunk": "must travel",
        "gloss": "必须行驶（被迫受限）",
        "dir": "in"
      },
      {
        "chunk": "passing through",
        "gloss": "穿城而过",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "并列：两种情形任一成立都会触发限制"
      },
      {
        "word": "when",
        "judge": "钉范围：只在穿城这一时段受限"
      }
    ],
    "reading": "混合系统 对 高铁 施加线路限制，方向往里（被迫收进普通轨道）",
    "predict": "若出题，正确项必是「高铁部分区段被迫走普速线」方向",
    "gist10": "高铁部分路段走普速",
    "traps": [
      {
        "type": "偷换概念",
        "text": "高铁在所有区段都走普通轨道",
        "by": "on certain routes／when passing through large cities"
      },
      {
        "type": "无中生有",
        "text": "混合系统降低了高铁票价",
        "by": "全句未提票价"
      },
      {
        "type": "字面含义",
        "text": "mixed system 指混合动力列车",
        "by": "the regular tracks 与 high-speed 的对照，指线路混跑"
      }
    ]
  },
  "y2026-r3-p6-s5": {
    "clauses": [
      "条件状语从句：If there’s congestion or a local train breaks down",
      "从句情形一：there’s congestion",
      "从句情形二：a local train breaks down",
      "主句：the entire high-speed network is affected",
      "插入语：for example"
    ],
    "verbs": [
      {
        "chunk": "breaks down",
        "gloss": "抛锚（车瘫在路上）",
        "dir": "out"
      },
      {
        "chunk": "is affected",
        "gloss": "被波及、被拖累",
        "dir": "in"
      },
      {
        "chunk": "there’s congestion",
        "gloss": "出现拥堵",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：把后果限定在条件成立时"
      },
      {
        "word": "or",
        "judge": "并列：任一情形都能触发同一后果"
      }
    ],
    "reading": "局部故障 对 全网 产生连锁波及，方向反（一处出事全网受累）",
    "predict": "若出题，正确项必是「局部问题波及整张网络」方向",
    "gist10": "一处故障全网受累",
    "traps": [
      {
        "type": "以偏概全",
        "text": "只有普通列车故障才会影响高铁",
        "by": "or there’s congestion（拥堵同样触发）"
      },
      {
        "type": "正反颠倒",
        "text": "高铁网络不受普通列车影响",
        "by": "is affected"
      },
      {
        "type": "过度推断",
        "text": "高铁会因此完全停运",
        "by": "is affected（受影响不等于停运）"
      }
    ]
  },
  "y2026-r3-p7-s1": {
    "clauses": [
      "主句：One of the most important changes is the segregation",
      "省略关系词的定语从句：the upgrades will bring（修饰 changes）",
      "介词短语：of the high-speed line／from the regular one",
      "方式状语：through the construction of underground rail links"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定为关键变化）",
        "dir": "flat"
      },
      {
        "chunk": "will bring",
        "gloss": "将带来（变化被推出）",
        "dir": "out"
      },
      {
        "chunk": "segregation",
        "gloss": "分隔（两条线各归其道）",
        "dir": "in"
      },
      {
        "chunk": "through the construction",
        "gloss": "靠修建（挖出通道）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "through",
        "judge": "钉范围：限定实现分离的手段是修地下连接线"
      },
      {
        "word": "in certain urban centres",
        "judge": "钉范围：只在部分城市中心区实施"
      }
    ],
    "reading": "升级工程 对 高铁与普速线 实施物理分隔，方向往里（各走各道，减少互扰）",
    "predict": "若出题，正确项必是「高铁线与普速线分离」方向",
    "gist10": "高铁普速线路分离",
    "traps": [
      {
        "type": "偷换概念",
        "text": "改造要把普通线路全部拆除",
        "by": "segregation … from the regular one（只是分开）"
      },
      {
        "type": "无中生有",
        "text": "地下连接线将取代所有车站",
        "by": "underground rail links（只提修连接线）"
      },
      {
        "type": "以偏概全",
        "text": "全国所有城市都实行分离",
        "by": "in certain urban centres"
      }
    ]
  },
  "y2026-r3-p8-s1": {
    "clauses": [
      "主句：Improvements will also come from …",
      "定语从句：that RFI has been investing in for years",
      "倒装引述：say experts",
      "介词短语：from the high-density technology and satellite signalling"
    ],
    "verbs": [
      {
        "chunk": "will come from",
        "gloss": "将来自（改善从技术端产出）",
        "dir": "out"
      },
      {
        "chunk": "has been investing in",
        "gloss": "持续投入（钱收进技术）",
        "dir": "in"
      },
      {
        "chunk": "say",
        "gloss": "表示（转述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在分离措施之外再加一条改善来源"
      },
      {
        "word": "for years",
        "judge": "钉范围：限定投入已持续多年"
      }
    ],
    "reading": "技术与信号系统 对 铁路运力 输出改善，方向正（往外给）",
    "predict": "若出题，正确项必是「技术投入带来改善」方向",
    "gist10": "技术与信号带来改善",
    "traps": [
      {
        "type": "偷换概念",
        "text": "改善来自新建车站",
        "by": "high-density technology and satellite signalling"
      },
      {
        "type": "过度推断",
        "text": "投资已使准点率明显回升",
        "by": "will come（将来时，尚未实现）"
      },
      {
        "type": "正反颠倒",
        "text": "RFI 多年未投资信号系统",
        "by": "has been investing in for years"
      }
    ]
  },
  "y2026-r3-p8-s2": {
    "clauses": [
      "主句：It will allow for a reduction of the distance",
      "非谓语（现在分词）：travelling on the same line at any given time",
      "非限定定语从句：which should mean a significant increase in capacity and traffic fluidity",
      "介词短语：according to Giuricin"
    ],
    "verbs": [
      {
        "chunk": "will allow for",
        "gloss": "使……成为可能（放出运力）",
        "dir": "out"
      },
      {
        "chunk": "travelling",
        "gloss": "运行（在线上跑）",
        "dir": "flat"
      },
      {
        "chunk": "a reduction of the distance",
        "gloss": "间距收窄（把空隙压小）",
        "dir": "in"
      },
      {
        "chunk": "should mean",
        "gloss": "应当意味着（推测）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "which",
        "judge": "递进：把结果从间距推到运力与流畅度"
      },
      {
        "word": "according to",
        "judge": "钉范围：限定信息来自朱里钦"
      },
      {
        "word": "at any given time",
        "judge": "钉范围：限定任一时点都成立"
      }
    ],
    "reading": "信号技术 对 列车间距 压缩并提升运力，方向正（间距收窄、密度提高）",
    "predict": "若出题，正确项必是「缩短发车间隔、提升运力」方向",
    "gist10": "技术压缩间距提运力",
    "traps": [
      {
        "type": "偷换概念",
        "text": "技术将提高列车最高时速",
        "by": "the distance between trains（缩短间距不是提速）"
      },
      {
        "type": "过度推断",
        "text": "改造后将彻底不再晚点",
        "by": "should mean（推测语气）"
      },
      {
        "type": "答非所问",
        "text": "本句讲的是票价的变化",
        "by": "capacity and traffic fluidity"
      }
    ]
  }
};

window.KAOYAN_VERB_2026.reading4 = {
  "y2026-r4-p1-s1": {
    "clauses": [
      "主句：Chicago lost one（SVO 完整）",
      "介词短语（时间状语）：In 2023（无谓语，只钉时间）",
      "后置修饰：of its most beloved street festivals（修饰 one，无谓语）"
    ],
    "verbs": [
      {
        "chunk": "lost",
        "gloss": "失去、丢掉（把节日从城市日历上摘走）",
        "dir": "out"
      },
      {
        "chunk": "most beloved",
        "gloss": "最受喜爱（评价被抬到最高）",
        "dir": "flat"
      },
      {
        "chunk": "one of",
        "gloss": "属于其中之一（归属判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In 2023",
        "judge": "钉范围：把「失去」钉在这一年发生"
      },
      {
        "word": "one of",
        "judge": "钉范围：限定为「其中之一」，不是全部街头节日"
      },
      {
        "word": "most",
        "judge": "比较基准：与芝加哥其他街头节日相比排在最前"
      }
    ],
    "reading": "芝加哥 对 一个街头节日 彻底失去，方向往外（节日被从城市日程里拿走）",
    "predict": "若出题，正确项必是「该节日已停办、令人惋惜」方向",
    "gist10": "芝加哥失去一个节日",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "该节日是在 2023 年新创办的",
        "by": "lost（是失去，不是新增）"
      },
      {
        "type": "以偏概全",
        "text": "芝加哥所有街头节日都已停办",
        "by": "one of its most beloved street festivals（只是一个）"
      },
      {
        "type": "无中生有",
        "text": "该节日因资金问题停办",
        "by": "本句只有 lost，原因留到第二段 pointed to … as reasons"
      }
    ]
  },
  "y2026-r4-p1-s2": {
    "clauses": [
      "主句：The Silver Room Block Party announced (that) …",
      "宾语从句：it would not return in 2024",
      "非谓语（过去分词）：staged by …（后置定语，被动）",
      "介词短语：by Hyde Park community leader Eric Williams（分词内部施事）"
    ],
    "verbs": [
      {
        "chunk": "announced",
        "gloss": "宣布（把决定对外公布）",
        "dir": "out"
      },
      {
        "chunk": "would not return",
        "gloss": "将不再回来（整体撤出）",
        "dir": "out"
      },
      {
        "chunk": "staged",
        "gloss": "被操办、被搭建起来（人财物往里聚）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "by",
        "judge": "钉范围：把操办者钉在海德公园社区领袖身上"
      },
      {
        "word": "not",
        "judge": "钉范围：把「回归」直接否到零"
      },
      {
        "word": "in 2024",
        "judge": "钉范围：停办的时间锁在 2024 年"
      },
      {
        "word": "would",
        "judge": "钉范围：时态呼应，把判断退到过去视角"
      }
    ],
    "reading": "主办方 对 该派对 宣布不再举办，方向往外（活动被撤出城市日程）",
    "predict": "若出题，正确项必是「该派对自 2024 年起停办」方向",
    "gist10": "派对宣布不再办",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这个派对是海德公园社区领袖的私人派对",
        "by": "staged by … Eric Williams（此人只是操办者，派对本身是主体）"
      },
      {
        "type": "过度推断",
        "text": "该派对将永久消失",
        "by": "would not return in 2024（只否定 2024 年）"
      },
      {
        "type": "答非所问",
        "text": "本句交代了停办的具体原因",
        "by": "announced … not return（只有结果，原因在第二段）"
      }
    ]
  },
  "y2026-r4-p1-s3": {
    "clauses": [
      "主语从句：What began as a small neighborhood gathering",
      "主句：… blossomed into a massive cultural event",
      "非谓语（现在分词）：welcoming tens of thousands of people（伴随状语）",
      "非谓语（动名词）：shutting down（介词 before 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "began as",
        "gloss": "起初只是（身份判定）",
        "dir": "flat"
      },
      {
        "chunk": "blossomed into",
        "gloss": "长成、扩张为（规模往外铺开）",
        "dir": "out"
      },
      {
        "chunk": "welcoming",
        "gloss": "迎来（把人一批批迎进来）",
        "dir": "in"
      },
      {
        "chunk": "shutting down",
        "gloss": "关停（把人挡在门外）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：限定它「起初」的身份只是邻里聚会"
      },
      {
        "word": "before",
        "judge": "取前舍后：二十年热闹只是铺垫，重心落在突然关停"
      },
      {
        "word": "over nearly two decades",
        "judge": "比较基准：用二十年的跨度反衬「骤然」停办"
      }
    ],
    "reading": "这场活动 对 人群 越办越大之后骤然关停，方向先外后收（热闹被一刀切断）",
    "predict": "若出题，正确项必是「它从小聚会成长为大型文化盛会」方向（Q36 D）",
    "gist10": "小聚会变大后停办",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "该活动二十年里一直规模很小",
        "by": "blossomed into a massive cultural event"
      },
      {
        "type": "字面含义",
        "text": "blossomed 是说节日里种的花开了",
        "by": "blossomed into … event（比喻「发展为」）"
      },
      {
        "type": "以偏概全",
        "text": "该活动只在某一年吸引过数万人",
        "by": "each year over nearly two decades（近二十年每年）"
      }
    ]
  },
  "y2026-r4-p2-s1": {
    "clauses": [
      "主句：Williams pointed to … as primary reasons",
      "定语从句：the Silver Room Block Party could not continue（省略 why）",
      "非谓语（现在分词）：highlighting a reality（伴随状语）",
      "定语从句：that all street festival organizers face right now"
    ],
    "verbs": [
      {
        "chunk": "pointed to … as",
        "gloss": "指为、归因于（把原因摊到桌面上）",
        "dir": "out"
      },
      {
        "chunk": "rising",
        "gloss": "不断上涨（价格往上冲）",
        "dir": "out"
      },
      {
        "chunk": "declining",
        "gloss": "持续下滑（捐款往里缩）",
        "dir": "in"
      },
      {
        "chunk": "could not continue",
        "gloss": "无法继续（撑不下去、退出）",
        "dir": "out"
      },
      {
        "chunk": "highlighting",
        "gloss": "凸显（把现实拎出来给人看）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：把成本与捐款钉成「原因」这一身份"
      },
      {
        "word": "and",
        "judge": "递进：涨价与捐款缩水两个反向动作叠加，压力加码"
      },
      {
        "word": "right now",
        "judge": "钉范围：把这条现实钉在此刻，不含过去"
      },
      {
        "word": "all",
        "judge": "钉范围：从一家扩到全体主办方，是普遍困境"
      }
    ],
    "reading": "成本上涨与捐款下滑 对 派对 双向挤压，方向反（支出被推高、收入被抽走）",
    "predict": "若出题，正确项必是「街头节日主办方普遍遭遇资金困境」方向（Q37 C）",
    "gist10": "成本涨捐款降办不下去",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "捐款在涨、成本在降",
        "by": "rising production costs and declining attendee donations"
      },
      {
        "type": "以偏概全",
        "text": "只有银屋派对面临这一现实",
        "by": "all street festival organizers face"
      },
      {
        "type": "无中生有",
        "text": "市政府削减了对该派对的拨款",
        "by": "本句只列出成本与捐款两项原因，未提拨款"
      }
    ]
  },
  "y2026-r4-p2-s2": {
    "clauses": [
      "主句：The cost has skyrocketed",
      "介词短语：of producing a street festival（后置定语）",
      "非谓语（动名词）：producing a street festival（介词 of 的宾语）",
      "介词短语：in Chicago（限定地点）"
    ],
    "verbs": [
      {
        "chunk": "has skyrocketed",
        "gloss": "暴涨（价格冲出原有水平）",
        "dir": "out"
      },
      {
        "chunk": "producing",
        "gloss": "筹办（把钱和资源投进去）",
        "dir": "in"
      },
      {
        "chunk": "has (skyrocketed)",
        "gloss": "已经（完成时助动词，表持续至今）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "of",
        "judge": "钉范围：锁定是哪一类成本"
      },
      {
        "word": "in Chicago",
        "judge": "钉范围：把地点钉在芝加哥"
      },
      {
        "word": "a street festival",
        "judge": "钉范围：只算街头节日这类活动，不含其他活动"
      }
    ],
    "reading": "办节成本 对 主办方 一路上冲，方向反（要掏的钱越来越多）",
    "predict": "若出题，正确项必是「办节成本大幅上涨」方向",
    "gist10": "办节成本暴涨",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "办节成本明显下降",
        "by": "skyrocketed"
      },
      {
        "type": "偷换概念",
        "text": "芝加哥整体物价全面上涨",
        "by": "The cost of producing a street festival（只限办节成本）"
      },
      {
        "type": "过度推断",
        "text": "成本涨到主办方再也办不起",
        "by": "has skyrocketed（只说涨，未说办不起）"
      }
    ]
  },
  "y2026-r4-p2-s3": {
    "clauses": [
      "主句：Security … and even basics have all become more expensive",
      "介词短语：such as fencing and staffing（举例，修饰 basics）",
      "名词化成分：fencing / staffing（由动词转来的名词，无谓语）"
    ],
    "verbs": [
      {
        "chunk": "have become significantly more expensive",
        "gloss": "明显变贵（要多掏钱）",
        "dir": "out"
      },
      {
        "chunk": "fencing",
        "gloss": "围栏（把场地圈起来）",
        "dir": "in"
      },
      {
        "chunk": "staffing",
        "gloss": "配备人力（把人招进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "even",
        "judge": "递进：从大项推到最基础项，涨价没有死角"
      },
      {
        "word": "such as",
        "judge": "钉范围：说明 basics 只举两例，不是全部"
      },
      {
        "word": "all",
        "judge": "钉范围：把范围锁成「每一项都」"
      }
    ],
    "reading": "各项开支 对 主办方 全面抬价，方向反（钱被一项项多要走）",
    "predict": "若出题，正确项必是「办节各项开支全面上涨」方向",
    "gist10": "各项开支全面上涨",
    "traps": [
      {
        "type": "以偏概全",
        "text": "只有安保和演出涨了价",
        "by": "and even basics such as fencing and staffing（连基础项也涨）"
      },
      {
        "type": "偷换概念",
        "text": "这些项目如今已经买不到了",
        "by": "more expensive（只是更贵，不是断供）"
      },
      {
        "type": "过度推断",
        "text": "涨价导致节日必然取消",
        "by": "have become more expensive（只说贵，未说取消）"
      }
    ]
  },
  "y2026-r4-p2-s4": {
    "clauses": [
      "主句：donations have dropped dramatically",
      "介词短语（时间状语）：At the same time",
      "介词短语（后置定语）：at festival gates（修饰 donations）"
    ],
    "verbs": [
      {
        "chunk": "have dropped",
        "gloss": "已经下滑（收入往里缩）",
        "dir": "in"
      },
      {
        "chunk": "dropped dramatically",
        "gloss": "大幅下跌（跌幅惊人）",
        "dir": "in"
      },
      {
        "chunk": "have (dropped)",
        "gloss": "已经（完成时助动词，表持续到现在）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "At the same time",
        "judge": "钉范围：把时间钉在「与上句涨价同时」"
      },
      {
        "word": "at festival gates",
        "judge": "钉范围：把捐款限定在入口这一处"
      },
      {
        "word": "dramatically",
        "judge": "递进：把跌幅往重里说，不是轻微减少"
      }
    ],
    "reading": "到场者 对 节日 少捐了，方向往里收（本该进来的钱收不进来）",
    "predict": "若出题，正确项必是「入口捐款明显减少」方向",
    "gist10": "门口捐款大幅减少",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "门口捐款大幅增加",
        "by": "have dropped"
      },
      {
        "type": "答非所问",
        "text": "本句说明了捐款下降的原因",
        "by": "have dropped dramatically（只讲结果，未给原因）"
      },
      {
        "type": "偷换概念",
        "text": "节日门票收入下滑",
        "by": "donations（是自愿捐款，不是门票）"
      }
    ]
  },
  "y2026-r4-p3-s1": {
    "clauses": [
      "分句一：Chicago’s summer festivals are about more than just entertainment",
      "分句二：they are economic engines",
      "定语从句：that directly benefit the neighborhoods … and the city",
      "定语从句（省略 which）：they’re in"
    ],
    "verbs": [
      {
        "chunk": "are (about more than)",
        "gloss": "关乎、不止于（定性判定）",
        "dir": "flat"
      },
      {
        "chunk": "are economic engines",
        "gloss": "是经济引擎（把节日比作发动机）",
        "dir": "flat"
      },
      {
        "chunk": "benefit",
        "gloss": "使受益（把好处给到社区）",
        "dir": "out"
      },
      {
        "chunk": "they’re in",
        "gloss": "位于其中（所处位置）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "more than just",
        "judge": "取前舍后：娱乐只是被让位的前项，重心在「不止于此」"
      },
      {
        "word": "that",
        "judge": "钉范围：限定「能直接让社区受益」的那类引擎"
      },
      {
        "word": "and",
        "judge": "递进：社区与全市两个受益对象叠加"
      },
      {
        "word": "as whole",
        "judge": "钉范围：把受益范围扩到整座城市"
      }
    ],
    "reading": "节日 对 社区与全市 直接输送经济利益，方向往外（好处流向周边）",
    "predict": "若出题，正确项必是「街头节日拉动地方经济」方向（Q38 C）",
    "gist10": "节日是经济引擎",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "节日只是娱乐，与经济无关",
        "by": "about more than just entertainment / economic engines"
      },
      {
        "type": "以偏概全",
        "text": "收益只归节日所在的社区",
        "by": "and the city of Chicago as whole"
      },
      {
        "type": "偷换概念",
        "text": "节日由市政府出资兴办",
        "by": "本句只讲经济收益，未提资金来源（第四段明说无市政拨款）"
      }
    ]
  },
  "y2026-r4-p3-s2": {
    "clauses": [
      "主句：Street festivals drive foot traffic and foster the kind of cultural vibrancy",
      "介词短语：to local businesses（方向状语）",
      "定语从句：that makes our city special"
    ],
    "verbs": [
      {
        "chunk": "drive",
        "gloss": "驱动、把客流推过去",
        "dir": "out"
      },
      {
        "chunk": "foster",
        "gloss": "培育（往里养出活力）",
        "dir": "in"
      },
      {
        "chunk": "makes",
        "gloss": "使……变得（判定结果）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：带客流与育活力是同一方向上的两层"
      },
      {
        "word": "to",
        "judge": "钉范围：把人流钉向本地商家"
      },
      {
        "word": "the kind of",
        "judge": "钉范围：指特定那一类文化活力，不是所有"
      }
    ],
    "reading": "街头节日 对 商家与城市文化 输送人流与活力，方向往外（好处向外扩散）",
    "predict": "若出题，正确项必是「节日带动本地商业与文化活力」方向",
    "gist10": "节日带客流育活力",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "节日抢走了本地商家的客流",
        "by": "drive foot traffic to local businesses"
      },
      {
        "type": "偷换概念",
        "text": "foot traffic 指对行人的交通管制",
        "by": "foot traffic to local businesses（指客流）"
      },
      {
        "type": "过度推断",
        "text": "节日能让城市经济彻底翻身",
        "by": "foster the kind of cultural vibrancy（只讲培育活力）"
      }
    ]
  },
  "y2026-r4-p4-s1": {
    "clauses": [
      "主句：We often hear people ask …",
      "非谓语（不带 to 的不定式）：ask（作宾语 people 的补足语）",
      "宾语从句：why we solicit donations at our entry points",
      "时间状语从句：when the city’s largest festivals … do not request donations"
    ],
    "verbs": [
      {
        "chunk": "hear",
        "gloss": "听到（把话收进耳朵）",
        "dir": "in"
      },
      {
        "chunk": "ask",
        "gloss": "发问（把疑问抛出来）",
        "dir": "out"
      },
      {
        "chunk": "solicit",
        "gloss": "募捐（向进场的人开口要钱）",
        "dir": "out"
      },
      {
        "chunk": "do not request",
        "gloss": "不索要（把口收住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "why",
        "judge": "钉范围：把疑问钉在「为什么收」这一点上"
      },
      {
        "word": "especially when",
        "judge": "比较基准：拿大节日作对照，凸显反差"
      },
      {
        "word": "like",
        "judge": "钉范围：芝加哥爵士音乐节只是举例"
      },
      {
        "word": "do not",
        "judge": "钉范围：把「不索捐」钉成既成事实"
      }
    ],
    "reading": "读者 对 主办方 质疑为何募捐，方向反（把收钱说成不该）",
    "predict": "若出题，正确项必是「有人不解小节日为何要募捐」方向",
    "gist10": "有人质疑为何募捐",
    "traps": [
      {
        "type": "偷换概念",
        "text": "芝加哥爵士音乐节也在入口募捐",
        "by": "do not request donations"
      },
      {
        "type": "答非所问",
        "text": "本句解释了为什么必须募捐",
        "by": "hear people ask why（只提出质疑，回答在下一句）"
      },
      {
        "type": "以偏概全",
        "text": "全市所有节日都不收捐款",
        "by": "the city’s largest festivals（只限最大的那几个）"
      }
    ]
  },
  "y2026-r4-p4-s2": {
    "clauses": [
      "主句：your neighborhood street festivals receive no city funding and rely on a combination",
      "介词短语（比较状语）：unlike those large, city-produced music festivals",
      "非谓语（不定式）：to cover their costs（目的状语）",
      "名词化：a combination of …（三笔收入的组合，无谓语）"
    ],
    "verbs": [
      {
        "chunk": "receive no",
        "gloss": "收不到（该进来的钱进不来）",
        "dir": "in"
      },
      {
        "chunk": "rely on",
        "gloss": "依靠（往三处收入上靠）",
        "dir": "in"
      },
      {
        "chunk": "cover",
        "gloss": "覆盖、抵掉（把成本盖住）",
        "dir": "in"
      },
      {
        "chunk": "city-produced",
        "gloss": "由市府主办的（来源判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "unlike",
        "judge": "比较基准：以市政主办的大节日为对照，反衬社区节日"
      },
      {
        "word": "no",
        "judge": "钉范围：把拨款钉成零"
      },
      {
        "word": "and",
        "judge": "递进：无拨款与靠三项收入是一体两面"
      }
    ],
    "reading": "市政 对 社区节日 分文不给，节日只能自己凑钱，方向往里收（钱要从赞助、摊位、门口三处收进来）",
    "predict": "若出题，正确项必是「社区街头节日没有政府拨款、需自筹经费」方向（Q38 B 为错项）",
    "gist10": "无拨款只能自筹",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "社区节日由市政府出资维持",
        "by": "receive no city funding"
      },
      {
        "type": "偷换概念",
        "text": "募捐是为了替市政府省钱",
        "by": "to cover their costs（是补自己的成本）"
      },
      {
        "type": "以偏概全",
        "text": "社区节日的钱只靠门口捐款",
        "by": "a combination of sponsorships, vendor fees and gate donations"
      }
    ]
  },
  "y2026-r4-p5-s1": {
    "clauses": [
      "主句：Wicker Park Fest has long been one of … festivals",
      "非谓语（现在分词）：drawing upward of 70,000 attendees（伴随/结果状语）",
      "介词短语：for a full weekend of …（时间与内容）",
      "名词化并列：live indie music, local art, small business vendors and community connection"
    ],
    "verbs": [
      {
        "chunk": "has been",
        "gloss": "一直是（身份判定）",
        "dir": "flat"
      },
      {
        "chunk": "drawing",
        "gloss": "吸引（把人吸进场地）",
        "dir": "in"
      },
      {
        "chunk": "most anticipated",
        "gloss": "最被期待（众人盼着来）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "one of",
        "judge": "钉范围：只说是「之一」，不是唯一"
      },
      {
        "word": "most importantly",
        "judge": "递进：把社区联结抬到并列项之首"
      },
      {
        "word": "and",
        "judge": "递进：四项内容层层叠加，缺一不可"
      },
      {
        "word": "upward of",
        "judge": "钉范围：给人数一个下限，不是精确值"
      }
    ],
    "reading": "节日 对 七万人 持续吸引并聚拢，方向往里收（人从四面八方被吸进场地）",
    "predict": "若出题，正确项必是「该节日人气极高、以社区联结为要」方向",
    "gist10": "韦克公园节人气旺",
    "traps": [
      {
        "type": "过度推断",
        "text": "该节日每年吸引七十多万人",
        "by": "upward of 70,000（是七万余，不是七十余万）"
      },
      {
        "type": "以偏概全",
        "text": "该节日只办音乐演出",
        "by": "live indie music, local art, small business vendors and … community connection"
      },
      {
        "type": "答非所问",
        "text": "本句交代了该节日今年缩办的原因",
        "by": "本句只讲规模与内容，缩办在段内第四句"
      }
    ]
  },
  "y2026-r4-p5-s2": {
    "clauses": [
      "主句：Wicker Park Fest saw record-breaking attendance",
      "介词短语（时间状语）：In 2024",
      "复合定语：record-breaking（= that broke the record，无谓语）"
    ],
    "verbs": [
      {
        "chunk": "saw",
        "gloss": "经历、迎来（记录到一次事件）",
        "dir": "flat"
      },
      {
        "chunk": "record-breaking",
        "gloss": "打破纪录（人数冲出历史高点）",
        "dir": "out"
      },
      {
        "chunk": "attendance",
        "gloss": "到场（人往场地里聚）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In 2024",
        "judge": "钉范围：把纪录钉在这一年"
      },
      {
        "word": "record-breaking",
        "judge": "比较基准：与往年各届相比冲到最高"
      }
    ],
    "reading": "到场者 对 节日 创下人数纪录，方向往里收（人流涌入）",
    "predict": "若出题，正确项必是「2024 年该节日到场人数创新高」方向",
    "gist10": "到场人数创新高",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "2024 年该节到人数创新低",
        "by": "record-breaking attendance"
      },
      {
        "type": "字面含义",
        "text": "saw 指节日「看见了」观众",
        "by": "saw（经历义，不是视觉动作）"
      },
      {
        "type": "无中生有",
        "text": "破纪录是因为演出阵容最强",
        "by": "本句未给任何原因"
      }
    ]
  },
  "y2026-r4-p5-s3": {
    "clauses": [
      "主句：gate donations reached their lowest point",
      "介词短语（让步状语）：Despite the turnout",
      "介词短语（范围状语）：in our history",
      "名词化：the turnout（人出来到场）"
    ],
    "verbs": [
      {
        "chunk": "reached",
        "gloss": "达到（走到某个点）",
        "dir": "flat"
      },
      {
        "chunk": "reached their lowest point",
        "gloss": "跌到谷底（一路收窄到底）",
        "dir": "in"
      },
      {
        "chunk": "the turnout",
        "gloss": "到场（人往场地里聚）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Despite",
        "judge": "让步只取主句：人多只是让路，立场在「捐款最低」"
      },
      {
        "word": "lowest",
        "judge": "比较基准：与自家历届相比排最低"
      },
      {
        "word": "in our history",
        "judge": "钉范围：把比较范围钉在有史以来"
      }
    ],
    "reading": "到场者 对 节日 人来了钱却没给，方向反（该进来的捐款反而缩到谷底）",
    "predict": "若出题，正确项必是「人多但捐款创历史新低」方向",
    "gist10": "人最多捐款最少",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人到得多，捐款也创新高",
        "by": "reached their lowest point"
      },
      {
        "type": "偷换概念",
        "text": "节日整体收入创历史新高",
        "by": "gate donations（只是门口捐款一项）"
      },
      {
        "type": "过度推断",
        "text": "捐款低说明观众对节日不满",
        "by": "本句只给数字对照，未说原因"
      }
    ]
  },
  "y2026-r4-p5-s4": {
    "clauses": [
      "主句：we have been forced …",
      "被动谓语：have been forced（被形势所迫）",
      "非谓语（不定式）：to scale back the footprint（主语补足语）",
      "介词短语：of the fest（后置定语）"
    ],
    "verbs": [
      {
        "chunk": "have been forced",
        "gloss": "被迫（被压力推着走）",
        "dir": "in"
      },
      {
        "chunk": "scale back",
        "gloss": "缩减（把摊子往回收）",
        "dir": "in"
      },
      {
        "chunk": "footprint",
        "gloss": "占地范围（活动铺开的面积）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "This year",
        "judge": "钉范围：把缩减钉在今年"
      },
      {
        "word": "have been forced",
        "judge": "钉范围：强调非自愿，是被形势逼出来的"
      }
    ],
    "reading": "现实压力 对 主办方 逼其缩减规模，方向往里收（摊子往回收）",
    "predict": "若出题，正确项必是「主办方被迫缩小节日规模」方向",
    "gist10": "被迫缩减节日规模",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "主办方主动扩大了节日规模",
        "by": "have been forced to scale back"
      },
      {
        "type": "字面含义",
        "text": "footprint 指节日的脚印图案",
        "by": "the footprint of the fest（指占地规模）"
      },
      {
        "type": "过度推断",
        "text": "节日今年已彻底取消",
        "by": "scale back（只是缩小，不是取消）"
      }
    ]
  },
  "y2026-r4-p5-s5": {
    "clauses": [
      "主句：We are eliminating a stage, booking fewer performers and making additional cuts",
      "非谓语（不定式）：to reduce our costs（目的状语）",
      "状语从句（while + 分词）：all while striving to keep the festival …",
      "非谓语（不定式）：to keep the festival as vibrant as ever …",
      "比较从句：as festgoers have come to expect"
    ],
    "verbs": [
      {
        "chunk": "are eliminating",
        "gloss": "砍掉（把一个舞台推出节目单）",
        "dir": "out"
      },
      {
        "chunk": "booking",
        "gloss": "约请演出者（把人签进来，但数量收窄）",
        "dir": "in"
      },
      {
        "chunk": "making additional cuts",
        "gloss": "进一步削减（预算一刀刀收紧）",
        "dir": "in"
      },
      {
        "chunk": "striving to keep",
        "gloss": "努力守住（把品质按住不放）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "all while",
        "judge": "取前舍后：砍成本是既成事实，重心落在「同时仍要守住品质」"
      },
      {
        "word": "as … as ever",
        "judge": "比较基准：与往年比，标准不降"
      },
      {
        "word": "as … as festgoers have come to expect",
        "judge": "比较基准：以观众的期待为基准线"
      },
      {
        "word": "and",
        "judge": "递进：三项削减动作叠加，共用 are"
      }
    ],
    "reading": "主办方 对 节日 一边砍成本一边守品质，方向一收一放（规模收缩、内核守住）",
    "predict": "若出题，正确项必是「削减演出规模但力求保住特色」方向（Q39 B）",
    "gist10": "砍舞台减演出守特色",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "今年演出阵容比往年更大",
        "by": "booking fewer performers"
      },
      {
        "type": "过度推断",
        "text": "节日已无力维持，品质必然下滑",
        "by": "striving to keep … as vibrant as ever（明说仍努力保持）"
      },
      {
        "type": "答非所问",
        "text": "本句说明了削减能省下多少钱",
        "by": "to reduce our costs（只说目的，未给金额）"
      }
    ]
  },
  "y2026-r4-p6-s1": {
    "clauses": [
      "主句：I hope (that) …",
      "时间状语从句：as you enjoy your favorite neighborhood street festival",
      "宾语从句：you’ll remember that …",
      "宾语从句：they exist because of community support"
    ],
    "verbs": [
      {
        "chunk": "hope",
        "gloss": "希望（把期待说出去）",
        "dir": "out"
      },
      {
        "chunk": "enjoy",
        "gloss": "享受（受用其中）",
        "dir": "flat"
      },
      {
        "chunk": "’ll remember",
        "gloss": "记住（把话存进心里）",
        "dir": "in"
      },
      {
        "chunk": "exist",
        "gloss": "存在、办得下去（状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：把呼吁钉在「你正在享受节日」这个时刻"
      },
      {
        "word": "because of",
        "judge": "钉范围：把存续的条件限定为社区支持"
      },
      {
        "word": "This summer",
        "judge": "钉范围：限定说话的时间场景"
      }
    ],
    "reading": "作者 对 读者 请求记住节日靠社区支撑，方向往里收（要人回过头来支持）",
    "predict": "若出题，正确项必是「节日存续依赖社区支持」方向（Q40 B）",
    "gist10": "节日靠社区支持",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "节日靠政府拨款维持",
        "by": "because of community support"
      },
      {
        "type": "偷换概念",
        "text": "作者希望读者记住节日的举办时间",
        "by": "remember that they exist because of …（要记的是存续原因）"
      },
      {
        "type": "过度推断",
        "text": "没有社区支持，节日今年就会消失",
        "by": "exist（只说存续靠支持，未断言今年消失）"
      }
    ]
  },
  "y2026-r4-p6-s2": {
    "clauses": [
      "分句一：A thriving summer festival season doesn’t happen by accident",
      "分句二：it happens when we all chip in",
      "时间状语从句：when we all chip in"
    ],
    "verbs": [
      {
        "chunk": "doesn’t happen",
        "gloss": "不会发生（凭空出现被否定）",
        "dir": "flat"
      },
      {
        "chunk": "happens",
        "gloss": "发生、出现（条件满足才出现）",
        "dir": "flat"
      },
      {
        "chunk": "chip in",
        "gloss": "凑钱出力（往外掏）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "doesn’t … by accident",
        "judge": "取前舍后：否定自动发生只是铺垫，重心在后面的条件"
      },
      {
        "word": "when",
        "judge": "钉范围：把条件钉在「人人都出力」这一刻"
      },
      {
        "word": "all",
        "judge": "钉范围：强调不是少数人，而是全体"
      }
    ],
    "reading": "众人 对 节日季 共同出力促成，方向往外（人人往外掏钱出力）",
    "predict": "若出题，正确项必是「节日的未来取决于到场者是否慷慨支持」方向（Q40 B）",
    "gist10": "节日靠人人出力",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "节日季会自然形成，无需投入",
        "by": "doesn’t happen by accident"
      },
      {
        "type": "字面含义",
        "text": "chip in 指往门里切东西",
        "by": "chip in（凑钱出力的固定短语）"
      },
      {
        "type": "以偏概全",
        "text": "只要少数赞助商出钱就够了",
        "by": "we all chip in（强调人人）"
      }
    ]
  }
};
