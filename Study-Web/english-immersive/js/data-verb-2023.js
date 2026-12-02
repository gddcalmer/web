/* 2023 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2023 = window.KAOYAN_VERB_2023 || {};

window.KAOYAN_VERB_2023.reading1 = {
  "y2023-r1-p1-s1": {
    "clauses": [
      "主句一：homeowners are taking a shortcut",
      "介词短语（句首状语）：In the quest for the perfect lawn",
      "并列分句：it is the environment that is paying the price",
      "强调句：it is the environment that is paying the price（that 从句内为主干）"
    ],
    "verbs": [
      {
        "chunk": "are taking a shortcut",
        "gloss": "走捷径（把该做的功课省下）",
        "dir": "in"
      },
      {
        "chunk": "is",
        "gloss": "是（强调句的判定框架）",
        "dir": "flat"
      },
      {
        "chunk": "is paying the price",
        "gloss": "付出代价（成本向外抛出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "In the quest for",
        "judge": "钉范围：把讨论限定在“追求完美草坪”这一动机之内"
      },
      {
        "word": "and",
        "judge": "取前舍后：前半只是行为，重心落在后半的代价"
      },
      {
        "word": "that",
        "judge": "钉范围：把焦点死死钉在 the environment 上，排除其他主体"
      }
    ],
    "reading": "房主 对 环境 转嫁草坪维护成本，方向反（代价外推给环境）",
    "predict": "若出题，正确项必是“人造草坪以环境为代价”方向",
    "gist10": "完美草坪让环境买单",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人造草坪既省事又对环境友好",
        "by": "is paying the price（环境在付代价，不是获益）"
      },
      {
        "type": "偷换概念",
        "text": "付出代价的是房主自己",
        "by": "it is the environment that …（强调焦点是 environment）"
      },
      {
        "type": "无中生有",
        "text": "房主并不知道塑料草坪有害",
        "by": "In the quest for the perfect lawn（只交代动机，未提是否知情）"
      }
    ]
  },
  "y2023-r1-p1-s2": {
    "clauses": [
      "分句一：About eight million square metres of plastic grass is sold each year",
      "分句二：opposition has now spread to the highest gardening circles",
      "介词短语（后置修饰）：of plastic grass、to the highest gardening circles"
    ],
    "verbs": [
      {
        "chunk": "is sold",
        "gloss": "被售出（产品流向市场）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（被动语态的助动词，只作事实判定）",
        "dir": "flat"
      },
      {
        "chunk": "has spread",
        "gloss": "已蔓延（反对声向外扩散）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：销量大只是让步，重心是反对声起"
      },
      {
        "word": "now",
        "judge": "钉范围：把时点钉在当下，暗示此前并未如此"
      },
      {
        "word": "About",
        "judge": "钉范围：给销量一个约数，不可当作精确统计"
      }
    ],
    "reading": "塑料草 对 市场与环境 大量流出并招致反对，方向反（销量与反对同步升级）",
    "predict": "若出题，正确项必是“反对已扩散到园艺界最高层”方向",
    "gist10": "塑料草销量大反对升级",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "园艺界高层支持使用塑料草",
        "by": "opposition has spread to the highest gardening circles"
      },
      {
        "type": "以偏概全",
        "text": "所有人都已经反对塑料草",
        "by": "opposition has spread（只讲蔓延，未说人人反对）"
      },
      {
        "type": "偷换概念",
        "text": "每年售出八百万平方米真草",
        "by": "of plastic grass（是塑料草，不是真草）"
      }
    ]
  },
  "y2023-r1-p1-s3": {
    "clauses": [
      "主句：The Chelsea Flower Show has banned fake grass",
      "非谓语（现在分词，伴随状语）：declaring it to be not part of its ethos",
      "非谓语（不定式，宾补）：to be not part of its ethos",
      "介词短语：from this year's event"
    ],
    "verbs": [
      {
        "chunk": "has banned",
        "gloss": "禁止入场（把东西挡在门外）",
        "dir": "in"
      },
      {
        "chunk": "declaring … to be",
        "gloss": "公开宣布（把立场说出去）",
        "dir": "out"
      },
      {
        "chunk": "to be not part of",
        "gloss": "判定“不属于”（划清归属）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "from",
        "judge": "钉范围：禁令只及本届展会，不是永久全面禁售"
      },
      {
        "word": "not",
        "judge": "钉范围：把“属于其理念”整块否掉，不留余地"
      }
    ],
    "reading": "切尔西花展 对 人造草 下达参展禁令，方向反（否定、排斥）",
    "predict": "若出题，正确项必是“花展以不符合理念为由拒用人造草”方向",
    "gist10": "切尔西花展封杀人造草",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "花展今年首次引入人造草参展",
        "by": "has banned fake grass"
      },
      {
        "type": "过度推断",
        "text": "英国已全面禁售人造草",
        "by": "from this year's event（只限本届展会）"
      },
      {
        "type": "字面含义",
        "text": "花展认为人造草是其理念的一部分",
        "by": "to be not part of its ethos（not 否定“属于”）"
      }
    ]
  },
  "y2023-r1-p1-s4": {
    "clauses": [
      "主句：The Royal Horticultural Society says …",
      "非限制性定语从句：which runs the annual show in west London",
      "宾语从句：it has introduced the ban",
      "定语从句（省略关系词）：plastic grass does (damage) to the environment and biodiversity",
      "介词短语（原因状语）：because of the damage"
    ],
    "verbs": [
      {
        "chunk": "runs",
        "gloss": "主办、运营（中性描述职责）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "表示、说明（把理由给出）",
        "dir": "out"
      },
      {
        "chunk": "has introduced",
        "gloss": "已引入（把禁令纳入规则）",
        "dir": "in"
      },
      {
        "chunk": "does (damage)",
        "gloss": "造成损害（伤害施加给环境）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "which",
        "judge": "钉范围：非限制性定语从句只补充 RHS 的身份，不改变主句判断"
      },
      {
        "word": "because of",
        "judge": "钉范围：把禁令理由钉死在“损害环境与生物多样性”一条上，排除其他动机"
      }
    ],
    "reading": "皇家园艺学会 对 人造草 实施禁令，方向反（以损害环境为由排斥）",
    "predict": "若出题，正确项必是“RHS 认为塑料草有害环境”方向",
    "gist10": "学会因损害环境下禁令",
    "traps": [
      {
        "type": "偷换概念",
        "text": "RHS 禁止的是真草种植",
        "by": "plastic grass does to the environment（受害与受禁的都是塑料草）"
      },
      {
        "type": "答非所问",
        "text": "RHS 下禁令是因为人造草影响观感",
        "by": "because of the damage … to the environment and biodiversity"
      },
      {
        "type": "无中生有",
        "text": "RHS 还要求拆除已铺好的人造草坪",
        "by": "has introduced the ban（只说禁令，未提拆除）"
      }
    ]
  },
  "y2023-r1-p2-s1": {
    "clauses": [
      "主句：Ed Horne said: …",
      "介词短语（后置定语）：of the RHS",
      "引语分句一：We launched our sustainability strategy last year",
      "引语分句二：fake grass is just not in line with our ethos and views on plastic"
    ],
    "verbs": [
      {
        "chunk": "said",
        "gloss": "说（把立场讲出去）",
        "dir": "out"
      },
      {
        "chunk": "launched",
        "gloss": "推出（战略向外落地）",
        "dir": "out"
      },
      {
        "chunk": "is not in line with",
        "gloss": "与……不符（判定不兼容）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：前句交代已做的战略，后句加码到“人造草不合”"
      },
      {
        "word": "just",
        "judge": "钉范围：把否定加强到“完全不符”，不留中间地带"
      },
      {
        "word": "last year",
        "judge": "钉范围：把战略启动时间钉在去年"
      }
    ],
    "reading": "霍恩 对 人造草 公开划清界限，方向反（明确判定不符理念）",
    "predict": "若出题，正确项必是“人造草与学会理念不符”方向",
    "gist10": "人造草与理念不符",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "RHS 认为人造草符合其可持续战略",
        "by": "not in line with our ethos"
      },
      {
        "type": "过度推断",
        "text": "RHS 去年才开始关注塑料问题",
        "by": "launched our sustainability strategy last year（战略去年启动，不等于此前不关注）"
      },
      {
        "type": "字面含义",
        "text": "霍恩说人造草不与他们“排在同一行”",
        "by": "in line with our ethos（固定搭配，意为“与理念一致”）"
      }
    ]
  },
  "y2023-r1-p3-s1": {
    "clauses": [
      "主句：We recommend using real grass",
      "非谓语（动名词，作宾语）：using real grass",
      "非限制性定语从句：which include supporting wildlife, alleviating flooding and cooling the environment",
      "非谓语（动名词，并列作 include 的宾语）：supporting / alleviating / cooling",
      "介词短语（原因状语）：because of its environmental benefits"
    ],
    "verbs": [
      {
        "chunk": "recommend",
        "gloss": "推荐（把主张给出去）",
        "dir": "out"
      },
      {
        "chunk": "include",
        "gloss": "包含（把三项效益纳进来）",
        "dir": "in"
      },
      {
        "chunk": "supporting",
        "gloss": "支撑（向野生动物供给生存条件）",
        "dir": "out"
      },
      {
        "chunk": "alleviating",
        "gloss": "缓解（把洪水势头收住）",
        "dir": "in"
      },
      {
        "chunk": "cooling",
        "gloss": "降温（把热量收走）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "because of",
        "judge": "钉范围：把推荐理由限定在“环境效益”这一条"
      },
      {
        "word": "which",
        "judge": "钉范围：非限制性定语从句补充效益的具体内容，不改变主句"
      },
      {
        "word": "and",
        "judge": "递进：三项效益依次叠加，力度加码"
      }
    ],
    "reading": "学会 对 真草 公开推荐，方向正（给出支持与理由）",
    "predict": "若出题，正确项必是“真草因环境效益被推荐”方向",
    "gist10": "真草环保故被推荐",
    "traps": [
      {
        "type": "偷换概念",
        "text": "推荐真草是因为它价格更低",
        "by": "because of its environmental benefits"
      },
      {
        "type": "以偏概全",
        "text": "真草只有缓解洪水一项好处",
        "by": "supporting wildlife, alleviating flooding and cooling the environment（三项并列）"
      },
      {
        "type": "正反颠倒",
        "text": "学会建议用人工草替代真草",
        "by": "We recommend using real grass"
      }
    ]
  },
  "y2023-r1-p4-s1": {
    "clauses": [
      "主句：The RHS's decision comes",
      "时间状语从句：as campaigners try to raise awareness of the problems",
      "非谓语（不定式，作 try 的宾语）：to raise awareness",
      "定语从句（省略关系词）：fake grass causes (problems)"
    ],
    "verbs": [
      {
        "chunk": "comes",
        "gloss": "到来、出台（时间上发生）",
        "dir": "flat"
      },
      {
        "chunk": "try",
        "gloss": "试图（意图，未保证结果）",
        "dir": "flat"
      },
      {
        "chunk": "to raise",
        "gloss": "提高认识（把信息推给公众）",
        "dir": "out"
      },
      {
        "chunk": "causes",
        "gloss": "造成问题（危害施出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：把两件事钉在同一时间点上，不表态因果"
      },
      {
        "word": "of",
        "judge": "钉范围：把 awareness 的对象限定为“人造草造成的问题”"
      }
    ],
    "reading": "活动人士 对 公众 揭露人造草问题，方向反（针对人造草施压）",
    "predict": "若出题，正确项必是“学会决定与公众反对同步出现”方向",
    "gist10": "决定与反对声同时到来",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "活动人士反对 RHS 的禁令",
        "by": "comes as campaigners try to raise awareness（双方同向，不是对立）"
      },
      {
        "type": "偷换概念",
        "text": "活动人士在揭露真草的问题",
        "by": "the problems fake grass causes"
      },
      {
        "type": "过度推断",
        "text": "活动人士迫使 RHS 作出决定",
        "by": "comes as（只表同时，未表因果）"
      }
    ]
  },
  "y2023-r1-p4-s2": {
    "clauses": [
      "主句：A Twitter account already has more than 20,000 followers",
      "非限制性定语从句：which claims to cut through the greenwash of artificial grass",
      "非谓语（不定式，作 claims 的宾语）：to cut through the greenwash"
    ],
    "verbs": [
      {
        "chunk": "claims",
        "gloss": "自称（把主张抛出来）",
        "dir": "out"
      },
      {
        "chunk": "to cut through",
        "gloss": "揭穿（把伪装捅破）",
        "dir": "out"
      },
      {
        "chunk": "has",
        "gloss": "拥有（把粉丝聚起来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "which",
        "judge": "钉范围：非限制性定语从句只补充账号主张，不改变主句"
      },
      {
        "word": "already",
        "judge": "递进：强调粉丝规模已成事实"
      },
      {
        "word": "more than",
        "judge": "比较基准：以 20,000 为基准往上加"
      }
    ],
    "reading": "推特账号 对 漂绿宣传 揭穿并聚拢粉丝，方向反（对抗人造草行业话术）",
    "predict": "若出题，正确项必是“反人造草的声音已具规模”方向",
    "gist10": "反漂绿账号粉丝两万",
    "traps": [
      {
        "type": "字面含义",
        "text": "账号声称要“切穿绿色涂料”",
        "by": "cut through the greenwash（固定搭配，意为揭穿漂绿）"
      },
      {
        "type": "偷换概念",
        "text": "该账号由 RHS 运营",
        "by": "A Twitter account（原文未交代运营者）"
      },
      {
        "type": "过度推断",
        "text": "两万粉丝足以迫使政府立法",
        "by": "more than 20,000 followers（只讲规模，未讲效果）"
      }
    ]
  },
  "y2023-r1-p4-s3": {
    "clauses": [
      "主句：It is trying to encourage people to sign two petitions",
      "非谓语（不定式，作 trying 的宾语）：to encourage people to sign two petitions",
      "非谓语（不定式，作宾补）：to sign",
      "非谓语（现在分词，后置定语）：calling for a ban … / calling for an “ecological damage” tax …",
      "同位语：one … and another …"
    ],
    "verbs": [
      {
        "chunk": "is trying",
        "gloss": "试图（意图，未必成功）",
        "dir": "flat"
      },
      {
        "chunk": "to encourage",
        "gloss": "鼓励、推动他人行动",
        "dir": "out"
      },
      {
        "chunk": "to sign",
        "gloss": "签名（把名字纳入名单）",
        "dir": "in"
      },
      {
        "chunk": "calling for",
        "gloss": "呼吁要求（把诉求提给决策方）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "one … another",
        "judge": "钉范围：把两份请愿的诉求分别钉死，各管一件事"
      },
      {
        "word": "and",
        "judge": "递进：禁售与征税两项诉求叠加，压力加码"
      },
      {
        "word": "to",
        "judge": "钉范围：把鼓励的目的限定为“签署两份请愿”"
      }
    ],
    "reading": "推特账号 对 公众 推动联署禁售与征税，方向反（向监管与市场施压）",
    "predict": "若出题，正确项必是“活动人士要求禁售并征税”方向",
    "gist10": "推动禁售与征税联署",
    "traps": [
      {
        "type": "偷换概念",
        "text": "请愿要求禁止使用真草",
        "by": "a ban on the sale of plastic grass"
      },
      {
        "type": "答非所问",
        "text": "请愿要求政府补贴人造草",
        "by": "an “ecological damage” tax（是征税，不是补贴）"
      },
      {
        "type": "正反颠倒",
        "text": "该账号只做宣传，不组织行动",
        "by": "trying to encourage people to sign two petitions"
      }
    ]
  },
  "y2023-r1-p4-s4": {
    "clauses": [
      "主句：They have gathered 7,276 and 11,282 signatures",
      "助动词 + 实义动词：have + gathered（现在完成时）",
      "并列宾语：7,276 and 11,282（分别对应两份请愿）"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "已经（完成时助动词，标记结果已达成）",
        "dir": "flat"
      },
      {
        "chunk": "gathered",
        "gloss": "征集到（把散落的签名收拢）",
        "dir": "in"
      },
      {
        "chunk": "have gathered",
        "gloss": "已累计征集（合力收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "钉范围：并置两个数字，各归一份请愿，不合并计数"
      }
    ],
    "reading": "两份请愿 对 签名 完成征集，方向中性（只报数量，不判成败）",
    "predict": "若出题，正确项必是“两份请愿各获若干签名”方向",
    "gist10": "两份请愿征集签名",
    "traps": [
      {
        "type": "偷换概念",
        "text": "两份请愿合计征集 18,558 个签名",
        "by": "7,276 and 11,282（分别列出，未给合计）"
      },
      {
        "type": "无中生有",
        "text": "签名数已达到政府必须回应的门槛",
        "by": "have gathered（原文未提任何门槛）"
      },
      {
        "type": "过度推断",
        "text": "签名数量足以迫使政府改变立场",
        "by": "have gathered（只讲征集到，未讲效果）"
      }
    ]
  },
  "y2023-r1-p5-s1": {
    "clauses": [
      "主句：supporters of fake grass point out …",
      "宾语从句（省略 that）：there is also an environmental impact with natural lawns",
      "非限制性定语从句：which need mowing and therefore usually consume electricity or petrol",
      "非谓语（动名词，作 need 的宾语）：mowing"
    ],
    "verbs": [
      {
        "chunk": "point out",
        "gloss": "指出（把反驳抛出来）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "存在（there be 的存在判定）",
        "dir": "flat"
      },
      {
        "chunk": "need mowing",
        "gloss": "需要修剪（草要被割掉）",
        "dir": "flat"
      },
      {
        "chunk": "consume",
        "gloss": "消耗电力或汽油（把能源吃进去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "However",
        "judge": "取前舍后：前文禁令只是铺垫，重心翻到反方理由"
      },
      {
        "word": "also",
        "judge": "递进：强调真草“同样”有影响，抵消单方面指责"
      },
      {
        "word": "therefore",
        "judge": "取前舍后：修剪是因，耗能是果，重心落在耗能"
      }
    ],
    "reading": "支持者 对 真草 指出其同样耗能，方向反（反击“真草更环保”的预设）",
    "predict": "若出题，正确项必是“真草也有环境代价”方向",
    "gist10": "真草也要修剪耗能",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "支持者承认人造草没有任何环境代价",
        "by": "there is also an environmental impact with natural lawns（说的是真草）"
      },
      {
        "type": "偷换概念",
        "text": "真草的主要问题是浪费水资源",
        "by": "consume electricity or petrol（本句说的是耗电耗油）"
      },
      {
        "type": "无中生有",
        "text": "修剪草坪会直接污染地下水",
        "by": "consume electricity or petrol（只提能源消耗）"
      }
    ]
  },
  "y2023-r1-p5-s2": {
    "clauses": [
      "主句：The industry also points out …",
      "宾语从句一：that real grass requires considerable amounts of water, weed killer or other treatments",
      "宾语从句二：that people who lay fake grass tend to use their garden more",
      "定语从句：who lay fake grass",
      "非谓语（不定式，作 tend 的宾语）：to use their garden more"
    ],
    "verbs": [
      {
        "chunk": "points out",
        "gloss": "指出（继续把论据抛出）",
        "dir": "out"
      },
      {
        "chunk": "requires",
        "gloss": "需要（把水与药剂吸进来）",
        "dir": "in"
      },
      {
        "chunk": "lay",
        "gloss": "铺设（把草皮装进花园）",
        "dir": "in"
      },
      {
        "chunk": "tend to use",
        "gloss": "倾向于使用（描述习惯）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在上一句之上再加一条论据"
      },
      {
        "word": "and that",
        "judge": "递进：第二个宾语从句叠加，补上“用户更常用花园”"
      },
      {
        "word": "or",
        "judge": "钉范围：并列列举水、除草剂等养护项，不穷尽"
      }
    ],
    "reading": "行业 对 真草 列出耗水用药之弊，方向反（为自家产品辩护）",
    "predict": "若出题，正确项必是“真草养护成本高”方向",
    "gist10": "真草耗水还得用药",
    "traps": [
      {
        "type": "偷换概念",
        "text": "真草需要消耗大量汽油",
        "by": "water, weed killer or other treatments（汽油是上一句修剪的代价）"
      },
      {
        "type": "以偏概全",
        "text": "所有人造草用户都更热爱园艺",
        "by": "tend to（倾向，不是全部）"
      },
      {
        "type": "答非所问",
        "text": "本句说明人造草该如何养护",
        "by": "real grass requires …（主语是真草）"
      }
    ]
  },
  "y2023-r1-p5-s3": {
    "clauses": [
      "主句：The industry also claims …",
      "宾语从句：that people … spend an average of £500 on trees or shrubs for their garden",
      "定语从句：who lay fake grass",
      "非限制性定语从句：which provides habitat for insects",
      "介词短语：on trees or shrubs / for their garden"
    ],
    "verbs": [
      {
        "chunk": "claims",
        "gloss": "声称（把说法给出去）",
        "dir": "out"
      },
      {
        "chunk": "lay",
        "gloss": "铺设（把草皮装进花园）",
        "dir": "in"
      },
      {
        "chunk": "spend",
        "gloss": "花钱（把钱付出去）",
        "dir": "out"
      },
      {
        "chunk": "provides",
        "gloss": "提供栖息地（把庇护给昆虫）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：第三条论据叠加，为产品持续加分"
      },
      {
        "word": "which",
        "judge": "钉范围：把补充信息限定在“买树篱”这件事上"
      },
      {
        "word": "an average of",
        "judge": "比较基准：均值口径，不代表每人都花 500"
      }
    ],
    "reading": "行业 对 人造草用户 举证其额外绿化支出，方向正（为用户与产品辩护）",
    "predict": "若出题，正确项必是“人造草用户也会种树护虫”方向",
    "gist10": "用户还花钱种树篱",
    "traps": [
      {
        "type": "字面含义",
        "text": "500 英镑本身为昆虫提供了栖息地",
        "by": "which provides habitat（先行词是买树篱这件事）"
      },
      {
        "type": "以偏概全",
        "text": "每位用户都花 500 英镑买树",
        "by": "an average of £500（只是平均值）"
      },
      {
        "type": "无中生有",
        "text": "行业承认人造草破坏了昆虫栖息地",
        "by": "claims（行业是在辩护，不是在认错）"
      }
    ]
  },
  "y2023-r1-p6-s1": {
    "clauses": [
      "主句：the government responded that …",
      "非限制性定语从句：which gathered 30,000 signatures",
      "宾语从句：it has no plans to ban the use of artificial grass",
      "非谓语（动名词，作 about 的宾语）：banning fake lawns",
      "非谓语（不定式，作 plans 的后置定语）：to ban the use of artificial grass"
    ],
    "verbs": [
      {
        "chunk": "responded",
        "gloss": "回应（把答复给出去）",
        "dir": "out"
      },
      {
        "chunk": "gathered",
        "gloss": "征集到（把签名收进来）",
        "dir": "in"
      },
      {
        "chunk": "has no plans",
        "gloss": "没有计划（否定性判定）",
        "dir": "flat"
      },
      {
        "chunk": "to ban",
        "gloss": "禁止（收紧、约束使用）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In response to",
        "judge": "钉范围：把回应对象限定为这一份请愿"
      },
      {
        "word": "which",
        "judge": "钉范围：非限制性定语从句只补请愿规模，不改变主句"
      },
      {
        "word": "last year",
        "judge": "钉范围：把请愿时间钉在去年"
      }
    ],
    "reading": "政府 对 禁用人造草 明确说不，方向反（拒绝收紧监管）",
    "predict": "若出题，正确项必是“政府暂无禁用计划”方向",
    "gist10": "政府称无禁用计划",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "政府已承诺禁止使用人工草",
        "by": "no plans to ban"
      },
      {
        "type": "偷换概念",
        "text": "政府回应的是那个 7,276 人签名的请愿",
        "by": "another petition … 30,000 signatures（是另一份、三万人）"
      },
      {
        "type": "过度推断",
        "text": "政府永远不会禁用人工草",
        "by": "no plans（只说当前没有计划）"
      }
    ]
  },
  "y2023-r1-p7-s1": {
    "clauses": [
      "主句：It added: …",
      "引语主干：We prefer A rather than B",
      "非谓语（不定式，作 prefer 的宾语）：to help people and organisations make the right choice",
      "非谓语（省略 to 的不定式，作 help 的宾补）：(to) make the right choice",
      "非谓语（动名词，rather than 的宾语）：legislating on such matters"
    ],
    "verbs": [
      {
        "chunk": "added",
        "gloss": "补充说（把话再给出去）",
        "dir": "out"
      },
      {
        "chunk": "prefer",
        "gloss": "更倾向于（取舍判断）",
        "dir": "flat"
      },
      {
        "chunk": "to help … make",
        "gloss": "帮助他人做选择（向外助力）",
        "dir": "out"
      },
      {
        "chunk": "legislating",
        "gloss": "立法（用规则收紧）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "rather than",
        "judge": "取前舍后：舍立法，取帮助引导"
      },
      {
        "word": "on such matters",
        "judge": "钉范围：立法对象被限定为“这类事务”"
      }
    ],
    "reading": "政府 对 公众选择 以引导代替立法，方向反（拒绝强制手段）",
    "predict": "若出题，正确项必是“政府倾向引导而非立法”方向",
    "gist10": "政府宁引导不立法",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "政府主张就人造草问题立法",
        "by": "rather than legislating"
      },
      {
        "type": "偷换概念",
        "text": "政府说要替公众作出决定",
        "by": "help … make the right choice（是帮助，不是代替）"
      },
      {
        "type": "字面含义",
        "text": "政府“更喜欢”立法这条路",
        "by": "prefer … rather than（取舍落在前项“帮助”）"
      }
    ]
  },
  "y2023-r1-p7-s2": {
    "clauses": [
      "主句一：the use of artificial grass must comply with the legal and policy safeguards",
      "主句二（while 对比分句）：measures … should serve to encourage public authorities …",
      "非谓语（不定式，目的状语）：to protect biodiversity and ensure sustainable drainage",
      "非谓语（不定式，作 serve 的宾语）：to encourage public authorities to consider sustainable alternatives",
      "插入语（举例）：such as the strengthened biodiversity duty"
    ],
    "verbs": [
      {
        "chunk": "must comply with",
        "gloss": "必须遵守（被现行规则收住）",
        "dir": "in"
      },
      {
        "chunk": "to protect",
        "gloss": "保护（把生物多样性守住）",
        "dir": "in"
      },
      {
        "chunk": "ensure",
        "gloss": "确保（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "should serve to encourage",
        "gloss": "应起引导作用（把方向推给机构）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "However",
        "judge": "取前舍后：前文“不立法”只是让步，重心是“必须合规”"
      },
      {
        "word": "while",
        "judge": "比较基准：把硬约束与软引导两类手段并置对比"
      },
      {
        "word": "such as",
        "judge": "钉范围：举例限定措施范围，不穷尽"
      },
      {
        "word": "must",
        "judge": "钉范围：强制义务，不是建议"
      }
    ],
    "reading": "政府 对 人工草使用者 要求守住合规底线并引导替代，方向中性偏正（不禁止但收紧）",
    "predict": "若出题，正确项必是“使用须守现行法规、政策引导替代”方向",
    "gist10": "使用须合规政策引导",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "政府将立法全面禁用人造草",
        "by": "must comply with the … safeguards（是遵守现行规则，不是新禁令）"
      },
      {
        "type": "答非所问",
        "text": "政府要求拆除已铺好的人造草坪",
        "by": "to consider sustainable alternatives（只是引导考虑）"
      },
      {
        "type": "过度推断",
        "text": "现行法规已足以彻底解决塑料污染",
        "by": "should serve to encourage（应起作用，不是保证有效）"
      }
    ]
  }
};

window.KAOYAN_VERB_2023.reading2 = {
  "y2023-r2-p1-s1": {
    "clauses": [
      "主句：It is easy …（it 为形式主语）",
      "非谓语（不定式，真正主语）：to dismiss the federal government's ideas as absurd",
      "非谓语（动名词，介词 for 的宾语）：plugging the chronic funding gap",
      "介词短语嵌套：of our national parks（修饰 gap）"
    ],
    "verbs": [
      {
        "chunk": "is easy",
        "gloss": "（判定）很容易",
        "dir": "flat"
      },
      {
        "chunk": "dismiss … as absurd",
        "gloss": "斥为荒谬（一推了之，不愿细看）",
        "dir": "out"
      },
      {
        "chunk": "plugging the funding gap",
        "gloss": "填补资金缺口（把钱往里堵）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "for",
        "judge": "钉范围：限定这些设想针对的对象是「长期资金缺口」，不是公园的所有问题"
      }
    ],
    "reading": "作者 对 联邦政府的设想 给出「可斥为荒谬」的评价，方向中性偏反（暂不认可）",
    "predict": "若出题，正确项必是「这些设想看似荒诞」方向",
    "gist10": "政府设想易被斥荒谬",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为这些设想值得认真对待",
        "by": "easy to dismiss … as absurd"
      },
      {
        "type": "偷换概念",
        "text": "联邦政府的设想是要关停国家公园",
        "by": "plugging the funding gap（是补钱，不是关停）"
      },
      {
        "type": "过度推断",
        "text": "作者已断定这些设想必然失败",
        "by": "easy to dismiss（只说容易被斥为荒谬，未断言结果）"
      }
    ]
  },
  "y2023-r2-p1-s2": {
    "clauses": [
      "主句：Can anyone really think …（疑问句，can 提前）",
      "宾语从句（省略 that）：it's a good idea to allow …",
      "非谓语（不定式，真正主语）：to allow Amazon deliveries … or food trucks …",
      "非谓语（不定式，宾补）：to line up under the redwood trees"
    ],
    "verbs": [
      {
        "chunk": "think",
        "gloss": "认为（判断）",
        "dir": "flat"
      },
      {
        "chunk": "allow",
        "gloss": "允许（放行进来）",
        "dir": "in"
      },
      {
        "chunk": "deliveries to your tent",
        "gloss": "把快递直送帐篷（服务推到眼前）",
        "dir": "out"
      },
      {
        "chunk": "line up",
        "gloss": "排成一列（聚拢过来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "递进：两种荒诞场景任取其一都成立，反问力度加倍"
      },
      {
        "word": "really",
        "judge": "递进：加强反问语气，逼读者承认没人会这么想"
      }
    ],
    "reading": "作者 对 把商业配送引进公园 发出反问，方向反（否定商业化侵入）",
    "predict": "若出题，正确项必是「这种商业化设想很荒唐」方向",
    "gist10": "反问配送进帐篷荒唐",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为把快递送进公园是个好主意",
        "by": "Can anyone really think … a good idea（反问即否定）"
      },
      {
        "type": "字面含义",
        "text": "作者真在征询读者是否支持该方案",
        "by": "Can anyone really think（修辞疑问，非真提问）"
      },
      {
        "type": "偷换概念",
        "text": "作者反对的是游客在公园露营",
        "by": "Amazon deliveries / food trucks（反对的是商业服务，不是露营）"
      }
    ]
  },
  "y2023-r2-p2-s1": {
    "clauses": [
      "主句：the government is right about one thing",
      "同位性从句（冒号后）：U.S. national parks are in crisis",
      "介词短语：(about one thing) 限定范围；(in crisis) 作表语"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（系动词，表判断）",
        "dir": "flat"
      },
      {
        "chunk": "is right about",
        "gloss": "在……上判断正确",
        "dir": "flat"
      },
      {
        "chunk": "are in crisis",
        "gloss": "陷入危机（被困境收住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：第一段的嘲讽让路，重心落在「危机为真」"
      }
    ],
    "reading": "政府 对 公园现状 判断正确，方向中性（承认危机存在）",
    "predict": "若出题，正确项必是「公园确实陷入危机」方向",
    "gist10": "公园确实陷入危机",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为政府的判断全盘错误",
        "by": "But the government is right about one thing"
      },
      {
        "type": "以偏概全",
        "text": "作者认可政府的全部设想",
        "by": "about one thing（只认一点）"
      },
      {
        "type": "无中生有",
        "text": "危机源于政府管理不善",
        "by": "are in crisis（只说危机，未说原因）"
      }
    ]
  },
  "y2023-r2-p2-s2": {
    "clauses": [
      "主句：they have a maintenance backlog",
      "状语：(Collectively) 把个体公园并成整体口径",
      "后置定语：(of more than $12 billion) 修饰 backlog"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "背着（当前持有状态）",
        "dir": "flat"
      },
      {
        "chunk": "maintenance backlog",
        "gloss": "维修欠账越堆越多（活往里积）",
        "dir": "in"
      },
      {
        "chunk": "of more than $12 billion",
        "gloss": "金额已逾 120 亿（缺口被量化）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Collectively",
        "judge": "钉范围：把口径限定为「所有公园合计」，不是单个公园"
      },
      {
        "word": "more than",
        "judge": "比较基准：以 120 亿为下限，实际情况更高"
      }
    ],
    "reading": "各公园 合计 背着逾 120 亿维修欠账，方向往内（缺口不断累积）",
    "predict": "若出题，正确项必是「维修欠账规模巨大」方向",
    "gist10": "维修欠账逾百亿",
    "traps": [
      {
        "type": "字面含义",
        "text": "公园手里有 120 亿美元可支配",
        "by": "backlog of more than $12 billion（是欠账，不是资产）"
      },
      {
        "type": "偷换概念",
        "text": "缺口来自游客过多",
        "by": "maintenance backlog（讲的是维修欠账）"
      },
      {
        "type": "无中生有",
        "text": "这 120 亿已由联邦政府拨付到位",
        "by": "have a maintenance backlog（只说欠账，未说已拨款）"
      }
    ]
  },
  "y2023-r2-p2-s3": {
    "clauses": [
      "主句：Roads, trails, restrooms, visitor centers and other infrastructure are crumbling",
      "列举成分：<> 内四项为 infrastructure 的具体化",
      "谓语部分：are crumbling（现在进行时，复数一致）"
    ],
    "verbs": [
      {
        "chunk": "are crumbling",
        "gloss": "正在坍塌、日渐破败（一点点往外崩）",
        "dir": "out"
      },
      {
        "chunk": "are",
        "gloss": "处于（进行时助动词，表持续）",
        "dir": "flat"
      },
      {
        "chunk": "infrastructure",
        "gloss": "基础设施（被消耗的底座）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：other infrastructure 把列举收口，范围再加一档"
      },
      {
        "word": "other",
        "judge": "钉范围：除列出的四项外还有更多，不止这几类"
      }
    ],
    "reading": "各类设施 自身 正在崩坏，方向往外（功能一点点流失）",
    "predict": "若出题，正确项必是「基础设施普遍失修」方向",
    "gist10": "设施普遍失修崩坏",
    "traps": [
      {
        "type": "以偏概全",
        "text": "只有道路需要维修",
        "by": "Roads, trails, restrooms, visitor centers and other infrastructure"
      },
      {
        "type": "正反颠倒",
        "text": "公园设施刚完成翻新",
        "by": "are crumbling"
      },
      {
        "type": "无中生有",
        "text": "坍塌已造成游客伤亡",
        "by": "are crumbling（只说破败，未提伤亡）"
      }
    ]
  },
  "y2023-r2-p3-s1": {
    "clauses": [
      "主句：privatizing and commercializing the campgrounds would not be a cure-all",
      "非谓语（动名词，作主语）：privatizing … / commercializing …",
      "谓语部分：would not be a cure-all（情态 + 否定 + 表语）"
    ],
    "verbs": [
      {
        "chunk": "privatizing",
        "gloss": "私有化（把公家的事交出去）",
        "dir": "out"
      },
      {
        "chunk": "commercializing",
        "gloss": "商业化（把生意逻辑纳进来）",
        "dir": "in"
      },
      {
        "chunk": "would not be",
        "gloss": "不会是（否定判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：承认危机让路，重心落在「私有化不是解药」"
      },
      {
        "word": "not",
        "judge": "钉范围：否定的是「万能」，不是「有用」"
      }
    ],
    "reading": "私有化与商业化 对 公园问题 当不成解药，方向反（否定该方案）",
    "predict": "若出题，正确项必是「私有化解决不了根本问题」方向",
    "gist10": "私有化并非万能药",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "私有化能一举解决公园资金问题",
        "by": "would not be a cure-all"
      },
      {
        "type": "过度推断",
        "text": "作者反对任何形式的私有化",
        "by": "not a cure-all（只否定「万能」，未全盘否定）"
      },
      {
        "type": "偷换概念",
        "text": "作者反对的是游客使用营地",
        "by": "privatizing and commercializing the campgrounds（反对的是经营方式）"
      }
    ]
  },
  "y2023-r2-p3-s2": {
    "clauses": [
      "并列分句一：Campgrounds are a tiny portion of the overall infrastructure backlog",
      "并列分句二：businesses in the parks hand over … 5% … to the National Park Service",
      "插入语：(on average) 修饰 hand over 的比例"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（占比判定）",
        "dir": "flat"
      },
      {
        "chunk": "a tiny portion",
        "gloss": "只占极小一片（份额被压扁）",
        "dir": "in"
      },
      {
        "chunk": "hand over",
        "gloss": "上缴、交出（把钱递出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：两条证据同向叠加，一起削弱私有化的效力"
      },
      {
        "word": "only",
        "judge": "钉范围：把上交比例钉在「仅约 5%」"
      },
      {
        "word": "on average",
        "judge": "钉范围：说明 5% 是平均值，不是个别现象"
      }
    ],
    "reading": "营地与企业 对 资金缺口 贡献极小，方向往内（补不上缺口）",
    "predict": "若出题，正确项必是「私有化收益杯水车薪」方向",
    "gist10": "营地小企业上缴少",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "私有化能把巨额收入带进公园",
        "by": "only about 5% of their revenues"
      },
      {
        "type": "偷换概念",
        "text": "营地占了基础设施欠账的大头",
        "by": "a tiny portion（占比极小）"
      },
      {
        "type": "过度推断",
        "text": "企业上缴比例低是故意逃税",
        "by": "hand over … only about 5%（只说比例，未说原因）"
      }
    ]
  },
  "y2023-r2-p4-s1": {
    "clauses": [
      "主句：increased privatization would certainly undercut one of the major reasons",
      "定语从句：why 300 million visitors come to the parks each year",
      "非谓语（不定式，解释 reasons）：to enjoy nature and get a break from the commercial drumbeat",
      "定语从句：that overwhelms daily life"
    ],
    "verbs": [
      {
        "chunk": "would undercut",
        "gloss": "会削弱、掏空（把底座削掉）",
        "dir": "out"
      },
      {
        "chunk": "come (to the parks)",
        "gloss": "前来（人流涌入）",
        "dir": "in"
      },
      {
        "chunk": "get a break from",
        "gloss": "从……中脱身、歇口气",
        "dir": "out"
      },
      {
        "chunk": "overwhelms",
        "gloss": "淹没、压垮（压力压过来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Moreover",
        "judge": "递进：在「补不上钱」之上再加一条「破坏体验」"
      },
      {
        "word": "certainly",
        "judge": "递进：把判断从推测推到近乎必然"
      }
    ],
    "reading": "私有化 对 游客体验 造成削弱，方向反（把公园的商业净土属性削掉）",
    "predict": "若出题，正确项必是「私有化会破坏游客的游览体验」方向",
    "gist10": "私有化削弱游览体验",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "私有化能让游客更好地亲近自然",
        "by": "would certainly undercut"
      },
      {
        "type": "偷换概念",
        "text": "被削弱的是公园的门票收入",
        "by": "one of the major reasons why visitors come（削弱的是来园理由）"
      },
      {
        "type": "过度推断",
        "text": "私有化会让游客再也不来公园",
        "by": "undercut one of the major reasons（削弱理由，未断言绝迹）"
      }
    ]
  },
  "y2023-r2-p5-s1": {
    "clauses": [
      "主句：The real problem is that …",
      "表语从句：the parks have been chronically starved of funding",
      "被动结构：have been starved（现在完成被动）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "在于（判定）",
        "dir": "flat"
      },
      {
        "chunk": "have been",
        "gloss": "一直是（状态延续）",
        "dir": "flat"
      },
      {
        "chunk": "starved of funding",
        "gloss": "被长期断了供给（资源被抽走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "chronically",
        "judge": "钉范围：把时间限定为长期、反复，而非一时短缺"
      }
    ],
    "reading": "资金供给 对 公园 长期断供，方向往外（钱被抽走）",
    "predict": "若出题，正确项必是「症结是资金长期不足」方向",
    "gist10": "症结是资金长期不足",
    "traps": [
      {
        "type": "偷换概念",
        "text": "真正的问题是游客太多",
        "by": "starved of funding（是钱不够，不是人多）"
      },
      {
        "type": "正反颠倒",
        "text": "公园资金一直很充裕",
        "by": "starved of funding"
      },
      {
        "type": "过度推断",
        "text": "只要加钱就能解决全部问题",
        "by": "The real problem is …（只指出根因，未说加钱可全解）"
      }
    ]
  },
  "y2023-r2-p5-s2": {
    "clauses": [
      "主句：An economic survey of 700 U.S. taxpayers found that …",
      "宾语从句：people would be willing to pay a significant amount of money",
      "非谓语（不定式，目的状语）：to make sure …",
      "宾语从句（省略 that）：the parks and their programs are kept intact"
    ],
    "verbs": [
      {
        "chunk": "found",
        "gloss": "调查发现（给出证据）",
        "dir": "flat"
      },
      {
        "chunk": "would be willing to pay",
        "gloss": "愿意掏钱（把钱交出来）",
        "dir": "out"
      },
      {
        "chunk": "to make sure",
        "gloss": "确保（把结果钉住）",
        "dir": "in"
      },
      {
        "chunk": "are kept intact",
        "gloss": "被保持完好（守住现状）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：公园与项目要一起保住，范围加宽"
      },
      {
        "word": "would",
        "judge": "钉范围：表意愿推测，不是已发生的事实"
      }
    ],
    "reading": "纳税人 对 公园 表示愿掏钱维持，方向往外（钱自愿交出去）",
    "predict": "若出题，正确项必是「公众愿意为公园多付钱」方向",
    "gist10": "纳税人愿掏钱保公园",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "公众不愿为公园额外付费",
        "by": "would be willing to pay a significant amount"
      },
      {
        "type": "以偏概全",
        "text": "所有美国人都愿意多掏钱",
        "by": "700 U.S. taxpayers（只是样本）"
      },
      {
        "type": "偷换概念",
        "text": "人们愿意多付钱是为了多建商业设施",
        "by": "kept intact（是为保持完好）"
      }
    ]
  },
  "y2023-r2-p5-s3": {
    "clauses": [
      "主句：Some 81% of respondents said that …",
      "宾语从句（省略 that）：they would be willing to pay additional taxes",
      "非谓语（不定式，目的状语）：to avoid any cuts to the national parks",
      "时间状语：(for the next 10 years)"
    ],
    "verbs": [
      {
        "chunk": "said",
        "gloss": "表示（陈述）",
        "dir": "flat"
      },
      {
        "chunk": "would be willing to pay",
        "gloss": "愿意多缴（把钱交出去）",
        "dir": "out"
      },
      {
        "chunk": "to avoid",
        "gloss": "避免（把削减挡在门外）",
        "dir": "in"
      },
      {
        "chunk": "cuts",
        "gloss": "削减（把预算砍掉）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "for the next 10 years",
        "judge": "钉范围：把承诺限定在未来十年之内"
      },
      {
        "word": "any",
        "judge": "钉范围：任何一项削减都不接受，态度最强"
      }
    ],
    "reading": "多数受访者 对 公园 愿以加税换不削减，方向往外（自愿多掏钱）",
    "predict": "若出题，正确项必是「多数人同意为公园多缴税」方向",
    "gist10": "多数人愿加税保公园",
    "traps": [
      {
        "type": "偷换概念",
        "text": "81% 的人反对向公园收税",
        "by": "pay additional taxes to avoid cuts（是愿多缴）"
      },
      {
        "type": "过度推断",
        "text": "加税后削减一定会停止",
        "by": "to avoid any cuts（只是意愿，未说结果）"
      },
      {
        "type": "以偏概全",
        "text": "全体国民都支持加税",
        "by": "respondents（只是受访者）"
      }
    ]
  },
  "y2023-r2-p6-s1": {
    "clauses": [
      "主句：The national parks provide great value to U.S. residents",
      "非谓语（不定式，后置定语）：to escape（修饰 places）",
      "并列介词短语：as places to escape / as symbols of nature"
    ],
    "verbs": [
      {
        "chunk": "provide",
        "gloss": "提供（把价值给出去）",
        "dir": "out"
      },
      {
        "chunk": "to escape",
        "gloss": "逃离（从日常中抽身）",
        "dir": "out"
      },
      {
        "chunk": "symbols of nature",
        "gloss": "充当自然的象征（符号化承载）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "both … and",
        "judge": "递进：两种身份并列叠加，价值不止一面"
      },
      {
        "word": "as",
        "judge": "钉范围：限定公园是以「去处／象征」的身份提供价值"
      }
    ],
    "reading": "公园 对 居民 输出双重价值，方向往外（价值给到人）",
    "predict": "若出题，正确项必是「公园对居民价值多元」方向",
    "gist10": "公园对居民价值多元",
    "traps": [
      {
        "type": "以偏概全",
        "text": "公园的价值只在于供人游憩",
        "by": "both as places to escape and as symbols of nature"
      },
      {
        "type": "偷换概念",
        "text": "公园的价值主要给外国游客",
        "by": "to U.S. residents"
      },
      {
        "type": "无中生有",
        "text": "公园的价值可以用门票收入衡量",
        "by": "provide great value（未提货币计量）"
      }
    ]
  },
  "y2023-r2-p6-s2": {
    "clauses": [
      "主句：they produce value",
      "介词短语并列：from their extensive educational programs / their positive impact … / their contribution … / through tourism",
      "嵌套修饰：(on the climate)、(through carbon sequestration)、(to our cultural and artistic life)"
    ],
    "verbs": [
      {
        "chunk": "produce value",
        "gloss": "创造价值（把价值产出来）",
        "dir": "out"
      },
      {
        "chunk": "carbon sequestration",
        "gloss": "固碳（把碳收住）",
        "dir": "in"
      },
      {
        "chunk": "positive impact",
        "gloss": "产生积极影响（作用输出）",
        "dir": "out"
      },
      {
        "chunk": "contribution",
        "gloss": "作出贡献（拿出来给文化生活）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "On top of this",
        "judge": "递进：在上一句的价值之上再加一层"
      },
      {
        "word": "and of course",
        "judge": "递进：把旅游也补进来，语气更肯定"
      }
    ],
    "reading": "公园 对 社会 多路输出价值，方向往外（价值持续给出）",
    "predict": "若出题，正确项必是「公园的价值来源多样」方向",
    "gist10": "公园多路输出价值",
    "traps": [
      {
        "type": "偷换概念",
        "text": "公园只靠旅游业创造价值",
        "by": "their extensive educational programs … and of course through tourism"
      },
      {
        "type": "过度推断",
        "text": "公园的碳汇能扭转气候变化",
        "by": "positive impact on the climate（只说积极影响）"
      },
      {
        "type": "字面含义",
        "text": "公园在出售教育课程",
        "by": "educational programs（是公益项目，非售卖）"
      }
    ]
  },
  "y2023-r2-p6-s3": {
    "clauses": [
      "主句：The parks also help keep America's past alive",
      "非谓语（现在分词，方式状语）：working with thousands of local jurisdictions",
      "非谓语（不定式，目的）：to protect historical sites / to bring the stories … to life"
    ],
    "verbs": [
      {
        "chunk": "help keep … alive",
        "gloss": "帮助维持鲜活（把生命续住）",
        "dir": "in"
      },
      {
        "chunk": "working with",
        "gloss": "与……合作（把力量并到一起）",
        "dir": "in"
      },
      {
        "chunk": "to protect",
        "gloss": "保护（把遗址守住）",
        "dir": "in"
      },
      {
        "chunk": "bring … to life",
        "gloss": "使重现生机（把故事唤出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在已有价值上再加一条"
      },
      {
        "word": "and",
        "judge": "递进：两个目的并列，后者在前者之上再加一层"
      }
    ],
    "reading": "公园 与 地方辖区 共同守护历史，方向往内（把遗产收住、续住）",
    "predict": "若出题，正确项必是「公园在保护历史方面有重要价值」方向",
    "gist10": "公园合作守护历史",
    "traps": [
      {
        "type": "偷换概念",
        "text": "公园独自承担全部文物保护",
        "by": "working with thousands of local jurisdictions"
      },
      {
        "type": "无中生有",
        "text": "这些历史遗址带来大量旅游收入",
        "by": "protect historical sites（未提收入）"
      },
      {
        "type": "以偏概全",
        "text": "公园只保护自然景观",
        "by": "historical sites / the stories of these places"
      }
    ]
  },
  "y2023-r2-p7-s1": {
    "clauses": [
      "主句：The parks do all this",
      "状语：(on a shoestring) 方式状语",
      "回指：all this 指代前文列举的全部工作"
    ],
    "verbs": [
      {
        "chunk": "do",
        "gloss": "做、承担",
        "dir": "flat"
      },
      {
        "chunk": "on a shoestring",
        "gloss": "靠极少的钱硬撑",
        "dir": "in"
      },
      {
        "chunk": "all this",
        "gloss": "这一切（把前文工作全兜住）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "on a shoestring",
        "judge": "钉范围：把条件限定为「经费极少」，排除正常预算"
      }
    ],
    "reading": "公园 对 全部工作 以极少经费硬撑，方向往内（钱被压到最薄）",
    "predict": "若出题，正确项必是「公园经费极其拮据」方向",
    "gist10": "公园靠极少经费硬撑",
    "traps": [
      {
        "type": "字面含义",
        "text": "公园拿鞋带做了点文章",
        "by": "on a shoestring（习语，指极少的钱）"
      },
      {
        "type": "正反颠倒",
        "text": "公园经费十分宽裕",
        "by": "on a shoestring"
      },
      {
        "type": "以偏概全",
        "text": "公园只做了一两件事",
        "by": "all this（指前文全部工作）"
      }
    ]
  },
  "y2023-r2-p7-s2": {
    "clauses": [
      "主句：Congress allocates only $3 billion a year to the national park system",
      "定语从句：an amount that has been flat since 2001",
      "介词短语补充限定：with the exception of a one-time boost in 2009"
    ],
    "verbs": [
      {
        "chunk": "allocates",
        "gloss": "拨款（把钱拨出去）",
        "dir": "out"
      },
      {
        "chunk": "has been flat",
        "gloss": "一直持平（不涨不落）",
        "dir": "flat"
      },
      {
        "chunk": "one-time boost",
        "gloss": "一次性上调（临时加一把）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "only",
        "judge": "钉范围：把拨款额钉在「区区 30 亿」"
      },
      {
        "word": "since 2001",
        "judge": "钉范围：把持平的时间起点定在 2001 年"
      },
      {
        "word": "with the exception of",
        "judge": "取前舍后：整体持平成立，只把 2009 年剔除在外"
      }
    ],
    "reading": "国会 对 公园系统 常年只拨 30 亿且不涨，方向往内（投入被压住）",
    "predict": "若出题，正确项必是「拨款长期停滞、投入不足」方向",
    "gist10": "拨款二十年不涨",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "国会对公园的拨款逐年大幅增加",
        "by": "has been flat since 2001"
      },
      {
        "type": "偷换概念",
        "text": "30 亿是公园一年的总收入",
        "by": "Congress allocates … to the national park system（是国会拨款）"
      },
      {
        "type": "过度推断",
        "text": "2009 年的上调改变了长期趋势",
        "by": "a one-time boost（一次性，未改趋势）"
      }
    ]
  },
  "y2023-r2-p7-s3": {
    "clauses": [
      "主句一：the number of annual visitors has increased by more than 50% since 1980",
      "并列谓语：and (the number) now stands at 330 million visitors per year",
      "介词短语：(of annual visitors)、(by more than 50%)、(since 1980)、(at 330 million visitors)"
    ],
    "verbs": [
      {
        "chunk": "has increased",
        "gloss": "增长逾五成（人流涌进来）",
        "dir": "in"
      },
      {
        "chunk": "stands at",
        "gloss": "稳在高位（停住不动）",
        "dir": "flat"
      },
      {
        "chunk": "annual visitors",
        "gloss": "年年到访（持续涌入）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Meanwhile",
        "judge": "比较基准：与上句「拨款不涨」并置对照"
      },
      {
        "word": "by more than 50%",
        "judge": "比较基准：以 1980 年为基数比增幅"
      },
      {
        "word": "since 1980",
        "judge": "钉范围：把增长的时间跨度定在 1980 年以来"
      }
    ],
    "reading": "游客数量 对 公园 持续涌入并创新高，方向往内（压力全压给公园）",
    "predict": "若出题，正确项必是「游客大增而经费不增」方向",
    "gist10": "游客增五成达三亿",
    "traps": [
      {
        "type": "偷换概念",
        "text": "游客比 1980 年多了 3.3 亿",
        "by": "stands at 330 million visitors per year（是总量，不是增量）"
      },
      {
        "type": "正反颠倒",
        "text": "游客数量自 1980 年以来持续下降",
        "by": "has increased by more than 50%"
      },
      {
        "type": "过度推断",
        "text": "游客增长是设施坍塌的直接原因",
        "by": "and now stands at（并列事实，未断言因果）"
      }
    ]
  }
};

window.KAOYAN_VERB_2023.reading3 = {
  "y2023-r3-p1-s1": {
    "clauses": [
      "主句（倒装）：suggests Columbia University psychology professor Betsy Sparrow",
      "宾语从句：The Internet may be changing merely what we remember, not our capacity to do so",
      "名词性从句：what we remember（作 changing 的宾语）",
      "非谓语（不定式）：to do so（修饰 capacity）"
    ],
    "verbs": [
      {
        "chunk": "may be changing",
        "gloss": "也许正在改变（推测中的局部变动）",
        "dir": "flat"
      },
      {
        "chunk": "remember",
        "gloss": "记住（把内容收进记忆）",
        "dir": "in"
      },
      {
        "chunk": "suggests",
        "gloss": "提出（给出判断）",
        "dir": "flat"
      },
      {
        "chunk": "to do so",
        "gloss": "去记住（替代 remember）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "merely … not …",
        "judge": "钉范围：把变化锁在「记住什么」，排除「记忆能力」"
      },
      {
        "word": "may",
        "judge": "钉范围：推测语气，不是断言"
      }
    ],
    "reading": "互联网 对 人的记忆 只改动记忆内容，方向中性（不触及记忆能力）。",
    "predict": "若出题，正确项必是「改变记忆焦点而非削弱记忆能力」方向。",
    "gist10": "网络只改记忆内容",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "互联网削弱了人的记忆能力",
        "by": "not our capacity（明确否定的正是能力）"
      },
      {
        "type": "偷换概念",
        "text": "互联网延长了记忆的持续时间",
        "by": "what we remember / capacity（讲内容与能力，不讲时长）"
      },
      {
        "type": "过度推断",
        "text": "互联网必然使人丧失记忆能力",
        "by": "may be changing（只是也许、只是改变）"
      }
    ]
  },
  "y2023-r3-p1-s2": {
    "clauses": [
      "主句：Sparrow led a study",
      "定语从句：in which participants were asked to record 40 factoids in a computer",
      "非谓语（不定式）：to record 40 factoids（作主语补足语）",
      "插入分句：an ostrich's eye is bigger than its brain（举例）"
    ],
    "verbs": [
      {
        "chunk": "led",
        "gloss": "开展（主持研究）",
        "dir": "flat"
      },
      {
        "chunk": "were asked",
        "gloss": "被要求（接受指令）",
        "dir": "flat"
      },
      {
        "chunk": "record",
        "gloss": "记录（把信息收进电脑）",
        "dir": "in"
      },
      {
        "chunk": "is bigger than",
        "gloss": "比……大（比较）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "in which",
        "judge": "钉范围：把从句锁定在 study 这一对象上"
      },
      {
        "word": "than",
        "judge": "比较基准：鸵鸟眼睛与自己的脑子比大小"
      },
      {
        "word": "In 2011",
        "judge": "钉范围：交代实验时间"
      }
    ],
    "reading": "斯派罗 让 参与者 把 40 条冷知识记进电脑，方向往里（信息被收进机器）。",
    "predict": "若出题，正确项必是「研究要求人把信息存进电脑」方向。",
    "gist10": "研究让人记录冷知识",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究对象是鸵鸟的眼睛",
        "by": "factoids … for example（鸵鸟只是举例）"
      },
      {
        "type": "过度推断",
        "text": "参与者被要求背下全部信息",
        "by": "record … in a computer（是记录不是背诵）"
      },
      {
        "type": "无中生有",
        "text": "该研究已证明上网损害记忆",
        "by": "led a study（只交代设计，未给结论）"
      }
    ]
  },
  "y2023-r3-p1-s3": {
    "clauses": [
      "主句一：Half of the participants were told …",
      "宾语从句：the information would be erased",
      "并列分句：while the other half were told …",
      "宾语从句：it would be saved"
    ],
    "verbs": [
      {
        "chunk": "were told",
        "gloss": "被告知（信息被灌进来）",
        "dir": "in"
      },
      {
        "chunk": "would be erased",
        "gloss": "将被删除（信息被清除出去）",
        "dir": "out"
      },
      {
        "chunk": "would be saved",
        "gloss": "将被保存（信息被留住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "while",
        "judge": "取前舍后：前后两半对照，为下文「保存组不努力」立参照"
      },
      {
        "word": "the other half",
        "judge": "比较基准：与前半组一一对照"
      }
    ],
    "reading": "实验者 把 参与者 分成「会删」与「会存」两组告知，方向中性（只交代分组）。",
    "predict": "若出题，正确项必是「实验对比两种告知条件」方向。",
    "gist10": "两组告知删或存",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "两组都被告知信息会被删除",
        "by": "the other half … would be saved"
      },
      {
        "type": "偷换概念",
        "text": "参与者自己决定信息删不删",
        "by": "were told（是被告知，不是自主决定）"
      },
      {
        "type": "过度推断",
        "text": "信息一删参与者就忘了",
        "by": "would be erased（只讲告知，未讲结果）"
      }
    ]
  },
  "y2023-r3-p1-s4": {
    "clauses": [
      "主句：Guess what?（祈使句，主语 you 省略）",
      "宾语从句：what（= what happened，谓语省略）"
    ],
    "verbs": [
      {
        "chunk": "Guess",
        "gloss": "猜一猜（邀请读者预判）",
        "dir": "flat"
      },
      {
        "chunk": "what (happened)",
        "gloss": "（猜）发生了什么（谓语省略）",
        "dir": "flat"
      },
      {
        "chunk": "Guess what",
        "gloss": "设问悬念（把注意力引向结果）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "what",
        "judge": "钉范围：把悬念锁在「结果是什么」上"
      }
    ],
    "reading": "作者 向 读者 抛出设问，方向中性（只制造悬念，未表态）。",
    "predict": "若出题，正确项必是「下文将揭晓实验结果」方向。",
    "gist10": "设问引出实验结果",
    "traps": [
      {
        "type": "答非所问",
        "text": "该句给出了实验结论",
        "by": "Guess what?（只是设问，结论在下文）"
      },
      {
        "type": "无中生有",
        "text": "作者对结果表示怀疑",
        "by": "Guess（只邀请猜测，未表态）"
      },
      {
        "type": "字面含义",
        "text": "作者真的在向读者要一个答案",
        "by": "Guess what?（修辞设问，非真实提问）"
      }
    ]
  },
  "y2023-r3-p2-s1": {
    "clauses": [
      "主句：The latter group made no effort to recall the information",
      "非谓语（不定式）：to recall the information（修饰 effort）",
      "时间状语从句：when (they were) quizzed on it later",
      "原因状语从句：because they knew …",
      "宾语从句：they could find it on their computers"
    ],
    "verbs": [
      {
        "chunk": "made no effort",
        "gloss": "不肯费力（把力气收住）",
        "dir": "in"
      },
      {
        "chunk": "recall",
        "gloss": "回忆（把信息调取出来）",
        "dir": "out"
      },
      {
        "chunk": "knew",
        "gloss": "知道（判断）",
        "dir": "flat"
      },
      {
        "chunk": "could find",
        "gloss": "能找到（去取回）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "取前舍后：不努力是表象，知道能查到才是要害"
      },
      {
        "word": "when",
        "judge": "钉范围：限定被考问的那个时点"
      },
      {
        "word": "later",
        "judge": "钉范围：事后再测验，不是当场"
      }
    ],
    "reading": "后一组 对 信息 拒绝费力回忆，方向往里（省下记忆成本）。",
    "predict": "若出题，正确项必是「知道能查到就不去记」方向。",
    "gist10": "能查到就不去记",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "后一组努力回忆但失败了",
        "by": "made no effort（根本没费劲）"
      },
      {
        "type": "答非所问",
        "text": "前一组记住了这些信息",
        "by": "The latter group（主语是后一组）"
      },
      {
        "type": "过度推断",
        "text": "他们从此再也记不住信息",
        "by": "could find it on their computers（只说依赖电脑，未说能力丧失）"
      }
    ]
  },
  "y2023-r3-p2-s2": {
    "clauses": [
      "主句：a group was asked to remember both the information and the folders",
      "非谓语（不定式）：to remember both … and …（作主语补足语）",
      "定语从句：it was stored in（省略关系词，介词悬空）"
    ],
    "verbs": [
      {
        "chunk": "was asked",
        "gloss": "被要求（接受任务）",
        "dir": "in"
      },
      {
        "chunk": "remember",
        "gloss": "记住（把两类线索收进记忆）",
        "dir": "in"
      },
      {
        "chunk": "was stored",
        "gloss": "被存放（信息被收在文件夹里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In the same study",
        "judge": "钉范围：同一研究里的另一组，不是新实验"
      },
      {
        "word": "both … and …",
        "judge": "递进：信息与位置两类对象一并加压"
      }
    ],
    "reading": "研究者 要求 这组人 同时记住信息与文件夹，方向往里（两类线索都收进记忆）。",
    "predict": "若出题，正确项必是「要求记住信息及其存放位置」方向。",
    "gist10": "要求记住信息与路径",
    "traps": [
      {
        "type": "偷换概念",
        "text": "只要求记住文件夹的名称",
        "by": "both the information and the folders（两者都要）"
      },
      {
        "type": "正反颠倒",
        "text": "这组被要求忘掉信息",
        "by": "was asked to remember"
      },
      {
        "type": "无中生有",
        "text": "研究发现文件夹比信息更重要",
        "by": "was asked to remember（只讲要求，未比较轻重）"
      }
    ]
  },
  "y2023-r3-p2-s3": {
    "clauses": [
      "主句一：They didn't remember the information",
      "并列分句（but）：they remembered how to find the folders",
      "宾语从句：how to find the folders（作 remembered 的宾语）",
      "非谓语（不定式）：to find the folders"
    ],
    "verbs": [
      {
        "chunk": "didn't remember",
        "gloss": "没记住（内容被丢出记忆）",
        "dir": "out"
      },
      {
        "chunk": "remembered",
        "gloss": "记住了（把路径收进记忆）",
        "dir": "in"
      },
      {
        "chunk": "find",
        "gloss": "找到（把东西取出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：没记住内容只是铺垫，记住路径才是重点"
      }
    ],
    "reading": "参与者 对 信息 忘内容却记路径，方向反（记忆从「存内容」转向「存入口」）。",
    "predict": "若出题，正确项必是「记住的是查找方式而非内容」方向。",
    "gist10": "记住路径忘了内容",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他们既忘了内容也忘了路径",
        "by": "but they remembered how to find"
      },
      {
        "type": "偷换概念",
        "text": "他们记住了全部信息",
        "by": "didn't remember the information（内容明确没记住）"
      },
      {
        "type": "过度推断",
        "text": "这说明人类记忆力整体衰退",
        "by": "didn't remember … but remembered（只是焦点转移，未说衰退）"
      }
    ]
  },
  "y2023-r3-p2-s4": {
    "clauses": [
      "主句：human memory is not deteriorating but adapting …",
      "非谓语（现在分词作表语）：deteriorating / adapting",
      "插入语：Sparrow says"
    ],
    "verbs": [
      {
        "chunk": "is not deteriorating",
        "gloss": "并未退化（否定变差）",
        "dir": "flat"
      },
      {
        "chunk": "is adapting to",
        "gloss": "正适应（向新技术靠拢）",
        "dir": "in"
      },
      {
        "chunk": "says",
        "gloss": "说（表态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not … but …",
        "judge": "取前舍后：否定「退化」，肯定「适应」，重心在 but 后"
      },
      {
        "word": "In other words",
        "judge": "递进：用更准确的说法重述前文发现"
      }
    ],
    "reading": "斯派罗 把 人类记忆 定性为适应而非退化，方向正（为记忆辩护）。",
    "predict": "若出题，正确项必是「记忆在适应而非衰退」方向。",
    "gist10": "记忆是适应非退化",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人类记忆正在退化",
        "by": "not deteriorating but adapting"
      },
      {
        "type": "偷换概念",
        "text": "记忆被新技术取代了",
        "by": "adapting to（是适应，不是被取代）"
      },
      {
        "type": "过度推断",
        "text": "记忆方式已被彻底改变",
        "by": "adapting（只是调整，未说彻底改掉）"
      }
    ]
  },
  "y2023-r3-p3-s1": {
    "clauses": [
      "主句：the Internet is becoming an external hard drive",
      "非谓语（过去分词）：known as “cognitive offloading”（后置定语）",
      "同位语：a process（回指整句现象）"
    ],
    "verbs": [
      {
        "chunk": "is becoming",
        "gloss": "正变成（记忆功能被甩给外部）",
        "dir": "out"
      },
      {
        "chunk": "known as",
        "gloss": "被称为（命名）",
        "dir": "flat"
      },
      {
        "chunk": "offloading",
        "gloss": "卸载（把负担卸出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "In a very practical way",
        "judge": "钉范围：限定从实际使用角度看，不作价值判断"
      },
      {
        "word": "for our memories",
        "judge": "钉范围：限定这块硬盘的服务对象是记忆"
      }
    ],
    "reading": "互联网 对 人的记忆 承担外部存储，方向往外（记忆负担被卸载出去）。",
    "predict": "若出题，正确项必是「互联网充当记忆外置硬盘」方向。",
    "gist10": "互联网成记忆硬盘",
    "traps": [
      {
        "type": "偷换概念",
        "text": "互联网取代了人脑",
        "by": "external hard drive for our memories（只是外置存储）"
      },
      {
        "type": "字面含义",
        "text": "互联网真的变成了一块硬盘",
        "by": "In a very practical way（是比喻说法）"
      },
      {
        "type": "过度推断",
        "text": "认知卸载一定会损害记忆",
        "by": "a process known as（只命名现象，未评价好坏）"
      }
    ]
  },
  "y2023-r3-p3-s2": {
    "clauses": [
      "主句：this role was fulfilled（被动句，主语是 this role）",
      "被动短语：was fulfilled by data banks, libraries, and other humans（by 后才是真正施动者）",
      "并列宾语：data banks / libraries / other humans（三项共用 by）"
    ],
    "verbs": [
      {
        "chunk": "was fulfilled",
        "gloss": "被履行、被承担（职责被接住）",
        "dir": "in"
      },
      {
        "chunk": "fulfilled this role",
        "gloss": "履行这一角色（顶下记忆任务）",
        "dir": "in"
      },
      {
        "chunk": "was (traditionally)",
        "gloss": "曾是（过去状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Traditionally",
        "judge": "钉范围：把时间锁在过去，与现在的互联网对照"
      },
      {
        "word": "by",
        "judge": "钉范围：指明真正的承担者是谁"
      }
    ],
    "reading": "数据库、图书馆与他人 对 记忆角色 曾经承担，方向往里（把记忆负担收进社会机构）。",
    "predict": "若出题，正确项必是「过去由外部机构承担记忆」方向。",
    "gist10": "往昔记忆靠外部",
    "traps": [
      {
        "type": "偷换概念",
        "text": "过去人们靠互联网记东西",
        "by": "Traditionally … data banks, libraries（讲的是旧载体）"
      },
      {
        "type": "无中生有",
        "text": "图书馆如今已不再承担这一角色",
        "by": "was fulfilled（只说过去承担，未说现在如何）"
      },
      {
        "type": "正反颠倒",
        "text": "这一角色过去无人承担",
        "by": "was fulfilled by …（明确有人承担）"
      }
    ]
  },
  "y2023-r3-p3-s3": {
    "clauses": [
      "主句：Your father may never remember birthdays",
      "原因状语从句：because your mother does（does 替代 remember birthdays）",
      "插入语：for instance"
    ],
    "verbs": [
      {
        "chunk": "may never remember",
        "gloss": "也许从不记（把记忆推给别人）",
        "dir": "out"
      },
      {
        "chunk": "does",
        "gloss": "记得（替代 remember，承担记忆）",
        "dir": "in"
      },
      {
        "chunk": "may",
        "gloss": "也许（推测语气）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "取前舍后：父亲不记是结果，母亲记才是原因"
      },
      {
        "word": "never",
        "judge": "钉范围：否定频率，不等于绝对不可能"
      },
      {
        "word": "for instance",
        "judge": "递进：举例支撑「他人代记」这一判断"
      }
    ],
    "reading": "母亲 替 父亲 承担记生日，方向往里（记忆被收进另一个人身上）。",
    "predict": "若出题，正确项必是「记忆可由他人代劳」方向。",
    "gist10": "母亲代记父亲生日",
    "traps": [
      {
        "type": "字面含义",
        "text": "父亲做了（does）某件事",
        "by": "does 替代 remember birthdays"
      },
      {
        "type": "过度推断",
        "text": "父亲永远记不住任何事情",
        "by": "may never（推测语气，且只限生日）"
      },
      {
        "type": "偷换概念",
        "text": "父亲不愿意记生日",
        "by": "may never remember（是不会/不必，非不愿）"
      }
    ]
  },
  "y2023-r3-p3-s4": {
    "clauses": [
      "主句一：Some worry that …",
      "宾语从句：this is having a destructive effect on society",
      "并列分句（but）：Sparrow sees an upside"
    ],
    "verbs": [
      {
        "chunk": "worry",
        "gloss": "担心（把忧虑投向外界）",
        "dir": "out"
      },
      {
        "chunk": "is having",
        "gloss": "正产生（把影响施加出去）",
        "dir": "out"
      },
      {
        "chunk": "sees",
        "gloss": "看到（作出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：担忧只是铺垫，「看到好处」才是重心"
      }
    ],
    "reading": "斯派罗 对 认知卸载 持肯定，方向正（与「担忧」相反，看到好处）。",
    "predict": "若出题，正确项必是「斯派罗认为利大于弊」方向。",
    "gist10": "有人忧斯派罗看好",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "斯派罗也认为这危害社会",
        "by": "but Sparrow sees an upside"
      },
      {
        "type": "以偏概全",
        "text": "所有人都担心认知卸载",
        "by": "Some（只是一部分人）"
      },
      {
        "type": "过度推断",
        "text": "斯派罗证明认知卸载毫无坏处",
        "by": "sees an upside（只说看到好处，未否认成本）"
      }
    ]
  },
  "y2023-r3-p3-s5": {
    "clauses": [
      "主句：the trend will change our approach to learning",
      "插入语：she suggests",
      "同位语：something（回指 conceptual thinking）",
      "定语从句：that is not available on the Internet",
      "名词化动名词：learning / memorization / thinking（介词宾语）"
    ],
    "verbs": [
      {
        "chunk": "will change",
        "gloss": "将会改变（推动转向）",
        "dir": "flat"
      },
      {
        "chunk": "suggests",
        "gloss": "提出（推测性判断）",
        "dir": "flat"
      },
      {
        "chunk": "is not available",
        "gloss": "无法获得（网上没有）",
        "dir": "flat"
      },
      {
        "chunk": "memorization",
        "gloss": "背诵（把事实收进记忆）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Perhaps",
        "judge": "钉范围：只是推测，不是断言"
      },
      {
        "word": "from … to …",
        "judge": "比较基准：从「记事实」转向「概念思维」"
      }
    ],
    "reading": "趋势 把 学习重心 从记事实推向概念思维，方向往里（更高阶思维被收进人的能力）。",
    "predict": "若出题，正确项必是「学习方式转向概念思维」方向（对应 Q33 A）。",
    "gist10": "学习转向概念思维",
    "traps": [
      {
        "type": "偷换概念",
        "text": "互联网让人不再需要学习",
        "by": "change our approach to learning（只是改方式）"
      },
      {
        "type": "正反颠倒",
        "text": "这一趋势会强化死记硬背",
        "by": "from a focus on facts … to conceptual thinking"
      },
      {
        "type": "过度推断",
        "text": "概念思维将彻底取代事实记忆",
        "by": "Perhaps / an emphasis on（推测且只是重心加重）"
      }
    ]
  },
  "y2023-r3-p3-s6": {
    "clauses": [
      "引语（宾语从句）：I personally have never seen all that much intellectual value in memorizing things",
      "主句：Sparrow says",
      "非谓语（现在分词）：adding that …（伴随状语）",
      "宾语从句：we haven't lost our ability to do it",
      "非谓语（不定式）：to do it（修饰 ability）"
    ],
    "verbs": [
      {
        "chunk": "have never seen",
        "gloss": "从未看到（否定式评价）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "说（表态）",
        "dir": "flat"
      },
      {
        "chunk": "adding",
        "gloss": "补充（把话追加出去）",
        "dir": "out"
      },
      {
        "chunk": "haven't lost",
        "gloss": "没有失去（把能力留住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "never",
        "judge": "钉范围：全盘否定「背诵有多大价值」"
      },
      {
        "word": "adding that",
        "judge": "递进：在前述基础上追加「能力未失」"
      }
    ],
    "reading": "斯派罗 对 背诵 贬其价值却强调能力仍在，方向中性偏正。",
    "predict": "若出题，正确项必是「背诵价值有限但记忆能力仍在」方向。",
    "gist10": "背诵价值低能力仍在",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "斯派罗认为我们已丧失记忆能力",
        "by": "haven't lost our ability"
      },
      {
        "type": "过度推断",
        "text": "斯派罗主张彻底废除背诵",
        "by": "never seen much value（只是不看重，未主张废除）"
      },
      {
        "type": "字面含义",
        "text": "她从未见过任何有知识价值的东西",
        "by": "in memorizing things（范围限定在背诵）"
      }
    ]
  },
  "y2023-r3-p4-s1": {
    "clauses": [
      "主句：Still other experts say (that) …",
      "宾语从句：it's too soon to understand …",
      "非谓语（不定式）：to understand …（真正主语）",
      "宾语从句：how the Internet affects our brains（understand 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "say",
        "gloss": "说（表态）",
        "dir": "flat"
      },
      {
        "chunk": "is (too soon)",
        "gloss": "是（判定为时过早）",
        "dir": "flat"
      },
      {
        "chunk": "affects",
        "gloss": "影响（施加作用）",
        "dir": "out"
      },
      {
        "chunk": "understand",
        "gloss": "理解（把情况弄明白收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Still",
        "judge": "递进：在已有观点之外再添一种声音"
      },
      {
        "word": "too … to …",
        "judge": "钉范围：把结论限定为「尚不可知」"
      }
    ],
    "reading": "另一批专家 对 互联网影响 持保留，方向中性（认为尚无法判断）。",
    "predict": "若出题，正确项必是「影响尚无定论、需更多研究」方向（对应 Q34 A）。",
    "gist10": "影响如何尚难断定",
    "traps": [
      {
        "type": "过度推断",
        "text": "专家已证实互联网伤脑",
        "by": "too soon to understand"
      },
      {
        "type": "正反颠倒",
        "text": "专家确信互联网无害",
        "by": "too soon（是尚不可知，不是无害）"
      },
      {
        "type": "答非所问",
        "text": "专家专门研究了老年人的大脑",
        "by": "our brains（对象是普通人的大脑）"
      }
    ]
  },
  "y2023-r3-p4-s2": {
    "clauses": [
      "主句：There is no experimental evidence",
      "非谓语（现在分词）：showing that …（后置定语）",
      "宾语从句：it interferes with our ability to focus",
      "非谓语（不定式）：to focus（修饰 ability）",
      "倒装引述：wrote psychologists Christopher Chabris and Daniel J. Simons"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "存在（没有证据）",
        "dir": "flat"
      },
      {
        "chunk": "showing",
        "gloss": "表明（把证据摆出来，此处被否定）",
        "dir": "out"
      },
      {
        "chunk": "interferes with",
        "gloss": "干扰（施加负面作用）",
        "dir": "out"
      },
      {
        "chunk": "wrote",
        "gloss": "写道（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "no experimental evidence",
        "judge": "钉范围：只否定「实验证据」，不等于没有任何证据"
      },
      {
        "word": "for instance",
        "judge": "递进：举例说明专注力未受干扰"
      }
    ],
    "reading": "心理学家 对 「干扰专注」 予以否认，方向反（否认互联网损害专注力）。",
    "predict": "若出题，正确项必是「无证据表明互联网损害专注力」方向。",
    "gist10": "无证据证明伤专注",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "实验证明互联网干扰专注",
        "by": "no experimental evidence"
      },
      {
        "type": "偷换概念",
        "text": "完全没有任何证据",
        "by": "no experimental evidence（只是缺实验证据）"
      },
      {
        "type": "无中生有",
        "text": "这两位心理学家亲自做了实验",
        "by": "showing（只是评述，未说做过实验）"
      }
    ]
  },
  "y2023-r3-p4-s3": {
    "clauses": [
      "主句：[surfing the web] exercised the brain more than reading did",
      "比较从句：than reading did（did 替代 exercised the brain）",
      "非谓语（动名词）：surfing the web（作主语）",
      "非谓语（现在分词）：involving 24 participants（定语，修饰 study）"
    ],
    "verbs": [
      {
        "chunk": "surfing",
        "gloss": "上网浏览（往外搜寻信息）",
        "dir": "out"
      },
      {
        "chunk": "exercised",
        "gloss": "锻炼（对大脑施加训练）",
        "dir": "out"
      },
      {
        "chunk": "did",
        "gloss": "锻炼（替代 exercised the brain）",
        "dir": "out"
      },
      {
        "chunk": "involving",
        "gloss": "涉及（把参与者纳入研究）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "more than",
        "judge": "比较基准：上网与阅读相比，前者更强"
      },
      {
        "word": "And",
        "judge": "递进：再补一条支持性证据"
      },
      {
        "word": "among",
        "judge": "钉范围：限定受试人群是熟悉电脑的老年人"
      }
    ],
    "reading": "上网 对 大脑 的锻炼强于阅读，方向正（支持互联网有益）。",
    "predict": "若出题，正确项必是「上网比阅读更激活大脑」方向。",
    "gist10": "上网比阅读更练脑",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "阅读比上网更锻炼大脑",
        "by": "more than reading did"
      },
      {
        "type": "以偏概全",
        "text": "所有老年人都适合上网练脑",
        "by": "computer-savvy older adults（只是熟悉电脑的老年人）"
      },
      {
        "type": "偷换概念",
        "text": "该研究证明上网能提高智力",
        "by": "exercised the brain（只是脑部活动更多，非智力提升）"
      }
    ]
  },
  "y2023-r3-p5-s1": {
    "clauses": [
      "引语分句一：There may be costs associated with …",
      "主句二：I'd have to imagine that …",
      "宾语从句：overall the benefits are going to outweigh those costs",
      "非谓语（过去分词）：associated with …（修饰 costs）",
      "倒装引述：observes psychology professor Benjamin Storm"
    ],
    "verbs": [
      {
        "chunk": "may be",
        "gloss": "也许存在（推测）",
        "dir": "flat"
      },
      {
        "chunk": "associated with",
        "gloss": "与……相关（把代价挂靠上来）",
        "dir": "in"
      },
      {
        "chunk": "outweigh",
        "gloss": "超过（收益压过成本）",
        "dir": "out"
      },
      {
        "chunk": "observes",
        "gloss": "评论道（表态）",
        "dir": "flat"
      },
      {
        "chunk": "imagine",
        "gloss": "设想（作出推断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：代价是让步，「收益超过代价」才是立场"
      },
      {
        "word": "overall",
        "judge": "钉范围：限定为总体判断，不纠缠个别代价"
      },
      {
        "word": "may",
        "judge": "钉范围：承认代价存在但不确定"
      }
    ],
    "reading": "斯托姆 对 互联网依赖 判断收益大于代价，方向正。",
    "predict": "若出题，正确项必是「总体利大于弊」方向。",
    "gist10": "总体上利大于弊",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "斯托姆认为代价高于收益",
        "by": "benefits are going to outweigh those costs"
      },
      {
        "type": "过度推断",
        "text": "他否认互联网有任何代价",
        "by": "may be costs（明确承认有代价）"
      },
      {
        "type": "无中生有",
        "text": "研究已精确量化收益与成本",
        "by": "I'd have to imagine（只是个人推测）"
      }
    ]
  },
  "y2023-r3-p5-s2": {
    "clauses": [
      "主句一：It seems pretty clear that …",
      "主语从句：that memory is changing",
      "并列疑问分句（but）：is it changing for the better?"
    ],
    "verbs": [
      {
        "chunk": "seems",
        "gloss": "似乎（作出判断）",
        "dir": "flat"
      },
      {
        "chunk": "is changing",
        "gloss": "正在改变（状态变动）",
        "dir": "flat"
      },
      {
        "chunk": "is … changing for the better",
        "gloss": "是否向好转变",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：「在变」是铺垫，「是否变好」才是真问题"
      },
      {
        "word": "for the better",
        "judge": "钉范围：把变化方向限定为「向好」，且仍属疑问"
      }
    ],
    "reading": "作者 对 记忆变化 存疑好坏，方向中性（只确定在变，不作定论）。",
    "predict": "若出题，正确项必是「记忆在变但方向未定」方向。",
    "gist10": "记忆在变好坏未定",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "记忆正在变好",
        "by": "is it changing for the better?（是疑问不是断言）"
      },
      {
        "type": "过度推断",
        "text": "记忆变化已被证实有害",
        "by": "It seems pretty clear that memory is changing（只确定「在变」）"
      },
      {
        "type": "答非所问",
        "text": "该句解释了记忆改变的原因",
        "by": "but is it changing for the better?（问方向不问原因）"
      }
    ]
  },
  "y2023-r3-p5-s3": {
    "clauses": [
      "主句：we don't know",
      "省略宾语从句（承前）：whether it is changing for the better"
    ],
    "verbs": [
      {
        "chunk": "don't know",
        "gloss": "不知道（不下判断）",
        "dir": "flat"
      },
      {
        "chunk": "know",
        "gloss": "知晓（宾语省略，无从判定）",
        "dir": "flat"
      },
      {
        "chunk": "is changing for the better",
        "gloss": "是否向好（承前省略的从句）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "At this point",
        "judge": "钉范围：只限「截至目前」，不等于永远不知"
      }
    ],
    "reading": "作者 对 记忆变化好坏 不予判定，方向中性。",
    "predict": "若出题，正确项必是「目前尚无定论」方向。",
    "gist10": "目前尚无定论",
    "traps": [
      {
        "type": "过度推断",
        "text": "他们永远无法知道答案",
        "by": "At this point（只限当下）"
      },
      {
        "type": "正反颠倒",
        "text": "他们已确定记忆变好",
        "by": "we don't know"
      },
      {
        "type": "答非所问",
        "text": "他们不知道如何提高记忆力",
        "by": "承前省略的是「是否向好」，不是方法"
      }
    ]
  }
};

window.KAOYAN_VERB_2023.reading4 = {
  "y2023-r4-p1-s1": {
    "clauses": [
      "主句：Teenagers are paradoxical",
      "系表结构：are + paradoxical（be 动词带形容词表语，只做性质判定，不带动作方向）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定归类）",
        "dir": "flat"
      },
      {
        "chunk": "are paradoxical",
        "gloss": "呈自相矛盾（把两种相反倾向并置在同一主体上）",
        "dir": "flat"
      },
      {
        "chunk": "paradoxical",
        "gloss": "矛盾共存（形容词化的判定，隐含两个方向同时成立）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "paradoxical（para-）",
        "judge": "钉范围：前缀 para- 表「相反」，把整句锁死在「两种对立面并存」，不许只取一面"
      }
    ],
    "reading": "作者 对 青少年 下了一个「矛盾体」的判定，方向中性（只是定性，不含褒贬）",
    "predict": "若出题，正确项必是「青少年身上同时并存相反特质」方向",
    "gist10": "青少年自身矛盾",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "青少年身上只有负面特质",
        "by": "paradoxical（矛盾指两面并存，不是只剩一面）"
      },
      {
        "type": "字面含义",
        "text": "青少年喜欢说自相矛盾的话",
        "by": "paradoxical 的构词 para-+dox（指性质并存，不是说话方式）"
      },
      {
        "type": "无中生有",
        "text": "所有青少年都同样矛盾",
        "by": "Teenagers（群体泛指，句中没有任何程度限定）"
      }
    ]
  },
  "y2023-r4-p1-s2": {
    "clauses": [
      "主句：That is a mild and detached way",
      "定语从句：that parents often express with considerably stronger language",
      "非谓语（动名词）：saying something（作介词 of 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（对说法作定性）",
        "dir": "flat"
      },
      {
        "chunk": "saying",
        "gloss": "说出、表述（把意思送出去）",
        "dir": "out"
      },
      {
        "chunk": "express",
        "gloss": "表达（把态度发出来）",
        "dir": "out"
      },
      {
        "chunk": "express with stronger language",
        "gloss": "用更激烈的措辞表达（力度向外加码）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：mild 与 detached 两层克制叠加，一起形容同一种语气"
      },
      {
        "word": "stronger",
        "judge": "比较基准：与前面的 mild / detached 相比，父母的措辞重得多"
      }
    ],
    "reading": "作者 对 「青少年矛盾」这一说法 做了降调处理，方向中性（自己措辞温和，反衬父母反应激烈）",
    "predict": "若出题，正确项必是「作者措辞克制、父母说法更激烈」方向",
    "gist10": "说法温和父母更激烈",
    "traps": [
      {
        "type": "字面含义",
        "text": "作者认为父母的用词不当",
        "by": "mild and detached（只在描述自己的措辞，未评价父母对错）"
      },
      {
        "type": "偷换概念",
        "text": "这句话是父母说的",
        "by": "That's ... a way of saying（主语 That 指作者自己的表述）"
      },
      {
        "type": "无中生有",
        "text": "父母常与青少年争吵",
        "by": "express（只讲表达方式更强，未提争吵）"
      }
    ]
  },
  "y2023-r4-p1-s3": {
    "clauses": [
      "主句：the paradox is scientific",
      "并列补足：as well as personal（省略了重复的 is，等于 the paradox is personal too）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定属性）",
        "dir": "flat"
      },
      {
        "chunk": "is scientific",
        "gloss": "具有科学依据（可被研究验证）",
        "dir": "flat"
      },
      {
        "chunk": "is (personal)",
        "gloss": "（也）属于个人层面（as well as 后省略的系动词）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上句父母的口头抱怨让路，重心落在「这有科学依据」"
      },
      {
        "word": "as well as",
        "judge": "递进：在 personal 之上再加 scientific，且前项才是重心"
      }
    ],
    "reading": "作者 对 这个矛盾 判定其兼具个人与科学两面，方向中性偏正（承认它有研究价值）",
    "predict": "若出题，正确项必是「该矛盾有科学研究支撑」方向",
    "gist10": "矛盾兼有科学依据",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这只是父母的个人错觉，没有科学依据",
        "by": "as well as 前的 scientific（重心所在）"
      },
      {
        "type": "偷换概念",
        "text": "科学家也像父母一样抱怨青少年",
        "by": "the paradox is scientific（scientific 修饰悖论，不是指科学家）"
      },
      {
        "type": "答非所问",
        "text": "本句解释了这一矛盾产生的原因",
        "by": "is（只做定性，原因留给后文研究）"
      }
    ]
  },
  "y2023-r4-p1-s4": {
    "clauses": [
      "主句：children become independent people",
      "定语从句一：who have relied on grown-ups for just about everything",
      "定语从句二：who can take care of themselves and help each other",
      "介词短语：In adolescence（时间状语，全句的背景框）"
    ],
    "verbs": [
      {
        "chunk": "have relied on",
        "gloss": "一直依赖（把生活所需全部收向大人）",
        "dir": "in"
      },
      {
        "chunk": "become",
        "gloss": "变成（状态转变）",
        "dir": "flat"
      },
      {
        "chunk": "take care of",
        "gloss": "照顾（把照料给出去）",
        "dir": "out"
      },
      {
        "chunk": "help",
        "gloss": "帮助（向外施以援手）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：take care of 与 help 两种能力叠加在同一批人身上"
      },
      {
        "word": "just about",
        "judge": "钉范围：把依赖范围限定为「几乎所有事」，不是字面上的全部"
      }
    ],
    "reading": "孩子 对 自己与同伴 由依赖转为独立并互相照应，方向往外（能力向外输出）",
    "predict": "若出题，正确项必是「青春期孩子变得独立且会互助」方向",
    "gist10": "依赖孩童变独立互助",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "青春期孩子反而更依赖大人",
        "by": "become independent people"
      },
      {
        "type": "以偏概全",
        "text": "所有孩子都能完全自理",
        "by": "just about everything 与 can（能力倾向，非人人做到）"
      },
      {
        "type": "答非所问",
        "text": "本句说明了青少年为何叛逆",
        "by": "全句只讲独立与互助，叛逆在下句"
      }
    ]
  },
  "y2023-r4-p1-s5": {
    "clauses": [
      "主句：children become rebellious teenage risk-takers",
      "状语（介词短语）：At the same time（与上句并列的时间标记，不构成从句）"
    ],
    "verbs": [
      {
        "chunk": "become",
        "gloss": "变成（状态转变）",
        "dir": "flat"
      },
      {
        "chunk": "become rebellious",
        "gloss": "转为叛逆（对抗性向外顶）",
        "dir": "out"
      },
      {
        "chunk": "become risk-takers",
        "gloss": "成为冒险者（行为向外冲）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "At the same time",
        "judge": "递进：在「变独立」之上叠出同时发生的第二种变化"
      },
      {
        "word": "once",
        "judge": "钉范围：把 cheerful and compliant 限定在过去时段，与现在的叛逆对照"
      }
    ],
    "reading": "孩子 对 自身行为 由顺从转为叛逆冒险，方向往外（行为向外冲）",
    "predict": "若出题，正确项必是「青春期同时冒出叛逆冒险倾向」方向",
    "gist10": "乖孩子变叛逆冒险",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "青少年变得温顺听话",
        "by": "rebellious 与 once cheerful and compliant（once 指过去）"
      },
      {
        "type": "偷换概念",
        "text": "孩子一旦开心就去冒险",
        "by": "once 是副词「曾经」，不是连词「一旦」"
      },
      {
        "type": "以偏概全",
        "text": "全部青少年都会酗酒闹事",
        "by": "risk-takers（只给倾向标签，具体行为在第三段才举例）"
      }
    ]
  },
  "y2023-r4-p2-s1": {
    "clauses": [
      "主句：A new study suggests that …",
      "宾语从句：the positive and negative sides go hand in hand",
      "非谓语（过去分词）：published in the journal Child Development（修饰 study）",
      "介词短语：by Eveline Crone of the University of Leiden and colleagues（插入语，交代作者）"
    ],
    "verbs": [
      {
        "chunk": "published",
        "gloss": "发表（把成果公之于众）",
        "dir": "out"
      },
      {
        "chunk": "suggests",
        "gloss": "提示（把结论推出来）",
        "dir": "out"
      },
      {
        "chunk": "go hand in hand",
        "gloss": "相伴并存（两面同向绑定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：把积极与消极两面一起压在同一主体上"
      },
      {
        "word": "by",
        "judge": "钉范围：把结论的归属限定到具体研究者，防止张冠李戴"
      }
    ],
    "reading": "新研究 对 青少年的正负两面 给出「相伴而生」的结论，方向中性（陈述关联，不下褒贬）",
    "predict": "若出题，正确项必是「积极面与消极面同时出现、彼此相连」方向",
    "gist10": "新研究证正负相伴",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "新研究认为青少年的正负两面彼此排斥",
        "by": "go hand in hand"
      },
      {
        "type": "偷换概念",
        "text": "这项研究是《儿童发展》期刊做的",
        "by": "published in the journal（期刊只是发表载体）"
      },
      {
        "type": "过度推断",
        "text": "研究已证明正负两面互为因果",
        "by": "go hand in hand（只说相伴，未说因果）"
      }
    ]
  },
  "y2023-r4-p2-s2": {
    "clauses": [
      "主句：The study is part",
      "介词短语一：of a new wave of thinking（修饰 part）",
      "非谓语（动名词）：thinking（作 of 的宾语，名词化的动作）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（归类判定）",
        "dir": "flat"
      },
      {
        "chunk": "is part of",
        "gloss": "属于（被纳入某一潮流之内）",
        "dir": "in"
      },
      {
        "chunk": "thinking",
        "gloss": "思考（把注意力投向某一对象）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "about",
        "judge": "钉范围：把思考的对象限定为青春期，不是泛指一切"
      },
      {
        "word": "new",
        "judge": "比较基准：隐含与之前那一轮旧解释相对比"
      }
    ],
    "reading": "这项研究 对 学界 被归入新思潮，方向中性（只做定位，不含褒贬）",
    "predict": "若出题，正确项必是「该研究代表看待青春期的新思路」方向（第37题C）",
    "gist10": "研究属于新思潮",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这项研究是这股思潮的源头",
        "by": "part of（只是其中一个组成部分）"
      },
      {
        "type": "无中生有",
        "text": "旧有研究已被全部推翻",
        "by": "a new wave（只说新潮流，未说推翻旧说）"
      },
      {
        "type": "答非所问",
        "text": "本句介绍了研究的具体方法",
        "by": "is part of（只做定位，方法在第三段）"
      }
    ]
  },
  "y2023-r4-p2-s3": {
    "clauses": [
      "主句：scientists and policy makers concentrated on the idea",
      "同位语从句：that teenagers were a problem",
      "定语从句：that needed to be solved",
      "非谓语（不定式被动）：to be solved（作 needed 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "concentrated on",
        "gloss": "专注于（把注意力收向一点）",
        "dir": "in"
      },
      {
        "chunk": "were",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "needed",
        "gloss": "需要（提出必须补上的缺口）",
        "dir": "in"
      },
      {
        "chunk": "to be solved",
        "gloss": "被解决（把问题消除掉）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "For a long time",
        "judge": "钉范围：把这种看法限定在过去时段，暗示现在已变"
      },
      {
        "word": "and",
        "judge": "递进：科学家与政策制定者两类人一起被纳入同一旧观念"
      }
    ],
    "reading": "学界与政策界 对 青少年 长期将其视为待解决的问题，方向反（把青少年当负担）",
    "predict": "若出题，正确项必是「过去研究者把青少年当作问题」方向",
    "gist10": "旧观点视青少年为问题",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "科学家一直把青少年看作机遇",
        "by": "a problem that needed to be solved"
      },
      {
        "type": "以偏概全",
        "text": "至今所有研究者仍持这一看法",
        "by": "For a long time（限定过去，下文 new work 已转向）"
      },
      {
        "type": "字面含义",
        "text": "青少年本身要被科学家解决掉",
        "by": "solve 的宾语是 problem，不是 teenagers"
      }
    ]
  },
  "y2023-r4-p2-s4": {
    "clauses": [
      "主句：The new work emphasizes that …",
      "宾语从句：adolescence is a time of opportunity",
      "并列补足：as well as risk（省略了 is a time of，等于 … as well as a time of risk）"
    ],
    "verbs": [
      {
        "chunk": "emphasizes",
        "gloss": "强调（把结论推到台前）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（定性）",
        "dir": "flat"
      },
      {
        "chunk": "is a time of opportunity",
        "gloss": "属于机遇期（把正面价值给出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as well as",
        "judge": "递进：在 risk 之外再加 opportunity，且前项才是重心"
      },
      {
        "word": "new",
        "judge": "比较基准：与上句那套「问题论」的旧研究相对比"
      }
    ],
    "reading": "新研究 对 青春期 给出「风险兼机遇」的定性，方向正（把机遇摆在重心）",
    "predict": "若出题，正确项必是「青春期既是风险期也是机遇期」方向",
    "gist10": "青春期风险兼机遇",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "新研究只强调青春期的风险",
        "by": "as well as 前的 opportunity（重心所在）"
      },
      {
        "type": "偷换概念",
        "text": "新研究强调青春期的学业机会",
        "by": "a time of opportunity（泛指，未限定学业）"
      },
      {
        "type": "过度推断",
        "text": "青春期的风险完全可以避免",
        "by": "is a time of（只是定性，未说可控）"
      }
    ]
  },
  "y2023-r4-p3-s1": {
    "clauses": [
      "主句：The researchers studied traits",
      "非谓语（现在分词）：ranging from 11 to 28 years old（后置定语修饰受试者）",
      "介词短语：in more than 200 children and young adults（限定研究对象）"
    ],
    "verbs": [
      {
        "chunk": "studied",
        "gloss": "研究、考察（把对象纳入观察）",
        "dir": "in"
      },
      {
        "chunk": "studied traits",
        "gloss": "考察特征（把两类特质一并收进研究）",
        "dir": "in"
      },
      {
        "chunk": "ranging from … to",
        "gloss": "年龄跨度从……到（范围界定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：亲社会与叛逆两类特征被同时纳入同一项研究"
      },
      {
        "word": "more than",
        "judge": "钉范围：给样本量设下限，说明至少 200 人"
      }
    ],
    "reading": "研究者 对 两百余名受试者 考察其亲社会与叛逆两类特征，方向中性（纯方法陈述）",
    "predict": "若出题，正确项必是「研究覆盖 11 至 28 岁人群」方向",
    "gist10": "研究取样两百余人",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究对象只有儿童",
        "by": "children and young adults（还包括青年）"
      },
      {
        "type": "以偏概全",
        "text": "受试者恰好都是 11 岁和 28 岁",
        "by": "ranging from 11 to 28（是区间，不是两个端点）"
      },
      {
        "type": "答非所问",
        "text": "本句给出了研究的最终结论",
        "by": "studied（只讲研究动作，结论在第四、五段）"
      }
    ]
  },
  "y2023-r4-p3-s2": {
    "clauses": [
      "主句：The participants filled out questionnaires",
      "介词宾语从句：how often they did things",
      "定语从句：that were altruistic and positive … or rebellious and negative",
      "非谓语（动名词）：sacrificing … / getting drunk / staying out late（作 like 的宾语）",
      "非谓语（不定式）：to help a friend（表目的）"
    ],
    "verbs": [
      {
        "chunk": "filled out",
        "gloss": "填写（把信息交出去）",
        "dir": "out"
      },
      {
        "chunk": "were",
        "gloss": "是（给行为定性）",
        "dir": "flat"
      },
      {
        "chunk": "sacrificing",
        "gloss": "牺牲（把自己的利益让出去）",
        "dir": "out"
      },
      {
        "chunk": "to help",
        "gloss": "帮助（向外施援）",
        "dir": "out"
      },
      {
        "chunk": "getting drunk",
        "gloss": "喝醉（状态失控）",
        "dir": "flat"
      },
      {
        "chunk": "staying out late",
        "gloss": "夜不归宿（把自己留在外面）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "钉范围：把行为限定在两类互斥选项之一，不是两类同时"
      },
      {
        "word": "how often",
        "judge": "钉范围：只问频率，不问程度或原因"
      }
    ],
    "reading": "参与者 对 自身行为 自报发生频率，方向中性（自我报告，无褒贬判断）",
    "predict": "若出题，正确项必是「问卷测量利他与叛逆行为的出现频率」方向",
    "gist10": "问卷测两类行为频率",
    "traps": [
      {
        "type": "偷换概念",
        "text": "问卷测的是受试者的智力水平",
        "by": "altruistic / rebellious（测行为倾向，非智力）"
      },
      {
        "type": "以偏概全",
        "text": "所有受试者都经常喝醉",
        "by": "or getting drunk or staying out late（只是举例，or 表选项）"
      },
      {
        "type": "字面含义",
        "text": "sacrificing their own interests 指放弃全部利益",
        "by": "to help a friend（语境是帮朋友时的取舍）"
      }
    ]
  },
  "y2023-r4-p4-s1": {
    "clauses": [
      "主句：Other studies have shown that …",
      "宾语从句：rebellious behavior increases and then fades away",
      "时间状语从句一：as you become a teenager",
      "时间状语从句二：as you grow older"
    ],
    "verbs": [
      {
        "chunk": "have shown",
        "gloss": "已经表明（把证据摆出来）",
        "dir": "out"
      },
      {
        "chunk": "increases",
        "gloss": "增加（数值向外涨）",
        "dir": "out"
      },
      {
        "chunk": "fades away",
        "gloss": "消退（逐渐散去）",
        "dir": "out"
      },
      {
        "chunk": "become",
        "gloss": "成为（状态转变）",
        "dir": "flat"
      },
      {
        "chunk": "grow older",
        "gloss": "变老（年龄推进）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and then",
        "judge": "递进：先升后降的时间顺序，后一段是前一段的延续反转"
      },
      {
        "word": "as",
        "judge": "钉范围：把变化限定在与年龄同步的时间条件上，不是因果"
      },
      {
        "word": "Other",
        "judge": "比较基准：与本文新研究相对，标出这是他人已得的结论"
      }
    ],
    "reading": "既有研究 对 叛逆行为 给出「先升后降」的轨迹，方向中性（只描述变化曲线）",
    "predict": "若出题，正确项必是「叛逆行为青春期上升、成年后下降」方向",
    "gist10": "叛逆先升后降",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "叛逆行为随年龄一路走高",
        "by": "fades away as you grow older"
      },
      {
        "type": "偷换概念",
        "text": "这是本文新研究得出的结论",
        "by": "Other studies（是他人研究，新研究在下句）"
      },
      {
        "type": "过度推断",
        "text": "青春期必然导致叛逆",
        "by": "as（同步变化，非因果）"
      }
    ]
  },
  "y2023-r4-p4-s2": {
    "clauses": [
      "主句：the new study shows that …",
      "宾语从句：the same pattern holds for prosocial behavior",
      "介词短语：for prosocial behavior（限定适用对象）"
    ],
    "verbs": [
      {
        "chunk": "shows",
        "gloss": "显示（把结论推出来）",
        "dir": "out"
      },
      {
        "chunk": "holds",
        "gloss": "成立（规律站得住）",
        "dir": "flat"
      },
      {
        "chunk": "holds for",
        "gloss": "适用于（把结论推及另一对象）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上句「其他研究只谈叛逆」让路，重心落在新发现"
      },
      {
        "word": "interestingly",
        "judge": "递进：在「同样成立」之上再加一层「出人意料」的评价"
      },
      {
        "word": "the same",
        "judge": "比较基准：与上句叛逆行为的曲线直接对齐"
      }
    ],
    "reading": "新研究 对 亲社会行为 判定其同样先升后降，方向中性偏正（把结论范围扩大）",
    "predict": "若出题，正确项必是「亲社会行为也在青春期达到高峰」方向（第38题D）",
    "gist10": "亲社会也先升后降",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "亲社会行为与叛逆行为的走势相反",
        "by": "the same pattern holds"
      },
      {
        "type": "偷换概念",
        "text": "新研究只考察了叛逆行为",
        "by": "for prosocial behavior（明确扩展到亲社会行为）"
      },
      {
        "type": "无中生有",
        "text": "作者认为这一结果不值得关注",
        "by": "interestingly（恰恰说明值得关注）"
      }
    ]
  },
  "y2023-r4-p4-s3": {
    "clauses": [
      "主句：Teenagers were more likely to report …",
      "比较结构：than younger children or adults（省略了 were likely to report）",
      "非谓语（不定式）：to report（作 likely 的补足）",
      "宾语从句：that they did things like helping a friend"
    ],
    "verbs": [
      {
        "chunk": "were more likely",
        "gloss": "更可能（概率判定）",
        "dir": "flat"
      },
      {
        "chunk": "to report",
        "gloss": "报告（把行为说出来）",
        "dir": "out"
      },
      {
        "chunk": "did",
        "gloss": "做过（行为发生）",
        "dir": "flat"
      },
      {
        "chunk": "helping",
        "gloss": "帮助（向外施援）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "than",
        "judge": "比较基准：与儿童和成人两端同时对比"
      },
      {
        "word": "or",
        "judge": "钉范围：把比较基准限定为这两类人，不含其他年龄组"
      }
    ],
    "reading": "青少年 对 自身善行 的自述频率高于其他年龄组，方向正（利他行为更多）",
    "predict": "若出题，正确项必是「青少年比儿童和成人更常助人」方向",
    "gist10": "青少年更常助人",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "成年人比青少年更常助人",
        "by": "more likely than younger children or adults"
      },
      {
        "type": "偷换概念",
        "text": "青少年只帮助朋友",
        "by": "like（举例，不是全部对象）"
      },
      {
        "type": "过度推断",
        "text": "所有青少年都在无私助人",
        "by": "more likely（概率比较，不是全称事实）"
      }
    ]
  },
  "y2023-r4-p5-s1": {
    "clauses": [
      "主句：there was a positive correlation（there be 存在句）",
      "介词短语：between prosociality and rebelliousness（限定相关双方）",
      "程度状语：Most significantly（标记重要度最高）"
    ],
    "verbs": [
      {
        "chunk": "was",
        "gloss": "存在（判定）",
        "dir": "flat"
      },
      {
        "chunk": "there was",
        "gloss": "存在（引出主体）",
        "dir": "flat"
      },
      {
        "chunk": "was a positive correlation",
        "gloss": "呈正相关（两者同向变动）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Most significantly",
        "judge": "递进：把这一条的重要度推到全文最高"
      },
      {
        "word": "between … and",
        "judge": "钉范围：相关性只在这两种特质之间成立，不外推到其他特征"
      }
    ],
    "reading": "数据 对 亲社会性与叛逆性 显示同向变动，方向中性（纯统计关系陈述）",
    "predict": "若出题，正确项必是「越叛逆的人越可能助人」方向",
    "gist10": "亲社会叛逆正相关",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "两者呈负相关，此消彼长",
        "by": "positive correlation"
      },
      {
        "type": "偷换概念",
        "text": "positive 指作者对此持积极态度",
        "by": "correlation（positive 修饰相关方向，不是态度）"
      },
      {
        "type": "过度推断",
        "text": "叛逆会直接导致助人行为",
        "by": "correlation（相关不等于因果）"
      }
    ]
  },
  "y2023-r4-p5-s2": {
    "clauses": [
      "主句：The teenagers were more likely to help others",
      "定语从句：who were more rebellious（修饰 The teenagers）",
      "非谓语（不定式）：to help others（作 likely 的补足）"
    ],
    "verbs": [
      {
        "chunk": "were",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "were more rebellious",
        "gloss": "更叛逆（对抗倾向更强）",
        "dir": "flat"
      },
      {
        "chunk": "were more likely",
        "gloss": "更可能（概率判定）",
        "dir": "flat"
      },
      {
        "chunk": "to help",
        "gloss": "帮助（向外施援）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在「叛逆」之上再加一层「也爱助人」，与上句正相关对齐"
      },
      {
        "word": "more",
        "judge": "比较基准：与不那么叛逆的同龄人相比，程度更高"
      }
    ],
    "reading": "更叛逆的青少年 对 他人 更倾向施以援手，方向正（利他输出）",
    "predict": "若出题，正确项必是「叛逆者同时更愿意助人」方向",
    "gist10": "越叛逆越愿助人",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "叛逆的青少年不愿帮助别人",
        "by": "more likely to help others"
      },
      {
        "type": "以偏概全",
        "text": "所有叛逆青少年都在助人",
        "by": "more likely（只是倾向比较，不是事实全称）"
      },
      {
        "type": "答非所问",
        "text": "本句说明了青少年为何叛逆",
        "by": "全句讲助人倾向，原因要到第六段才问"
      }
    ]
  },
  "y2023-r4-p5-s3": {
    "clauses": [
      "主句：The good and bad sides seem to develop together",
      "非谓语（不定式）：to develop together（作 seem 的表语补足）",
      "介词短语：of adolescence（限定所属阶段）"
    ],
    "verbs": [
      {
        "chunk": "seem",
        "gloss": "似乎（判断留余地）",
        "dir": "flat"
      },
      {
        "chunk": "to develop",
        "gloss": "发育、成长（自身生长）",
        "dir": "flat"
      },
      {
        "chunk": "develop together",
        "gloss": "同步生长（两面并肩推进）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：好与坏两面被并列压进同一个主语"
      },
      {
        "word": "together",
        "judge": "钉范围：把关系限定为「同步」，排除一先一后"
      }
    ],
    "reading": "好坏两面 对 彼此 同步生长，方向中性（陈述并行关系）",
    "predict": "若出题，正确项必是「正负特征同步增强」方向",
    "gist10": "好坏两面同步生长",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "好坏两面此消彼长",
        "by": "develop together"
      },
      {
        "type": "过度推断",
        "text": "二者同步发展已被证实",
        "by": "seem to（作者刻意留余地）"
      },
      {
        "type": "偷换概念",
        "text": "青少年只发展好的一面",
        "by": "The good and bad sides（两面都在发育）"
      }
    ]
  },
  "y2023-r4-p6-s1": {
    "clauses": [
      "主句：Is there some common factor（there be 疑问句）",
      "定语从句：that underlies these apparently contradictory developments",
      "介词短语：无独立介词短语，apparently 为副词修饰语"
    ],
    "verbs": [
      {
        "chunk": "Is there",
        "gloss": "是否存在（引出追问）",
        "dir": "flat"
      },
      {
        "chunk": "underlies",
        "gloss": "构成基础（在下方支撑）",
        "dir": "in"
      },
      {
        "chunk": "underlies these developments",
        "gloss": "支撑这些变化（把零散现象收在一个根上）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "apparently",
        "judge": "钉范围：把「矛盾」限定为表面判断，不承认它真矛盾"
      },
      {
        "word": "some",
        "judge": "钉范围：指「某一种尚未确定的」因素，不指多种"
      }
    ],
    "reading": "作者 对 这些发展 追问其共同的底层因素，方向中性（提出疑问，尚未给答案）",
    "predict": "若出题，正确项必是「作者试图为两种发展找共同机制」方向",
    "gist10": "追问背后共同因素",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认定这些发展确实互相矛盾",
        "by": "apparently（只是「看似」矛盾）"
      },
      {
        "type": "无中生有",
        "text": "作者已经找到这个共同因素",
        "by": "Is there（仍在提问）"
      },
      {
        "type": "字面含义",
        "text": "underlies 指位置在下方",
        "by": "factor underlies developments（抽象义「构成基础」）"
      }
    ]
  },
  "y2023-r4-p6-s2": {
    "clauses": [
      "主句：One idea is that …",
      "表语从句：teenage behavior is related to what researchers call …",
      "宾语从句（what 引导）：what researchers call “reward sensitivity”"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（提出看法）",
        "dir": "flat"
      },
      {
        "chunk": "is related to",
        "gloss": "与……相关（把两者挂进同一关系）",
        "dir": "flat"
      },
      {
        "chunk": "call",
        "gloss": "称作（给现象命名）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "One idea",
        "judge": "钉范围：只提出一种解释，不代表已定论"
      },
      {
        "word": "what",
        "judge": "钉范围：把对象限定为研究者命名的那一个概念，不泛指所有因素"
      }
    ],
    "reading": "研究者 对 青少年行为 用「奖赏敏感性」作解释，方向中性（提出假设）",
    "predict": "若出题，正确项必是「青少年行为与奖赏敏感性存在关联」方向",
    "gist10": "行为关联奖赏敏感",
    "traps": [
      {
        "type": "偷换概念",
        "text": "青少年的行为由奖赏大小决定",
        "by": "is related to（相关，不是决定）"
      },
      {
        "type": "过度推断",
        "text": "这一解释已被研究证实",
        "by": "One idea（明确只是一种看法）"
      },
      {
        "type": "无中生有",
        "text": "研究者认为青少年对惩罚更敏感",
        "by": "reward sensitivity（全句只提奖赏）"
      }
    ]
  },
  "y2023-r4-p7-s1": {
    "clauses": [
      "主句：Decision-making involves balancing …",
      "非谓语（动名词）：balancing rewards and risks, benefits and costs（作 involves 的宾语）",
      "并列结构：rewards and risks / benefits and costs（两组成对宾语）"
    ],
    "verbs": [
      {
        "chunk": "involves",
        "gloss": "涉及、包含（把内容纳入）",
        "dir": "in"
      },
      {
        "chunk": "balancing",
        "gloss": "权衡（把两边放一起称量）",
        "dir": "in"
      },
      {
        "chunk": "balancing rewards and risks",
        "gloss": "权衡得失（把两面收进同一判断）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "always",
        "judge": "钉范围：把规律推到无例外的全部决策"
      },
      {
        "word": "and",
        "judge": "递进：两组对子叠加，说明权衡是全方位的"
      }
    ],
    "reading": "决策 对 奖赏与风险 做权衡，方向往里（把利弊收进同一判断）",
    "predict": "若出题，正确项必是「决策需要在得失之间取舍」方向",
    "gist10": "决策即权衡得失",
    "traps": [
      {
        "type": "偷换概念",
        "text": "决策只需考虑收益",
        "by": "risks / costs（两面都要权衡）"
      },
      {
        "type": "过度推断",
        "text": "权衡一定带来最优决策",
        "by": "involves（只说包含权衡，未说结果好）"
      },
      {
        "type": "字面含义",
        "text": "balancing 指让两边重量相等",
        "by": "weighing 语境（指权衡取舍，非物理平衡）"
      }
    ]
  },
  "y2023-r4-p7-s2": {
    "clauses": [
      "主句：“Reward sensitivity” measures …",
      "宾语从句：how much reward it takes to outweigh risk（it 为形式主语）",
      "非谓语（不定式）：to outweigh risk（作从句真正主语）"
    ],
    "verbs": [
      {
        "chunk": "measures",
        "gloss": "衡量（把抽象概念量化为数值）",
        "dir": "in"
      },
      {
        "chunk": "takes",
        "gloss": "需要、耗费（把成本算进去）",
        "dir": "in"
      },
      {
        "chunk": "to outweigh",
        "gloss": "压过（把风险盖下去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "how much",
        "judge": "钉范围：只问奖赏的量有多大，不问有无"
      }
    ],
    "reading": "这一指标 对 奖赏与风险 的比值 做量化，方向中性（定义式陈述）",
    "predict": "若出题，正确项必是「奖赏需大过风险才会促发行为」方向",
    "gist10": "奖赏须压过风险",
    "traps": [
      {
        "type": "字面含义",
        "text": "measures 指用尺子量长度",
        "by": "抽象主语 “Reward sensitivity”（指衡量、反映）"
      },
      {
        "type": "偷换概念",
        "text": "衡量的是风险本身有多大",
        "by": "how much reward（衡量奖赏量，不是风险量）"
      },
      {
        "type": "过度推断",
        "text": "奖赏越大，决策一定越理性",
        "by": "outweigh（只讲抵消风险，未涉及理性）"
      }
    ]
  },
  "y2023-r4-p8-s1": {
    "clauses": [
      "主句：Teenagers are particularly sensitive to social rewards",
      "非谓语（动名词）：winning the game（举例）",
      "非谓语（动名词）：impressing a new friend（举例）",
      "非谓语（动名词）：getting that boy to notice you（举例，内含 get sb to do）"
    ],
    "verbs": [
      {
        "chunk": "are sensitive to",
        "gloss": "对……敏感（接收外界刺激）",
        "dir": "in"
      },
      {
        "chunk": "winning",
        "gloss": "赢得（把胜利收进手里）",
        "dir": "in"
      },
      {
        "chunk": "impressing",
        "gloss": "给……留下印象（把好形象推出去）",
        "dir": "out"
      },
      {
        "chunk": "getting … to notice",
        "gloss": "让……注意到（把注意力引来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "particularly",
        "judge": "递进：在「敏感」之上再加程度，为下文的「峰值」埋线"
      },
      {
        "word": "to",
        "judge": "钉范围：把敏感对象限定为社会性奖赏，不含物质奖励"
      }
    ],
    "reading": "青少年 对 社会性奖赏 高度敏感，方向往里（易被外界认可牵着走）",
    "predict": "若出题，正确项必是「青少年在意他人与社会的认可」方向（第39题B）",
    "gist10": "青少年在意社会认可",
    "traps": [
      {
        "type": "偷换概念",
        "text": "青少年对物质奖励最敏感",
        "by": "social rewards（社会性奖赏，不是金钱）"
      },
      {
        "type": "以偏概全",
        "text": "青少年只关心赢下比赛",
        "by": "三个破折号例子（只是部分场景）"
      },
      {
        "type": "答非所问",
        "text": "本句解释了青少年为何叛逆",
        "by": "全句讲奖赏敏感，未涉叛逆动因"
      }
    ]
  },
  "y2023-r4-p8-s2": {
    "clauses": [
      "主句：Reward sensitivity seems to go up and then down",
      "非谓语（不定式）：to go up … and then (to go) down again",
      "时间状语从句：as we age",
      "介词短语：in adolescence（限定上升阶段）"
    ],
    "verbs": [
      {
        "chunk": "seems",
        "gloss": "似乎（谨慎判定）",
        "dir": "flat"
      },
      {
        "chunk": "to go up",
        "gloss": "上升（数值走高）",
        "dir": "out"
      },
      {
        "chunk": "(to go) down",
        "gloss": "下降（数值走低，省略 to go）",
        "dir": "in"
      },
      {
        "chunk": "age",
        "gloss": "变老（年龄推进）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "like",
        "judge": "比较基准：把奖赏敏感性与亲社会、冒险行为放在同一条曲线上"
      },
      {
        "word": "and then",
        "judge": "递进：先升后降的顺序，后半是前半的反转"
      },
      {
        "word": "as",
        "judge": "钉范围：把下降限定在与年龄同步的时间条件上"
      }
    ],
    "reading": "奖赏敏感性 对 年龄 呈先升后降的曲线，方向中性（描述变化轨迹）",
    "predict": "若出题，正确项必是「奖赏敏感性青春期达峰后回落」方向",
    "gist10": "奖赏敏感先升后降",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "奖赏敏感性随年龄持续上升",
        "by": "then down again"
      },
      {
        "type": "偷换概念",
        "text": "只有奖赏敏感性呈这一曲线",
        "by": "like prosocial behavior and risk-taking（三者同形）"
      },
      {
        "type": "过度推断",
        "text": "三十岁后完全不再追求奖赏",
        "by": "go down（下降，不是归零）"
      }
    ]
  },
  "y2023-r4-p8-s3": {
    "clauses": [
      "主句：the chance doesn't seem to outweigh the effort",
      "时间状语从句：when you hit 30",
      "同位语从句：that something exciting and new will happen at that party",
      "非谓语（不定式）：to outweigh the effort",
      "非谓语（动名词）：getting up off the couch（作 of 的宾语，修饰 effort）"
    ],
    "verbs": [
      {
        "chunk": "hit",
        "gloss": "到达（某年龄）",
        "dir": "flat"
      },
      {
        "chunk": "will happen",
        "gloss": "发生（事件出现）",
        "dir": "out"
      },
      {
        "chunk": "doesn't seem to outweigh",
        "gloss": "似乎压不过（被成本压回去）",
        "dir": "in"
      },
      {
        "chunk": "getting up",
        "gloss": "起身（从沙发上离开）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "when",
        "judge": "钉范围：把场景限定在「到 30 岁」这个时间条件上"
      },
      {
        "word": "just",
        "judge": "钉范围：加强「就是」抵不过的语气，把结论钉死在这一场景"
      }
    ],
    "reading": "三十岁的人 对 新鲜刺激 的追求 被起身的成本压住，方向反（动力向内收缩）",
    "predict": "若出题，正确项必是「年龄增长后对新鲜事的热情下降」方向",
    "gist10": "三十岁后懒得出门",
    "traps": [
      {
        "type": "字面含义",
        "text": "hit 30 指被打了 30 下",
        "by": "when you hit 30（指到 30 岁）"
      },
      {
        "type": "正反颠倒",
        "text": "30 岁后更爱参加聚会",
        "by": "doesn't seem to outweigh the effort"
      },
      {
        "type": "过度推断",
        "text": "30 岁后完全不再社交",
        "by": "just doesn't seem（语气留余地，非绝对断言）"
      }
    ]
  }
};
