/* 2014 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2014 = window.KAOYAN_VERB_2014 || {};

window.KAOYAN_VERB_2014.reading1 = {
  "y2014-r1-p1-s1": {
    "clauses": [
      "主句：What would you do with $590m（特殊疑问句，what 前置）",
      "介词短语：with $590m（do with 的固定搭配，被 what 拆开）"
    ],
    "verbs": [
      {
        "chunk": "would",
        "gloss": "（虚拟语气）假如会——设想而非事实",
        "dir": "flat"
      },
      {
        "chunk": "do",
        "gloss": "做、处置",
        "dir": "flat"
      },
      {
        "chunk": "do with",
        "gloss": "拿这笔钱怎么办（把钱往外花出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：把“怎么办”限定在这 5.9 亿美元上"
      }
    ],
    "reading": "提问者 对 你 抛出 5.9 亿美元的处置难题，方向中性（只是设问，尚未表态）",
    "predict": "若出题，正确项必是“巨额奖金该如何花”这一中性话题方向",
    "gist10": "五亿九千万怎么花",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为这笔钱根本不该花",
        "by": "would you do（只是设问，未否定花钱）"
      },
      {
        "type": "无中生有",
        "text": "这笔钱来自读者缴纳的税款",
        "by": "$590m（只给金额，未交代来源）"
      },
      {
        "type": "字面含义",
        "text": "问的是 590 个月怎么度过",
        "by": "$590m 中的 m 是 million（百万），不是 month"
      }
    ]
  },
  "y2014-r1-p1-s2": {
    "clauses": [
      "主句：This is now a question",
      "同位语：an 84-year-old widow（解释 Gloria MacKenzie）",
      "定语从句：who recently emerged from her house to collect the jackpot",
      "非谓语（不定式）：to collect the biggest undivided lottery jackpot（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定：这成了个问题）",
        "dir": "flat"
      },
      {
        "chunk": "emerged from",
        "gloss": "从……走出、现身（人从屋里出来）",
        "dir": "out"
      },
      {
        "chunk": "to collect",
        "gloss": "去领取（把钱收进手里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "now",
        "judge": "钉范围：限定时间，指中奖消息公布后的当下"
      },
      {
        "word": "for",
        "judge": "钉范围：这个问题只落在她一个人头上"
      }
    ],
    "reading": "巨额奖金 对 一位 84 岁寡妇 变成待回答的问题，方向中性（客观陈述事实）",
    "predict": "若出题，正确项必是“中奖者身份与生活处境”这一客观事实方向",
    "gist10": "八十四岁寡妇中头奖",
    "traps": [
      {
        "type": "偷换概念",
        "text": "中奖者是一位佛州富商",
        "by": "an 84-year-old widow（身份是寡妇）"
      },
      {
        "type": "无中生有",
        "text": "她打算把奖金全部捐给慈善",
        "by": "to collect（只写领奖，未写用途）"
      },
      {
        "type": "正反颠倒",
        "text": "她原本生活优渥、住着豪宅",
        "by": "small, tin-roofed house（恰恰是简陋小屋）"
      }
    ]
  },
  "y2014-r1-p1-s3": {
    "clauses": [
      "条件状语从句：If she hopes …",
      "宾语从句：her new-found fortune will yield lasting feelings of fulfilment",
      "主句：she could do worse than read Happy Money",
      "介词短语：by Elizabeth Dunn and Michael Norton（修饰书名，交代作者）"
    ],
    "verbs": [
      {
        "chunk": "hopes",
        "gloss": "希望（主观期待）",
        "dir": "flat"
      },
      {
        "chunk": "will yield",
        "gloss": "会产生、带来（把钱变成感受）",
        "dir": "out"
      },
      {
        "chunk": "could do worse than read",
        "gloss": "不妨读（建议，最不坏的选择）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：只在“想获得持久满足”这个前提下才成立"
      },
      {
        "word": "than",
        "judge": "比较基准：与其他更糟的做法相比，读书是最不坏的一档"
      }
    ],
    "reading": "作者 对 中奖者 建议读书，方向往里收（把花钱之道收进认知）",
    "predict": "若出题，正确项必是“读这本书有助于把钱花得更值”方向",
    "gist10": "想满足就读这本书",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为读书对花钱毫无帮助",
        "by": "could do worse than read（读书是最不坏的选择）"
      },
      {
        "type": "字面含义",
        "text": "她读这本书会越过越糟",
        "by": "do worse than 是固定短语，意为“不妨”"
      },
      {
        "type": "偷换概念",
        "text": "这本书讲的是怎样中彩票",
        "by": "Happy Money（讲怎么花钱，不是怎么中奖）"
      }
    ]
  },
  "y2014-r1-p2-s1": {
    "clauses": [
      "主句：These two academics use an array of behavioral research",
      "非谓语（不定式）：to show that …（目的状语）",
      "宾语从句：the most rewarding ways to spend money can be counterintuitive",
      "非谓语（不定式）：to spend money（后置定语修饰 ways）"
    ],
    "verbs": [
      {
        "chunk": "use",
        "gloss": "动用、借助（把研究摆出来当工具）",
        "dir": "out"
      },
      {
        "chunk": "to show",
        "gloss": "证明、亮出结论",
        "dir": "out"
      },
      {
        "chunk": "can be",
        "gloss": "可能是（判定，带推测）",
        "dir": "flat"
      },
      {
        "chunk": "to spend",
        "gloss": "花（把钱花出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：后面整段只是 show 的内容，不是并列分句"
      }
    ],
    "reading": "两位学者 对 读者 亮出反直觉结论，方向往外（把研究结论推给读者）",
    "predict": "若出题，正确项必是“最划算的花钱方式与直觉相反”方向",
    "gist10": "最划算的花钱反直觉",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "最划算的花钱方式符合常识",
        "by": "counterintuitive"
      },
      {
        "type": "偷换概念",
        "text": "他们研究的是怎样赚更多的钱",
        "by": "ways to spend money（是花钱，不是赚钱）"
      },
      {
        "type": "过度推断",
        "text": "花钱越多回报就越大",
        "by": "the most rewarding ways（讲方式，不讲金额）"
      }
    ]
  },
  "y2014-r1-p2-s2": {
    "clauses": [
      "主句：Fantasies of great wealth often involve visions of fancy cars and extravagant homes",
      "介词短语：of great wealth（修饰 Fantasies）/ of fancy cars and extravagant homes（修饰 visions）",
      "并列：fancy cars and extravagant homes（并列作 of 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "Fantasies（fantasize）",
        "gloss": "幻想（名词化：把财富想进脑海）",
        "dir": "in"
      },
      {
        "chunk": "involve",
        "gloss": "包含、伴有（把画面纳入）",
        "dir": "in"
      },
      {
        "chunk": "visions（vision）",
        "gloss": "设想、脑中的画面（名词化：看见）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "often",
        "judge": "钉范围：只是常见情形，不是人人如此"
      },
      {
        "word": "and",
        "judge": "并列：豪车与豪宅同属一类物质画面"
      }
    ],
    "reading": "财富幻想 对 人 塞进豪车豪宅的画面，方向往里收（把物质图景装进想象）",
    "predict": "若出题，正确项必是“人们把财富等同于物质享受”方向",
    "gist10": "财富幻想多是豪宅豪车",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有人幻想财富时都只想到车和房",
        "by": "often（只是常见，非全部）"
      },
      {
        "type": "无中生有",
        "text": "作者认为豪车能带来幸福",
        "by": "Fantasies / visions（只是幻想画面，未评价幸福）"
      },
      {
        "type": "偷换概念",
        "text": "本句谈的是如何积累财富",
        "by": "fantasies ... visions（谈想象，不谈积累）"
      }
    ]
  },
  "y2014-r1-p2-s3": {
    "clauses": [
      "主句：satisfaction with these material purchases wears off fairly quickly",
      "介词短语：with these material purchases（修饰 satisfaction）",
      "时态体：一般现在时 + 短语动词 wears off，表普遍规律"
    ],
    "verbs": [
      {
        "chunk": "satisfaction（satisfy）",
        "gloss": "满足（名词化：被填满的状态）",
        "dir": "in"
      },
      {
        "chunk": "purchases（purchase）",
        "gloss": "购买（名词化：把钱换成物）",
        "dir": "out"
      },
      {
        "chunk": "wears off",
        "gloss": "逐渐消退（满足感往外漏掉）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Yet",
        "judge": "取前舍后：舍弃上句对豪车豪宅的羡慕口吻，重心落在“满足很快消退”"
      },
      {
        "word": "fairly",
        "judge": "钉范围：程度限定，是“相当快”而非“立刻”"
      }
    ],
    "reading": "物质消费 对 人 提供的满足感 迅速流失，方向往外（快乐往外漏）",
    "predict": "若出题，正确项必是“物质消费的快乐不持久”方向",
    "gist10": "物质满足消退很快",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "物质消费能带来持久的满足",
        "by": "wears off fairly quickly"
      },
      {
        "type": "过度推断",
        "text": "物质消费毫无快乐可言",
        "by": "wears off（只是消退快，并非没有快乐）"
      },
      {
        "type": "答非所问",
        "text": "本句在比较豪车与豪宅的价格",
        "by": "satisfaction with these material purchases（谈满足感，不谈价格）"
      }
    ]
  },
  "y2014-r1-p2-s4": {
    "clauses": [
      "主语从句：What was once exciting and new",
      "分句一：What … becomes old-hat",
      "分句二：regret creeps in",
      "并列：分号连接两个独立分句"
    ],
    "verbs": [
      {
        "chunk": "was",
        "gloss": "曾是（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "becomes",
        "gloss": "变得（状态转变）",
        "dir": "flat"
      },
      {
        "chunk": "creeps in",
        "gloss": "悄悄渗入、袭来（往里钻）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "once",
        "judge": "钉范围：把“兴奋新鲜”限定在过去，与现在的 old-hat 对照"
      },
      {
        "word": "and",
        "judge": "并列：exciting 与 new 同属过去的状态"
      }
    ],
    "reading": "新鲜事物 对 人 褪成陈旧，方向往外（兴奋感流失），随后悔意钻进心里",
    "predict": "若出题，正确项必是“物质新鲜感转瞬即逝、只剩后悔”方向",
    "gist10": "新鲜变旧悔意袭来",
    "traps": [
      {
        "type": "字面含义",
        "text": "旧帽子取代了新帽子",
        "by": "old-hat 是习语，意为“过时的”"
      },
      {
        "type": "正反颠倒",
        "text": "新鲜感会随着时间越来越强",
        "by": "becomes old-hat"
      },
      {
        "type": "过度推断",
        "text": "所有人买完东西都会后悔",
        "by": "regret creeps in（只写这种倾向，未说人人如此）"
      }
    ]
  },
  "y2014-r1-p2-s5": {
    "clauses": [
      "主句：It is far better（It 为形式主语）",
      "非谓语（不定式）：to spend money on experiences（真正主语）",
      "插入语（倒装引述）：say Ms Dunn and Mr Norton",
      "介词短语：like …（举例说明 experiences）",
      "非谓语（动名词）：going to the cinema（与 trips、meals 并列作 like 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（价值判断）",
        "dir": "flat"
      },
      {
        "chunk": "to spend money on",
        "gloss": "把钱花在……上（往外投）",
        "dir": "out"
      },
      {
        "chunk": "say",
        "gloss": "表示、主张（把观点说出来）",
        "dir": "out"
      },
      {
        "chunk": "going to",
        "gloss": "去看（走进影院）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "far",
        "judge": "比较基准：在“更好”之上再加程度"
      },
      {
        "word": "like",
        "judge": "钉范围：后面只是体验的样例，不是全部"
      },
      {
        "word": "or even",
        "judge": "递进：从旅行、美食递进到更日常的看电影"
      }
    ],
    "reading": "两位学者 对 读者 建议把钱投向体验，方向往外（把钱花出去换经历）",
    "predict": "若出题，正确项必是“体验消费比买东西更值”方向",
    "gist10": "钱花体验比买东西好",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "把钱花在实物上更划算",
        "by": "far better to spend money on experiences"
      },
      {
        "type": "偷换概念",
        "text": "作者建议人们少花钱",
        "by": "spend money on（是换方向花，不是不花）"
      },
      {
        "type": "以偏概全",
        "text": "只有出国旅行才算真正的体验",
        "by": "like … or even going to the cinema（看电影也算）"
      }
    ]
  },
  "y2014-r1-p2-s6": {
    "clauses": [
      "主句：These purchases often become more valuable with time",
      "插入补说：as stories or memories（破折号之间）",
      "条件状语从句：particularly if they involve feeling more connected to others",
      "非谓语（动名词）：feeling more connected to others（作 involve 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "become",
        "gloss": "变得（状态升级）",
        "dir": "flat"
      },
      {
        "chunk": "involve",
        "gloss": "包含、带有（把某种感受纳入）",
        "dir": "in"
      },
      {
        "chunk": "feeling more connected",
        "gloss": "感到与人相连（把关系拉近）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "with time",
        "judge": "钉范围：增值以时间推移为前提"
      },
      {
        "word": "particularly if",
        "judge": "钉范围 + 递进：把条件收窄到“与人相连”这一最强情形"
      },
      {
        "word": "or",
        "judge": "并列：故事与回忆是同一类载体"
      }
    ],
    "reading": "体验消费 对 人 随时间增值，方向往里收（把经历收成故事与关系）",
    "predict": "若出题，正确项必是“体验消费越久越值、尤在联结他人时”方向",
    "gist10": "体验随时间增值",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "体验消费会随时间贬值",
        "by": "become more valuable with time"
      },
      {
        "type": "无中生有",
        "text": "只有昂贵的体验才会增值",
        "by": "often become more valuable（未提价格）"
      },
      {
        "type": "过度推断",
        "text": "所有体验都必然带来亲密关系",
        "by": "particularly if（是有条件的，非必然）"
      }
    ]
  },
  "y2014-r1-p3-s1": {
    "clauses": [
      "主句：This slim volume is packed with tips",
      "非谓语（不定式）：to help … get the most …（修饰 tips，说明用途）",
      "并列：wage slaves as well as lottery winners（as well as 连接）",
      "省略：help sb (to) get（get 前省略 to）"
    ],
    "verbs": [
      {
        "chunk": "is packed with",
        "gloss": "塞满、装满（内容往里塞）",
        "dir": "in"
      },
      {
        "chunk": "to help",
        "gloss": "帮助（把方法递给读者）",
        "dir": "out"
      },
      {
        "chunk": "get the most",
        "gloss": "获得最大回报（把好处收进手里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "as well as",
        "judge": "并列 + 递进：先指向打工族，再追加中奖者"
      }
    ],
    "reading": "这本书 对 两类读者 递出花钱得快乐的方法，方向往外（把建议给出去）",
    "predict": "若出题，正确项必是“本书对普通人和中奖者都实用”方向",
    "gist10": "小书教两类人花好钱",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这本书只写给彩票中奖者",
        "by": "as well as lottery winners（读者还包括打工族）"
      },
      {
        "type": "字面含义",
        "text": "书里在教人怎么多赚钱",
        "by": "bang for your buck（讲花得值，不讲赚得多）"
      },
      {
        "type": "正反颠倒",
        "text": "这本书厚达数百页、内容庞杂",
        "by": "slim volume（恰恰是本薄册子）"
      }
    ]
  },
  "y2014-r1-p3-s2": {
    "clauses": [
      "主句：It seems …（It 为形式主语，后接省略 that 的主语从句）",
      "主语从句：most people would be better off",
      "条件状语从句：if they could shorten …, spend … and less of it …",
      "非谓语（现在分词）：watching television（spend time doing 结构）",
      "插入定语从句：the average American spends two months a year doing（修饰 something）"
    ],
    "verbs": [
      {
        "chunk": "seems",
        "gloss": "似乎（判断，带保留）",
        "dir": "flat"
      },
      {
        "chunk": "would be better off",
        "gloss": "会过得更好（状态判断）",
        "dir": "flat"
      },
      {
        "chunk": "shorten",
        "gloss": "缩短（把通勤砍短）",
        "dir": "in"
      },
      {
        "chunk": "spend more time with",
        "gloss": "多花时间陪（把时间给出去）",
        "dir": "out"
      },
      {
        "chunk": "spends two months a year doing",
        "gloss": "一年耗掉两个月（时间被吸走）",
        "dir": "out"
      },
      {
        "chunk": "is hardly jollier",
        "gloss": "并没更快乐（否定判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "if",
        "judge": "钉范围：只在能缩短通勤等条件下才成立"
      },
      {
        "word": "and",
        "judge": "并列：多陪人、少看电视是同一组取舍"
      },
      {
        "word": "hardly",
        "judge": "钉范围：程度否定，“几乎没”更快乐"
      }
    ],
    "reading": "作者 对 多数人 指出少通勤多陪人才更幸福，方向往外（把时间给亲友），看电视则白耗时间",
    "predict": "若出题，正确项必是“看电视耗时又不增幸福”的批评方向（第 22 题）",
    "gist10": "少通勤多陪人更幸福",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为看电视让人更快乐",
        "by": "hardly jollier for it"
      },
      {
        "type": "偷换概念",
        "text": "作者主张缩短工作时间",
        "by": "commutes to work（是通勤，不是工时）"
      },
      {
        "type": "无中生有",
        "text": "作者建议彻底不看电视",
        "by": "less of it（只说要少，未说禁止）"
      }
    ]
  },
  "y2014-r1-p3-s3": {
    "clauses": [
      "主句一：Buying gifts or giving to charity is more pleasurable than purchasing things for oneself",
      "并列：Buying gifts / giving to charity（动名词并列作主语）",
      "主句二：luxuries are most enjoyable",
      "时间状语从句：when they are consumed sparingly"
    ],
    "verbs": [
      {
        "chunk": "Buying gifts",
        "gloss": "买礼物（把钱换成物送出去）",
        "dir": "out"
      },
      {
        "chunk": "giving to charity",
        "gloss": "捐给慈善（把钱递出去）",
        "dir": "out"
      },
      {
        "chunk": "is more pleasurable",
        "gloss": "更令人愉快（价值判断）",
        "dir": "flat"
      },
      {
        "chunk": "purchasing",
        "gloss": "购买（把东西收进自己手里）",
        "dir": "in"
      },
      {
        "chunk": "are consumed",
        "gloss": "被消费、被享用（东西被用掉）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "并列：两种给予方式任选其一"
      },
      {
        "word": "than",
        "judge": "比较基准：与“给自己买”相比"
      },
      {
        "word": "when",
        "judge": "钉范围：只在“节制消费”这一条件下才最享受"
      }
    ],
    "reading": "给予行为 对 施予者 带来更多快乐，方向往外（把钱送出去反而更快乐）",
    "predict": "若出题，正确项必是“给予他人比自我消费更快乐”方向",
    "gist10": "送人比自买更快乐",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "给自己买东西才是最快乐的",
        "by": "more pleasurable than purchasing things for oneself"
      },
      {
        "type": "过度推断",
        "text": "奢侈品拥有得越多越快乐",
        "by": "consumed sparingly（恰恰要少）"
      },
      {
        "type": "无中生有",
        "text": "作者建议不要再买奢侈品",
        "by": "most enjoyable when … sparingly（讲节制，不是禁买）"
      }
    ]
  },
  "y2014-r1-p3-s4": {
    "clauses": [
      "主句：This is apparently the reason",
      "表语从句：McDonald’s restricts the availability of its popular McRib",
      "同位语：a marketing trick（指代限量供应这一做法）",
      "定语从句：that has turned the pork sandwich into an object of obsession"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定原因）",
        "dir": "flat"
      },
      {
        "chunk": "restricts",
        "gloss": "限制（把供应收紧）",
        "dir": "in"
      },
      {
        "chunk": "has turned … into",
        "gloss": "把……变成（推成痴迷对象）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "apparently",
        "judge": "钉范围：表“表面上看来如此”，留有余地"
      },
      {
        "word": "that",
        "judge": "钉范围：定语从句只修饰 a marketing trick"
      }
    ],
    "reading": "麦当劳 对 消费者 限量供应 McRib，方向往里收（收紧供给），结果把产品推成痴迷对象",
    "predict": "若出题，正确项必是“稀缺/限量反而提升渴望”方向（第 23 题）",
    "gist10": "限量供应制造痴迷",
    "traps": [
      {
        "type": "偷换概念",
        "text": "McRib 因质量出众才受欢迎",
        "by": "a marketing trick（靠营销手段，不是质量）"
      },
      {
        "type": "正反颠倒",
        "text": "麦当劳尽量扩大 McRib 的供应",
        "by": "restricts the availability"
      },
      {
        "type": "过度推断",
        "text": "任何产品只要限量都能成功",
        "by": "its popular McRib（本就是受欢迎的产品）"
      }
    ]
  },
  "y2014-r1-p4-s1": {
    "clauses": [
      "主句：Readers of Happy Money are clearly a privileged lot",
      "介词短语：of Happy Money（修饰 Readers）",
      "后置定语：anxious about fulfilment, not hunger（修饰 lot）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定身份）",
        "dir": "flat"
      },
      {
        "chunk": "anxious about",
        "gloss": "为……操心（心理状态）",
        "dir": "flat"
      },
      {
        "chunk": "fulfilment（fulfil）",
        "gloss": "满足（名词化：把愿望填满）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "clearly",
        "judge": "钉范围：加强判断的确定性"
      },
      {
        "word": "not",
        "judge": "取前舍后：取 fulfilment，舍 hunger"
      }
    ],
    "reading": "作者 对 本书读者 定性为衣食无忧者，方向中性（客观界定读者群）",
    "predict": "若出题，正确项必是“本书读者不必为温饱发愁”方向",
    "gist10": "读者不愁温饱",
    "traps": [
      {
        "type": "字面含义",
        "text": "读者是一群享有政治特权的人",
        "by": "a privileged lot（指经济优渥，非特权阶层）"
      },
      {
        "type": "正反颠倒",
        "text": "这些读者正为吃饭问题发愁",
        "by": "not hunger"
      },
      {
        "type": "无中生有",
        "text": "作者在批评读者过于富裕",
        "by": "clearly（只是描述，未批评）"
      }
    ]
  },
  "y2014-r1-p4-s2": {
    "clauses": [
      "分句一：Money may not quite buy happiness",
      "转折并列：but 连接两个独立分句",
      "分句二：people in wealthier countries are generally happier than those in poor ones"
    ],
    "verbs": [
      {
        "chunk": "may not quite buy",
        "gloss": "未必完全买得到（否定式判定）",
        "dir": "flat"
      },
      {
        "chunk": "buy happiness",
        "gloss": "用钱换幸福（把钱递出去换感受）",
        "dir": "out"
      },
      {
        "chunk": "are generally happier",
        "gloss": "总体更幸福（状态比较）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：“钱买不到幸福”让路，重心落在“富国的人更幸福”"
      },
      {
        "word": "than",
        "judge": "比较基准：富国的人与穷国的人相比"
      },
      {
        "word": "generally",
        "judge": "钉范围：总体趋势，非人人如此"
      }
    ],
    "reading": "财富 对 幸福感 总体上有正向作用，方向中性偏正（修正“钱买不到幸福”）",
    "predict": "若出题，正确项必是“金钱与幸福总体正相关”方向",
    "gist10": "富国的人更幸福",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为金钱与幸福毫无关系",
        "by": "but … generally happier"
      },
      {
        "type": "过度推断",
        "text": "只要有钱就一定幸福",
        "by": "may not quite / generally（两处都留有余地）"
      },
      {
        "type": "偷换概念",
        "text": "本句比较的是富人与穷人",
        "by": "in wealthier countries（比较国家，非个人贫富）"
      }
    ]
  },
  "y2014-r1-p4-s3": {
    "clauses": [
      "主句一：the link … can be seen among rich and poor people around the world",
      "介词短语：between feeling good and spending money on others（修饰 link）",
      "并列：and 连接两个独立分句",
      "主句二：scarcity enhances the pleasure of most things for most people"
    ],
    "verbs": [
      {
        "chunk": "can be seen",
        "gloss": "能被看到（显现出来）",
        "dir": "out"
      },
      {
        "chunk": "feeling good",
        "gloss": "感觉良好（心里舒坦）",
        "dir": "in"
      },
      {
        "chunk": "spending money on others",
        "gloss": "把钱花在别人身上（递出去）",
        "dir": "out"
      },
      {
        "chunk": "enhances",
        "gloss": "提升、放大（把愉悦加上去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Yet",
        "judge": "取前舍后：舍弃“只对富人成立”的可能，重心在普遍性"
      },
      {
        "word": "and",
        "judge": "递进：在前一结论上再加一条规律"
      },
      {
        "word": "most … most",
        "judge": "钉范围：双重限定，非全部事物、非所有人"
      }
    ],
    "reading": "花钱于他人 对 幸福感 产生跨贫富的普遍正向联系，方向往外（给予带来快乐），稀缺则放大愉悦",
    "predict": "若出题，正确项必是“给予他人带来的快乐跨贫富普遍成立”方向",
    "gist10": "给予带来普遍快乐",
    "traps": [
      {
        "type": "以偏概全",
        "text": "这种联系只在富人身上成立",
        "by": "among rich and poor people"
      },
      {
        "type": "过度推断",
        "text": "东西越稀缺人就一定越快乐",
        "by": "enhances the pleasure（提升愉悦，不等于更快乐）"
      },
      {
        "type": "偷换概念",
        "text": "本句在讨论如何摆脱贫穷",
        "by": "scarcity enhances（谈稀缺的心理效应，不谈脱贫）"
      }
    ]
  },
  "y2014-r1-p4-s4": {
    "clauses": [
      "主句：Not everyone will agree with the authors’ policy ideas",
      "定语从句：which range from mandating more holiday time to reducing tax incentives for American homebuyers",
      "非谓语（动名词）：mandating more holiday time / reducing tax incentives（from … to … 两端）",
      "介词短语：for American homebuyers（修饰 tax incentives）"
    ],
    "verbs": [
      {
        "chunk": "will agree with",
        "gloss": "认同（向作者靠拢）",
        "dir": "in"
      },
      {
        "chunk": "range from … to",
        "gloss": "从……到……不等（跨度）",
        "dir": "flat"
      },
      {
        "chunk": "mandating",
        "gloss": "强制规定（把要求压下去）",
        "dir": "in"
      },
      {
        "chunk": "reducing",
        "gloss": "削减（把给出的优惠收走）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Not everyone",
        "judge": "钉范围：部分否定，只否定一部分人"
      },
      {
        "word": "from … to …",
        "judge": "比较基准：标出主张的两端跨度"
      }
    ],
    "reading": "作者 对 购房者等群体 提出政策主张，方向往里收（增加强制、削减优惠），并非人人认同",
    "predict": "若出题，正确项必是“作者的政策建议存在争议”方向",
    "gist10": "政策主张有人不认同",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "所有人都反对作者的政策主张",
        "by": "Not everyone（只是部分人不认同）"
      },
      {
        "type": "偷换概念",
        "text": "作者主张削减公众的假期",
        "by": "mandating more holiday time（是增加假期）"
      },
      {
        "type": "无中生有",
        "text": "作者主张向购房者加税",
        "by": "reducing tax incentives（是削减优惠，未提加税）"
      }
    ]
  },
  "y2014-r1-p4-s5": {
    "clauses": [
      "主句：most people will come away from this book",
      "非谓语（现在分词）：believing it was money well spent（伴随状语）",
      "宾语从句：it was money well spent",
      "后置修饰：well spent（过去分词短语修饰 money）"
    ],
    "verbs": [
      {
        "chunk": "will come away",
        "gloss": "离开、读完走出（带着看法离场）",
        "dir": "out"
      },
      {
        "chunk": "believing",
        "gloss": "认为、相信（把判断收进心里）",
        "dir": "in"
      },
      {
        "chunk": "was money well spent",
        "gloss": "钱花得值（付出换来回报）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上句的分歧让路，重心落在多数人的正面评价"
      },
      {
        "word": "well",
        "judge": "钉范围：程度限定，是“花得值”而非“花得多”"
      }
    ],
    "reading": "多数读者 对 这本书 给出“钱花得值”的评价，方向正（正面肯定）",
    "predict": "若出题，正确项必是“这本书值得购买”方向（第 24 题 B）",
    "gist10": "多数人觉得钱花得值",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "多数人觉得买这本书不值",
        "by": "money well spent"
      },
      {
        "type": "以偏概全",
        "text": "所有读者都称赞这本书",
        "by": "most people（多数，不是全部）"
      },
      {
        "type": "答非所问",
        "text": "本句在评价作者的政策主张",
        "by": "from this book … money well spent（评价书的价值，非政策）"
      }
    ]
  }
};

window.KAOYAN_VERB_2014.reading2 = {
  "y2014-r2-p1-s1": {
    "clauses": [
      "主句：An article has pointed out …",
      "宾语从句（一层）：that empirical research says …",
      "宾语从句（二层）：that … you think …",
      "宾语从句（三层）：you’re more beautiful",
      "比较从句：than you are（省略 beautiful）"
    ],
    "verbs": [
      {
        "chunk": "has pointed out",
        "gloss": "指出（把结论摆到台面上）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "称、表明（陈述判断）",
        "dir": "flat"
      },
      {
        "chunk": "think",
        "gloss": "自认为（主观判定）",
        "dir": "flat"
      },
      {
        "chunk": "are (more beautiful)",
        "gloss": "实际是（客观状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "actually",
        "judge": "取前舍后：先立「你以为的」，再用 actually 把重心翻到「实际不是这样」"
      },
      {
        "word": "than",
        "judge": "比较基准：拿「实际的你」当尺子量「你以为的你」"
      }
    ],
    "reading": "文章 对 读者 抛出一个反直觉结论：自评比实际高，方向往外（把结论推给读者）。",
    "predict": "若出题，正确项必是「人对自己的评价高于实际」方向",
    "gist10": "人总觉得自己更好看",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "实证研究认为人们其实低估了自己的外貌",
        "by": "more beautiful than you are（方向是往上估，不是往下估）"
      },
      {
        "type": "偷换概念",
        "text": "《科学美国人》自己做了这项实证研究",
        "by": "An article … has pointed out that empirical research says（文章只是转述别人的研究）"
      },
      {
        "type": "无中生有",
        "text": "这种高估只发生在外貌这一件事上",
        "by": "you think you’re more beautiful（只举外貌一例，未说仅限外貌）"
      }
    ]
  },
  "y2014-r2-p1-s2": {
    "clauses": [
      "并列主句一：We have a deep-seated need",
      "非谓语（不定式）：to feel good about ourselves（修饰 need）",
      "并列主句二：we naturally employ a number of strategies",
      "非谓语（不定式）：to achieve this（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "怀有（需求存在）",
        "dir": "flat"
      },
      {
        "chunk": "feel good about",
        "gloss": "对……感觉良好（向内滋养自我）",
        "dir": "in"
      },
      {
        "chunk": "employ",
        "gloss": "施展、动用（把手段用出去）",
        "dir": "out"
      },
      {
        "chunk": "achieve",
        "gloss": "达成（把目的做成）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：需求与手段同向叠加，先有需求再出手"
      },
      {
        "word": "naturally",
        "judge": "钉范围：把自我美化限定为「自然而然」，排除刻意算计"
      }
    ],
    "reading": "我们 对 自己 施以自我美化手段，方向往内（把好评收给自己）。",
    "predict": "若出题，正确项必是「自我美化是人的本能需求」方向",
    "gist10": "自我美化是本能",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "自我美化是少数人后天学来的习惯",
        "by": "deep-seated need ＋ naturally（天生、深层，不是习得）"
      },
      {
        "type": "以偏概全",
        "text": "人会用上所有可能的自我美化手段",
        "by": "a number of（若干种，不是全部）"
      },
      {
        "type": "过度推断",
        "text": "只要自我感觉好就一定能达到目的",
        "by": "to achieve this（只说手段服务于目的，未保证成功）"
      }
    ]
  },
  "y2014-r2-p1-s3": {
    "clauses": [
      "主句：Social psychologists have amassed … and shown …",
      "宾语从句（what 引导，作 into 的宾语）：what they call the “above average effect”",
      "宾语从句：that 70% of us rate ourselves as above average",
      "省略并列：93% (rate ourselves as above average) in driving / 85% … at getting on well with others",
      "同位语（破折号后）：all obviously statistical impossibilities"
    ],
    "verbs": [
      {
        "chunk": "have amassed",
        "gloss": "积累（把研究一片片收进来）",
        "dir": "in"
      },
      {
        "chunk": "call",
        "gloss": "称作（命名判定）",
        "dir": "flat"
      },
      {
        "chunk": "rate … as",
        "gloss": "把……评为（给自己打高分）",
        "dir": "out"
      },
      {
        "chunk": "have shown",
        "gloss": "表明（把证据摆出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "取前舍后：两个名称指同一现象，重心落到学术味的 illusory superiority 上"
      },
      {
        "word": "for example",
        "judge": "钉范围：把结论限定在下面这组具体百分比上"
      },
      {
        "word": "and",
        "judge": "递进：amassed 与 shown 两个动作叠加，先攒证据再下判断"
      }
    ],
    "reading": "社会心理学家 对 大众自评 摆出数据，方向往外（把矛盾数据摊开）。",
    "predict": "若出题，正确项必是「自评普遍虚高、数据根本不成立」方向",
    "gist10": "自评数据自相矛盾",
    "traps": [
      {
        "type": "字面含义",
        "text": "above average effect 是说人人真的都在平均水平之上",
        "by": "all obviously statistical impossibilities（作者自己点明这不可能）"
      },
      {
        "type": "无中生有",
        "text": "心理学家认为这种效应毫无根据",
        "by": "have amassed oceans of research into（只是研究它，没说它无根据）"
      },
      {
        "type": "偷换概念",
        "text": "70% 的人在领导力上确实强于他人",
        "by": "rate ourselves as（是自己打分，不是实测）"
      }
    ]
  },
  "y2014-r2-p2-s1": {
    "clauses": [
      "并列主句一：We rose-tint our memories",
      "并列主句二：(we) put ourselves into self-affirming situations",
      "介词短语（方向状语）：into self-affirming situations"
    ],
    "verbs": [
      {
        "chunk": "rose-tint",
        "gloss": "染成玫瑰色（把记忆往好里改）",
        "dir": "in"
      },
      {
        "chunk": "put … into",
        "gloss": "把……放进（纳入某个场景）",
        "dir": "in"
      },
      {
        "chunk": "self-affirming",
        "gloss": "自我确认（把好评收进自我）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：两个动作叠加，改完记忆再挑场景"
      }
    ],
    "reading": "我们 对 记忆与自己 主动美化，方向往内（把好评收进自我）。",
    "predict": "若出题，正确项必是「人会主动美化记忆与处境」方向",
    "gist10": "美化记忆选好场景",
    "traps": [
      {
        "type": "过度推断",
        "text": "人会把自己的全部记忆改写一遍",
        "by": "rose-tint（只是上色，不是重写）"
      },
      {
        "type": "偷换概念",
        "text": "self-affirming situations 指别人当面夸奖自己的场合",
        "by": "put ourselves into（是自己主动进入，动作主体是 we）"
      },
      {
        "type": "正反颠倒",
        "text": "人更倾向于记住负面的经历",
        "by": "rose-tint（染成玫瑰色，是往好里记）"
      }
    ]
  },
  "y2014-r2-p2-s2": {
    "clauses": [
      "并列主句一：We become defensive",
      "时间状语从句（省略）：when (we are) criticised",
      "并列主句二：(we) apply negative stereotypes to others",
      "非谓语（不定式）：to boost our own esteem（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "become defensive",
        "gloss": "变得戒备（向内收紧、关上）",
        "dir": "in"
      },
      {
        "chunk": "criticised",
        "gloss": "被批评（批评从外压来）",
        "dir": "out"
      },
      {
        "chunk": "apply … to",
        "gloss": "把标签套到别人身上（往外甩）",
        "dir": "out"
      },
      {
        "chunk": "boost",
        "gloss": "抬高（把自尊垫高）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "when",
        "judge": "钉范围：只在「被批评」这个条件下才启动这套机制"
      },
      {
        "word": "and",
        "judge": "递进：戒备与贬人是一个连招，后一动是前一动的延伸"
      }
    ],
    "reading": "我们 对 批评者与他人 先戒备再贬低，方向往外（把负面标签甩给别人）。",
    "predict": "若出题，正确项必是「被批评就贬低他人以自保」方向",
    "gist10": "受批评就贬低他人",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "被批评时人们会先反省自己",
        "by": "become defensive（是戒备，不是反省）"
      },
      {
        "type": "偷换概念",
        "text": "贬低他人是为了把事实看清楚",
        "by": "to boost our own esteem（目的是抬高自尊，不是求真）"
      },
      {
        "type": "无中生有",
        "text": "这些负面标签专门针对熟人",
        "by": "to others（对象只写作他人，未限定熟人）"
      }
    ]
  },
  "y2014-r2-p2-s3": {
    "clauses": [
      "主句：We stalk around",
      "非谓语（现在分词）：thinking …（伴随状语）",
      "宾语从句：we’re hot stuff（作 thinking 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "stalk around",
        "gloss": "四处招摇地走（把自得显出来）",
        "dir": "out"
      },
      {
        "chunk": "thinking",
        "gloss": "自认为（把好评收给自己）",
        "dir": "in"
      },
      {
        "chunk": "are hot stuff",
        "gloss": "是大人物（自我判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "around",
        "judge": "钉范围：限定为四处走动、到处显摆的姿态"
      }
    ],
    "reading": "我们 对 自己 给出过高评价，方向往内（把「了不起」的判断收给自己）。",
    "predict": "若出题，正确项必是「人自我感觉过分良好」方向",
    "gist10": "自以为很了不起",
    "traps": [
      {
        "type": "字面含义",
        "text": "hot stuff 指身材火辣",
        "by": "stalk around（语境是昂首阔步的自得，与人品评价相关）"
      },
      {
        "type": "过度推断",
        "text": "作者认为这些人确实很优秀",
        "by": "thinking（只是他们自己这么想）"
      },
      {
        "type": "正反颠倒",
        "text": "作者赞赏这种自信",
        "by": "stalk around … hot stuff（口语化调侃，非褒扬）"
      }
    ]
  },
  "y2014-r2-p3-s1": {
    "clauses": [
      "主句：Nicholas Epley oversaw a key study",
      "介词短语（后置定语）：into self-enhancement and attractiveness"
    ],
    "verbs": [
      {
        "chunk": "oversaw",
        "gloss": "主持、全程把关（把人财物纳入掌控）",
        "dir": "in"
      },
      {
        "chunk": "a study into",
        "gloss": "针对某主题的研究（动作名词化）",
        "dir": "flat"
      },
      {
        "chunk": "self-enhancement",
        "gloss": "自我美化（把自己往上抬）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：self-enhancement 与 attractiveness 两个主题叠加，缺一不可"
      }
    ],
    "reading": "Epley 对 这项研究 负总责，方向往内（把研究纳入自己的把关之下）。",
    "predict": "若出题，正确项必是「该研究主题为自我美化与吸引力」方向",
    "gist10": "埃普利主持关键研究",
    "traps": [
      {
        "type": "无中生有",
        "text": "Epley 拥有心理学与行为科学双博士学位",
        "by": "Psychologist and behavioural scientist（只是两个头衔，未提学位）"
      },
      {
        "type": "偷换概念",
        "text": "这项研究只考察外貌吸引力",
        "by": "self-enhancement and attractiveness（两个主题并列）"
      },
      {
        "type": "过度推断",
        "text": "这是该领域唯一的关键研究",
        "by": "a key study（一项重要研究，非唯一）"
      }
    ]
  },
  "y2014-r2-p3-s2": {
    "clauses": [
      "主句：he asked them to identify an original photograph",
      "对比状语（rather than + 使役结构）：Rather than have people rate their beauty",
      "非谓语（过去分词）：compared with others（修饰 rate）",
      "非谓语（不定式）：to identify an original photograph（宾补）",
      "定语从句：that had been altered（修饰 versions）",
      "非谓语（不定式）：to appear more and less attractive（结果状语）"
    ],
    "verbs": [
      {
        "chunk": "asked",
        "gloss": "请、要求（把任务派出去）",
        "dir": "out"
      },
      {
        "chunk": "rate",
        "gloss": "打分（把评价给出去）",
        "dir": "out"
      },
      {
        "chunk": "identify",
        "gloss": "辨认出（把目标指出来）",
        "dir": "out"
      },
      {
        "chunk": "had been altered",
        "gloss": "被修图（把瑕疵收掉、往好看里调）",
        "dir": "in"
      },
      {
        "chunk": "appear",
        "gloss": "显得（呈现出的样子）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Rather than",
        "judge": "取前舍后：舍掉「直接打分」，取「从修图版里挑原图」"
      },
      {
        "word": "compared with",
        "judge": "比较基准：以他人为尺子来衡量自己的容貌"
      },
      {
        "word": "including",
        "judge": "钉范围：把候选照片限定在「含修图版」的这一组"
      }
    ],
    "reading": "Epley 对 受试者 布置了从修图版中挑原图的任务，方向往外（把任务派给被试）。",
    "predict": "若出题，正确项必是「用辨别原图替代直接打分」方向",
    "gist10": "让人从修图里挑原图",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "研究只让被试给自己的容貌打分",
        "by": "Rather than have people simply rate（恰恰否定了这个做法）"
      },
      {
        "type": "偷换概念",
        "text": "被试要从别人的照片里挑出自己的",
        "by": "an original photograph of themselves（挑的是自己的原图）"
      },
      {
        "type": "字面含义",
        "text": "lineup 指排队等候",
        "by": "a lineup including versions（指一组供辨认的照片）"
      }
    ]
  },
  "y2014-r2-p3-s3": {
    "clauses": [
      "主句：Visual recognition is an automatic psychological process",
      "插入句（主谓倒装）：reads the study",
      "非谓语（现在分词）：occurring rapidly and intuitively（后置定语）",
      "介词短语（伴随状语）：with little or no apparent conscious deliberation"
    ],
    "verbs": [
      {
        "chunk": "reads",
        "gloss": "写道（引述判定）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（定性归类）",
        "dir": "flat"
      },
      {
        "chunk": "occurring",
        "gloss": "发生（过程自行展开）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "递进：little or no 把否定推到「连一点点都没有」"
      },
      {
        "word": "with",
        "judge": "钉范围：把「自动」限定在意识几乎不参与这一条件下"
      }
    ],
    "reading": "研究 对 视觉识别 作出定性：自动、迅速、直觉，方向中性（只描述机制）。",
    "predict": "若出题，正确项必是「识别是自动直觉反应」方向",
    "gist10": "识别是自动直觉过程",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "视觉识别需要深思熟虑才准确",
        "by": "with little or no apparent conscious deliberation"
      },
      {
        "type": "偷换概念",
        "text": "视觉识别是后天训练出来的判断",
        "by": "an automatic psychological process（自动的心理过程）"
      },
      {
        "type": "过度推断",
        "text": "视觉识别完全不受意识影响",
        "by": "little or no apparent（留有余地，不是绝对为零）"
      }
    ]
  },
  "y2014-r2-p3-s4": {
    "clauses": [
      "主句：they genuinely believed (that) …",
      "条件状语从句：If the subjects quickly chose a falsely flattering image",
      "定语从句（插入）：which most did",
      "宾语从句：it was really how they looked",
      "表语从句：how they looked"
    ],
    "verbs": [
      {
        "chunk": "chose",
        "gloss": "选出（把照片挑出来）",
        "dir": "out"
      },
      {
        "chunk": "flattering",
        "gloss": "美化（把脸往好看里修）",
        "dir": "in"
      },
      {
        "chunk": "believed",
        "gloss": "相信（主观认定）",
        "dir": "flat"
      },
      {
        "chunk": "looked",
        "gloss": "看起来（呈现的样子）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "if",
        "judge": "钉范围：只在「迅速选中美化版」的前提下才成立"
      },
      {
        "word": "really",
        "judge": "递进：把「相信」加码到「真的就是这么看自己」"
      }
    ],
    "reading": "受试者 对 自己的照片 选出美化版并真心相信，方向往内（把美化版认作自己）。",
    "predict": "若出题，正确项必是「被试真信美化版就是自己」方向",
    "gist10": "选美化版还当真",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "选美化版的人其实清楚那不是自己",
        "by": "genuinely believed（真心相信）"
      },
      {
        "type": "以偏概全",
        "text": "所有受试者都选了美化版",
        "by": "which most did（多数，不是全部）"
      },
      {
        "type": "过度推断",
        "text": "选美化版说明被试虚荣",
        "by": "If … quickly chose（只讲选择与相信，未作品格评判）"
      }
    ]
  },
  "y2014-r2-p4-s1": {
    "clauses": [
      "主句：Epley found no significant gender difference",
      "介词短语（后置定语）：in responses"
    ],
    "verbs": [
      {
        "chunk": "found",
        "gloss": "查出、发现（把结果找出来）",
        "dir": "out"
      },
      {
        "chunk": "found no … difference",
        "gloss": "未发现差异（否定掉差异的存在）",
        "dir": "flat"
      },
      {
        "chunk": "in responses",
        "gloss": "在反应上（受试者如何反应的动词性名词）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "no",
        "judge": "钉范围：把结论钉死在「无显著差异」，不许读成「差异不大」"
      }
    ],
    "reading": "Epley 对 男女受试者的反应 作比对，未发现差异，方向中性。",
    "predict": "若出题，正确项必是「男女反应无显著差别」方向",
    "gist10": "男女反应没有差异",
    "traps": [
      {
        "type": "过度推断",
        "text": "男女在自我美化上完全一样",
        "by": "no significant difference（无显著差异不等于完全一致）"
      },
      {
        "type": "正反颠倒",
        "text": "研究发现性别差异十分显著",
        "by": "no significant（否定词直接否掉差异）"
      },
      {
        "type": "偷换概念",
        "text": "Epley 研究的是男女的审美差异",
        "by": "in responses（比的是反应，不是审美）"
      }
    ]
  },
  "y2014-r2-p4-s2": {
    "clauses": [
      "主句（部分倒装）：Nor was there any evidence",
      "同位语从句：that those … were doing so",
      "定语从句：who self-enhanced the most",
      "定语从句：who thought the most positively doctored pictures were real",
      "非谓语（不定式）：to make up for profound insecurities（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "was",
        "gloss": "存在（有/没有）",
        "dir": "flat"
      },
      {
        "chunk": "self-enhanced",
        "gloss": "自我美化（把自己往上抬）",
        "dir": "in"
      },
      {
        "chunk": "thought",
        "gloss": "认为（主观认定）",
        "dir": "flat"
      },
      {
        "chunk": "were doing so",
        "gloss": "这么做（指自我美化）",
        "dir": "in"
      },
      {
        "chunk": "make up for",
        "gloss": "弥补（把缺口补上）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Nor",
        "judge": "递进：在上句否定之上再加一层否定，两处都查无证据"
      },
      {
        "word": "that is",
        "judge": "钉范围：把 those 精确锁定为「把修图版当真的参与者」"
      }
    ],
    "reading": "研究 对 高自夸者 排除了「补偿不安全感」这一解释，方向中性偏正（为自夸者辩护）。",
    "predict": "若出题，正确项必是「自夸并非源于不安全感」方向",
    "gist10": "自夸不为补不安全感",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "自夸最多的人最缺乏安全感",
        "by": "Nor was there any evidence … to make up for profound insecurities（恰恰否定）"
      },
      {
        "type": "偷换概念",
        "text": "这些人修图是为了骗别人",
        "by": "thought … were real（他们自己当真，不是骗人）"
      },
      {
        "type": "无中生有",
        "text": "高自夸者普遍存在心理问题",
        "by": "any evidence（原句是「一个证据都没有」，错项凭空加上心理问题）"
      }
    ]
  },
  "y2014-r2-p4-s3": {
    "clauses": [
      "主句：those directly corresponded with those",
      "定语从句一：who thought that the images were real",
      "宾语从句：that the images higher up the attractiveness scale were real",
      "定语从句二：who showed other markers for having higher self-esteem",
      "非谓语（动名词）：having higher self-esteem（作 for 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "thought",
        "gloss": "认为（主观认定）",
        "dir": "flat"
      },
      {
        "chunk": "were (real)",
        "gloss": "是真实的（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "corresponded with",
        "gloss": "与……吻合（两批人重合）",
        "dir": "flat"
      },
      {
        "chunk": "showed",
        "gloss": "表现出（把迹象露出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "In fact",
        "judge": "取前舍后：前句是排除，重心落到这句的正面结论"
      },
      {
        "word": "higher up",
        "judge": "比较基准：以吸引力等级为尺子，比出「更高那一档」"
      }
    ],
    "reading": "把美化版当真的人 与 高自尊者 完全重合，方向往外（把迹象显露出来）。",
    "predict": "若出题，正确项必是「自尊越高越相信自己的吸引力」方向",
    "gist10": "自夸者自尊更高",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "自尊高的人反而低估自己的外貌",
        "by": "thought the images … were real（把美化版当真，是往上估）"
      },
      {
        "type": "偷换概念",
        "text": "corresponded with 指与对方通信联系",
        "by": "directly corresponded with（指两批人重合，非通信）"
      },
      {
        "type": "过度推断",
        "text": "自尊高就必然自夸",
        "by": "directly corresponded（只说重合，未讲因果）"
      }
    ]
  },
  "y2014-r2-p4-s4": {
    "clauses": [
      "主句：I don’t think …",
      "宾语从句：the findings are any evidence of personal delusion",
      "定语从句：that we have",
      "引述插入句（主谓倒装）：says Epley"
    ],
    "verbs": [
      {
        "chunk": "don’t think",
        "gloss": "认为不（否定前移的判断）",
        "dir": "flat"
      },
      {
        "chunk": "are (any evidence)",
        "gloss": "构成（证据）",
        "dir": "flat"
      },
      {
        "chunk": "have",
        "gloss": "拥有（手上现有）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "说（把结论讲出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "any",
        "judge": "钉范围：在否定句中把「证据」一路否到底，一点余地不留"
      }
    ],
    "reading": "Epley 对 「个人妄想」这一定性 予以否认，方向往外（把否认公开说出来）。",
    "predict": "若出题，正确项必是「研究结果不足以证明妄想」方向",
    "gist10": "这不是个人妄想",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Epley 认为研究证明被试处于妄想",
        "by": "don’t think … are any evidence（是否认，不是证实）"
      },
      {
        "type": "字面含义",
        "text": "I don’t think 译成「我不思考」",
        "by": "don’t think（否定前移，否定的是后面从句）"
      },
      {
        "type": "无中生有",
        "text": "Epley 认为被试都在撒谎",
        "by": "any evidence of personal delusion（只否定妄想，未提撒谎）"
      }
    ]
  },
  "y2014-r2-p4-s5": {
    "clauses": [
      "主句：It’s a reflection",
      "介词短语（修饰 reflection）：of people … thinking well of themselves",
      "非谓语（动名词复合结构）：people thinking well of themselves"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "a reflection of",
        "gloss": "反映出（把内在态度映出来）",
        "dir": "out"
      },
      {
        "chunk": "thinking well of",
        "gloss": "看好、评价高（向内肯定自我）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "simply",
        "judge": "钉范围：把这件事限定为「只不过如此」，排除病态解读"
      }
    ],
    "reading": "这一现象 对 人们的心态 只作一种解释：普遍看好自己，方向往内。",
    "predict": "若出题，正确项必是「只是正常的自我好感」方向",
    "gist10": "只是普遍看好自己",
    "traps": [
      {
        "type": "过度推断",
        "text": "这说明所有人都在自欺",
        "by": "generally thinking well of（只是看好，不是欺骗）"
      },
      {
        "type": "偷换概念",
        "text": "reflection 指照片里的倒影",
        "by": "a reflection of people thinking（指反映，非光学倒影）"
      },
      {
        "type": "无中生有",
        "text": "这种心态会带来明显负面后果",
        "by": "simply（只作中性解释，未谈后果）"
      }
    ]
  },
  "y2014-r2-p4-s6": {
    "clauses": [
      "主句：you won’t be self-enhancing",
      "条件状语从句：If you are depressed"
    ],
    "verbs": [
      {
        "chunk": "are depressed",
        "gloss": "处于抑郁状态",
        "dir": "flat"
      },
      {
        "chunk": "won’t be",
        "gloss": "不会是（否定判断）",
        "dir": "flat"
      },
      {
        "chunk": "self-enhancing",
        "gloss": "自我美化（把自己往上抬）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "if",
        "judge": "钉范围：只在「情绪低落」这个前提下，自我美化才不发生"
      }
    ],
    "reading": "抑郁状态 对 自我美化 起阻断作用，方向反（自我抬高被掐断）。",
    "predict": "若出题，正确项必是「情绪低落者不自我美化」方向",
    "gist10": "抑郁者不自我美化",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "抑郁的人更爱美化自己",
        "by": "won’t be self-enhancing（是否定）"
      },
      {
        "type": "过度推断",
        "text": "只要不抑郁就一定会自夸",
        "by": "If you are depressed（单向条件，不能反推）"
      },
      {
        "type": "答非所问",
        "text": "本句在讲抑郁的治疗办法",
        "by": "self-enhancing（讲的是自我美化，不是治疗）"
      }
    ]
  },
  "y2014-r2-p5-s1": {
    "clauses": [
      "主句：it makes sense",
      "非谓语（现在分词）：Knowing the results of Epley’s study（原因状语）",
      "主语从句：that many people hate photographs of themselves viscerally",
      "并列分句（破折号后）：they don’t even recognise the person as themselves"
    ],
    "verbs": [
      {
        "chunk": "Knowing",
        "gloss": "了解、掌握（把结论收进认知）",
        "dir": "in"
      },
      {
        "chunk": "makes sense",
        "gloss": "说得通（判断成立）",
        "dir": "flat"
      },
      {
        "chunk": "hate",
        "gloss": "厌恶（把人往外推）",
        "dir": "out"
      },
      {
        "chunk": "recognise … as",
        "gloss": "把……认作（身份判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "on one level",
        "judge": "钉范围：把解释限定在「某一个层面」，不排除其他原因"
      },
      {
        "word": "even",
        "judge": "递进：从「讨厌」加码到「连认都不认」"
      }
    ],
    "reading": "研究结果 对 「讨厌自己照片」这一现象 给出解释：人不认那张脸，方向往外（把照片里的自己推出去）。",
    "predict": "若出题，正确项必是「人不认照片里的自己，故厌恶照片」方向",
    "gist10": "不认照片里的是自己",
    "traps": [
      {
        "type": "字面含义",
        "text": "viscerally 指生理上的内脏反应",
        "by": "hate photographs … viscerally（指发自本能地厌恶）"
      },
      {
        "type": "正反颠倒",
        "text": "人喜欢自己的照片，因为那更真实",
        "by": "don’t even recognise … as themselves（连认都不认）"
      },
      {
        "type": "偷换概念",
        "text": "人们讨厌的是照片的画质",
        "by": "the person in the picture（讨厌的是照片里的人）"
      }
    ]
  },
  "y2014-r2-p5-s2": {
    "clauses": [
      "主句：Facebook is a self-enhancer’s paradise",
      "定语从句：where people can share only the most flattering photos",
      "同位语：the cream of their wit, style, beauty, intellect and lifestyles"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（定性判断）",
        "dir": "flat"
      },
      {
        "chunk": "can share",
        "gloss": "可以分享、晒出（往外推）",
        "dir": "out"
      },
      {
        "chunk": "share only",
        "gloss": "只挑最好的晒（把其余收起来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "therefore",
        "judge": "取前舍后：原因在前文已足，重心落在「所以是天堂」这个结论上"
      },
      {
        "word": "only",
        "judge": "钉范围：可分享的只剩「最上镜」这一档"
      }
    ],
    "reading": "Facebook 对 用户 提供了只晒精华的舞台，方向往外（把最好的部分推出去）。",
    "predict": "若出题，正确项必是「平台让人只展示最好一面」方向",
    "gist10": "只晒最好的自己",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Facebook 让人不得不暴露自己的缺点",
        "by": "share only the most flattering photos（只晒最好，不晒缺点）"
      },
      {
        "type": "以偏概全",
        "text": "所有人在 Facebook 上都不诚实",
        "by": "the most flattering（只说挑选，下句明确否认不诚实）"
      },
      {
        "type": "偷换概念",
        "text": "the cream 指奶油色的滤镜",
        "by": "the cream of their wit, style, beauty（指精华，非色彩）"
      }
    ]
  },
  "y2014-r2-p5-s3": {
    "clauses": [
      "主句：It’s not that …",
      "表语从句一：that people’s profiles are dishonest",
      "引述插入句（主谓倒装）：says Catalina Toma",
      "表语从句二：but (that) they portray an idealised version of themselves"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判断）",
        "dir": "flat"
      },
      {
        "chunk": "are dishonest",
        "gloss": "不诚实（被否定的定性）",
        "dir": "flat"
      },
      {
        "chunk": "portray",
        "gloss": "呈现（把理想版推出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "not … but",
        "judge": "取前舍后：舍掉「不诚实」的指控，取「呈现理想化自我」这个真判断"
      },
      {
        "word": "of themselves",
        "judge": "钉范围：理想化的对象限定为「他们自己」"
      }
    ],
    "reading": "研究者 对 用户资料 作出辩护：不算撒谎，只是呈现理想版，方向往外（把理想形象呈现出去）。",
    "predict": "若出题，正确项必是「资料不是撒谎而是理想化」方向",
    "gist10": "不是撒谎是理想化",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Toma 认为个人资料就是不诚实",
        "by": "It’s not that … dishonest（明确否定）"
      },
      {
        "type": "字面含义",
        "text": "portray 指给人画肖像",
        "by": "portray an idealised version（指呈现，非绘画）"
      },
      {
        "type": "过度推断",
        "text": "理想化等于完全虚构",
        "by": "an idealised version（理想化，不是凭空编造）"
      }
    ]
  }
};

window.KAOYAN_VERB_2014.reading3 = {
  "y2014-r3-p1-s1": {
    "clauses": [
      "主句一：The concept is at least as old as the industrial revolution",
      "主句二（but 并列）：this phenomenon tends to be most acutely felt",
      "非谓语（不定式）：to be felt（tends 后接不定式，此处为被动式）",
      "介词短语：(during economic downturns and fragile recoveries) 作时间状语"
    ],
    "verbs": [
      {
        "chunk": "is at least as old as",
        "gloss": "与……同样古老（判定），方向中性",
        "dir": "flat"
      },
      {
        "chunk": "tends to",
        "gloss": "往往、倾向于（趋势，非必然）",
        "dir": "flat"
      },
      {
        "chunk": "be most acutely felt",
        "gloss": "被最尖锐地感受到（痛感压到人身上）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：「古老」只是铺垫，痛感随周期放大才是重点"
      },
      {
        "word": "at least",
        "judge": "钉范围：给「古老」定下限，不排除更早"
      },
      {
        "word": "during",
        "judge": "钉范围：把痛感锁在经济下行与弱复苏期间"
      }
    ],
    "reading": "经济周期 对 人 放大机器替代的痛感，方向往外（压力甩给劳动者）",
    "predict": "若出题，正确项必是「衰退期让机器威胁更凸显」方向",
    "gist10": "衰退期痛感最强",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "经济下行会缓和人与机器的竞争",
        "by": "most acutely felt（越下行越尖锐）"
      },
      {
        "type": "偷换概念",
        "text": "人机之争只存在于工业革命时期",
        "by": "at least as old as（只是同样古老，不是只存在于那时）"
      },
      {
        "type": "过度推断",
        "text": "每次衰退都必然造成大规模失业",
        "by": "tends to be（倾向，不是必然）"
      }
    ]
  },
  "y2014-r3-p1-s2": {
    "clauses": [
      "主句：it would be a mistake（it 为形式主语）",
      "非谓语（不定式）：to think …（真正主语）",
      "宾语从句（省略 that）：we are right now simply experiencing the painful side",
      "介词短语：(of a boom and bust cycle) 修饰 the painful side"
    ],
    "verbs": [
      {
        "chunk": "would be",
        "gloss": "会是（委婉判断，非事实陈述）",
        "dir": "flat"
      },
      {
        "chunk": "to think",
        "gloss": "认为、下判断",
        "dir": "flat"
      },
      {
        "chunk": "are experiencing",
        "gloss": "正在经历",
        "dir": "flat"
      },
      {
        "chunk": "simply experiencing",
        "gloss": "仅仅是经历（把范围收窄）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "And yet",
        "judge": "取前舍后：上句说痛感强，本句否定「只是周期」的解释"
      },
      {
        "word": "simply",
        "judge": "钉范围：把现象限定为「仅仅是」，正是被否定的对象"
      },
      {
        "word": "right now",
        "judge": "钉范围：只判当下，不外推到整个周期"
      }
    ],
    "reading": "作者 对「这只是周期阵痛」的说法 予以否定，方向反（否定简化解释）",
    "predict": "若出题，正确项必是「当前情况超出普通周期」方向",
    "gist10": "这不是普通周期低谷",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为当前只是周期性的阵痛",
        "by": "it would be a mistake to think"
      },
      {
        "type": "无中生有",
        "text": "作者预言新一轮繁荣马上到来",
        "by": "a mistake to think（只否定旧解释，未提繁荣）"
      },
      {
        "type": "过度推断",
        "text": "作者断言经济周期规律已彻底失效",
        "by": "right now（只限当下，未否定整个周期）"
      }
    ]
  },
  "y2014-r3-p1-s3": {
    "clauses": [
      "主句：Certain jobs have gone away",
      "状语：for good（固定短语，等于 forever）",
      "非谓语（过去分词）：outmoded by machines（结果状语）",
      "介词短语：(by machines) 引出施动者"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "已经（完成体，强调结果不可逆）",
        "dir": "flat"
      },
      {
        "chunk": "gone away",
        "gloss": "消失、退场",
        "dir": "out"
      },
      {
        "chunk": "outmoded",
        "gloss": "使过时、淘汰出局",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "for good",
        "judge": "钉范围：把「消失」锁定为永久，不留回潮余地"
      }
    ],
    "reading": "机器 对 某些岗位 完成淘汰，方向往外（岗位被挤出市场）",
    "predict": "若出题，正确项必是「部分岗位已永久消失」方向",
    "gist10": "部分岗位永久消失",
    "traps": [
      {
        "type": "字面含义",
        "text": "岗位只是暂时离开，还会回来",
        "by": "for good（永久，不是暂时）"
      },
      {
        "type": "偷换概念",
        "text": "是工人自己放弃了这些岗位",
        "by": "outmoded by machines（施动者是机器）"
      },
      {
        "type": "以偏概全",
        "text": "所有岗位都已被机器取代",
        "by": "Certain jobs（只说某些）"
      }
    ]
  },
  "y2014-r3-p1-s4": {
    "clauses": [
      "原因状语从句：Since technology has such an insatiable appetite",
      "非谓语（动名词）：eating up human jobs（介词 for 的宾语）",
      "主句：this phenomenon will continue to restructure our economy",
      "非谓语（不定式）：to restructure our economy（continue 的宾语）",
      "定语从句（省略关系词）：we cannot immediately foresee"
    ],
    "verbs": [
      {
        "chunk": "has an insatiable appetite",
        "gloss": "有贪得无厌的胃口（想把岗位吞进来）",
        "dir": "in"
      },
      {
        "chunk": "eating up",
        "gloss": "吞噬、吃掉",
        "dir": "in"
      },
      {
        "chunk": "will continue",
        "gloss": "将会继续（趋势延续）",
        "dir": "flat"
      },
      {
        "chunk": "restructure",
        "gloss": "重塑、改造",
        "dir": "flat"
      },
      {
        "chunk": "cannot foresee",
        "gloss": "无法预见（认知受限）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Since",
        "judge": "因果：技术胃口是因，经济被重塑是果"
      },
      {
        "word": "such",
        "judge": "钉范围：把胃口限定在「大到无法满足」这一程度"
      },
      {
        "word": "immediately",
        "judge": "钉范围：只否定「立刻」预见，不否定最终能看懂"
      }
    ],
    "reading": "技术 对 人类岗位 持续吞噬并重塑经济，方向往内（岗位被收进机器）",
    "predict": "若出题，正确项必是「技术将持续吞掉岗位且后果难测」方向",
    "gist10": "技术吞岗位难预料",
    "traps": [
      {
        "type": "偷换概念",
        "text": "技术是有意削减企业用工成本",
        "by": "appetite（胃口是比喻，未提成本动机）"
      },
      {
        "type": "过度推断",
        "text": "人类岗位很快会被吃光",
        "by": "will continue（只说持续，未说吃光）"
      },
      {
        "type": "字面含义",
        "text": "技术真的要「吃饭」",
        "by": "insatiable appetite（比喻：需求量极大）"
      }
    ]
  },
  "y2014-r3-p2-s1": {
    "clauses": [
      "时间状语从句：When there is rapid improvement in the price and performance of technology",
      "主句：jobs suddenly become threatened",
      "定语从句：that were once thought to be immune from automation",
      "非谓语（不定式）：to be immune（作主语补足语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "存在（there be 句型）",
        "dir": "flat"
      },
      {
        "chunk": "were once thought",
        "gloss": "曾被认为（旁人的判断）",
        "dir": "flat"
      },
      {
        "chunk": "to be immune",
        "gloss": "免疫、不受影响（把威胁挡在外面）",
        "dir": "in"
      },
      {
        "chunk": "become threatened",
        "gloss": "受到威胁（威胁压到岗位上）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "When",
        "judge": "钉范围：把结论限定在技术快速进步的条件下"
      },
      {
        "word": "once",
        "judge": "钉范围：只描述「曾经」的认知，与当下的反转对照"
      },
      {
        "word": "suddenly",
        "judge": "取前舍后：前为「曾免疫」，后为「骤然受威胁」，重心在后的反转"
      }
    ],
    "reading": "技术进步 对 岗位 形成压制，方向反（原本免疫的岗位被攻破）",
    "predict": "若出题，正确项必是「技术使更多岗位受威胁」方向",
    "gist10": "免疫岗位也受威胁",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "自动化对这些岗位毫无影响",
        "by": "become threatened"
      },
      {
        "type": "偷换概念",
        "text": "是岗位价格上涨带来了威胁",
        "by": "improvement in the price（价格是改善，不是上涨）"
      },
      {
        "type": "以偏概全",
        "text": "所有岗位都已被机器取代",
        "by": "become threatened（受威胁，不是已被取代）"
      }
    ]
  },
  "y2014-r3-p2-s2": {
    "clauses": [
      "主句：This argument has attracted a lot of attention",
      "介词短语：(via the success of the book) 作方式状语",
      "同位语：Race Against the Machine（说明书名）",
      "定语从句：who both hail from MIT’s Center for Digital Business"
    ],
    "verbs": [
      {
        "chunk": "has attracted",
        "gloss": "吸引了（把注意力吸过来）",
        "dir": "in"
      },
      {
        "chunk": "has",
        "gloss": "已经（完成体，强调热度延续至今）",
        "dir": "flat"
      },
      {
        "chunk": "both hail from",
        "gloss": "均来自、隶属（同出一处）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "via",
        "judge": "钉范围：走红的途径被限定为这本书的成功"
      },
      {
        "word": "both",
        "judge": "递进：强调两位作者同属一个机构，不是一人"
      }
    ],
    "reading": "畅销书 对 该论点 起到放大作用，方向中性（借书走红，非靠论证）",
    "predict": "若出题，正确项必是「该观点因一本书而广受关注」方向",
    "gist10": "观点借畅销书走红",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这本书由麻省理工数字商务中心出版",
        "by": "hail from（只是作者任职于此）"
      },
      {
        "type": "无中生有",
        "text": "这本书登上了销量榜首",
        "by": "the success（只说成功，未提排名）"
      },
      {
        "type": "答非所问",
        "text": "该书主张机器终将彻底胜利",
        "by": "attracted a lot of attention（只讲关注度，未讲结论）"
      }
    ]
  },
  "y2014-r3-p3-s1": {
    "clauses": [
      "主句：This is a powerful argument",
      "并列表语：and a scary one（承前省略 is）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（系表判断）",
        "dir": "flat"
      },
      {
        "chunk": "is a powerful argument",
        "gloss": "是个有力论点（给出正面评价）",
        "dir": "out"
      },
      {
        "chunk": "(is) a scary one",
        "gloss": "是个可怕的论点（给出警示评价）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：褒与贬两个评价叠在同一论点上，分量加码"
      }
    ],
    "reading": "作者 对 该论点 给出「有力但可怕」的双重评价，方向中性（褒贬并列，尚未表态）",
    "predict": "若出题，正确项必是「论点有说服力却令人不安」方向",
    "gist10": "论点有力却可怕",
    "traps": [
      {
        "type": "过度推断",
        "text": "作者因此完全否定了这个论点",
        "by": "powerful（先肯定其力量）"
      },
      {
        "type": "偷换概念",
        "text": "可怕的是作者自己提出的观点",
        "by": "a scary one（指同一个 argument）"
      },
      {
        "type": "无中生有",
        "text": "作者在本句已给出反驳证据",
        "by": "and a scary one（止于评价，未举证）"
      }
    ]
  },
  "y2014-r3-p3-s2": {
    "clauses": [
      "主句：John Hagel says …",
      "同位语：author of The Power of Pull and other books",
      "宾语从句（省略 that）：Brynjolfsson and McAfee miss the reason",
      "定语从句：why these jobs are so vulnerable to technology",
      "介词短语：(in the first place) 作状语"
    ],
    "verbs": [
      {
        "chunk": "says",
        "gloss": "说、主张（抛出判断）",
        "dir": "out"
      },
      {
        "chunk": "miss",
        "gloss": "没抓住、漏掉（判断落空）",
        "dir": "flat"
      },
      {
        "chunk": "are so vulnerable",
        "gloss": "如此脆弱（防线朝技术敞开）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "And yet",
        "judge": "取前舍后：前面「有力」是让步，真正立场是后面「归因错了」"
      },
      {
        "word": "in the first place",
        "judge": "钉范围：把追问推到最初的原因，而非表面现象"
      },
      {
        "word": "so",
        "judge": "钉范围：限定脆弱程度，指向「如此」易受冲击"
      }
    ],
    "reading": "哈格尔 对 两位作者 提出反驳，方向反（指出其归因失准）",
    "predict": "若出题，正确项必是「两位作者没找到岗位脆弱的真正原因」方向",
    "gist10": "哈格尔指其未中要害",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "哈格尔赞同该书的归因",
        "by": "And yet … miss the reason"
      },
      {
        "type": "偷换概念",
        "text": "哈格尔是《与机器赛跑》的作者",
        "by": "author of The Power of Pull（他著的是另一本书）"
      },
      {
        "type": "过度推断",
        "text": "哈格尔认为技术对岗位毫无影响",
        "by": "miss the reason（只说原因找错，未否认影响）"
      }
    ]
  },
  "y2014-r3-p4-s1": {
    "clauses": [
      "主句：Hagel says …",
      "宾语从句（省略 that）：we have designed jobs in the U.S.",
      "定语从句一：that tend to be “tightly scripted” and “highly standardized” ones",
      "定语从句二：that leave no room for “individual initiative or creativity”",
      "非谓语（过去分词作形容词）：scripted / standardized（作表语）"
    ],
    "verbs": [
      {
        "chunk": "says",
        "gloss": "说、指出",
        "dir": "out"
      },
      {
        "chunk": "have designed",
        "gloss": "设计出（把岗位造成这个样子）",
        "dir": "out"
      },
      {
        "chunk": "tend to be",
        "gloss": "往往是（倾向判断）",
        "dir": "flat"
      },
      {
        "chunk": "leave no room",
        "gloss": "不留余地（把空间封死）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个标签同级，共同界定这类岗位"
      },
      {
        "word": "no",
        "judge": "钉范围：以全否定把发挥空间彻底封死"
      },
      {
        "word": "in the U.S.",
        "judge": "钉范围：把结论限定在美国"
      }
    ],
    "reading": "美国雇主 对 岗位 设计成固定流程，方向往内（收窄人的发挥空间）",
    "predict": "若出题，正确项必是「美国岗位被设计得压制创造性」方向",
    "gist10": "岗位死板压制创造",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "美国岗位鼓励个人创新",
        "by": "leave no room for … creativity"
      },
      {
        "type": "偷换概念",
        "text": "哈格尔把岗位消失归咎于技术",
        "by": "we have designed jobs（归因于设计）"
      },
      {
        "type": "以偏概全",
        "text": "所有美国岗位都毫无创造性",
        "by": "tend to be（倾向，非全部）"
      }
    ]
  },
  "y2014-r3-p4-s2": {
    "clauses": [
      "主句：these are the types of jobs",
      "状语：(In short)",
      "定语从句：that machines can perform much better at than human beings",
      "比较结构：much better … than human beings"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（归类判断）",
        "dir": "flat"
      },
      {
        "chunk": "can perform",
        "gloss": "能执行、能干",
        "dir": "flat"
      },
      {
        "chunk": "perform much better at",
        "gloss": "在……上做得更好（把活儿接到机器这边）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In short",
        "judge": "钉范围：把上文描述压缩成一句概括，不新增信息"
      },
      {
        "word": "much better than",
        "judge": "比较基准：以人为参照，机器更优"
      }
    ],
    "reading": "机器 对 这类岗位 干得比人更好，方向往内（活儿被机器接手）",
    "predict": "若出题，正确项必是「这类岗位更适合机器」方向",
    "gist10": "这类岗位机器更擅长",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这类岗位最需要人的创造力",
        "by": "perform much better at than human beings"
      },
      {
        "type": "偷换概念",
        "text": "机器能胜任所有岗位",
        "by": "the types of jobs（只指这一类）"
      },
      {
        "type": "无中生有",
        "text": "机器比人更便宜",
        "by": "much better at（只比表现，未比成本）"
      }
    ]
  },
  "y2014-r3-p4-s3": {
    "clauses": [
      "主句：That is how …",
      "表语从句：we have put a giant target sign on the backs of American workers",
      "引述分句：Hagel says（后置插入）",
      "介词短语：(on the backs of American workers) 作处所状语"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判断）",
        "dir": "flat"
      },
      {
        "chunk": "have put",
        "gloss": "贴、放（把靶标甩到工人背上）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "说（转述他人观点）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "how",
        "judge": "钉范围：限定「以什么方式」，把结论落在方式上"
      }
    ],
    "reading": "岗位设计 对 美国工人 贴上靶标，方向往外（把工人暴露给机器）",
    "predict": "若出题，正确项必是「现有岗位设计使工人易被替代」方向",
    "gist10": "岗位设计给工人贴靶",
    "traps": [
      {
        "type": "字面含义",
        "text": "工人背上真的贴了靶子",
        "by": "target sign（比喻：成为被瞄准的对象）"
      },
      {
        "type": "偷换概念",
        "text": "靶子是机器给工人贴的",
        "by": "we have put（施动者是我们）"
      },
      {
        "type": "过度推断",
        "text": "美国工人已全部被机器取代",
        "by": "have put a sign（只是暴露风险，未说已替代）"
      }
    ]
  },
  "y2014-r3-p5-s1": {
    "clauses": [
      "主句：It’s time to reinvent the formula（it 为形式主语）",
      "非谓语（不定式）：to reinvent the formula（真正主语）",
      "介词宾语从句：how work is conducted",
      "原因状语从句：since we are still relying on a very 20th century notion of work",
      "引述分句：Hagel says"
    ],
    "verbs": [
      {
        "chunk": "is (time)",
        "gloss": "是（到时候了，含虚拟意味）",
        "dir": "flat"
      },
      {
        "chunk": "to reinvent",
        "gloss": "重新发明、推倒重来",
        "dir": "out"
      },
      {
        "chunk": "are still relying on",
        "gloss": "仍然依赖（抱住旧观念不放）",
        "dir": "in"
      },
      {
        "chunk": "is conducted",
        "gloss": "被开展、被执行（被动，无施动方向）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "since",
        "judge": "因果：旧观念仍在是因，重设公式是果"
      },
      {
        "word": "still",
        "judge": "钉范围：强调「至今仍然」，加重对现状的批评"
      }
    ],
    "reading": "哈格尔 对 工作公式 主张推倒重设，方向往外（换掉旧公式）",
    "predict": "若出题，正确项必是「旧工作观过时须重设」方向",
    "gist10": "旧工作观该换了",
    "traps": [
      {
        "type": "偷换概念",
        "text": "需要重设的是生产技术",
        "by": "the formula for how work is conducted（指工作方式）"
      },
      {
        "type": "正反颠倒",
        "text": "20 世纪的工作观依然适用",
        "by": "still relying（是被批评的现状）"
      },
      {
        "type": "过度推断",
        "text": "所有企业都已抛弃旧观念",
        "by": "still（说明现状尚未改变）"
      }
    ]
  },
  "y2014-r3-p5-s2": {
    "clauses": [
      "主句：we need people",
      "状语：(In our rapidly changing economy)",
      "定语从句：who can take initiative and exercise their imagination",
      "非谓语（不定式）：to respond to unexpected events（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（要把这样的人收进来）",
        "dir": "in"
      },
      {
        "chunk": "can take initiative",
        "gloss": "能主动出手",
        "dir": "out"
      },
      {
        "chunk": "exercise their imagination",
        "gloss": "发挥想象力（把想法使出来）",
        "dir": "out"
      },
      {
        "chunk": "to respond to",
        "gloss": "去应对（接住外部事件）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "more than ever",
        "judge": "比较基准：与以往任何时期比，需求更强"
      },
      {
        "word": "and",
        "judge": "并列：主动性与想象力属同一类能力"
      },
      {
        "word": "In",
        "judge": "钉范围：把判断限定在当前的经济环境"
      }
    ],
    "reading": "企业 对 员工 空前需要其主动性与想象力，方向往内（把人及其能力收进组织）",
    "predict": "若出题，正确项必是「工作需要人的主动应变」方向",
    "gist10": "空前需要人的主动性",
    "traps": [
      {
        "type": "偷换概念",
        "text": "企业更需要能干的机器",
        "by": "need people"
      },
      {
        "type": "以偏概全",
        "text": "所有员工都能应对意外",
        "by": "who can（限定为具备这种能力的人）"
      },
      {
        "type": "字面含义",
        "text": "more than ever 指人数比以前更多",
        "by": "more than ever（指程度，不是数量）"
      }
    ]
  },
  "y2014-r3-p5-s3": {
    "clauses": [
      "主句：That is not something",
      "定语从句（省略关系词）：machines are good at"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（系表判断）",
        "dir": "flat"
      },
      {
        "chunk": "is not",
        "gloss": "不是（对「擅长」的否定）",
        "dir": "flat"
      },
      {
        "chunk": "are good at",
        "gloss": "擅长（能承接这类事）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "not",
        "judge": "钉范围：否定只落在「这件事」上，不等于机器什么都不擅长"
      }
    ],
    "reading": "机器 对 应变类任务 无能为力，方向反（否定机器能力）",
    "predict": "若出题，正确项必是「机器不擅长应对意外」方向",
    "gist10": "机器不擅长应变",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "机器最擅长应对意外",
        "by": "is not something … good at"
      },
      {
        "type": "字面含义",
        "text": "那件东西不是任何东西",
        "by": "something（指「一类事」，非实物）"
      },
      {
        "type": "偷换概念",
        "text": "机器完全不擅长任何工作",
        "by": "something（只否定这一类，非全部）"
      }
    ]
  },
  "y2014-r3-p5-s4": {
    "clauses": [
      "主句：They are designed（被动语态）",
      "非谓语（不定式）：to perform very predictable activities（表用途）",
      "定语：very predictable（修饰 activities）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（被动结构的助动词，表常态）",
        "dir": "flat"
      },
      {
        "chunk": "are designed",
        "gloss": "被设计（功能被事先写死）",
        "dir": "in"
      },
      {
        "chunk": "to perform",
        "gloss": "去执行（承接既定任务）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "very",
        "judge": "钉范围：把「可预测」的程度顶高，不留弹性"
      },
      {
        "word": "to",
        "judge": "钉范围：用途被限定在执行可预测活动"
      }
    ],
    "reading": "设计者 对 机器 限定用途，方向往内（把功能收窄到可预测）",
    "predict": "若出题，正确项必是「机器只能做可预测的事」方向",
    "gist10": "机器只做可预测事",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "机器被设计来应对突发情况",
        "by": "predictable（与 unexpected 正相反）"
      },
      {
        "type": "偷换概念",
        "text": "机器自己设计了自己的功能",
        "by": "are designed（被动，施动者是人）"
      },
      {
        "type": "以偏概全",
        "text": "机器只能干体力活",
        "by": "activities（只限定可预测，未限定体力）"
      }
    ]
  },
  "y2014-r3-p6-s1": {
    "clauses": [
      "从句（as 引导）：As Hagel notes",
      "主句：Brynjolfsson and McAfee indeed touched on this point",
      "介词短语：(in their book) 表出处"
    ],
    "verbs": [
      {
        "chunk": "notes",
        "gloss": "记述、指出",
        "dir": "out"
      },
      {
        "chunk": "touched",
        "gloss": "触及（接触到某话题）",
        "dir": "flat"
      },
      {
        "chunk": "touched on",
        "gloss": "提及、谈到（短语动词）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "As",
        "judge": "钉范围：以哈格尔的记述为依据，不额外加料"
      },
      {
        "word": "indeed",
        "judge": "递进：把「提到过」这件事确认得更实"
      }
    ],
    "reading": "两位作者 对 该论点 已有所触及，方向正（承认其功劳）",
    "predict": "若出题，正确项必是「书中确实谈到这一点」方向",
    "gist10": "书中确实提到此点",
    "traps": [
      {
        "type": "偷换概念",
        "text": "是哈格尔在书里提出这一点",
        "by": "in their book（书是两人的）"
      },
      {
        "type": "正反颠倒",
        "text": "两人完全没提过这一点",
        "by": "indeed touched on"
      },
      {
        "type": "无中生有",
        "text": "两人已承认自己论证有误",
        "by": "touched on this point（只提过，未认错）"
      }
    ]
  },
  "y2014-r3-p6-s2": {
    "clauses": [
      "主句：We need to reframe race as race",
      "非谓语（不定式）：to reframe … as …（need 的宾语）",
      "介词短语：(against the machine) / (with the machine) 分别修饰两个 race"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（提出要求）",
        "dir": "in"
      },
      {
        "chunk": "to reframe",
        "gloss": "重新框定、重设",
        "dir": "out"
      },
      {
        "chunk": "reframe … as",
        "gloss": "把……重新定义为（纳入新框架）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "against",
        "judge": "比较基准：以「对抗」作旧框架的参照"
      },
      {
        "word": "with",
        "judge": "比较基准：以「协同」作新框架的参照"
      },
      {
        "word": "as",
        "judge": "钉范围：把新定义钉在「同跑」上"
      }
    ],
    "reading": "说话人 对 人机关系 重新定义为协同，方向往内（把机器纳为同伴）",
    "predict": "若出题，正确项必是「应与人机协作而非对抗」方向",
    "gist10": "从对抗改为协作",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "应继续与机器对抗",
        "by": "with the machine（不是 against）"
      },
      {
        "type": "字面含义",
        "text": "reframe 指给比赛重画相框",
        "by": "reframe … as（固定搭配：重新定义）"
      },
      {
        "type": "偷换概念",
        "text": "机器应当取代人的劳动",
        "by": "race with（同伴关系，非替代）"
      }
    ]
  },
  "y2014-r3-p6-s3": {
    "clauses": [
      "插入语：(In other words)",
      "主句：we need to look at the ways",
      "非谓语（不定式）：to look at the ways",
      "定语从句：in which machines can augment human labor rather than replace it"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要",
        "dir": "in"
      },
      {
        "chunk": "to look at",
        "gloss": "去看、审视（把注意力放过去）",
        "dir": "out"
      },
      {
        "chunk": "can augment",
        "gloss": "能增强（给人添力）",
        "dir": "out"
      },
      {
        "chunk": "replace",
        "gloss": "取代（把人换走）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "rather than",
        "judge": "取前舍后：要 augment，舍弃 replace"
      },
      {
        "word": "In other words",
        "judge": "钉范围：本句只是换说法，不是新增论点"
      },
      {
        "word": "in which",
        "judge": "钉范围：把讨论限定在「方式」这一范围内"
      }
    ],
    "reading": "我们 对 机器 要求增强而非替代人力，方向往外（机器给人添力）",
    "predict": "若出题，正确项必是「机器应辅助人而非取代人」方向",
    "gist10": "要增强不要替代",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "机器应当取代人类劳动",
        "by": "rather than replace it"
      },
      {
        "type": "偷换概念",
        "text": "机器已经在增强人类劳动",
        "by": "can augment（能力，非既成事实）"
      },
      {
        "type": "过度推断",
        "text": "机器永远不会取代任何岗位",
        "by": "rather than（讲应然取向，非事实断言）"
      }
    ]
  },
  "y2014-r3-p6-s4": {
    "clauses": [
      "主句：the problem is not really about technology, but rather …",
      "表语从句（疑问语序）：how do we innovate our institutions and our work practices",
      "介词短语：(about technology) 作表语"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判断）",
        "dir": "flat"
      },
      {
        "chunk": "is not really about",
        "gloss": "其实不在于（否定归因）",
        "dir": "flat"
      },
      {
        "chunk": "innovate",
        "gloss": "创新、造出新制度",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "So then",
        "judge": "因果：由上文「另一种赛跑」推出结论"
      },
      {
        "word": "not … but rather",
        "judge": "取前舍后：否定技术，肯定制度与做法"
      },
      {
        "word": "really",
        "judge": "钉范围：弱化否定强度，留「并非纯粹技术问题」的余地"
      }
    ],
    "reading": "作者 对 问题根源 从技术转向制度，方向反（否定技术决定论）",
    "predict": "若出题，正确项必是「真正问题在制度与工作方式」方向",
    "gist10": "问题在制度非技术",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "问题完全出在技术上",
        "by": "not really about technology"
      },
      {
        "type": "答非所问",
        "text": "作者已给出具体的创新方案",
        "by": "how do we innovate …?（只是提问，未给方案）"
      },
      {
        "type": "以偏概全",
        "text": "只需改工作方式，不必动制度",
        "by": "institutions and our work practices（两者并列）"
      }
    ]
  }
};

window.KAOYAN_VERB_2014.reading4 = {
  "y2014-r4-p1-s1": {
    "clauses": [
      "时间状语从句：When the government talks about infrastructure",
      "主句：the focus is usually on roads, railways, broadband and energy",
      "非谓语（现在分词）：contributing to the economy（说明 infrastructure）"
    ],
    "verbs": [
      {
        "chunk": "talks about",
        "gloss": "谈论（把话题摆上台面）",
        "dir": "flat"
      },
      {
        "chunk": "contributing to",
        "gloss": "为……贡献（把产出给出去）",
        "dir": "out"
      },
      {
        "chunk": "is usually on",
        "gloss": "通常落在……上（判定焦点）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "when",
        "judge": "钉范围：只在「政府谈基建」这一场合成立"
      },
      {
        "word": "usually",
        "judge": "钉范围：常态倾向而非绝对，给例外留出口"
      }
    ],
    "reading": "政府 对 基础设施 只谈其经济贡献，方向往外（把基建当成对外输出价值的工具）",
    "predict": "若出题，正确项必是「政府关注点偏向硬件基建」方向",
    "gist10": "政府只谈硬基建",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "政府认为基建对经济没有贡献",
        "by": "contributing to the economy（承认有贡献，只是焦点偏）"
      },
      {
        "type": "以偏概全",
        "text": "政府只把公路铁路算作基建",
        "by": "usually（常态倾向，不是排他）"
      },
      {
        "type": "答非所问",
        "text": "作者主张扩大基建投资",
        "by": "the focus is usually on（只描述焦点，未表态支持）"
      }
    ]
  },
  "y2014-r4-p1-s2": {
    "clauses": [
      "主句：Housing is seldom mentioned（被动语态，施动者省略）",
      "被动结构：is mentioned 省去 by the government，需回上句补出施动者"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（把住房归入基建话题的判定）",
        "dir": "flat"
      },
      {
        "chunk": "mentioned",
        "gloss": "提及（把话题摆上台面）",
        "dir": "out"
      },
      {
        "chunk": "is seldom mentioned",
        "gloss": "几乎不被提及（被挡在议题之外）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "seldom",
        "judge": "钉范围：把「提及」压到近乎为零，属否定频率"
      }
    ],
    "reading": "作者 对 住房 判为几乎不被提及，方向反（被排除在基建讨论之外）",
    "predict": "若出题，正确项必是「住房未受重视」方向",
    "gist10": "住房少被提及",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "住房受到广泛关注",
        "by": "seldom（几乎不，方向相反）"
      },
      {
        "type": "偷换概念",
        "text": "住房不属于基础设施",
        "by": "Housing（与上句 roads, railways 并列，同属基建）"
      },
      {
        "type": "过度推断",
        "text": "政府完全不提住房",
        "by": "seldom（几乎不，并非绝对不提）"
      }
    ]
  },
  "y2014-r4-p2-s1": {
    "clauses": [
      "主句：Why is that?（特殊疑问句，系动词前置）",
      "省略：完整回答形式为 That is because …，because 从句未出现"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（追问状态成因的判断）",
        "dir": "flat"
      },
      {
        "chunk": "is that",
        "gloss": "是这样（把上段现象打包成追问对象）",
        "dir": "flat"
      },
      {
        "chunk": "Why is",
        "gloss": "为何如此（设问求因）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "why",
        "judge": "钉范围：把追问锁定在「原因」这一维度"
      }
    ],
    "reading": "作者 对 上段现象 追问成因，方向中性（只设问未表态）",
    "predict": "若出题，正确项必是「解释住房被忽视的原因」方向",
    "gist10": "追问住房为何缺席",
    "traps": [
      {
        "type": "答非所问",
        "text": "回答住房是否属于基建",
        "by": "Why（问的是原因，不是归类）"
      },
      {
        "type": "无中生有",
        "text": "作者认为这没有原因可讲",
        "by": "Why is that?（设问已预设必有原因）"
      },
      {
        "type": "偷换概念",
        "text": "that 指住房本身",
        "by": "that（回指上段整句判断，非名词）"
      }
    ]
  },
  "y2014-r4-p2-s2": {
    "clauses": [
      "主句：the housing sector must shoulder the blame",
      "介词短语作状语：To some extent（限定整句的程度）"
    ],
    "verbs": [
      {
        "chunk": "must",
        "gloss": "必须（把义务强加于主语）",
        "dir": "in"
      },
      {
        "chunk": "shoulder",
        "gloss": "承担、扛起",
        "dir": "in"
      },
      {
        "chunk": "shoulder the blame",
        "gloss": "背下这份过错（把责任收进自身）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "to some extent",
        "judge": "钉范围：把「该负责」限定为部分成立，不是全责"
      }
    ],
    "reading": "住房行业 对 自身 分走一部分过错，方向往里（把责任收回自己身上）",
    "predict": "若出题，正确项必是「住房行业有部分责任」方向",
    "gist10": "住房行业难辞其咎",
    "traps": [
      {
        "type": "以偏概全",
        "text": "住房行业应负全部责任",
        "by": "To some extent（只到某种程度）"
      },
      {
        "type": "偷换概念",
        "text": "政府把责任推给了住房行业",
        "by": "must shoulder（行业自己承担，非被推卸）"
      },
      {
        "type": "过度推断",
        "text": "住房行业已公开认错",
        "by": "must（应然义务判断，非已发生事实）"
      }
    ]
  },
  "y2014-r4-p2-s3": {
    "clauses": [
      "主句：We have not been good at communicating the real value",
      "非谓语（动名词）：communicating the real value（作 at 的宾语）",
      "定语从句：that housing can contribute to economic growth（修饰 the real value）"
    ],
    "verbs": [
      {
        "chunk": "have not been",
        "gloss": "一直不是（否定状态判断）",
        "dir": "flat"
      },
      {
        "chunk": "communicating",
        "gloss": "传达（把价值说出去）",
        "dir": "out"
      },
      {
        "chunk": "can contribute",
        "gloss": "能贡献（把价值给出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：限定被传达的只是「住房能贡献的那部分」价值"
      }
    ],
    "reading": "我们 对 住房的真实价值 没能传达出去，方向反（价值存在却没被说出）",
    "predict": "若出题，正确项必是「住房价值未被讲清」方向",
    "gist10": "住房价值没讲清",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "住房在经济中没有真实价值",
        "by": "the real value that housing can contribute（价值确实存在）"
      },
      {
        "type": "偷换概念",
        "text": "我们不擅长建造住房",
        "by": "communicating（问题是表达，不是建造）"
      },
      {
        "type": "过度推断",
        "text": "所有人都低估了住房的价值",
        "by": "We（只指说话方这一群体）"
      }
    ]
  },
  "y2014-r4-p2-s4": {
    "clauses": [
      "主句：There is the scale（存在句，真主语后置）",
      "介词短语：of the typical housing project（修饰 the scale）"
    ],
    "verbs": [
      {
        "chunk": "Then there is",
        "gloss": "接下来还有（把第二个原因摆上桌）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（存在判定）",
        "dir": "flat"
      },
      {
        "chunk": "is the scale",
        "gloss": "问题在体量（把焦点转到规模）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "then",
        "judge": "递进：从上一条原因推进到第二条"
      }
    ],
    "reading": "作者 对 住房项目 点出体量这一因素，方向中性（列原因，不褒不贬）",
    "predict": "若出题，正确项必是「项目体量小、不显眼是原因之一」方向",
    "gist10": "项目体量是原因",
    "traps": [
      {
        "type": "答非所问",
        "text": "住房项目造价太高",
        "by": "the scale（说的是体量，不是成本）"
      },
      {
        "type": "无中生有",
        "text": "政府偏爱大型基建项目",
        "by": "typical（讲一般项目，未讲偏好）"
      },
      {
        "type": "偷换概念",
        "text": "住房项目数量太多",
        "by": "scale（单个项目的体量，非数量）"
      }
    ]
  },
  "y2014-r4-p2-s5": {
    "clauses": [
      "第一分句：It is hard to shove for attention（It 为形式主语）",
      "非谓语（不定式）：to shove for attention（作真正主语）",
      "第二分句：it is inevitable that …（It 为形式主语）",
      "主语从句：that the attention is focused elsewhere"
    ],
    "verbs": [
      {
        "chunk": "is hard",
        "gloss": "很难（难度判定）",
        "dir": "flat"
      },
      {
        "chunk": "to shove for",
        "gloss": "挤进去争抢（往里挤注意力）",
        "dir": "in"
      },
      {
        "chunk": "is focused elsewhere",
        "gloss": "注意力被引向别处（从住房转走）",
        "dir": "out"
      },
      {
        "chunk": "is inevitable",
        "gloss": "不可避免（必然性判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "so",
        "judge": "取前舍后：争不过才是因，注意力外流是果，重心在果"
      },
      {
        "word": "among",
        "judge": "比较基准：与数十亿英镑的项目放在同一堆里比"
      }
    ],
    "reading": "住房项目 对 注意力 争不过大型基建，方向反（被挤到视野之外）",
    "predict": "若出题，正确项必是「住房难以获得关注」方向",
    "gist10": "住房争不过大项目",
    "traps": [
      {
        "type": "字面含义",
        "text": "住房项目被人推来推去",
        "by": "shove for attention（争抢关注，非物理推搡）"
      },
      {
        "type": "正反颠倒",
        "text": "住房项目吸引了大笔投资",
        "by": "is focused elsewhere（注意力已转走）"
      },
      {
        "type": "过度推断",
        "text": "政府永远不会关注住房",
        "by": "inevitable（就当下竞争格局而言，未断言永久）"
      }
    ]
  },
  "y2014-r4-p2-s6": {
    "clauses": [
      "主句：the most significant reason is that …",
      "表语从句：that the issue has always been so politically charged"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（把原因归到这一条）",
        "dir": "flat"
      },
      {
        "chunk": "has always been",
        "gloss": "一直是（延续状态）",
        "dir": "flat"
      },
      {
        "chunk": "politically charged",
        "gloss": "被政治情绪充满（压力往里压）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：前两条原因让路，这条才是重心"
      },
      {
        "word": "perhaps",
        "judge": "钉范围：把断言降为推测，留有余地"
      }
    ],
    "reading": "作者 对 住房议题 判定其被政治化，方向反（议题被政治情绪压住，推不动）",
    "predict": "若出题，正确项必是「住房问题牵涉政治因素」方向",
    "gist10": "根子在政治化",
    "traps": [
      {
        "type": "偷换概念",
        "text": "住房行业应负主要责任",
        "by": "the most significant reason（指议题被政治化，非行业责任）"
      },
      {
        "type": "过度推断",
        "text": "政府故意压制住房议题",
        "by": "perhaps（推测语气，未断言故意）"
      },
      {
        "type": "正反颠倒",
        "text": "政治因素让住房问题更容易解决",
        "by": "politically charged（政治化是障碍而非助力）"
      }
    ]
  },
  "y2014-r4-p3-s1": {
    "clauses": [
      "主句：the affordable housing situation is desperate（主系表）",
      "主语内部：affordable housing 为复合修饰语，中心词是 situation"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "is desperate",
        "gloss": "处于极度严峻状态",
        "dir": "flat"
      },
      {
        "chunk": "Nevertheless … is",
        "gloss": "依然如此（转折后的状态确认）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "nevertheless",
        "judge": "取前舍后：前面讲一堆原因，重心落在「问题依旧严重」"
      }
    ],
    "reading": "作者 对 保障房局面 判定为严峻，方向反（情况不妙）",
    "predict": "若出题，正确项必是「保障房供给严重不足」方向",
    "gist10": "保障房局面严峻",
    "traps": [
      {
        "type": "字面含义",
        "text": "保障房住户感到绝望",
        "by": "situation（修饰局面，非人的情绪）"
      },
      {
        "type": "正反颠倒",
        "text": "保障房状况已明显好转",
        "by": "desperate（严峻，方向相反）"
      },
      {
        "type": "答非所问",
        "text": "保障房不受重视的具体原因",
        "by": "Nevertheless（本句只下判断，原因在上段）"
      }
    ]
  },
  "y2014-r4-p3-s2": {
    "clauses": [
      "第一分句：Waiting lists increase all the time",
      "第二分句：we are simply not building enough new homes（现在进行时否定）"
    ],
    "verbs": [
      {
        "chunk": "increase",
        "gloss": "增加（需求端持续堆积）",
        "dir": "flat"
      },
      {
        "chunk": "are not building",
        "gloss": "没在建（供给端没有补量）",
        "dir": "in"
      },
      {
        "chunk": "increase all the time",
        "gloss": "持续攀升（缺口越拉越大）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：需求端与供给端两条线叠加，缺口更明显"
      },
      {
        "word": "simply",
        "judge": "钉范围：把否定强化到「根本没做」的程度"
      }
    ],
    "reading": "需求 对 供给 持续拉开差距，方向反（缺口不断扩大）",
    "predict": "若出题，正确项必是「保障房供不应求」方向",
    "gist10": "需求涨供给缺",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "新建住房数量已满足需求",
        "by": "simply not building enough"
      },
      {
        "type": "偷换概念",
        "text": "等候名单在不断缩短",
        "by": "increase（在变长）"
      },
      {
        "type": "字面含义",
        "text": "我们只是没有时间建房",
        "by": "simply（强化否定，不是「仅仅」）"
      }
    ]
  },
  "y2014-r4-p4-s1": {
    "clauses": [
      "主句：The comprehensive spending review offers an opportunity",
      "非谓语（不定式）：to help rectify this（修饰 opportunity）",
      "介词短语：for the government（说明受益方）"
    ],
    "verbs": [
      {
        "chunk": "offers",
        "gloss": "提供（把机会给出去）",
        "dir": "out"
      },
      {
        "chunk": "to help",
        "gloss": "有助于（助推一把）",
        "dir": "out"
      },
      {
        "chunk": "to rectify",
        "gloss": "纠正（把偏差掰回来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "for",
        "judge": "钉范围：把机会限定给政府这一主体"
      }
    ],
    "reading": "支出审查 对 政府 送出一个纠偏机会，方向正（开出改善窗口）",
    "predict": "若出题，正确项必是「审查带来调整住房支出的机会」方向",
    "gist10": "审查带来纠偏机会",
    "traps": [
      {
        "type": "偷换概念",
        "text": "审查已经纠正了住房问题",
        "by": "offers an opportunity（只是机会，尚未动手）"
      },
      {
        "type": "过度推断",
        "text": "政府一定会抓住这个机会",
        "by": "offers（提供不等于采纳）"
      },
      {
        "type": "答非所问",
        "text": "审查削减了住房方面的支出",
        "by": "comprehensive spending review（未提削减）"
      }
    ]
  },
  "y2014-r4-p4-s2": {
    "clauses": [
      "主句：It needs to put … and (to) take …",
      "非谓语（不定式并列）：to put historical prejudices to one side / (to) take some steps",
      "非谓语（不定式作目的）：to address our urgent housing need"
    ],
    "verbs": [
      {
        "chunk": "needs",
        "gloss": "需要（把义务压给政府）",
        "dir": "in"
      },
      {
        "chunk": "to put … to one side",
        "gloss": "搁置（把成见推出去）",
        "dir": "out"
      },
      {
        "chunk": "take some steps",
        "gloss": "采取步骤（开始动手）",
        "dir": "out"
      },
      {
        "chunk": "to address",
        "gloss": "应对（正面处理问题）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：先搁置成见，再采取行动，两步叠加"
      }
    ],
    "reading": "政府 对 历史成见 要搁置并转为行动，方向正（要求主动作为）",
    "predict": "若出题，正确项必是「政府应放下偏见、着手解决住房需求」方向",
    "gist10": "政府须搁置成见行动",
    "traps": [
      {
        "type": "偷换概念",
        "text": "政府已经解决了住房需求",
        "by": "needs to（应做而未做）"
      },
      {
        "type": "正反颠倒",
        "text": "政府应保留原有做法",
        "by": "put historical prejudices to one side"
      },
      {
        "type": "以偏概全",
        "text": "只要搁置成见就够了",
        "by": "and take some steps（还要有具体动作）"
      }
    ]
  },
  "y2014-r4-p5-s1": {
    "clauses": [
      "主句：There are some indications",
      "同位语从句：that it is preparing to do just that",
      "非谓语（不定式）：to do just that（作 preparing 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "there are",
        "gloss": "存在（把迹象摆出来）",
        "dir": "flat"
      },
      {
        "chunk": "is preparing",
        "gloss": "正准备（蓄势待发）",
        "dir": "in"
      },
      {
        "chunk": "to do",
        "gloss": "去做（把打算落成动作）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "some",
        "judge": "钉范围：只是「一些」迹象，不是确证"
      },
      {
        "word": "just",
        "judge": "钉范围：精确限定为「正是这件事」"
      }
    ],
    "reading": "迹象 对 政府 显示其准备行动，方向正（朝纠偏方向动起来）",
    "predict": "若出题，正确项必是「政府已有调整住房政策的动向」方向",
    "gist10": "迹象显示政府将动",
    "traps": [
      {
        "type": "过度推断",
        "text": "政府已正式宣布新政策",
        "by": "some indications（迹象，非公告）"
      },
      {
        "type": "偷换概念",
        "text": "迹象表明住房行业准备行动",
        "by": "it（指政府）"
      },
      {
        "type": "无中生有",
        "text": "迹象来自财政部内部文件",
        "by": "some indications（未给来源）"
      }
    ]
  },
  "y2014-r4-p5-s2": {
    "clauses": [
      "主句：The communities minister has hinted that …",
      "宾语从句：George Osborne may introduce more flexibility to the current cap",
      "定语从句：that local authorities can borrow against their housing stock debt（修饰 the amount）",
      "同位语：Don Foster / Chancellor of the Exchequer（说明人名与职务）"
    ],
    "verbs": [
      {
        "chunk": "has hinted",
        "gloss": "暗示（把消息透出去）",
        "dir": "out"
      },
      {
        "chunk": "may introduce",
        "gloss": "可能引入（把松动加进来）",
        "dir": "in"
      },
      {
        "chunk": "to introduce … to the cap",
        "gloss": "给上限松绑",
        "dir": "in"
      },
      {
        "chunk": "can borrow",
        "gloss": "可以借（把钱借进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "may",
        "judge": "钉范围：只是可能性，不是已定政策"
      },
      {
        "word": "that (on the amount that)",
        "judge": "钉范围：把额度限定为地方政府可借的那部分"
      }
    ],
    "reading": "社区大臣 对 财政大臣 放出松绑借款上限的信号，方向正（政策可能放宽）",
    "predict": "若出题，正确项必是「可能放宽地方政府住房借款上限」方向",
    "gist10": "或放宽借款上限",
    "traps": [
      {
        "type": "偷换概念",
        "text": "财政部准备减免住房存量债务",
        "by": "borrow against（以债务为担保借款，不是减免）"
      },
      {
        "type": "过度推断",
        "text": "借款上限已经被取消",
        "by": "may introduce（可能松动，非取消）"
      },
      {
        "type": "正反颠倒",
        "text": "政府将收紧地方借款",
        "by": "more flexibility（放松方向）"
      }
    ]
  },
  "y2014-r4-p5-s3": {
    "clauses": [
      "主句：Evidence shows that …",
      "宾语从句：60,000 extra new homes could be built over the next five years",
      "条件状语从句：if the cap were lifted（虚拟语气）",
      "非谓语（现在分词作结果状语）：increasing GDP by 0.6%"
    ],
    "verbs": [
      {
        "chunk": "shows",
        "gloss": "显示（把证据摆出来）",
        "dir": "out"
      },
      {
        "chunk": "could be built",
        "gloss": "可以建成（把房源建起来收进市场）",
        "dir": "in"
      },
      {
        "chunk": "were lifted",
        "gloss": "被解除（把限制拿掉）",
        "dir": "out"
      },
      {
        "chunk": "increasing",
        "gloss": "提高（把产出推上去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "if",
        "judge": "钉范围：全部收益都挂在上限解除这一前提上"
      },
      {
        "word": "were (lifted)",
        "judge": "钉范围：虚拟条件，说明现状并未解除"
      }
    ],
    "reading": "解除上限 对 住房与 GDP 产生增量，方向正（供给与经济双增）",
    "predict": "若出题，正确项必是「松绑上限可多建房并拉动增长」方向",
    "gist10": "松绑上限可多建房",
    "traps": [
      {
        "type": "过度推断",
        "text": "上限已解除，六万套住房已经建成",
        "by": "were lifted / could be built（虚拟假设）"
      },
      {
        "type": "以偏概全",
        "text": "多建住房就能解决全部住房问题",
        "by": "60,000 extra（只给定量，未说足够）"
      },
      {
        "type": "偷换概念",
        "text": "GDP 增长会自然带来住房",
        "by": "increasing GDP（是建房的附带结果，非原因）"
      }
    ]
  },
  "y2014-r4-p6-s1": {
    "clauses": [
      "主句：Ministers should also look at creating greater certainty",
      "非谓语（动名词）：creating greater certainty in the rental environment（作 look at 的宾语）",
      "非限定定语从句：which would have a significant impact on the ability",
      "非谓语（不定式）：to fund new developments from revenues（修饰 the ability）"
    ],
    "verbs": [
      {
        "chunk": "should look at",
        "gloss": "应当考虑（把注意力投向某事）",
        "dir": "in"
      },
      {
        "chunk": "creating",
        "gloss": "创造（把确定性造出来）",
        "dir": "in"
      },
      {
        "chunk": "would have",
        "gloss": "将产生（把影响打出去）",
        "dir": "out"
      },
      {
        "chunk": "to fund",
        "gloss": "为……融资（把钱投进去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在已提措施之上再加一条"
      },
      {
        "word": "which",
        "judge": "钉范围：把影响限定为「创造确定性」带来的那部分"
      }
    ],
    "reading": "大臣 对 租赁环境 应增确定性，方向正（稳定环境利于机构融资）",
    "predict": "若出题，正确项必是「稳定的租赁环境有助于机构融资建房」方向",
    "gist10": "稳定租赁利于融资",
    "traps": [
      {
        "type": "偷换概念",
        "text": "稳定租赁能降低注册机构的成本",
        "by": "fund new developments（讲融资能力，不是成本，对应第39题A项）"
      },
      {
        "type": "正反颠倒",
        "text": "不确定性反而促进新房开发",
        "by": "greater certainty … would have a significant impact"
      },
      {
        "type": "过度推断",
        "text": "大臣们已经落实了该措施",
        "by": "should look at（应当考虑，未落实）"
      }
    ]
  },
  "y2014-r4-p7-s1": {
    "clauses": [
      "主句：it is not just down to the government（主系表）",
      "固定结构：be down to sb 作表语，not just 对其部分否定"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判断责任归属）",
        "dir": "flat"
      },
      {
        "chunk": "is down to",
        "gloss": "取决于（把责任落到政府身上）",
        "dir": "in"
      },
      {
        "chunk": "is not just",
        "gloss": "不只是（缩小而非取消责任）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：前面讲政府该做，重心转到「不止政府」"
      },
      {
        "word": "not just",
        "judge": "钉范围：部分否定，扩大责任范围而不排除政府"
      }
    ],
    "reading": "作者 对 责任归属 判定不止在政府，方向中性（扩责而非免责）",
    "predict": "若出题，正确项必是「其他主体也须担责」方向",
    "gist10": "责任不止在政府",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "住房问题与政府无关",
        "by": "not just（部分否定，政府仍在内）"
      },
      {
        "type": "字面含义",
        "text": "责任被向下压给政府",
        "by": "be down to（取决于，非方向）"
      },
      {
        "type": "答非所问",
        "text": "政府应承担全部责任",
        "by": "But … not just（本句正是在反驳全责说）"
      }
    ]
  },
  "y2014-r4-p7-s2": {
    "clauses": [
      "让步状语从句：While these measures would be welcome in the short term",
      "主句：we must face up to the fact that …",
      "同位语从句：the existing £4.5bn programme … is unlikely to be extended",
      "非谓语（不定式）：to fund new affordable housing（说明 grants 用途）",
      "非谓语（过去分词）：set to expire in 2015（补充 programme 的期限）"
    ],
    "verbs": [
      {
        "chunk": "would be welcome",
        "gloss": "会受到欢迎（把措施接进来）",
        "dir": "in"
      },
      {
        "chunk": "must face up to",
        "gloss": "必须正视（正面顶住事实）",
        "dir": "in"
      },
      {
        "chunk": "to fund",
        "gloss": "资助（把钱投给建房）",
        "dir": "out"
      },
      {
        "chunk": "is unlikely to be extended",
        "gloss": "不太可能被延续（不再往外给）",
        "dir": "out"
      },
      {
        "chunk": "set to expire",
        "gloss": "定于到期（届时终止）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "while",
        "judge": "让步只取主句：短期的欢迎让路，重心在「不会续期」"
      },
      {
        "word": "beyond then",
        "judge": "钉范围：把时间点钉在 2015 年之后"
      },
      {
        "word": "unlikely",
        "judge": "钉范围：留出极低的可能性余地"
      }
    ],
    "reading": "拨款计划 对 保障房 将在 2015 年后断供，方向反（资金来源被切断）",
    "predict": "若出题，正确项必是「2015 年后政府将停止大额拨款」方向",
    "gist10": "拨款到期不再续",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "拨款计划将长期延续下去",
        "by": "unlikely to be extended"
      },
      {
        "type": "偷换概念",
        "text": "2015 年后拨款金额减半",
        "by": "beyond then（讲是否延续，未讲减半）"
      },
      {
        "type": "过度推断",
        "text": "保障房建设将彻底停止",
        "by": "the existing programme（只讲这一计划不续）"
      }
    ]
  },
  "y2014-r4-p7-s3": {
    "clauses": [
      "主句：The Labour party has recently announced that …",
      "宾语从句：it will retain a large part of the coalition’s spending plans",
      "条件状语从句：if it returns to power"
    ],
    "verbs": [
      {
        "chunk": "has announced",
        "gloss": "宣布（把承诺放出来）",
        "dir": "out"
      },
      {
        "chunk": "will retain",
        "gloss": "将保留（把计划留住不放）",
        "dir": "in"
      },
      {
        "chunk": "returns to power",
        "gloss": "重新执政（权力收回手中）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "if",
        "judge": "钉范围：承诺只在重新执政的前提下有效"
      },
      {
        "word": "recently",
        "judge": "钉范围：时间限定为近期"
      }
    ],
    "reading": "工党 对 支出计划 承诺大部保留，方向收（延续紧缩而非扩张）",
    "predict": "若出题，正确项必是「工党上台也不会大幅增加住房拨款」方向",
    "gist10": "工党上台亦延续紧缩",
    "traps": [
      {
        "type": "过度推断",
        "text": "工党将大幅增加住房投入",
        "by": "retain a large part（保留原计划，非加码）"
      },
      {
        "type": "偷换概念",
        "text": "工党已执政并开始执行",
        "by": "if it returns to power（条件假设）"
      },
      {
        "type": "以偏概全",
        "text": "工党全盘接受联合政府计划",
        "by": "a large part（只是一大部分）"
      }
    ]
  },
  "y2014-r4-p7-s4": {
    "clauses": [
      "主句：The housing sector needs to accept that …",
      "非谓语（不定式）：to accept that …（作 needs 的宾语）",
      "宾语从句：we are very unlikely to ever return to the era",
      "非谓语（不定式）：to ever return to the era of large-scale public grants（补足 unlikely）"
    ],
    "verbs": [
      {
        "chunk": "needs",
        "gloss": "需要（把要求压给行业）",
        "dir": "in"
      },
      {
        "chunk": "to accept",
        "gloss": "接受（把现实收进来）",
        "dir": "in"
      },
      {
        "chunk": "are unlikely to ever return",
        "gloss": "几乎不可能再回到（回归通道关闭）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "very unlikely",
        "judge": "钉范围：把概率压到极低，近乎排除"
      },
      {
        "word": "ever",
        "judge": "钉范围：把时间范围扩到「任何时候」"
      }
    ],
    "reading": "行业 对 公共拨款时代 被判为回不去，方向反（旧模式终结）",
    "predict": "若出题，正确项必是「大规模公共拨款一去不返」方向",
    "gist10": "公共拨款时代终结",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "公共拨款还会恢复",
        "by": "very unlikely to ever return"
      },
      {
        "type": "过度推断",
        "text": "住房行业将得不到任何政府支持",
        "by": "large-scale public grants（只否定大规模拨款，非全部支持）"
      },
      {
        "type": "答非所问",
        "text": "住房行业拒绝接受现实",
        "by": "needs to accept（应然要求，未讲其态度）"
      }
    ]
  },
  "y2014-r4-p7-s5": {
    "clauses": [
      "主句：We need to adjust to this changing climate",
      "非谓语（不定式）：to adjust to this changing climate（作 need 的宾语）",
      "介词短语：to this changing climate（adjust 的搭配对象）"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（把要求提出）",
        "dir": "in"
      },
      {
        "chunk": "to adjust to",
        "gloss": "适应（把自身调进新环境）",
        "dir": "in"
      },
      {
        "chunk": "changing",
        "gloss": "变化中（环境持续推移）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "this",
        "judge": "钉范围：指前文所述「拨款不再」的新形势"
      }
    ],
    "reading": "我们 对 变化的环境 必须调适自身，方向收（向内调整）",
    "predict": "若出题，正确项必是「行业须适应拨款减少的新现实」方向",
    "gist10": "须适应新形势",
    "traps": [
      {
        "type": "字面含义",
        "text": "我们要应对气候变化",
        "by": "this changing climate（隐喻形势，非天气）"
      },
      {
        "type": "过度推断",
        "text": "只要调整就能解决问题",
        "by": "need to adjust（只是必要条件，未承诺结果）"
      },
      {
        "type": "答非所问",
        "text": "政府应恢复拨款",
        "by": "adjust to（本句讲适应，不是要求恢复）"
      }
    ]
  },
  "y2014-r4-p8-s1": {
    "clauses": [
      "让步状语从句：While the government’s commitment to long-term funding may have changed",
      "主句：the very pressing need for more affordable housing is real and is not going away（并列谓语）"
    ],
    "verbs": [
      {
        "chunk": "may have changed",
        "gloss": "可能已改变（承诺松动）",
        "dir": "out"
      },
      {
        "chunk": "is real",
        "gloss": "是真实的（需求确凿存在）",
        "dir": "flat"
      },
      {
        "chunk": "is not going away",
        "gloss": "不会消失（留在原地不散）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "while",
        "judge": "让步只取主句：承诺可变只是让步，需求真实才是立场"
      },
      {
        "word": "very",
        "judge": "递进：把「迫切」的浓度再加一档"
      }
    ],
    "reading": "作者 对 住房需求 判定其真实且持续，方向正（强调需求不可忽视）",
    "predict": "若出题，正确项必是「保障房需求真实且长期存在」方向",
    "gist10": "需求真实不会消失",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "住房需求正在减弱",
        "by": "is not going away / very pressing"
      },
      {
        "type": "偷换概念",
        "text": "政府已取消长期拨款承诺",
        "by": "may have changed（可能变化，非取消）"
      },
      {
        "type": "过度推断",
        "text": "政府必将恢复长期拨款",
        "by": "is real and is not going away（只讲需求，未推政策）"
      }
    ]
  }
};
