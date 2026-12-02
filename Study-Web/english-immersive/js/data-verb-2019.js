/* 2019 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2019 = window.KAOYAN_VERB_2019 || {};

window.KAOYAN_VERB_2019.reading1 = {
  "y2019-r1-p1-s1": {
    "clauses": [
      "主句：guilt emerges a little later",
      "介词短语（对比状语）：Unlike so-called basic emotions such as sadness, fear, and anger",
      "介词短语（伴随状语）：in conjunction with a child’s growing grasp of social and moral norms",
      "名词化动作：grasp（＝孩子逐步掌握规范）"
    ],
    "verbs": [
      {
        "chunk": "emerges",
        "gloss": "出现、显现（从无到有）",
        "dir": "out"
      },
      {
        "chunk": "growing",
        "gloss": "逐渐增长（能力累积）",
        "dir": "in"
      },
      {
        "chunk": "grasp",
        "gloss": "掌握、弄懂（把规范收进认知）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Unlike",
        "judge": "比较基准：以基本情绪为参照，突出内疚出现更晚"
      },
      {
        "word": "in conjunction with",
        "judge": "钉范围：把关系限定为「同步发生」，不是因果"
      }
    ],
    "reading": "内疚 相对 基本情绪 出现得更晚，方向中性（只作时间对照，未作评价）",
    "predict": "若出题，正确项必是「内疚晚于基本情绪、随道德认知发展而出现」方向",
    "gist10": "内疚晚于基本情绪",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "内疚也属于与生俱来的基本情绪",
        "by": "Unlike so-called basic emotions 与 emerges a little later"
      },
      {
        "type": "偷换概念",
        "text": "内疚出现得晚是因为孩子智力更高",
        "by": "social and moral norms（是规范认知，不是智力）"
      },
      {
        "type": "过度推断",
        "text": "没掌握道德规范的孩子绝不会内疚",
        "by": "a little later（只说时间稍晚，未说不会出现）"
      }
    ]
  },
  "y2019-r1-p1-s2": {
    "clauses": [
      "主句一：Children aren’t born knowing …",
      "非谓语（-ing）：knowing how to say “I’m sorry”（作状态状语）",
      "宾语从句：that such statements appease parents and friends – and their own consciences",
      "主句二：they learn over time that …"
    ],
    "verbs": [
      {
        "chunk": "aren’t born",
        "gloss": "并非天生（否定天赋）",
        "dir": "flat"
      },
      {
        "chunk": "say",
        "gloss": "说出口（把话送出）",
        "dir": "out"
      },
      {
        "chunk": "learn",
        "gloss": "学会（把规则收进自身）",
        "dir": "in"
      },
      {
        "chunk": "appease",
        "gloss": "安抚、平息（压住对方情绪）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "rather",
        "judge": "取前舍后：否定「天生会」，重心落在「后天学会」"
      },
      {
        "word": "over time",
        "judge": "钉范围：把习得限定在时间累积的过程中"
      },
      {
        "word": "and",
        "judge": "递进：安抚对象从父母朋友再加到自己的良心"
      }
    ],
    "reading": "孩子 对 父母朋友与自身良心 说出道歉并平息情绪，方向往里（把外部规范内化为自我约束）",
    "predict": "若出题，正确项必是「道歉是后天学会、能安抚他人与自己」方向",
    "gist10": "道歉是后天学会的",
    "traps": [
      {
        "type": "字面含义",
        "text": "孩子出生那一刻还不知道「对不起」这个词",
        "by": "aren’t born knowing 是「并非天生就会」，重点在后天习得"
      },
      {
        "type": "偷换概念",
        "text": "道歉只是为了讨好父母",
        "by": "and their own consciences（还包括自己的良心）"
      },
      {
        "type": "以偏概全",
        "text": "所有孩子都能靠道歉解决一切问题",
        "by": "appease（只说能安抚，未说万能）"
      }
    ]
  },
  "y2019-r1-p1-s3": {
    "clauses": [
      "主句：This is why …",
      "表语从句：why researchers generally regard so-called moral guilt … to be a good thing",
      "非谓语（不定式）：to be a good thing（作 regard 的宾语补足语）",
      "插入语（介词短语）：in the right amount"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（引出原因判断）",
        "dir": "flat"
      },
      {
        "chunk": "regard … to be",
        "gloss": "认为、判定为（下结论）",
        "dir": "flat"
      },
      {
        "chunk": "to be a good thing",
        "gloss": "是好事（被判定的属性）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "why",
        "judge": "因果：前句现象引出本句结论"
      },
      {
        "word": "in the right amount",
        "judge": "钉范围：只在分量适当时成立"
      },
      {
        "word": "generally",
        "judge": "钉范围：限定为普遍看法，非全体一致"
      }
    ],
    "reading": "研究者 对 适量道德内疚 作出正面判定，方向正（把它归为好事）",
    "predict": "若出题，正确项必是「适量内疚有益」方向",
    "gist10": "适量内疚是好事",
    "traps": [
      {
        "type": "过度推断",
        "text": "内疚越多越好",
        "by": "in the right amount（限定分量适当）"
      },
      {
        "type": "偷换概念",
        "text": "研究者认为一切内疚都是好事",
        "by": "so-called moral guilt（限定为道德内疚）"
      },
      {
        "type": "无中生有",
        "text": "研究者已用实验证实内疚有益",
        "by": "regard … to be（只是看法，未提实验）"
      }
    ]
  },
  "y2019-r1-p2-s1": {
    "clauses": [
      "主句：guilt still gets a bad rap",
      "介词短语（范围状语）：In the popular imagination",
      "插入语：of course"
    ],
    "verbs": [
      {
        "chunk": "still gets",
        "gloss": "至今仍然承受（状态延续）",
        "dir": "flat"
      },
      {
        "chunk": "gets a bad rap",
        "gloss": "背负恶评（被贴上坏标签）",
        "dir": "in"
      },
      {
        "chunk": "gets",
        "gloss": "得到（此处为承受）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In the popular imagination",
        "judge": "钉范围：只在大众观念里成立，不代表事实"
      },
      {
        "word": "of course",
        "judge": "让步只取主句：先承认大众看法，重心仍在「内疚被贬低」这一现状"
      }
    ],
    "reading": "大众 对 内疚 贴负面标签，方向反（把它压成坏名声）",
    "predict": "若出题，正确项必是「大众仍视内疚为负面」方向",
    "gist10": "内疚至今名声不佳",
    "traps": [
      {
        "type": "字面含义",
        "text": "内疚遭到一次说唱式的批评",
        "by": "get a bad rap 是固定搭配「被恶评」"
      },
      {
        "type": "以偏概全",
        "text": "所有人都在贬低内疚",
        "by": "In the popular imagination（只指大众想象，非全部人）"
      },
      {
        "type": "正反颠倒",
        "text": "作者也认为内疚名声差是合理的",
        "by": "of course 只是让步，下句 Yet … outdated 才是立场"
      }
    ]
  },
  "y2019-r1-p2-s2": {
    "clauses": [
      "主句一：It is deeply uncomfortable",
      "主句二：it’s the emotional equivalent of …",
      "非谓语（-ing）：wearing a jacket（作 of 的宾语）",
      "非谓语（-ed）：weighted with stones（后置定语修饰 jacket）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（下感受判断）",
        "dir": "flat"
      },
      {
        "chunk": "is the emotional equivalent",
        "gloss": "在情绪上等同于（作比）",
        "dir": "flat"
      },
      {
        "chunk": "wearing",
        "gloss": "穿着（持续负担状态）",
        "dir": "flat"
      },
      {
        "chunk": "weighted",
        "gloss": "被石头压着（加负、束缚）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "deeply",
        "judge": "递进：把「不舒服」的程度加码，为比喻蓄势"
      },
      {
        "word": "with stones",
        "judge": "钉范围：限定负重物是石头，不是别的"
      }
    ],
    "reading": "内疚 对 感受者 施加沉重负担，方向反（像压着石头）",
    "predict": "若出题，正确项必是「内疚令人沉重不适」方向",
    "gist10": "内疚像压石的夹克",
    "traps": [
      {
        "type": "偷换概念",
        "text": "内疚会让人身体真的变重",
        "by": "the emotional equivalent of（只是情绪上的比喻）"
      },
      {
        "type": "字面含义",
        "text": "内疚就是穿了一件夹克",
        "by": "the emotional equivalent（等同的是感受，不是实物）"
      },
      {
        "type": "以偏概全",
        "text": "所有人都必然被内疚压垮",
        "by": "deeply uncomfortable（只讲不适，未讲压垮）"
      }
    ]
  },
  "y2019-r1-p2-s3": {
    "clauses": [
      "主句：this understanding is outdated",
      "指代还原：this understanding 回指上文的旧看法",
      "本句无从句、无非谓语"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（系动词，下判断）",
        "dir": "flat"
      },
      {
        "chunk": "is outdated",
        "gloss": "判定为已过时（否定旧看法）",
        "dir": "flat"
      },
      {
        "chunk": "outdated",
        "gloss": "过时状态（与下文 revival 对照）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Yet",
        "judge": "取前舍后：前两句的负面印象被否掉，重心在本句判断"
      }
    ],
    "reading": "作者 对 旧的内疚观 作出否定判定，方向反（推翻大众看法）",
    "predict": "若出题，正确项必是「旧的负面看法已过时」方向",
    "gist10": "旧的内疚观已过时",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者也认同内疚是沉重负担",
        "by": "Yet … is outdated"
      },
      {
        "type": "无中生有",
        "text": "学界已彻底停止内疚研究",
        "by": "this understanding（过时的只是看法，不是研究）"
      },
      {
        "type": "以偏概全",
        "text": "如今所有人都已不再贬低内疚",
        "by": "this understanding（指一种看法，非人人改变）"
      }
    ]
  },
  "y2019-r1-p2-s4": {
    "clauses": [
      "引语主句（there be 存在句）：There has been a kind of revival or a rethinking",
      "宾语从句（about 后并列）：what guilt is / what role guilt can serve",
      "转述框架（完全倒装）：says Amrisha Vaish, a psychology researcher at the University of Virginia",
      "非谓语（-ing）adding that …，内含宾语从句 this revival is part of a larger recognition 与同位语从句 emotions aren’t binary",
      "破折号补充主句：feelings that may be advantageous in one context may be harmful in another"
    ],
    "verbs": [
      {
        "chunk": "has been",
        "gloss": "存在、出现（存在句）",
        "dir": "flat"
      },
      {
        "chunk": "rethinking",
        "gloss": "重新思考（把旧判断收回再审）",
        "dir": "in"
      },
      {
        "chunk": "can serve",
        "gloss": "能起作用（发挥功能）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "说（把观点给出）",
        "dir": "out"
      },
      {
        "chunk": "may be advantageous",
        "gloss": "可能有利（带来好处）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "adding",
        "judge": "递进：在前一判断上再追加一层更高的解释"
      },
      {
        "word": "in one context … in another",
        "judge": "比较基准：同一情绪两种情境对照"
      },
      {
        "word": "or",
        "judge": "钉范围：revival 与 rethinking 指同一现象，收窄所指"
      }
    ],
    "reading": "瓦伊什 对 内疚研究 给出「正在被重新评估」的判断，方向正（为内疚翻案）",
    "predict": "若出题，正确项必是「情绪作用因情境而异、可完全相反」方向",
    "gist10": "情绪并非非好即坏",
    "traps": [
      {
        "type": "偷换概念",
        "text": "情绪的性质是固定不变的",
        "by": "aren’t binary 与 in one context … in another"
      },
      {
        "type": "正反颠倒",
        "text": "研究者认为内疚在任何情境下都有害",
        "by": "may be advantageous … may be harmful（两面并存）"
      },
      {
        "type": "过度推断",
        "text": "所有情绪都已被证明有益",
        "by": "may（只是可能，未被证实）"
      }
    ]
  },
  "y2019-r1-p2-s5": {
    "clauses": [
      "主句：Jealousy and anger may have evolved",
      "非谓语（不定式）：to alert us to important inequalities（目的状语）",
      "介词短语（插入语）：for example",
      "固定搭配内部：alert sb to sth"
    ],
    "verbs": [
      {
        "chunk": "may have evolved",
        "gloss": "可能演化而成（推测来源）",
        "dir": "flat"
      },
      {
        "chunk": "alert",
        "gloss": "发出警示（把信号送出）",
        "dir": "out"
      },
      {
        "chunk": "alert us to",
        "gloss": "使我们注意到（把注意力引向）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "for example",
        "judge": "递进：举例为「情绪非二元」加码"
      },
      {
        "word": "may",
        "judge": "钉范围：把断言收窄为可能性"
      }
    ],
    "reading": "嫉妒与愤怒 对 我们 发出不平等警示，方向往外（向外提示环境问题）",
    "predict": "若出题，正确项必是「负面情绪也有提醒功能」方向",
    "gist10": "嫉妒愤怒也有功用",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "嫉妒与愤怒只会带来破坏",
        "by": "to alert us to important inequalities"
      },
      {
        "type": "过度推断",
        "text": "嫉妒与愤怒一定能消除不平等",
        "by": "alert（只是提醒，未说解决）"
      },
      {
        "type": "偷换概念",
        "text": "情绪是为提醒我们注意收入差距而生",
        "by": "important inequalities（范围大于收入差距）"
      }
    ]
  },
  "y2019-r1-p2-s6": {
    "clauses": [
      "主句：happiness can be destructive",
      "修饰层：Too much 作前置定语",
      "本句无从句、无非谓语"
    ],
    "verbs": [
      {
        "chunk": "can be",
        "gloss": "可能是（推测）",
        "dir": "flat"
      },
      {
        "chunk": "can be destructive",
        "gloss": "可能具破坏性（负面判定）",
        "dir": "in"
      },
      {
        "chunk": "be destructive",
        "gloss": "造成破坏（向内侵蚀）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Too much",
        "judge": "钉范围：只在「过量」这一条件下成立"
      },
      {
        "word": "can",
        "judge": "钉范围：可能性而非必然性"
      }
    ],
    "reading": "过量快乐 对 人 造成侵蚀，方向反（正面情绪过量转为伤害）",
    "predict": "若出题，正确项必是「好情绪过量也有害」方向",
    "gist10": "快乐过量也会有害",
    "traps": [
      {
        "type": "过度推断",
        "text": "快乐本身就是有害的",
        "by": "Too much（限定过量，不是快乐本身）"
      },
      {
        "type": "正反颠倒",
        "text": "快乐越多越有益",
        "by": "can be destructive"
      },
      {
        "type": "偷换概念",
        "text": "所有正面情绪都会带来破坏",
        "by": "happiness（只举快乐一例）"
      }
    ]
  },
  "y2019-r1-p3-s1": {
    "clauses": [
      "主句：guilt can encourage humans …",
      "介词短语（方式状语）：by prompting us …",
      "非谓语（不定式）：to think more deeply about our goodness（prompt 的宾补）",
      "非谓语（并列不定式）：to make up for errors / (to) fix relationships（encourage 的宾补）"
    ],
    "verbs": [
      {
        "chunk": "can encourage",
        "gloss": "能激励（把动力给出）",
        "dir": "out"
      },
      {
        "chunk": "prompting",
        "gloss": "推动、促使（向外推力）",
        "dir": "out"
      },
      {
        "chunk": "think",
        "gloss": "反思（向内审视）",
        "dir": "in"
      },
      {
        "chunk": "make up for",
        "gloss": "弥补（把缺口补回）",
        "dir": "in"
      },
      {
        "chunk": "fix",
        "gloss": "修复（把关系收回原状）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：在上段结论上再加一层正面功能"
      },
      {
        "word": "by",
        "judge": "钉范围：把作用方式限定为「促使反思」"
      }
    ],
    "reading": "内疚 对 人们 施加推力，促其反思并补救，方向正（把行为拉回正轨）",
    "predict": "若出题，正确项必是「内疚促人反思并弥补」方向",
    "gist10": "内疚促人弥补过错",
    "traps": [
      {
        "type": "偷换概念",
        "text": "内疚直接替人修复关系",
        "by": "encourage humans to fix（是人去修，不是内疚去修）"
      },
      {
        "type": "正反颠倒",
        "text": "内疚让人只反思不行动",
        "by": "make up for errors and fix relationships"
      },
      {
        "type": "无中生有",
        "text": "反思越深，关系必然修复",
        "by": "can encourage（只是可能促成）"
      }
    ]
  },
  "y2019-r1-p3-s2": {
    "clauses": [
      "主句：Guilt can help hold a cooperative species together",
      "非谓语（省略 to 的不定式）：(to) hold a cooperative species together",
      "插入语（介词短语）：in other words"
    ],
    "verbs": [
      {
        "chunk": "can help",
        "gloss": "有助于（给出支持）",
        "dir": "out"
      },
      {
        "chunk": "hold",
        "gloss": "使保持（维持状态）",
        "dir": "in"
      },
      {
        "chunk": "hold … together",
        "gloss": "使凝聚不散（向心收拢）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "in other words",
        "judge": "递进：把上句换一种说法并提升抽象层级"
      }
    ],
    "reading": "内疚 对 合作群体 起凝聚作用，方向往里（把人收在一起）",
    "predict": "若出题，正确项必是「内疚维系群体合作」方向",
    "gist10": "内疚黏合合作群体",
    "traps": [
      {
        "type": "字面含义",
        "text": "内疚把人们一起拿在手里",
        "by": "hold … together 是「使不散」，非字面抓握"
      },
      {
        "type": "过度推断",
        "text": "没有内疚，人类社会必然崩溃",
        "by": "can help（只说有助于，未说唯一条件）"
      },
      {
        "type": "偷换概念",
        "text": "内疚让个体更愿意独处",
        "by": "cooperative / together（指向群体合作）"
      }
    ]
  },
  "y2019-r1-p3-s3": {
    "clauses": [
      "主句：It is a kind of social glue",
      "指代还原：It ＝ guilt",
      "本句无从句、无非谓语"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（系动词，作定性）",
        "dir": "flat"
      },
      {
        "chunk": "is a kind of",
        "gloss": "属于一种（弱化绝对化）",
        "dir": "flat"
      },
      {
        "chunk": "social glue",
        "gloss": "起黏合作用（比喻性动作）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "a kind of",
        "judge": "钉范围：弱化为「一种」，不是唯一"
      }
    ],
    "reading": "内疚 对 社会 起黏合作用，方向往里（把成员收拢在一起）",
    "predict": "若出题，正确项必是「内疚把社会黏合起来」方向",
    "gist10": "内疚是社会黏合剂",
    "traps": [
      {
        "type": "字面含义",
        "text": "内疚是一种可以粘东西的胶水",
        "by": "a kind of social glue（比喻，非实物）"
      },
      {
        "type": "以偏概全",
        "text": "内疚是维系社会的唯一力量",
        "by": "a kind of（只是一种，非唯一）"
      },
      {
        "type": "无中生有",
        "text": "实验证明内疚能提高社会生产力",
        "by": "social glue（只说黏合，未提生产力）"
      }
    ]
  },
  "y2019-r1-p4-s1": {
    "clauses": [
      "主句：guilt is an opportunity",
      "非谓语（-ed）：Viewed in this light（条件/方式状语，逻辑主语 guilt）",
      "介词短语：in this light（视角限定）"
    ],
    "verbs": [
      {
        "chunk": "Viewed",
        "gloss": "被看待（视角性判断）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（系动词）",
        "dir": "flat"
      },
      {
        "chunk": "is an opportunity",
        "gloss": "被定性为机会（给出改进余地）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "in this light",
        "judge": "钉范围：限定判断所依据的视角"
      }
    ],
    "reading": "作者 对 内疚 给出正面定性，方向正（从负担转为机会）",
    "predict": "若出题，正确项必是「内疚可被当作改进机会」方向",
    "gist10": "内疚是一个机会",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "内疚是一种无法摆脱的负担",
        "by": "is an opportunity（与上段 bad rap 相反）"
      },
      {
        "type": "偷换概念",
        "text": "内疚本身就是一次成功",
        "by": "an opportunity（只是机会，不是结果）"
      },
      {
        "type": "无中生有",
        "text": "抓住机会的人一定会成功",
        "by": "an opportunity（未提结果）"
      }
    ]
  },
  "y2019-r1-p4-s2": {
    "clauses": [
      "主句：Work suggests that …",
      "同位语（名词短语）：a psychology professor at the University of Toronto",
      "宾语从句：guilt may compensate for an emotional deficiency",
      "介词短语（后置定语）：by Tina Malti"
    ],
    "verbs": [
      {
        "chunk": "suggests",
        "gloss": "表明（把结论给出）",
        "dir": "out"
      },
      {
        "chunk": "may compensate for",
        "gloss": "或许能弥补（把缺口补上）",
        "dir": "in"
      },
      {
        "chunk": "compensate for",
        "gloss": "补足（向里填）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "by Tina Malti",
        "judge": "钉范围：把结论限定为这位研究者的成果"
      },
      {
        "word": "may",
        "judge": "钉范围：推测而非断言"
      }
    ],
    "reading": "内疚 对 情感缺失 起填补作用，方向往里（把缺口补上）",
    "predict": "若出题，正确项必是「内疚能弥补情感缺失」方向",
    "gist10": "内疚可补情感缺失",
    "traps": [
      {
        "type": "偷换概念",
        "text": "内疚会加剧情感缺失",
        "by": "compensate for（是补，不是加重）"
      },
      {
        "type": "过度推断",
        "text": "内疚能彻底治愈情感缺失",
        "by": "may compensate（或许弥补，非根治）"
      },
      {
        "type": "答非所问",
        "text": "马尔蒂本人情感缺失",
        "by": "Work by Tina Malti（研究主体，非研究对象）"
      }
    ]
  },
  "y2019-r1-p4-s3": {
    "clauses": [
      "主句：Malti and others have shown that …",
      "宾语从句：guilt and sympathy may represent different pathways",
      "介词短语（范围状语）：In a number of studies",
      "介词短语（后置定语）：to cooperation and sharing"
    ],
    "verbs": [
      {
        "chunk": "have shown",
        "gloss": "已表明（把证据给出）",
        "dir": "out"
      },
      {
        "chunk": "may represent",
        "gloss": "可能代表（构成）",
        "dir": "flat"
      },
      {
        "chunk": "represent different pathways",
        "gloss": "构成不同路径（并列关系）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In a number of studies",
        "judge": "钉范围：限定证据来自多项研究"
      },
      {
        "word": "may",
        "judge": "钉范围：保留推测语气"
      }
    ],
    "reading": "马尔蒂等人 对 两种情绪 作出并列定性，方向中性（两条路径同等有效）",
    "predict": "若出题，正确项必是「同情与内疚都能通向合作」方向",
    "gist10": "内疚同情两条路径",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "内疚会阻碍合作与分享",
        "by": "pathways to cooperation and sharing"
      },
      {
        "type": "以偏概全",
        "text": "合作只有同情这一条路径",
        "by": "different pathways（是两条，非一条）"
      },
      {
        "type": "偷换概念",
        "text": "内疚与同情是同一回事",
        "by": "different pathways（不同路径，非同一）"
      }
    ]
  },
  "y2019-r1-p4-s4": {
    "clauses": [
      "主句：Some kids may make up for that shortfall",
      "定语从句：who are low in sympathy",
      "介词短语（方式状语）：by experiencing more guilt（experiencing 为动名词）",
      "非限制性定语从句：which can rein in their nastier impulses"
    ],
    "verbs": [
      {
        "chunk": "are low",
        "gloss": "偏低（状态描述）",
        "dir": "flat"
      },
      {
        "chunk": "may make up for",
        "gloss": "可能弥补（补足缺口）",
        "dir": "in"
      },
      {
        "chunk": "experiencing",
        "gloss": "体验（把情绪收进心里）",
        "dir": "in"
      },
      {
        "chunk": "can rein in",
        "gloss": "能约束（把冲动勒住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Some",
        "judge": "钉范围：只限部分孩子，不是全部"
      },
      {
        "word": "by",
        "judge": "钉范围：把手段限定为「体验更多内疚」"
      },
      {
        "word": "which",
        "judge": "递进：在「弥补」之后追加「约束冲动」的功能"
      }
    ],
    "reading": "内疚 对 同情不足的孩子 起补偿与约束作用，方向往里（向内约束冲动）",
    "predict": "若出题，正确项必是「内疚能弥补同情不足并约束冲动」方向",
    "gist10": "内疚约束恶劣冲动",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有孩子都靠内疚弥补同情",
        "by": "Some kids（只是部分）"
      },
      {
        "type": "偷换概念",
        "text": "内疚会让孩子的冲动更强",
        "by": "rein in their nastier impulses（是约束，非增强）"
      },
      {
        "type": "过度推断",
        "text": "内疚能彻底消除恶劣冲动",
        "by": "can rein in（只是勒住，未说消除）"
      }
    ]
  },
  "y2019-r1-p4-s5": {
    "clauses": [
      "主句：High sympathy can substitute for low guilt",
      "承接成分：And vice versa（回指上句并反转主宾）",
      "冒号后为对 vice versa 的展开"
    ],
    "verbs": [
      {
        "chunk": "can substitute for",
        "gloss": "可以替代（顶上缺口）",
        "dir": "in"
      },
      {
        "chunk": "can substitute",
        "gloss": "能够补位（可能性）",
        "dir": "in"
      },
      {
        "chunk": "substitute for low guilt",
        "gloss": "顶替低内疚（把空位填上）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "vice versa",
        "judge": "比较基准：与上句互为镜像，主宾对调"
      },
      {
        "word": "And",
        "judge": "递进：在「内疚补同情」之外再加「同情补内疚」"
      }
    ],
    "reading": "强同情 对 弱内疚 形成替代，方向往里（把缺口补上）",
    "predict": "若出题，正确项必是「同情与内疚可互相替代」方向",
    "gist10": "同情可替代内疚",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "内疚越强的人同情心越弱",
        "by": "vice versa（只说可替代，非反比关系）"
      },
      {
        "type": "偷换概念",
        "text": "同情与内疚是完全相同的情感",
        "by": "substitute for（可替代，不等于同一）"
      },
      {
        "type": "过度推断",
        "text": "同情心强的人就不会感到内疚",
        "by": "can（只是可能替代）"
      }
    ]
  },
  "y2019-r1-p5-s1": {
    "clauses": [
      "主句：Malti looked at 244 children",
      "介词短语（范围状语）：In a 2014 study",
      "插入语：for example"
    ],
    "verbs": [
      {
        "chunk": "looked at",
        "gloss": "考察、研究（把对象纳入观察）",
        "dir": "in"
      },
      {
        "chunk": "looked",
        "gloss": "把目光投向（聚焦）",
        "dir": "in"
      },
      {
        "chunk": "looked at 244 children",
        "gloss": "纳入 244 名受试",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In a 2014 study",
        "judge": "钉范围：限定时间与出处"
      },
      {
        "word": "for example",
        "judge": "递进：以实例支撑上段结论"
      }
    ],
    "reading": "马尔蒂 对 244 名儿童 实施考察，方向中性（只交代实验对象）",
    "predict": "若出题，正确项必是「证据来自对儿童的实证研究」方向",
    "gist10": "马尔蒂做了观察实验",
    "traps": [
      {
        "type": "字面含义",
        "text": "马尔蒂只是看了孩子们一眼",
        "by": "In a 2014 study（是研究中的考察）"
      },
      {
        "type": "偷换概念",
        "text": "2014 年的研究由儿童完成",
        "by": "Malti looked at … children（研究者是马尔蒂）"
      },
      {
        "type": "无中生有",
        "text": "研究对象共 2440 名",
        "by": "244（数字固定，不可放大）"
      }
    ]
  },
  "y2019-r1-p5-s2": {
    "clauses": [
      "主句：she rated each child’s overall sympathy level and his or her tendency",
      "非谓语（-ing）：Using caregiver assessments and the children’s self-observations（方式状语）",
      "非谓语（不定式）：to feel negative emotions（后置定语修饰 tendency）",
      "介词短语：after moral transgressions"
    ],
    "verbs": [
      {
        "chunk": "Using",
        "gloss": "借助（把材料拿来用）",
        "dir": "in"
      },
      {
        "chunk": "rated",
        "gloss": "评分（把判断给出）",
        "dir": "out"
      },
      {
        "chunk": "to feel",
        "gloss": "感到（把情绪收进心里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "after",
        "judge": "钉范围：限定负面情绪出现的时间条件"
      },
      {
        "word": "and",
        "judge": "递进：在同情水平之外再测一项内疚倾向"
      }
    ],
    "reading": "研究者 对 儿童 的两项指标 打分，方向中性（测量而非干预）",
    "predict": "若出题，正确项必是「研究者同时测量同情与内疚倾向」方向",
    "gist10": "评估同情与内疚倾向",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究者只测了同情水平",
        "by": "and his or her tendency to feel negative emotions"
      },
      {
        "type": "过度推断",
        "text": "评分说明孩子已有道德缺陷",
        "by": "tendency（只是倾向，非定性）"
      },
      {
        "type": "字面含义",
        "text": "越界行为发生在评分之后",
        "by": "after moral transgressions（指情绪出现于越界之后）"
      }
    ]
  },
  "y2019-r1-p5-s3": {
    "clauses": [
      "主句：the kids were handed chocolate coins",
      "并列谓语：(were) given a chance（省略 were）",
      "非谓语（不定式）：to share them with an anonymous child（定语修饰 chance）",
      "介词短语：with an anonymous child"
    ],
    "verbs": [
      {
        "chunk": "were handed",
        "gloss": "被发到手上（东西给出）",
        "dir": "out"
      },
      {
        "chunk": "(were) given",
        "gloss": "被给予（机会给出）",
        "dir": "out"
      },
      {
        "chunk": "to share",
        "gloss": "分出去（把东西让出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Then",
        "judge": "钉范围：把这一步限定在上一步之后"
      },
      {
        "word": "with an anonymous child",
        "judge": "钉范围：限定分享对象是陌生孩子"
      }
    ],
    "reading": "研究者 对 儿童 发放物品与机会，方向往外（把资源交到孩子手上）",
    "predict": "若出题，正确项必是「孩子获得可分享的资源」方向",
    "gist10": "孩子获币可与人分享",
    "traps": [
      {
        "type": "偷换概念",
        "text": "孩子自己买了巧克力币",
        "by": "were handed（是被发放，不是自购）"
      },
      {
        "type": "无中生有",
        "text": "孩子必须把巧克力币全部送出",
        "by": "a chance to share（只是机会，非强制）"
      },
      {
        "type": "过度推断",
        "text": "拿到巧克力币的孩子全都分享了",
        "by": "a chance to share（只是给了机会，实际分享在下句）"
      }
    ]
  },
  "y2019-r1-p5-s4": {
    "clauses": [
      "主句：how much they shared appeared to turn on …（主语从句作主语）",
      "主语从句：how much they shared",
      "非谓语（不定式）：to turn on …（作表语）",
      "宾语从句：how inclined they were to feel guilty",
      "非谓语（不定式）：to feel guilty（修饰 inclined）"
    ],
    "verbs": [
      {
        "chunk": "shared",
        "gloss": "分享（把东西分出）",
        "dir": "out"
      },
      {
        "chunk": "appeared",
        "gloss": "似乎（弱化断言）",
        "dir": "flat"
      },
      {
        "chunk": "to turn on",
        "gloss": "取决于（把结果系于条件）",
        "dir": "in"
      },
      {
        "chunk": "were inclined",
        "gloss": "有……倾向（向某方向偏）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "For the low-sympathy kids",
        "judge": "钉范围：限定结论只适用于同情弱者"
      },
      {
        "word": "appeared to",
        "judge": "钉范围：把结论弱化为「似乎」"
      }
    ],
    "reading": "分享量 对 内疚倾向 形成依赖，方向中性（相关性判断，非因果断言）",
    "predict": "若出题，正确项必是「低同情者的分享取决于内疚倾向」方向",
    "gist10": "分享多少取决于内疚",
    "traps": [
      {
        "type": "偷换概念",
        "text": "所有孩子的分享都取决于内疚",
        "by": "For the low-sympathy kids（限定对象）"
      },
      {
        "type": "过度推断",
        "text": "内疚必然导致更多分享",
        "by": "appeared to（似乎，非必然）"
      },
      {
        "type": "字面含义",
        "text": "分享行为打开了某个开关",
        "by": "turn on 意为「取决于」"
      }
    ]
  },
  "y2019-r1-p5-s5": {
    "clauses": [
      "主句：The guilt-prone ones shared more",
      "让步状语从句：even though they hadn’t magically become more sympathetic to the other child’s deprivation",
      "介词短语：to the other child’s deprivation"
    ],
    "verbs": [
      {
        "chunk": "shared",
        "gloss": "分享（把东西分出去）",
        "dir": "out"
      },
      {
        "chunk": "hadn’t become",
        "gloss": "并未变成（否定变化）",
        "dir": "flat"
      },
      {
        "chunk": "become more sympathetic",
        "gloss": "变得更有同情（向对方生出关切）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "even though",
        "judge": "让步只取主句：从句让路，结论落在「分享更多」"
      },
      {
        "word": "more",
        "judge": "比较基准：与同情水平更高的孩子相比分享更多"
      }
    ],
    "reading": "易内疚的孩子 对 同伴 分享更多，方向往外（把东西给出）",
    "predict": "若出题，正确项必是「分享增加不是因同情提高，而是因内疚」方向",
    "gist10": "易内疚者分享更多",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这些孩子因为更同情对方才分享更多",
        "by": "even though … hadn’t become more sympathetic"
      },
      {
        "type": "偷换概念",
        "text": "易内疚的孩子同情心天生更强",
        "by": "hadn’t magically become more sympathetic（明确否认）"
      },
      {
        "type": "过度推断",
        "text": "内疚一定会让人分享全部所得",
        "by": "shared more（只是更多，非全部）"
      }
    ]
  },
  "y2019-r1-p6-s1": {
    "clauses": [
      "引语主句：That’s good news",
      "转述框架：Malti says",
      "本句无从句、无非谓语"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（系动词）",
        "dir": "flat"
      },
      {
        "chunk": "is good news",
        "gloss": "判定为好消息（正面评价）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "说（把评价给出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "That",
        "judge": "钉范围：把评价对象锁定为上一句的发现"
      }
    ],
    "reading": "马尔蒂 对 实验发现 给出正面评价，方向正（称之为好消息）",
    "predict": "若出题，正确项必是「研究者视该发现为积极结果」方向",
    "gist10": "马尔蒂称这是好消息",
    "traps": [
      {
        "type": "偷换概念",
        "text": "马尔蒂在宣布一项新的实验数据",
        "by": "good news（是对已有发现的评价）"
      },
      {
        "type": "无中生有",
        "text": "该发现已可直接用于教育实践",
        "by": "says（只说这是好消息，未提应用）"
      },
      {
        "type": "过度推断",
        "text": "内疚越多越有利于孩子成长",
        "by": "is good news（只就「分享更多」这一结果而言）"
      }
    ]
  },
  "y2019-r1-p6-s2": {
    "clauses": [
      "主句：We can be prosocial",
      "原因状语从句：because we caused harm",
      "原因状语从句并列分句：and we feel regret"
    ],
    "verbs": [
      {
        "chunk": "can be",
        "gloss": "能够是（可能性）",
        "dir": "flat"
      },
      {
        "chunk": "caused",
        "gloss": "造成（把伤害施予外）",
        "dir": "out"
      },
      {
        "chunk": "feel",
        "gloss": "感到（把情绪收进心里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "因果：伤害与后悔是亲社会行为的原因"
      },
      {
        "word": "and",
        "judge": "递进：在「造成伤害」之外再补「感到后悔」"
      }
    ],
    "reading": "我们 对 他人 曾造成伤害并心生后悔，方向转正（由伤害转向向善）",
    "predict": "若出题，正确项必是「内疚与后悔可转化为亲社会行为」方向",
    "gist10": "因伤害后悔仍向善",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "造成伤害的人无法再亲社会",
        "by": "can be prosocial（仍能）"
      },
      {
        "type": "偷换概念",
        "text": "亲社会的前提是从未伤害过别人",
        "by": "because we caused harm（恰恰是伤害之后）"
      },
      {
        "type": "以偏概全",
        "text": "所有犯过错的人都会变好",
        "by": "can（只是可能）"
      }
    ]
  }
};

window.KAOYAN_VERB_2019.reading2 = {
  "y2019-r2-p1-s1": {
    "clauses": [
      "主句：Forests give us shade, quiet and one of the harder challenges",
      "介词短语：in the fight against climate change 修饰 challenges",
      "介词嵌套：against climate change 限定 the fight",
      "并列：shade / quiet / one of the harder challenges 三项共作 give 的直接宾语"
    ],
    "verbs": [
      {
        "chunk": "give us shade, quiet",
        "gloss": "给予荫蔽与宁静",
        "dir": "out"
      },
      {
        "chunk": "give us one of the harder challenges",
        "gloss": "把更难的挑战一并抛给人类",
        "dir": "out"
      },
      {
        "chunk": "the fight against climate change",
        "gloss": "与气候变化对抗（名词化的“打”）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：前两项是馈赠，第三项才是本文要打的仗"
      },
      {
        "word": "against",
        "judge": "钉范围：把 fight 的对手锁定为 climate change"
      }
    ],
    "reading": "森林 对 人类 既给荫蔽宁静、又抛来难题，方向往外（把挑战甩给人类）",
    "predict": "若出题，正确项必是“森林也可能成为威胁或难题”方向",
    "gist10": "森林馈赠里藏着难题",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "森林只带来好处，与气候问题无关",
        "by": "one of the harder challenges"
      },
      {
        "type": "以偏概全",
        "text": "所有森林都必然威胁气候",
        "by": "one of the harder challenges（只说是一项挑战，未断言全部森林成害）"
      },
      {
        "type": "字面含义",
        "text": "森林真的把礼物和挑战递到人手上",
        "by": "give（此处是比喻性的“带来”，非实物赠予）"
      }
    ]
  },
  "y2019-r2-p1-s2": {
    "clauses": [
      "让步状语从句：Even as we humans count on forests to soak up …",
      "定语从句：we produce（省略关系词，修饰 the carbon dioxide）",
      "主句：we are threatening their ability to do so",
      "非谓语（不定式）：to soak up …（count on 的宾补）／to do so（ability 的后置定语）"
    ],
    "verbs": [
      {
        "chunk": "count on",
        "gloss": "指望、依赖（把希望寄托在森林身上）",
        "dir": "in"
      },
      {
        "chunk": "soak up",
        "gloss": "吸收（把碳收进自身）",
        "dir": "in"
      },
      {
        "chunk": "produce",
        "gloss": "产生、排放",
        "dir": "out"
      },
      {
        "chunk": "are threatening",
        "gloss": "正在威胁（向外施加压力）",
        "dir": "out"
      },
      {
        "chunk": "to do so",
        "gloss": "照做，即继续吸碳",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "even as",
        "judge": "让步只取主句：前半承认“我们依赖森林”，主句“我们正在破坏”才是立场"
      }
    ],
    "reading": "人类 对 森林 一边依赖一边施压，方向相反（索取与破坏同时发生）",
    "predict": "若出题，正确项必是“人类在削弱森林吸碳能力”方向",
    "gist10": "依赖森林却在毁它",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人类正在帮助森林增强吸碳能力",
        "by": "are threatening their ability"
      },
      {
        "type": "偷换概念",
        "text": "人类威胁的是森林的面积",
        "by": "their ability to do so（威胁的是能力，不是面积）"
      },
      {
        "type": "过度推断",
        "text": "森林已经完全丧失吸碳能力",
        "by": "are threatening（只是构成威胁，未言已丧失）"
      }
    ]
  },
  "y2019-r2-p1-s3": {
    "clauses": [
      "主句：The climate change could leave us with forests",
      "定语从句：we are hastening（省略关系词，修饰 The climate change）",
      "定语从句：that emit more carbon than they absorb",
      "比较状语从句：than they absorb（后省略 carbon）"
    ],
    "verbs": [
      {
        "chunk": "are hastening",
        "gloss": "加速（把变化往前推）",
        "dir": "out"
      },
      {
        "chunk": "could leave us with",
        "gloss": "使我们最终落得",
        "dir": "out"
      },
      {
        "chunk": "emit",
        "gloss": "排放",
        "dir": "out"
      },
      {
        "chunk": "absorb",
        "gloss": "吸收",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "than",
        "judge": "比较基准：以“吸收量”为基准衡量“排放量”"
      },
      {
        "word": "one day",
        "judge": "钉范围：把后果限定在未来某一天，不是当下"
      }
    ],
    "reading": "气候变化 对 人类 留下“排多于吸”的森林，方向反（森林由帮手变隐患）",
    "predict": "若出题，正确项必是“森林可能反过来成为碳源或威胁”方向",
    "gist10": "森林或反成碳源",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "森林将吸收比排放更多的碳",
        "by": "emit more carbon than they absorb"
      },
      {
        "type": "无中生有",
        "text": "森林会立刻全部变成碳源",
        "by": "could one day（只是可能、某天）"
      },
      {
        "type": "偷换概念",
        "text": "是森林在加速气候变化",
        "by": "we are hastening（加速者是人类）"
      }
    ]
  },
  "y2019-r2-p2-s1": {
    "clauses": [
      "分句一：there is a way out of this trap",
      "分句二：it involves striking a subtle balance",
      "非谓语（动名词）：striking a subtle balance（作 involves 的宾语）",
      "介词短语：out of this trap 后置修饰 way"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "存在（有出路）",
        "dir": "flat"
      },
      {
        "chunk": "involves",
        "gloss": "需要、包含（把平衡纳入要求）",
        "dir": "in"
      },
      {
        "chunk": "striking",
        "gloss": "达成、拿捏（平衡）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：有出路是让步，真正的条件“要平衡”在后"
      },
      {
        "word": "out of",
        "judge": "钉范围：把 way 限定为“脱离这一困境”的那条"
      }
    ],
    "reading": "出路 对 人类 提出“拿捏平衡”的条件，方向往里（要求克制与校准）",
    "predict": "若出题，正确项必是“有出路但须维持微妙平衡”方向",
    "gist10": "出路在于微妙平衡",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这一困境根本没有解决办法",
        "by": "there is a way out of this trap"
      },
      {
        "type": "过度推断",
        "text": "这种平衡很容易达成",
        "by": "subtle（微妙，暗含难拿捏）"
      },
      {
        "type": "答非所问",
        "text": "文章已给出具体操作步骤",
        "by": "involves striking a balance（只给原则，未给步骤）"
      }
    ]
  },
  "y2019-r2-p2-s2": {
    "clauses": [
      "主句：Helping forests flourish may require reducing their capacity",
      "非谓语（动名词）：Helping forests flourish（作主语）",
      "非谓语（不定式）：flourish（省略 to，作 help 的宾补）",
      "非谓语（不定式）：to absorb carbon（作 capacity 的后置定语）"
    ],
    "verbs": [
      {
        "chunk": "Helping … flourish",
        "gloss": "促使森林繁茂（培育）",
        "dir": "in"
      },
      {
        "chunk": "may require",
        "gloss": "可能需要（把条件收向自身）",
        "dir": "in"
      },
      {
        "chunk": "reducing",
        "gloss": "降低、调小",
        "dir": "in"
      },
      {
        "chunk": "to absorb",
        "gloss": "吸收（把碳收进体内）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：把森林的身份锁定为“碳汇”"
      },
      {
        "word": "now",
        "judge": "钉范围：把“降低”限定在当前，与 long into the future 形成对照"
      }
    ],
    "reading": "人类 对 森林当前吸碳能力 主动做减法，方向往里（先收后放）",
    "predict": "若出题，正确项必是“需暂时降低当下吸碳能力”方向",
    "gist10": "先减当前吸碳力",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "应当尽量提高当下的吸碳能力",
        "by": "reducing their capacity to absorb carbon now"
      },
      {
        "type": "偷换概念",
        "text": "要减少森林的面积",
        "by": "their capacity（降的是能力，不是面积）"
      },
      {
        "type": "过度推断",
        "text": "降低吸碳能力必定有益无害",
        "by": "may require（只是可能的要求）"
      }
    ]
  },
  "y2019-r2-p2-s3": {
    "clauses": [
      "主句：California is leading the way",
      "方式状语从句：as it does on so many climate efforts",
      "非谓语（动名词）：figuring out the details（作 in 的宾语）",
      "介词短语：on so many climate efforts 修饰 does"
    ],
    "verbs": [
      {
        "chunk": "is leading the way",
        "gloss": "带头、率先探路",
        "dir": "out"
      },
      {
        "chunk": "does",
        "gloss": "做（替代 is leading the way）",
        "dir": "out"
      },
      {
        "chunk": "figuring out",
        "gloss": "弄清楚（把细节收进来搞明白）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "比较基准：以加州在其他气候事务上的做法为参照"
      },
      {
        "word": "in",
        "judge": "钉范围：把“带头”限定在厘清细节这件事上"
      }
    ],
    "reading": "加州 对 气候事务 带头厘清细节，方向正（主动向外引领）",
    "predict": "若出题，正确项必是“加州率先示范、着手落实细节”方向",
    "gist10": "加州带头厘清细节",
    "traps": [
      {
        "type": "偷换概念",
        "text": "加州只是口头表态、没有行动",
        "by": "is leading the way ... in figuring out the details"
      },
      {
        "type": "以偏概全",
        "text": "只有加州在应对气候问题",
        "by": "as it does on so many climate efforts（只说它一贯如此，未排除他州）"
      },
      {
        "type": "过度推断",
        "text": "加州的方案已被全美效仿",
        "by": "is leading（领先不等于已被效仿）"
      }
    ]
  },
  "y2019-r2-p3-s1": {
    "clauses": [
      "主句：The state’s proposed Forest Carbon Plan aims to double efforts",
      "非谓语（不定式）：to double efforts（作 aims 的宾语）",
      "非谓语（不定式）：to thin out young trees and clear brush（作 efforts 的定语）",
      "介词短语：in parts of the forest（限定范围）"
    ],
    "verbs": [
      {
        "chunk": "proposed",
        "gloss": "拟议中的（尚未定案）",
        "dir": "flat"
      },
      {
        "chunk": "aims to double",
        "gloss": "旨在加倍（把投入向外加码）",
        "dir": "out"
      },
      {
        "chunk": "to thin out",
        "gloss": "疏伐（把幼树间掉）",
        "dir": "out"
      },
      {
        "chunk": "clear brush",
        "gloss": "清除灌木",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：疏伐与清灌木是同一套“减密”动作"
      },
      {
        "word": "in parts of",
        "judge": "钉范围：只限部分林区，不是全域"
      }
    ],
    "reading": "加州计划 对 森林 做疏伐与清理，方向往外（把多余植被清出去）",
    "predict": "若出题，正确项必是“降低林分密度”方向",
    "gist10": "计划疏伐幼树清灌木",
    "traps": [
      {
        "type": "偷换概念",
        "text": "计划要增加树木的数量",
        "by": "thin out / clear（是间伐与清除，方向相反）"
      },
      {
        "type": "无中生有",
        "text": "计划要引进新的树种",
        "by": "原文只有 thin out young trees 与 clear brush"
      },
      {
        "type": "字面含义",
        "text": "double efforts 指工作量精确翻一倍",
        "by": "double efforts（是“加倍努力”的习惯说法，非精确指标）"
      }
    ]
  },
  "y2019-r2-p3-s2": {
    "clauses": [
      "主句：This temporarily lowers carbon-carrying capacity",
      "状语：temporarily（副词，限定 lowers 的时效）",
      "定语：carbon-carrying（复合形容词，修饰 capacity）",
      "指代：This 回指上句的 thinning out 与 clearing brush"
    ],
    "verbs": [
      {
        "chunk": "lowers",
        "gloss": "降低（把容量往下压）",
        "dir": "in"
      },
      {
        "chunk": "carbon-carrying",
        "gloss": "承载碳的（形容词化的“装”）",
        "dir": "flat"
      },
      {
        "chunk": "capacity",
        "gloss": "容纳能力（名词化的“装得下”）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "temporarily",
        "judge": "钉范围：把下降限定为暂时，不是永久"
      }
    ],
    "reading": "疏伐清理 对 森林载碳量 造成短期下降，方向往里（容量被压缩）",
    "predict": "若出题，正确项必是“短期内载碳能力下降”方向",
    "gist10": "疏伐暂时降低载碳",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "疏伐会永久提高载碳量",
        "by": "temporarily lowers"
      },
      {
        "type": "过度推断",
        "text": "载碳能力从此再也恢复不了",
        "by": "temporarily（只是暂时）"
      },
      {
        "type": "偷换概念",
        "text": "下降的是森林的面积",
        "by": "carbon-carrying capacity（降的是能力，不是面积）"
      }
    ]
  },
  "y2019-r2-p3-s3": {
    "clauses": [
      "分句一：the remaining trees draw a greater share of the available moisture",
      "结果分句：so they grow and thrive",
      "非谓语（现在分词）：restoring the forest’s capacity …（结果状语）",
      "非谓语（不定式）：to pull carbon from the air（作 capacity 的后置定语）"
    ],
    "verbs": [
      {
        "chunk": "draw",
        "gloss": "汲取（把水分收进来）",
        "dir": "in"
      },
      {
        "chunk": "grow",
        "gloss": "生长（向外伸展）",
        "dir": "out"
      },
      {
        "chunk": "thrive",
        "gloss": "繁茂、兴旺",
        "dir": "out"
      },
      {
        "chunk": "restoring",
        "gloss": "恢复（把能力补回来）",
        "dir": "in"
      },
      {
        "chunk": "to pull carbon",
        "gloss": "吸碳（把碳拉进体内）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：上句的“降碳”是让步，本句的“恢复”才是重点"
      },
      {
        "word": "so",
        "judge": "因果：分到更多水分 → 长得更壮"
      }
    ],
    "reading": "剩余树木 对 森林 反向补回吸碳能力，方向正（先减后增）",
    "predict": "若出题，正确项必是“减密后树木更壮、吸碳力恢复”方向",
    "gist10": "疏伐后树木更强",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "疏伐使森林永久失去吸碳能力",
        "by": "restoring the forest’s capacity"
      },
      {
        "type": "偷换概念",
        "text": "恢复吸碳力靠的是施肥",
        "by": "draw a greater share of the available moisture"
      },
      {
        "type": "过度推断",
        "text": "所有树都会因疏伐而繁茂",
        "by": "the remaining trees（只说保留下来的那些）"
      }
    ]
  },
  "y2019-r2-p3-s4": {
    "clauses": [
      "主句：Healthy trees are better able to fend off insects",
      "非谓语（不定式）：to fend off insects（补足 able）",
      "状语：also（副词，表并列递进）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定状态）",
        "dir": "flat"
      },
      {
        "chunk": "are better able to",
        "gloss": "更有能力（能力内蓄）",
        "dir": "in"
      },
      {
        "chunk": "fend off",
        "gloss": "挡开、击退（把虫挡在外面）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在上一条益处之上再加一条"
      }
    ],
    "reading": "健康树木 对 昆虫 形成抵御，方向往外（把虫挡在门外）",
    "predict": "若出题，正确项必是“健康树更能抗虫”方向",
    "gist10": "健康树能抗虫",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "健康的树更容易招虫",
        "by": "fend off"
      },
      {
        "type": "偷换概念",
        "text": "抗虫靠的是疏伐这个动作本身",
        "by": "Healthy trees（主体是健康的树，不是疏伐）"
      },
      {
        "type": "无中生有",
        "text": "抗虫能彻底消灭虫害",
        "by": "fend off（只是挡开，不是灭绝）"
      }
    ]
  },
  "y2019-r2-p3-s5": {
    "clauses": [
      "主句（被动）：The landscape is rendered less easily burnable",
      "补足语：burnable 作主语补足语（render + 宾语 + 形容词）",
      "状语：less easily（修饰 burnable 的程度）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定状态）",
        "dir": "flat"
      },
      {
        "chunk": "is rendered",
        "gloss": "被变得（致使状态改变）",
        "dir": "flat"
      },
      {
        "chunk": "burnable",
        "gloss": "可燃烧的（形容词化的“烧”）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "less",
        "judge": "比较基准：与疏伐之前的可燃性相比更弱"
      }
    ],
    "reading": "疏伐 对 林地 压低可燃性，方向往里（把火险收住）",
    "predict": "若出题，正确项必是“林地变得更不易燃”方向",
    "gist10": "林地变得更难燃",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "疏伐让林地更容易着火",
        "by": "less easily burnable"
      },
      {
        "type": "字面含义",
        "text": "林地已经彻底烧不着了",
        "by": "less easily（只是更难，不是不能）"
      },
      {
        "type": "无中生有",
        "text": "疏伐的唯一目的就是防火",
        "by": "less easily burnable（只讲可燃性一项收益）"
      }
    ]
  },
  "y2019-r2-p3-s6": {
    "clauses": [
      "主句（被动）：fewer trees are consumed",
      "让步状语：Even in the event of a fire",
      "比较级：fewer（隐含与未疏伐情形对比）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（被动助动词，构成受事）",
        "dir": "flat"
      },
      {
        "chunk": "are consumed",
        "gloss": "被烧毁、被吞噬",
        "dir": "out"
      },
      {
        "chunk": "in the event of",
        "gloss": "发生（某事件）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "even",
        "judge": "让步只取主句：火灾情形让路，“烧得更少”才是结论"
      },
      {
        "word": "in the event of",
        "judge": "钉范围：把让步限定在“真的起火”这一条件下"
      }
    ],
    "reading": "火灾 对 树木 的消耗更少，方向往里（损失被压住）",
    "predict": "若出题，正确项必是“即便起火，损失也更小”方向",
    "gist10": "起火也烧得更少",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "疏伐后火灾损失更大",
        "by": "fewer trees are consumed"
      },
      {
        "type": "过度推断",
        "text": "疏伐后就不会发生火灾",
        "by": "in the event of a fire（仍假设会起火）"
      },
      {
        "type": "偷换概念",
        "text": "减少的是火灾发生的次数",
        "by": "fewer trees（少的是树，不是火）"
      }
    ]
  },
  "y2019-r2-p4-s1": {
    "clauses": [
      "主句：The need is urgent",
      "介词短语：for such planning（后置修饰 need）",
      "状语：increasingly（修饰 urgent，表程度递增）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定紧迫）",
        "dir": "flat"
      },
      {
        "chunk": "is increasingly urgent",
        "gloss": "日益紧迫（压力加大）",
        "dir": "flat"
      },
      {
        "chunk": "the need for",
        "gloss": "对……的需要（名词化的“要”）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "increasingly",
        "judge": "递进：紧迫程度在持续加码"
      },
      {
        "word": "such",
        "judge": "钉范围：把 planning 锁定为上文那类规划"
      }
    ],
    "reading": "现实 对 规划 施加更紧的时间压力，方向往里（要求被收紧）",
    "predict": "若出题，正确项必是“这类规划越来越紧迫”方向",
    "gist10": "规划需求日益紧迫",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这类规划的紧迫性正在下降",
        "by": "increasingly urgent"
      },
      {
        "type": "偷换概念",
        "text": "紧迫的是资金而不是规划",
        "by": "The need for such planning"
      },
      {
        "type": "过度推断",
        "text": "不规划就必然发生灾难",
        "by": "urgent（只说紧迫，未断言必灾）"
      }
    ]
  },
  "y2019-r2-p4-s2": {
    "clauses": [
      "分句一：drought and insects have killed over 100 million trees in California",
      "独立主格：most of them in 2016 alone",
      "分句二：wildfires have burned hundreds of thousands of acres",
      "时间状语：since 2010（与现在完成时搭配）"
    ],
    "verbs": [
      {
        "chunk": "have killed",
        "gloss": "杀死（把树夺走）",
        "dir": "out"
      },
      {
        "chunk": "have burned",
        "gloss": "烧毁（把林地消耗掉）",
        "dir": "out"
      },
      {
        "chunk": "have (done)",
        "gloss": "已完成（完成体，强调结果已发生）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：虫旱杀树与山火烧林两笔账叠加"
      },
      {
        "word": "Already",
        "judge": "递进：不止紧迫，损失已经发生"
      },
      {
        "word": "alone",
        "judge": "钉范围：把“大部分”压缩到 2016 这一年"
      }
    ],
    "reading": "干旱、虫害与山火 对 加州森林 造成大规模毁伤，方向往外（损失被成批甩出）",
    "predict": "若出题，正确项必是“损失规模巨大且仍在持续”方向",
    "gist10": "旱虫火灾毁林惨重",
    "traps": [
      {
        "type": "偷换概念",
        "text": "一亿棵树死于山火",
        "by": "drought and insects have killed"
      },
      {
        "type": "以偏概全",
        "text": "加州森林已全部毁灭",
        "by": "over 100 million trees（是绝对数量，非全部）"
      },
      {
        "type": "字面含义",
        "text": "most of them 指大多数森林",
        "by": "most of them（them 指那一亿棵死树）"
      }
    ]
  },
  "y2019-r2-p5-s1": {
    "clauses": [
      "主句：California plans to treat 35,000 acres … and 60,000 by 2030",
      "非谓语（不定式）：to treat 35,000 acres …（作 plans 的宾语）",
      "非谓语（过去分词）：financed from the proceeds …（后置修饰计划）",
      "介词短语：from the proceeds of the state’s emissions-permit auctions"
    ],
    "verbs": [
      {
        "chunk": "plans to treat",
        "gloss": "计划治理（把治理动作投向林地）",
        "dir": "out"
      },
      {
        "chunk": "to treat",
        "gloss": "治理（每年处理多少英亩）",
        "dir": "out"
      },
      {
        "chunk": "financed from",
        "gloss": "由……出资（资金往里进）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：2020 与 2030 两个治理目标叠加"
      },
      {
        "word": "by 2020 / by 2030",
        "judge": "钉范围：把目标钉死在两个时间点上"
      }
    ],
    "reading": "加州 对 森林 逐年加码治理投入，方向往外（资源持续投向林地）",
    "predict": "若出题，正确项必是“治理规模扩大且有资金保障”方向",
    "gist10": "治理规模逐年翻倍",
    "traps": [
      {
        "type": "偷换概念",
        "text": "资金来自联邦政府拨款",
        "by": "the state’s emissions-permit auctions（是本州拍卖收益）"
      },
      {
        "type": "过度推断",
        "text": "到 2030 年将治理全部林地",
        "by": "60,000（只是六万英亩）"
      },
      {
        "type": "无中生有",
        "text": "该计划已经开始实施",
        "by": "plans to（仍只是计划）"
      }
    ]
  },
  "y2019-r2-p5-s2": {
    "clauses": [
      "分句一：That is only a small share of the total acreage",
      "定语从句：that could benefit（修饰 the total acreage）",
      "结果分句：so it will be vital to prioritize areas",
      "非谓语（不定式）：to prioritize areas（真正主语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定占比很小）",
        "dir": "flat"
      },
      {
        "chunk": "could benefit",
        "gloss": "可能受益（好处往里收）",
        "dir": "in"
      },
      {
        "chunk": "will be vital",
        "gloss": "将至关重要",
        "dir": "flat"
      },
      {
        "chunk": "to prioritize",
        "gloss": "优先处理（把顺序收拢）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "only",
        "judge": "钉范围：把份额压到“仅仅一小份”"
      },
      {
        "word": "so",
        "judge": "因果：总量远大于已做 → 必须排优先级"
      }
    ],
    "reading": "现实 对 加州 逼出“先救最险”的取舍，方向往里（范围被收紧）",
    "predict": "若出题，正确项必是“优先处理最高风险区域”方向",
    "gist10": "须先治最险区域",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "应平均铺开、治理所有区域",
        "by": "prioritize areas at greatest risk"
      },
      {
        "type": "偷换概念",
        "text": "50 万英亩是已经治理的面积",
        "by": "could benefit（是可能受益，不是已治理）"
      },
      {
        "type": "答非所问",
        "text": "关键是争取更多资金",
        "by": "prioritize（问的是关键做法，答案是排序）"
      }
    ]
  },
  "y2019-r2-p6-s1": {
    "clauses": [
      "主句：The strategy also aims to ensure …",
      "宾语从句：that carbon … is locked away … or burned …",
      "非谓语（过去分词）：removed from the forests（修饰 woody material）",
      "定语从句：that would otherwise run on fossil fuels（修饰 vehicles）"
    ],
    "verbs": [
      {
        "chunk": "aims to ensure",
        "gloss": "力求确保（把目标收进战略）",
        "dir": "in"
      },
      {
        "chunk": "is locked away",
        "gloss": "被封存（把碳锁住）",
        "dir": "in"
      },
      {
        "chunk": "burned",
        "gloss": "被燃烧（烧掉释放能量）",
        "dir": "out"
      },
      {
        "chunk": "removed",
        "gloss": "被取下、伐走",
        "dir": "out"
      },
      {
        "chunk": "would otherwise run on",
        "gloss": "否则会使用（反事实）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在主目标之外再加一条要求"
      },
      {
        "word": "or",
        "judge": "并列选择：封存与燃烧是两条并行出路"
      },
      {
        "word": "otherwise",
        "judge": "取前舍后：现实是烧生物燃料，舍去“用化石燃料”那条反事实"
      }
    ],
    "reading": "战略 对 木材中的碳 一存一烧，方向一进一出（净效果是把碳留住）",
    "predict": "若出题，正确项必是“木材固碳或替代化石燃料”方向",
    "gist10": "木材固碳或作燃料",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这些碳最终被释放进大气",
        "by": "is locked away"
      },
      {
        "type": "过度推断",
        "text": "生物燃料可以完全替代化石燃料",
        "by": "in vehicles that would otherwise run on fossil fuels（只说这类车）"
      },
      {
        "type": "字面含义",
        "text": "locked away 指把东西物理上锁起来",
        "by": "locked away（是封存碳，不是上锁）"
      }
    ]
  },
  "y2019-r2-p6-s2": {
    "clauses": [
      "主句：New research is under way",
      "介词短语：on transportation biofuels（后置修饰 research）",
      "状语：already（强调进展早于预期）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定状态）",
        "dir": "flat"
      },
      {
        "chunk": "is under way",
        "gloss": "正在进行（研究已启动）",
        "dir": "flat"
      },
      {
        "chunk": "research on",
        "gloss": "研究（把对象收进来考察）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "already",
        "judge": "递进：进展比预期更早"
      }
    ],
    "reading": "研究 对 交通生物燃料 已在推进，方向正（工作正在向前走）",
    "predict": "若出题，正确项必是“相关研究已经启动”方向",
    "gist10": "生物燃料研究在推进",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这项研究还没有开始",
        "by": "already ... under way"
      },
      {
        "type": "过度推断",
        "text": "研究已得出可直接应用的结论",
        "by": "under way（只在进行，未言出成果）"
      },
      {
        "type": "偷换概念",
        "text": "研究的是森林碳汇而非交通燃料",
        "by": "on transportation biofuels"
      }
    ]
  },
  "y2019-r2-p7-s1": {
    "clauses": [
      "分句一：State governments are well accustomed to managing forests",
      "分句二：but traditionally they’ve focused on wildlife, watersheds and opportunities",
      "非谓语（动名词）：managing forests（作介词 to 的宾语）",
      "介词短语：for recreation（修饰 opportunities）"
    ],
    "verbs": [
      {
        "chunk": "are accustomed to",
        "gloss": "习惯于（经验已收进手里）",
        "dir": "in"
      },
      {
        "chunk": "managing",
        "gloss": "管理、经营（把林子管起来）",
        "dir": "in"
      },
      {
        "chunk": "have focused on",
        "gloss": "专注于（注意力收拢）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：有经验是让步，关注点偏了才是重点"
      },
      {
        "word": "traditionally",
        "judge": "钉范围：把“只管游憩”限定在传统做法上"
      }
    ],
    "reading": "州政府 对 森林 长期只管野生动物与游憩，方向中性（有能力但目标偏）",
    "predict": "若出题，正确项必是“过去关注点不含碳储存”方向",
    "gist10": "州政府只管游憩",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "州政府一向重视森林固碳",
        "by": "but traditionally they’ve focused on wildlife, watersheds and opportunities for recreation"
      },
      {
        "type": "以偏概全",
        "text": "州政府根本不管理森林",
        "by": "are well accustomed to managing forests"
      },
      {
        "type": "偷换概念",
        "text": "他们关注的是木材产量",
        "by": "wildlife, watersheds and opportunities for recreation"
      }
    ]
  },
  "y2019-r2-p7-s2": {
    "clauses": [
      "主句（部分倒装）：Only recently have they come to see the vital part",
      "非谓语（不定式）：to see the vital part …（作 come 的宾语）",
      "定语从句：forests will have to play …（修饰 the vital part）",
      "非谓语（动名词）：storing carbon（作 in 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "have come to see",
        "gloss": "逐渐认识到（认知收进来）",
        "dir": "in"
      },
      {
        "chunk": "will have to play",
        "gloss": "将要发挥、承担",
        "dir": "out"
      },
      {
        "chunk": "storing",
        "gloss": "储存（把碳收住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "only",
        "judge": "钉范围：把觉醒的时间压到“最近”这一点"
      },
      {
        "word": "recently",
        "judge": "钉范围：与 traditionally 对照，标出转向的时刻"
      }
    ],
    "reading": "州政府 对 森林固碳 刚刚觉醒，方向正（认识开始转向）",
    "predict": "若出题，正确项必是“固碳作用近来才被重视”方向",
    "gist10": "近来才重视森林固碳",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "州政府早就重视森林固碳",
        "by": "Only recently"
      },
      {
        "type": "过度推断",
        "text": "州政府已全面转向固碳管理",
        "by": "come to see（只是认识到，未说已行动）"
      },
      {
        "type": "字面含义",
        "text": "森林将扮演一个角色（像演员）",
        "by": "play the vital part（是“发挥关键作用”）"
      }
    ]
  },
  "y2019-r2-p7-s3": {
    "clauses": [
      "主句：California’s plan should serve as a model",
      "非限制性定语从句：which is expected to be finalized …",
      "非谓语（不定式）：to be finalized（作 is expected 的补足）",
      "介词短语：by the governor / next year（施事与时间）"
    ],
    "verbs": [
      {
        "chunk": "is expected",
        "gloss": "预计（被期待）",
        "dir": "flat"
      },
      {
        "chunk": "to be finalized",
        "gloss": "被敲定（把方案定下来收口）",
        "dir": "in"
      },
      {
        "chunk": "should serve as",
        "gloss": "应当充当（向外示范）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "which",
        "judge": "钉范围：把“预计明年敲定”限定在这份计划上"
      },
      {
        "word": "as",
        "judge": "比较基准：以“范本”为基准来衡量这份计划"
      }
    ],
    "reading": "加州计划 对 全国 起到示范作用，方向正（向外输出范式）",
    "predict": "若出题，正确项必是“作者支持该计划、视其为范本”方向（对应 Q30 C）",
    "gist10": "加州计划可作范本",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者对该计划持怀疑态度",
        "by": "should serve as a model"
      },
      {
        "type": "过度推断",
        "text": "该计划已经正式生效",
        "by": "is expected to be finalized … next year"
      },
      {
        "type": "偷换概念",
        "text": "成为范本的是州长本人",
        "by": "California’s plan ... serve as a model"
      }
    ]
  }
};

window.KAOYAN_VERB_2019.reading3 = {
  "y2019-r3-p1-s1": {
    "clauses": [
      "主句：American farmers have been complaining (of labor shortages)",
      "介词短语（of 短语）：of labor shortages（抱怨的内容）",
      "介词短语（时间）：for several years（持续时长）",
      "本句无从句、无非谓语动词"
    ],
    "verbs": [
      {
        "chunk": "have been complaining",
        "gloss": "一直在抱怨（把不满往外说）",
        "dir": "out"
      },
      {
        "chunk": "have been",
        "gloss": "一直是（持续状态）",
        "dir": "flat"
      },
      {
        "chunk": "labor shortages",
        "gloss": "人手长期短缺（供给端空缺）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "for several years",
        "judge": "钉范围：把抱怨限定为持续多年的常态，不是一次事件"
      }
    ],
    "reading": "美国农场主 对 劳动力短缺 持续发声抱怨，方向反（缺人是负面处境）",
    "predict": "若出题，正确项必是“农场长期招不到人”方向",
    "gist10": "农场主连年喊缺人",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "美国农业劳动力已经过剩",
        "by": "complaining of labor shortages"
      },
      {
        "type": "过度推断",
        "text": "缺工已导致大批农场破产",
        "by": "have been complaining（只抱怨，未提任何后果）"
      },
      {
        "type": "偷换概念",
        "text": "农场主抱怨的是工资成本太高",
        "by": "labor shortages（缺的是人，不是钱）"
      }
    ]
  },
  "y2019-r3-p1-s2": {
    "clauses": [
      "主句：The complaints are unlikely to stop",
      "非谓语（不定式）：to stop（与 unlikely 构成 be unlikely to do）",
      "介词短语（含蓄条件）：without an overhaul of immigration rules for farm workers",
      "介词嵌套：of immigration rules / for farm workers 逐层限定 overhaul 与 rules"
    ],
    "verbs": [
      {
        "chunk": "are unlikely (to stop)",
        "gloss": "不太可能（可能性判断）",
        "dir": "flat"
      },
      {
        "chunk": "to stop",
        "gloss": "停止、平息",
        "dir": "flat"
      },
      {
        "chunk": "overhaul",
        "gloss": "彻底改造规则（把制度收拢重造）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "without",
        "judge": "钉范围：把“抱怨停止”死死限定在“规则大修”这一前提上"
      }
    ],
    "reading": "抱怨 对 移民规则 提出前置条件，方向反（不改规则就不会停）",
    "predict": "若出题，正确项必是“症结在农工移民规则本身”方向",
    "gist10": "不改规则抱怨难停",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "只要农场提高工资，抱怨就会消失",
        "by": "without an overhaul of immigration rules（前提是规则，不是工资）"
      },
      {
        "type": "偷换概念",
        "text": "抱怨针对的是农场工人的技术水平",
        "by": "immigration rules for farm workers（对象是规则）"
      },
      {
        "type": "无中生有",
        "text": "国会已通过新的农工签证法案",
        "by": "are unlikely to stop without…（只是假设，未提已通过）"
      }
    ]
  },
  "y2019-r3-p2-s1": {
    "clauses": [
      "主句：Congress has obstructed efforts",
      "非谓语（不定式）：to create a more straightforward visa（作 efforts 的后置定语）",
      "定语从句：that would let foreign workers stay longer … and change jobs …（修饰 visa）",
      "介词短语：for agricultural workers / in the U.S. / within the industry 分层限定对象、地点、范围"
    ],
    "verbs": [
      {
        "chunk": "has obstructed",
        "gloss": "阻挠、卡住（把已推动的事往里压住）",
        "dir": "in"
      },
      {
        "chunk": "to create",
        "gloss": "造出一种新签证（往外推出方案）",
        "dir": "out"
      },
      {
        "chunk": "would let",
        "gloss": "放行、允许（把人放进来）",
        "dir": "out"
      },
      {
        "chunk": "stay longer",
        "gloss": "停留更久（时间拉长）",
        "dir": "flat"
      },
      {
        "chunk": "change jobs",
        "gloss": "更换工作（行业内流动）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把“更简便”具体钉在“能久留、能换岗”这两项待遇上"
      },
      {
        "word": "and",
        "judge": "并列：stay longer 与 change jobs 同属这张签证给的自由度"
      }
    ],
    "reading": "国会 对 新签证方案 予以阻挠，方向反（把已提出的放宽收回去）",
    "predict": "若出题，正确项必是“国会卡住了农工签证改革”方向",
    "gist10": "国会卡住农工签证",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "国会支持为农工放宽签证",
        "by": "has obstructed efforts"
      },
      {
        "type": "偷换概念",
        "text": "新签证会限制农工在美停留时间",
        "by": "stay longer（是延长，不是限制）"
      },
      {
        "type": "无中生有",
        "text": "该签证已让农工自由改行",
        "by": "within the industry（只限行业内）"
      }
    ]
  },
  "y2019-r3-p2-s2": {
    "clauses": [
      "主句：American businesses, communities, and consumers will be the losers",
      "条件状语从句：If this doesn't change",
      "并列：businesses / communities / consumers 三项主语并列",
      "本句无非谓语动词"
    ],
    "verbs": [
      {
        "chunk": "doesn't change",
        "gloss": "不改变（局面照旧）",
        "dir": "flat"
      },
      {
        "chunk": "will be",
        "gloss": "将会成为（判定）",
        "dir": "flat"
      },
      {
        "chunk": "will be the losers",
        "gloss": "成为输家、承担代价",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：只在“规则不改”这一前提下，三方共输才成立"
      }
    ],
    "reading": "规则不改 对 商界、社区、消费者 造成损失，方向反",
    "predict": "若出题，正确项必是“僵局持续则全社会买单”方向",
    "gist10": "不改则三方共输",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "改革会让美国企业受益",
        "by": "will be the losers"
      },
      {
        "type": "以偏概全",
        "text": "受损的只有农场主",
        "by": "businesses, communities, and consumers 三项并列"
      },
      {
        "type": "过度推断",
        "text": "美国农业将彻底崩溃",
        "by": "will be the losers（只说吃亏，未说崩溃）"
      }
    ]
  },
  "y2019-r3-p3-s1": {
    "clauses": [
      "主句：Perhaps half of U.S. farm laborers are undocumented immigrants",
      "介词短语：of U.S. farm laborers 限定 half 的范围",
      "表语：undocumented immigrants 说明身份",
      "本句无从句、无非谓语动词"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（身份判定）",
        "dir": "flat"
      },
      {
        "chunk": "half … are",
        "gloss": "占到一半（比例判定）",
        "dir": "flat"
      },
      {
        "chunk": "undocumented immigrants",
        "gloss": "无证入境者（被排除在合法体系外）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Perhaps",
        "judge": "钉范围：把“一半”压成估计值，不作实数断言"
      }
    ],
    "reading": "无证移民 构成 美国农场劳动力 的一半，方向中性（只是量级判断）",
    "predict": "若出题，正确项必是“农场劳力高度依赖无证移民”方向",
    "gist10": "农场劳工半数无证",
    "traps": [
      {
        "type": "过度推断",
        "text": "美国农场劳工全部是无证移民",
        "by": "Perhaps half"
      },
      {
        "type": "偷换概念",
        "text": "无证移民占美国全部劳动力的一半",
        "by": "of U.S. farm laborers（限定在农业）"
      },
      {
        "type": "无中生有",
        "text": "无证移民抢走了本地人的工作",
        "by": "原句只给比例，未提替代关系"
      }
    ]
  },
  "y2019-r3-p3-s2": {
    "clauses": [
      "主句：the characteristics of the agricultural workforce are changing",
      "时间/伴随状语从句：As fewer such workers enter the country",
      "介词短语：of the agricultural workforce 限定 characteristics",
      "比较结构：fewer such workers（与过去入境人数相比）"
    ],
    "verbs": [
      {
        "chunk": "enter the country",
        "gloss": "入境（人往里进）",
        "dir": "in"
      },
      {
        "chunk": "are changing",
        "gloss": "正在改变（结构演变）",
        "dir": "flat"
      },
      {
        "chunk": "fewer … enter",
        "gloss": "来的人变少（数量收缩）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "As",
        "judge": "钉范围：把“结构在变”限定在“入境人数减少”这一并行条件上"
      },
      {
        "word": "fewer",
        "judge": "比较基准：与以往入境人数相比，是变少"
      }
    ],
    "reading": "入境人数 对 农业劳力构成 施压改变，方向反（供给收紧导致结构变形）",
    "predict": "若出题，正确项必是“来的人少了，队伍结构随之改变”方向",
    "gist10": "入境减少结构在变",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "无证移民数量正在上升",
        "by": "fewer such workers enter"
      },
      {
        "type": "答非所问",
        "text": "农业工人的工资正在下降",
        "by": "本句只说 workforce 的 characteristics，未提工资"
      },
      {
        "type": "无中生有",
        "text": "所有农场都已改用机械",
        "by": "本句未出现机械化"
      }
    ]
  },
  "y2019-r3-p3-s3": {
    "clauses": [
      "主句：Today's farm laborers are more likely to be settled … and more likely to be married …",
      "让步状语从句：while (they are) still predominantly born in Mexico（省略 they are）",
      "非谓语（不定式）：to be settled / to be married（likely 后的补足成分）",
      "非谓语（现在分词）：migrating（与 settled 构成比较对照）"
    ],
    "verbs": [
      {
        "chunk": "are more likely to be",
        "gloss": "更可能处于（可能性判断）",
        "dir": "flat"
      },
      {
        "chunk": "to be settled",
        "gloss": "定居下来（落地不走）",
        "dir": "in"
      },
      {
        "chunk": "migrating",
        "gloss": "随农时迁徙（人持续往外流动）",
        "dir": "out"
      },
      {
        "chunk": "to be married",
        "gloss": "已婚（家庭状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "while",
        "judge": "让步只取主句：出生地没变是让步，“定居、已婚”才是新结论"
      },
      {
        "word": "rather than",
        "judge": "取前舍后：否定 migrating，肯定 settled"
      },
      {
        "word": "than",
        "judge": "比较基准：与 single 相比，married 更常见"
      }
    ],
    "reading": "农场劳工 对 自身状态 由流动转为定居成家，方向正（趋于稳定）",
    "predict": "若出题，正确项必是“农工流动性下降、队伍更稳定”方向",
    "gist10": "农工定居成家不再漂",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "农工仍以单身、流动为主",
        "by": "settled rather than migrating / married than single"
      },
      {
        "type": "字面含义",
        "text": "他们出生在墨西哥，所以只是短期打工者",
        "by": "while 是让步，重心在后的 settled / married"
      },
      {
        "type": "以偏概全",
        "text": "所有农工都已定居成家",
        "by": "more likely（只是概率更高，非全部）"
      }
    ]
  },
  "y2019-r3-p3-s4": {
    "clauses": [
      "主句：They are aging",
      "副词 also 递进，衔接上句的“定居、已婚”",
      "指代：They 回指 farm laborers",
      "本句无从句（aging 为进行时的一部分，非独立非谓语）"
    ],
    "verbs": [
      {
        "chunk": "are aging",
        "gloss": "正在变老（年龄结构持续上移）",
        "dir": "flat"
      },
      {
        "chunk": "aging",
        "gloss": "老龄化趋势（人力逐年老化）",
        "dir": "flat"
      },
      {
        "chunk": "also",
        "gloss": "此外还（与定居、已婚并列递进）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在“定居、已婚”之后再压上“老龄化”一条"
      }
    ],
    "reading": "农场劳工 对 自身年龄 持续上移，方向中性（趋势描述，后果在下文）",
    "predict": "若出题，正确项必是“农工队伍正在老龄化”方向",
    "gist10": "农工队伍也在变老",
    "traps": [
      {
        "type": "无中生有",
        "text": "年轻农工正大量涌入",
        "by": "aging（方向相反，句中无 young）"
      },
      {
        "type": "过度推断",
        "text": "老龄化已使农场停产",
        "by": "只说 aging，未提任何后果"
      },
      {
        "type": "偷换概念",
        "text": "变老的是美国全部劳动力",
        "by": "They 只指 farm laborers"
      }
    ]
  },
  "y2019-r3-p3-s5": {
    "clauses": [
      "主句：about one-third of crop workers were over the age of 35",
      "介词短语（时间）：At the start of this century",
      "介词嵌套：of this century 修饰 the start",
      "表语：over the age of 35（年龄区间判定）"
    ],
    "verbs": [
      {
        "chunk": "were over the age of 35",
        "gloss": "年龄超过 35 岁",
        "dir": "flat"
      },
      {
        "chunk": "were",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "about one-third … were",
        "gloss": "约占三分之一（比例）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "At the start of this century",
        "judge": "钉范围：把“三分之一”钉在世纪初这一时点，供下句对比"
      },
      {
        "word": "about",
        "judge": "钉范围：约数，不作精确断言"
      }
    ],
    "reading": "三分之一作物工人 处于 35 岁以上，方向中性（基准数据）",
    "predict": "若出题，正确项必是“世纪初农工尚以中青年为主”方向",
    "gist10": "世纪初三成超三十五",
    "traps": [
      {
        "type": "字面含义",
        "text": "35 岁以上的人占了美国人口三分之一",
        "by": "of crop workers（限定行业人群）"
      },
      {
        "type": "过度推断",
        "text": "三分之一农工已经退休",
        "by": "over the age of 35（只说年龄，未说退出）"
      },
      {
        "type": "偷换概念",
        "text": "三分之一农场主超过 35 岁",
        "by": "crop workers 是工人，不是农场主"
      }
    ]
  },
  "y2019-r3-p3-s6": {
    "clauses": [
      "主句：more than half are (over the age of 35)",
      "省略：are 后承前省略表语 over the age of 35",
      "时间状语：Now，与上句“本世纪初”对照",
      "本句无从句、无非谓语动词"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（承前省略表语）",
        "dir": "flat"
      },
      {
        "chunk": "Now",
        "gloss": "如今（时间推进）",
        "dir": "flat"
      },
      {
        "chunk": "more than half",
        "gloss": "过半（比例上移）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Now",
        "judge": "比较基准：与“本世纪初”对照，比例已翻上去"
      }
    ],
    "reading": "过半农工 已达 35 岁以上，方向反（老龄化加深）",
    "predict": "若出题，正确项必是“35 岁以上农工已过半”方向",
    "gist10": "如今过半已超三十五",
    "traps": [
      {
        "type": "字面含义",
        "text": "一半以上的人现在都在场",
        "by": "are 后省略的是 over the age of 35"
      },
      {
        "type": "无中生有",
        "text": "超过一半农工已过 50 岁",
        "by": "省略的表语是 35 岁，不是 50 岁"
      },
      {
        "type": "正反颠倒",
        "text": "35 岁以上农工比例已降到一半以下",
        "by": "more than half"
      }
    ]
  },
  "y2019-r3-p3-s7": {
    "clauses": [
      "主句：picking crops is hard on older bodies",
      "非谓语（动名词）：picking crops 作主语",
      "介词短语：on older bodies（be hard on 的作用对象）",
      "递进连词 And 承接上句"
    ],
    "verbs": [
      {
        "chunk": "picking crops",
        "gloss": "采摘作物（弯腰负重）",
        "dir": "flat"
      },
      {
        "chunk": "is hard on",
        "gloss": "对……形成消耗（压在身上）",
        "dir": "in"
      },
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：老龄化之外再添“体力吃不消”一层"
      },
      {
        "word": "on",
        "judge": "钉范围：把“难”钉在年长者的身体上"
      }
    ],
    "reading": "采摘作业 对 年长农工身体 形成消耗，方向反（体力不支）",
    "predict": "若出题，正确项必是“高龄农工难以承受采摘强度”方向",
    "gist10": "采摘很耗年长身体",
    "traps": [
      {
        "type": "偷换概念",
        "text": "采摘对所有人都同样难",
        "by": "older bodies（限定年长者）"
      },
      {
        "type": "过度推断",
        "text": "年长农工已完全无法工作",
        "by": "is hard on（只是吃力，不是不能）"
      },
      {
        "type": "无中生有",
        "text": "农场已为老人调换轻活",
        "by": "原句未提任何安排"
      }
    ]
  },
  "y2019-r3-p3-s8": {
    "clauses": [
      "主句：One oft-debated cure remains as implausible as it's been all along",
      "比较从句：as it's been all along（it 指 cure）",
      "同位解释（冒号后）：Native U.S. workers won't be returning to the farm",
      "介词短语：for this labor shortage 修饰 cure；to the farm 是 return to 的搭配"
    ],
    "verbs": [
      {
        "chunk": "remains",
        "gloss": "始终是（状态延续）",
        "dir": "flat"
      },
      {
        "chunk": "has been",
        "gloss": "一直是（一直如此）",
        "dir": "flat"
      },
      {
        "chunk": "won't be returning",
        "gloss": "不会回来（人不回流）",
        "dir": "out"
      },
      {
        "chunk": "oft-debated",
        "gloss": "被反复讨论（争议不断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "as … as",
        "judge": "比较基准：与它过去一直的状态同比，毫无改善"
      },
      {
        "word": "all along",
        "judge": "钉范围：把“不靠谱”拉到从头到尾的整段时间"
      }
    ],
    "reading": "作者 对“请回本土工人”方案 判定为不可行，方向反（否定该方案）",
    "predict": "若出题，正确项必是“本土工人不会回归农场，该方案行不通”方向",
    "gist10": "本土工人不会回农场",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "本土工人正陆续回到农场",
        "by": "won't be returning"
      },
      {
        "type": "答非所问",
        "text": "劳动力短缺只能靠涨工资解决",
        "by": "本句只评判“请回本土工人”一个方案"
      },
      {
        "type": "过度推断",
        "text": "所有替代方案都不可行",
        "by": "One … cure（只说这一个）"
      }
    ]
  },
  "y2019-r3-p4-s1": {
    "clauses": [
      "主句：Mechanization isn't the answer",
      "省略补充：not yet, at least（承前省略 it isn't the answer）",
      "副词 either：否定句中的“也不”，承接上段",
      "本句无从句、无非谓语动词"
    ],
    "verbs": [
      {
        "chunk": "isn't the answer",
        "gloss": "不是答案（否定这条路）",
        "dir": "out"
      },
      {
        "chunk": "isn't",
        "gloss": "不是（判定否定）",
        "dir": "flat"
      },
      {
        "chunk": "not yet",
        "gloss": "尚未（时间限定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "either",
        "judge": "递进：在上文否掉一条路之后，再否掉机械化"
      },
      {
        "word": "at least",
        "judge": "钉范围：把否定压到“目前”，不封死将来"
      }
    ],
    "reading": "作者 对 机械化方案 暂时否定，方向反（眼下替代不了人）",
    "predict": "若出题，正确项必是“机械化目前仍替代不了人工”方向",
    "gist10": "机械化眼下不是答案",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "机械化已彻底解决缺工",
        "by": "isn't the answer"
      },
      {
        "type": "过度推断",
        "text": "机械化永远不可能实现",
        "by": "not yet, at least（只限目前）"
      },
      {
        "type": "字面含义",
        "text": "either 表示在两者中选一个",
        "by": "否定句中的 either 表“也不”"
      }
    ]
  },
  "y2019-r3-p4-s2": {
    "clauses": [
      "主句一：Production of corn, cotton, rice, soybeans, and wheat has been largely mechanized",
      "主句二（but 并列）：many high-value, labor-intensive crops need labor",
      "介词短语：of … 五项作物并列修饰 Production",
      "插入语：such as strawberries 举例"
    ],
    "verbs": [
      {
        "chunk": "has been mechanized",
        "gloss": "已被机械化（人工被替出）",
        "dir": "out"
      },
      {
        "chunk": "need labor",
        "gloss": "仍需要人工（把人收进来）",
        "dir": "in"
      },
      {
        "chunk": "has been",
        "gloss": "一直是（完成状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：机械化只覆盖大田作物，重心在“仍需人工”"
      },
      {
        "word": "such as",
        "judge": "钉范围：草莓只是举例，不是全部例外"
      }
    ],
    "reading": "机械化 对 大田作物 完成替代，却对 高价值作物 无解，方向反（替代不彻底）",
    "predict": "若出题，正确项必是“机械化只解决了部分作物”方向",
    "gist10": "大田已机械高值缺人",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有作物都已机械化",
        "by": "many … crops, such as strawberries"
      },
      {
        "type": "偷换概念",
        "text": "草莓因价高而不再种植",
        "by": "need labor（是需要人，不是不种）"
      },
      {
        "type": "无中生有",
        "text": "政府补贴推动了机械化",
        "by": "原句未提补贴"
      }
    ]
  },
  "y2019-r3-p4-s3": {
    "clauses": [
      "主句：Even dairy farms have a long way to go",
      "定语从句：where robots do a small share of milking（修饰 dairy farms）",
      "时间状语从句：before they're automated",
      "非谓语（不定式）：to go 修饰 a long way"
    ],
    "verbs": [
      {
        "chunk": "do a small share of milking",
        "gloss": "只承担一小部分挤奶（机器接手有限）",
        "dir": "in"
      },
      {
        "chunk": "have a long way to go",
        "gloss": "还差得远（进度不足）",
        "dir": "flat"
      },
      {
        "chunk": "they're automated",
        "gloss": "被自动化（人整体退出流程）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Even",
        "judge": "递进：把最可能自动化的奶牛场也拉进来，加重结论"
      },
      {
        "word": "before",
        "judge": "钉范围：把“路还长”钉在“尚未自动化”这一时点之前"
      },
      {
        "word": "where",
        "judge": "钉范围：限定是“已有机器人挤奶的”那类奶牛场"
      }
    ],
    "reading": "机器人 对 奶牛场 仅接手小部分工序，方向反（自动化远未到位）",
    "predict": "若出题，正确项必是“连奶牛场都远未自动化”方向",
    "gist10": "连奶牛场也远未自动",
    "traps": [
      {
        "type": "以偏概全",
        "text": "奶牛场已全面自动化",
        "by": "a small share of milking"
      },
      {
        "type": "正反颠倒",
        "text": "机器人已取代挤奶工",
        "by": "have a long way to go"
      },
      {
        "type": "过度推断",
        "text": "自动化永远不会实现",
        "by": "before they're automated（只说尚未）"
      }
    ]
  },
  "y2019-r3-p5-s1": {
    "clauses": [
      "主句：farms have grown increasingly reliant on temporary guest workers",
      "介词短语（结果）：As a result，承接上文因果",
      "非谓语（现在分词）：using the H-2A visa 修饰 workers",
      "非谓语（不定式）：to fill the gaps in the workforce 作目的状语"
    ],
    "verbs": [
      {
        "chunk": "have grown increasingly reliant on",
        "gloss": "越来越依赖（把人手往内拉）",
        "dir": "in"
      },
      {
        "chunk": "using the H-2A visa",
        "gloss": "持 H-2A 签证（借道入境）",
        "dir": "in"
      },
      {
        "chunk": "to fill the gaps",
        "gloss": "填补缺口（把人补进来）",
        "dir": "in"
      },
      {
        "chunk": "have grown",
        "gloss": "变得（状态推移）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "As a result",
        "judge": "钉范围：明确因果，前因是机械化替代不了高价值作物"
      },
      {
        "word": "increasingly",
        "judge": "递进：依赖程度在加深，不是一次性"
      }
    ],
    "reading": "农场 对 外籍临时工 依赖日深，方向正（向内吸纳人力）",
    "predict": "若出题，正确项必是“农场愈发依赖 H-2A 临时工”方向",
    "gist10": "农场愈发依赖临时工",
    "traps": [
      {
        "type": "偷换概念",
        "text": "农场依赖的是本国季节工",
        "by": "temporary guest workers / using the H-2A visa"
      },
      {
        "type": "正反颠倒",
        "text": "农场对临时工的依赖在下降",
        "by": "increasingly reliant"
      },
      {
        "type": "无中生有",
        "text": "H-2A 签证由农场自行发放",
        "by": "using the H-2A visa（只说服签证，未说发放权）"
      }
    ]
  },
  "y2019-r3-p5-s2": {
    "clauses": [
      "分句一：requests for the visas rose sharply",
      "非谓语（现在分词）：Starting around 2012 作时间状语",
      "分句二：the number of visas issued more than doubled",
      "非谓语（过去分词）：issued 后置修饰 visas"
    ],
    "verbs": [
      {
        "chunk": "rose sharply",
        "gloss": "急剧上升（需求往上冲）",
        "dir": "in"
      },
      {
        "chunk": "more than doubled",
        "gloss": "翻了一倍多（数量扩张）",
        "dir": "in"
      },
      {
        "chunk": "issued",
        "gloss": "已签发（批出去）",
        "dir": "out"
      },
      {
        "chunk": "Starting around 2012",
        "gloss": "约自 2012 年起（起点）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "from 2011 to 2016",
        "judge": "钉范围：把“翻倍”限定在这五年区间"
      },
      {
        "word": "more than",
        "judge": "比较基准：与 2011 年的基数比，超过一倍"
      }
    ],
    "reading": "签证需求与签发量 对 农场用工 双双扩张，方向正（供给被拉进来）",
    "predict": "若出题，正确项必是“H-2A 申请与签发量激增”方向",
    "gist10": "签证申请与签发激增",
    "traps": [
      {
        "type": "偷换概念",
        "text": "所有签证类型都在翻倍",
        "by": "for the visas（限 H-2A 语境）"
      },
      {
        "type": "过度推断",
        "text": "申请者全部获批",
        "by": "requests 与 visas issued 是两个不同指标"
      },
      {
        "type": "字面含义",
        "text": "doubled 指增长了两倍",
        "by": "more than doubled＝翻了一倍多"
      }
    ]
  },
  "y2019-r3-p5-s3": {
    "clauses": [
      "主句：The H-2A visa has no numerical cap",
      "介词短语（比较）：unlike the H-2B visa for nonagricultural work",
      "定语从句：which is limited to 66,000 a year（修饰 H-2B）",
      "本句无非谓语动词"
    ],
    "verbs": [
      {
        "chunk": "has no numerical cap",
        "gloss": "不设数量上限（不封顶）",
        "dir": "out"
      },
      {
        "chunk": "is limited to",
        "gloss": "被限定在（封顶 66,000）",
        "dir": "in"
      },
      {
        "chunk": "has",
        "gloss": "拥有（状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "unlike",
        "judge": "比较基准：用 H-2B 的限额反衬 H-2A 无上限"
      },
      {
        "word": "which",
        "judge": "钉范围：把“限额”钉在 H-2B 身上，不波及 H-2A"
      }
    ],
    "reading": "H-2A 对 年度名额 不设上限，方向正（供给口子敞开）",
    "predict": "若出题，正确项必是“H-2A 无名额上限”方向",
    "gist10": "农工签证不设名额上限",
    "traps": [
      {
        "type": "偷换概念",
        "text": "两个签证都设 66,000 上限",
        "by": "which 只指 H-2B"
      },
      {
        "type": "正反颠倒",
        "text": "H-2A 每年限额 66,000",
        "by": "no numerical cap"
      },
      {
        "type": "答非所问",
        "text": "H-2A 审批流程很快",
        "by": "本句只谈名额，不谈速度"
      }
    ]
  },
  "y2019-r3-p5-s4": {
    "clauses": [
      "主句：employers complain (that) …",
      "宾语从句：they aren't given all the workers（被动语态）",
      "定语从句：they need（修饰 workers，省略关系词）",
      "让步衔接：Even so"
    ],
    "verbs": [
      {
        "chunk": "complain",
        "gloss": "抱怨（把不满往外说）",
        "dir": "out"
      },
      {
        "chunk": "aren't given",
        "gloss": "拿不到（人被挡在门外）",
        "dir": "out"
      },
      {
        "chunk": "need",
        "gloss": "需要（需求端）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Even so",
        "judge": "让步只取主句：承认名额不设限，主句“还是不够人”才是重点"
      },
      {
        "word": "all",
        "judge": "钉范围：抱怨的是“没拿全”，不是“一个都没有”"
      }
    ],
    "reading": "审批方 对 雇主 卡住工人供给，方向反（给不满额）",
    "predict": "若出题，正确项必是“雇主仍嫌人手不足”方向",
    "gist10": "雇主仍嫌人手不够",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "雇主已获得足够工人",
        "by": "aren't given all the workers"
      },
      {
        "type": "以偏概全",
        "text": "雇主一个工人都没拿到",
        "by": "all the workers（是“没拿全”）"
      },
      {
        "type": "过度推断",
        "text": "名额不设限就必然够用",
        "by": "Even so 直接否掉了这个推论"
      }
    ]
  },
  "y2019-r3-p5-s5": {
    "clauses": [
      "主句：The process is cumbersome, expensive, and unreliable",
      "并列：三个形容词共作表语",
      "指代：The process 指 H-2A 申请流程",
      "本句无从句、无非谓语动词"
    ],
    "verbs": [
      {
        "chunk": "is cumbersome",
        "gloss": "繁琐（手续绕）",
        "dir": "flat"
      },
      {
        "chunk": "is expensive",
        "gloss": "昂贵（成本高）",
        "dir": "flat"
      },
      {
        "chunk": "is unreliable",
        "gloss": "不可靠（结果没准）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：三项负面叠加，不是递进因果"
      }
    ],
    "reading": "申请流程 对 雇主 形成三重负担，方向反（难用、贵、不可靠）",
    "predict": "若出题，正确项必是“H-2A 申请程序本身有硬伤”方向",
    "gist10": "流程繁琐昂贵不可靠",
    "traps": [
      {
        "type": "以偏概全",
        "text": "流程只是贵，并不慢",
        "by": "cumbersome（繁琐＝慢且绕）"
      },
      {
        "type": "偷换概念",
        "text": "美国农场的生产流程落后",
        "by": "The process 指签证流程"
      },
      {
        "type": "过度推断",
        "text": "因此没人再申请 H-2A",
        "by": "只说流程差，未说停用"
      }
    ]
  },
  "y2019-r3-p5-s6": {
    "clauses": [
      "主句：One survey found (that) …",
      "宾语从句：bureaucratic delays led the average H-2A worker to arrive …",
      "非谓语（不定式）：to arrive on the job 22 days late（作宾补）",
      "介词短语：on the job 说明到岗地点"
    ],
    "verbs": [
      {
        "chunk": "found",
        "gloss": "发现（给出证据）",
        "dir": "flat"
      },
      {
        "chunk": "led … to arrive",
        "gloss": "导致晚到（把人拖住）",
        "dir": "in"
      },
      {
        "chunk": "delays",
        "gloss": "拖延（进度被卡住）",
        "dir": "in"
      },
      {
        "chunk": "arrive 22 days late",
        "gloss": "晚到 22 天（供给迟到）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把“发现”的内容限定为这一条因果"
      }
    ],
    "reading": "审批拖延 对 H-2A 工人 造成晚到岗，方向反（人手到位被推迟）",
    "predict": "若出题，正确项必是“审批慢导致工人迟到岗”方向",
    "gist10": "审批拖延工人晚到",
    "traps": [
      {
        "type": "偷换概念",
        "text": "工人自己主动迟到 22 天",
        "by": "bureaucratic delays（原因是审批）"
      },
      {
        "type": "过度推断",
        "text": "所有工人都晚 22 天",
        "by": "the average（平均值）"
      },
      {
        "type": "答非所问",
        "text": "调查发现 H-2A 工资太低",
        "by": "原句只测到岗时间"
      }
    ]
  },
  "y2019-r3-p5-s7": {
    "clauses": [
      "主句：The shortage is compounded by federal immigration raids",
      "定语从句：which remove some workers and drive others underground（修饰 raids）",
      "并列谓语：remove … and drive …",
      "宾补：underground 说明被逼到何处（非谓语为本句唯一分词形式之外无其他）"
    ],
    "verbs": [
      {
        "chunk": "is compounded",
        "gloss": "被加剧（缺口再扩大）",
        "dir": "flat"
      },
      {
        "chunk": "remove",
        "gloss": "抓走、清走（把人从队伍里剔除）",
        "dir": "out"
      },
      {
        "chunk": "drive … underground",
        "gloss": "逼入地下（人转入隐匿）",
        "dir": "in"
      },
      {
        "chunk": "drive",
        "gloss": "驱赶（施加压力）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "which",
        "judge": "钉范围：把“抓人、逼人转入地下”钉在突查这一动作上"
      },
      {
        "word": "and",
        "judge": "并列：两种后果同源，一抓一藏"
      }
    ],
    "reading": "联邦突查 对 农场劳力 一抓一藏，方向反（缺口被放大）",
    "predict": "若出题，正确项必是“执法行动加剧劳动力短缺”方向",
    "gist10": "突查抓人加剧短缺",
    "traps": [
      {
        "type": "偷换概念",
        "text": "突查针对的是雇佣无证工的雇主",
        "by": "remove some workers（抓的是工人）"
      },
      {
        "type": "正反颠倒",
        "text": "突查缓解了用工短缺",
        "by": "is compounded"
      },
      {
        "type": "以偏概全",
        "text": "所有工人都转入地下",
        "by": "some … others（只涉及两部分）"
      }
    ]
  },
  "y2019-r3-p6-s1": {
    "clauses": [
      "主句：71 percent of tree-fruit growers and almost 80 percent of raisin and berry growers said (that) …",
      "介词短语：In a 2012 survey（数据出处）",
      "宾语从句：they were short of labor（省略 that）",
      "并列主语：两个百分数短语并列作主语"
    ],
    "verbs": [
      {
        "chunk": "said",
        "gloss": "表示（给出说法）",
        "dir": "flat"
      },
      {
        "chunk": "were short of labor",
        "gloss": "缺工（人手不足）",
        "dir": "in"
      },
      {
        "chunk": "71 percent … said",
        "gloss": "七成受访者反映（比例证据）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两类种植者的数据叠加，指向同一结论"
      },
      {
        "word": "almost",
        "judge": "钉范围：近 80%，尚未到 80%"
      }
    ],
    "reading": "多数种植者 对 用工 表示不足，方向反（缺工普遍）",
    "predict": "若出题，正确项必是“绝大多数果农都缺工”方向",
    "gist10": "果农七成以上缺工",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有农户都缺工",
        "by": "71 percent / almost 80 percent"
      },
      {
        "type": "偷换概念",
        "text": "缺工只集中在核果种植",
        "by": "and almost 80 percent of raisin and berry growers（两类并列）"
      },
      {
        "type": "过度推断",
        "text": "缺工使果农当年普遍亏损",
        "by": "were short of labor（未提亏损）"
      }
    ]
  },
  "y2019-r3-p6-s2": {
    "clauses": [
      "主句：Some western farmers have responded",
      "介词短语（方式）：by moving operations to Mexico",
      "非谓语（动名词）：moving operations 作 by 的宾语",
      "介词短语（方向）：to Mexico 说明迁往何处"
    ],
    "verbs": [
      {
        "chunk": "have responded",
        "gloss": "作出应对（策略转向）",
        "dir": "flat"
      },
      {
        "chunk": "moving operations",
        "gloss": "把生产迁走（产能外移）",
        "dir": "out"
      },
      {
        "chunk": "operations",
        "gloss": "生产业务（整套产能）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "by",
        "judge": "钉范围：把“应对方式”限定为整体外迁"
      },
      {
        "word": "Some",
        "judge": "钉范围：只是一部分西部农场，不是全体"
      }
    ],
    "reading": "部分西部农场 对 缺工 以迁厂外移应对，方向反（产能流出美国）",
    "predict": "若出题，正确项必是“部分农场把生产迁往墨西哥”方向",
    "gist10": "部分农场迁往墨西哥",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有美国农场都迁走了",
        "by": "Some"
      },
      {
        "type": "偷换概念",
        "text": "农场把工人从墨西哥招进来",
        "by": "moving operations（迁的是业务）"
      },
      {
        "type": "无中生有",
        "text": "墨西哥政府提供了补贴",
        "by": "原句未提任何原因"
      }
    ]
  },
  "y2019-r3-p6-s3": {
    "clauses": [
      "主句：14.5 percent of the fruit … was imported",
      "介词短语（时间）：From 1998 to 2000",
      "定语从句：Americans consumed（省略关系词，修饰 fruit）",
      "非谓语：本句无独立非谓语，imported 为被动谓语的一部分"
    ],
    "verbs": [
      {
        "chunk": "was imported",
        "gloss": "靠进口（从外运进来）",
        "dir": "in"
      },
      {
        "chunk": "consumed",
        "gloss": "消费掉（吃进）",
        "dir": "in"
      },
      {
        "chunk": "was",
        "gloss": "是（判定比例）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "From 1998 to 2000",
        "judge": "钉范围：把 14.5% 限定在这三年区间"
      }
    ],
    "reading": "进口水果 占 美国人消费 的一小部分，方向中性（基线数据）",
    "predict": "若出题，正确项必是“当时进口占比仅一成多”方向",
    "gist10": "世纪初进口仅一成半",
    "traps": [
      {
        "type": "偷换概念",
        "text": "美国人消费的水果全部靠进口",
        "by": "14.5 percent"
      },
      {
        "type": "字面含义",
        "text": "Americans consumed 是主句谓语",
        "by": "实为省略关系词的定语从句"
      },
      {
        "type": "过度推断",
        "text": "进口水果已挤垮本地农业",
        "by": "只说比例，未提任何影响"
      }
    ]
  },
  "y2019-r3-p6-s4": {
    "clauses": [
      "主句：the share of imports was 25.8 percent",
      "时间状语：Little more than a decade later",
      "介词短语：of imports 限定 share",
      "本句无从句、无非谓语动词"
    ],
    "verbs": [
      {
        "chunk": "was 25.8 percent",
        "gloss": "达到 25.8%（占比上移）",
        "dir": "in"
      },
      {
        "chunk": "was",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "later",
        "gloss": "之后（时间推进）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Little more than",
        "judge": "钉范围：强调“仅仅”十来年，凸显变化之快"
      },
      {
        "word": "later",
        "judge": "比较基准：与上句 1998-2000 的时间点对照"
      }
    ],
    "reading": "进口份额 对 美国消费 十余年间上移，方向反（本土供给被替代）",
    "predict": "若出题，正确项必是“进口占比十余年间近翻倍”方向",
    "gist10": "十年后进口近四分之一",
    "traps": [
      {
        "type": "字面含义",
        "text": "little more than 只表示“略多于十年”",
        "by": "实际强调“仅仅”，落差才是重点"
      },
      {
        "type": "偷换概念",
        "text": "美国水果产量下降了 11%",
        "by": "share of imports（占比，不是产量）"
      },
      {
        "type": "过度推断",
        "text": "进口很快会超过本土供应",
        "by": "25.8 percent（只给现状，未做预测）"
      }
    ]
  },
  "y2019-r3-p7-s1": {
    "clauses": [
      "主句：the U.S. can import food",
      "并列分句：or it can import the workers（it 指 the U.S.）",
      "定语从句：who pick it（修饰 workers，it 指 food）",
      "状语：In effect（总结性）"
    ],
    "verbs": [
      {
        "chunk": "can import food",
        "gloss": "进口食物（把成品运进来）",
        "dir": "in"
      },
      {
        "chunk": "can import the workers",
        "gloss": "进口工人（把人放进来）",
        "dir": "in"
      },
      {
        "chunk": "pick",
        "gloss": "采摘（把人用在田间）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "取前舍后：二者只能择一，重心落在“总得选一样”"
      },
      {
        "word": "In effect",
        "judge": "钉范围：把整段数据收束为一个二选一命题"
      }
    ],
    "reading": "美国 对 食物与劳力 只能二选一进口，方向中性（两条路都指向境外）",
    "predict": "若出题，正确项必是“食物与劳力只能二选一”方向",
    "gist10": "要么进食物要么进人",
    "traps": [
      {
        "type": "偷换概念",
        "text": "美国可以同时进口食物和工人",
        "by": "or（二选一）"
      },
      {
        "type": "正反颠倒",
        "text": "美国既不进口食物也不进口工人",
        "by": "can import … or …"
      },
      {
        "type": "过度推断",
        "text": "美国将彻底放弃本土农业",
        "by": "只给两条路，未说放弃"
      }
    ]
  }
};

window.KAOYAN_VERB_2019.reading4 = {
  "y2019-r4-p1-s1": {
    "clauses": [
      "主句：Arnold Schwarzenegger, Dia Mirza and Adrian Grenier have a message",
      "同位内容（冒号后）：It’s easy to beat plastic",
      "非谓语（不定式）：to beat plastic（真正主语，It 为形式主语）"
    ],
    "verbs": [
      {
        "chunk": "have a message",
        "gloss": "有话要说、对外传递信息",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（判定容易）",
        "dir": "flat"
      },
      {
        "chunk": "beat",
        "gloss": "战胜、打败（把塑料压下去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：三个人名同作主语，共用一个谓语 have"
      }
    ],
    "reading": "三位名人 对 公众 传递「战胜塑料很容易」的信息，方向往外（向外喊话、把行动推给个人）",
    "predict": "若出题，正确项必是「名人喊话、鼓励个人行动」方向",
    "gist10": "名人喊话塑料好战胜",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "名人认为战胜塑料很难",
        "by": "easy to beat plastic"
      },
      {
        "type": "偷换概念",
        "text": "名人自己已彻底告别塑料",
        "by": "have a message for you（只是喊话，未说自己做到）"
      },
      {
        "type": "无中生有",
        "text": "这支宣传片由环保组织出资拍摄",
        "by": "全句只提 have a message，未提出资方"
      }
    ]
  },
  "y2019-r4-p1-s2": {
    "clauses": [
      "主句：They’re part of a bunch of celebrities",
      "非谓语（现在分词）：starring in a new video for World Environment Day（修饰 celebrities）",
      "非谓语（现在分词）：encouraging you … to swap out …（破折号后的伴随说明）",
      "非谓语（不定式）：to swap out your single-use plastic staples（作 encourage 的宾补）",
      "非谓语（不定式）：to combat the plastics crisis（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "are part of",
        "gloss": "是……的一员（身份归属）",
        "dir": "flat"
      },
      {
        "chunk": "starring in",
        "gloss": "出演出镜（把脸借给片子）",
        "dir": "flat"
      },
      {
        "chunk": "encouraging",
        "gloss": "敦促、鼓动（把行动推给消费者）",
        "dir": "out"
      },
      {
        "chunk": "swap out",
        "gloss": "换掉、置换出去（把旧塑料甩出去）",
        "dir": "out"
      },
      {
        "chunk": "to combat",
        "gloss": "抗击（向外发力对抗危机）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "like",
        "judge": "钉范围：把 staples 收窄到吸管、餐具这类小物件，不是全部塑料"
      },
      {
        "word": "and",
        "judge": "并列：吸管与餐具同类并举，同作 like 的宾语"
      }
    ],
    "reading": "名人 对 消费者 喊话，要求把一次性塑料换出去，方向往外（把环保责任外推给个人）",
    "predict": "若出题，正确项必是「敦促消费者少用塑料」方向（36 题 B）",
    "gist10": "名人劝消费者换塑料",
    "traps": [
      {
        "type": "偷换概念",
        "text": "名人呼吁政府尽快立法禁塑",
        "by": "swap out your single-use plastic staples（对象是消费者，不是政府）"
      },
      {
        "type": "答非所问",
        "text": "该视频披露了塑料危机的成因",
        "by": "原句只说 to combat the plastics crisis，未讲成因（36 题 D）"
      },
      {
        "type": "以偏概全",
        "text": "名人要求彻底禁绝一切塑料制品",
        "by": "like straws and cutlery（只是举例的日用品）"
      }
    ]
  },
  "y2019-r4-p2-s1": {
    "clauses": [
      "主句：The key messages do include a call",
      "定语从句：that have been put together for World Environment Day",
      "非谓语（不定式）：to enact legislation（说明 call 的内容）",
      "非谓语（不定式）：to curb single-use plastics（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "have been put together",
        "gloss": "被汇总、被凑到一起",
        "dir": "in"
      },
      {
        "chunk": "do include",
        "gloss": "确实包含（把内容纳进来）",
        "dir": "in"
      },
      {
        "chunk": "a call for",
        "gloss": "公开呼吁（向外索要）",
        "dir": "out"
      },
      {
        "chunk": "to enact",
        "gloss": "制定、出台（推出规则）",
        "dir": "out"
      },
      {
        "chunk": "to curb",
        "gloss": "限制、收紧（把塑料管住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把 messages 锁定为「为世界环境日汇总」的那几条，不是所有信息"
      }
    ],
    "reading": "世界环境日的关键信息 对 各国政府 发出立法呼吁，方向往里（用立法把一次性塑料收紧）",
    "predict": "若出题，正确项必是「信息中包含要求政府立法」方向",
    "gist10": "呼吁政府立法限塑",
    "traps": [
      {
        "type": "以偏概全",
        "text": "世界环境日的全部信息都在要求政府立法",
        "by": "do include a call（只是「包含」，不是全部）"
      },
      {
        "type": "正反颠倒",
        "text": "关键信息只针对个人，不涉及政府",
        "by": "a call for governments"
      },
      {
        "type": "过度推断",
        "text": "各国政府已经立法禁止了一次性塑料",
        "by": "to enact（还只是呼吁去立法，未通过）"
      }
    ]
  },
  "y2019-r4-p2-s2": {
    "clauses": [
      "主句：the overarching message is directed at individuals",
      "被动结构：is directed（施动者省略，只留落点）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定这条信息的落点）",
        "dir": "flat"
      },
      {
        "chunk": "is directed",
        "gloss": "被导向（被动，谁发的不说）",
        "dir": "out"
      },
      {
        "chunk": "directed at individuals",
        "gloss": "对准个人（把责任推给个人）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上句的政府立法呼吁让路，重心落在「针对个人」"
      }
    ],
    "reading": "总体信息 对 个人 发出号召，方向往外（把责任推给个人）",
    "predict": "若出题，正确项必是「总体信息针对个人而非政府」方向",
    "gist10": "总体信息冲着个人来",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "总体信息主要针对政府",
        "by": "But … at individuals"
      },
      {
        "type": "偷换概念",
        "text": "总体信息否定了政府该管的责任",
        "by": "原句只说 directed at individuals，未否定政府角色"
      },
      {
        "type": "无中生有",
        "text": "该信息由联合国环境署发布",
        "by": "全句无发布方，施动者被省略"
      }
    ]
  },
  "y2019-r4-p3-s1": {
    "clauses": [
      "主句：My concern is our limited sense",
      "非谓语（动名词）：leaving it up to the individual（with 的宾语）",
      "宾语从句：what needs to be achieved（of 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "leaving it up to",
        "gloss": "交给、推给（把事甩给个人）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "在于（判定担忧的内容）",
        "dir": "flat"
      },
      {
        "chunk": "needs to be achieved",
        "gloss": "需要被达成（目标待实现）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "however",
        "judge": "取前舍后：前面名人喊话的乐观让路，转折后才是作者真实判断"
      },
      {
        "word": "with",
        "judge": "钉范围：担忧只针对「把环保交给个人」这一做法"
      }
    ],
    "reading": "作者 对「全靠个人」 表达担忧，方向反（认为个人对目标的认知不足）",
    "predict": "若出题，正确项必是「作者质疑把责任交给个人」方向",
    "gist10": "作者担忧个人认知有限",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者赞同把环保交给个人去办",
        "by": "My concern with leaving it up to the individual"
      },
      {
        "type": "偷换概念",
        "text": "作者认为个人不愿为环保出力",
        "by": "our limited sense（问题是认识不足，不是意愿不足）"
      },
      {
        "type": "过度推断",
        "text": "个人行动对环保毫无价值",
        "by": "limited sense（只说认识有限，未全盘否定）"
      }
    ]
  },
  "y2019-r4-p3-s2": {
    "clauses": [
      "主句：taking our own bags or quitting plastic straws will accomplish little and require very little of us",
      "非谓语（动名词）：taking our own bags to the grocery store（主语之一）",
      "非谓语（动名词）：quitting plastic straws（主语之二）"
    ],
    "verbs": [
      {
        "chunk": "taking",
        "gloss": "自带、携往（把袋子带出门）",
        "dir": "out"
      },
      {
        "chunk": "quitting",
        "gloss": "戒掉、放弃（把习惯甩掉）",
        "dir": "out"
      },
      {
        "chunk": "will accomplish",
        "gloss": "取得（成效，此处 little 表几乎没有）",
        "dir": "flat"
      },
      {
        "chunk": "require",
        "gloss": "要求、索取（向人提要求）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "并列：两个动名词短语任选其一，同作主语"
      },
      {
        "word": "for example",
        "judge": "钉范围：明确是举例，不代表个人行动的全部"
      },
      {
        "word": "On their own",
        "judge": "钉范围：限定「脱离结构、单靠个人」这一前提"
      }
    ],
    "reading": "个人小动作 对 环保 几乎不产生成效，方向反（作用被明确压低）",
    "predict": "若出题，正确项必是「个人小行动作用有限」方向（40 题 C 的同义基础）",
    "gist10": "个人小动作收效甚微",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "自带购物袋对环保成效显著",
        "by": "accomplish little"
      },
      {
        "type": "以偏概全",
        "text": "所有个人行动都毫无意义",
        "by": "for example（只是举例的几项）"
      },
      {
        "type": "字面含义",
        "text": "这些行动对我们提出了很高要求",
        "by": "require very little of us（little 表极少）"
      }
    ]
  },
  "y2019-r4-p3-s3": {
    "clauses": [
      "主句：They could even be detrimental",
      "非谓语（现在分词）：satisfying a need …（伴随/结果状语）",
      "非谓语（不定式）：to have “done our bit”（need 的同位说明）",
      "定语从句：that allays our concerns and stops us doing more and asking more …",
      "非谓语（动名词）：doing more / asking more（stop sb doing 结构内）"
    ],
    "verbs": [
      {
        "chunk": "could be",
        "gloss": "可能是（对结果的判定）",
        "dir": "flat"
      },
      {
        "chunk": "satisfying",
        "gloss": "满足（把心理需要填上）",
        "dir": "in"
      },
      {
        "chunk": "to have done our bit",
        "gloss": "尽了本分（把力交出去）",
        "dir": "out"
      },
      {
        "chunk": "allays",
        "gloss": "安抚、平息（把忧虑按下去）",
        "dir": "in"
      },
      {
        "chunk": "stops",
        "gloss": "阻止（把行动拦住）",
        "dir": "in"
      },
      {
        "chunk": "asking more of",
        "gloss": "向……要求更多（向外索责）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "even",
        "judge": "递进：从「收效小」加码到「可能有害」"
      },
      {
        "word": "without",
        "judge": "钉范围：限定「从未迈向更大行动」这一状态"
      },
      {
        "word": "and",
        "judge": "并列：安抚忧虑与阻止行动是同一机制的两面"
      }
    ],
    "reading": "个人小动作 对 我们自己 发放道德免责，方向反（安抚了良心却挡住更大行动）",
    "predict": "若出题，正确项必是「道德许可会阻碍进一步努力」方向（37 题 B）",
    "gist10": "道德许可挡住更大行动",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "道德许可会激励我们做得更多",
        "by": "stops us doing more"
      },
      {
        "type": "偷换概念",
        "text": "道德许可削弱了我们的成就感",
        "by": "allays our concerns（安抚的是忧虑，不是成就感；37 题 C 借此设错）"
      },
      {
        "type": "过度推断",
        "text": "这些个人行动必然导致环境恶化",
        "by": "could even be（是可能，不是必然）"
      }
    ]
  },
  "y2019-r4-p4-s1": {
    "clauses": [
      "让步状语从句：While the conversation remains centered on shopping bags and straws",
      "主句：we’re ignoring the balance of power",
      "定语从句：that implies that …",
      "宾语从句：as “consumers” we must shop sustainably, rather than as “citizens” hold …",
      "非谓语（不定式）：to push for real systemic change（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "remains centered on",
        "gloss": "仍集中于（视线钉在小物件上）",
        "dir": "in"
      },
      {
        "chunk": "’re ignoring",
        "gloss": "忽视（把关键结构丢在一边）",
        "dir": "out"
      },
      {
        "chunk": "implies",
        "gloss": "意味着（指向某个结论）",
        "dir": "flat"
      },
      {
        "chunk": "must shop",
        "gloss": "必须购买消费（把钱花出去）",
        "dir": "out"
      },
      {
        "chunk": "hold … to account",
        "gloss": "问责、追责（向对方索要交代）",
        "dir": "out"
      },
      {
        "chunk": "to push for",
        "gloss": "推动、争取（向外施压）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：「讨论仍停在购物袋」让路，重心是「我们在忽视权力格局」"
      },
      {
        "word": "rather than",
        "judge": "取前舍后：否定「只当消费者买买买」，抬出「当公民去问责」"
      },
      {
        "word": "as",
        "judge": "钉范围：限定身份——以消费者身份 / 以公民身份，两种身份二选一"
      }
    ],
    "reading": "公众讨论 对 权力格局 视而不见，方向反（把系统问题缩成购物袋问题）",
    "predict": "若出题，正确项必是「应以公民身份问责政府、推动系统性变革」方向（38 题 D）",
    "gist10": "别只当消费者要当公民",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为当个绿色消费者就足以环保",
        "by": "rather than as “citizens”"
      },
      {
        "type": "偷换概念",
        "text": "作者主张个人应更多投入社区福利",
        "by": "hold our governments and industries to account（对象是政府与产业，不是社区；38 题 A 借此设错）"
      },
      {
        "type": "答非所问",
        "text": "作者认为我们与本地产业的关系正在改善",
        "by": "原句无 improving 之意（38 题 B）"
      }
    ]
  },
  "y2019-r4-p5-s1": {
    "clauses": [
      "主句一：It’s important to acknowledge that …",
      "宾语从句：that the environment isn’t everyone’s priority",
      "主句二：We shouldn’t expect it to be",
      "非谓语（不定式）：to acknowledge …（真正主语）",
      "非谓语（不定式）：to be（宾补，后省略 priority）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定重要）",
        "dir": "flat"
      },
      {
        "chunk": "to acknowledge",
        "gloss": "承认（把事实接进来）",
        "dir": "in"
      },
      {
        "chunk": "isn’t",
        "gloss": "不是（否定这个排序）",
        "dir": "flat"
      },
      {
        "chunk": "shouldn’t expect",
        "gloss": "不该指望（向外提要求）",
        "dir": "out"
      },
      {
        "chunk": "to be",
        "gloss": "是（省略后的判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "even",
        "judge": "递进：从「不是每个人」加码到「连大多数人都不是」"
      },
      {
        "word": "or",
        "judge": "钉范围：把否定范围从「每个人」扩到「大多数人」这一更狠的落点"
      }
    ],
    "reading": "作者 对 公众 降低预期，方向反（承认环境并非多数人的优先项）",
    "predict": "若出题，正确项必是「不能指望人人以环境为先」方向",
    "gist10": "环境非多数人优先",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "环境是所有人的头等关切",
        "by": "isn’t everyone’s priority"
      },
      {
        "type": "过度推断",
        "text": "大多数人完全不关心环境",
        "by": "isn’t … priority（不优先不等于不关心）"
      },
      {
        "type": "无中生有",
        "text": "作者主张放弃环保宣传",
        "by": "shouldn’t expect it to be（只是不该指望，未说放弃）"
      }
    ]
  },
  "y2019-r4-p5-s2": {
    "clauses": [
      "主句：Wellesley College professor Elizabeth R. DeSombre argues that …",
      "宾语从句：the best way is for the change to be structural",
      "非谓语（不定式）：to collectively change the behavior of large numbers of people（修饰 way）",
      "非谓语（不定式）：to be structural（for 结构中的 to do，作表语的一部分）"
    ],
    "verbs": [
      {
        "chunk": "argues",
        "gloss": "主张、论证（给出判断）",
        "dir": "flat"
      },
      {
        "chunk": "to change",
        "gloss": "改变（行为发生变化）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（判定最佳办法）",
        "dir": "flat"
      },
      {
        "chunk": "to be",
        "gloss": "成为（变化的结果形态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：限定 argues 的内容，只这一条主张入句"
      },
      {
        "word": "for",
        "judge": "钉范围：把「结构性」限定为 change 的属性，而非别的东西"
      }
    ],
    "reading": "学者 对 行为改变方式 给出判断：要靠结构，方向中性（是判定，不是行动）",
    "predict": "若出题，正确项必是「最佳办法是结构性、自上而下的改变」方向（39 题 D）",
    "gist10": "改变要靠结构而非个人",
    "traps": [
      {
        "type": "偷换概念",
        "text": "最佳办法是让个人自觉改变",
        "by": "the change to be structural（方向相反）"
      },
      {
        "type": "过度推断",
        "text": "结构性改变能立刻见效",
        "by": "原句只说 the best way，未提速度"
      },
      {
        "type": "无中生有",
        "text": "书中主张政府补贴环保企业",
        "by": "原句只讲 structural，未出现补贴"
      }
    ]
  },
  "y2019-r4-p6-s1": {
    "clauses": [
      "主句：This might mean …",
      "非谓语（动名词）：implementing policy …（宾语之一）",
      "定语从句：that adds a cost to environmentally problematic action",
      "非谓语（动名词）：banning single-use plastics altogether（宾语之二）"
    ],
    "verbs": [
      {
        "chunk": "might mean",
        "gloss": "可能意味着（推演后果）",
        "dir": "flat"
      },
      {
        "chunk": "implementing",
        "gloss": "实施、推行（把政策落地）",
        "dir": "out"
      },
      {
        "chunk": "adds a cost to",
        "gloss": "给……加成本（把代价压上去）",
        "dir": "in"
      },
      {
        "chunk": "banning",
        "gloss": "禁止（把行为挡在门外）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "such as",
        "judge": "钉范围：政策只举例到塑料税，不是全部手段"
      },
      {
        "word": "or",
        "judge": "并列：税收与禁令是两种可选手段，不互相排斥"
      }
    ],
    "reading": "政策 对 不利环境的行为 加成本或直接禁止，方向往里（收紧约束）",
    "predict": "若出题，正确项必是「用税收或禁令约束行为」方向",
    "gist10": "靠税收禁令约束行为",
    "traps": [
      {
        "type": "偷换概念",
        "text": "塑料税只针对一次性塑料制品",
        "by": "environmentally problematic action（范围是所有不利环境的行为）"
      },
      {
        "type": "字面含义",
        "text": "作者只是说「可能」，其实并不支持",
        "by": "might mean 是举例推演，非态度否定"
      },
      {
        "type": "过度推断",
        "text": "这类政策已经在全美实施",
        "by": "might mean（只是假设性推演）"
      }
    ]
  },
  "y2019-r4-p6-s2": {
    "clauses": [
      "主句：India has just announced …",
      "宾语从句：it will eliminate all single-use plastic in the country by 2022"
    ],
    "verbs": [
      {
        "chunk": "has just announced",
        "gloss": "刚刚宣布（把决定对外放出）",
        "dir": "out"
      },
      {
        "chunk": "will eliminate",
        "gloss": "将消除（把塑料清出去）",
        "dir": "out"
      },
      {
        "chunk": "eliminate … by 2022",
        "gloss": "限期清零（把塑料扫地出门）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "by 2022",
        "judge": "钉范围：把这项承诺锁定在 2022 年前完成"
      },
      {
        "word": "just",
        "judge": "钉范围：强调刚刚发生，时效是新的"
      }
    ],
    "reading": "印度 对 一次性塑料 宣布全面清零，方向往外（把塑料彻底清除出去）",
    "predict": "若出题，正确项必是「国家级禁令已给出时间表」方向",
    "gist10": "印度宣布限时清零塑料",
    "traps": [
      {
        "type": "过度推断",
        "text": "印度已经彻底消除了一次性塑料",
        "by": "will eliminate（将来时，尚未实现）"
      },
      {
        "type": "偷换概念",
        "text": "印度只禁止了塑料袋",
        "by": "all single-use plastic（全部一次性塑料）"
      },
      {
        "type": "字面含义",
        "text": "2022 年才开始禁用",
        "by": "by 2022（不迟于，不是从……起）"
      }
    ]
  },
  "y2019-r4-p6-s3": {
    "clauses": [
      "主句：There are also incentive-based ways",
      "非谓语（动名词）：making better environmental choices easier（of 的宾语）",
      "非谓语（动名词）：ensuring …（such as 的宾语）",
      "宾语从句：recycling is at least as easy as trash disposal"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "存在（判定有此类办法）",
        "dir": "flat"
      },
      {
        "chunk": "making … easier",
        "gloss": "使更容易（把门槛放低）",
        "dir": "in"
      },
      {
        "chunk": "ensuring",
        "gloss": "确保（把结果钉住）",
        "dir": "in"
      },
      {
        "chunk": "is",
        "gloss": "是（比较中的判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在税收、禁令之外再加一类手段"
      },
      {
        "word": "such as",
        "judge": "钉范围：举例限定激励型办法的具体形态"
      },
      {
        "word": "at least",
        "judge": "比较基准：回收的便利度不低于扔垃圾"
      }
    ],
    "reading": "激励型办法 对 公众选择 降低门槛，方向往里（把人往环保选项里引）",
    "predict": "若出题，正确项必是「用便利性激励引导选择」方向",
    "gist10": "让环保选择更容易",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "激励办法是提高环保选择的成本",
        "by": "making … easier"
      },
      {
        "type": "字面含义",
        "text": "回收必须比扔垃圾更方便",
        "by": "at least as easy as（只要求不更难）"
      },
      {
        "type": "无中生有",
        "text": "该办法已在印度全面推行",
        "by": "原句只说 There are ways，未提实施地"
      }
    ]
  },
  "y2019-r4-p7-s1": {
    "clauses": [
      "主句：DeSombre isn’t saying …",
      "宾语从句：people should stop caring about the environment",
      "非谓语（动名词）：caring about the environment（stop 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "isn’t saying",
        "gloss": "并不是说（否认某项主张）",
        "dir": "flat"
      },
      {
        "chunk": "should stop",
        "gloss": "应当停止（把行为收住）",
        "dir": "in"
      },
      {
        "chunk": "caring about",
        "gloss": "关心（把注意力投向环境）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "isn’t",
        "judge": "钉范围：否定的是「说」，不是「关心」，范围必须钉死"
      }
    ],
    "reading": "学者 对 公众关心环境 予以保留，方向中性（不否定关心，只否定「仅靠关心」）",
    "predict": "若出题，正确项必是「作者并未否定个人关心环境」方向",
    "gist10": "没否定关心环境",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "德松布尔主张人们别再关心环境",
        "by": "isn’t saying"
      },
      {
        "type": "字面含义",
        "text": "德松布尔认为关心环境毫无意义",
        "by": "原句只否定「叫人停止关心」这一读法"
      },
      {
        "type": "答非所问",
        "text": "德松布尔主张个人应停止购物",
        "by": "原句只谈 caring，未提购物"
      }
    ]
  },
  "y2019-r4-p7-s2": {
    "clauses": [
      "主句：It’s just that …",
      "表语从句：individual actions are too slow",
      "插入语：she says",
      "非谓语（不定式）：for that to be the only, or even primary, approach",
      "非谓语（动名词）：changing widespread behavior（to 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定「只是」）",
        "dir": "flat"
      },
      {
        "chunk": "are too slow",
        "gloss": "太慢（速度不够）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "说（引述观点）",
        "dir": "flat"
      },
      {
        "chunk": "to be",
        "gloss": "成为（判定能否担当）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "just",
        "judge": "钉范围：把判断收窄为「只是太慢」，不是否定关心"
      },
      {
        "word": "or even",
        "judge": "递进：连「主要途径」都不够格，程度再降一档"
      }
    ],
    "reading": "作者 对 个人行动 判为太慢不足，方向反（不足以担当改变行为的主力）",
    "predict": "若出题，正确项必是「个人行动太慢、不能只靠它」方向（40 题 C）",
    "gist10": "个人行动太慢不够用",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "个人行动是改变行为的主要途径",
        "by": "too slow for that to be the only, or even primary, approach"
      },
      {
        "type": "以偏概全",
        "text": "所有个人行动都毫无作用",
        "by": "too slow（是速度问题，不是无效）"
      },
      {
        "type": "偷换概念",
        "text": "作者主张立即停止个人行动",
        "by": "just that … too slow（只是判慢，未叫停）"
      }
    ]
  },
  "y2019-r4-p8-s1": {
    "clauses": [
      "主句：None of this is about writing off the individual",
      "非谓语（动名词）：writing off the individual（about 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定性质）",
        "dir": "flat"
      },
      {
        "chunk": "is about",
        "gloss": "关乎、意在（指向某做法）",
        "dir": "flat"
      },
      {
        "chunk": "writing off",
        "gloss": "否定、勾销（把人一笔划掉）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "None",
        "judge": "钉范围：全量否定，范围是前文所有论述，不是某一句"
      }
    ],
    "reading": "作者 对 个人 予以保留，方向中性（不否定个人价值，只调整权重）",
    "predict": "若出题，正确项必是「作者并未否定个人」方向",
    "gist10": "没有否定个人",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者主张放弃个人努力",
        "by": "None of this is about writing off"
      },
      {
        "type": "字面含义",
        "text": "作者要把个人写进文章里",
        "by": "write off（固定搭配，意为否定）"
      },
      {
        "type": "过度推断",
        "text": "作者认为个人已完全无可救药",
        "by": "the individual 只是被「不否定」，未加评价"
      }
    ]
  },
  "y2019-r4-p8-s2": {
    "clauses": [
      "主句：It’s just about putting things into perspective",
      "非谓语（动名词）：putting things into perspective（about 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定实质）",
        "dir": "flat"
      },
      {
        "chunk": "is about",
        "gloss": "关乎（指向某做法）",
        "dir": "flat"
      },
      {
        "chunk": "putting … into perspective",
        "gloss": "摆正、归位（把轻重重新排好）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "just",
        "judge": "钉范围：把命题收窄为「只是摆正视角」，不是推翻重来"
      }
    ],
    "reading": "作者 对 全局 做视角校准，方向中性（调整看法，不否定任何一方）",
    "predict": "若出题，正确项必是「只是要摆正个人与结构的位置」方向",
    "gist10": "只是要摆正视角",
    "traps": [
      {
        "type": "字面含义",
        "text": "要把东西放进透视镜里",
        "by": "put … into perspective（习语，非字面）"
      },
      {
        "type": "正反颠倒",
        "text": "作者要彻底推翻个人行动的价值",
        "by": "just about（只是调整视角）"
      },
      {
        "type": "无中生有",
        "text": "作者提出了新的环保技术方案",
        "by": "原句无任何技术内容"
      }
    ]
  },
  "y2019-r4-p8-s3": {
    "clauses": [
      "主句：We don’t have time",
      "非谓语（不定式）：to wait（后置定语修饰 time）"
    ],
    "verbs": [
      {
        "chunk": "don’t have",
        "gloss": "没有（缺少时间）",
        "dir": "flat"
      },
      {
        "chunk": "have time",
        "gloss": "有时间（拥有余地）",
        "dir": "flat"
      },
      {
        "chunk": "to wait",
        "gloss": "等待（把行动按住不动）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "don’t",
        "judge": "钉范围：全句否定，直接否掉「还等得起」这一前提"
      }
    ],
    "reading": "作者 对 拖延 明确否定，方向反（拒绝再等，要求马上行动）",
    "predict": "若出题，正确项必是「时间紧迫、不能再等」方向",
    "gist10": "时间紧迫不能再等",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "我们还有充足时间从容推进",
        "by": "don’t have time"
      },
      {
        "type": "过度推断",
        "text": "所有环保措施都已经太迟",
        "by": "to wait（只说不能等，未说无效）"
      },
      {
        "type": "答非所问",
        "text": "我们没有时间讨论塑料税",
        "by": "原句未提税，只讲等待"
      }
    ]
  },
  "y2019-r4-p8-s4": {
    "clauses": [
      "主句：We need progressive policies",
      "定语从句：that shape collective action （and rein in polluting businesses）",
      "非谓语（现在分词）：pushing for change（后置定语修饰 citizens）"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（缺口待补）",
        "dir": "in"
      },
      {
        "chunk": "shape",
        "gloss": "塑造（把行动塑成一个方向）",
        "dir": "in"
      },
      {
        "chunk": "rein in",
        "gloss": "约束、勒住（把企业收住）",
        "dir": "in"
      },
      {
        "chunk": "pushing for",
        "gloss": "推动、争取（向外施压）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：塑造集体行动与约束企业同属政策的两项功能"
      },
      {
        "word": "alongside",
        "judge": "递进：政策之外还要有公民，两者缺一不可"
      }
    ],
    "reading": "政策与公民 对 集体行动 双向用力，方向往里（约束企业、塑造行动）",
    "predict": "若出题，正确项必是「政策与公民共同推动变革」方向",
    "gist10": "政策加公民一起推动",
    "traps": [
      {
        "type": "以偏概全",
        "text": "只要有进步政策就足够了",
        "by": "alongside engaged citizens（还要有公民）"
      },
      {
        "type": "偷换概念",
        "text": "政策要约束的是普通消费者",
        "by": "rein in polluting businesses（对象是企业）"
      },
      {
        "type": "正反颠倒",
        "text": "作者反对公民参与推动变革",
        "by": "engaged citizens pushing for change"
      }
    ]
  }
};
