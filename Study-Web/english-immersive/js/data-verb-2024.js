/* 2024 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2024 = window.KAOYAN_VERB_2024 || {};

window.KAOYAN_VERB_2024.reading1 = {
  "y2024-r1-p1-s1": {
    "clauses": [
      "主句：Diane Coyle argues that …",
      "宾语从句：the digital economy requires new ways of thinking about progress",
      "非谓语（-ing）：thinking about progress（介词 of 后，动名词）",
      "介词短语：In her new book …（出处状语）",
      "同位语：an economist at Cambridge University"
    ],
    "verbs": [
      {
        "chunk": "argues",
        "gloss": "论证、主张（把判断抛出来）",
        "dir": "out"
      },
      {
        "chunk": "requires",
        "gloss": "要求、需要（向对象施加约束）",
        "dir": "in"
      },
      {
        "chunk": "thinking about",
        "gloss": "思考（对进步的认知）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In her new book",
        "judge": "钉范围：立论出自这本新书，限定来源"
      },
      {
        "word": "that",
        "judge": "钉范围：把后面整句收进 argues 的内容，是“主张”本身"
      }
    ],
    "reading": "科伊尔 对 读者 抛出“数字经济需要新思路”的主张，方向往外（把观点给出去）",
    "predict": "若出题，正确项必是“应以新方式衡量进步”方向",
    "gist10": "新书主张换思路看进步",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "科伊尔认为旧思路足以应对数字经济",
        "by": "requires new ways of thinking"
      },
      {
        "type": "偷换概念",
        "text": "她主张放弃经济增长",
        "by": "about progress（是重新思考进步，不是否定增长）"
      },
      {
        "type": "无中生有",
        "text": "书中给出了衡量进步的具体指标",
        "by": "requires new ways（只说需要新思路，未列指标）"
      }
    ]
  },
  "y2024-r1-p1-s2": {
    "clauses": [
      "主句：the gains will have to be more evenly shared",
      "报道分句：she writes",
      "让步状语从句：Whatever we mean by …",
      "非谓语（-ing）：the economy growing / things getting better（by 的宾语，动名词复合结构）"
    ],
    "verbs": [
      {
        "chunk": "mean by",
        "gloss": "指的是（给概念划界）",
        "dir": "flat"
      },
      {
        "chunk": "growing",
        "gloss": "增长（规模变大）",
        "dir": "flat"
      },
      {
        "chunk": "getting better",
        "gloss": "变好（状况改善）",
        "dir": "flat"
      },
      {
        "chunk": "will have to be shared",
        "gloss": "必须被分配（把收益分出去）",
        "dir": "out"
      },
      {
        "chunk": "writes",
        "gloss": "写道（给出判断）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Whatever",
        "judge": "让步只取主句：怎么定义都让路，重心在主句的分配要求"
      },
      {
        "word": "than",
        "judge": "比较基准：与近来相比，均匀度要更高"
      },
      {
        "word": "more evenly",
        "judge": "比较基准：程度加码，不是“平均”而是“更匀”"
      }
    ],
    "reading": "科伊尔 对 收益分配 提出更均匀的要求，方向往外（把收益分给更多人）",
    "predict": "若出题，正确项必是“增长收益应更公平地分享”方向",
    "gist10": "收益须比过去分得更匀",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "她认为现有分配方式已经足够公平",
        "by": "more evenly shared than in the recent past"
      },
      {
        "type": "偷换概念",
        "text": "她要求把所有财富平均分配",
        "by": "more evenly（更均匀，不是绝对平均）"
      },
      {
        "type": "过度推断",
        "text": "不这样分配经济就无法增长",
        "by": "will have to be shared（只讲分配义务，未断言增长停滞）"
      }
    ]
  },
  "y2024-r1-p1-s3": {
    "clauses": [
      "主句：An economy will not be politically sustainable",
      "非谓语（-ed）：undercut by automation（修饰 jobs）",
      "介词短语：of tech millionaires or billionaires and gig workers（修饰 economy）",
      "with 复合结构：with middle-income jobs undercut by automation"
    ],
    "verbs": [
      {
        "chunk": "undercut",
        "gloss": "削蚀、压低（把中产岗位往下砍）",
        "dir": "out"
      },
      {
        "chunk": "will not be",
        "gloss": "将不会（否定判定）",
        "dir": "flat"
      },
      {
        "chunk": "sustainable (sustain)",
        "gloss": "可持续（能否自我维持）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "钉范围：百万富翁或亿万富翁，只列顶端两类人"
      },
      {
        "word": "with",
        "judge": "钉范围：补充伴随状况，锁定“中产岗位被削”这一特征"
      },
      {
        "word": "not",
        "judge": "取前舍后：直接否定可持续性，是全句立场"
      }
    ],
    "reading": "自动化 对 中等收入岗位 造成削蚀，方向往外（岗位被挤掉），经济因此失去政治可持续性",
    "predict": "若出题，正确项必是“两极分化的经济会招致政治反弹”方向",
    "gist10": "两极分化经济难持续",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这种经济在政治上依然稳固",
        "by": "will not be … sustainable"
      },
      {
        "type": "以偏概全",
        "text": "所有岗位都被自动化取代",
        "by": "middle-income jobs（只限中等收入岗位）"
      },
      {
        "type": "偷换概念",
        "text": "科技富豪是经济不可持续的根源",
        "by": "An economy (of …)（说的是这种结构，不是某类人）"
      }
    ]
  },
  "y2024-r1-p2-s1": {
    "clauses": [
      "主句：Improving … and increasing … will require greater use",
      "报道分句（倒装）：says Coyle",
      "非谓语（to do）：to boost productivity（目的状语）",
      "非谓语（-ing）：including health care and construction（补充列举）"
    ],
    "verbs": [
      {
        "chunk": "Improving",
        "gloss": "提高、改善（把生活水平往上抬）",
        "dir": "out"
      },
      {
        "chunk": "increasing",
        "gloss": "增加（把富裕程度推高）",
        "dir": "out"
      },
      {
        "chunk": "will require",
        "gloss": "将需要（向对象索取投入）",
        "dir": "in"
      },
      {
        "chunk": "to boost",
        "gloss": "提升（把生产率顶上去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个动名词短语共用一个谓语 require"
      },
      {
        "word": "to",
        "judge": "钉范围：目的，用技术是为了提生产率"
      },
      {
        "word": "including",
        "judge": "钉范围：医疗、建筑只是举例，不是全部部门"
      }
    ],
    "reading": "数字技术 对 各行业生产率 形成推力，方向往外（技术投入换来产出提升）",
    "predict": "若出题，正确项必是“靠数字技术提高生产率”方向",
    "gist10": "提生产率靠数字技术",
    "traps": [
      {
        "type": "偷换概念",
        "text": "数字技术能立刻带来繁荣",
        "by": "will require … to boost（是长期手段，不是 instant 效果）"
      },
      {
        "type": "答非所问",
        "text": "数字技术会减少工作总量",
        "by": "boost productivity（讲的是生产率，不是岗位数）"
      },
      {
        "type": "以偏概全",
        "text": "只有医疗和建筑两个部门需要技术",
        "by": "various sectors, including …（两者只是举例）"
      }
    ]
  },
  "y2024-r1-p2-s2": {
    "clauses": [
      "主句：people can't be expected to embrace the changes",
      "条件状语从句：if they're not seeing the benefits",
      "条件状语从句：if they're just seeing good jobs being destroyed",
      "非谓语（to do）：to embrace the changes（主语补足语）",
      "非谓语（-ing 被动）：being destroyed（宾语补足语）"
    ],
    "verbs": [
      {
        "chunk": "can't be expected",
        "gloss": "不能被指望（期待落空）",
        "dir": "flat"
      },
      {
        "chunk": "to embrace",
        "gloss": "拥抱、接受（把变化接进来）",
        "dir": "in"
      },
      {
        "chunk": "are not seeing",
        "gloss": "看不到（感知缺失）",
        "dir": "flat"
      },
      {
        "chunk": "are just seeing",
        "gloss": "只看到（视野被收窄）",
        "dir": "flat"
      },
      {
        "chunk": "being destroyed",
        "gloss": "被摧毁（岗位被消灭）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前文讲技术红利，这里翻到公众不接受"
      },
      {
        "word": "if … if …",
        "judge": "钉范围：把“不接受”限定在这两个条件之下"
      },
      {
        "word": "just",
        "judge": "钉范围：只看到坏处，视野被收窄"
      }
    ],
    "reading": "公众 对 技术变革 关上大门，方向往里收（把变化挡在外面）",
    "predict": "若出题，正确项必是“民众看不到实惠就会抵触技术”方向",
    "gist10": "看不到好处就不接受",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人们天生就反对技术进步",
        "by": "if they're not seeing the benefits（是有条件的抵触，非天性）"
      },
      {
        "type": "过度推断",
        "text": "技术必然摧毁所有好岗位",
        "by": "good jobs being destroyed（是人们看到的现象，非全称判断）"
      },
      {
        "type": "无中生有",
        "text": "政府应发放补偿来换取支持",
        "by": "can't be expected to embrace（只说不能指望，未提补偿）"
      }
    ]
  },
  "y2024-r1-p3-s1": {
    "clauses": [
      "主句：Coyle said …",
      "宾语从句：she fears that …",
      "宾语从句：tech's inequality problem could be a roadblock",
      "非谓语（-ing）：deploying AI（介词 to 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "said",
        "gloss": "说（转述言论）",
        "dir": "flat"
      },
      {
        "chunk": "fears",
        "gloss": "担心（把风险纳入考量）",
        "dir": "in"
      },
      {
        "chunk": "could be",
        "gloss": "可能是（推测为障碍）",
        "dir": "flat"
      },
      {
        "chunk": "deploying",
        "gloss": "部署（把技术推出去用）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "In a recent interview",
        "judge": "钉范围：限定言论的时间与场合"
      },
      {
        "word": "could",
        "judge": "钉范围：推测语气，不是必然"
      },
      {
        "word": "that",
        "judge": "钉范围：把后面整句收进 fears 的内容"
      }
    ],
    "reading": "不平等问题 对 AI 部署 形成阻碍，方向往里收（把技术挡在门外）",
    "predict": "若出题，正确项必是“贫富分化会拖慢 AI 落地”方向",
    "gist10": "不平等拖住人工智能",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "科伊尔认为不平等并不妨碍 AI",
        "by": "a roadblock to deploying AI"
      },
      {
        "type": "过度推断",
        "text": "不平等会让 AI 彻底无法部署",
        "by": "could be（只是推测，不是必然）"
      },
      {
        "type": "偷换概念",
        "text": "她担心 AI 会加剧不平等",
        "by": "inequality … could be a roadblock to deploying AI（因果方向相反）"
      }
    ]
  },
  "y2024-r1-p3-s2": {
    "clauses": [
      "主句（引语）：We're talking about disruption",
      "报道分句：she says",
      "介词短语：about disruption（talk 的对象）"
    ],
    "verbs": [
      {
        "chunk": "'re talking",
        "gloss": "正在谈（进行体，强调当下）",
        "dir": "flat"
      },
      {
        "chunk": "talking about",
        "gloss": "谈的是（把话题指向某物）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "说（给话题下定性）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "about",
        "judge": "钉范围：把话题钉死在 disruption 这一个词上"
      }
    ],
    "reading": "科伊尔 对 话题 作出“颠覆”的定性，方向中性（只界定，未表态好坏）",
    "predict": "若出题，正确项必是“AI 属于颠覆性技术”方向",
    "gist10": "她称这是颠覆性变化",
    "traps": [
      {
        "type": "字面含义",
        "text": "她正在和别人交谈",
        "by": "are talking about（谈的是议题，不是动作）"
      },
      {
        "type": "无中生有",
        "text": "她认为颠覆必然带来好处",
        "by": "disruption（只说颠覆，未判好坏）"
      },
      {
        "type": "答非所问",
        "text": "这句给出了 disruption 的准确定义",
        "by": "We're talking about（只是点题，未定义）"
      }
    ]
  },
  "y2024-r1-p4-s1": {
    "clauses": [
      "主句：These are transformative technologies",
      "定语从句：that change the ways …",
      "定语从句（省略关系词）：we spend our time every day",
      "定语从句：that change business models …",
      "定语从句：that succeed"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（归类判定）",
        "dir": "flat"
      },
      {
        "chunk": "change the ways",
        "gloss": "改变方式（把既有做法改掉）",
        "dir": "flat"
      },
      {
        "chunk": "spend",
        "gloss": "花费（把时间投出去）",
        "dir": "out"
      },
      {
        "chunk": "change business models",
        "gloss": "改变商业模式",
        "dir": "flat"
      },
      {
        "chunk": "succeed",
        "gloss": "成功（在竞争中胜出）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "that … that …",
        "judge": "并列：两个定语从句同挂 technologies"
      },
      {
        "word": "every day",
        "judge": "钉范围：限定“每天”的时间安排"
      },
      {
        "word": "that succeed",
        "judge": "钉范围：只限那些已经成功的商业模式"
      }
    ],
    "reading": "变革性技术 对 时间安排与商业模式 施加改变，方向中性（陈述影响，未判好坏）",
    "predict": "若出题，正确项必是“技术深刻改变日常与商业”方向",
    "gist10": "技术改变生活与商业",
    "traps": [
      {
        "type": "偷换概念",
        "text": "技术只改变了工作方式",
        "by": "the ways we spend our time every day（是全部日常时间）"
      },
      {
        "type": "以偏概全",
        "text": "所有商业模式都会被改变",
        "by": "business models that succeed（只提已成功的那些）"
      },
      {
        "type": "过度推断",
        "text": "技术变革必然提高效率",
        "by": "change（只说改变，未说变好）"
      }
    ]
  },
  "y2024-r1-p4-s2": {
    "clauses": [
      "主句：you need social buy-in",
      "插入语（报道分句）：she adds",
      "非谓语（to do）：To make such “tremendous changes”（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "To make",
        "gloss": "做出、造成（把变革推行出去）",
        "dir": "out"
      },
      {
        "chunk": "adds",
        "gloss": "补充说（追加信息）",
        "dir": "out"
      },
      {
        "chunk": "need",
        "gloss": "需要（向外界索取）",
        "dir": "in"
      },
      {
        "chunk": "social buy-in (buy in)",
        "gloss": "社会认可（把公众支持收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "To",
        "judge": "钉范围：目的，做出改变的前提条件"
      },
      {
        "word": "such",
        "judge": "钉范围：回指上文那种量级的改变"
      }
    ],
    "reading": "变革 对 社会 索取认可，方向往里收（要先取得公众接纳才能推进）",
    "predict": "若出题，正确项必是“技术变革须先获公众认可”方向",
    "gist10": "大变革需社会认可",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "技术变革可以不顾公众态度",
        "by": "you need social buy-in"
      },
      {
        "type": "偷换概念",
        "text": "需要的是社会资金投入",
        "by": "buy-in（是认同，不是购买或投资）"
      },
      {
        "type": "无中生有",
        "text": "政府应强制推行技术变革",
        "by": "social buy-in（强调自愿认可，非强制）"
      }
    ]
  },
  "y2024-r1-p5-s1": {
    "clauses": [
      "主句：resentment is simmering among many",
      "报道分句（倒装）：says Coyle",
      "状语从句：as the benefits are perceived to go to elites …",
      "非谓语（to do）：to go to elites（主语补足语）"
    ],
    "verbs": [
      {
        "chunk": "is simmering",
        "gloss": "正在积聚（不满在底下翻腾）",
        "dir": "in"
      },
      {
        "chunk": "are perceived",
        "gloss": "被认为（外界观感）",
        "dir": "flat"
      },
      {
        "chunk": "go to",
        "gloss": "流向（好处给到某方）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "说（转述判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Instead",
        "judge": "取前舍后：与“需要社会认可”相反，现实是不满积聚"
      },
      {
        "word": "as",
        "judge": "因果：不满的原因是好处流向精英"
      },
      {
        "word": "among many",
        "judge": "钉范围：只限“许多人”，不是全体"
      },
      {
        "word": "a handful of",
        "judge": "钉范围：城市数量极少，强化集中"
      }
    ],
    "reading": "好处 对 精英 单向流入，方向往外（收益被少数城市吸走），民众因此积怨",
    "predict": "若出题，正确项必是“技术红利集中于少数城市引发不满”方向",
    "gist10": "好处只流向少数精英",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "民众对技术红利普遍满意",
        "by": "resentment is simmering"
      },
      {
        "type": "以偏概全",
        "text": "所有城市都拿到了技术红利",
        "by": "a handful of prosperous cities"
      },
      {
        "type": "过度推断",
        "text": "不满已经演变成社会动乱",
        "by": "is simmering（只是酝酿，尚未爆发为 unrest）"
      }
    ]
  },
  "y2024-r1-p6-s1": {
    "clauses": [
      "主句：a short list had roughly 38% of all tech jobs",
      "定语从句：that included San Francisco, San Jose, Boston, and Seattle",
      "介词短语：According to the Brookings Institution（信息来源状语）"
    ],
    "verbs": [
      {
        "chunk": "had",
        "gloss": "拥有、占（把份额握在手里）",
        "dir": "in"
      },
      {
        "chunk": "included",
        "gloss": "包括（把城市纳入名单）",
        "dir": "in"
      },
      {
        "chunk": "According to",
        "gloss": "根据（引用机构数据）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "According to",
        "judge": "钉范围：数据出自布鲁金斯学会，非作者自算"
      },
      {
        "word": "that included",
        "judge": "钉范围：四个城市只是八城中的举例"
      },
      {
        "word": "by 2019",
        "judge": "钉范围：截止时点，数据累计到 2019 年"
      }
    ],
    "reading": "八座城市 对 全美科技岗位 形成高度占有，方向往里收（岗位被少数城市吸纳）",
    "predict": "若出题，正确项必是“科技岗位高度集中于少数城市”方向",
    "gist10": "八城占近四成科技岗",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这八座城市拥有全美 38% 的人口",
        "by": "of all tech jobs（是岗位，不是人口）"
      },
      {
        "type": "以偏概全",
        "text": "美国所有城市的科技岗位都很多",
        "by": "a short list of eight … cities"
      },
      {
        "type": "过度推断",
        "text": "这种集中格局会一直持续下去",
        "by": "by 2019（只说到 2019 年为止）"
      }
    ]
  },
  "y2024-r1-p6-s2": {
    "clauses": [
      "主句一：New AI technologies are particularly concentrated",
      "主句二：Mark Muro and Sifan Liu estimate that …",
      "宾语从句：just 15 cities account for two-thirds of …",
      "介词短语：in the United States（限定范围）"
    ],
    "verbs": [
      {
        "chunk": "are concentrated",
        "gloss": "集中（被聚拢到少数地方）",
        "dir": "in"
      },
      {
        "chunk": "estimate",
        "gloss": "估计（给出测算）",
        "dir": "flat"
      },
      {
        "chunk": "account for",
        "gloss": "占（握住份额）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "particularly",
        "judge": "递进：在“集中”之上再加码"
      },
      {
        "word": "just",
        "judge": "钉范围：只有 15 城，凸显极端集中"
      },
      {
        "word": "and",
        "judge": "并列：assets 与 capabilities 是同一类资源"
      }
    ],
    "reading": "十五座城市 对 全美 AI 资产 形成垄断性占有，方向往里收（资源被少数城市吸走）",
    "predict": "若出题，正确项必是“AI 资源分布极不均衡”方向",
    "gist10": "智能资源集中于十五城",
    "traps": [
      {
        "type": "偷换概念",
        "text": "15 城拥有全美三分之二的科技岗位",
        "by": "AI assets and capabilities（是资产与能力，不是岗位）"
      },
      {
        "type": "正反颠倒",
        "text": "AI 技术在美国分布得比较均衡",
        "by": "particularly concentrated"
      },
      {
        "type": "无中生有",
        "text": "这 15 座城市都位于加州",
        "by": "in the United States（只说全美，未列州名）"
      }
    ]
  },
  "y2024-r1-p7-s1": {
    "clauses": [
      "主句：The dominance means that …",
      "宾语从句：geographical disparities in wealth will continue to soar",
      "非谓语（to do）：to soar（continue 的宾语）",
      "介词短语：of a few cities / in the invention and commercialization / of AI"
    ],
    "verbs": [
      {
        "chunk": "means",
        "gloss": "意味着（推出结论）",
        "dir": "flat"
      },
      {
        "chunk": "will continue",
        "gloss": "将继续（态势延续）",
        "dir": "flat"
      },
      {
        "chunk": "to soar",
        "gloss": "飙升（差距向上冲开）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "of a few cities",
        "judge": "钉范围：主导者只限少数城市"
      },
      {
        "word": "in the invention and commercialization",
        "judge": "钉范围：主导只发生在发明与商业化两个环节"
      },
      {
        "word": "that",
        "judge": "钉范围：从句是 means 的具体内容"
      }
    ],
    "reading": "少数城市 对 财富分布 形成拉大效应，方向往外（差距被越推越开）",
    "predict": "若出题，正确项必是“AI 主导地位会加剧地区贫富差距”方向",
    "gist10": "少数城市拉大贫富差距",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "AI 发展会缩小地区之间的差距",
        "by": "will continue to soar"
      },
      {
        "type": "偷换概念",
        "text": "少数城市垄断了 AI 的发明",
        "by": "invention and commercialization（是发明与商业化两个环节）"
      },
      {
        "type": "过度推断",
        "text": "差距扩大到一定程度就会自动停止",
        "by": "will continue to soar（未设上限）"
      }
    ]
  },
  "y2024-r1-p7-s2": {
    "clauses": [
      "主句一（部分倒装）：Not only will this foster political and social unrest",
      "主句二：but it could hold back the sorts of AI technologies",
      "方式状语从句：as Coyle suggests",
      "非谓语（-ed）：needed for regional economies to grow（修饰 technologies）",
      "非谓语（to do）：to grow（复合结构中表目的）"
    ],
    "verbs": [
      {
        "chunk": "will foster",
        "gloss": "助长、催生（把动荡养大）",
        "dir": "out"
      },
      {
        "chunk": "could hold back",
        "gloss": "可能阻碍（把技术往回拽）",
        "dir": "in"
      },
      {
        "chunk": "suggests",
        "gloss": "认为、暗示（提出看法）",
        "dir": "flat"
      },
      {
        "chunk": "needed",
        "gloss": "所需的（被地区经济需要）",
        "dir": "in"
      },
      {
        "chunk": "to grow",
        "gloss": "增长（规模扩张）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Not only … but",
        "judge": "递进：危害不止一种，后者更重"
      },
      {
        "word": "as",
        "judge": "钉范围：把这个判断归到科伊尔名下"
      },
      {
        "word": "could",
        "judge": "钉范围：推测语气，不是必然"
      }
    ],
    "reading": "这种集中 对 地区经济 形成拖拽，方向往里收（把增长机会收走、压住）",
    "predict": "若出题，正确项必是“AI 集中既加剧动荡又拖慢地区增长”方向",
    "gist10": "集中既生乱又拖增长",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "AI 集中只有经济好处，没有社会代价",
        "by": "foster political and social unrest"
      },
      {
        "type": "过度推断",
        "text": "AI 集中必然引发社会革命",
        "by": "unrest（只是动荡，未说革命）"
      },
      {
        "type": "答非所问",
        "text": "本句解释了如何消除地区差距",
        "by": "hold back（只讲危害，未给方案）"
      }
    ]
  },
  "y2024-r1-p8-s1": {
    "clauses": [
      "主句：Part of the solution could lie in loosening the stranglehold",
      "定语从句：that Big Tech has on defining the AI agenda",
      "非谓语（-ing）：loosening the stranglehold（介词 in 的宾语）",
      "非谓语（-ing）：defining the AI agenda（介词 on 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "could lie in",
        "gloss": "可能在于（把办法落在某处）",
        "dir": "flat"
      },
      {
        "chunk": "loosening",
        "gloss": "放松（把钳制松开）",
        "dir": "out"
      },
      {
        "chunk": "has … on",
        "gloss": "对……握有（控制权）",
        "dir": "in"
      },
      {
        "chunk": "defining",
        "gloss": "设定（把议程框定）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Part of",
        "judge": "钉范围：只是部分办法，不是全部方案"
      },
      {
        "word": "somehow",
        "judge": "钉范围：手段未明，语气含糊"
      },
      {
        "word": "that",
        "judge": "钉范围：从句限定这是“大科技公司”的钳制"
      }
    ],
    "reading": "监管方 对 大科技公司 松绑，方向往外（把被垄断的议程权放出来）",
    "predict": "若出题，正确项必是“应削弱科技巨头对 AI 议程的掌控”方向",
    "gist10": "解法在松开巨头钳制",
    "traps": [
      {
        "type": "偷换概念",
        "text": "解决办法是给大科技公司更多资金",
        "by": "loosening the stranglehold（是松绑，不是加码）"
      },
      {
        "type": "过度推断",
        "text": "只要松绑就能彻底解决问题",
        "by": "Part of the solution（只是一部分）"
      },
      {
        "type": "正反颠倒",
        "text": "作者主张加强巨头对 AI 议程的控制",
        "by": "loosening … stranglehold"
      }
    ]
  },
  "y2024-r1-p8-s2": {
    "clauses": [
      "主句：That will likely take increased federal funding",
      "介词短语：for research（说明经费用途）",
      "形容词短语后置：independent of the tech giants（修饰 research）"
    ],
    "verbs": [
      {
        "chunk": "will take",
        "gloss": "将需要（付出成本）",
        "dir": "in"
      },
      {
        "chunk": "increased",
        "gloss": "增加（把经费往上加）",
        "dir": "out"
      },
      {
        "chunk": "funding (fund)",
        "gloss": "资助（把钱投进去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "likely",
        "judge": "钉范围：推测语气，不是确定"
      },
      {
        "word": "independent of",
        "judge": "钉范围：受资助的研究必须与巨头脱钩"
      },
      {
        "word": "for",
        "judge": "钉范围：钱只用于研究这一用途"
      }
    ],
    "reading": "联邦政府 对 科研 增加投入，方向往外（把钱投给独立研究）",
    "predict": "若出题，正确项必是“需政府出钱支持独立于巨头的研究”方向",
    "gist10": "需联邦资助独立研究",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这笔钱应该给科技巨头",
        "by": "independent of the tech giants"
      },
      {
        "type": "过度推断",
        "text": "增加经费就一定能打破垄断",
        "by": "will likely take（只说需要钱，未保证结果）"
      },
      {
        "type": "答非所问",
        "text": "作者主张禁止大公司做 AI 研究",
        "by": "independent of（是独立，不是禁止）"
      }
    ]
  },
  "y2024-r1-p9-s1": {
    "clauses": [
      "主句：A more immediate response is to broaden … to conceive …",
      "非谓语（to do）：to broaden our digital imaginations（表语）",
      "非谓语（to do）：to conceive of AI technologies（表语）",
      "定语从句：that don't simply replace jobs but expand opportunities …",
      "定语从句：that different parts of the country care most about"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（给出对策）",
        "dir": "flat"
      },
      {
        "chunk": "to broaden",
        "gloss": "拓展（把想象力撑开）",
        "dir": "out"
      },
      {
        "chunk": "to conceive of",
        "gloss": "构想（把技术想出来）",
        "dir": "out"
      },
      {
        "chunk": "replace",
        "gloss": "取代（把岗位换掉）",
        "dir": "in"
      },
      {
        "chunk": "expand",
        "gloss": "扩大（把机会铺开）",
        "dir": "out"
      },
      {
        "chunk": "care most about",
        "gloss": "最关心（公众的关注点）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not simply … but",
        "judge": "取前舍后：否定“只替代岗位”，重心落在“扩大机会”"
      },
      {
        "word": "more immediate",
        "judge": "比较基准：与上句的联邦经费相比，这条对策更直接"
      },
      {
        "word": "like",
        "judge": "钉范围：医疗、教育、制造只是举例"
      }
    ],
    "reading": "AI 对 就业 从替代转为扩机会，方向往外（把机会铺向各地）",
    "predict": "若出题，正确项必是“应让 AI 扩大机会而非单纯替代岗位”方向",
    "gist10": "技术应扩机会少替代",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者主张用 AI 取代更多岗位",
        "by": "don't simply replace jobs but expand opportunities"
      },
      {
        "type": "以偏概全",
        "text": "AI 只应服务医疗、教育、制造三个行业",
        "by": "like …（举例，非穷举）"
      },
      {
        "type": "过度推断",
        "text": "拓展想象力就能消除地区差距",
        "by": "a more immediate response（只是一项对策，未保证结果）"
      }
    ]
  }
};

window.KAOYAN_VERB_2024.reading2 = {
  "y2024-r2-p1-s1": {
    "clauses": [
      "主句（被转述）：The UK is facing a future construction crisis",
      "转述主句：Confor has warned",
      "介词短语（原因状语）：because of a failure",
      "非谓语（不定式）：to plant trees（修饰 failure）",
      "非谓语（不定式）：to produce wood（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "is facing",
        "gloss": "正面临（危机压过来）",
        "dir": "flat"
      },
      {
        "chunk": "has warned",
        "gloss": "已发出警告（把警报抛出去）",
        "dir": "out"
      },
      {
        "chunk": "to plant trees",
        "gloss": "种树（把树培育起来）",
        "dir": "in"
      },
      {
        "chunk": "to produce wood",
        "gloss": "出产木材（把资源交出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "because of",
        "judge": "钉范围：把危机成因钉死在「没种树」一条上，不含需求增长等其他因素"
      }
    ],
    "reading": "不种树的英国 对 建筑业 埋下未来危机，方向反（供给缺口来自自身不作为）；若出题，正确项必是「木材自给不足会拖累建筑业」方向",
    "predict": "若出题，正确项必是「问题源于本国植树与产材不足」方向",
    "gist10": "砍树不足埋下建筑危机",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "英国建筑业危机已经爆发",
        "by": "a future construction crisis（是 future，尚未发生）"
      },
      {
        "type": "偷换概念",
        "text": "危机是外国限制木材出口造成的",
        "by": "because of a failure to plant trees（成因指向英国自己不种树）"
      },
      {
        "type": "无中生有",
        "text": "Confor 主张直接禁止木材进口",
        "by": "has warned（只发出警告，未提任何禁令）"
      }
    ]
  },
  "y2024-r2-p1-s2": {
    "clauses": [
      "主句：The forestry and wood trade body has called for urgent action",
      "非谓语（不定式）：to reduce the country's reliance on timber imports（说明 action 内容）",
      "非谓语（不定式）：(to) provide a stable supply of wood for future generations（与上一个 to do 并列）",
      "介词短语：on timber imports（修饰 reliance）",
      "介词短语：for future generations（限定供应对象）"
    ],
    "verbs": [
      {
        "chunk": "has called for",
        "gloss": "呼吁（把诉求对外发出）",
        "dir": "out"
      },
      {
        "chunk": "to reduce ... reliance",
        "gloss": "减少依赖（把摊子收回来）",
        "dir": "in"
      },
      {
        "chunk": "to provide a supply",
        "gloss": "提供供应（把木材给出去）",
        "dir": "out"
      },
      {
        "chunk": "reliance on imports",
        "gloss": "依赖进口（靠外部供给）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：从「少靠进口」加码到「稳定供给后代」，目标层层加高"
      },
      {
        "word": "for future generations",
        "judge": "钉范围：把供应义务限定到子孙后代这一时间跨度"
      }
    ],
    "reading": "行业机构 对 政府 提出两项诉求，方向往外（把要求抛给决策者，指向扩大本土供给）；若出题，正确项必是「应提高本国木材供应」方向",
    "predict": "若出题，正确项必是「减少进口依赖、稳定本土供给」方向",
    "gist10": "行业呼吁减少进口稳供",
    "traps": [
      {
        "type": "偷换概念",
        "text": "机构要求削减木材总需求",
        "by": "reduce ... reliance on timber imports（减的是进口依赖，不是需求）"
      },
      {
        "type": "正反颠倒",
        "text": "机构主张继续扩大木材进口",
        "by": "reduce the country's reliance on timber imports"
      },
      {
        "type": "过度推断",
        "text": "机构要求政府立即停止进口木材",
        "by": "urgent action（只呼吁紧急行动，未主张断供）"
      }
    ]
  },
  "y2024-r2-p1-s3": {
    "clauses": [
      "主句：only 20 per cent of the UK's wood requirement is home-grown",
      "对比状语从句：while it remains the second-largest net importer of timber in the world",
      "非谓语（过去分词作表语）：home-grown",
      "介词短语：of the UK's wood requirement / of timber / in the world"
    ],
    "verbs": [
      {
        "chunk": "is home-grown",
        "gloss": "由本国种植（内部自产）",
        "dir": "in"
      },
      {
        "chunk": "is",
        "gloss": "是（判定比例）",
        "dir": "flat"
      },
      {
        "chunk": "remains",
        "gloss": "仍然是（状态延续）",
        "dir": "flat"
      },
      {
        "chunk": "imports (net importer)",
        "gloss": "净进口（把木材买进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "while",
        "judge": "取前舍后：前半只给自给率做铺垫，后半「全球第二进口国」才是问题所在"
      },
      {
        "word": "only",
        "judge": "钉范围：把 20% 压成「仅仅」，强调不足而非达标"
      },
      {
        "word": "Currently",
        "judge": "钉范围：限定为当下状况，不含历史趋势"
      }
    ],
    "reading": "英国 对 自身木材需求 只能自给两成、其余靠进口，方向往里（依赖外部输入）；若出题，正确项必是「本土供给严重不足」方向",
    "predict": "若出题，正确项必是「英国木材自给率过低、依赖进口」方向",
    "gist10": "自给两成却进口第二",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "英国木材已基本实现自给",
        "by": "only 20 per cent is home-grown"
      },
      {
        "type": "偷换概念",
        "text": "英国是世界第二大木材出口国",
        "by": "net importer（是进口国，不是出口国）"
      },
      {
        "type": "过度推断",
        "text": "英国木材需求正在快速下降",
        "by": "remains（只讲状态延续，未提需求变化）"
      }
    ]
  },
  "y2024-r2-p2-s1": {
    "clauses": [
      "主句：the trade body says (that) …",
      "宾语从句：these don't go far enough and fail to promote the benefits",
      "非谓语（现在分词）：Coming at a time of fresh incentives …（时间状语）",
      "非谓语（不定式）：to grow more trees（说明激励内容）",
      "非谓语（不定式）：to promote the benefits / to boost timber supplies（宾语与目的）"
    ],
    "verbs": [
      {
        "chunk": "says",
        "gloss": "表示（把判断说出去）",
        "dir": "out"
      },
      {
        "chunk": "don't go far enough",
        "gloss": "力度不够（推进不到位）",
        "dir": "flat"
      },
      {
        "chunk": "fail to promote",
        "gloss": "未能宣传推广（好处没推出去）",
        "dir": "in"
      },
      {
        "chunk": "to boost timber supplies",
        "gloss": "增加木材供应（把产出做大）",
        "dir": "out"
      },
      {
        "chunk": "Coming at a time",
        "gloss": "恰逢（时机判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "at a time of",
        "judge": "钉范围：把评价限定在「政府刚出新激励」这个时机内"
      },
      {
        "word": "and",
        "judge": "递进：从「力度不够」加码到「连好处都没宣传」"
      }
    ],
    "reading": "行业机构 对 政府新激励 给出否定评价，方向反（措施不足以解决问题）；若出题，正确项必是「新激励力度不足、难解建筑危机」方向",
    "predict": "若出题，正确项必是「激励措施不够、无法化解危机」方向",
    "gist10": "新激励力度还不够",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "机构认为新激励及时且有效",
        "by": "don't go far enough and fail to promote"
      },
      {
        "type": "偷换概念",
        "text": "激励措施出台得太晚",
        "by": "at a time of（只是并列时机，未评价早晚；Q27 B 的 wrong time 由此排除）"
      },
      {
        "type": "过度推断",
        "text": "机构要求取消这些激励措施",
        "by": "fail to promote（只批没宣传好处，未要求取消）"
      }
    ]
  },
  "y2024-r2-p2-s2": {
    "clauses": [
      "前分句（部分倒装）：Not only are we facing a carbon crisis now",
      "后分句：but we will also be facing a future construction crisis",
      "转述主句：said Stuart Goodall",
      "同位语：chief executive of Confor",
      "非谓语（不定式）：to plant trees / to produce wood"
    ],
    "verbs": [
      {
        "chunk": "are facing",
        "gloss": "正面临（危机压身）",
        "dir": "flat"
      },
      {
        "chunk": "will be facing",
        "gloss": "将要面临（未来压过来）",
        "dir": "flat"
      },
      {
        "chunk": "said",
        "gloss": "说（把话抛出）",
        "dir": "out"
      },
      {
        "chunk": "to plant trees",
        "gloss": "种树（培育起来）",
        "dir": "in"
      },
      {
        "chunk": "to produce wood",
        "gloss": "出产木材（交出资源）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Not only ... but also",
        "judge": "递进：危机从「现在」叠加到「未来」，浓度加码"
      },
      {
        "word": "because of",
        "judge": "钉范围：把建筑危机的原因钉在「没种树」上，与碳危机并列同源"
      }
    ],
    "reading": "英国 对 自身 叠加碳危机与建材危机，方向反（问题在累积而非缓解）；若出题，正确项必是「两重危机并存且同因」方向",
    "predict": "若出题，正确项必是「不种树既伤气候又伤建筑供给」方向",
    "gist10": "碳危机叠加建筑危机",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "碳危机已过，只剩建筑危机",
        "by": "Not only are we facing ... now, but ... also（两者并存）"
      },
      {
        "type": "偷换概念",
        "text": "建筑危机的原因是碳排放过高",
        "by": "because of a failure to plant trees to produce wood（成因是没种树）"
      },
      {
        "type": "答非所问",
        "text": "古德尔在解释 Confor 的组织架构",
        "by": "chief executive of Confor（只是身份交代，不是论点）"
      }
    ]
  },
  "y2024-r2-p2-s3": {
    "clauses": [
      "主句：we have not taken responsibility",
      "非谓语（现在分词）：leaving us exposed … and fighting …（结果状语）",
      "非谓语（过去分词作宾补）：exposed to fluctuating prices",
      "非谓语（现在分词作宾补）：fighting for future supplies of wood",
      "状语从句：as global demand rises and our own supplies fall"
    ],
    "verbs": [
      {
        "chunk": "have not taken responsibility",
        "gloss": "未承担责任（该揽的没揽）",
        "dir": "out"
      },
      {
        "chunk": "investing in",
        "gloss": "投入资金（往里投）",
        "dir": "in"
      },
      {
        "chunk": "leaving us exposed",
        "gloss": "使我们暴露于风险",
        "dir": "out"
      },
      {
        "chunk": "fighting for supplies",
        "gloss": "争抢供应（往外争夺）",
        "dir": "out"
      },
      {
        "chunk": "rises / fall",
        "gloss": "一升一降（趋势描述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "For decades",
        "judge": "钉范围：把过失限定为长达数十年的持续状态"
      },
      {
        "word": "as",
        "judge": "钉范围：把争抢钉在「全球需求升、本国供应降」这个背景上"
      },
      {
        "word": "and",
        "judge": "递进：需求上升与自身下降双压，形势加码"
      }
    ],
    "reading": "英国 对 本国木材供应 长期不投资，结果反受价格与供应制约，方向反（自己拆掉自己的保障）；若出题，正确项必是「价格波动的根源是投资不足」方向",
    "predict": "若出题，正确项必是「对种木材投资不足导致受制于国际价格」方向",
    "gist10": "不投资致木材受制于人",
    "traps": [
      {
        "type": "偷换概念",
        "text": "价格波动的根源是进口关税过高",
        "by": "investing in our domestic wood supply（指向国内投资不足，题干 Q28 的 imports/traders 均无关）"
      },
      {
        "type": "正反颠倒",
        "text": "英国长期大力投资本土木材供应",
        "by": "have not taken responsibility for investing"
      },
      {
        "type": "过度推断",
        "text": "未来英国将完全买不到木材",
        "by": "fighting for future supplies（是争抢，不是断供）"
      }
    ]
  },
  "y2024-r2-p3-s1": {
    "clauses": [
      "主句：The UK has ideal conditions and is a global leader",
      "宾语从句：that its forests are sustainably managed（作 certifying 的宾语）",
      "非谓语（动名词）：certifying（介词 in 的宾语）",
      "非谓语（不定式）：to build low-carbon homes（目的状语）",
      "转述主句：Confor says"
    ],
    "verbs": [
      {
        "chunk": "has ideal conditions",
        "gloss": "具备理想条件（拥有）",
        "dir": "flat"
      },
      {
        "chunk": "is a global leader",
        "gloss": "处于全球领先（地位判定）",
        "dir": "flat"
      },
      {
        "chunk": "growing wood",
        "gloss": "种植木材（培育）",
        "dir": "in"
      },
      {
        "chunk": "are sustainably managed",
        "gloss": "被可持续经营（管起来）",
        "dir": "in"
      },
      {
        "chunk": "certifying",
        "gloss": "认证（对外出具证明）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：不止条件好，连认证都领先，优势加码"
      },
      {
        "word": "in certifying",
        "judge": "钉范围：领先只限「认证」这一项，不是全面领先"
      },
      {
        "word": "for growing wood",
        "judge": "钉范围：条件专指种木材，而非所有农业"
      }
    ],
    "reading": "英国 对 自身林业 具备条件且认证领先，方向正（能力被肯定）；若出题，正确项必是「英国有基础把木材种好」方向",
    "predict": "若出题，正确项必是「英国具备扩大本土木材生产的条件」方向",
    "gist10": "条件优越且认证领先",
    "traps": [
      {
        "type": "以偏概全",
        "text": "英国各行业都处于全球领先",
        "by": "in certifying（领先只限森林认证一项）"
      },
      {
        "type": "偷换概念",
        "text": "英国森林已全部实现可持续管理",
        "by": "certifying that ... are managed（说的是认证能力，不是全部达标）"
      },
      {
        "type": "无中生有",
        "text": "英国低碳住宅已大量使用本土木材",
        "by": "ideal conditions for growing wood（只讲条件，未讲实际用量）"
      }
    ]
  },
  "y2024-r2-p3-s2": {
    "clauses": [
      "让步状语从句：While around three quarters of Scottish homes are built from Scottish timber",
      "主句：the use of home-grown wood in England is only around 25 per cent",
      "非谓语（过去分词，被动）：are built",
      "介词短语：of Scottish homes / from Scottish timber / in England"
    ],
    "verbs": [
      {
        "chunk": "are built from",
        "gloss": "用（苏格兰木材）建造（消耗木材）",
        "dir": "out"
      },
      {
        "chunk": "the use of",
        "gloss": "使用（把木材用掉）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（判定比例）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：苏格兰那 75% 只是让路，英格兰的 25% 才是要说明的问题"
      },
      {
        "word": "only",
        "judge": "钉范围：把 25% 压成「仅仅」，强调偏低"
      },
      {
        "word": "around",
        "judge": "钉范围：约数，不作精确统计"
      }
    ],
    "reading": "英格兰 对 本土木材 使用率极低，方向反（同一国家内苏格兰高、英格兰低）；若出题，正确项必是「英格兰本土木材用量明显偏低」方向",
    "predict": "若出题，正确项必是「英格兰与苏格兰差距悬殊」方向",
    "gist10": "苏英用量差距悬殊",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "英格兰本土木材使用率高于苏格兰",
        "by": "three quarters ... only around 25 per cent"
      },
      {
        "type": "偷换概念",
        "text": "苏格兰住宅全部用本土木材建造",
        "by": "around three quarters（约四分之三，不是全部）"
      },
      {
        "type": "无中生有",
        "text": "英格兰因木材质量差而少用本土木材",
        "by": "the use ... is only around 25 per cent（只给比例，未给原因）"
      }
    ]
  },
  "y2024-r2-p3-s3": {
    "clauses": [
      "主句：The causes are complex and range from … to …",
      "介词短语：of the UK's current position（修饰 causes）",
      "介词短语：from outdated perceptions … to the decimation …（范围两端）",
      "介词短语：by grey squirrels（引出施动者）"
    ],
    "verbs": [
      {
        "chunk": "are complex",
        "gloss": "是复杂的（性质判定）",
        "dir": "flat"
      },
      {
        "chunk": "range from ... to ...",
        "gloss": "涵盖从……到……（范围描述）",
        "dir": "flat"
      },
      {
        "chunk": "the decimation of trees",
        "gloss": "树木被大肆毁掉（存量被削掉）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "from ... to ...",
        "judge": "钉范围：把成因限定在这两端之间，说明跨度大而非单一原因"
      },
      {
        "word": "and",
        "judge": "递进：不止「复杂」，还给出复杂的具体跨度"
      }
    ],
    "reading": "多重因素 对 英国木材供给 层层削弱，方向反（成因多样、互相叠加）；若出题，正确项必是「成因复杂多样」方向",
    "predict": "若出题，正确项必是「原因不止一个、跨度很大」方向",
    "gist10": "成因复杂多头并存",
    "traps": [
      {
        "type": "偷换概念",
        "text": "原因是木材工业技术落后",
        "by": "outdated perceptions（是观念过时，不是技术落后）"
      },
      {
        "type": "以偏概全",
        "text": "灰松鼠是唯一原因",
        "by": "range from ... to ...（只是两端举例，非全部）"
      },
      {
        "type": "过度推断",
        "text": "只要改变观念就能解决木材短缺",
        "by": "are complex（明说成因复杂，单一手段不足）"
      }
    ]
  },
  "y2024-r2-p3-s4": {
    "clauses": [
      "主句：It also encompasses significant hesitation",
      "非谓语（不定式）：to invest in longer-term planting projects（修饰 hesitation）",
      "介词短语：on behalf of farmers and other landowners（说明犹豫主体）",
      "介词短语：in longer-term planting projects（invest 的搭配）"
    ],
    "verbs": [
      {
        "chunk": "encompasses",
        "gloss": "包含（把因素纳入清单）",
        "dir": "in"
      },
      {
        "chunk": "hesitation",
        "gloss": "犹豫不投（把钱攥住不放）",
        "dir": "in"
      },
      {
        "chunk": "to invest in",
        "gloss": "投资于（往里投钱）",
        "dir": "in"
      },
      {
        "chunk": "also",
        "gloss": "还（叠加一项）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在上一句成因清单上再加一条"
      },
      {
        "word": "on behalf of",
        "judge": "钉范围：把犹豫限定为农民与地主这一主体，不含政府"
      }
    ],
    "reading": "地主 对 长期种植项目 迟迟不投资，方向往里（资金与意愿都收住不外放）；若出题，正确项必是「地主不愿种树」方向",
    "predict": "若出题，正确项必是「农民与地主缺乏投资意愿」方向",
    "gist10": "地主长期投资意愿低",
    "traps": [
      {
        "type": "偷换概念",
        "text": "犹豫的主体是政府与木材商",
        "by": "on behalf of farmers and other landowners"
      },
      {
        "type": "正反颠倒",
        "text": "地主积极投入长期种植项目",
        "by": "significant hesitation ... to invest"
      },
      {
        "type": "过度推断",
        "text": "地主已彻底拒绝一切种植项目",
        "by": "hesitation（是犹豫，不是拒绝）"
      }
    ]
  },
  "y2024-r2-p4-s1": {
    "clauses": [
      "让步状语从句：While productive tree planting can deliver real financial benefits and contribute to the net-zero strategy",
      "主句：the focus of government support continues to be on …",
      "非谓语（动名词）：productive tree planting（从句主语）/ rewilding and planting（介词 on 的宾语）",
      "非谓语（不定式）：to be（continues 的表语延伸）",
      "介词短语：to rural economies / to the UK's net-zero strategy / solely for biodiversity"
    ],
    "verbs": [
      {
        "chunk": "can deliver benefits",
        "gloss": "带来收益（把好处给出去）",
        "dir": "out"
      },
      {
        "chunk": "contribute to",
        "gloss": "有助于（往外作出贡献）",
        "dir": "out"
      },
      {
        "chunk": "continues to be on",
        "gloss": "重点仍在（持续不变）",
        "dir": "flat"
      },
      {
        "chunk": "rewilding and planting",
        "gloss": "再野化与植树（把林地养起来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：植树的收益是让路，政府重心错位才是立场"
      },
      {
        "word": "solely",
        "judge": "钉范围：把再野化与植树的目的收窄到「只为生物多样性」一项"
      },
      {
        "word": "and",
        "judge": "递进：收益与贡献两项加成，反衬主句支持不足"
      }
    ],
    "reading": "政府 对 生产性植树 不给支持、只补粮食与生态，方向反（支持方向与需求错位）；若出题，正确项必是「政府支持忽略生产性植树」方向",
    "predict": "若出题，正确项必是「政府应把支持转向生产性植树」方向",
    "gist10": "政府支农不支木材",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "政府支持重点已转向生产性植树",
        "by": "continues to be on food production（重点未变）"
      },
      {
        "type": "偷换概念",
        "text": "政府支持的重点是农村经济",
        "by": "to rural economies（这是植树的收益，不是支持对象）"
      },
      {
        "type": "过度推断",
        "text": "政府完全反对种树",
        "by": "the rewilding and planting of native woodland（政府仍支持为生物多样性种树）"
      }
    ]
  },
  "y2024-r2-p4-s2": {
    "clauses": [
      "让步状语从句：While food production and biodiversity health are clearly of critical importance",
      "主句：we need our land to provide … and (to) contribute …",
      "非谓语（不定式作宾补）：to also provide secure supplies of wood",
      "非谓语（不定式作宾补）：(to) contribute to net zero",
      "介词短语：of critical importance / for construction, manufacturing"
    ],
    "verbs": [
      {
        "chunk": "are of critical importance",
        "gloss": "至关重要（性质判定）",
        "dir": "flat"
      },
      {
        "chunk": "need",
        "gloss": "需要（向土地索取）",
        "dir": "in"
      },
      {
        "chunk": "to provide supplies",
        "gloss": "提供供应（把木材给出来）",
        "dir": "out"
      },
      {
        "chunk": "contribute to net zero",
        "gloss": "为净零作贡献（往外贡献）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：粮食与生态的重要只是让路，主句的「土地还须产木材」才是诉求"
      },
      {
        "word": "also",
        "judge": "递进：在粮食与生态之外再加一项「木材」，要求叠加"
      },
      {
        "word": "clearly",
        "judge": "钉范围：把让步限定为「显而易见」的共识，暗示争点不在此"
      }
    ],
    "reading": "古德尔 对 土地用途 要求兼顾木材供应，方向往外（要求土地多产出）；若出题，正确项必是「应支持生产性植树」方向",
    "predict": "若出题，正确项必是「土地须同时承担木材供给」方向",
    "gist10": "土地还须兼顾木材",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "古德尔认为粮食生产不再重要",
        "by": "are clearly of critical importance（先明确肯定）"
      },
      {
        "type": "偷换概念",
        "text": "他主张土地全部改种木材",
        "by": "to also provide（是在原有用途上叠加，不是取代）"
      },
      {
        "type": "以偏概全",
        "text": "种树只为满足建筑业",
        "by": "for construction, manufacturing ... and contribute to net zero（用途还有制造业与净零）"
      }
    ]
  },
  "y2024-r2-p5-s1": {
    "clauses": [
      "让步状语从句：While the UK government has stated its ambition for more tree planting",
      "主句：there has been little action on the ground",
      "非谓语（动名词）：tree planting（介词 for 的宾语）",
      "介词短语：for more tree planting / on the ground"
    ],
    "verbs": [
      {
        "chunk": "has stated its ambition",
        "gloss": "表明雄心（把话讲出来）",
        "dir": "out"
      },
      {
        "chunk": "has been little action",
        "gloss": "几乎没有行动（落地为零）",
        "dir": "flat"
      },
      {
        "chunk": "more tree planting",
        "gloss": "多种树（把树培育起来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：政府的雄心是让路，「几乎没有行动」才是判断"
      },
      {
        "word": "little",
        "judge": "钉范围：把行动量压到接近零，而非「一些」"
      },
      {
        "word": "on the ground",
        "judge": "钉范围：只就落地层面评判，不否认口头表态"
      }
    ],
    "reading": "政府 对 植树雄心 只表态不落地，方向反（承诺与行动背离）；若出题，正确项必是「政府行动滞后于承诺」方向",
    "predict": "若出题，正确项必是「政府口头支持多、实际动作少」方向",
    "gist10": "有雄心却少落地",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "政府已把植树雄心落到实处",
        "by": "little action on the ground"
      },
      {
        "type": "字面含义",
        "text": "政府的行动规模只是比较小",
        "by": "little（几乎为零，不是「小」）"
      },
      {
        "type": "无中生有",
        "text": "政府从未提到过植树",
        "by": "has stated its ambition for more tree planting（表过态）"
      }
    ]
  },
  "y2024-r2-p5-s2": {
    "clauses": [
      "主句：Confor is now calling for much greater impetus",
      "非谓语（不定式）：to ensure（目的状语）",
      "宾语从句：we have enough wood（省 that，作 ensure 的宾语）",
      "非谓语（不定式）：to meet increasing demand（目的状语）",
      "介词短语：behind those aspirations（修饰 impetus）"
    ],
    "verbs": [
      {
        "chunk": "is calling for",
        "gloss": "呼吁（把诉求抛出去）",
        "dir": "out"
      },
      {
        "chunk": "to ensure",
        "gloss": "确保（把供应兜住）",
        "dir": "in"
      },
      {
        "chunk": "have enough wood",
        "gloss": "拥有足够木材（持有存量）",
        "dir": "in"
      },
      {
        "chunk": "to meet demand",
        "gloss": "满足需求（把供应投出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "much greater",
        "judge": "比较基准：与现有力度相比，要求显著加码"
      },
      {
        "word": "behind those aspirations",
        "judge": "钉范围：推动力只指向「多种树」这些目标，不含其他政策"
      },
      {
        "word": "now",
        "judge": "钉范围：把诉求限定为当下即时行动"
      }
    ],
    "reading": "Confor 对 政府 要求为植树目标加足推力，方向往外（把压力抛给决策者）；若出题，正确项必是「政府应加大植树推动力度」方向",
    "predict": "若出题，正确项必是「需要更强的政策推力来保障木材供给」方向",
    "gist10": "呼吁加大推动力度",
    "traps": [
      {
        "type": "偷换概念",
        "text": "Confor 要求提高木材进口量",
        "by": "behind those aspirations ... enough wood（诉求是本土植树供给，不是进口）"
      },
      {
        "type": "答非所问",
        "text": "Confor 在总结全文的写作目的",
        "by": "is now calling for impetus（是具体诉求，不是写作说明）"
      },
      {
        "type": "过度推断",
        "text": "政府已承诺满足全部木材需求",
        "by": "to ensure we have enough wood（是呼吁，不是承诺）"
      }
    ]
  }
};

window.KAOYAN_VERB_2024.reading3 = {
  "y2024-r3-p1-s1": {
    "clauses": [
      "主句：One of the biggest challenges is convincing them …",
      "宾语从句：that it's time to turn over the keys",
      "非谓语（动名词）：convincing them（作表语）",
      "非谓语（不定式）：to turn over the keys（作真主语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定归类）",
        "dir": "flat"
      },
      {
        "chunk": "keeping … off the road",
        "gloss": "把人挡在路外（排除出去）",
        "dir": "out"
      },
      {
        "chunk": "convincing them",
        "gloss": "说服他们接受这一判断",
        "dir": "in"
      },
      {
        "chunk": "turn over the keys",
        "gloss": "交出车钥匙（放手驾驶权）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把「说服」的内容限定为「该交钥匙了」这一条"
      }
    ],
    "reading": "说服者 对 高龄驾驶者 施加认知压力要其交钥匙，方向往外（让驾驶权流出），但难度极大",
    "predict": "若出题，正确项必是「劝人放弃开车很难」方向",
    "gist10": "劝老人交钥匙最难",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "让高龄驾驶者不开车是件容易的事",
        "by": "One of the biggest challenges"
      },
      {
        "type": "偷换概念",
        "text": "难点在于吊销他们的驾照",
        "by": "convincing them that it's time（难点是说服本人，不是行政吊销）"
      },
      {
        "type": "无中生有",
        "text": "文章主张对高龄驾驶者强制禁驾",
        "by": "convincing（只讲说服，未提强制）"
      }
    ]
  },
  "y2024-r3-p1-s2": {
    "clauses": [
      "主句：“It's a complete life-changer” …, said former risk manager Anne M. Menke（引语前置 + 主谓倒装）",
      "时间状语从句：when someone stops—or is forced to stop—driving",
      "并列谓语：stops / is forced to stop（共用宾语 driving）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定性质）",
        "dir": "flat"
      },
      {
        "chunk": "stops driving",
        "gloss": "停止开车（主动放手）",
        "dir": "out"
      },
      {
        "chunk": "is forced to stop",
        "gloss": "被迫停驾（被外力夺走）",
        "dir": "out"
      },
      {
        "chunk": "said",
        "gloss": "说道（引出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "when",
        "judge": "钉范围：把「人生巨变」的判断限定在停驾这一刻"
      },
      {
        "word": "or",
        "judge": "钉范围：两种情形（自愿／被迫）取其一，结论相同"
      }
    ],
    "reading": "停驾 对 驾驶者 剥夺了开车能力，方向往外（驾驶权被拿走），冲击被定性为「彻底」",
    "predict": "若出题，正确项必是「停止开车对老人冲击极大」方向",
    "gist10": "停驾等于人生巨变",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有老人停驾后都会生活崩溃",
        "by": "a complete life-changer 是门克对情形的概括，非量化断言"
      },
      {
        "type": "偷换概念",
        "text": "文章说的是吊销高龄者驾照的流程",
        "by": "stops—or is forced to stop—driving（讲的是停驾这件事，不是流程）"
      },
      {
        "type": "无中生有",
        "text": "门克主张老人应尽早停驾",
        "by": "said（只作评价，未提主张）"
      }
    ]
  },
  "y2024-r3-p2-s1": {
    "clauses": [
      "主句：The American Medical Association advises physicians that …",
      "宾语从句：it is desirable and ethical to notify the Department of Motor Vehicles",
      "条件状语从句一：where clear evidence of substantial driving impairment implies a strong threat …",
      "条件状语从句二：where the physician's advice to discontinue driving privileges is ignored",
      "非谓语（不定式）：to discontinue driving privileges / to notify the Department of Motor Vehicles"
    ],
    "verbs": [
      {
        "chunk": "advises",
        "gloss": "建议（把判断推给对方）",
        "dir": "out"
      },
      {
        "chunk": "implies",
        "gloss": "意味着、构成（判定）",
        "dir": "flat"
      },
      {
        "chunk": "is ignored",
        "gloss": "被无视（建议被挡回）",
        "dir": "out"
      },
      {
        "chunk": "notify",
        "gloss": "上报、告知主管部门",
        "dir": "out"
      },
      {
        "chunk": "to discontinue",
        "gloss": "停止（收回驾驶资格）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把医学会的立场限定在这段引文之内"
      },
      {
        "word": "where … and where",
        "judge": "钉范围：两个条件同时满足才触发上报义务"
      },
      {
        "word": "and",
        "judge": "递进：第一个条件之外再加第二个条件，门槛被抬高"
      }
    ],
    "reading": "医学会 对 医生 下达有条件的上报指引，方向往外（把个案推出诊室交给交管）",
    "predict": "若出题，正确项必是「满足特定条件才应上报」方向",
    "gist10": "情形严重才可上报",
    "traps": [
      {
        "type": "过度推断",
        "text": "医学会要求医生一律上报所有高龄患者",
        "by": "in situations where … and where …（两个条件缺一不可）"
      },
      {
        "type": "正反颠倒",
        "text": "医学会反对医生向车管部门报告",
        "by": "it is desirable and ethical to notify"
      },
      {
        "type": "偷换概念",
        "text": "医生可以直接吊销患者的驾照",
        "by": "advice to discontinue（医生只能建议，无权吊销）"
      }
    ]
  },
  "y2024-r3-p2-s2": {
    "clauses": [
      "并列分句一：Some states require physicians to report",
      "并列分句二：others allow but do not mandate reports",
      "并列分句三：a few consider a report a breach of confidentiality",
      "非谓语（不定式）：to report（作 require 的宾语补足语）"
    ],
    "verbs": [
      {
        "chunk": "require",
        "gloss": "强制要求（把义务压下去）",
        "dir": "out"
      },
      {
        "chunk": "allow",
        "gloss": "允许（放开限制）",
        "dir": "out"
      },
      {
        "chunk": "do not mandate",
        "gloss": "不强制（把口子留着）",
        "dir": "flat"
      },
      {
        "chunk": "consider … a breach",
        "gloss": "认定为违规（收进保密义务）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：允许之后的「不强制」才是重点"
      },
      {
        "word": "while",
        "judge": "取前舍后：对比之下，少数州的态度才是反差所在"
      }
    ],
    "reading": "各州 对 医生上报 分别强制、放任、禁止，方向分裂，正反并存",
    "predict": "若出题，正确项必是「各州规定不一致」方向",
    "gist10": "各州上报规定不一",
    "traps": [
      {
        "type": "以偏概全",
        "text": "美国各州都要求医生上报",
        "by": "Some states … others … while a few（三类并列）"
      },
      {
        "type": "正反颠倒",
        "text": "少数州鼓励医生积极上报",
        "by": "consider a report a breach of confidentiality"
      },
      {
        "type": "偷换概念",
        "text": "医学会的建议在各州都得到执行",
        "by": "allow but do not mandate（允许不等于执行）"
      }
    ]
  },
  "y2024-r3-p3-s1": {
    "clauses": [
      "主句：There could be liability and penalties",
      "条件状语从句：if a physician does not act in accordance with state laws on reporting and confidentiality",
      "转述分句：she counseled"
    ],
    "verbs": [
      {
        "chunk": "could be",
        "gloss": "可能会有（推测存在）",
        "dir": "flat"
      },
      {
        "chunk": "does not act",
        "gloss": "不照办、不作为",
        "dir": "flat"
      },
      {
        "chunk": "counseled",
        "gloss": "提醒、进言（把风险告知对方）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "if",
        "judge": "钉范围：责任与处罚只在「不按州法行事」时成立"
      },
      {
        "word": "in accordance with",
        "judge": "钉范围：把合规标准钉在州法上"
      }
    ],
    "reading": "州法 对 医生 施加合规压力，违规即担责，方向往里收（约束医生行为）",
    "predict": "若出题，正确项必是「医生不按州法办事会有法律风险」方向",
    "gist10": "医生违规要担责",
    "traps": [
      {
        "type": "过度推断",
        "text": "不按州法上报的医生一定会被起诉",
        "by": "could be（只是有可能，未断言必然）"
      },
      {
        "type": "偷换概念",
        "text": "风险来自医学会的建议",
        "by": "state laws on reporting and confidentiality（约束来自州法）"
      },
      {
        "type": "无中生有",
        "text": "文章列出了具体的罚款金额",
        "by": "liability and penalties（只说有责任和处罚，未给数额）"
      }
    ]
  },
  "y2024-r3-p4-s1": {
    "clauses": [
      "主句：Part of the problem is that …",
      "表语从句：the difficulties are addressed piecemeal by different professions with different focuses",
      "非谓语（现在分词）：including gerontologists … and others（列举 professions）",
      "转述分句：said gerontologist Elizabeth Dugan（主谓倒装）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "在于（判定症结）",
        "dir": "flat"
      },
      {
        "chunk": "are addressed",
        "gloss": "被处理（被动，动作分散）",
        "dir": "flat"
      },
      {
        "chunk": "piecemeal",
        "gloss": "零散地、一段段地处理",
        "dir": "out"
      },
      {
        "chunk": "said",
        "gloss": "指出（引出诊断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把「问题的一部分」具体钉在「分散处理」上"
      },
      {
        "word": "with different focuses",
        "judge": "钉范围：限定这些专业各有侧重，因而难以合力"
      }
    ],
    "reading": "不同专业 对 这些困难 各管一段地处理，方向往外（力量被分散甩开），合力不足",
    "predict": "若出题，正确项必是「需要各方协同、不能各自为政」方向",
    "gist10": "多专业零散应对",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "各专业已经形成了统一协作机制",
        "by": "piecemeal / with different focuses"
      },
      {
        "type": "以偏概全",
        "text": "这就是问题的全部原因",
        "by": "Part of the problem（只是其中一部分）"
      },
      {
        "type": "偷换概念",
        "text": "困难在于没有足够多的专家参与",
        "by": "including … and others（专家并不缺，缺的是整合）"
      }
    ]
  },
  "y2024-r3-p4-s2": {
    "clauses": [
      "主句：There's not a National Institute of Older Driver Studies",
      "转述分句：she said"
    ],
    "verbs": [
      {
        "chunk": "There's not",
        "gloss": "并不存在（否定存在）",
        "dir": "flat"
      },
      {
        "chunk": "Older Driver Studies",
        "gloss": "年长驾驶者研究（名词化的研究动作）",
        "dir": "flat"
      },
      {
        "chunk": "said",
        "gloss": "说（引出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not",
        "judge": "钉范围：把范围钉死在「不存在」这一侧，排除任何机构"
      }
    ],
    "reading": "现状 对 这一研究领域 缺少统一机构，方向中性偏反（承认空白）",
    "predict": "若出题，正确项必是「该领域缺乏统一研究机构」方向",
    "gist10": "没有统一研究所",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "美国已设有专门研究年长驾驶者的国立机构",
        "by": "There's not a National Institute"
      },
      {
        "type": "无中生有",
        "text": "这个研究所经费不足、人手不够",
        "by": "There's not（连机构都不存在，谈不上经费）"
      },
      {
        "type": "字面含义",
        "text": "作者在批评某个具体研究所的工作",
        "by": "National Institute of Older Driver Studies（指一类机构，非具体某所）"
      }
    ]
  },
  "y2024-r3-p4-s3": {
    "clauses": [
      "主句：We need better evidence on …",
      "宾语从句一（介词 on 后）：what makes drivers unsafe",
      "宾语从句二（介词 on 后）：what can help",
      "转述分句：said Dugan（主谓倒装）"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（缺口存在）",
        "dir": "in"
      },
      {
        "chunk": "makes … unsafe",
        "gloss": "使……变得不安全（致险）",
        "dir": "out"
      },
      {
        "chunk": "can help",
        "gloss": "能有帮助（起正面作用）",
        "dir": "in"
      },
      {
        "chunk": "said",
        "gloss": "说（提出主张）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：致因之外还要对策，两个缺口一起要补"
      }
    ],
    "reading": "杜根 对 研究现状 提出更高证据要求，方向往里收（要更扎实的证据支撑）",
    "predict": "若出题，正确项必是「相关研究证据仍不足」方向",
    "gist10": "缺证据不知成因",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "杜根认为现有证据已足够充分",
        "by": "need better evidence"
      },
      {
        "type": "答非所问",
        "text": "杜根主张禁止高龄者夜间驾车",
        "by": "what makes drivers unsafe and what can help（问的是证据，未提具体禁令）"
      },
      {
        "type": "偷换概念",
        "text": "杜根要的是更多资金而非证据",
        "by": "better evidence（要的是证据质量，不是经费）"
      }
    ]
  },
  "y2024-r3-p5-s1": {
    "clauses": [
      "主句：One thing is requiring drivers to report in person for license renewal",
      "定语从句：that does seem to work",
      "非谓语（动名词）：requiring drivers to report in person（作表语）",
      "非谓语（不定式）：to report in person（作宾语补足语）"
    ],
    "verbs": [
      {
        "chunk": "does seem to work",
        "gloss": "确实似乎有效（强调判断）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "requiring",
        "gloss": "强制要求（把义务压给驾驶者）",
        "dir": "in"
      },
      {
        "chunk": "report in person",
        "gloss": "本人到场报到",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把「有效」的评价限定在这一件事上"
      },
      {
        "word": "does",
        "judge": "递进：强调语气，把「有效」的浓度加满"
      }
    ],
    "reading": "交管部门 对 驾驶者 施加到场义务，方向往里收（把人收进办事窗口核验）",
    "predict": "若出题，正确项必是「强制本人到场换证确有效果」方向",
    "gist10": "本人到场换证有效",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "强制到场换证被证明没有效果",
        "by": "does seem to work"
      },
      {
        "type": "过度推断",
        "text": "这是唯一有效的办法",
        "by": "One thing（只是有效的一条，未排除其他）"
      },
      {
        "type": "偷换概念",
        "text": "有效的是提高驾照考试难度",
        "by": "report in person for license renewal（是到场换证，不是考试）"
      }
    ]
  },
  "y2024-r3-p5-s2": {
    "clauses": [
      "主句：Mandatory in-person renewal was associated with a 31 per cent reduction",
      "非谓语（现在分词）：involving drivers 85 or older（修饰 crashes）",
      "介词短语：according to one study（标明来源）"
    ],
    "verbs": [
      {
        "chunk": "was associated with",
        "gloss": "与……相关联（非因果）",
        "dir": "flat"
      },
      {
        "chunk": "reduction",
        "gloss": "下降、减少（数量往下走）",
        "dir": "in"
      },
      {
        "chunk": "involving",
        "gloss": "涉及（把某类人纳入范围）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "according to one study",
        "judge": "钉范围：把结论来源限定为单一研究"
      },
      {
        "word": "85 or older",
        "judge": "钉范围：把受益人群钉在 85 岁及以上"
      }
    ],
    "reading": "强制到场换证 对 致命车祸 呈现负相关（事故被压低 31%），方向往里收（约束产生收效）",
    "predict": "若出题，正确项必是「强制到场换证与事故下降相关」方向",
    "gist10": "换证降三成死亡",
    "traps": [
      {
        "type": "偷换概念",
        "text": "换证制度直接导致了车祸减少",
        "by": "was associated with（是相关，不是因果）"
      },
      {
        "type": "以偏概全",
        "text": "所有年龄驾驶者的事故都降了三成",
        "by": "involving drivers 85 or older（只限 85 岁以上）"
      },
      {
        "type": "过度推断",
        "text": "该结论已成学界共识",
        "by": "according to one study（仅一项研究）"
      }
    ]
  },
  "y2024-r3-p5-s3": {
    "clauses": [
      "主句：Passing vision tests produced a similar decline",
      "让步状语从句：although there appeared to be no benefit from combining the two",
      "非谓语（动名词）：Passing vision tests（作主语）",
      "非谓语（动名词）：combining the two（作 from 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "produced",
        "gloss": "带来、产生（效果出现）",
        "dir": "out"
      },
      {
        "chunk": "Passing",
        "gloss": "通过（测试）",
        "dir": "out"
      },
      {
        "chunk": "appeared to be",
        "gloss": "似乎是（存在判断）",
        "dir": "flat"
      },
      {
        "chunk": "combining",
        "gloss": "合并使用（把两项并到一起）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "although",
        "judge": "让步只取主句：主句「测试有效」才是结论"
      },
      {
        "word": "also",
        "judge": "递进：在换证之外再加一条有效措施"
      },
      {
        "word": "similar",
        "judge": "比较基准：与换证那 31% 的降幅相比"
      }
    ],
    "reading": "视力测试 对 致命车祸 产生压低作用，方向往里收（筛掉不合格者），但叠加无增益",
    "predict": "若出题，正确项必是「单项有效、叠加无额外收益」方向",
    "gist10": "叠加无额外好处",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "视力测试对减少事故没有作用",
        "by": "produced a similar decline"
      },
      {
        "type": "偷换概念",
        "text": "两项措施合起来效果最好",
        "by": "no benefit from combining the two"
      },
      {
        "type": "过度推断",
        "text": "两项措施互相抵消，同时推行有害",
        "by": "no benefit（只说没有额外好处，未说有害）"
      }
    ]
  },
  "y2024-r3-p6-s1": {
    "clauses": [
      "主句：Many older drivers don't see eye doctors or can't afford to (see eye doctors)",
      "省略：can't afford to 后的不定式省略"
    ],
    "verbs": [
      {
        "chunk": "don't see",
        "gloss": "不去就诊（回避）",
        "dir": "out"
      },
      {
        "chunk": "can't afford",
        "gloss": "负担不起（能力被卡住）",
        "dir": "in"
      },
      {
        "chunk": "to",
        "gloss": "替代式不定式，回补 see eye doctors",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Many",
        "judge": "钉范围：限定为「许多」而非全部年长驾驶者"
      },
      {
        "word": "or",
        "judge": "钉范围：两种互斥情形之一，结论相同"
      }
    ],
    "reading": "年长驾驶者 对 眼科就诊 回避或无力承担，方向往外（把人挡在诊室之外）",
    "predict": "若出题，正确项必是「眼健康检查难以覆盖到老人」方向",
    "gist10": "多数老人不看眼科",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有年长驾驶者都不看眼科",
        "by": "Many（只是许多，不是全部）"
      },
      {
        "type": "字面含义",
        "text": "老人看不见眼科医生",
        "by": "see eye doctors（see 意为就诊，不是看见）"
      },
      {
        "type": "无中生有",
        "text": "原因是眼科医生数量不足",
        "by": "can't afford to（原因是负担不起，未提医生数量）"
      }
    ]
  },
  "y2024-r3-p6-s2": {
    "clauses": [
      "主句：Primary care providers have their hands full and may not be able to follow through with patients",
      "定语从句：who have trouble driving",
      "原因状语从句：because they can't turn their heads or remember where they are going—or have gotten shorter …",
      "宾语从句：where they are going（作 remember 的宾语）",
      "非谓语（不定式）：to reach car pedals easily（表程度结果）"
    ],
    "verbs": [
      {
        "chunk": "have their hands full",
        "gloss": "忙得脱不开身（负荷装满）",
        "dir": "in"
      },
      {
        "chunk": "follow through with",
        "gloss": "持续跟进到底",
        "dir": "in"
      },
      {
        "chunk": "can't turn their heads",
        "gloss": "转不了头（身体受限）",
        "dir": "flat"
      },
      {
        "chunk": "remember",
        "gloss": "记得（认知功能）",
        "dir": "flat"
      },
      {
        "chunk": "haven't changed",
        "gloss": "没有调整（该变而未变）",
        "dir": "flat"
      },
      {
        "chunk": "to reach",
        "gloss": "够得到（身体触及）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "钉范围：把驾驶困难的原因钉在这几条身体限制上"
      },
      {
        "word": "or",
        "judge": "钉范围：三条原因任取其一即可致险"
      },
      {
        "word": "and",
        "judge": "递进：在医生忙之外再叠一层病人自身的限制"
      }
    ],
    "reading": "基层医生 对 驾驶困难病人 无力持续跟进，方向往里收但被堵死（想管管不动）",
    "predict": "若出题，正确项必是「老人驾驶困难源于自身身体与认知退化」方向",
    "gist10": "基层医生难以跟进",
    "traps": [
      {
        "type": "偷换概念",
        "text": "驾驶困难的主要原因是医生不负责任",
        "by": "have their hands full（是忙不过来，不是不负责）"
      },
      {
        "type": "无中生有",
        "text": "老人因慢性疼痛而无法驾驶",
        "by": "can't turn their heads or remember（是活动度与记忆，未提疼痛）"
      },
      {
        "type": "正反颠倒",
        "text": "老人已主动把座椅调好以适应身体变化",
        "by": "haven't changed their seat settings"
      }
    ]
  },
  "y2024-r3-p7-s1": {
    "clauses": [
      "主句：self-driving cars won't solve the problems of crashes",
      "条件状语从句：As long as there are other cars on the roads",
      "转述分句：said Dugan（主谓倒装）"
    ],
    "verbs": [
      {
        "chunk": "there are",
        "gloss": "存在（有别的车在路上）",
        "dir": "flat"
      },
      {
        "chunk": "won't solve",
        "gloss": "解决不了（能力被否）",
        "dir": "flat"
      },
      {
        "chunk": "said",
        "gloss": "断言（给出否定判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "As long as",
        "judge": "钉范围：主句的否定只在这个前提成立时有效"
      }
    ],
    "reading": "自动驾驶汽车 对 碰撞问题 无解，方向中性偏反（否定技术万能）",
    "predict": "若出题，正确项必是「自动驾驶不能解决碰撞问题」方向",
    "gist10": "自动驾驶难解碰撞",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "自动驾驶终将彻底消除碰撞事故",
        "by": "won't solve the problems of crashes"
      },
      {
        "type": "偷换概念",
        "text": "自动驾驶的问题在于技术尚未成熟",
        "by": "As long as there are other cars（障碍是人类驾驶者，不是技术）"
      },
      {
        "type": "过度推断",
        "text": "杜根主张全面禁止自动驾驶上路",
        "by": "won't solve（只否定效果，未提禁令）"
      }
    ]
  },
  "y2024-r3-p7-s2": {
    "clauses": [
      "主句：Avoiding dangers posed by all those human drivers would require too many algorithms",
      "非谓语（动名词）：Avoiding dangers（作主语）",
      "非谓语（过去分词）：posed by all those human drivers（修饰 dangers）",
      "转述分句：she said"
    ],
    "verbs": [
      {
        "chunk": "Avoiding",
        "gloss": "规避（把危险挡开）",
        "dir": "out"
      },
      {
        "chunk": "posed",
        "gloss": "造成、构成（危险被制造出来）",
        "dir": "out"
      },
      {
        "chunk": "would require",
        "gloss": "将需要（条件性需求）",
        "dir": "in"
      },
      {
        "chunk": "said",
        "gloss": "说（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "all those",
        "judge": "钉范围：把危险来源钉在「所有」人类驾驶者身上"
      }
    ],
    "reading": "算法 对 人类驾驶者造成的危险 需求过载，方向往里收（要靠海量算法把变数收进来），且不可行",
    "predict": "若出题，正确项必是「靠算法穷举人类驾驶行为不现实」方向",
    "gist10": "算法多到不可行",
    "traps": [
      {
        "type": "过度推断",
        "text": "算法永远无法处理任何驾驶场景",
        "by": "too many（只是数量过多不可行，未断言完全无能）"
      },
      {
        "type": "偷换概念",
        "text": "危险是自动驾驶汽车造成的",
        "by": "posed by all those human drivers（危险来自人驾驶者）"
      },
      {
        "type": "正反颠倒",
        "text": "现有算法已足以应对人类驾驶者",
        "by": "would require too many algorithms"
      }
    ]
  },
  "y2024-r3-p7-s3": {
    "clauses": [
      "主句：we need to do more to improve safety",
      "非谓语（不定式）：to do more（作宾语）",
      "非谓语（不定式）：to improve safety（作目的状语）",
      "转述分句：said Dugan（主谓倒装）"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（缺口仍在）",
        "dir": "in"
      },
      {
        "chunk": "do more",
        "gloss": "做得更多（加大投入）",
        "dir": "out"
      },
      {
        "chunk": "improve",
        "gloss": "改善、提升（往上推）",
        "dir": "in"
      },
      {
        "chunk": "said",
        "gloss": "说（提出主张）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：自动驾驶无解是铺垫，重心在「人要做得更多」"
      },
      {
        "word": "more",
        "judge": "比较基准：与现有努力程度相比还要再加"
      }
    ],
    "reading": "我们 对 道路安全 需要加大投入，方向往里收（把资源与注意力收回来做事）",
    "predict": "若出题，正确项必是「仍须加大努力提升安全性」方向",
    "gist10": "仍需更多安全措施",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "杜根认为现状已经足够，无需再努力",
        "by": "need to do more"
      },
      {
        "type": "答非所问",
        "text": "杜根在此提出了具体的立法建议",
        "by": "to improve safety（只说方向，未给立法细节）"
      },
      {
        "type": "无中生有",
        "text": "更多投入指的是增加购车补贴",
        "by": "improve safety（目的限定为安全，未提补贴）"
      }
    ]
  },
  "y2024-r3-p7-s4": {
    "clauses": [
      "主句：we need cars",
      "条件状语从句：If we're going to have 100-year lives",
      "定语从句：that a 90-year old can drive comfortably"
    ],
    "verbs": [
      {
        "chunk": "are going to have",
        "gloss": "将拥有（预期寿命延长）",
        "dir": "flat"
      },
      {
        "chunk": "need",
        "gloss": "需要（提出要求）",
        "dir": "in"
      },
      {
        "chunk": "can drive",
        "gloss": "能开得动（能力具备）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：这个需求只在寿命延长的前提下成立"
      },
      {
        "word": "that",
        "judge": "钉范围：把车的标准钉在「九旬老人开得舒服」上"
      }
    ],
    "reading": "汽车设计 对 高龄驾驶者 提出适配要求，方向往里收（把老人需求纳入设计）",
    "predict": "若出题，正确项必是「应开发适合老年人的车型」方向",
    "gist10": "车要适合九十岁",
    "traps": [
      {
        "type": "偷换概念",
        "text": "解决办法是提高驾驶者的年龄上限",
        "by": "we need cars that a 90-year old can drive（要改的是车，不是年龄门槛）"
      },
      {
        "type": "无中生有",
        "text": "杜根主张所有 90 岁老人必须换新车",
        "by": "cars（只提车的设计标准，未提换车义务）"
      },
      {
        "type": "过度推断",
        "text": "只要车造得好，高龄驾驶就完全没有风险",
        "by": "can drive comfortably（只说开得舒服，未保证零风险）"
      }
    ]
  }
};

window.KAOYAN_VERB_2024.reading4 = {
  "y2024-r4-p1-s1": {
    "clauses": [
      "主句：chances are (that) …（系表结构，that 省略）",
      "表语从句：you have at least one — and probably several",
      "条件状语从句：if you look at the apps on your phone",
      "非谓语（过去分词）：related to your health（修饰 one）"
    ],
    "verbs": [
      {
        "chunk": "look at",
        "gloss": "看、查看（视线投向屏幕）",
        "dir": "out"
      },
      {
        "chunk": "chances are",
        "gloss": "很可能是（可能性判定）",
        "dir": "flat"
      },
      {
        "chunk": "have",
        "gloss": "拥有（装在手机里）",
        "dir": "in"
      },
      {
        "chunk": "related to",
        "gloss": "与……相关（挂在健康这一主题上）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：只在「你去看手机」这个前提下，后面的判断才成立"
      },
      {
        "word": "at least",
        "judge": "钉范围：给的是下限，不排除更多"
      },
      {
        "word": "and",
        "judge": "递进：probably several 在 at least one 上再加码"
      }
    ],
    "reading": "手机里的健康应用 对 用户 形成普遍覆盖，方向中性（只陈述普及现状，不含评价）",
    "predict": "若出题，正确项必是「健康类应用已高度普及」方向",
    "gist10": "健康应用几乎人人有",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "健康应用只属于少数人",
        "by": "at least one … —and probably several"
      },
      {
        "type": "过度推断",
        "text": "人人都已用应用管理健康",
        "by": "chances are（只是很可能，不是必然）"
      },
      {
        "type": "偷换概念",
        "text": "人们手机里装的全是健康应用",
        "by": "at least one（只保证至少一个）"
      }
    ]
  },
  "y2024-r4-p1-s2": {
    "clauses": [
      "主句：many of us are taking advantage of this technology",
      "让步状语从句：Whether it is … or something else",
      "非谓语（不定式）：to keep better track of our health（目的状语）",
      "介词短语：in some shape or form（方式状语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（对形态作归类）",
        "dir": "flat"
      },
      {
        "chunk": "connected",
        "gloss": "联网的（设备被接入网络）",
        "dir": "in"
      },
      {
        "chunk": "are taking advantage of",
        "gloss": "正在利用（把技术纳入自用）",
        "dir": "in"
      },
      {
        "chunk": "keep track of",
        "gloss": "持续记录、跟踪",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Whether … or",
        "judge": "让步只取主句：四种形态都让路，重心落在「很多人在用」"
      },
      {
        "word": "or",
        "judge": "钉范围：列举收口，不穷尽所有形态"
      },
      {
        "word": "in some shape or form",
        "judge": "钉范围：限定为「某种形式」，不指某一种固定方式"
      }
    ],
    "reading": "众多用户 对 健康类技术 加以利用，方向往里（把技术纳入日常自我监测）",
    "predict": "若出题，正确项必是「健康应用使用面广、形式多样」方向",
    "gist10": "众人在用健康应用",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有人都靠应用管理健康",
        "by": "many of us（只是一部分人）"
      },
      {
        "type": "偷换概念",
        "text": "这些设备可以替代医生诊断",
        "by": "keep track of our health（只讲记录跟踪，未讲诊疗）"
      },
      {
        "type": "无中生有",
        "text": "应用已经能提升健康水平",
        "by": "keep better track of（只谈追踪，未谈改善）"
      }
    ]
  },
  "y2024-r4-p1-s3": {
    "clauses": [
      "主句：Recent research found that …",
      "宾语从句：350,000 health apps were available on the market",
      "非限制性定语从句：90,000 of which launched in 2020 alone",
      "介词短语：on the market / in 2020（地点与时间状语）"
    ],
    "verbs": [
      {
        "chunk": "found",
        "gloss": "研究发现（给出证据）",
        "dir": "flat"
      },
      {
        "chunk": "were available",
        "gloss": "可供下载（供给铺向市场）",
        "dir": "out"
      },
      {
        "chunk": "launched",
        "gloss": "上线、推向市场",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把后面的数字锁定为「研究发现」的内容"
      },
      {
        "word": "of which",
        "judge": "钉范围：把 90,000 限定在 35 万款之内，是部分与整体"
      },
      {
        "word": "alone",
        "judge": "钉范围：只算 2020 一年，突出增速"
      }
    ],
    "reading": "研究 对 市场 给出 35 万款的存量，方向往外（应用大量涌向市场）",
    "predict": "若出题，正确项必是「健康应用数量庞大、增长快」方向",
    "gist10": "健康应用数量惊人",
    "traps": [
      {
        "type": "偷换概念",
        "text": "2020 年新增了 35 万款应用",
        "by": "350,000 … were available（是存量，90,000 才是 2020 新增）"
      },
      {
        "type": "正反颠倒",
        "text": "健康应用市场正在萎缩",
        "by": "launched in 2020 alone（数字显示猛增）"
      },
      {
        "type": "过度推断",
        "text": "这些应用全都经过监管审核",
        "by": "were available on the market（只说上市，未提审核）"
      }
    ]
  },
  "y2024-r4-p2-s1": {
    "clauses": [
      "让步状语从句：While these apps have a great deal to offer",
      "主句：it is not always clear …（it 为形式主语）",
      "主语从句：how the personal information is collected, safeguarded and shared online",
      "定语从句（省略关系词）：we input（修饰 the personal information）",
      "非谓语（不定式）：to offer（修饰 a great deal）"
    ],
    "verbs": [
      {
        "chunk": "have … to offer",
        "gloss": "有……可提供（把好处给出去）",
        "dir": "out"
      },
      {
        "chunk": "is … clear",
        "gloss": "是清楚的（判断）",
        "dir": "flat"
      },
      {
        "chunk": "input",
        "gloss": "输入（把信息交进去）",
        "dir": "in"
      },
      {
        "chunk": "is collected",
        "gloss": "被收集（信息被收走）",
        "dir": "in"
      },
      {
        "chunk": "safeguarded",
        "gloss": "被保护（守住不外流）",
        "dir": "in"
      },
      {
        "chunk": "shared",
        "gloss": "被共享（信息被分发出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：应用有用先让路，主句的「不清楚」才是立场"
      },
      {
        "word": "not always",
        "judge": "钉范围：不是「从不清楚」，而是「不总是清楚」"
      },
      {
        "word": "how",
        "judge": "钉范围：问的是方式，不是「是否」"
      }
    ],
    "reading": "应用 对 用户信息 先收进来再共享出去，方向由里转外（收集在内、分享在外）",
    "predict": "若出题，正确项必是「健康应用的信息处理不透明」方向",
    "gist10": "应用收信息却不透明",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这些应用对用户毫无价值",
        "by": "have a great deal to offer（先承认有用）"
      },
      {
        "type": "过度推断",
        "text": "应用一定在非法出售个人信息",
        "by": "not always clear（只说不透明，未定性违法）"
      },
      {
        "type": "偷换概念",
        "text": "不透明的是应用的功能设计",
        "by": "how the personal information … is collected（不透明的是信息处理）"
      }
    ]
  },
  "y2024-r4-p2-s2": {
    "clauses": [
      "主句：Existing health privacy law is primarily focused on the way",
      "定语从句（省略 that/in which）：hospitals … store health records online",
      "介词短语：on the way（focus on 的固定搭配）"
    ],
    "verbs": [
      {
        "chunk": "is primarily focused on",
        "gloss": "主要聚焦于（把注意力收向医疗机构）",
        "dir": "in"
      },
      {
        "chunk": "store",
        "gloss": "存储（把病历收进系统）",
        "dir": "in"
      },
      {
        "chunk": "Existing",
        "gloss": "现行存在的（既有状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "primarily",
        "judge": "钉范围：主要而非全部，为下句的漏洞留口"
      },
      {
        "word": "and",
        "judge": "并列：四类机构同属一个受管范围"
      },
      {
        "word": "online",
        "judge": "钉范围：只管线上存储这一环节"
      }
    ],
    "reading": "现行法律 对 医疗机构 划定存储规范，方向往里（把记录管进合规框架），但范围只覆盖医院一侧",
    "predict": "若出题，正确项必是「现行法覆盖面偏窄」方向",
    "gist10": "现行法只管医疗机构",
    "traps": [
      {
        "type": "偷换概念",
        "text": "现行法已覆盖所有健康数据",
        "by": "primarily focused on（只管主要一部分）"
      },
      {
        "type": "无中生有",
        "text": "现行法规定了具体罚款金额",
        "by": "store health records online（只讲存储，未提罚则）"
      },
      {
        "type": "正反颠倒",
        "text": "现行法对健康应用有专门条款",
        "by": "hospitals, doctors' offices, clinics and insurance companies（列举中无应用商）"
      }
    ]
  },
  "y2024-r4-p2-s3": {
    "clauses": [
      "主句：The health information … does not receive the same legal protections",
      "定语从句（省略关系词）：these apps and health data tracking wearables are collecting",
      "并列主语：these apps / health data tracking wearables"
    ],
    "verbs": [
      {
        "chunk": "are collecting",
        "gloss": "正在收集（把数据收进来）",
        "dir": "in"
      },
      {
        "chunk": "tracking",
        "gloss": "追踪（持续盯着数据）",
        "dir": "in"
      },
      {
        "chunk": "does not receive",
        "gloss": "得不到（保护未到位）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "typically",
        "judge": "钉范围：通常如此，不排除例外"
      },
      {
        "word": "the same",
        "judge": "比较基准：与上句医院病历所受保护相比"
      },
      {
        "word": "and",
        "judge": "并列：应用与穿戴设备同属一类收集者"
      }
    ],
    "reading": "应用与穿戴设备 对 健康信息 持续收集，法律却未给出同等保护，方向往里收而保护缺位",
    "predict": "若出题，正确项必是「应用收集的数据保护不足」方向",
    "gist10": "应用数据缺法律保护",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "应用收集的数据受到同等保护",
        "by": "does not receive the same legal protections"
      },
      {
        "type": "以偏概全",
        "text": "所有健康数据都无人保护",
        "by": "typically（通常，非绝对）"
      },
      {
        "type": "偷换概念",
        "text": "受保护不足的是医院病历",
        "by": "these apps and health data tracking wearables（主体是应用与穿戴设备）"
      }
    ]
  },
  "y2024-r4-p3-s1": {
    "clauses": [
      "主句：companies may share … personal health information",
      "并列谓语：and potentially (may) monetize",
      "条件状语（含蓄条件）：Without additional protections in place",
      "定语从句（省略关系词）：consumers may not have authorized or anticipated",
      "介词短语：in a way（方式状语）"
    ],
    "verbs": [
      {
        "chunk": "may share",
        "gloss": "可能共享（把信息分出去）",
        "dir": "out"
      },
      {
        "chunk": "monetize",
        "gloss": "变现、牟利（把信息换成钱）",
        "dir": "out"
      },
      {
        "chunk": "may not have authorized",
        "gloss": "可能未曾授权（未放行）",
        "dir": "in"
      },
      {
        "chunk": "anticipated",
        "gloss": "预料到（事前想到）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Without",
        "judge": "钉范围：以「缺乏额外保护」为前提，前提不成立则后果不成立"
      },
      {
        "word": "and",
        "judge": "递进：在「共享」之上再加「变现」，性质更重"
      },
      {
        "word": "may",
        "judge": "钉范围：可能而非必然，留有余地"
      },
      {
        "word": "or",
        "judge": "并列：未授权与未预料，任一成立即属越界"
      }
    ],
    "reading": "企业 对 用户健康信息 可能擅自共享并变现，方向往外（信息流出企业、利益流回企业）",
    "predict": "若出题，正确项必是「缺乏保护时企业可能滥用健康信息」方向",
    "gist10": "无保护则信息外流",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "有额外保护企业才敢共享",
        "by": "Without additional protections（恰是缺保护才共享）"
      },
      {
        "type": "过度推断",
        "text": "企业一定会把健康数据卖钱",
        "by": "may … potentially（只是可能）"
      },
      {
        "type": "偷换概念",
        "text": "消费者已授权企业共享信息",
        "by": "may not have authorized（可能并未授权）"
      }
    ]
  },
  "y2024-r4-p3-s2": {
    "clauses": [
      "主句：Flo Health faced a Federal Trade Commission investigation",
      "介词短语：In 2021（时间状语，前置）",
      "同位语：（FTC）补充说明机构全称，不参与结构"
    ],
    "verbs": [
      {
        "chunk": "faced",
        "gloss": "面临（处于某种处境）",
        "dir": "flat"
      },
      {
        "chunk": "faced a … investigation",
        "gloss": "遭到调查（监管力量压向公司）",
        "dir": "in"
      },
      {
        "chunk": "investigation",
        "gloss": "调查（监管方进场核查）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In 2021",
        "judge": "钉范围：把事件锁定在这一年，属已发生事实"
      }
    ],
    "reading": "监管机构 对 Flo Health 发起调查，方向往里（外部监管压入企业内部）",
    "predict": "若出题，正确项必是「该公司因数据处理被监管盯上」方向",
    "gist10": "健康公司遭监管调查",
    "traps": [
      {
        "type": "无中生有",
        "text": "Flo Health 已被判定违法",
        "by": "faced … investigation（只是被调查，尚无定论）"
      },
      {
        "type": "偷换概念",
        "text": "被调查的是 FTC 自身",
        "by": "Flo Health faced（主语是公司）"
      },
      {
        "type": "过度推断",
        "text": "调查导致该公司倒闭",
        "by": "faced a … investigation（未提任何结果）"
      }
    ]
  },
  "y2024-r4-p3-s3": {
    "clauses": [
      "主句：The FTC alleged (that) …",
      "宾语从句：the company took control of … and shared it …",
      "让步状语（介词短语）：despite express privacy claims",
      "并列谓语：took control of / shared"
    ],
    "verbs": [
      {
        "chunk": "alleged",
        "gloss": "指控（提出但未定论）",
        "dir": "out"
      },
      {
        "chunk": "took control of",
        "gloss": "掌控（把数据抓到手）",
        "dir": "in"
      },
      {
        "chunk": "shared … with",
        "gloss": "分享给（把数据发出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "despite",
        "judge": "让步只取主句：承诺先让路，指控落在「照拿照给」上"
      },
      {
        "word": "and",
        "judge": "并列：掌控与分享是同一套动作的两步"
      },
      {
        "word": "with",
        "judge": "钉范围：数据流向的对象是第三方"
      }
    ],
    "reading": "公司 对 用户生育数据 先掌控再外传，方向由里转外（收进自家、再送给第三方）",
    "predict": "若出题，正确项必是「公司违背隐私承诺处置用户数据」方向",
    "gist10": "公司违背承诺外传数据",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "公司严格遵守了自己的隐私承诺",
        "by": "despite express privacy claims … took control … and shared"
      },
      {
        "type": "过度推断",
        "text": "FTC 已认定该公司违法",
        "by": "alleged（只是指控）"
      },
      {
        "type": "偷换概念",
        "text": "被分享的是用户的普通注册信息",
        "by": "sensitive fertility data（是敏感生育数据）"
      }
    ]
  },
  "y2024-r4-p3-s4": {
    "clauses": [
      "主句：Flo Health and the FTC settled the matter",
      "非谓语（现在分词）：requiring the company to get … as well as to instruct …（修饰 a Consent Order）",
      "非谓语（不定式）：to get … consent / to instruct …（requiring 的宾语补足）",
      "非谓语（动名词）：before sharing their health information（时间状语）",
      "非谓语（不定式）：to delete the data（instruct 的宾语补足）",
      "定语从句（省略关系词）：they had obtained（修饰 the data）"
    ],
    "verbs": [
      {
        "chunk": "settled",
        "gloss": "了结（把纠纷收口）",
        "dir": "flat"
      },
      {
        "chunk": "requiring",
        "gloss": "要求（把义务压给公司）",
        "dir": "in"
      },
      {
        "chunk": "get … consent",
        "gloss": "取得同意（拿到用户放行）",
        "dir": "in"
      },
      {
        "chunk": "sharing",
        "gloss": "分享（把信息发出去）",
        "dir": "out"
      },
      {
        "chunk": "instruct",
        "gloss": "指示、责令（把要求传下去）",
        "dir": "out"
      },
      {
        "chunk": "delete",
        "gloss": "删除（把数据清掉）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：以《同意令》这一方式了结，而非判决"
      },
      {
        "word": "before",
        "judge": "钉范围：先取同意、后分享，顺序不可倒"
      },
      {
        "word": "as well as",
        "judge": "递进：在「取得同意」之外再加「责令删除」"
      },
      {
        "word": "had obtained",
        "judge": "比较基准：过去完成时标出「先获取」在「后删除」之前"
      }
    ],
    "reading": "和解命令 对 公司 施加两道义务：先取同意再分享、并责令第三方删数据，方向往里（把外部约束收进企业流程）",
    "predict": "若出题，正确项必是「分享前须获用户明确同意」方向",
    "gist10": "分享前须用户同意",
    "traps": [
      {
        "type": "答非所问",
        "text": "公司须先经 FTC 批准才能分享",
        "by": "get app users' express affirmative consent（同意主体是用户）"
      },
      {
        "type": "偷换概念",
        "text": "公司须自己删除第三方已获取的数据",
        "by": "instruct the third parties to delete（删除主体是第三方，公司只是责令）"
      },
      {
        "type": "过度推断",
        "text": "该命令已永久禁止公司收集健康数据",
        "by": "before sharing（只限分享这一环节）"
      }
    ]
  },
  "y2024-r4-p4-s1": {
    "clauses": [
      "主句：Section 5 of the FTC Act empowers the FTC",
      "非谓语（不定式）：to initiate enforcement action against …（宾语补足）",
      "非谓语（现在分词）：meaning …（解释性结果状语）",
      "条件状语从句：if a company's privacy practices are misleading or cause unjustified consumer harm"
    ],
    "verbs": [
      {
        "chunk": "empowers",
        "gloss": "授权（把权力放给 FTC）",
        "dir": "out"
      },
      {
        "chunk": "to initiate",
        "gloss": "发起（把执法动作推出去）",
        "dir": "out"
      },
      {
        "chunk": "can only act",
        "gloss": "只能行动（能力被收窄）",
        "dir": "in"
      },
      {
        "chunk": "are misleading",
        "gloss": "具有误导性",
        "dir": "flat"
      },
      {
        "chunk": "cause … harm",
        "gloss": "造成损害（伤害落到消费者）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "meaning",
        "judge": "递进：把授权条款翻译成实际后果，语义加码"
      },
      {
        "word": "only",
        "judge": "钉范围：行动时点被压到「事后」这一点"
      },
      {
        "word": "after the fact",
        "judge": "钉范围：损害发生之后才可介入"
      },
      {
        "word": "if",
        "judge": "钉范围：以「误导或致害」为唯一触发条件"
      }
    ],
    "reading": "法律 对 FTC 授权同时设限，方向往里（权力被 only … if 收窄到事后）",
    "predict": "若出题，正确项必是「FTC 只能事后介入、监管滞后」方向",
    "gist10": "监管只能事后介入",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "FTC 可事前审查应用的隐私设计",
        "by": "can only act after the fact"
      },
      {
        "type": "过度推断",
        "text": "FTC 能处罚一切不公平商业行为",
        "by": "if … misleading or cause … harm（须落在隐私误导或损害上）"
      },
      {
        "type": "偷换概念",
        "text": "第 5 条限制的是消费者的索赔权",
        "by": "empowers the FTC（授权对象是 FTC）"
      }
    ]
  },
  "y2024-r4-p4-s2": {
    "clauses": [
      "让步状语从句：While the FTC is doing what it can …",
      "宾语从句（what）：what it can",
      "宾语从句（ensure 后省略 that）：apps are keeping their promises …",
      "主句：the rate … demonstrates …",
      "定语从句（介词 + which）：at which these health apps are hitting the market",
      "宾语从句（how）：how immense of a challenge this is",
      "非谓语（不定式）：to ensure …（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "is doing",
        "gloss": "正在做（尽力而为）",
        "dir": "flat"
      },
      {
        "chunk": "to ensure",
        "gloss": "确保（把责任压到应用身上）",
        "dir": "in"
      },
      {
        "chunk": "are keeping",
        "gloss": "遵守、兑现（把承诺守住）",
        "dir": "in"
      },
      {
        "chunk": "are hitting the market",
        "gloss": "涌入市场（应用被推出去）",
        "dir": "out"
      },
      {
        "chunk": "demonstrates",
        "gloss": "表明（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：FTC 的努力先让路，主句「挑战巨大」才是结论"
      },
      {
        "word": "just",
        "judge": "递进：恰恰说明，语气加码"
      },
      {
        "word": "at which",
        "judge": "比较基准：以「上市速度」为衡量尺度"
      },
      {
        "word": "how",
        "judge": "钉范围：问的是程度（多巨大），不是「是否巨大」"
      }
    ],
    "reading": "应用上市速度 对 FTC 的监管能力 形成压制，方向反（速度反衬监管吃力）",
    "predict": "若出题，正确项必是「应用激增令监管不堪重负」方向",
    "gist10": "应用激增监管吃力",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "FTC 已能有效管住这些应用",
        "by": "how immense of a challenge this is"
      },
      {
        "type": "偷换概念",
        "text": "挑战来自健康信息本身的复杂性",
        "by": "the rate at which … are hitting the market（挑战来自速度与数量）"
      },
      {
        "type": "答非所问",
        "text": "FTC 应当争取更多立法授权",
        "by": "is doing what it can（只讲现有努力，未提诉求）"
      }
    ]
  },
  "y2024-r4-p5-s1": {
    "clauses": [
      "主句：commentators suggest (that) …",
      "宾语从句：comprehensive federal privacy legislation seems unlikely in the short term",
      "介词短语：As to the prospects / for federal legislation（状语）"
    ],
    "verbs": [
      {
        "chunk": "suggest",
        "gloss": "认为、表示（提出判断）",
        "dir": "flat"
      },
      {
        "chunk": "seems unlikely",
        "gloss": "似乎不太可能（可能性判定）",
        "dir": "flat"
      },
      {
        "chunk": "legislation",
        "gloss": "立法（把规则立出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "As to",
        "judge": "钉范围：把话题限定在「立法前景」上"
      },
      {
        "word": "in the short term",
        "judge": "钉范围：只否定短期，不否定长期"
      },
      {
        "word": "that",
        "judge": "钉范围：明确后面是评论人士的观点，非作者断言"
      }
    ],
    "reading": "评论人士 对 联邦立法前景 给出否定判断，方向反（短期难落地）",
    "predict": "若出题，正确项必是「联邦短期难有全面立法」方向",
    "gist10": "联邦短期难立法",
    "traps": [
      {
        "type": "偷换概念",
        "text": "评论人士建议尽快推动联邦立法",
        "by": "suggest（此处意为「认为」，非「建议」）"
      },
      {
        "type": "过度推断",
        "text": "联邦永远不会通过隐私立法",
        "by": "in the short term（只限短期）"
      },
      {
        "type": "无中生有",
        "text": "各州立法阻碍了联邦立法",
        "by": "seems unlikely（未给出任何原因）"
      }
    ]
  },
  "y2024-r4-p6-s1": {
    "clauses": [
      "主句：States have begun implementing their own solutions",
      "非谓语（动名词）：implementing their own solutions（作 begun 的宾语）",
      "非谓语（不定式）：to shore up protections（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "have begun",
        "gloss": "已经开始（启动动作）",
        "dir": "out"
      },
      {
        "chunk": "implementing",
        "gloss": "实施（把方案落地）",
        "dir": "out"
      },
      {
        "chunk": "to shore up",
        "gloss": "加固、撑住（把保护垫高）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "their own",
        "judge": "钉范围：强调「自己的」方案，与联邦层面区分"
      },
      {
        "word": "to",
        "judge": "钉范围：表目的，说明实施方案的用途"
      }
    ],
    "reading": "各州 对 消费者健康数据 自行加码保护，方向往里（把保护收得更紧）",
    "predict": "若出题，正确项必是「州层面主动补位保护健康数据」方向",
    "gist10": "各州自行加码保护",
    "traps": [
      {
        "type": "偷换概念",
        "text": "各州开始执行联邦隐私法",
        "by": "their own solutions（是自己的方案）"
      },
      {
        "type": "正反颠倒",
        "text": "各州放松了健康数据监管",
        "by": "shore up protections（是加固而非放松）"
      },
      {
        "type": "无中生有",
        "text": "各州方案已覆盖全部健康应用",
        "by": "have begun（才刚开始，未讲覆盖范围）"
      }
    ]
  },
  "y2024-r4-p6-s2": {
    "clauses": [
      "主句：California has been at the forefront",
      "介词短语：of state privacy efforts（限定领域）",
      "介词短语：with the California Consumer Privacy Act of 2018（凭借手段）"
    ],
    "verbs": [
      {
        "chunk": "has been",
        "gloss": "一直是（状态持续）",
        "dir": "flat"
      },
      {
        "chunk": "has been at the forefront",
        "gloss": "走在最前列（领跑）",
        "dir": "out"
      },
      {
        "chunk": "efforts",
        "gloss": "发力保护（各州推动的动作）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：把领跑的手段锁定为一部具体法律"
      },
      {
        "word": "of 2018",
        "judge": "钉范围：标明该法通过年份，是名称的一部分"
      }
    ],
    "reading": "加州 对 州级隐私立法 起到领跑作用，方向往外（把标准先立出来给别州看）",
    "predict": "若出题，正确项必是「加州在州级隐私立法上领先」方向",
    "gist10": "加州立法领跑各州",
    "traps": [
      {
        "type": "偷换概念",
        "text": "加州率先通过了联邦隐私法",
        "by": "state privacy efforts（是州层面，非联邦）"
      },
      {
        "type": "无中生有",
        "text": "该法已显著减少了数据泄露",
        "by": "has been at the forefront（只讲领先，未讲效果）"
      },
      {
        "type": "以偏概全",
        "text": "所有州都已效仿加州立法",
        "by": "California（只说加州一州）"
      }
    ]
  },
  "y2024-r4-p6-s3": {
    "clauses": [
      "主句：Virginia, Colorado and Utah have also recently passed state consumer data privacy legislation",
      "并列主语：Virginia / Colorado / Utah（三州共用一个谓语）"
    ],
    "verbs": [
      {
        "chunk": "have passed",
        "gloss": "已通过（表决放行）",
        "dir": "out"
      },
      {
        "chunk": "passed … legislation",
        "gloss": "完成立法（把规则订进制度）",
        "dir": "in"
      },
      {
        "chunk": "have also recently passed",
        "gloss": "也刚跟进（三州随后补位）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在加州之外再加三州，范围扩大"
      },
      {
        "word": "recently",
        "judge": "钉范围：时间落在近期，说明势头正起"
      }
    ],
    "reading": "三州 对 消费者数据 完成立法，方向往里（把数据纳入法律约束）",
    "predict": "若出题，正确项必是「多州已在立法上跟进」方向",
    "gist10": "三州跟进立法",
    "traps": [
      {
        "type": "以偏概全",
        "text": "全美各州都已立法",
        "by": "Virginia, Colorado and Utah（只举三州）"
      },
      {
        "type": "偷换概念",
        "text": "三州通过了联邦层面的立法",
        "by": "state … legislation（是州法）"
      },
      {
        "type": "过度推断",
        "text": "这些法律已有效遏制数据滥用",
        "by": "have passed（只讲通过，未讲效果）"
      }
    ]
  }
};
