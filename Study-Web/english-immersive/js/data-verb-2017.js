/* 2017 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2017 = window.KAOYAN_VERB_2017 || {};

window.KAOYAN_VERB_2017.reading1 = {
  "y2017-r1-p1-s1": {
    "clauses": [
      "主句：more than 50,000 runners set off",
      "非谓语（不定式）：to run 5km（目的状语）",
      "介词短语：around their local park（路线范围）",
      "状语：Every Saturday morning, at 9 am（频率 + 钟点前置）"
    ],
    "verbs": [
      {
        "chunk": "set off",
        "gloss": "动身出发（从家里被放出队伍）",
        "dir": "out"
      },
      {
        "chunk": "to run 5km",
        "gloss": "去跑五公里（目的）",
        "dir": "flat"
      },
      {
        "chunk": "run around their local park",
        "gloss": "绕本地公园跑一圈",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Every Saturday morning",
        "judge": "钉范围：把事件钉在每周六这一个固定时段"
      },
      {
        "word": "more than",
        "judge": "比较基准：以五万为基准往上，重心是「不止五万」"
      }
    ],
    "reading": "五万多名跑者 对 公园路线 每周六同一时刻集体开跑，方向中性（只述规模与常态）",
    "predict": "若出题，正确项必是「参与人数多、规模大」方向",
    "gist10": "五万人周六齐跑",
    "traps": [
      {
        "type": "偷换概念",
        "text": "Parkrun 每周要办很多场比赛",
        "by": "Every Saturday morning（每周固定一次，不是多场）"
      },
      {
        "type": "过度推断",
        "text": "五万人都能跑完五公里",
        "by": "set off（只说起跑，未说跑完）"
      },
      {
        "type": "正反颠倒",
        "text": "跑者各自在家锻炼，并不聚在一起",
        "by": "more than 50,000 runners set off（同一时刻集体开跑）"
      }
    ]
  },
  "y2017-r1-p1-s2": {
    "clauses": [
      "主句：The Parkrun phenomenon began with a dozen friends",
      "并列谓语：and has inspired 400 events in the UK and more abroad",
      "介词短语：with a dozen friends（起点）／in the UK、abroad（地点对照）",
      "省略：more 后承前省 events"
    ],
    "verbs": [
      {
        "chunk": "began with",
        "gloss": "从……起步（起点只有十几人）",
        "dir": "flat"
      },
      {
        "chunk": "has inspired",
        "gloss": "已催生出（把赛事推向各地）",
        "dir": "out"
      },
      {
        "chunk": "has inspired more (events) abroad",
        "gloss": "海外还催生更多（承前省略 events）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：began 与 has inspired 共一主语，是同一现象的前后两段"
      },
      {
        "word": "more",
        "judge": "比较基准：以英国 400 场为参照，海外数量更多"
      }
    ],
    "reading": "Parkrun 现象 对 赛事数量 从十几人推到四百场并输出海外，方向正（扩张）",
    "predict": "若出题，正确项必是「规模迅速扩大、广受欢迎」方向",
    "gist10": "十几人扩到四百场",
    "traps": [
      {
        "type": "字面含义",
        "text": "Parkrun 由四百个朋友共同发起",
        "by": "a dozen friends（发起者十几个，400 是赛事数）"
      },
      {
        "type": "偷换概念",
        "text": "四百场赛事全部在英国境内",
        "by": "and more abroad（海外还有更多）"
      },
      {
        "type": "过度推断",
        "text": "Parkrun 已成为英国官方节庆",
        "by": "has inspired 400 events（只说催生赛事，未提官方认定）"
      }
    ]
  },
  "y2017-r1-p1-s3": {
    "clauses": [
      "主句：Events are free",
      "非谓语（过去分词）：staffed by thousands of volunteers（补充说明，被动）",
      "介词短语：by thousands of volunteers（施动者）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定免费）",
        "dir": "flat"
      },
      {
        "chunk": "staffed",
        "gloss": "配备人员（把志愿者收进赛事运营）",
        "dir": "in"
      },
      {
        "chunk": "staffed by thousands of volunteers",
        "gloss": "由数千志愿者撑起人手",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "by",
        "judge": "钉范围：把施动者限定为数千名志愿者"
      }
    ],
    "reading": "志愿者 对 赛事 无偿提供人力，方向往里（把人力收进赛事运营）",
    "predict": "若出题，正确项必是「靠志愿者免费运营」方向",
    "gist10": "免费靠志愿者运营",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "赛事向跑者收费以支付员工工资",
        "by": "free 与 volunteers（免费、无偿）"
      },
      {
        "type": "偷换概念",
        "text": "志愿者就是参赛的跑者",
        "by": "staffed by（是工作人员，不是跑者）"
      },
      {
        "type": "无中生有",
        "text": "志愿者可以领取报酬",
        "by": "volunteers（志愿者本身即无偿）"
      }
    ]
  },
  "y2017-r1-p1-s4": {
    "clauses": [
      "分句一：Runners range from four years old to grandparents",
      "分句二：their times range from … up to an hour",
      "介词短语：from … to …／from … up to …（区间的两端）",
      "名词短语：Andrew Baddeley’s world record 13 minutes 48 seconds（from 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "range from … to",
        "gloss": "年龄从……到……不等",
        "dir": "flat"
      },
      {
        "chunk": "their times range",
        "gloss": "成绩跨度拉开",
        "dir": "flat"
      },
      {
        "chunk": "range … up to an hour",
        "gloss": "上限封在一小时",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "up to",
        "judge": "钉范围：把成绩区间上限钉在一小时"
      },
      {
        "word": "from … to …",
        "judge": "比较基准：以四岁与祖辈为区间的两端"
      }
    ],
    "reading": "跑者与成绩 对 参与门槛 呈全龄全速段分布，方向中性（只述跨度）",
    "predict": "若出题，正确项必是「参与者年龄与水平跨度极大」方向",
    "gist10": "四岁到祖辈都能跑",
    "traps": [
      {
        "type": "字面含义",
        "text": "跑者年龄只有四岁",
        "by": "range from … to grandparents（说的是区间两端）"
      },
      {
        "type": "以偏概全",
        "text": "所有跑者都能跑到世界纪录水平",
        "by": "Andrew Baddeley’s world record（只是极值一端）"
      },
      {
        "type": "无中生有",
        "text": "比赛按年龄分组计时",
        "by": "their times range（只讲成绩分布，未提分组）"
      }
    ]
  },
  "y2017-r1-p2-s1": {
    "clauses": [
      "主句：Parkrun is succeeding",
      "状语从句（where）：where London’s Olympic “legacy” is failing",
      "引号提示：“legacy” 为反讽用法"
    ],
    "verbs": [
      {
        "chunk": "is succeeding",
        "gloss": "正在奏效（势头向上）",
        "dir": "flat"
      },
      {
        "chunk": "is failing",
        "gloss": "正在落败（势头向下）",
        "dir": "flat"
      },
      {
        "chunk": "is succeeding where … is failing",
        "gloss": "恰在对手失手处取胜",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "where",
        "judge": "钉范围：把成功限定在奥运遗产失败的那件事上"
      }
    ],
    "reading": "Parkrun 对 奥运遗产 形成正面反衬（一处成、一处败），方向中性偏正",
    "predict": "若出题，正确项必是「Parkrun 在奥运遗产失手处成功」方向",
    "gist10": "奥运失手处它成功",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "奥运遗产成功而 Parkrun 失败",
        "by": "is succeeding … is failing（方向正好相反）"
      },
      {
        "type": "偷换概念",
        "text": "Parkrun 已经取代了伦敦奥运会",
        "by": "where（只讲同一领域的成败对照，未讲取代）"
      },
      {
        "type": "字面含义",
        "text": "legacy 指奥运留下的具体场馆",
        "by": "引号 “legacy”（反讽，指承诺的全民运动影响）"
      }
    ]
  },
  "y2017-r1-p2-s2": {
    "clauses": [
      "主句：it was announced（形式主语 + 被动谓语）",
      "主语从句：that the Games of the 30th Olympiad would be in London",
      "介词短语：of the 30th Olympiad（修饰 the Games）",
      "时间状语：Ten years ago on Monday"
    ],
    "verbs": [
      {
        "chunk": "was announced",
        "gloss": "被宣布（把消息对外发布）",
        "dir": "out"
      },
      {
        "chunk": "would be in London",
        "gloss": "将在伦敦举行（地点判定）",
        "dir": "flat"
      },
      {
        "chunk": "announced that … would be",
        "gloss": "宣布了举办地（消息出口）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把宣布内容限定为举办城市"
      },
      {
        "word": "Ten years ago on Monday",
        "judge": "钉范围：把时点钉在十年前的那个周一"
      }
    ],
    "reading": "官方 对 外界 宣布伦敦将办第 30 届奥运，方向往外（消息发布）",
    "predict": "若出题，正确项必是「伦敦获得 2012 奥运主办权」方向",
    "gist10": "十年前宣布伦敦办奥运",
    "traps": [
      {
        "type": "偷换概念",
        "text": "十年前的周一伦敦已经办了奥运会",
        "by": "would be（是未来安排，不是已举办）"
      },
      {
        "type": "答非所问",
        "text": "宣布的内容是奥运遗产计划",
        "by": "the Games … would be in London（宣布的是举办地）"
      },
      {
        "type": "过度推断",
        "text": "宣布时已敲定全部赛事细节",
        "by": "it was announced that（只宣布举办地，未及其他）"
      }
    ]
  },
  "y2017-r1-p2-s3": {
    "clauses": [
      "主句：Planning documents pledged that …",
      "宾语从句：the great legacy of the Games would be to lever a nation … away from their couches",
      "非谓语（不定式）：to lever …（作表语）",
      "介词短语：of the Games／of sport lovers／from their couches"
    ],
    "verbs": [
      {
        "chunk": "pledged",
        "gloss": "承诺（把承诺交出去）",
        "dir": "out"
      },
      {
        "chunk": "would be",
        "gloss": "将是（内容判定）",
        "dir": "flat"
      },
      {
        "chunk": "to lever … away from",
        "gloss": "把人从沙发上撬开",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把承诺内容限定为遗产要起的作用"
      },
      {
        "word": "away from",
        "judge": "钉范围：把起点钉在「沙发」这一侧"
      }
    ],
    "reading": "规划文件 对 国民 承诺用奥运遗产把人撬离沙发，方向往外（把人从静态生活中推出）",
    "predict": "若出题，正确项必是「奥运意在推动全民运动」方向",
    "gist10": "承诺撬动全民健身",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "规划文件只承诺建场馆，不涉及民众运动",
        "by": "to lever a nation … away from their couches"
      },
      {
        "type": "字面含义",
        "text": "遗产是一件可以搬走的实物",
        "by": "the great legacy … would be to lever（表语是动作，不是物件）"
      },
      {
        "type": "过度推断",
        "text": "这项承诺已经按时兑现",
        "by": "pledged（只是承诺，兑现与否见下文）"
      }
    ]
  },
  "y2017-r1-p2-s4": {
    "clauses": [
      "主句：The population would be fitter",
      "并列谓语：and (would be) healthier",
      "并列谓语：and (would) produce more winners",
      "省略：第二、三个 would (be) 承前省"
    ],
    "verbs": [
      {
        "chunk": "would be fitter",
        "gloss": "将更健壮",
        "dir": "flat"
      },
      {
        "chunk": "(would be) healthier",
        "gloss": "将更健康（承前省 be）",
        "dir": "flat"
      },
      {
        "chunk": "(would) produce more winners",
        "gloss": "将产出更多冠军",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：三个谓语共一主语，后两项省略 would (be)"
      }
    ],
    "reading": "国民 对 自身状态与竞技产出 被承诺双向提升，方向正",
    "predict": "若出题，正确项必是「国民更健康且冠军更多」方向",
    "gist10": "国民更健康冠军更多",
    "traps": [
      {
        "type": "无中生有",
        "text": "承诺还包括延长寿命",
        "by": "fitter, healthier and produce more winners（只列三项）"
      },
      {
        "type": "偷换概念",
        "text": "更多冠军指奥运奖牌总数增加",
        "by": "produce more winners（只说冠军更多，未提奖牌）"
      },
      {
        "type": "正反颠倒",
        "text": "国民健康状况将下降",
        "by": "fitter, healthier"
      }
    ]
  },
  "y2017-r1-p2-s5": {
    "clauses": [
      "主句：It has not happened",
      "指代：It 回指上句三项承诺（不是形式主语）"
    ],
    "verbs": [
      {
        "chunk": "has not happened",
        "gloss": "至今没有发生（整体否定）",
        "dir": "flat"
      },
      {
        "chunk": "has happened",
        "gloss": "已发生（被 not 直接翻转）",
        "dir": "flat"
      },
      {
        "chunk": "has",
        "gloss": "已经（完成时助动词，把结果拉到当下）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not",
        "judge": "钉范围：把陈述钉死在「没有发生」这一侧"
      }
    ],
    "reading": "现实 对 官方承诺 给出否定，方向反（承诺落空）",
    "predict": "若出题，正确项必是「承诺未兑现」方向",
    "gist10": "承诺全部落空",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "承诺已经实现",
        "by": "has not happened"
      },
      {
        "type": "过度推断",
        "text": "未来也永远不会实现",
        "by": "has not happened（只说至今未发生）"
      },
      {
        "type": "答非所问",
        "text": "说明的是天气没有变化",
        "by": "It（回指上句三项承诺）"
      }
    ]
  },
  "y2017-r1-p2-s6": {
    "clauses": [
      "分句一：The number of adults doing weekly sport did rise",
      "转折分句：but the general population was growing faster",
      "非谓语（现在分词）：doing weekly sport（修饰 adults）",
      "介词短语：by nearly 2 million／in the run-up to 2012"
    ],
    "verbs": [
      {
        "chunk": "did rise",
        "gloss": "确实上升（强调）",
        "dir": "flat"
      },
      {
        "chunk": "was growing",
        "gloss": "正在增长（基数扩大）",
        "dir": "flat"
      },
      {
        "chunk": "doing weekly sport",
        "gloss": "每周做运动",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：上升只是让步，重心在「总人口增长更快」"
      },
      {
        "word": "by nearly 2 million",
        "judge": "比较基准：以近 200 万为增量幅度"
      },
      {
        "word": "in the run-up to 2012",
        "judge": "钉范围：把时段限定在 2012 年前几年"
      }
    ],
    "reading": "运动人数 对 总人口 增幅落后，方向反（相对比例未改善）",
    "predict": "若出题，正确项必是「运动人口增幅赶不上总人口增长」方向",
    "gist10": "增量被人口增速抵消",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "每周运动人数绝对下降",
        "by": "did rise（确实上升）"
      },
      {
        "type": "偷换概念",
        "text": "总人口增长比运动人数少",
        "by": "growing faster（总人口更快）"
      },
      {
        "type": "答非所问",
        "text": "2012 年奥运使运动人数翻倍",
        "by": "by nearly 2 million（只是近 200 万增量）"
      }
    ]
  },
  "y2017-r1-p2-s7": {
    "clauses": [
      "主句：the numbers are now falling",
      "介词短语：at an accelerating rate（速度状语）",
      "非谓语（现在分词）：accelerating（修饰 rate）"
    ],
    "verbs": [
      {
        "chunk": "are falling",
        "gloss": "正在下降",
        "dir": "flat"
      },
      {
        "chunk": "are falling at a rate",
        "gloss": "以下滑速度走低",
        "dir": "flat"
      },
      {
        "chunk": "accelerating",
        "gloss": "在加速（速度本身在变快）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Worse",
        "judge": "递进：在上句基础上再加一层恶化"
      },
      {
        "word": "now",
        "judge": "钉范围：把下滑限定在当下"
      }
    ],
    "reading": "运动人数 对 自身走势 加速下滑，方向反（持续恶化）",
    "predict": "若出题，正确项必是「运动人数下降且在加速」方向",
    "gist10": "人数加速下滑",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人数开始回升",
        "by": "are falling"
      },
      {
        "type": "过度推断",
        "text": "人数将以加速度永远下降",
        "by": "now（只讲当下）"
      },
      {
        "type": "字面含义",
        "text": "人数按物理学上的「加速度」变化",
        "by": "at an accelerating rate（是速度越来越快）"
      }
    ]
  },
  "y2017-r1-p2-s8": {
    "clauses": [
      "主句：The opposition claims (that) …",
      "宾语从句：primary school pupils have nearly halved",
      "非谓语（现在分词）：doing at least two hours of sport a week（修饰 pupils）",
      "介词短语：of sport（限定 two hours）"
    ],
    "verbs": [
      {
        "chunk": "claims",
        "gloss": "声称（把说法抛出来）",
        "dir": "out"
      },
      {
        "chunk": "have nearly halved",
        "gloss": "已减少近一半",
        "dir": "flat"
      },
      {
        "chunk": "doing sport",
        "gloss": "做运动（每周至少两小时）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "at least",
        "judge": "钉范围：把门槛钉在下限两小时"
      },
      {
        "word": "nearly",
        "judge": "钉范围：接近一半但未到一半"
      }
    ],
    "reading": "反对党 对 小学生运动量 指控其减半，方向反（明显下滑）",
    "predict": "若出题，正确项必是「小学生运动时长明显减少」方向",
    "gist10": "小学生运动量减半",
    "traps": [
      {
        "type": "偷换概念",
        "text": "小学生每周运动时间增加到两小时",
        "by": "have nearly halved（是减少近半）"
      },
      {
        "type": "以偏概全",
        "text": "所有小学生运动量都减半",
        "by": "doing at least two hours（限定在这一群体）"
      },
      {
        "type": "过度推断",
        "text": "减半一事已获官方证实",
        "by": "claims（只是反对党声称）"
      }
    ]
  },
  "y2017-r1-p2-s9": {
    "clauses": [
      "主句：Obesity has risen",
      "介词短语：among adults and children（范围限定）"
    ],
    "verbs": [
      {
        "chunk": "has risen",
        "gloss": "已经上升",
        "dir": "flat"
      },
      {
        "chunk": "risen",
        "gloss": "走高（结果状态）",
        "dir": "flat"
      },
      {
        "chunk": "has risen among adults and children",
        "gloss": "在成人与儿童中全面走高",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "among",
        "judge": "钉范围：把上升限定在成人与儿童两类人"
      },
      {
        "word": "and",
        "judge": "并列：adults 与 children 同作 among 的宾语"
      }
    ],
    "reading": "肥胖 对 成人与儿童 双双蔓延，方向反（健康恶化）",
    "predict": "若出题，正确项必是「肥胖问题在扩大」方向",
    "gist10": "成人与儿童都变胖",
    "traps": [
      {
        "type": "偷换概念",
        "text": "肥胖只在成年人中上升",
        "by": "among adults and children（两类都含）"
      },
      {
        "type": "正反颠倒",
        "text": "肥胖率已经下降",
        "by": "has risen"
      },
      {
        "type": "无中生有",
        "text": "肥胖上升是奥运遗产的直接结果",
        "by": "原句只述现象，未给因果"
      }
    ]
  },
  "y2017-r1-p2-s10": {
    "clauses": [
      "第一句主句：Official retrospections continue",
      "宾语从句（as to 后）：why London 2012 failed to inspire a generation",
      "非谓语（不定式）：to inspire a generation（failed 的宾语）",
      "第二句主句：The success of Parkrun offers answers"
    ],
    "verbs": [
      {
        "chunk": "continue",
        "gloss": "持续（反思还在进行）",
        "dir": "flat"
      },
      {
        "chunk": "failed",
        "gloss": "未能（目标未达成）",
        "dir": "flat"
      },
      {
        "chunk": "to inspire",
        "gloss": "去激励（把鼓舞给出去）",
        "dir": "out"
      },
      {
        "chunk": "offers",
        "gloss": "提供（把答案给出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as to",
        "judge": "钉范围：把反思内容限定在「为何失败」"
      },
      {
        "word": "why",
        "judge": "钉范围：只问原因，不预设结论"
      }
    ],
    "reading": "官方反思 对 失败原因 持续追问，Parkrun 的成功 对 该问题 给出答案，方向正",
    "predict": "若出题，正确项必是「Parkrun 的成功解释了奥运遗产为何失败」方向",
    "gist10": "官方反思它给答案",
    "traps": [
      {
        "type": "答非所问",
        "text": "官方已停止对奥运的反思",
        "by": "continue（仍在继续）"
      },
      {
        "type": "偷换概念",
        "text": "Parkrun 的成功复制了奥运模式",
        "by": "offers answers（是给出答案，不是复制）"
      },
      {
        "type": "过度推断",
        "text": "官方已认定 Parkrun 是唯一答案",
        "by": "offers answers（只说提供答案，未说唯一）"
      }
    ]
  },
  "y2017-r1-p3-s1": {
    "clauses": [
      "第一分句：Parkrun is not a race but a time trial",
      "第二分句：Your only competitor is the clock",
      "冒号：后半句解释 time trial"
    ],
    "verbs": [
      {
        "chunk": "is not",
        "gloss": "不是（否掉竞赛性质）",
        "dir": "flat"
      },
      {
        "chunk": "is … a time trial",
        "gloss": "是计时赛（肯定后半）",
        "dir": "flat"
      },
      {
        "chunk": "is the clock",
        "gloss": "是时钟（判定唯一对手）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not … but …",
        "judge": "取前舍后：否定 race，肯定 time trial"
      },
      {
        "word": "only",
        "judge": "钉范围：把对手收窄为唯一一个"
      }
    ],
    "reading": "Parkrun 对 竞赛性质 自我限定为计时而非对抗，方向中性（去竞争化）",
    "predict": "若出题，正确项必是「Parkrun 重在自我计时而非名次」方向",
    "gist10": "不比名次只比时间",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Parkrun 是一场淘汰制比赛",
        "by": "not a race but a time trial"
      },
      {
        "type": "字面含义",
        "text": "参赛者要跟时钟赛跑并战胜它",
        "by": "competitor is the clock（比喻，指与自己用时较劲）"
      },
      {
        "type": "偷换概念",
        "text": "每位跑者都有专属的人类对手",
        "by": "Your only competitor（对手是 clock，不是人）"
      }
    ]
  },
  "y2017-r1-p3-s2": {
    "clauses": [
      "主句：The ethos welcomes anybody",
      "从句／非谓语：均无（单句只有一主一谓，anybody 作宾语）"
    ],
    "verbs": [
      {
        "chunk": "welcomes",
        "gloss": "欢迎（把人纳进来）",
        "dir": "in"
      },
      {
        "chunk": "welcomes anybody",
        "gloss": "对任何人无条件开放",
        "dir": "in"
      },
      {
        "chunk": "The ethos welcomes",
        "gloss": "理念层面接纳（宗旨包容）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "anybody",
        "judge": "钉范围：把欢迎对象放宽到「任何人」，不设门槛"
      }
    ],
    "reading": "Parkrun 理念 对 所有人 无条件接纳，方向往里（把人纳入）",
    "predict": "若出题，正确项必是「Parkrun 对所有人开放」方向",
    "gist10": "理念欢迎任何人",
    "traps": [
      {
        "type": "以偏概全",
        "text": "只欢迎有经验的跑者",
        "by": "anybody（任何人）"
      },
      {
        "type": "无中生有",
        "text": "欢迎任何人但要先交会费",
        "by": "welcomes anybody（不附任何条件）"
      },
      {
        "type": "偷换概念",
        "text": "ethos 指的是奥运精神",
        "by": "The ethos（指 Parkrun 自身理念）"
      }
    ]
  },
  "y2017-r1-p3-s3": {
    "clauses": [
      "主句：There is as much joy over … as there is about …",
      "比较从句：as there is (joy) about top talent shining",
      "非谓语（动名词被动）：being clapped over the line",
      "非谓语（动名词）：top talent shining"
    ],
    "verbs": [
      {
        "chunk": "There is",
        "gloss": "存在（同等的喜悦）",
        "dir": "flat"
      },
      {
        "chunk": "being clapped",
        "gloss": "被鼓掌（接受掌声）",
        "dir": "in"
      },
      {
        "chunk": "shining",
        "gloss": "闪耀（光彩外放）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as much … as",
        "judge": "比较基准：以顶尖天才带来的喜悦为基准，新手与之等量"
      }
    ],
    "reading": "观众 对 新手与天才 给予同等喜悦，方向正（平等包容）",
    "predict": "若出题，正确项必是「新手与精英同样受重视」方向",
    "gist10": "新手与天才同欢乐",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "只有顶尖选手才赢得掌声",
        "by": "as much joy … as（两端等量）"
      },
      {
        "type": "偷换概念",
        "text": "新手跑得比顶尖选手还快",
        "by": "puffed-out first-timer（只讲状态，未比成绩）"
      },
      {
        "type": "字面含义",
        "text": "新手是被人抬过终点线的",
        "by": "clapped over the line（是被鼓掌着冲线）"
      }
    ]
  },
  "y2017-r1-p3-s4": {
    "clauses": [
      "主句：The Olympic bidders wanted …",
      "非谓语（不定式）：to get more people doing sport（作宾语）",
      "非谓语（不定式）：to produce more elite athletes（作宾语）",
      "非谓语（现在分词）：doing sport（宾补）"
    ],
    "verbs": [
      {
        "chunk": "wanted",
        "gloss": "想要（把目标收进来）",
        "dir": "in"
      },
      {
        "chunk": "to get … doing",
        "gloss": "让更多人动起来",
        "dir": "out"
      },
      {
        "chunk": "to produce",
        "gloss": "产出更多精英",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "by contrast",
        "judge": "比较基准：与上句 Parkrun 的定位作对照"
      }
    ],
    "reading": "奥运申办方 对 民众与选手 同时追求普及与精英产出，方向往外（扩大参与和产出）",
    "predict": "若出题，正确项必是「奥运既想普及又想造精英」方向",
    "gist10": "奥运既要普及又要精英",
    "traps": [
      {
        "type": "偷换概念",
        "text": "奥运申办方只关心精英成绩",
        "by": "more people doing sport（兼顾普及）"
      },
      {
        "type": "正反颠倒",
        "text": "奥运申办方反对大众体育",
        "by": "wanted to get more people doing sport"
      },
      {
        "type": "过度推断",
        "text": "这一双目标已被证明可行",
        "by": "wanted（只是意图，成效见下句）"
      }
    ]
  },
  "y2017-r1-p3-s5": {
    "clauses": [
      "第一分句：The dual aim was mixed up",
      "第二分句：The stress on success over taking part was intimidating for newcomers",
      "名词化：The stress on success（强调成功）"
    ],
    "verbs": [
      {
        "chunk": "was mixed up",
        "gloss": "被混淆（两目标搅在一起）",
        "dir": "flat"
      },
      {
        "chunk": "was intimidating",
        "gloss": "令人发怵（把压力推给新人）",
        "dir": "out"
      },
      {
        "chunk": "the stress on",
        "gloss": "一味强调（把成功压上去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "over",
        "judge": "比较基准：成功被摆在参与之上，重此轻彼"
      },
      {
        "word": "for newcomers",
        "judge": "钉范围：把感受者限定为新来的人"
      }
    ],
    "reading": "双目标混淆 对 新人 造成压迫感，方向反（把人吓退）",
    "predict": "若出题，正确项必是「过度强调成功使新人却步」方向",
    "gist10": "重成功吓退新人",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "强调参与使新人更有信心",
        "by": "the stress on success over taking part"
      },
      {
        "type": "偷换概念",
        "text": "双重目标指普及与盈利",
        "by": "to get more people … and to produce more elite athletes（是普及与精英）"
      },
      {
        "type": "过度推断",
        "text": "所有新人都放弃了参赛",
        "by": "intimidating（只是令人发怵，未说都退出）"
      }
    ]
  },
  "y2017-r1-p4-s1": {
    "clauses": [
      "主句：there is something a little absurd",
      "非谓语（动名词复合结构）：the state getting involved in the planning …",
      "介词短语：in the planning of … concept as …"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "存在（判定有此事）",
        "dir": "flat"
      },
      {
        "chunk": "getting involved",
        "gloss": "介入（把手伸进去）",
        "dir": "in"
      },
      {
        "chunk": "planning",
        "gloss": "规划（把事情纳入计划）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Indeed",
        "judge": "递进：承接上段，进一步把话说实"
      },
      {
        "word": "such … as",
        "judge": "比较基准：以社区体育协会为例界定「草根」"
      }
    ],
    "reading": "国家 对 草根体育 自上而下介入，方向往里（把自发的草根收进管辖）",
    "predict": "若出题，正确项必是「政府不该规划草根体育」方向",
    "gist10": "政府插手草根很荒唐",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为政府应主导草根体育",
        "by": "absurd（荒唐，含否定）"
      },
      {
        "type": "偷换概念",
        "text": "荒唐的是社区体育协会本身",
        "by": "the state getting involved（荒唐在政府介入）"
      },
      {
        "type": "过度推断",
        "text": "作者主张取消社区体育协会",
        "by": "something a little absurd（只批介入，未主张取消）"
      }
    ]
  },
  "y2017-r1-p4-s2": {
    "clauses": [
      "条件状语从句：If there is a role for government",
      "主句：it should really be getting involved in providing common goods",
      "非谓语（动名词）：making sure …／encouraging …（补充说明）",
      "宾语从句：there is space … and the money …",
      "非谓语（不定式）：to pave tennis and netball courts（修饰 money）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "存在（是否有角色）",
        "dir": "flat"
      },
      {
        "chunk": "should be getting involved",
        "gloss": "应当介入（把手伸进公共品）",
        "dir": "in"
      },
      {
        "chunk": "providing",
        "gloss": "提供（把公共品给出去）",
        "dir": "out"
      },
      {
        "chunk": "making sure",
        "gloss": "确保（把条件兜住）",
        "dir": "in"
      },
      {
        "chunk": "encouraging",
        "gloss": "鼓励（把活动推向学校）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：政府角色只在「确有角色」这一前提下成立"
      },
      {
        "word": "and",
        "judge": "并列：space 与 the money 同作 there is 的主语"
      }
    ],
    "reading": "政府 对 公共资源 应投入供给而非主导，方向往外（把场地与经费给出去）",
    "predict": "若出题，正确项必是「政府应投资公共体育设施」方向",
    "gist10": "政府该提供场地经费",
    "traps": [
      {
        "type": "偷换概念",
        "text": "政府应直接组织草根赛事",
        "by": "providing common goods（提供条件，不是办赛）"
      },
      {
        "type": "正反颠倒",
        "text": "政府完全不该介入体育",
        "by": "If there is a role … it should …（有条件地该介入）"
      },
      {
        "type": "以偏概全",
        "text": "政府只需出钱，不必管学校",
        "by": "encouraging the provision … in schools（学校也在内）"
      }
    ]
  },
  "y2017-r1-p4-s3": {
    "clauses": [
      "主句：successive governments have presided over …",
      "非谓语（动名词）：selling green spaces",
      "非谓语（动名词）：squeezing money from local authorities",
      "非谓语（动名词）：declining attention on sport in education"
    ],
    "verbs": [
      {
        "chunk": "have presided over",
        "gloss": "主持、放任（坐视不管）",
        "dir": "flat"
      },
      {
        "chunk": "selling",
        "gloss": "卖掉（把绿地出手）",
        "dir": "out"
      },
      {
        "chunk": "squeezing money from",
        "gloss": "抽走资金（把钱从地方挤出去）",
        "dir": "out"
      },
      {
        "chunk": "declining",
        "gloss": "日益下滑（关注度走低）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前句是应然，本句才是实然，重心在批判"
      },
      {
        "word": "and",
        "judge": "并列：三项失职同作 presided over 的宾语"
      }
    ],
    "reading": "历届政府 对 绿地、地方资金与学校体育 持续削减，方向往外（把公共资源卖出、抽走）",
    "predict": "若出题，正确项必是「政府实际在削弱而非支持体育」方向",
    "gist10": "政府卖地削钱轻体育",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "历届政府一直在增加体育投入",
        "by": "selling … squeezing … declining"
      },
      {
        "type": "偷换概念",
        "text": "政府卖的是奥运场馆",
        "by": "green spaces（是绿地）"
      },
      {
        "type": "无中生有",
        "text": "地方政府主动要求削减拨款",
        "by": "squeezing money from local authorities（是被抽走）"
      }
    ]
  },
  "y2017-r1-p4-s4": {
    "clauses": [
      "主句：future governments need to do more",
      "非谓语（不定式）：to provide the conditions（目的状语）",
      "非谓语（不定式）：to thrive（修饰 sport）",
      "介词短语：Instead of wordy, worthy strategies（取舍）"
    ],
    "verbs": [
      {
        "chunk": "need to do",
        "gloss": "需要做（把行动拿出来）",
        "dir": "out"
      },
      {
        "chunk": "to provide",
        "gloss": "提供（把条件给出去）",
        "dir": "out"
      },
      {
        "chunk": "to thrive",
        "gloss": "蓬勃发展（向外生长）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Instead of",
        "judge": "取前舍后：舍「空话战略」，取「实干条件」"
      },
      {
        "word": "more",
        "judge": "比较基准：以现状为参照，要求做得更多"
      }
    ],
    "reading": "未来政府 对 体育 应从空话转向提供条件，方向往外（把条件给出去）",
    "predict": "若出题，正确项必是「政府应少说空话、多提供条件」方向",
    "gist10": "少说空话多给条件",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "政府应继续推出更多战略文件",
        "by": "Instead of wordy, worthy strategies"
      },
      {
        "type": "偷换概念",
        "text": "政府应直接下场办赛事",
        "by": "provide the conditions（提供条件，不是办赛）"
      },
      {
        "type": "过度推断",
        "text": "只要提供条件体育必然繁荣",
        "by": "to thrive（是目标，不是保证）"
      }
    ]
  },
  "y2017-r1-p4-s5": {
    "clauses": [
      "省略句：（future governments should）not make them worse",
      "省略：主语与情态动词承前省"
    ],
    "verbs": [
      {
        "chunk": "make",
        "gloss": "使（造成某种状态）",
        "dir": "flat"
      },
      {
        "chunk": "make them worse",
        "gloss": "使情况恶化",
        "dir": "out"
      },
      {
        "chunk": "not make … worse",
        "gloss": "至少不再恶化（收住下行）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Or",
        "judge": "取前舍后：提出退一步的替代要求"
      },
      {
        "word": "at least",
        "judge": "钉范围：把底线钉在「不更糟」"
      }
    ],
    "reading": "政府 对 体育条件 至少应止住恶化，方向往里（收住下行）",
    "predict": "若出题，正确项必是「政府最低限度是不再恶化现状」方向",
    "gist10": "至少别再弄得更糟",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "政府可以继续让条件变差",
        "by": "not make them worse"
      },
      {
        "type": "偷换概念",
        "text": "them 指的是运动员",
        "by": "上句 the conditions（指条件）"
      },
      {
        "type": "过度推断",
        "text": "只要不更糟就算大功告成",
        "by": "at least（是最低要求，不是目标）"
      }
    ]
  }
};

window.KAOYAN_VERB_2017.reading2 = {
  "y2017-r2-p1-s1": {
    "clauses": [
      "主句：It is easy (for parents) to forget …",
      "非谓语（不定式）：to forget about their own screen use（真正主语）",
      "介词短语：With so much focus on children’s use of screens（原因状语）"
    ],
    "verbs": [
      {
        "chunk": "is easy",
        "gloss": "很容易（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "focus on",
        "gloss": "把注意力集中在（注意力收进对象）",
        "dir": "in"
      },
      {
        "chunk": "to forget about",
        "gloss": "忘记、丢到脑后（把自身用法排除出视野）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "With",
        "judge": "钉范围：把“容易忘记”限定在“高度关注孩子”这一前提下"
      },
      {
        "word": "so much",
        "judge": "递进：把关注浓度加到极致，反衬父母的盲区"
      }
    ],
    "reading": "“关注孩子”的前提 对 父母 造成自我审视的盲区，方向中性（提醒而非指责）",
    "predict": "若出题，正确项必是“父母忽视自身屏幕使用”方向",
    "gist10": "父母忘了自己也用屏",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "父母对孩子用屏幕的问题毫不在意",
        "by": "so much focus on children’s use of screens（关注的是孩子）"
      },
      {
        "type": "偷换概念",
        "text": "父母忘记的是孩子用屏幕的时间",
        "by": "their own screen use（忘记的是自己的）"
      },
      {
        "type": "过度推断",
        "text": "父母完全不使用任何屏幕设备",
        "by": "to forget about（只是忘了审视，不等于不用）"
      }
    ]
  },
  "y2017-r2-p1-s2": {
    "clauses": [
      "主句一：Tech is designed …",
      "主句二：digital products are there …（and 并列）",
      "非谓语（不定式）：to really suck you in（说明设计意图）",
      "非谓语（不定式）：to promote maximal engagement（目的）",
      "介词短语：in her study of digital play（出处状语）"
    ],
    "verbs": [
      {
        "chunk": "is designed",
        "gloss": "被设计（意图被预先设定）",
        "dir": "flat"
      },
      {
        "chunk": "suck you in",
        "gloss": "把你吸进去（把注意力卷进来）",
        "dir": "in"
      },
      {
        "chunk": "are there",
        "gloss": "存在（用途定位）",
        "dir": "flat"
      },
      {
        "chunk": "to promote",
        "gloss": "助推、促进（把沉浸推高）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：两句同向加码，都在说“留住用户”"
      },
      {
        "word": "really",
        "judge": "递进：强调设计意图之强，不是偶然效果"
      }
    ],
    "reading": "科技产品 对 用户 主动吸附注意力，方向往内（把人卷进产品）",
    "predict": "若出题，正确项必是“设计目的在吸走注意力”方向",
    "gist10": "科技意在吸住用户",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "数字产品的设计初衷是帮用户自我控制",
        "by": "suck you in / maximal engagement"
      },
      {
        "type": "偷换概念",
        "text": "科技的主要问题是内容质量低劣",
        "by": "designed to … engage（谈的是抓注意力，不是内容）"
      },
      {
        "type": "过度推断",
        "text": "所有数字产品都必然让人上瘾",
        "by": "to promote（只说设计意图，未断言人人成瘾）"
      }
    ]
  },
  "y2017-r2-p1-s3": {
    "clauses": [
      "主句：It makes it hard …, and leads to …",
      "非谓语（不定式）：to disengage（真正宾语）",
      "介词短语：to a lot of bleed-over（方向状语）",
      "介词短语：into the family routine（修饰 bleed-over）"
    ],
    "verbs": [
      {
        "chunk": "makes",
        "gloss": "使得（造成某种状态）",
        "dir": "flat"
      },
      {
        "chunk": "to disengage",
        "gloss": "抽身、退出（把自己从产品里拔出来）",
        "dir": "out"
      },
      {
        "chunk": "leads to",
        "gloss": "导致、引向（把影响带进家庭）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：从“难抽身”升到“渗入家庭”，后果加码"
      }
    ],
    "reading": "数字产品 对 使用者 造成难以抽身并外溢到家庭，方向反（负面后果往外扩）",
    "predict": "若出题，正确项必是“使用设备会侵占家庭时间”方向",
    "gist10": "难抽身且渗入家庭",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "使用数字产品能让家庭生活更专注",
        "by": "bleed-over into the family routine"
      },
      {
        "type": "字面含义",
        "text": "bleed-over 指身体受伤流血",
        "by": "into the family routine（指状态渗透进日常）"
      },
      {
        "type": "以偏概全",
        "text": "所有家庭都会因此破裂",
        "by": "a lot of bleed-over（只说渗透量大，未说破裂）"
      }
    ]
  },
  "y2017-r2-p2-s1": {
    "clauses": [
      "主句：Radesky has studied the use",
      "介词短语：of mobile phones and tablets（修饰 the use）",
      "介词短语：at mealtimes（时间状语）",
      "非谓语（动名词）：giving …（by 的宾语，构成方式状语）"
    ],
    "verbs": [
      {
        "chunk": "has studied",
        "gloss": "研究、考察（得出认识）",
        "dir": "flat"
      },
      {
        "chunk": "giving",
        "gloss": "给、安排（把任务派给被试）",
        "dir": "out"
      },
      {
        "chunk": "food-testing",
        "gloss": "试吃并判断（对被试施测）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "by",
        "judge": "钉范围：把研究成立的方式限定为“给母子安排测试”这一手段"
      },
      {
        "word": "at mealtimes",
        "judge": "钉范围：把观察场景锁定在就餐时段"
      }
    ],
    "reading": "Radesky 对 母子 施加食物测试任务以观察用机行为，方向中性（研究手段，不带褒贬）",
    "predict": "若出题，正确项必是“研究采用实验任务、聚焦就餐场景”方向",
    "gist10": "用食物测试研究用机",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究的是孩子单独使用平板的情况",
        "by": "mother–child pairs（是母子成对参与）"
      },
      {
        "type": "无中生有",
        "text": "该研究已证明手机会导致儿童厌食",
        "by": "has studied（只交代方法，结论在下句）"
      },
      {
        "type": "字面含义",
        "text": "food-testing 指检测食品安全",
        "by": "mother–child pairs / exercise（是给被试做的任务）"
      }
    ]
  },
  "y2017-r2-p2-s2": {
    "clauses": [
      "主句：She found that …",
      "宾语从句：mothers started … interactions",
      "定语从句：who used devices during the exercise（修饰 mothers）",
      "介词短语：with their children（修饰 interactions）"
    ],
    "verbs": [
      {
        "chunk": "found",
        "gloss": "发现（得出结论）",
        "dir": "flat"
      },
      {
        "chunk": "used",
        "gloss": "使用（把设备用起来）",
        "dir": "flat"
      },
      {
        "chunk": "started",
        "gloss": "发起、开启（把互动递出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "during",
        "judge": "钉范围：只在测试进行期间使用设备"
      },
      {
        "word": "fewer … fewer",
        "judge": "比较基准：与不用设备的常态互动量相比"
      }
    ],
    "reading": "母亲的用机行为 对 亲子互动 造成削减，方向反（互动被抽走）",
    "predict": "若出题，正确项必是“用设备减少亲子交流”方向",
    "gist10": "用机使亲子交流减少",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "使用设备能增加母子之间的互动",
        "by": "fewer verbal … fewer nonverbal"
      },
      {
        "type": "偷换概念",
        "text": "设备损害了孩子的语言发育能力",
        "by": "interactions（是互动次数，不是孩子的能力）"
      },
      {
        "type": "以偏概全",
        "text": "母亲用手机一律减少四成互动",
        "by": "20 per cent / 39 per cent（分言语与非言语，且是测试内降幅）"
      }
    ]
  },
  "y2017-r2-p2-s3": {
    "clauses": [
      "主句：she saw that …",
      "宾语从句：phones became a source of tension",
      "介词短语：During a separate observation（时间状语）"
    ],
    "verbs": [
      {
        "chunk": "saw",
        "gloss": "观察到、发现（形成判断）",
        "dir": "flat"
      },
      {
        "chunk": "became",
        "gloss": "变成（状态变化）",
        "dir": "flat"
      },
      {
        "chunk": "a separate observation",
        "gloss": "另作一次观察（observe 名词化）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "During",
        "judge": "钉范围：把结论限定在这次独立观察之内"
      },
      {
        "word": "separate",
        "judge": "递进：强调与前一个实验相互独立，另成一证"
      }
    ],
    "reading": "手机 对 家庭氛围 造成紧张，方向反（把压力带进家庭）",
    "predict": "若出题，正确项必是“手机成为家庭紧张源”方向",
    "gist10": "手机成了家庭紧张源",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "手机缓解了家庭中的紧张气氛",
        "by": "a source of tension"
      },
      {
        "type": "无中生有",
        "text": "观察发现父母常为孩子用手机争吵",
        "by": "became a source of tension（只说紧张，未提争吵）"
      },
      {
        "type": "答非所问",
        "text": "该观察统计了亲子互动的具体次数",
        "by": "a separate observation（此处是场景观察，数字在上句）"
      }
    ]
  },
  "y2017-r2-p2-s4": {
    "clauses": [
      "主句一：Parents would be looking at their emails",
      "对比分句：while the children would be making excited bids",
      "介词短语：for their attention（修饰 bids）"
    ],
    "verbs": [
      {
        "chunk": "would be looking at",
        "gloss": "一直在看（持续动作）",
        "dir": "flat"
      },
      {
        "chunk": "would be making",
        "gloss": "不断做出、发出（持续动作）",
        "dir": "out"
      },
      {
        "chunk": "bids for attention",
        "gloss": "索求关注（bid 名词化为“争取”）",
        "dir": "out"
      },
      {
        "chunk": "excited",
        "gloss": "兴奋的、急切的（状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "while",
        "judge": "比较基准：父母与孩子两个画面并置对照"
      }
    ],
    "reading": "父母 对 孩子 持续分心（看邮件），方向反（注意力外流）",
    "predict": "若出题，正确项必是“父母分心、孩子求关注”方向",
    "gist10": "父母看邮件孩子求关注",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "孩子对父母邮件里的内容很感兴趣",
        "by": "making excited bids for their attention（求的是关注）"
      },
      {
        "type": "偷换概念",
        "text": "父母在看孩子发来的邮件",
        "by": "their emails（指父母自己的邮件）"
      },
      {
        "type": "过度推断",
        "text": "这一场景说明父母不爱自己的孩子",
        "by": "would be looking（只是行为描写，未及情感判断）"
      }
    ]
  },
  "y2017-r2-p3-s1": {
    "clauses": [
      "主句一：Infants are wired …",
      "非谓语（不定式）：to look at parents’ faces（补足说明）",
      "非谓语（不定式）：to try to understand their world（目的）",
      "条件状语从句：if those faces are blank and unresponsive",
      "省略的时间从句：when absorbed in a device",
      "主句二：it can be extremely disconcerting"
    ],
    "verbs": [
      {
        "chunk": "are wired",
        "gloss": "天生被设定（生理设定）",
        "dir": "flat"
      },
      {
        "chunk": "to look at",
        "gloss": "看、注视（把视线投出去）",
        "dir": "out"
      },
      {
        "chunk": "to try to understand",
        "gloss": "试图理解（把信息收进来）",
        "dir": "in"
      },
      {
        "chunk": "are blank and unresponsive",
        "gloss": "毫无表情、不予回应（状态）",
        "dir": "flat"
      },
      {
        "chunk": "absorbed in",
        "gloss": "沉浸在（注意力被吸进去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "if",
        "judge": "钉范围：把“不安”限定在父母面无表情这一条件下"
      },
      {
        "word": "as",
        "judge": "比较基准：与“经常如此”的常态相比，强调普遍性"
      },
      {
        "word": "when",
        "judge": "钉范围：把面无表情的成因限定在“沉浸于设备”之时"
      }
    ],
    "reading": "父母的无表情 对 婴儿 造成不安，方向反（回应被抽走）",
    "predict": "若出题，正确项必是“父母沉浸设备让孩子不安”方向",
    "gist10": "父母无表情令婴儿不安",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "婴儿对父母的表情变化并不敏感",
        "by": "it can be extremely disconcerting"
      },
      {
        "type": "偷换概念",
        "text": "婴儿想看的是父母手里的设备",
        "by": "look at parents’ faces"
      },
      {
        "type": "过度推断",
        "text": "父母看一眼手机就会伤害孩子",
        "by": "as they often are when absorbed（讲常见情形，非一次即伤害）"
      }
    ]
  },
  "y2017-r2-p3-s2": {
    "clauses": [
      "第一句主句：Radesky cites the “still face experiment”",
      "非谓语（过去分词）：devised by … Ed Tronick（修饰 experiment）",
      "第二句主句：a mother is asked to interact …",
      "非谓语（不定式）：to interact with her child（主语补足语）",
      "非谓语（动名词）：putting on … and not giving …（before 的宾语）",
      "结果分句 + 时间从句：The child becomes distressed as she tries to capture …"
    ],
    "verbs": [
      {
        "chunk": "cites",
        "gloss": "引用（把实验作为证据拿出来）",
        "dir": "out"
      },
      {
        "chunk": "devised",
        "gloss": "设计出（把实验方案做出来）",
        "dir": "out"
      },
      {
        "chunk": "is asked",
        "gloss": "被要求（受实验程序约束）",
        "dir": "in"
      },
      {
        "chunk": "to interact",
        "gloss": "互动（把回应给出去）",
        "dir": "out"
      },
      {
        "chunk": "not giving",
        "gloss": "不再给予（把反馈收回）",
        "dir": "in"
      },
      {
        "chunk": "becomes",
        "gloss": "变得（状态变化）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "before",
        "judge": "钉范围：先正常互动、后变脸，顺序不可颠倒"
      },
      {
        "word": "as",
        "judge": "比较基准：痛苦程度随“想抓住注意”的努力同步上升"
      },
      {
        "word": "In it",
        "judge": "钉范围：把描述锁定在该实验内部"
      }
    ],
    "reading": "母亲 对 孩子 撤回表情反馈，方向反（把回应收回，孩子痛苦加剧）",
    "predict": "若出题，正确项必是“父母无回应会让孩子痛苦”方向",
    "gist10": "母亲无回应孩子痛苦",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "孩子对母亲的静止脸毫无反应",
        "by": "becomes increasingly distressed"
      },
      {
        "type": "答非所问",
        "text": "实验证明母亲的言语指令最重要",
        "by": "visual social feedback（强调的是视觉反馈）"
      },
      {
        "type": "过度推断",
        "text": "一次不回应就会造成长期心理损伤",
        "by": "increasingly distressed（描述当下反应，未及长期）"
      }
    ]
  },
  "y2017-r2-p3-s3": {
    "clauses": [
      "引语主句：Parents don’t have to be exquisitely present",
      "转折分句：but there needs to be a balance",
      "并列分句：and parents need to be responsive and sensitive …",
      "非谓语（不定式）：to be a balance / to be responsive and sensitive（作 need 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "don’t have to be",
        "gloss": "不必做到（免除这项义务）",
        "dir": "out"
      },
      {
        "chunk": "needs to be",
        "gloss": "需要有（提出必要条件）",
        "dir": "in"
      },
      {
        "chunk": "need to be responsive",
        "gloss": "需要做到敏感回应（对自身加约束）",
        "dir": "in"
      },
      {
        "chunk": "says",
        "gloss": "说（引述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：“不必时刻完美”是让步，标准落在 but 之后"
      },
      {
        "word": "at all times",
        "judge": "钉范围：把“不必”锁在全时段这一极端要求上"
      },
      {
        "word": "or",
        "judge": "钉范围：言语或非言语，任一种表达都算"
      }
    ],
    "reading": "父母 对 孩子 需保持平衡并及时回应，方向正（注意力收向孩子）",
    "predict": "若出题，正确项必是“父母需回应孩子情感需求”方向",
    "gist10": "父母需平衡并回应孩子",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "父母必须时刻做到无微不至地在场",
        "by": "don’t have to be … at all times"
      },
      {
        "type": "偷换概念",
        "text": "父母只需照顾孩子的言语需求",
        "by": "verbal or nonverbal（两类都算）"
      },
      {
        "type": "过度推断",
        "text": "父母稍有疏忽就会损害孩子的情感发展",
        "by": "don’t have to be … at all times（明确允许不完美）"
      }
    ]
  },
  "y2017-r2-p4-s1": {
    "clauses": [
      "主句：Tronick himself is concerned that …",
      "宾语从句：the worries are born out of an ideology",
      "定语从句：that demands that parents should always be interacting",
      "定语从句 + 条件从句：that says if you’re failing … you are neglecting them",
      "非谓语（不定式）：to expose your child to 30,000 words（failing 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "is concerned",
        "gloss": "担忧（把注意力压在风险上）",
        "dir": "in"
      },
      {
        "chunk": "are born out of",
        "gloss": "源自、产生于（从某处生出）",
        "dir": "out"
      },
      {
        "chunk": "demands",
        "gloss": "要求（对人下命令、施压）",
        "dir": "in"
      },
      {
        "chunk": "should be interacting",
        "gloss": "应当一直互动（把回应持续给出）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "宣称（观念的主张）",
        "dir": "flat"
      },
      {
        "chunk": "are neglecting",
        "gloss": "忽视（把孩子搁在一边）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "On the other hand",
        "judge": "取前舍后：与上段立场对照，重心转到 Tronick 的质疑"
      },
      {
        "word": "always",
        "judge": "钉范围：把要求推到“时刻都要”的极端"
      },
      {
        "word": "if",
        "judge": "钉范围：把“忽视”的判定挂在词汇量这一条件上"
      }
    ],
    "reading": "Tronick 对 “屏幕担忧” 溯源到一种压迫性观念，方向反（把批判转向担忧者本身）",
    "predict": "若出题，正确项必是“这种担忧源于苛求父母的意识形态”方向",
    "gist10": "忧屏风源于压迫观念",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Tronick 认为家长对屏幕的担忧完全合理",
        "by": "is concerned that … are born out of an oppressive ideology"
      },
      {
        "type": "偷换概念",
        "text": "这种意识形态要求父母逐个教孩子 3 万个单词",
        "by": "expose your child to 30,000 words（是让孩子接触语言，非逐个教词）"
      },
      {
        "type": "过度推断",
        "text": "Tronick 认为屏幕对儿童没有任何影响",
        "by": "the worries … are born out of（质疑的是担忧来源，未否认影响）"
      }
    ]
  },
  "y2017-r2-p4-s2": {
    "clauses": [
      "主句：Tronick believes that …",
      "宾语从句：just because … doesn’t mean …（because 从句作主语）",
      "宾语从句：there’s no value to it",
      "条件状语从句：if it gives parents time …",
      "非谓语（不定式）：to have a shower, do housework or have a break（修饰 time）"
    ],
    "verbs": [
      {
        "chunk": "believes",
        "gloss": "认为（作出判断）",
        "dir": "flat"
      },
      {
        "chunk": "isn’t learning",
        "gloss": "没有学到（输入未进）",
        "dir": "in"
      },
      {
        "chunk": "doesn’t mean",
        "gloss": "并不意味着（否定推论）",
        "dir": "flat"
      },
      {
        "chunk": "gives",
        "gloss": "给予（把时间腾给父母）",
        "dir": "out"
      },
      {
        "chunk": "have a break",
        "gloss": "得以休息（把自由留给自己）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "just because",
        "judge": "让步只取主句：仅凭“学不到”推不出“无价值”，重心在 doesn’t mean"
      },
      {
        "word": "particularly if",
        "judge": "钉范围：把“有价值”锁定在能给父母腾时间的情形"
      },
      {
        "word": "or",
        "judge": "钉范围：洗澡、家务、休息，任一种都算"
      }
    ],
    "reading": "屏幕 对 父母 让出时间与喘息，方向正（把时间给出去）",
    "predict": "若出题，正确项必是“屏幕可给父母腾出时间”方向",
    "gist10": "屏幕能给父母腾时间",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "孩子学不到东西就说明屏幕毫无价值",
        "by": "doesn’t mean there’s no value"
      },
      {
        "type": "偷换概念",
        "text": "屏幕的价值在于能教孩子洗澡做家务",
        "by": "gives parents time to …（受益者是父母）"
      },
      {
        "type": "过度推断",
        "text": "Tronick 主张让孩子多玩屏幕",
        "by": "particularly if it gives parents time（只是有限辩护，未提倡）"
      }
    ]
  },
  "y2017-r2-p4-s3": {
    "clauses": [
      "主句：Parents can get a lot",
      "插入语：he says",
      "介词短语：out of using their devices（来源状语）",
      "非谓语（动名词）：using their devices（out of 的宾语）",
      "非谓语（不定式）：to speak to a friend or get some work out of the way（目的）"
    ],
    "verbs": [
      {
        "chunk": "says",
        "gloss": "说（引述）",
        "dir": "flat"
      },
      {
        "chunk": "can get",
        "gloss": "能得到（把好处拿到手）",
        "dir": "in"
      },
      {
        "chunk": "using",
        "gloss": "使用（把设备用起来）",
        "dir": "flat"
      },
      {
        "chunk": "to speak",
        "gloss": "交谈（把话递出去）",
        "dir": "out"
      },
      {
        "chunk": "get … out of the way",
        "gloss": "处理掉（把事清出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "钉范围：聊天与处理工作，两种用途任选其一"
      },
      {
        "word": "out of",
        "judge": "钉范围：明确好处来自“使用设备”这一来源"
      }
    ],
    "reading": "父母 对 设备 借其处理社交与杂务，方向正（把便利收进来）",
    "predict": "若出题，正确项必是“设备能让父母兼顾社交与杂务”方向",
    "gist10": "设备帮父母腾手办事",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "使用设备只会加重父母的负担",
        "by": "can get a lot out of"
      },
      {
        "type": "偷换概念",
        "text": "孩子能从父母的设备中获益",
        "by": "Parents … can get（受益者是父母）"
      },
      {
        "type": "无中生有",
        "text": "设备能替父母完成全部家务",
        "by": "get some work out of the way（只是处理掉一部分）"
      }
    ]
  },
  "y2017-r2-p4-s4": {
    "clauses": [
      "主句：This can make them feel happier",
      "非限制性定语从句：which lets them be more available …",
      "非谓语（不带 to 的不定式）：feel happier（宾补）",
      "非谓语（不带 to 的不定式）：be more available（宾补）"
    ],
    "verbs": [
      {
        "chunk": "can make",
        "gloss": "使得（造成某种状态）",
        "dir": "flat"
      },
      {
        "chunk": "feel",
        "gloss": "感到（状态）",
        "dir": "flat"
      },
      {
        "chunk": "lets",
        "gloss": "让、使能够（放行给出空间）",
        "dir": "out"
      },
      {
        "chunk": "be available",
        "gloss": "有空、能顾及（把时间留给孩子）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "which",
        "judge": "递进：把“更快乐”顺势推成“更能顾及孩子”"
      },
      {
        "word": "the rest of the time",
        "judge": "钉范围：只在其余时间，不含用设备那段"
      }
    ],
    "reading": "好心情 对 亲子相处 产生正向回馈，方向正（把耐心给到孩子）",
    "predict": "若出题，正确项必是“父母心情改善后更能顾及孩子”方向",
    "gist10": "心情好更顾得上孩子",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "用设备会让父母对孩子更没耐心",
        "by": "lets them be more available"
      },
      {
        "type": "偷换概念",
        "text": "孩子因此获得了更多屏幕时间",
        "by": "them … their child（受益的是父母与相处质量）"
      },
      {
        "type": "过度推断",
        "text": "只要父母心情好，亲子问题就全部解决",
        "by": "more available（只是更有可能顾及，非彻底解决）"
      }
    ]
  }
};

window.KAOYAN_VERB_2017.reading3 = {
  "y2017-r3-p1-s1": {
    "clauses": [
      "主句：widespread social pressure often causes students to overlook the possibility",
      "非谓语（不定式）：to immediately go to college（后置修饰 pressure）",
      "非谓语（不定式）：to completely overlook the possibility（作 causes 的宾补）",
      "非谓语（动名词）：taking a gap year（作 of 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "causes … to overlook",
        "gloss": "迫使学生忽视（把压力外推到学生身上）",
        "dir": "out"
      },
      {
        "chunk": "go to college",
        "gloss": "上大学（进入升学轨道）",
        "dir": "in"
      },
      {
        "chunk": "overlook",
        "gloss": "忽视（把这条路径排除出视野）",
        "dir": "out"
      },
      {
        "chunk": "taking a gap year",
        "gloss": "抽出一年的时间",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "in conjunction with",
        "judge": "递进：压力与期望叠加，动因浓度加码"
      },
      {
        "word": "often",
        "judge": "钉范围：限定为常态倾向，不是每次都发生"
      },
      {
        "word": "immediately",
        "judge": "钉范围：把时间窗口压到“立刻”，排除延迟入学的选项"
      }
    ],
    "reading": "社会压力与高期望 对 学生 施压，把他们的视野从“休学一年”推向“立刻入学”，方向往外（压力外推、可能性被排除）",
    "predict": "若出题，正确项必是“社会氛围逼得学生不敢休间隔年”方向",
    "gist10": "社会压力逼人直上大学",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "社会压力鼓励学生休一年再上学",
        "by": "overlook the possibility of taking a gap year（是被忽视，不是被鼓励）"
      },
      {
        "type": "偷换概念",
        "text": "是学生自己主动放弃了间隔年",
        "by": "social pressure … causes students（施动者是外部压力）"
      },
      {
        "type": "过度推断",
        "text": "所有学生因此都不再休间隔年",
        "by": "often causes（只是常常，非全部）"
      }
    ]
  },
  "y2017-r3-p1-s2": {
    "clauses": [
      "主句：it seems silly to stay back a year",
      "条件状语从句：if everyone you know is going to college in the fall",
      "定语从句（省略关系词）：(whom) you know（修饰 everyone）",
      "非谓语（不定式）：to stay back a year（真正主语）"
    ],
    "verbs": [
      {
        "chunk": "is going to college",
        "gloss": "去上大学（进入统一轨道）",
        "dir": "in"
      },
      {
        "chunk": "stay back a year",
        "gloss": "留一级、推后一年（停在原地）",
        "dir": "in"
      },
      {
        "chunk": "seems",
        "gloss": "显得（主观判断）",
        "dir": "flat"
      },
      {
        "chunk": "know",
        "gloss": "认识（认知范围）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "After all",
        "judge": "递进：为上一句的断言补一条更硬的理由"
      },
      {
        "word": "if",
        "judge": "钉范围：只在“你认识的人都升学”这个前提下成立"
      }
    ],
    "reading": "同龄人集体升学 对 个人选择 形成参照压力，方向往里收（把学生拉回统一轨道）",
    "predict": "若出题，正确项必是“与同龄人不同会显得奇怪”方向",
    "gist10": "同龄人都升学故显傻",
    "traps": [
      {
        "type": "偷换概念",
        "text": "大学的秋季课程安排不合理",
        "by": "is going to college in the fall（fall 只是入学时间）"
      },
      {
        "type": "无中生有",
        "text": "休间隔年的学生成绩更差",
        "by": "seems silly（只讲旁人观感，未提成绩）"
      },
      {
        "type": "以偏概全",
        "text": "所有年轻人都必须上大学",
        "by": "everyone you know（只限“你认识的人”这个小范围）"
      }
    ]
  },
  "y2017-r3-p1-s3": {
    "clauses": [
      "主句：it doesn’t feel natural to spend a year doing something",
      "介词短语 + 动名词：after going to school（时间状语）",
      "非谓语（不定式）：to spend a year（真正主语）",
      "非谓语（现在分词）：doing something（spend 的搭配成分）",
      "定语从句：that isn’t academic（修饰 something）"
    ],
    "verbs": [
      {
        "chunk": "going to school",
        "gloss": "上学（长期待在学校里）",
        "dir": "in"
      },
      {
        "chunk": "feel",
        "gloss": "感觉（主观判定）",
        "dir": "flat"
      },
      {
        "chunk": "spend a year",
        "gloss": "花掉一年（把时间投出去）",
        "dir": "out"
      },
      {
        "chunk": "doing",
        "gloss": "做（从事某事）",
        "dir": "flat"
      },
      {
        "chunk": "isn’t",
        "gloss": "不是（否定归类）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：在前句理由上再加一条"
      },
      {
        "word": "after",
        "judge": "钉范围：只在“读了 12 年书”之后才成立"
      }
    ],
    "reading": "十二年的在校惯性 对 学生 形成心理拉力，方向往里收（把人留在熟悉的轨道内）",
    "predict": "若出题，正确项必是“长期在校让人觉得休学不正常”方向",
    "gist10": "读十二年书难接受休学",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为休学一年很自然",
        "by": "doesn’t feel natural（是否定判断）"
      },
      {
        "type": "偷换概念",
        "text": "学生不愿意花时间学习",
        "by": "something that isn’t academic（是非学业的事，不是学习）"
      },
      {
        "type": "过度推断",
        "text": "所有学生因此都拒绝休学",
        "by": "doesn’t feel natural（只讲感受倾向，未说行动）"
      }
    ]
  },
  "y2017-r3-p2-s1": {
    "clauses": [
      "让步状语从句：while this may be true",
      "主句：it is not a good enough reason",
      "非谓语（不定式）：to condemn gap years（后置修饰 reason）"
    ],
    "verbs": [
      {
        "chunk": "may be",
        "gloss": "或许是（留有余地的判定）",
        "dir": "flat"
      },
      {
        "chunk": "is not",
        "gloss": "不是（否定判定）",
        "dir": "flat"
      },
      {
        "chunk": "condemn",
        "gloss": "谴责（把间隔年推出可接受范围）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前句现象是铺垫，重心落在“不构成理由”"
      },
      {
        "word": "while",
        "judge": "让步只取主句：从句承认现象，主句才是否定立场"
      }
    ],
    "reading": "作者 对“谴责间隔年” 予以顶回，方向反（否定这一推论成立）",
    "predict": "若出题，正确项必是“这些现象不足以否定间隔年”方向",
    "gist10": "现象成立不等于该谴责",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认同应当谴责间隔年",
        "by": "not a good enough reason（是否定理由充分性）"
      },
      {
        "type": "偷换概念",
        "text": "作者否认同伴压力的存在",
        "by": "while this may be true（明确承认现象成立）"
      },
      {
        "type": "过度推断",
        "text": "作者认为间隔年毫无缺点",
        "by": "not a good enough reason（只说理由不足，未说全无问题）"
      }
    ]
  },
  "y2017-r3-p2-s2": {
    "clauses": [
      "主句：There is always a constant fear",
      "非谓语（动名词）：falling behind everyone else（作 of 的宾语）",
      "让步状语从句（虚拟）：whether that be toward graduate school, medical school or a lucrative career"
    ],
    "verbs": [
      {
        "chunk": "There’s",
        "gloss": "存在（状态判断）",
        "dir": "flat"
      },
      {
        "chunk": "falling behind",
        "gloss": "掉队（被甩到队伍后面）",
        "dir": "out"
      },
      {
        "chunk": "perpetuated",
        "gloss": "延续（把这场竞赛一代代传下去）",
        "dir": "out"
      },
      {
        "chunk": "be toward",
        "gloss": "指向（去向判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "whether … or",
        "judge": "让步只取主句：三种去向都让路，恐惧不变"
      },
      {
        "word": "always",
        "judge": "钉范围：把这种恐惧限定为长期常态"
      }
    ],
    "reading": "社会 对 年轻人 持续加码竞赛压力，方向往外（把竞争焦虑推给每个个体）",
    "predict": "若出题，正确项必是“无论去向如何都怕掉队”方向",
    "gist10": "人人都怕在竞赛中掉队",
    "traps": [
      {
        "type": "以偏概全",
        "text": "只有想读研的人才有这种恐惧",
        "by": "whether that be toward graduate school, medical school or a lucrative career（三种去向全含）"
      },
      {
        "type": "偷换概念",
        "text": "恐惧源于个人能力不足",
        "by": "socially perpetuated（是社会延续的竞赛，不是个人问题）"
      },
      {
        "type": "无中生有",
        "text": "这场竞赛有明确的终点与赢家",
        "by": "“race to the finish line” 加引号（比喻说法，未定义终点）"
      }
    ]
  },
  "y2017-r3-p2-s3": {
    "clauses": [
      "主句一：a gap year does not hinder the success",
      "让步状语（介词短语）：despite common misconceptions",
      "主句二：it probably enhances it"
    ],
    "verbs": [
      {
        "chunk": "does not hinder",
        "gloss": "不构成阻碍（否定往回拉）",
        "dir": "flat"
      },
      {
        "chunk": "enhances",
        "gloss": "提升、加厚（把学业成效做大）",
        "dir": "in"
      },
      {
        "chunk": "is (does)",
        "gloss": "助动词，仅构成否定",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前文顾虑让路，重心在“不成立”"
      },
      {
        "word": "despite",
        "judge": "让步只取主句：误解再多，也不改主句判断"
      },
      {
        "word": "in fact",
        "judge": "递进：由“不妨碍”加码到“反而促进”"
      }
    ],
    "reading": "间隔年 对 学业 不减反增，方向往里收（把学业成效做厚）",
    "predict": "若出题，正确项必是“间隔年不妨碍甚至促进学业”方向",
    "gist10": "间隔年不碍学业反助",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "间隔年会拖累学业成绩",
        "by": "does not hinder … probably enhances"
      },
      {
        "type": "以偏概全",
        "text": "人人都应该休间隔年",
        "by": "probably enhances（只是很可能，非对所有人）"
      },
      {
        "type": "无中生有",
        "text": "间隔年能提高毕业后的收入",
        "by": "the success of academic pursuits（只谈学业，未谈收入）"
      }
    ]
  },
  "y2017-r3-p3-s1": {
    "clauses": [
      "主句：Studies show that …",
      "宾语从句：students are better prepared and perform better",
      "定语从句：who take a gap year（修饰 students）",
      "定语从句：who do not（修饰 those，后省略 take a gap year）"
    ],
    "verbs": [
      {
        "chunk": "show",
        "gloss": "显示（把证据摆出来）",
        "dir": "out"
      },
      {
        "chunk": "take a gap year",
        "gloss": "休一年（从升学轨道抽出）",
        "dir": "out"
      },
      {
        "chunk": "are prepared",
        "gloss": "有准备（提前备好能力）",
        "dir": "in"
      },
      {
        "chunk": "perform",
        "gloss": "表现（状态描述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "than",
        "judge": "比较基准：与“没休间隔年的人”对比"
      },
      {
        "word": "generally",
        "judge": "钉范围：限定为总体倾向，非人人如此"
      }
    ],
    "reading": "间隔年 对 学生 提前储备能力，方向往里收（准备更足、成绩更好）",
    "predict": "若出题，正确项必是“休间隔年的学生大学表现更优”方向",
    "gist10": "间隔年学生大学更好",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "休间隔年使学生在大学更吃力",
        "by": "better prepared for and perform better"
      },
      {
        "type": "偷换概念",
        "text": "研究比较的是美澳两国大学的质量",
        "by": "Studies from the United States and Australia（是研究来源，不是比较对象）"
      },
      {
        "type": "过度推断",
        "text": "休间隔年就一定能拿高分",
        "by": "generally（总体倾向，非必然）"
      }
    ]
  },
  "y2017-r3-p3-s2": {
    "clauses": [
      "主句：a gap year pushes them ahead",
      "非谓语（动名词）：pulling students back（rather than 的宾语）",
      "非谓语（动名词）：preparing them（by 的宾语）",
      "定语从句：that first-year students often struggle with the most"
    ],
    "verbs": [
      {
        "chunk": "pulling back",
        "gloss": "往回拉、拖住",
        "dir": "in"
      },
      {
        "chunk": "pushes ahead",
        "gloss": "推向前（把人往前送）",
        "dir": "out"
      },
      {
        "chunk": "preparing",
        "gloss": "使做好准备（把能力备进去）",
        "dir": "in"
      },
      {
        "chunk": "struggle with",
        "gloss": "难以应付（状态描述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Rather than",
        "judge": "取前舍后：舍“往回拉”，取“往前推”"
      },
      {
        "word": "by",
        "judge": "钉范围：把“推向前”限定在“做准备”这一手段上"
      }
    ],
    "reading": "间隔年 对 学生 由“往回拉”改为“往前推”，方向往外（把人推向独立）",
    "predict": "若出题，正确项必是“间隔年助推而非拖累新生”方向",
    "gist10": "间隔年推人向前不拖后",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "间隔年让学生落后于同龄人",
        "by": "Rather than pulling students back … pushes them ahead"
      },
      {
        "type": "偷换概念",
        "text": "间隔年帮学生逃避责任",
        "by": "preparing them for … new responsibilities（是准备承担责任）"
      },
      {
        "type": "答非所问",
        "text": "间隔年能提高大学录取率",
        "by": "pushes them ahead（讲入学后的适应，不是录取）"
      }
    ]
  },
  "y2017-r3-p3-s3": {
    "clauses": [
      "主句：Gap year experiences can lessen the blow",
      "状语从句（固定句型）：when it comes to …",
      "非谓语（动名词）：adjusting to college / being thrown into a brand new environment",
      "非谓语（现在分词）：making it easier to focus on …（结果状语）"
    ],
    "verbs": [
      {
        "chunk": "lessen",
        "gloss": "减轻（把冲击压下去）",
        "dir": "in"
      },
      {
        "chunk": "comes to",
        "gloss": "涉及（就……而言）",
        "dir": "flat"
      },
      {
        "chunk": "adjusting to",
        "gloss": "适应（向新环境靠拢）",
        "dir": "in"
      },
      {
        "chunk": "being thrown into",
        "gloss": "被丢进（被动推入新环境）",
        "dir": "in"
      },
      {
        "chunk": "making",
        "gloss": "使得（产生结果）",
        "dir": "out"
      },
      {
        "chunk": "focus on",
        "gloss": "专注于（把注意力收拢）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "when it comes to",
        "judge": "钉范围：把作用限定在“适应”这件事上"
      },
      {
        "word": "rather than",
        "judge": "取前舍后：要的是专注学业，不要适应失误"
      }
    ],
    "reading": "间隔年经历 对 新生 缓冲环境冲击，方向往里收（把人稳稳安进新环境）",
    "predict": "若出题，正确项必是“间隔年有助新生适应、少犯错”方向",
    "gist10": "间隔年缓冲适应冲击",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "间隔年加重新生的适应困难",
        "by": "lessen the blow"
      },
      {
        "type": "字面含义",
        "text": "间隔年会让人在学业上出错",
        "by": "making it easier to focus on academics（是更容易专注，不是出错）"
      },
      {
        "type": "偷换概念",
        "text": "间隔年帮学生避开全新环境",
        "by": "being thrown into a brand new environment（仍要被丢进去，只是减轻冲击）"
      }
    ]
  },
  "y2017-r3-p4-s1": {
    "clauses": [
      "条件状语从句：if you are not convinced of the inherent value",
      "主句（祈使句）：consider its financial impact",
      "非谓语（动名词）：taking a year off（in 的宾语）",
      "非谓语（不定式）：to explore interests（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "are not convinced",
        "gloss": "尚未认可（价值没被接受进来）",
        "dir": "in"
      },
      {
        "chunk": "taking a year off",
        "gloss": "休一年（从轨道中抽出）",
        "dir": "out"
      },
      {
        "chunk": "explore",
        "gloss": "探索（往外拓展）",
        "dir": "out"
      },
      {
        "chunk": "consider",
        "gloss": "考虑（把因素纳入权衡）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "If … then",
        "judge": "钉范围：把劝说限定在“还没被说服”的读者身上"
      },
      {
        "word": "then",
        "judge": "递进：承接条件，把话题推进到经济层面"
      }
    ],
    "reading": "作者 对 读者 换一个角度算账，方向往外（把话题推向经济成本）",
    "predict": "若出题，正确项必是“间隔年还影响日后学业的经济成本”方向",
    "gist10": "不信价值就算经济账",
    "traps": [
      {
        "type": "答非所问",
        "text": "间隔年能直接提高未来收入",
        "by": "financial impact on future academic choices（谈学业选择的成本，不是收入）"
      },
      {
        "type": "正反颠倒",
        "text": "作者认为间隔年毫无价值",
        "by": "If you’re not convinced … then consider（是退一步说服，不是否定）"
      },
      {
        "type": "偷换概念",
        "text": "经济影响指的是旅行开销",
        "by": "on future academic choices（限定在学业选择上）"
      }
    ]
  },
  "y2017-r3-p4-s2": {
    "clauses": [
      "主句：nearly 80 percent of college students end up changing their majors",
      "非谓语（动名词）：changing their majors（end up 的宾语）",
      "介词短语：According to …（信息来源状语）"
    ],
    "verbs": [
      {
        "chunk": "According to",
        "gloss": "依据（把数据来源摆出来）",
        "dir": "flat"
      },
      {
        "chunk": "end up",
        "gloss": "最终落到（结果状态）",
        "dir": "flat"
      },
      {
        "chunk": "changing their majors",
        "gloss": "把原专业换掉、换进新专业",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "nearly",
        "judge": "钉范围：接近八成但未到八成"
      },
      {
        "word": "at least once",
        "judge": "钉范围：只保证下限，可能更多次"
      }
    ],
    "reading": "统计数据 对 大学生 揭示换专业之普遍，方向中性（描述既成事实）",
    "predict": "若出题，正确项必是“换专业比例极高”方向",
    "gist10": "八成学生至少换次专业",
    "traps": [
      {
        "type": "过度推断",
        "text": "所有学生最终都会换专业",
        "by": "nearly 80 percent（近八成，非全部）"
      },
      {
        "type": "偷换概念",
        "text": "学生换的是就读的大学",
        "by": "changing their majors（换的是专业）"
      },
      {
        "type": "无中生有",
        "text": "换专业的学生成绩更差",
        "by": "at least once（只统计次数，未提成绩）"
      }
    ]
  },
  "y2017-r3-p4-s3": {
    "clauses": [
      "主句：This isn’t surprising",
      "非谓语（现在分词）：considering …（原因状语）",
      "宾语从句：the curriculum leaves students with a poor understanding",
      "定语从句：that await them in college"
    ],
    "verbs": [
      {
        "chunk": "isn’t",
        "gloss": "不是（否定判定）",
        "dir": "flat"
      },
      {
        "chunk": "considering",
        "gloss": "考虑到（把原因纳入判断）",
        "dir": "in"
      },
      {
        "chunk": "leaves students with",
        "gloss": "使学生落到（某种认知状态）",
        "dir": "out"
      },
      {
        "chunk": "await",
        "gloss": "等待着（在前方存在）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "considering",
        "judge": "钉范围：把“不意外”限定在高中课程这个原因上"
      }
    ],
    "reading": "高中必修课程 对 学生 造成专业认知空白，方向往里收（把视野收窄）",
    "predict": "若出题，正确项必是“高中生对大学专业了解有限”方向",
    "gist10": "高中课程窄化专业视野",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "高中课程已把大学专业讲得很透",
        "by": "a poor understanding（了解甚少）"
      },
      {
        "type": "偷换概念",
        "text": "学生换专业是因为成绩不达标",
        "by": "leaves students with a poor understanding（原因是了解少，不是成绩）"
      },
      {
        "type": "无中生有",
        "text": "所有高中都取消了选修课",
        "by": "the basic mandatory high school curriculum（只说必修部分，未提选修）"
      }
    ]
  },
  "y2017-r3-p4-s4": {
    "clauses": [
      "主句：Many students find themselves + 宾补",
      "非谓语（现在分词）：listing one major（宾补之一）",
      "非谓语（现在分词）：switching to another（宾补之二）",
      "非谓语（动名词）：taking college classes（after 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "find",
        "gloss": "发现（认知判定）",
        "dir": "flat"
      },
      {
        "chunk": "listing one major",
        "gloss": "填报一个专业（把选项写出去）",
        "dir": "out"
      },
      {
        "chunk": "switching to another",
        "gloss": "转到另一个（换进来）",
        "dir": "in"
      },
      {
        "chunk": "taking college classes",
        "gloss": "修读大学课程（把课纳入）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：前填报让路，重心落在“后来换了”"
      },
      {
        "word": "after",
        "judge": "钉范围：限定换专业发生在上了大学课程之后"
      }
    ],
    "reading": "学生 对 专业选择 先填后换，方向往里收（把志愿改收成另一个专业）",
    "predict": "若出题，正确项必是“申请专业与实际所选常不一致”方向",
    "gist10": "申请填一个入学后换掉",
    "traps": [
      {
        "type": "偷换概念",
        "text": "学生在申请时就同时报了两个专业",
        "by": "listing one major … but switching to another（是一个换成一个）"
      },
      {
        "type": "正反颠倒",
        "text": "学生入学后坚持原来的专业",
        "by": "switching to another"
      },
      {
        "type": "以偏概全",
        "text": "所有学生都会换专业",
        "by": "Many students（许多，不是全部）"
      }
    ]
  },
  "y2017-r3-p4-s5": {
    "clauses": [
      "分句一：It is not necessarily a bad thing",
      "分句二：it can be costly to make up credits",
      "非谓语（现在分词）：depending on the school（条件状语）",
      "非谓语（动名词）：switching（after 的宾语）",
      "非谓语（不定式）：to make up credits（真正主语）"
    ],
    "verbs": [
      {
        "chunk": "is not",
        "gloss": "未必是（部分否定）",
        "dir": "flat"
      },
      {
        "chunk": "can be",
        "gloss": "可能是（保留可能性）",
        "dir": "flat"
      },
      {
        "chunk": "make up",
        "gloss": "补足（把缺的学分补进来）",
        "dir": "in"
      },
      {
        "chunk": "switching",
        "gloss": "转专业（换入另一专业）",
        "dir": "in"
      },
      {
        "chunk": "depending on",
        "gloss": "取决于（把条件交给学校）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：前半缓和，重心在“代价可能很高”"
      },
      {
        "word": "not necessarily",
        "judge": "钉范围：把断言收窄为部分否定"
      },
      {
        "word": "depending on the school",
        "judge": "钉范围：成本高低以学校为条件"
      }
    ],
    "reading": "晚转专业 对 学生 追加补课成本，方向往里收（成本落到学生身上）",
    "predict": "若出题，正确项必是“转得太晚代价高、且因校而异”方向",
    "gist10": "晚转专业补学分代价高",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "转专业一定是件坏事",
        "by": "not necessarily a bad thing（部分否定）"
      },
      {
        "type": "过度推断",
        "text": "所有学校补学分都要多读一年",
        "by": "depending on the school（因校而异）"
      },
      {
        "type": "答非所问",
        "text": "转专业会影响奖学金申请",
        "by": "make up credits（谈的是补学分成本）"
      }
    ]
  },
  "y2017-r3-p4-s6": {
    "clauses": [
      "主句：you would have to complete an extra year",
      "条件状语从句（省略 if 的倒装）：were you to switch to the nursing school",
      "介词短语：At Boston College / for example / from another department"
    ],
    "verbs": [
      {
        "chunk": "would have to complete",
        "gloss": "不得不修完（被学制逼着多读一年）",
        "dir": "in"
      },
      {
        "chunk": "were to (switch)",
        "gloss": "若（表虚拟假设）",
        "dir": "flat"
      },
      {
        "chunk": "switch to",
        "gloss": "转进（护理学院）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "for example",
        "judge": "钉范围：把结论限定为波士顿学院这一例证"
      },
      {
        "word": "were you to",
        "judge": "钉范围：仅在“转去护理学院”这个假设下成立"
      }
    ],
    "reading": "学院学制 对 转专业学生 追加一年学业，方向往里收（把成本收进学生身上）",
    "predict": "若出题，正确项必是“晚转专业要多读一年”方向",
    "gist10": "晚转护理要多读一年",
    "traps": [
      {
        "type": "无中生有",
        "text": "波士顿学院禁止学生转专业",
        "by": "were you to switch（只是要付代价，不是禁止）"
      },
      {
        "type": "偷换概念",
        "text": "多读一年是因为学费上涨",
        "by": "complete an extra year（原因是学制要求，未提学费）"
      },
      {
        "type": "过度推断",
        "text": "所有学校转专业都要多读一年",
        "by": "At Boston College, for example（只是举一所学校为例）"
      }
    ]
  },
  "y2017-r3-p4-s7": {
    "clauses": [
      "主句：Taking a gap year can help prevent stress and save money",
      "非谓语（动名词）：Taking a gap year（主语）",
      "非谓语（不定式）：to figure things out（目的状语）",
      "非谓语（省略 to 的不定式）：(to) prevent stress / (to) save money（help 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "Taking a gap year",
        "gloss": "休一年（从轨道中抽出）",
        "dir": "out"
      },
      {
        "chunk": "figure out",
        "gloss": "想清楚（判断理清）",
        "dir": "flat"
      },
      {
        "chunk": "can help",
        "gloss": "有助于（提供助力）",
        "dir": "out"
      },
      {
        "chunk": "prevent",
        "gloss": "预防（把压力挡在外面）",
        "dir": "in"
      },
      {
        "chunk": "save",
        "gloss": "省下（把钱留住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：减压与省钱是同一方向的两种收益"
      },
      {
        "word": "later on",
        "judge": "钉范围：把收益限定在日后，而非当下"
      }
    ],
    "reading": "间隔年 对 学生 提前理清方向，方向往外（先付一年，换来日后减压省钱）",
    "predict": "若出题，正确项必是“间隔年能减压省钱”方向",
    "gist10": "先休一年可减压省钱",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "间隔年只会增加时间与经济成本",
        "by": "prevent stress and save money"
      },
      {
        "type": "过度推断",
        "text": "休间隔年就一定能选对专业",
        "by": "can help（只是有助于，非保证）"
      },
      {
        "type": "偷换概念",
        "text": "间隔年能直接提高学业成绩",
        "by": "prevent stress and save money（讲的是压力与花费）"
      }
    ]
  }
};

window.KAOYAN_VERB_2017.reading4 = {
  "y2017-r4-p1-s1": {
    "clauses": [
      "主句：the growing frequency of wildfires is a national concern",
      "让步状语从句（省略）：Though often viewed as a problem for western states",
      "引述分句（倒装）：says Professor Max Moritz",
      "非谓语（过去分词）：viewed as a problem（逻辑主语为 the frequency）"
    ],
    "verbs": [
      {
        "chunk": "is viewed as",
        "gloss": "被视为（贴标签）",
        "dir": "flat"
      },
      {
        "chunk": "is growing",
        "gloss": "不断攀升（频率往上走）",
        "dir": "flat"
      },
      {
        "chunk": "is a national concern",
        "gloss": "构成全国关切（把问题摊到全国层面）",
        "dir": "out"
      },
      {
        "chunk": "impact on federal tax dollars",
        "gloss": "冲击联邦税款（把钱耗出去）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "指出（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Though",
        "judge": "让步只取主句：西部问题只是让路，立场在主句的 national concern"
      },
      {
        "word": "because of",
        "judge": "钉范围：把“全国性”的依据钉死在对联邦税款的冲击上"
      },
      {
        "word": "for western states",
        "judge": "钉范围：只限旧印象的适用范围，不覆盖主句"
      }
    ],
    "reading": "野火频发 对 联邦税款 造成冲击，方向往外（把成本甩给全国财政），作者态度中性偏警示",
    "predict": "若出题，正确项必是“野火已升级为全国性财政问题”方向",
    "gist10": "野火升级为全国问题",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "野火只是西部各州的地方事务",
        "by": "a national concern（Though 已把这一旧印象让掉）"
      },
      {
        "type": "偷换概念",
        "text": "野火直接烧掉了联邦税收收入",
        "by": "impact on federal tax dollars（是冲击税款支出，不是烧掉税收）"
      },
      {
        "type": "无中生有",
        "text": "莫里茨主张削减消防预算",
        "by": "a specialist in fire ecology and management（只交代身份，未提主张）"
      }
    ]
  },
  "y2017-r4-p2-s1": {
    "clauses": [
      "主句：the US Forest Service spent more than half of its budget fighting fires",
      "非谓语（现在分词）：fighting fires（作 spent 的方式状语）",
      "定语从句（省略关系词）：it spent on such efforts 20 years ago",
      "破折号补充（无谓语）：nearly double the percentage"
    ],
    "verbs": [
      {
        "chunk": "spent",
        "gloss": "花掉（把预算推出去）",
        "dir": "out"
      },
      {
        "chunk": "fighting fires",
        "gloss": "扑救野火（把资源吸进灭火）",
        "dir": "in"
      },
      {
        "chunk": "spent on such efforts",
        "gloss": "投入同类工作（继续往外掏钱）",
        "dir": "out"
      },
      {
        "chunk": "nearly double",
        "gloss": "接近翻倍（量的变化）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In 2015",
        "judge": "钉范围：把数据锁在这一年"
      },
      {
        "word": "for the first time",
        "judge": "钉范围：强调此前从未如此"
      },
      {
        "word": "nearly double",
        "judge": "比较基准：与 20 年前的占比对照"
      }
    ],
    "reading": "林务局 对 年度预算 把一半以上投进扑火，方向往外（钱被火吸走），作者态度中性偏警示",
    "predict": "若出题，正确项必是“扑火占比创纪录、挤占其他开支”方向",
    "gist10": "过半预算用于扑火",
    "traps": [
      {
        "type": "偷换概念",
        "text": "55 亿美元的预算总额被削减",
        "by": "spent more than half of its $5.5 billion annual budget（说的是占比，不是总额缩水）"
      },
      {
        "type": "正反颠倒",
        "text": "扑火开支比 20 年前明显下降",
        "by": "nearly double"
      },
      {
        "type": "以偏概全",
        "text": "全部预算都用于扑火",
        "by": "more than half（过半，并非全部）"
      }
    ]
  },
  "y2017-r4-p2-s2": {
    "clauses": [
      "主句：fewer federal funds today are going towards the agency’s other work",
      "定语从句：that affect the lives of all Americans",
      "介词短语列举：such as forest conservation … and infrastructure upkeep（说明 other work）",
      "非谓语（现在分词）：going towards（与 are 构成进行时）"
    ],
    "verbs": [
      {
        "chunk": "fewer ... are going",
        "gloss": "流过去的钱变少（把经费抽走）",
        "dir": "out"
      },
      {
        "chunk": "are going towards",
        "gloss": "流向（把钱导向某处）",
        "dir": "out"
      },
      {
        "chunk": "affect",
        "gloss": "影响（及于全体国民）",
        "dir": "flat"
      },
      {
        "chunk": "infrastructure upkeep",
        "gloss": "维护基础设施（把钱收进长期保养）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In effect",
        "judge": "钉范围：把前面预算数字限定在“实际效果”这一层"
      },
      {
        "word": "such as",
        "judge": "钉范围：三项工作只是举例，不是全部职能"
      },
      {
        "word": "that",
        "judge": "钉范围：把受影响的“生活”限定为全体美国人的"
      }
    ],
    "reading": "预算结构 对 机构其他工作 抽走经费，方向往外（钱被扑火吸走），作者态度偏批评",
    "predict": "若出题，正确项必是“其他公共职能经费被挤压”方向",
    "gist10": "其他工作经费被挤压",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "联邦资金更多投向森林保护",
        "by": "fewer federal funds（是变少）"
      },
      {
        "type": "偷换概念",
        "text": "受影响的是林务局员工收入",
        "by": "the lives of all Americans（是全体国民的生活）"
      },
      {
        "type": "以偏概全",
        "text": "该机构只承担扑火一项职能",
        "by": "such as（后面三项只是举例）"
      }
    ]
  },
  "y2017-r4-p3-s1": {
    "clauses": [
      "主句：Another nationwide concern is whether …",
      "表语从句：public funds are going into construction",
      "介词短语：in fire-prone districts（修饰 construction）",
      "非谓语（现在分词）：going into（与 are 构成进行时）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定为关切）",
        "dir": "flat"
      },
      {
        "chunk": "are going into",
        "gloss": "流入（把钱投进去）",
        "dir": "in"
      },
      {
        "chunk": "construction",
        "gloss": "兴建（把公款变成建筑）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Another",
        "judge": "递进：在上段关切之上再加一桩"
      },
      {
        "word": "whether",
        "judge": "钉范围：只提出是否成立，不下结论"
      },
      {
        "word": "in fire-prone districts",
        "judge": "钉范围：把资金去向钉在易火区"
      }
    ],
    "reading": "公共资金 对 易火区建设 可能持续流入，方向往里（钱被投进高危地带），作者带质疑",
    "predict": "若出题，正确项必是“公共资金被投向易火区”这一质疑方向",
    "gist10": "公共资金流入易火区",
    "traps": [
      {
        "type": "无中生有",
        "text": "其他机构已停止资助易火区建设",
        "by": "whether（只是提出疑问，未下结论）"
      },
      {
        "type": "偷换概念",
        "text": "关切的是私人资本的投资",
        "by": "public funds from other agencies"
      },
      {
        "type": "过度推断",
        "text": "这些建筑必然被野火烧毁",
        "by": "fire-prone（只说易发火，不是必然被烧）"
      }
    ]
  },
  "y2017-r4-p3-s2": {
    "clauses": [
      "插入语从句：As Moritz puts it",
      "主句（疑问句）：how often are federal dollars building homes",
      "非谓语（现在分词）：building homes（与 are 构成进行时）",
      "定语从句：that are likely to be lost to a wildfire",
      "非谓语（不定式）：to be lost（be likely to do 结构）"
    ],
    "verbs": [
      {
        "chunk": "puts it",
        "gloss": "表述（给出说法）",
        "dir": "flat"
      },
      {
        "chunk": "are building",
        "gloss": "在建（把钱变成房子）",
        "dir": "out"
      },
      {
        "chunk": "are likely",
        "gloss": "很可能（可能性判断）",
        "dir": "flat"
      },
      {
        "chunk": "to be lost",
        "gloss": "被毁（房子被火夺走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "As",
        "judge": "比较基准：与莫里茨的原话对齐，不添新观点"
      },
      {
        "word": "how often",
        "judge": "钉范围：问的是频率，不是数量或金额"
      },
      {
        "word": "likely",
        "judge": "钉范围：只说很可能，不是必然"
      }
    ],
    "reading": "联邦资金 对 易火区住宅 持续投入，方向往外（把钱押在很可能被烧掉的房子上），作者质疑",
    "predict": "若出题，正确项必是“质疑公款投向高风险住宅”方向",
    "gist10": "质疑公款建高危住宅",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "莫里茨认为公款在易火区建房很合理",
        "by": "how often are federal dollars building homes that are likely to be lost"
      },
      {
        "type": "过度推断",
        "text": "这些住宅一定会被野火烧毁",
        "by": "likely（只说很可能）"
      },
      {
        "type": "字面含义",
        "text": "问的是联邦每年建了多少套房子",
        "by": "how often（问频率，不是数量）"
      }
    ]
  },
  "y2017-r4-p4-s1": {
    "clauses": [
      "主句：It is a huge problem",
      "引述分句：he says",
      "介词短语：from a public expenditure perspective / for the whole country（均为状语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定为问题）",
        "dir": "flat"
      },
      {
        "chunk": "already ... is",
        "gloss": "已然存在（时间上的既成）",
        "dir": "flat"
      },
      {
        "chunk": "public expenditure",
        "gloss": "公共支出（把钱花出去）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "说（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "from a ... perspective",
        "judge": "钉范围：把结论限定在公共支出这一视角"
      },
      {
        "word": "for the whole country",
        "judge": "钉范围：把影响范围钉在全国"
      },
      {
        "word": "already",
        "judge": "钉范围：时间上已然如此，不是预测"
      }
    ],
    "reading": "莫里茨 对 全国公共支出 判定为巨大问题，方向中性偏警示",
    "predict": "若出题，正确项必是“该问题已是全国性财政负担”方向",
    "gist10": "公款错配已是大问题",
    "traps": [
      {
        "type": "偷换概念",
        "text": "问题只存在于西部各州",
        "by": "for the whole country"
      },
      {
        "type": "无中生有",
        "text": "莫里茨提出了具体的预算调整方案",
        "by": "a huge problem（只判定问题，未给方案）"
      },
      {
        "type": "过度推断",
        "text": "问题已经无解",
        "by": "already（只说已存在，未说无法解决）"
      }
    ]
  },
  "y2017-r4-p4-s2": {
    "clauses": [
      "主句：We need to take a magnifying glass to that",
      "非谓语（不定式）：to take a magnifying glass to that（作 need 的宾语）",
      "介词短语：to that（take ... to 的介词宾语）"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（提出要求）",
        "dir": "flat"
      },
      {
        "chunk": "take ... to",
        "gloss": "拿放大镜去照（把注意力收窄）",
        "dir": "in"
      },
      {
        "chunk": "a magnifying glass",
        "gloss": "放大镜（把账目摊开放大）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "to that",
        "judge": "钉范围：把审视对象钉死在上文那笔公款用途上"
      }
    ],
    "reading": "说话人 对 公款用途 要求细查，方向往里（把注意力收紧到账目细节）",
    "predict": "若出题，正确项必是“应严格审查公款用途”方向",
    "gist10": "要求细查公款用途",
    "traps": [
      {
        "type": "字面含义",
        "text": "主张真的拿放大镜去看文件",
        "by": "take a magnifying glass to（比喻，意为仔细审查）"
      },
      {
        "type": "答非所问",
        "text": "主张给消防部门增加拨款",
        "by": "to that（对象是上文公款用途，不是加钱）"
      },
      {
        "type": "无中生有",
        "text": "已经查出公款被违规使用",
        "by": "need to（只是要求去查，无结论）"
      }
    ]
  },
  "y2017-r4-p4-s3": {
    "clauses": [
      "引语（疑问句）：is this OK（还原为 this is OK）",
      "祈使片段：Wait a minute（独立使用，无主语）",
      "填充成分：Like（无谓语，不作句子成分）"
    ],
    "verbs": [
      {
        "chunk": "Wait",
        "gloss": "且慢（把话头刹住）",
        "dir": "in"
      },
      {
        "chunk": "is ... OK",
        "gloss": "是否可行（判定）",
        "dir": "flat"
      },
      {
        "chunk": "Like",
        "gloss": "比如说（把例子摆出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Like",
        "judge": "钉范围：把后面的问句限定为举例说明"
      }
    ],
    "reading": "说话人 对 现行做法 提出疑问，方向中性（只发问未定性）",
    "predict": "若出题，正确项必是“对该做法是否合理存疑”方向",
    "gist10": "质疑做法是否可行",
    "traps": [
      {
        "type": "字面含义",
        "text": "说话人真的在问现在几点",
        "by": "Wait a minute（口语意为“且慢”，不是等一分钟）"
      },
      {
        "type": "过度推断",
        "text": "说话人认定该做法已经违法",
        "by": "is this OK?（只是疑问）"
      },
      {
        "type": "答非所问",
        "text": "说话人主张加大公共投入",
        "by": "is this OK（问的是可否，不是加钱）"
      }
    ]
  },
  "y2017-r4-p4-s4": {
    "clauses": [
      "主句（疑问句）：Do we want to redirect those funds",
      "非谓语（不定式）：to redirect those funds（作 want 的宾语）",
      "非谓语（不定式）：to concentrate on lower-hazard parts（目的状语）",
      "介词短语：on lower-hazard parts of the landscape"
    ],
    "verbs": [
      {
        "chunk": "want",
        "gloss": "想要（提出意愿）",
        "dir": "flat"
      },
      {
        "chunk": "redirect",
        "gloss": "改投（把钱挪走）",
        "dir": "out"
      },
      {
        "chunk": "concentrate on",
        "gloss": "集中投向（把钱收进一处）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "instead",
        "judge": "取前舍后：舍现有做法，取改投低风险区"
      },
      {
        "word": "on lower-hazard parts",
        "judge": "钉范围：把投向限定在低风险地带"
      }
    ],
    "reading": "莫里茨 对 公共资金 主张改投低风险区，方向往里（把钱收拢到安全地带）",
    "predict": "若出题，正确项必是“应把公款转投低风险地区”方向",
    "gist10": "主张公款改投低风险区",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "主张继续把钱投进高风险区",
        "by": "instead、lower-hazard"
      },
      {
        "type": "偷换概念",
        "text": "主张停止一切公共支出",
        "by": "redirect（是改投，不是停投）"
      },
      {
        "type": "无中生有",
        "text": "低风险区不需要任何防火措施",
        "by": "concentrate on（只说集中投入，未说不需防火）"
      }
    ]
  },
  "y2017-r4-p5-s1": {
    "clauses": [
      "主句：Such a view would require a corresponding shift",
      "定语从句：US society today views fire（修饰 the way，省略 in which）",
      "引述分句：researchers say",
      "介词短语：in the way（限定 shift 的方面）"
    ],
    "verbs": [
      {
        "chunk": "would require",
        "gloss": "将要求（把要求压给社会）",
        "dir": "in"
      },
      {
        "chunk": "views",
        "gloss": "看待（认知方式）",
        "dir": "flat"
      },
      {
        "chunk": "say",
        "gloss": "说（给出判断）",
        "dir": "flat"
      },
      {
        "chunk": "shift",
        "gloss": "转变（方向更改）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Such",
        "judge": "钉范围：回指上文改投低风险区的主张，不另起话题"
      },
      {
        "word": "would",
        "judge": "钉范围：假设性要求，不是已发生的事实"
      },
      {
        "word": "in the way",
        "judge": "钉范围：把转变限定在“看法方式”上"
      }
    ],
    "reading": "这种观点 对 美国社会 提出观念转变的要求，方向往里（要求社会换掉旧眼光）",
    "predict": "若出题，正确项必是“需改变社会对火的看法”方向",
    "gist10": "需转变社会火灾观",
    "traps": [
      {
        "type": "偷换概念",
        "text": "只需改进消防技术",
        "by": "the way US society today views fire（是观念，不是技术）"
      },
      {
        "type": "正反颠倒",
        "text": "研究者认为现有观念已经够用",
        "by": "would require a corresponding shift"
      },
      {
        "type": "过度推断",
        "text": "这种观念转变已经发生",
        "by": "would require（假设性要求，未说已实现）"
      }
    ]
  },
  "y2017-r4-p6-s1": {
    "clauses": [
      "主句：conversations about wildfires need to be more inclusive",
      "非谓语（不定式）：to be more inclusive（作 need 的宾语）",
      "介词短语：about wildfires（修饰 conversations）"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（提出要求）",
        "dir": "flat"
      },
      {
        "chunk": "to be more inclusive",
        "gloss": "更包容（把更多声音收进来）",
        "dir": "in"
      },
      {
        "chunk": "conversations about",
        "gloss": "围绕野火展开讨论（把议题摊开）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "For one thing",
        "judge": "递进：列举第一条理由，后面还要加码"
      },
      {
        "word": "about wildfires",
        "judge": "钉范围：讨论的对象限定为野火"
      }
    ],
    "reading": "野火讨论 对 参与主体 需要扩容，方向往里（把更多主体收进对话）",
    "predict": "若出题，正确项必是“野火讨论应吸纳更多方面”方向",
    "gist10": "野火讨论需更包容",
    "traps": [
      {
        "type": "偷换概念",
        "text": "讨论应当更加专业化",
        "by": "inclusive（是包容，不是专业）"
      },
      {
        "type": "无中生有",
        "text": "应把气候话题排除在讨论之外",
        "by": "more inclusive（是加进来，不是排除）"
      },
      {
        "type": "过度推断",
        "text": "目前的讨论已经足够包容",
        "by": "need to be（说明尚未做到）"
      }
    ]
  },
  "y2017-r4-p6-s2": {
    "clauses": [
      "主句：the focus has been on climate change",
      "名词性从句（how 引导）：how the warming is leading to conditions",
      "定语从句：that worsen fires（修饰 conditions）",
      "介词短语：of the Earth / from greenhouse gases（均修饰 warming）"
    ],
    "verbs": [
      {
        "chunk": "has been on",
        "gloss": "一直落在（关注点停留）",
        "dir": "in"
      },
      {
        "chunk": "is leading to",
        "gloss": "导致（把结果推出来）",
        "dir": "out"
      },
      {
        "chunk": "worsen",
        "gloss": "加剧（把火势往上推）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Over the past decade",
        "judge": "钉范围：把“焦点”限在过去十年"
      },
      {
        "word": "how",
        "judge": "钉范围：把climate change 钉在“变暖如何致火”这一机制上"
      },
      {
        "word": "that",
        "judge": "钉范围：限定为会使火加剧的那类条件"
      }
    ],
    "reading": "气候变暖 对 野火条件 推波助澜，方向往外（把火险推高）",
    "predict": "若出题，正确项必是“变暖导致火险条件恶化”方向",
    "gist10": "十年焦点是气候变暖",
    "traps": [
      {
        "type": "偷换概念",
        "text": "十年来的焦点是野火本身",
        "by": "the focus has been on climate change"
      },
      {
        "type": "正反颠倒",
        "text": "变暖会抑制野火发生",
        "by": "worsen fires"
      },
      {
        "type": "以偏概全",
        "text": "气候变化是野火的唯一原因",
        "by": "the focus has been on（只是过去的关注点，下段即说不能只看它）"
      }
    ]
  },
  "y2017-r4-p7-s1": {
    "clauses": [
      "让步状语从句：While climate is a key element",
      "主句：it shouldn’t come at the expense of the rest of the equation",
      "插入引述：Moritz says",
      "介词短语：at the expense of the rest of the equation"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定为关键因素）",
        "dir": "flat"
      },
      {
        "chunk": "shouldn’t come at the expense of",
        "gloss": "不应以…为代价（把代价甩给其他因素）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "说（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：气候关键只是让路，立场在主句的“不应牺牲其他”"
      },
      {
        "word": "at the expense of",
        "judge": "取前舍后：宁可要其他因素，也不让气候独占"
      }
    ],
    "reading": "气候 对 其他因素 不应形成挤压，方向往里（把范围收回整体，不偏向单一因素）",
    "predict": "若出题，正确项必是“不能只看气候、其他因素同样重要”方向",
    "gist10": "不能只看气候因素",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "莫里茨认为气候无关紧要",
        "by": "While climate is a key element（先承认关键）"
      },
      {
        "type": "偷换概念",
        "text": "气候并不是野火的成因",
        "by": "a key element"
      },
      {
        "type": "答非所问",
        "text": "莫里茨主张放弃气候研究",
        "by": "at the expense of the rest（只是不能牺牲其他因素）"
      }
    ]
  },
  "y2017-r4-p8-s1": {
    "clauses": [
      "主句一：The human systems and the landscapes are linked",
      "定语从句（省略关系词）：we live on (the landscapes)",
      "主句二：the interactions go both ways",
      "引述分句：he says"
    ],
    "verbs": [
      {
        "chunk": "are linked",
        "gloss": "相连（被系在一起）",
        "dir": "in"
      },
      {
        "chunk": "live on",
        "gloss": "居住于（依存于）",
        "dir": "flat"
      },
      {
        "chunk": "go both ways",
        "gloss": "双向作用（一来一往）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "说（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：相连之上再加一层“双向”"
      },
      {
        "word": "both ways",
        "judge": "钉范围：把作用方向限定为双向，排除单向"
      }
    ],
    "reading": "人类系统 与 景观 相互影响，方向中性（双向对等）",
    "predict": "若出题，正确项必是“人与自然互相影响”方向",
    "gist10": "人与自然双向影响",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人类系统与景观互不相干",
        "by": "are linked"
      },
      {
        "type": "以偏概全",
        "text": "只有自然单方面影响人",
        "by": "go both ways"
      },
      {
        "type": "字面含义",
        "text": "互动沿着两条道路发生",
        "by": "both ways（意为双向，不是两条路）"
      }
    ]
  },
  "y2017-r4-p8-s2": {
    "clauses": [
      "主句（动名词作主语）：Failing to recognize that leads to an overly simplified view",
      "插入语：he notes",
      "非谓语（动名词）：Failing to recognize that（作主语）",
      "非谓语（不定式）：to recognize that（fail 的宾语）",
      "宾语从句：what the solutions might be"
    ],
    "verbs": [
      {
        "chunk": "Failing to recognize",
        "gloss": "不承认（把关联拒之门外）",
        "dir": "out"
      },
      {
        "chunk": "leads to",
        "gloss": "导致（推出结果）",
        "dir": "out"
      },
      {
        "chunk": "notes",
        "gloss": "指出（给出判断）",
        "dir": "flat"
      },
      {
        "chunk": "might be",
        "gloss": "可能是（可能性判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "what",
        "judge": "钉范围：把 simplified view 的内容钉在“解决方案是什么”上"
      },
      {
        "word": "might",
        "judge": "钉范围：只是可能，不是确定的方案"
      }
    ],
    "reading": "忽视关联 对 解决方案认知 造成简化，方向往外（推出一个被压缩的结论）",
    "predict": "若出题，正确项必是“忽视人与自然的关联会让方案简单化”方向",
    "gist10": "忽视关联致方案简化",
    "traps": [
      {
        "type": "偷换概念",
        "text": "简化看法源于人们高估了气候因素",
        "by": "Failing to recognize that（指不承认相互关联）"
      },
      {
        "type": "正反颠倒",
        "text": "承认关联反而让看法更简单",
        "by": "leads to an overly simplified view"
      },
      {
        "type": "过度推断",
        "text": "简化看法必然导致政策失败",
        "by": "leads to（只说导致看法简化，未及后果）"
      }
    ]
  },
  "y2017-r4-p8-s3": {
    "clauses": [
      "主句：Our perception of the problem and of what the solution is becomes very limited",
      "宾语从句：what the solution is（作 of 的宾语）",
      "介词短语：of the problem / of what the solution is（并列修饰 perception）"
    ],
    "verbs": [
      {
        "chunk": "becomes",
        "gloss": "变得（状态变化）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（判定方案为何）",
        "dir": "flat"
      },
      {
        "chunk": "limited",
        "gloss": "受限（把范围收窄）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：认知在两个层面同时收窄"
      },
      {
        "word": "what",
        "judge": "钉范围：把认知内容钉在“解决方案是什么”上"
      }
    ],
    "reading": "认知 对 问题与方案 双双收窄，方向往里（范围被压小）",
    "predict": "若出题，正确项必是“看法片面、认知受限”方向",
    "gist10": "认知变得十分有限",
    "traps": [
      {
        "type": "偷换概念",
        "text": "可用的解决方案本身很有限",
        "by": "Our perception（说的是认知，不是方案数量）"
      },
      {
        "type": "正反颠倒",
        "text": "认知因此变得更全面",
        "by": "very limited"
      },
      {
        "type": "无中生有",
        "text": "认知受限是气候变暖直接造成的",
        "by": "becomes（只讲结果，未给原因）"
      }
    ]
  },
  "y2017-r4-p9-s1": {
    "clauses": [
      "主句：people continue to treat fire as an event",
      "非谓语（不定式）：to treat fire as an event（作 continue 的宾语）",
      "定语从句：that needs to be wholly controlled and unleashed",
      "非谓语（不定式）：to be wholly controlled / (to be) unleashed（并列，作 needs 的宾语）",
      "引述分句（倒装）：says Professor Balch"
    ],
    "verbs": [
      {
        "chunk": "continue",
        "gloss": "继续（沿旧做法不变）",
        "dir": "flat"
      },
      {
        "chunk": "treat ... as",
        "gloss": "视为（贴标签）",
        "dir": "flat"
      },
      {
        "chunk": "needs",
        "gloss": "需要（提出约束）",
        "dir": "in"
      },
      {
        "chunk": "to be wholly controlled",
        "gloss": "被完全控制（把火压住）",
        "dir": "in"
      },
      {
        "chunk": "unleashed",
        "gloss": "被释放（把火放出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "At the same time",
        "judge": "递进：在“关联”之上叠出另一面事实"
      },
      {
        "word": "only",
        "judge": "钉范围：把释放条件收窄到“必要时”"
      },
      {
        "word": "and",
        "judge": "并列：控制与释放是同一套管理动作的两端"
      }
    ],
    "reading": "人们 对 火 仍坚持全面控制、必要时才释放，方向往里（把火牢牢管住）",
    "predict": "若出题，正确项必是“人们仍把火当作可完全控制的偶发事件”方向",
    "gist10": "人仍想把火完全控制",
    "traps": [
      {
        "type": "偷换概念",
        "text": "人们主张任何情况下都禁止用火",
        "by": "unleashed only out of necessity（必要时仍可释放）"
      },
      {
        "type": "正反颠倒",
        "text": "人们已经放弃对火的控制",
        "by": "continue to treat"
      },
      {
        "type": "字面含义",
        "text": "火只在必要时才应被控制",
        "by": "only（只限定 unleashed，不修饰 controlled）"
      }
    ]
  },
  "y2017-r4-p9-s2": {
    "clauses": [
      "主句（动名词作主语）：acknowledging fire’s inevitable presence is an attitude",
      "非谓语（动名词）：acknowledging fire’s inevitable presence（作主语）",
      "非谓语（动名词）：developing the laws, policies, and practices（作介词 to 的宾语）",
      "定语从句：that make it as safe as possible",
      "引述分句：she says"
    ],
    "verbs": [
      {
        "chunk": "acknowledging",
        "gloss": "承认（把事实收进认知）",
        "dir": "in"
      },
      {
        "chunk": "is",
        "gloss": "是（判定为一种态度）",
        "dir": "flat"
      },
      {
        "chunk": "developing",
        "gloss": "制定（把制度做出来）",
        "dir": "out"
      },
      {
        "chunk": "make",
        "gloss": "使（把安全度推高）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：舍“完全控制”，取“承认火不可避免”"
      },
      {
        "word": "as ... as possible",
        "judge": "钉范围：只承诺尽可能安全，不承诺绝对安全"
      }
    ],
    "reading": "承认火的存在 对 法律政策 起支撑作用，方向正（把火纳入管理而非排除）",
    "predict": "若出题，正确项必是“应承认火不可避免并据此立法”方向",
    "gist10": "承认火不可避免才对",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "应当把火彻底排除在人类生活之外",
        "by": "inevitable presence"
      },
      {
        "type": "偷换概念",
        "text": "这种态度能保证完全不再发生火灾",
        "by": "as safe as possible（尽可能安全，非绝对安全）"
      },
      {
        "type": "过度推断",
        "text": "只要转变态度就不再需要法律",
        "by": "crucial to developing the laws, policies, and practices（制度仍是必需）"
      }
    ]
  },
  "y2017-r4-p10-s1": {
    "clauses": [
      "主句：We have disconnected ourselves from living with fire",
      "非谓语（动名词）：living with fire（作介词 from 的宾语）",
      "引述分句：Balch says"
    ],
    "verbs": [
      {
        "chunk": "have disconnected",
        "gloss": "割裂（把人从共生关系中推开）",
        "dir": "out"
      },
      {
        "chunk": "living with",
        "gloss": "与火共处（把火收进日常）",
        "dir": "in"
      },
      {
        "chunk": "says",
        "gloss": "说（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "from",
        "judge": "钉范围：把割裂的对象限定为“与火共处”"
      }
    ],
    "reading": "人类 对 火 主动切断共生关系，方向往外（把火推出日常生活）",
    "predict": "若出题，正确项必是“人已与火失去共生关系”方向",
    "gist10": "人已与火割裂",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人类已经学会与火共处",
        "by": "disconnected ourselves from"
      },
      {
        "type": "字面含义",
        "text": "我们不再使用火了",
        "by": "living with fire（指共处，不是用火）"
      },
      {
        "type": "无中生有",
        "text": "这种割裂是气候变化造成的",
        "by": "We’ve disconnected（只讲事实，未给原因）"
      }
    ]
  },
  "y2017-r4-p10-s2": {
    "clauses": [
      "主句：It is really important to understand and tease out …（It 为形式主语）",
      "非谓语（不定式）：to understand and try and tease out（真正主语）",
      "宾语从句：what is the human connection with fire today",
      "介词短语：with fire / today（修饰 connection）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定重要性）",
        "dir": "flat"
      },
      {
        "chunk": "understand",
        "gloss": "理解（把关系弄明白）",
        "dir": "in"
      },
      {
        "chunk": "try",
        "gloss": "努力尝试",
        "dir": "flat"
      },
      {
        "chunk": "tease out",
        "gloss": "厘清（把纠缠的关系拆出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：理解之上再进一步去厘清"
      },
      {
        "word": "today",
        "judge": "钉范围：只看当下的人火关系"
      }
    ],
    "reading": "人们 对 人火关系 需要理解并厘清，方向往外（把关系梳理出来）",
    "predict": "若出题，正确项必是“应厘清今天人与火的联系”方向",
    "gist10": "需厘清人火关系",
    "traps": [
      {
        "type": "偷换概念",
        "text": "只需研究火本身的特性",
        "by": "the human connection with fire（重点在人火联系）"
      },
      {
        "type": "答非所问",
        "text": "文章提出了具体的防火技术方案",
        "by": "to understand and tease out（只讲认知任务）"
      },
      {
        "type": "无中生有",
        "text": "人火关系已经被彻底查清",
        "by": "what is（仍在追问，未有答案）"
      }
    ]
  }
};
