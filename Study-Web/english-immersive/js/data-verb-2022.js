/* 2022 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2022 = window.KAOYAN_VERB_2022 || {};

window.KAOYAN_VERB_2022.reading1 = {
  "y2022-r1-p1-s1": {
    "clauses": [
      "主句：13,000 chickens roam over Larry Brown's 40 windswept acres",
      "介词短语（时间状语）：On a recent sunny day",
      "介词短语（地点状语）：in Shiner, Texas"
    ],
    "verbs": [
      {
        "chunk": "roam",
        "gloss": "四处走动（散养状态）",
        "dir": "flat"
      },
      {
        "chunk": "roam over ... acres",
        "gloss": "铺开到 40 英亩土地上（占地散开）",
        "dir": "out"
      },
      {
        "chunk": "windswept",
        "gloss": "被风长年吹拂（分词化形容词）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "On a recent sunny day",
        "judge": "钉范围：把场景限定在某个具体的晴天"
      }
    ],
    "reading": "一万三千只鸡 在 40 英亩土地上 散开走动，方向中性偏外（鸡群铺满整片农场）",
    "predict": "若出题，正确项必是“鸡在大片农场自由散养”方向",
    "gist10": "万只鸡散养农场",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这些鸡被关在笼中集中饲养",
        "by": "roam over ... acres（在土地上自由走动）"
      },
      {
        "type": "偷换概念",
        "text": "这片地是政府办的试验农场",
        "by": "Larry Brown's ... acres（私人农场）"
      },
      {
        "type": "无中生有",
        "text": "鸡群只吃人工配比饲料",
        "by": "原句只写 roam，未提饲料来源"
      }
    ]
  },
  "y2022-r1-p1-s2": {
    "clauses": [
      "主句：Some rest",
      "介词短语（地点状语）：in the shade",
      "介词短语（后置定语）：of a parked car"
    ],
    "verbs": [
      {
        "chunk": "rest",
        "gloss": "歇息（静止不动）",
        "dir": "flat"
      },
      {
        "chunk": "rest in the shade",
        "gloss": "躲进阴凉处（往阴影里收）",
        "dir": "in"
      },
      {
        "chunk": "parked",
        "gloss": "停放（车被停在那儿）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "in the shade of",
        "judge": "钉范围：限定歇息的具体位置在车影下"
      }
    ],
    "reading": "部分鸡 在 车影里 歇息，方向中性（静态描述）",
    "predict": "若出题，正确项必是“鸡群在农场里各得其所、自由散落”方向",
    "gist10": "部分鸡车影下歇息",
    "traps": [
      {
        "type": "字面含义",
        "text": "有的鸡钻进汽车里休息",
        "by": "in the shade of a parked car（在车影里，不在车内）"
      },
      {
        "type": "以偏概全",
        "text": "所有鸡都在歇息",
        "by": "Some（只是其中一部分）"
      },
      {
        "type": "无中生有",
        "text": "这辆车是 Brown 的访客开来的",
        "by": "原句只说 a parked car，未交代车主"
      }
    ]
  },
  "y2022-r1-p1-s3": {
    "clauses": [
      "主句：Others drink water",
      "介词短语（伴随状语）：with the cows"
    ],
    "verbs": [
      {
        "chunk": "drink",
        "gloss": "喝（把水收进体内）",
        "dir": "in"
      },
      {
        "chunk": "drink water",
        "gloss": "摄取水分",
        "dir": "in"
      },
      {
        "chunk": "drink water with the cows",
        "gloss": "与奶牛共用一处水源",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：限定同饮的对象是奶牛"
      }
    ],
    "reading": "其余鸡 与 奶牛 共饮一处水，方向往内（水被收进体内）",
    "predict": "若出题，正确项必是“鸡与其他牲畜共享农场资源”方向",
    "gist10": "部分鸡与牛同饮水",
    "traps": [
      {
        "type": "偷换概念",
        "text": "鸡在喝牛奶",
        "by": "drink water（喝的是水）"
      },
      {
        "type": "以偏概全",
        "text": "全部鸡都挤在牛槽边",
        "by": "Others（只是另一部分）"
      },
      {
        "type": "无中生有",
        "text": "牛和鸡被分栏隔离",
        "by": "with the cows（同处共饮）"
      }
    ]
  },
  "y2022-r1-p1-s4": {
    "clauses": [
      "主句一：This all seems random",
      "主句二：it's by design, part of …",
      "宾语从句（of 后）：what the U.S. egg industry bets will be its next big thing",
      "插入主谓：the industry bets",
      "冒号同位语：climate-friendly eggs"
    ],
    "verbs": [
      {
        "chunk": "seems",
        "gloss": "看似（表面判断）",
        "dir": "flat"
      },
      {
        "chunk": "is (by design)",
        "gloss": "是（判定为刻意）",
        "dir": "flat"
      },
      {
        "chunk": "bets",
        "gloss": "押注（把期待投出去）",
        "dir": "out"
      },
      {
        "chunk": "will be",
        "gloss": "将会是（预测）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：“看似随意”只是让步，真判断在“刻意设计”"
      },
      {
        "word": "part of",
        "judge": "钉范围：把整件事收窄为产业布局的一部分"
      }
    ],
    "reading": "鸡蛋产业 对 气候友好型鸡蛋 押下重注，方向往外（把赌注投向新品）",
    "predict": "若出题，正确项必是“鸡群散养是精心设计而非混乱”方向（第21题 D）",
    "gist10": "看似随意实为设计",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "鸡群放养说明农场管理混乱",
        "by": "but it's by design"
      },
      {
        "type": "偷换概念",
        "text": "61 亿美元是 Brown 农场的年产值",
        "by": "the $6.1 billion U.S. egg industry（是整个产业规模）"
      },
      {
        "type": "过度推断",
        "text": "气候友好鸡蛋必定成为爆款",
        "by": "bets（只是押注，未成定局）"
      }
    ]
  },
  "y2022-r1-p2-s1": {
    "clauses": [
      "主句一：These eggs are still labeled organic and animal-friendly",
      "非限制性定语从句：which are making their debut now on shelves",
      "主句二：they're also from birds",
      "定语从句：that live on farms",
      "非谓语（现在分词）：using regenerative agriculture",
      "非谓语（不定式）：to cultivate rich soils",
      "定语从句：that can trap greenhouse gases"
    ],
    "verbs": [
      {
        "chunk": "are labeled",
        "gloss": "被贴标（把标签贴出去）",
        "dir": "out"
      },
      {
        "chunk": "are making their debut",
        "gloss": "首次亮相（推上货架）",
        "dir": "out"
      },
      {
        "chunk": "live",
        "gloss": "生活在（存在状态）",
        "dir": "flat"
      },
      {
        "chunk": "using",
        "gloss": "采用（把方法纳入生产）",
        "dir": "in"
      },
      {
        "chunk": "to cultivate",
        "gloss": "培育（养肥土壤）",
        "dir": "in"
      },
      {
        "chunk": "can trap",
        "gloss": "封存（把气体锁在土里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but also",
        "judge": "取前舍后：有机标签是旧卖点，重心落在“还来自再生农场”"
      },
      {
        "word": "as much as $8",
        "judge": "钉范围：把价格限定在“最高 8 美元”这一上限"
      },
      {
        "word": "also",
        "judge": "递进：在既有标签之外再加一层属性"
      }
    ],
    "reading": "这些鸡蛋 被贴标并推上货架，方向往外；其来源农场 把温室气体 收进土壤，方向往内",
    "predict": "若出题，正确项必是“再生农业鸡蛋已上市且带多重卖点”方向",
    "gist10": "再生农业蛋已上架",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这些鸡蛋已不再标注有机",
        "by": "are still labeled organic"
      },
      {
        "type": "偷换概念",
        "text": "再生农业是鸡蛋的一个新品种",
        "by": "special techniques（是一套养殖技法）"
      },
      {
        "type": "字面含义",
        "text": "鸡蛋本身能吸收温室气体",
        "by": "soils that can trap greenhouse gases（锁气的是土壤）"
      }
    ]
  },
  "y2022-r1-p2-s2": {
    "clauses": [
      "主句：Such eggs could be marketed",
      "介词短语（主语补足语）：as helping to fight climate change",
      "非谓语（动名词）：helping",
      "非谓语（不定式）：to fight climate change"
    ],
    "verbs": [
      {
        "chunk": "could be marketed",
        "gloss": "可被推销（把产品推出去）",
        "dir": "out"
      },
      {
        "chunk": "helping",
        "gloss": "有助于（出力给出帮助）",
        "dir": "out"
      },
      {
        "chunk": "to fight",
        "gloss": "对抗（方向中性的角力）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：把卖点限定为“有助于应对气候变化”"
      }
    ],
    "reading": "这类鸡蛋 被以“助抗气候变化”的卖点 推向市场，方向往外（把卖点推给消费者）",
    "predict": "若出题，正确项必是“再生鸡蛋可打气候牌”方向（可能而非已然）",
    "gist10": "鸡蛋可打气候牌",
    "traps": [
      {
        "type": "过度推断",
        "text": "这类鸡蛋已被证实能遏制气候变化",
        "by": "could be marketed as helping（只是营销说法与可能）"
      },
      {
        "type": "正反颠倒",
        "text": "这类鸡蛋与气候议题无关",
        "by": "helping to fight climate change"
      },
      {
        "type": "无中生有",
        "text": "超市已因气候卖点集体涨价",
        "by": "原句只讲 marketing，未提价格变动"
      }
    ]
  },
  "y2022-r1-p3-s1": {
    "clauses": [
      "直接引语：I'm excited about our progress",
      "主句（倒装）：says Brown",
      "非限制性定语从句：who is adding more cover crops",
      "定语从句：that draw worms and crickets",
      "非谓语（不定式）：to eat"
    ],
    "verbs": [
      {
        "chunk": "is excited",
        "gloss": "感到兴奋（情绪状态）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "说（引述）",
        "dir": "flat"
      },
      {
        "chunk": "is adding",
        "gloss": "增种（把作物加进田里）",
        "dir": "in"
      },
      {
        "chunk": "draw",
        "gloss": "招来（把虫子吸引过来）",
        "dir": "in"
      },
      {
        "chunk": "to eat",
        "gloss": "啄食（摄入）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "more",
        "judge": "递进：在原有作物基础上继续加种"
      },
      {
        "word": "for the chickens",
        "judge": "钉范围：把虫子的用途限定为喂鸡"
      }
    ],
    "reading": "Brown 对 进展 感到兴奋，并往田里 加种作物 招来虫子，方向往内（把资源收进农场循环）",
    "predict": "若出题，正确项必是“农户积极扩种、构建生态循环”方向（第22题 C）",
    "gist10": "农户兴奋增种作物",
    "traps": [
      {
        "type": "偷换概念",
        "text": "Brown 因消灭虫子而兴奋",
        "by": "draw worms and crickets（是招来不是消灭，对应第22题 A 项）"
      },
      {
        "type": "正反颠倒",
        "text": "Brown 对目前的进展并不满意",
        "by": "I'm excited about our progress"
      },
      {
        "type": "过度推断",
        "text": "覆盖作物已经让鸡蛋涨价",
        "by": "原句只说 adding crops，未提价格"
      }
    ]
  },
  "y2022-r1-p3-s2": {
    "clauses": [
      "主句：The birds' waste fertilizes fields",
      "副词性状语：then"
    ],
    "verbs": [
      {
        "chunk": "fertilizes",
        "gloss": "施肥（把养分送进土里）",
        "dir": "in"
      },
      {
        "chunk": "fertilizes fields",
        "gloss": "给田地供养（粪便还田）",
        "dir": "in"
      },
      {
        "chunk": "waste fertilizes",
        "gloss": "粪便化作肥料（废弃物再利用）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "then",
        "judge": "钉范围：把这一步限定在上一步之后发生"
      }
    ],
    "reading": "鸡粪 对 田地 施入养分，方向往内（把肥料收进土壤）",
    "predict": "若出题，正确项必是“养殖与种植形成循环”方向（第22题 C）",
    "gist10": "鸡粪还田肥土",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "鸡粪污染了田地",
        "by": "fertilizes fields（是施肥不是污染）"
      },
      {
        "type": "过度推断",
        "text": "鸡粪可替代全部化肥",
        "by": "原句只说 fertilizes，未提替代比例"
      },
      {
        "type": "答非所问",
        "text": "这句讲的是作物如何吸引虫子",
        "by": "主语是 The birds' waste，讲的是粪便去处"
      }
    ]
  },
  "y2022-r1-p4-s1": {
    "clauses": [
      "主句：Such improvements allow our hens to forage for feed",
      "非谓语（不定式作宾补）：to forage",
      "定语从句：that will be good for the land, the hens, and the eggs",
      "定语从句：that we supply to our customers"
    ],
    "verbs": [
      {
        "chunk": "allow",
        "gloss": "允许（给出许可）",
        "dir": "out"
      },
      {
        "chunk": "to forage for",
        "gloss": "觅食（把食物收进来）",
        "dir": "in"
      },
      {
        "chunk": "will be good for",
        "gloss": "有益于（把好处给出去）",
        "dir": "out"
      },
      {
        "chunk": "supply",
        "gloss": "供应（把蛋送出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：土地、母鸡、鸡蛋同列受益对象"
      }
    ],
    "reading": "这些改善 让 母鸡 觅食到优质饲料，方向往内；又把鸡蛋 供向顾客，方向往外",
    "predict": "若出题，正确项必是“改善让土地、母鸡、顾客三方受益”方向",
    "gist10": "改善让三方受益",
    "traps": [
      {
        "type": "偷换概念",
        "text": "改善只对顾客有好处",
        "by": "for the land, the hens, and the eggs（三方并列）"
      },
      {
        "type": "正反颠倒",
        "text": "这类改善降低了饲料品质",
        "by": "higher-quality natural feed"
      },
      {
        "type": "无中生有",
        "text": "顾客愿为这种蛋多付钱",
        "by": "原句只说 supply to customers，未提支付意愿"
      }
    ]
  },
  "y2022-r1-p5-s1": {
    "clauses": [
      "主句：The egg industry's push is the first major test",
      "宾语从句（of 后）：whether animal products can become the next premium offering",
      "介词短语（后置定语）：from regenerative farms"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定性质）",
        "dir": "flat"
      },
      {
        "chunk": "can become",
        "gloss": "能成为（地位转变）",
        "dir": "flat"
      },
      {
        "chunk": "push",
        "gloss": "推动（把品类往外推）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "whether",
        "judge": "钉范围：检验的是“能否”，不是“已经”"
      },
      {
        "word": "first",
        "judge": "钉范围：限定为首次，排除“多次验证”"
      }
    ],
    "reading": "鸡蛋产业 对 再生动物产品 发起首次市场检验，方向中性（成败待定）",
    "predict": "若出题，正确项必是“再生动物产品能否成高端品类尚待检验”方向",
    "gist10": "再生蛋首迎大考",
    "traps": [
      {
        "type": "过度推断",
        "text": "再生农场产品已被证明能成高端品类",
        "by": "whether … can become（只是检验）"
      },
      {
        "type": "偷换概念",
        "text": "这是鸡蛋产业第一次养鸡",
        "by": "the first major test（首次市场检验，不是首次养殖）"
      },
      {
        "type": "以偏概全",
        "text": "所有动物产品都已是高端货",
        "by": "animal products from regenerative farms（限定来源）"
      }
    ]
  },
  "y2022-r1-p5-s2": {
    "clauses": [
      "主句：organic eggs went from … to …",
      "非谓语（动名词被动）：being dismissed as a niche product",
      "非谓语（动名词被动）：being sold at Walmart"
    ],
    "verbs": [
      {
        "chunk": "went from ... to ...",
        "gloss": "从……走到……（状态转变）",
        "dir": "flat"
      },
      {
        "chunk": "being dismissed as",
        "gloss": "被贬为（被推出主流视野）",
        "dir": "out"
      },
      {
        "chunk": "being sold",
        "gloss": "被售卖（摆上货架）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "barely more than",
        "judge": "钉范围：把时间压到“仅十多年”，凸显速度"
      },
      {
        "word": "from ... to ...",
        "judge": "比较基准：以十多年前的处境对照今天的地位"
      }
    ],
    "reading": "有机鸡蛋 从 小众品 走到 大众货架，方向往外（从小圈子推向大众市场）",
    "predict": "若出题，正确项必是“小众品类也能逆袭成主流”方向（第23题 C）",
    "gist10": "有机蛋从小众到主流",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "有机鸡蛋始终进不了大型超市",
        "by": "being sold at Walmart"
      },
      {
        "type": "偷换概念",
        "text": "有机鸡蛋十年前就被市场淘汰",
        "by": "dismissed as a niche product（被轻视不等于被淘汰）"
      },
      {
        "type": "过度推断",
        "text": "所有小众产品都能进沃尔玛",
        "by": "原句只举 organic eggs 一例"
      }
    ]
  },
  "y2022-r1-p5-s3": {
    "clauses": [
      "主句一：there were similar doubts about probiotics and plant-based meats",
      "主句二：both have exploded into major supermarket categories"
    ],
    "verbs": [
      {
        "chunk": "were",
        "gloss": "存在（曾有）",
        "dir": "flat"
      },
      {
        "chunk": "have exploded into",
        "gloss": "猛增为（向外扩张）",
        "dir": "out"
      },
      {
        "chunk": "doubts about",
        "gloss": "对……存疑（把信任收回）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：质疑是背景，重心在“已成大类”"
      },
      {
        "word": "More recently",
        "judge": "钉范围：把时间推进到比有机蛋更晚的近例"
      }
    ],
    "reading": "益生菌与人造肉 从 被质疑 变成 超市大类，方向往外（市场向外扩张）",
    "predict": "若出题，正确项必是“曾被质疑的新品类也能做大”方向（第23题 C）",
    "gist10": "质疑品类终成大市场",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "益生菌与人造肉至今无人问津",
        "by": "have exploded into major supermarket categories"
      },
      {
        "type": "偷换概念",
        "text": "当年的质疑针对的是再生鸡蛋",
        "by": "about probiotics and plant-based meats"
      },
      {
        "type": "以偏概全",
        "text": "凡是新品类都必然成功",
        "by": "both（只这两个例子）"
      }
    ]
  },
  "y2022-r1-p5-s4": {
    "clauses": [
      "条件状语从句：If the sustainable-egg rollout is successful",
      "主句：it could open the floodgates"
    ],
    "verbs": [
      {
        "chunk": "is successful",
        "gloss": "成功（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "could open",
        "gloss": "可能打开（把通路放开）",
        "dir": "out"
      },
      {
        "chunk": "open the floodgates for",
        "gloss": "为……放行（让大批产品涌出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：只有推广成功这一条件成立才有效"
      },
      {
        "word": "and beyond",
        "judge": "递进：品类名单还继续往后扩"
      }
    ],
    "reading": "可持续鸡蛋的推广 对 其他品类 打开通路，方向往外（放行更多产品）",
    "predict": "若出题，正确项必是“一旦成功将带动更多品类”方向",
    "gist10": "成功则打开闸门",
    "traps": [
      {
        "type": "过度推断",
        "text": "可持续鸡蛋已经取得成功",
        "by": "If … is successful / could（假设加可能）"
      },
      {
        "type": "偷换概念",
        "text": "闸门指的是农场的大门",
        "by": "open the floodgates for regenerative beef（比喻市场通路）"
      },
      {
        "type": "无中生有",
        "text": "再生牛肉和西兰花已经开始上市",
        "by": "原句只是条件推演，未说已发生"
      }
    ]
  },
  "y2022-r1-p6-s1": {
    "clauses": [
      "主句：Regenerative products could be a hard sell",
      "原因状语从句：because the concept is tough to define quickly",
      "非谓语（不定式）：to define quickly",
      "引述主句（倒装）：says Julie Stanton"
    ],
    "verbs": [
      {
        "chunk": "could be",
        "gloss": "可能是（推测判断）",
        "dir": "flat"
      },
      {
        "chunk": "is tough",
        "gloss": "难以（性质判定）",
        "dir": "flat"
      },
      {
        "chunk": "to define",
        "gloss": "界定（把范围划出来）",
        "dir": "in"
      },
      {
        "chunk": "says",
        "gloss": "说（引述观点）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "因果：概念难界定是难卖的原因"
      },
      {
        "word": "quickly",
        "judge": "钉范围：难在“快速”界定，不是根本无法界定"
      }
    ],
    "reading": "Julie Stanton 对 再生产品 判定难卖，方向中性偏反（质疑市场前景）",
    "predict": "若出题，正确项必是“再生产品卡在概念界定与销售上”方向",
    "gist10": "概念难界定故难卖",
    "traps": [
      {
        "type": "偷换概念",
        "text": "再生产品难卖是因为营养不好",
        "by": "the concept is tough to define（难在定义，不是营养）"
      },
      {
        "type": "过度推断",
        "text": "再生产品一定卖不出去",
        "by": "could be / a hard sell（只是可能难卖）"
      },
      {
        "type": "答非所问",
        "text": "Stanton 主张给再生产品降价",
        "by": "原句未提任何价格建议"
      }
    ]
  },
  "y2022-r1-p6-s2": {
    "clauses": [
      "主句：Such farming brings minimal improvement to the food products",
      "插入条件从句（省略）：if any（= if there is any improvement）",
      "让步状语从句：though some producers say their eggs have more protein",
      "宾语从句（省略 that）：their eggs have more protein"
    ],
    "verbs": [
      {
        "chunk": "brings",
        "gloss": "带来（把改善给出）",
        "dir": "out"
      },
      {
        "chunk": "say",
        "gloss": "说（引述）",
        "dir": "flat"
      },
      {
        "chunk": "have more protein",
        "gloss": "含有更多蛋白（往内包含）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在“难卖”之外再补一条短板"
      },
      {
        "word": "if any",
        "judge": "钉范围：把改善压到“即便有也极少”"
      },
      {
        "word": "though",
        "judge": "让步只取主句：生产者说法让路，作者仍认定改善极小"
      }
    ],
    "reading": "这种养殖 对 食品 带来的改善极小，方向中性偏反（削弱产品卖点）",
    "predict": "若出题，正确项必是“再生养殖对食品营养改善有限”方向（第25题分歧点）",
    "gist10": "养殖对食品改善极少",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "再生养殖大幅提升了食品营养",
        "by": "minimal, if any, improvement"
      },
      {
        "type": "以偏概全",
        "text": "生产者普遍承认鸡蛋蛋白更高",
        "by": "some producers say（只是一部分人）"
      },
      {
        "type": "偷换概念",
        "text": "改善体现在土壤而不是食品",
        "by": "to the food products（对象是食品）"
      }
    ]
  },
  "y2022-r1-p7-s1": {
    "clauses": [
      "主句：The industry is betting that …",
      "宾语从句：the same consumers will embrace sustainability",
      "非谓语（现在分词作定语）：paying more for premium attributes"
    ],
    "verbs": [
      {
        "chunk": "is betting",
        "gloss": "押注（把期待投出去）",
        "dir": "out"
      },
      {
        "chunk": "paying more for",
        "gloss": "多付钱买（把钱拿出去换）",
        "dir": "out"
      },
      {
        "chunk": "will embrace",
        "gloss": "接受（把观念收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "such as",
        "judge": "钉范围：列举属性的范围，不穷尽所有卖点"
      },
      {
        "word": "the same",
        "judge": "比较基准：与买高端属性的那批人作同一性对照"
      }
    ],
    "reading": "产业 押注 高端蛋消费者 会接受可持续卖点，方向往外（把预期推向市场）",
    "predict": "若出题，正确项必是“愿为高端属性付费者也会买可持续蛋”方向（第24题 B）",
    "gist10": "押注高端客买可持续",
    "traps": [
      {
        "type": "偷换概念",
        "text": "产业押注所有消费者都会买",
        "by": "the same consumers paying more（限定同一批高端客）"
      },
      {
        "type": "过度推断",
        "text": "消费者已经大量购买这类鸡蛋",
        "by": "is betting / will embrace（押注与预期，不是事实）"
      },
      {
        "type": "正反颠倒",
        "text": "高端消费者抵制可持续概念",
        "by": "will embrace"
      }
    ]
  },
  "y2022-r1-p7-s2": {
    "clauses": [
      "主句一：Surveys show that …",
      "宾语从句：younger generations are more concerned about climate change",
      "主句二：some of the success can be chalked up to shoppers",
      "非谓语（现在分词作定语）：wanting to signal their desire",
      "非谓语（不定式）：to signal their desire",
      "非谓语（不定式）：to protect the environment"
    ],
    "verbs": [
      {
        "chunk": "show",
        "gloss": "显示（把证据摆出来）",
        "dir": "out"
      },
      {
        "chunk": "are concerned about",
        "gloss": "关心（把注意力收进去）",
        "dir": "in"
      },
      {
        "chunk": "can be chalked up to",
        "gloss": "可归因于（把结果收归某因）",
        "dir": "in"
      },
      {
        "chunk": "wanting to signal",
        "gloss": "想表达（把意愿发出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两条证据同向支撑再生产品前景"
      },
      {
        "word": "some of",
        "judge": "钉范围：只把部分成功归因于环保诉求"
      },
      {
        "word": "more",
        "judge": "比较基准：与年长群体相比更关心气候"
      }
    ],
    "reading": "年轻一代 对 气候 更关注，方向往内；购物者 把环保意愿 外化为购买信号，方向往外",
    "predict": "若出题，正确项必是“年轻人的环保关切会转化为购买”方向（第24题 B）",
    "gist10": "年轻人更关心气候",
    "traps": [
      {
        "type": "过度推断",
        "text": "植物肉的成功全靠环保诉求",
        "by": "some of the success（只是一部分）"
      },
      {
        "type": "偷换概念",
        "text": "调查显示老年人更关心气候",
        "by": "younger generations"
      },
      {
        "type": "无中生有",
        "text": "年轻人已经开始减少吃肉",
        "by": "wanting to signal their desire（只是表达意愿，未说行为）"
      }
    ]
  },
  "y2022-r1-p7-s3": {
    "clauses": [
      "直接引语：Young adults really care about the planet",
      "引述主句（倒装）：says John Brunnquell",
      "同位语（名词短语）：president of Egg Innovations"
    ],
    "verbs": [
      {
        "chunk": "care about",
        "gloss": "关心（把心思放上去）",
        "dir": "in"
      },
      {
        "chunk": "really care",
        "gloss": "确实在意（态度加强）",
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
        "word": "really",
        "judge": "递进：在“关心”上再加一层确认语气"
      }
    ],
    "reading": "年轻人 对 地球 真心关切，方向往内（关注收进自身）",
    "predict": "若出题，正确项必是“年轻人重视环保议题”方向",
    "gist10": "年轻人真心关心地球",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "年轻人并不在乎环境",
        "by": "really care about the planet"
      },
      {
        "type": "偷换概念",
        "text": "这是调查机构的统计数据",
        "by": "says John Brunnquell（一位企业总裁的判断）"
      },
      {
        "type": "过度推断",
        "text": "年轻人因此都会买这种鸡蛋",
        "by": "原句只讲 care，不讲购买行为"
      }
    ]
  },
  "y2022-r1-p7-s4": {
    "clauses": [
      "主句：They are absolutely altering the food chain",
      "介词短语（程度状语）：beyond what …",
      "宾语从句：what I think even they understand …",
      "插入语：I think",
      "宾语从句（内层）：what they're doing"
    ],
    "verbs": [
      {
        "chunk": "are altering",
        "gloss": "正在改变（把结构改掉）",
        "dir": "flat"
      },
      {
        "chunk": "understand",
        "gloss": "明白（把事理收进认知）",
        "dir": "in"
      },
      {
        "chunk": "are doing",
        "gloss": "在做（行为本身）",
        "dir": "flat"
      },
      {
        "chunk": "think",
        "gloss": "认为（判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "absolutely",
        "judge": "递进：把“改变”的程度加到满格"
      },
      {
        "word": "even",
        "judge": "递进：连当事人自己都不明白，程度更进一层"
      },
      {
        "word": "beyond",
        "judge": "比较基准：以“他们自己的理解”为基准，实际影响超出此基准"
      }
    ],
    "reading": "年轻人 对 食物链 造成超出自我认知的改动，方向往外（影响扩散出去）",
    "predict": "若出题，正确项必是“年轻人正深刻改变食品链、影响超预期”方向",
    "gist10": "年轻人重塑食物链",
    "traps": [
      {
        "type": "过度推断",
        "text": "他们已经完全掌控食品链",
        "by": "beyond what … even they understand（超出理解不等于掌控）"
      },
      {
        "type": "字面含义",
        "text": "altering 是把食物链修好",
        "by": "altering the food chain（是改变结构，不是修补）"
      },
      {
        "type": "偷换概念",
        "text": "说话人认为年轻人不懂环保",
        "by": "even they understand what they're doing（说的是没意识到影响之大）"
      }
    ]
  }
};

window.KAOYAN_VERB_2022.reading2 = {
  "y2022-r2-p1-s1": {
    "clauses": [
      "主句：More Americans are opting",
      "非谓语（不定式）：to work well into retirement（作 opting 的宾语）",
      "同位语：a growing trend（回指前句现象）",
      "定语从句：that threatens to upend the old workforce model",
      "非谓语（不定式）：to upend the old workforce model（作 threatens 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "are opting",
        "gloss": "正选择（主动做出决定）",
        "dir": "flat"
      },
      {
        "chunk": "work (well into retirement)",
        "gloss": "继续工作（留在职场里）",
        "dir": "in"
      },
      {
        "chunk": "threatens",
        "gloss": "预示威胁（尚未发生）",
        "dir": "flat"
      },
      {
        "chunk": "to upend",
        "gloss": "掀翻、颠覆（把旧模式推倒）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "well into",
        "judge": "钉范围：把工作时间钉在“远超退休年龄”这一段，而非退休那一刻"
      },
      {
        "word": "that",
        "judge": "钉范围：把定语收紧到 trend 这一现象上，不修饰 Americans"
      }
    ],
    "reading": "更多美国人 对 退休年龄 做出“继续工作”的选择，方向往里（留在劳动力队伍）；若出题，正确项必是“退休后仍在工作的人变多”方向",
    "predict": "若出题，正确项必是“越来越多美国人选择退休后继续工作”方向",
    "gist10": "更多人退休后仍工作",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "美国人提前退休的趋势在加强",
        "by": "opting to work well into retirement（是往后延，不是提前退）"
      },
      {
        "type": "偷换概念",
        "text": "威胁来自越来越多年轻人涌入职场",
        "by": "More Americans … work well into retirement（主体是年长在职者）"
      },
      {
        "type": "过度推断",
        "text": "旧的劳动力模式已经被颠覆",
        "by": "threatens to upend（只是有威胁，尚未发生）"
      }
    ]
  },
  "y2022-r2-p2-s1": {
    "clauses": [
      "主句：One in three Americans have, or plan to have, a job",
      "定语从句：who are at least 40",
      "非谓语（不定式）：to have（作 plan 的宾语）",
      "非谓语（不定式）：to prepare for a longer life（目的状语）",
      "非谓语（过去分词）：conducted by Harris Poll for TD Ameritrade（修饰 survey）"
    ],
    "verbs": [
      {
        "chunk": "have a job",
        "gloss": "已经有工作（处在在职状态）",
        "dir": "in"
      },
      {
        "chunk": "plan to have",
        "gloss": "打算有（未来意图）",
        "dir": "flat"
      },
      {
        "chunk": "are (at least 40)",
        "gloss": "是（年龄判定）",
        "dir": "flat"
      },
      {
        "chunk": "to prepare for",
        "gloss": "为……做准备（提前储备）",
        "dir": "in"
      },
      {
        "chunk": "conducted",
        "gloss": "开展了（调查取证）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "钉范围：把两类人（已在做／打算做）分开计数，不合并成一种"
      },
      {
        "word": "according to",
        "judge": "钉范围：把结论来源钉在这份调查上"
      },
      {
        "word": "at least",
        "judge": "钉范围：把年龄下限钉在 40 岁"
      }
    ],
    "reading": "调查 对 40 岁以上美国人 统计出“三人中有一人退休后仍工作或打算工作”，方向往里（继续留在职场）；若出题，正确项必是“相当比例的美国人愿在退休后工作”方向",
    "predict": "若出题，正确项必是“比例不小的人退休后仍工作或打算工作”方向",
    "gist10": "三人中一人退休后工作",
    "traps": [
      {
        "type": "偷换概念",
        "text": "超过一半的退休者身体状况适合工作",
        "by": "One in three … at least 40（比例与对象都不对）"
      },
      {
        "type": "正反颠倒",
        "text": "三分之一的美国人乐于提前退休",
        "by": "in retirement / plan to have a job（是退休后继续干，不是提前退）"
      },
      {
        "type": "以偏概全",
        "text": "所有美国人都打算退休后工作",
        "by": "One in three（只是三分之一，且限 40 岁以上）"
      }
    ]
  },
  "y2022-r2-p2-s2": {
    "clauses": [
      "主句（倒装）：Even more surprising is that …",
      "主语从句：that more than half of “unretirees” … said …",
      "同位语：those who plan to work in retirement or went back to work after retiring",
      "定语从句：who plan to work in retirement",
      "宾语从句（省略 that）：they would be employed in their later years",
      "让步状语从句：even if they had enough money to settle down",
      "非谓语（不定式）：to work / to settle down"
    ],
    "verbs": [
      {
        "chunk": "is (surprising)",
        "gloss": "是（对现象作判定）",
        "dir": "flat"
      },
      {
        "chunk": "plan to work",
        "gloss": "计划继续工作（留在职场）",
        "dir": "in"
      },
      {
        "chunk": "went back to work",
        "gloss": "重返工作（回到岗位）",
        "dir": "in"
      },
      {
        "chunk": "said",
        "gloss": "表示（陈述态度）",
        "dir": "flat"
      },
      {
        "chunk": "would be employed",
        "gloss": "仍会被雇用（继续在职）",
        "dir": "in"
      },
      {
        "chunk": "had",
        "gloss": "拥有（钱够用）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Even more surprising",
        "judge": "递进：在上一句的比例之上再加一层更强的证据"
      },
      {
        "word": "even if",
        "judge": "让步只取主句：钱够也退让，“仍会工作”才是结论"
      },
      {
        "word": "more than half",
        "judge": "钉范围：限定为过半，不是全部"
      }
    ],
    "reading": "“退而不休者” 对 工作 表现出“钱够也要继续干”的态度，方向往里（主动留在职场）；若出题，正确项必是“多数退而不休者不为钱也愿继续工作”方向",
    "predict": "若出题，正确项必是“他们继续工作不只是因为缺钱”方向",
    "gist10": "过半退而不休者不为钱",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "多数退而不休者是因为钱不够才工作",
        "by": "even if they had enough money（钱够也照干）"
      },
      {
        "type": "以偏概全",
        "text": "所有退休者都打算继续工作",
        "by": "more than half of “unretirees”（只限这一子集）"
      },
      {
        "type": "偷换概念",
        "text": "调查说明老年人身体更健康了",
        "by": "would be employed（只说会继续被雇用，未提健康）"
      }
    ]
  },
  "y2022-r2-p3-s1": {
    "clauses": [
      "主句：Financial needs aren’t the only culprit",
      "介词短语：for the “unretirement” trend（修饰 culprit，限定归因对象）"
    ],
    "verbs": [
      {
        "chunk": "aren’t",
        "gloss": "不是（否定判定）",
        "dir": "flat"
      },
      {
        "chunk": "aren’t the only culprit",
        "gloss": "不是唯一元凶（只否唯一性，不否存在）",
        "dir": "flat"
      },
      {
        "chunk": "culprit for the trend",
        "gloss": "对该趋势负有责任（把原因指向钱）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not … the only",
        "judge": "钉范围：只把“唯一”否掉，给其他原因留出位置"
      },
      {
        "word": "for",
        "judge": "钉范围：把归因对象钉在“退而不休”这股趋势上"
      }
    ],
    "reading": "句子 对 经济需要 作出“不是唯一原因”的判定，方向中性（既不否定也不独占归因）；若出题，正确项必是“还有非经济原因”方向",
    "predict": "若出题，正确项必是“退休后工作不只因缺钱”方向",
    "gist10": "钱不是唯一原因",
    "traps": [
      {
        "type": "字面含义",
        "text": "经济需要完全不是原因",
        "by": "the only（否的是“唯一”，不是“是”）"
      },
      {
        "type": "正反颠倒",
        "text": "经济需要是唯一原因",
        "by": "aren’t the only culprit"
      },
      {
        "type": "答非所问",
        "text": "文章在本句列出了具体有哪些其他原因",
        "by": "本句只说“不止钱”，其他原因留到下一句"
      }
    ]
  },
  "y2022-r2-p3-s2": {
    "clauses": [
      "主句：Other reasons include personal fulfillment",
      "插入语（介词短语）：according to the study",
      "非谓语（动名词）：staying mentally fit / preventing boredom / avoiding depression（such as 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "include",
        "gloss": "包括（把原因纳入清单）",
        "dir": "in"
      },
      {
        "chunk": "staying mentally fit",
        "gloss": "保持头脑敏锐（维持状态）",
        "dir": "in"
      },
      {
        "chunk": "preventing boredom",
        "gloss": "预防无聊（把无聊挡在外面）",
        "dir": "out"
      },
      {
        "chunk": "avoiding depression",
        "gloss": "避开抑郁（远离低落）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "according to",
        "judge": "钉范围：把这份原因清单的来源钉在该研究上"
      },
      {
        "word": "such as",
        "judge": "钉范围：三项只是 fulfillment 的例示，不是全部内容"
      },
      {
        "word": "or",
        "judge": "钉范围：防无聊与避抑郁可择其一，不要求同时做到"
      }
    ],
    "reading": "研究 对 退休动因 补充了“个人价值感”这类非经济原因，方向往里（往人自身需求收）；若出题，正确项必是“存在非经济动因”方向",
    "predict": "若出题，正确项必是“人们退休后工作也为了精神满足”方向",
    "gist10": "还有精神层面的原因",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有退而不休者都是为了精神满足",
        "by": "Other reasons（只是补充的一组原因，钱仍在列）"
      },
      {
        "type": "无中生有",
        "text": "研究证明工作能治愈抑郁",
        "by": "avoiding depression（只是“避免”，不是“治愈”）"
      },
      {
        "type": "偷换概念",
        "text": "保持健康是退休后工作的首要原因",
        "by": "include（只是列入清单，未排首位）"
      }
    ]
  },
  "y2022-r2-p4-s1": {
    "clauses": [
      "引述主句：said Christine Russell",
      "直接引语（作前置宾语）：The concept of retirement is evolving",
      "同位语：senior manager of retirement at TD Ameritrade",
      "介词短语：of retirement / at TD Ameritrade（修饰身份名词）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（界定概念）",
        "dir": "flat"
      },
      {
        "chunk": "is evolving",
        "gloss": "正在演变（持续变化中）",
        "dir": "flat"
      },
      {
        "chunk": "said",
        "gloss": "说（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "of retirement",
        "judge": "钉范围：把“演变”的对象钉在退休这个概念上，不是别的概念"
      },
      {
        "word": "at TD Ameritrade",
        "judge": "钉范围：把说话人的身份钉在该公司，供读者判断其立场"
      }
    ],
    "reading": "拉塞尔 对 退休概念 给出“正在演变”的判断，方向中性（只描述变化）；若出题，正确项必是“退休的定义正在改变”方向",
    "predict": "若出题，正确项必是“人们对退休的理解正在变化”方向",
    "gist10": "退休概念正在变化",
    "traps": [
      {
        "type": "偷换概念",
        "text": "退休制度正在被取消",
        "by": "the concept（变的是概念，不是制度）"
      },
      {
        "type": "过度推断",
        "text": "拉塞尔认为退休已经不存在",
        "by": "is evolving（只是演变，未说消失）"
      },
      {
        "type": "无中生有",
        "text": "拉塞尔主张推迟法定退休年龄",
        "by": "全句只谈概念演变，未提任何政策"
      }
    ]
  },
  "y2022-r2-p4-s2": {
    "clauses": [
      "主句：It is not just about finances",
      "指代：It = the concept of retirement（承接上句）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定问题性质）",
        "dir": "flat"
      },
      {
        "chunk": "is not just",
        "gloss": "不止是（部分否定，留出其他因素）",
        "dir": "flat"
      },
      {
        "chunk": "(about) finances",
        "gloss": "关乎钱（把范围指向财务）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not just",
        "judge": "钉范围：把钱这一因素从“唯一”降为“之一”，不否掉钱"
      }
    ],
    "reading": "说话人 对 退休问题 给出“不止是钱”的界定，方向中性（不否钱、只否唯一）；若出题，正确项必是“退休还涉及非财务因素”方向",
    "predict": "若出题，正确项必是“钱不是唯一考量”方向",
    "gist10": "退休不止是钱的事",
    "traps": [
      {
        "type": "字面含义",
        "text": "退休跟钱没有关系",
        "by": "not just（是“不止”，不是“不是”）"
      },
      {
        "type": "正反颠倒",
        "text": "钱是退休唯一要考虑的因素",
        "by": "not just about finances"
      },
      {
        "type": "答非所问",
        "text": "这句话给出了具体的理财建议",
        "by": "全句只界定范围，没有任何建议内容"
      }
    ]
  },
  "y2022-r2-p4-s3": {
    "clauses": [
      "主句：The value of work is also driving folks",
      "非谓语（不定式）：to continue working（宾语补足语）",
      "非谓语（动名词）：working（continue 的宾语）",
      "介词短语：past retirement（时间状语）"
    ],
    "verbs": [
      {
        "chunk": "the value of work",
        "gloss": "工作本身有价值（人认可其价值）",
        "dir": "flat"
      },
      {
        "chunk": "is driving",
        "gloss": "正推动、促使（往外施压）",
        "dir": "out"
      },
      {
        "chunk": "to continue working",
        "gloss": "继续工作（留在岗位）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在钱之外再加一个动因"
      },
      {
        "word": "past",
        "judge": "钉范围：把“继续工作”钉在退休年龄之后"
      }
    ],
    "reading": "工作的价值 对 人们 施以“继续工作”的推力，方向往里（把人留在职场）；若出题，正确项必是“工作价值也是留任动因”方向",
    "predict": "若出题，正确项必是“非经济因素促人继续工作”方向",
    "gist10": "工作价值推人继续干",
    "traps": [
      {
        "type": "偷换概念",
        "text": "工作的价值体现在工资高低上",
        "by": "the value of work（与 finances 对举，指非经济价值）"
      },
      {
        "type": "正反颠倒",
        "text": "人们因工作价值降低而退出职场",
        "by": "is driving … to continue（是推动继续，不是推动退出）"
      },
      {
        "type": "过度推断",
        "text": "所有人都因热爱工作而不退休",
        "by": "also driving folks（只是一项动因，未说所有人）"
      }
    ]
  },
  "y2022-r2-p5-s1": {
    "clauses": [
      "主句：One reason（名词性提示，冒号前无谓语）",
      "解释分句：Americans are living longer",
      "介词短语：for the change / in retirement patterns（修饰 reason 与 change）"
    ],
    "verbs": [
      {
        "chunk": "One reason for",
        "gloss": "是……的一个原因（归因）",
        "dir": "flat"
      },
      {
        "chunk": "are living",
        "gloss": "活着（持续状态）",
        "dir": "flat"
      },
      {
        "chunk": "living longer",
        "gloss": "活得更久（寿命延长）",
        "dir": "flat"
      },
      {
        "chunk": "the change in retirement patterns",
        "gloss": "退休模式在改变（现象存在）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "for",
        "judge": "钉范围：把“原因”钉在这次变化上，不是泛泛而谈"
      },
      {
        "word": "in retirement patterns",
        "judge": "钉范围：限定变化发生的领域是退休模式"
      }
    ],
    "reading": "句子 把 退休模式变化 归因于“寿命延长”，方向中性（纯陈述因果）；若出题，正确项必是“长寿推动退休模式改变”方向",
    "predict": "若出题，正确项必是“寿命变长是退休模式变化的原因之一”方向",
    "gist10": "长寿是原因之一",
    "traps": [
      {
        "type": "以偏概全",
        "text": "寿命延长是退休模式变化的唯一原因",
        "by": "One reason（只是原因之一）"
      },
      {
        "type": "偷换概念",
        "text": "美国人口总量在增长",
        "by": "living longer（是寿命变长，不是人口变多）"
      },
      {
        "type": "过度推断",
        "text": "所有美国人都延迟退休",
        "by": "living longer（只说寿命，未说人人延退）"
      }
    ]
  },
  "y2022-r2-p5-s2": {
    "clauses": [
      "主句：Older Americans are the fastest-growing segment",
      "定语化形容词：fastest-growing（= that is growing fastest）",
      "介词短语：of the U.S. workforce（修饰 segment）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定归类）",
        "dir": "flat"
      },
      {
        "chunk": "are also",
        "gloss": "同时也是（并列递进判定）",
        "dir": "flat"
      },
      {
        "chunk": "fastest-growing",
        "gloss": "增长最快（人数上升）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：承接上句，再添一条支撑证据"
      },
      {
        "word": "of the U.S. workforce",
        "judge": "钉范围：把比较的整体限定为美国劳动力，不是全体人口"
      }
    ],
    "reading": "年长美国人 在 美国劳动力 中成为增长最快的部分，方向中性（描述占比上升）；若出题，正确项必是“老年劳动者占比上升”方向",
    "predict": "若出题，正确项必是“老年劳动力增长最快”方向",
    "gist10": "老年劳动力增长最快",
    "traps": [
      {
        "type": "偷换概念",
        "text": "美国劳动力整体增长最快",
        "by": "segment of the workforce（增长的是其中一部分）"
      },
      {
        "type": "过度推断",
        "text": "老年人已占劳动力的多数",
        "by": "the fastest-growing（说增速，不说占比最大）"
      },
      {
        "type": "无中生有",
        "text": "年轻人因此失去就业机会",
        "by": "全句没有提到年轻人"
      }
    ]
  },
  "y2022-r2-p5-s3": {
    "clauses": [
      "主句：The percentage has doubled",
      "介词短语：of retirement-age people（修饰 percentage）",
      "介词短语：in the labor force（修饰 people）",
      "介词短语：over the past three decades（时间状语）"
    ],
    "verbs": [
      {
        "chunk": "has doubled",
        "gloss": "翻了一番（比例扩大）",
        "dir": "in"
      },
      {
        "chunk": "doubled over the past three decades",
        "gloss": "三十年间持续翻倍（累积上升）",
        "dir": "in"
      },
      {
        "chunk": "in the labor force",
        "gloss": "处在劳动力队伍中（被计入）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "over the past three decades",
        "judge": "钉范围：把变化限定在近三十年这个区间"
      },
      {
        "word": "in the labor force",
        "judge": "钉范围：限定统计口径是“在劳动力队伍中”，不是全体老人"
      },
      {
        "word": "of retirement-age people",
        "judge": "钉范围：限定统计对象是退休年龄段人口"
      }
    ],
    "reading": "退休年龄人口 的劳动力参与比例 三十年间翻倍，方向往里（更多老人被纳入劳动力）；若出题，正确项必是“老年人在劳动力中占比明显上升”方向",
    "predict": "若出题，正确项必是“退休年龄人口的在职比例上升”方向",
    "gist10": "老年劳动力占比翻倍",
    "traps": [
      {
        "type": "偷换概念",
        "text": "退休年龄人口总数翻倍",
        "by": "The percentage of … in the labor force（翻倍的是参与比例）"
      },
      {
        "type": "过度推断",
        "text": "所有退休年龄的人都在工作",
        "by": "The percentage（只是比例，远未到全部）"
      },
      {
        "type": "无中生有",
        "text": "美国的出生率持续下降",
        "by": "全句没有出生率信息"
      }
    ]
  },
  "y2022-r2-p5-s4": {
    "clauses": [
      "主句：About 20% of people 65 and older were in the workforce",
      "后置定语：65 and older（修饰 people）",
      "补充说明（省略 which was）：up from an all-time low of 10%",
      "介词短语：in February 2019 / from an all-time low / of 10% / in January 1985 / according to …"
    ],
    "verbs": [
      {
        "chunk": "were",
        "gloss": "是、处在（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "were in the workforce",
        "gloss": "身处劳动力队伍中（在职）",
        "dir": "in"
      },
      {
        "chunk": "up from",
        "gloss": "从……升上来（比例扩大）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "up from",
        "judge": "比较基准：拿 1985 年的 10% 当对比基准"
      },
      {
        "word": "all-time",
        "judge": "钉范围：把低点钉成“历史最低”这一极值，加强对比力度"
      },
      {
        "word": "according to",
        "judge": "钉范围：把数据来源钉在 United Income"
      },
      {
        "word": "65 and older",
        "judge": "钉范围：把统计对象钉在 65 岁及以上"
      }
    ],
    "reading": "65 岁以上人口 在劳动力中的占比 从历史低点回升到约 20%，方向往里（更多人留在职场）；若出题，正确项必是“老年在职比例显著回升”方向",
    "predict": "若出题，正确项必是“与 1985 年相比老年在职比例明显上升”方向",
    "gist10": "老年在职比例升到两成",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "老年在职比例从 20% 降到了 10%",
        "by": "up from an all-time low of 10%（是从 10% 升到 20%）"
      },
      {
        "type": "偷换概念",
        "text": "65 岁以上人口中有 10% 从未工作过",
        "by": "of 10% 修饰 an all-time low（说的是 1985 年的比例）"
      },
      {
        "type": "过度推断",
        "text": "这一比例今后还会继续上升",
        "by": "只给了 2019 年 2 月一个时点，没有预测"
      }
    ]
  },
  "y2022-r2-p6-s1": {
    "clauses": [
      "主句：Americans are boosting their savings",
      "原因状语（介词短语）：because of longer life spans",
      "非谓语（不定式）：to preserve their nest eggs（目的状语）",
      "插入引述句：the TD Ameritrade study showed",
      "定语从句：which surveyed 2,000 adults between 40 to 79"
    ],
    "verbs": [
      {
        "chunk": "are boosting",
        "gloss": "提高、增加（把储蓄往上抬）",
        "dir": "in"
      },
      {
        "chunk": "to preserve",
        "gloss": "保住（守住已有的钱）",
        "dir": "in"
      },
      {
        "chunk": "showed",
        "gloss": "显示（给出证据）",
        "dir": "flat"
      },
      {
        "chunk": "surveyed",
        "gloss": "调查了（收集数据）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Because of",
        "judge": "钉范围（因果）：把增加储蓄的原因钉在寿命延长上"
      },
      {
        "word": "also",
        "judge": "递进：在继续工作之外再加一条应对动作"
      },
      {
        "word": "between 40 to 79",
        "judge": "钉范围：限定受访者的年龄段"
      }
    ],
    "reading": "美国人 对 储蓄 因寿命延长而加大投入，方向往里（把钱收进养老储备）；若出题，正确项必是“寿命延长推动储蓄增加”方向",
    "predict": "若出题，正确项必是“为养老而增加储蓄”方向",
    "gist10": "寿命变长促人多存钱",
    "traps": [
      {
        "type": "偷换概念",
        "text": "美国人因收入下降才存钱",
        "by": "Because of longer life spans（原因是寿命，不是收入）"
      },
      {
        "type": "过度推断",
        "text": "所有美国人都开始攒养老钱",
        "by": "Americans are also boosting（群体倾向，未说人人）"
      },
      {
        "type": "无中生有",
        "text": "调查发现美国人后悔退休太早",
        "by": "surveyed 2,000 adults（只做调查，未提后悔）"
      }
    ]
  },
  "y2022-r2-p6-s2": {
    "clauses": [
      "主句：Six in 10 “unretirees” are increasing their savings",
      "介词短语（原因／目的）：in anticipation of a longer life"
    ],
    "verbs": [
      {
        "chunk": "are increasing",
        "gloss": "正在增加（把储蓄抬高）",
        "dir": "in"
      },
      {
        "chunk": "in anticipation of",
        "gloss": "预料到（提前准备）",
        "dir": "in"
      },
      {
        "chunk": "anticipate a longer life",
        "gloss": "预判寿命更长（预期）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "in anticipation of",
        "judge": "钉范围（因果）：把增加储蓄的动因钉在“预期更长寿”上"
      },
      {
        "word": "Six in 10",
        "judge": "钉范围：把比例钉在六成，不是全部"
      }
    ],
    "reading": "退而不休者 对 储蓄 因预期长寿而加大投入，方向往里（钱收进养老储备）；若出题，正确项必是“多数退而不休者为长寿而多存钱”方向",
    "predict": "若出题，正确项必是“六成退而不休者在增加储蓄”方向",
    "gist10": "六成退而不休者多存钱",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有美国人都因长寿而多存钱",
        "by": "Six in 10 “unretirees”（限这一群体、这一比例）"
      },
      {
        "type": "正反颠倒",
        "text": "退而不休者因长寿而减少储蓄",
        "by": "are increasing"
      },
      {
        "type": "偷换概念",
        "text": "他们把钱都投进了股市",
        "by": "increasing their savings（只提增加储蓄，未提渠道）"
      }
    ]
  },
  "y2022-r2-p6-s3": {
    "clauses": [
      "主句：Among the most popular ways is by reducing …",
      "省略关系词的定语从句：they are doing this（修饰 ways）",
      "插入句：the company said",
      "非谓语（动名词）：reducing their overall expenses / securing life insurance / maximizing their contributions",
      "介词短语：to retirement accounts（修饰 contributions）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定方式）",
        "dir": "flat"
      },
      {
        "chunk": "doing this",
        "gloss": "这样做（增加储蓄）",
        "dir": "in"
      },
      {
        "chunk": "reducing",
        "gloss": "削减（把开支压下去）",
        "dir": "in"
      },
      {
        "chunk": "securing",
        "gloss": "取得、落实（把保险拿到手）",
        "dir": "in"
      },
      {
        "chunk": "maximizing",
        "gloss": "最大化（把缴款顶到上限）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Among",
        "judge": "钉范围：限定在“最流行的几种做法之中”，不指全部方式"
      },
      {
        "word": "or",
        "judge": "钉范围：三种做法可择一或并用，不要求同时做到"
      },
      {
        "word": "the company said",
        "judge": "钉范围：把说法来源钉在该公司，不是作者判断"
      }
    ],
    "reading": "退而不休者 对 开支与缴款 做“节流 + 加缴”的处理，方向往里（收紧支出、把钱收进退休账户）；若出题，正确项必是“靠少花钱等方式多存钱”方向",
    "predict": "若出题，正确项必是“增加储蓄主要靠削减开支等手段”方向",
    "gist10": "靠省钱买保险多缴款",
    "traps": [
      {
        "type": "偷换概念",
        "text": "他们靠投资股票增加储蓄",
        "by": "reducing expenses / securing insurance / contributions（未提股票）"
      },
      {
        "type": "答非所问",
        "text": "他们靠多打零工来增加收入",
        "by": "全句只讲节流与缴款，未提兼职"
      },
      {
        "type": "以偏概全",
        "text": "所有退而不休者都用这三种办法",
        "by": "Among the most popular ways（是最流行的几种，不是全部）"
      }
    ]
  },
  "y2022-r2-p8-s1": {
    "clauses": [
      "主句：many people are preparing to do so",
      "定语从句：who are opting to work in retirement",
      "非谓语（不定式）：to work（opting 的宾语）/ to do so（preparing 的宾语）",
      "原因状语从句：because they are worried about making ends meet in their later years",
      "非谓语（动名词）：making ends meet（介词 about 的宾语）",
      "同位语：a co-founder at Baltimore-based financial-planning firm Facet Wealth"
    ],
    "verbs": [
      {
        "chunk": "are opting",
        "gloss": "选择（主动决定）",
        "dir": "flat"
      },
      {
        "chunk": "to work in retirement",
        "gloss": "退休后继续工作（留在职场）",
        "dir": "in"
      },
      {
        "chunk": "are preparing",
        "gloss": "做准备（提前安排）",
        "dir": "in"
      },
      {
        "chunk": "are worried",
        "gloss": "担心（忧虑状态）",
        "dir": "flat"
      },
      {
        "chunk": "making ends meet",
        "gloss": "收支相抵（勉强维持）",
        "dir": "flat"
      },
      {
        "chunk": "said",
        "gloss": "说（引述判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Unfortunately",
        "judge": "态度：先定下负面基调，后面的原因才是真判断"
      },
      {
        "word": "because",
        "judge": "钉范围（因果）：把继续工作的动因钉在“担心入不敷出”上"
      },
      {
        "word": "who",
        "judge": "钉范围：限定这批人只是“选择退休后工作”的那部分"
      }
    ],
    "reading": "这批人 对 退休后工作 是被“担心入不敷出”推着走，方向反（看似主动，实则被迫）；若出题，正确项必是“不少人因经济担忧而非自愿延退”方向",
    "predict": "若出题，正确项必是“他们继续工作出于对晚年生活的担忧”方向",
    "gist10": "不少人因担忧才继续干",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这些人退休后工作是出于热爱",
        "by": "Unfortunately / worried about making ends meet"
      },
      {
        "type": "以偏概全",
        "text": "所有美国老年人都入不敷出",
        "by": "many people（只是不少人，未说全部）"
      },
      {
        "type": "偷换概念",
        "text": "他们担心的是医疗费用太高",
        "by": "making ends meet（泛指收支相抵，未点医疗）"
      }
    ]
  },
  "y2022-r2-p8-s2": {
    "clauses": [
      "主句：He suggested",
      "宾语从句：preretirees should speak with a financial adviser",
      "非谓语（不定式）：to set long-term financial goals（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "suggested",
        "gloss": "建议（给出主张）",
        "dir": "out"
      },
      {
        "chunk": "should speak with",
        "gloss": "应当去咨询（向人请教）",
        "dir": "in"
      },
      {
        "chunk": "to set",
        "gloss": "设定（把目标定下来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把建议内容整块框进宾语从句"
      },
      {
        "word": "to",
        "judge": "钉范围（目的）：说明找顾问是为了设定长期目标"
      }
    ],
    "reading": "他 对 临退休者 提出“找顾问、定长期目标”的建议，方向正（给出可执行的对策）；若出题，正确项必是“临退休者需要提前规划”方向",
    "predict": "若出题，正确项必是“很多人退休前准备不足、需要专业规划”方向",
    "gist10": "临退休者应早做规划",
    "traps": [
      {
        "type": "过度推断",
        "text": "只要找了顾问就一定能安享晚年",
        "by": "suggested（只是建议做法，未保证结果）"
      },
      {
        "type": "偷换概念",
        "text": "他建议已经退休的人重新工作",
        "by": "preretirees（是临退休者，不是已退休者）"
      },
      {
        "type": "无中生有",
        "text": "他建议推迟法定退休年龄",
        "by": "全句只提咨询顾问、设定目标，未提政策"
      }
    ]
  },
  "y2022-r2-p9-s1": {
    "clauses": [
      "主句：The most challenging moments are getting married, starting a family and retiring",
      "非谓语（动名词）：getting married / starting a family / retiring（并列表语）",
      "引述：Weiss said",
      "介词短语：in life（修饰 moments）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定归类）",
        "dir": "flat"
      },
      {
        "chunk": "getting married",
        "gloss": "结婚（进入新身份）",
        "dir": "in"
      },
      {
        "chunk": "starting a family",
        "gloss": "组建家庭（纳入新成员）",
        "dir": "in"
      },
      {
        "chunk": "retiring",
        "gloss": "退休（退出职场）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and ultimately",
        "judge": "递进：把退休排在最后，强调它是终极一环"
      },
      {
        "word": "in life",
        "judge": "钉范围：限定在人生范围内，不是某段职业生涯"
      }
    ],
    "reading": "说话人 把 退休 与结婚、成家并列为人生最大挑战，方向中性（只描述难度，不带褒贬）；若出题，正确项必是“退休是人生重大转折之一”方向",
    "predict": "若出题，正确项必是“退休被视为人生最难的时刻之一”方向",
    "gist10": "退休是人生大难关",
    "traps": [
      {
        "type": "字面含义",
        "text": "退休比结婚更容易应付",
        "by": "The most challenging moments … and ultimately retiring（三者并列，无难易排序）"
      },
      {
        "type": "偷换概念",
        "text": "退休是人生唯一的大事",
        "by": "moments（只是并列的几个时刻之一）"
      },
      {
        "type": "过度推断",
        "text": "韦斯认为人不该退休",
        "by": "只说难，未说反对"
      }
    ]
  },
  "y2022-r2-p9-s2": {
    "clauses": [
      "主句：It is not just a financial decision, but an emotional one",
      "省略：but 之后省略 is（= but it is an emotional one）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定性质）",
        "dir": "flat"
      },
      {
        "chunk": "is not just",
        "gloss": "不只是（部分否定，留出更高一层）",
        "dir": "flat"
      },
      {
        "chunk": "is … an emotional one",
        "gloss": "更是情感决定（把重心推向情感）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "not just … but",
        "judge": "取前舍后：财务只是铺垫，重心在 but 后的情感"
      }
    ],
    "reading": "说话人 对 退休决定 重新定性为“情感重于财务”，方向往里（转向人内心）；若出题，正确项必是“退休更多是情感层面的决定”方向",
    "predict": "若出题，正确项必是“不能只用钱来解释退休决定”方向",
    "gist10": "退休不止是财务决定",
    "traps": [
      {
        "type": "字面含义",
        "text": "退休只关乎情感，与钱无关",
        "by": "not just（只是“不止”，钱仍是其中一项）"
      },
      {
        "type": "答非所问",
        "text": "这句话说明了退休后的收入来源",
        "by": "an emotional one（讲决定性质，未列收入来源）"
      },
      {
        "type": "以偏概全",
        "text": "所有人都把退休当成情感问题",
        "by": "It’s … a decision（泛论这个决定的性质，未限定人群）"
      }
    ]
  },
  "y2022-r2-p9-s3": {
    "clauses": [
      "主句：Many people believe",
      "宾语从句（省略 that）：they can’t retire"
    ],
    "verbs": [
      {
        "chunk": "believe",
        "gloss": "认为（主观认定）",
        "dir": "flat"
      },
      {
        "chunk": "retire",
        "gloss": "退休（退出职场）",
        "dir": "out"
      },
      {
        "chunk": "can’t retire",
        "gloss": "退不了休（被现实挡住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "can’t",
        "judge": "钉范围：把“退休”从意愿问题改成能力／条件问题"
      }
    ],
    "reading": "许多人 对 退休 认定“退不了”，方向反（被迫留在职场）；若出题，正确项必是“不少人认为退休难以实现”方向",
    "predict": "若出题，正确项必是“很多人觉得自己无法退休”方向",
    "gist10": "许多人退不了休",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "很多人不愿退休",
        "by": "can’t（是不能，不是不愿）"
      },
      {
        "type": "过度推断",
        "text": "所有人都无法退休",
        "by": "Many people（只是一部分人）"
      },
      {
        "type": "无中生有",
        "text": "他们退休后打算继续工作",
        "by": "believe they can’t retire（只说不认为自己能退，未谈退后计划）"
      }
    ]
  }
};

window.KAOYAN_VERB_2022.reading3 = {
  "y2022-r3-p1-s1": {
    "clauses": [
      "主句：We have all encountered them",
      "并列成分：both … and 并列 personal 与 professional 两个形容词，修饰 lives",
      "无从句、无非谓语：全句只有一个谓语 have encountered"
    ],
    "verbs": [
      {
        "chunk": "have encountered",
        "gloss": "已经遇到过（至今累积的经历）",
        "dir": "flat"
      },
      {
        "chunk": "all encountered",
        "gloss": "人人都撞上过（all 强调无一例外）",
        "dir": "flat"
      },
      {
        "chunk": "encountered them",
        "gloss": "与这些套路正面交手（them 指下文的暗黑模式）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "both … and",
        "judge": "递进：私人与职业两面都算，范围直接加满"
      },
      {
        "word": "all",
        "judge": "钉范围：把「遇过」的主体限定为全体，不留例外"
      }
    ],
    "reading": "我们 对 这类套路 全体亲身遭遇过，方向中性（只陈述普遍性，未下褒贬）",
    "predict": "若出题，正确项必是「这类做法很普遍、人人遇过」方向",
    "gist10": "人人生活里都遇过",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这类做法只出现在职场场景",
        "by": "in both our personal and professional lives"
      },
      {
        "type": "过度推断",
        "text": "所有人都被它们害得很惨",
        "by": "encountered（只说遇上，未说受损程度）"
      },
      {
        "type": "无中生有",
        "text": "本句已给出暗黑模式的定义",
        "by": "them（本句只有代词，定义在第三段）"
      }
    ]
  },
  "y2022-r3-p1-s2": {
    "clauses": [
      "主句：Think about the times（祈使句，主语省略）",
      "定语从句（省略 when）：you felt tricked or frustrated by a membership or subscription",
      "定语从句：that had a seamless sign-up process but was later difficult to cancel",
      "非谓语（不定式）：to cancel（补足 difficult，构成 difficult to do）"
    ],
    "verbs": [
      {
        "chunk": "Think about",
        "gloss": "想一想（把读者拉回自身经历）",
        "dir": "flat"
      },
      {
        "chunk": "felt tricked",
        "gloss": "被耍了（判断被引进商家设好的套）",
        "dir": "in"
      },
      {
        "chunk": "had a seamless sign-up process",
        "gloss": "具备顺滑的注册流程（门开得很大）",
        "dir": "in"
      },
      {
        "chunk": "was later difficult to cancel",
        "gloss": "后来难以取消（把人关在里面）",
        "dir": "in"
      },
      {
        "chunk": "cancel",
        "gloss": "取消、退出（想往外走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：seamless 是诱饵，重心落在 later difficult to cancel"
      },
      {
        "word": "or",
        "judge": "钉范围：tricked 与 frustrated 择一即可，两种感受都算数"
      },
      {
        "word": "later",
        "judge": "钉范围：把矛盾固定在「入会之后」这个时间点上"
      }
    ],
    "reading": "商家 对 用户 先用顺滑注册引人进门、再用高门槛卡住出口，方向反（对用户不利）",
    "predict": "若出题，正确项必是「注册容易、退出困难」方向",
    "gist10": "注册容易取消难",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "入会与退会同样顺畅",
        "by": "but was later difficult to cancel"
      },
      {
        "type": "偷换概念",
        "text": "用户因价格太高而放弃订阅",
        "by": "tricked or frustrated / difficult to cancel（讲的是流程，不是价格）"
      },
      {
        "type": "字面含义",
        "text": "用户被实实在在骗走了一笔钱",
        "by": "tricked（此处指被流程误导，未提财产损失）"
      }
    ]
  },
  "y2022-r3-p2-s1": {
    "clauses": [
      "主句：Something can be complicated",
      "定语从句：that should be simple and transparent",
      "介词短语（方式状语）：in ways",
      "定语从句：that impair consumer choice（修饰 ways，作主语）"
    ],
    "verbs": [
      {
        "chunk": "should be",
        "gloss": "本应是（按理如此）",
        "dir": "flat"
      },
      {
        "chunk": "can be complicated",
        "gloss": "可能被搞得复杂（把简单事往绕里收）",
        "dir": "in"
      },
      {
        "chunk": "impair",
        "gloss": "损害、削弱（把选择能力削掉）",
        "dir": "out"
      },
      {
        "chunk": "impair consumer choice",
        "gloss": "侵害消费者的选择权",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "intentionally or unintentionally",
        "judge": "钉范围：两种动机都算，不论故意与否都要算账"
      },
      {
        "word": "can",
        "judge": "钉范围：讲可能性，不是断言必然发生"
      },
      {
        "word": "should",
        "judge": "比较基准：以「本应简单透明」为参照，反衬现实的复杂"
      }
    ],
    "reading": "复杂化 对 消费者的选择 造成削弱，方向反（把简单的事做成损害）",
    "predict": "若出题，正确项必是「这些设计损害消费者选择」方向",
    "gist10": "复杂化损害选择",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "复杂化提升了用户的自主选择",
        "by": "impair consumer choice"
      },
      {
        "type": "过度推断",
        "text": "所有复杂设计都是商家故意为之",
        "by": "intentionally or unintentionally"
      },
      {
        "type": "偷换概念",
        "text": "复杂化损害的是消费者的钱包",
        "by": "impair consumer choice（是选择权，不是钱财）"
      }
    ]
  },
  "y2022-r3-p2-s2": {
    "clauses": [
      "主句：These are examples",
      "介词短语（后置定语）：of dark patterns（非从句，无谓语）",
      "无从句、无非谓语：全句仅一个系动词 are"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（归类判定）",
        "dir": "flat"
      },
      {
        "chunk": "are examples of",
        "gloss": "是……的实例（把上文归入该类）",
        "dir": "in"
      },
      {
        "chunk": "These are",
        "gloss": "这些即（把前两句体验收拢归档）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "of",
        "judge": "钉范围：把 examples 限定在 dark patterns 这一类，不是泛泛举例"
      }
    ],
    "reading": "上文那些体验 被 归入 dark patterns 一类，方向中性（只做定义归类）",
    "predict": "若出题，正确项必是「上述做法属于暗黑模式」方向",
    "gist10": "这些就是暗黑模式",
    "traps": [
      {
        "type": "无中生有",
        "text": "暗黑模式是法律条文里的正式罪名",
        "by": "examples（只做举例归类，未提法律定性）"
      },
      {
        "type": "以偏概全",
        "text": "所有会员套路都是暗黑模式",
        "by": "These（只指上文那几例）"
      },
      {
        "type": "答非所问",
        "text": "本句解释了暗黑模式为何屡禁不止",
        "by": "are examples of（只归类，不讲原因）"
      }
    ]
  },
  "y2022-r3-p3-s1": {
    "clauses": [
      "主句：\"dark patterns\" is a catch-all term",
      "非谓语（过去分词）：First coined in 2010 by …（状语，被动，逻辑主语为术语）",
      "定语从句：that manipulate user interfaces",
      "非谓语（不定式）：to influence the decision-making ability of users（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "coined",
        "gloss": "首创、造出（把新词推到公众面前）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（定义判定）",
        "dir": "flat"
      },
      {
        "chunk": "manipulate",
        "gloss": "操纵（把界面当作暗手）",
        "dir": "in"
      },
      {
        "chunk": "influence",
        "gloss": "影响（把用户往设定方向拨）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "First",
        "judge": "钉范围：标明这是该术语最早的来源，不是后来的引申"
      },
      {
        "word": "for practices",
        "judge": "钉范围：把 term 的外延死死限在「做法」上，不是泛指现象"
      },
      {
        "word": "to influence",
        "judge": "钉范围：说明操纵界面的目的指向决策能力，不是审美"
      }
    ],
    "reading": "该术语 对 操纵界面的做法 作统括命名，方向反（把这些做法定性为干预用户决策）",
    "predict": "若出题，正确项必是「暗黑模式指操纵界面、影响用户决策的做法」方向",
    "gist10": "暗黑模式指操纵界面",
    "traps": [
      {
        "type": "偷换概念",
        "text": "暗黑模式指界面设计的美观程度",
        "by": "manipulate user interfaces（是操纵，不是审美）"
      },
      {
        "type": "正反颠倒",
        "text": "暗黑模式帮助用户做出更好决策",
        "by": "influence the decision-making ability（是干预，不是帮助）"
      },
      {
        "type": "无中生有",
        "text": "该术语由监管机构立法确立",
        "by": "coined … by user experience expert（是专家提出，非立法）"
      }
    ]
  },
  "y2022-r3-p3-s2": {
    "clauses": [
      "主句：Brignull identifies 12 types of common dark patterns",
      "非谓语（现在分词）：ranging from … to …（后置修饰 types）",
      "定语从句：where a user experience seems easy and intuitive but turns difficult",
      "时间状语从句：when the user tries to get out",
      "非谓语（不定式）：to get out（作 tries 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "identifies",
        "gloss": "列出、认定（把 12 种摆出来）",
        "dir": "out"
      },
      {
        "chunk": "ranging from … to …",
        "gloss": "覆盖从……到……（划定区间）",
        "dir": "flat"
      },
      {
        "chunk": "seems easy and intuitive",
        "gloss": "看起来好用直观（表象）",
        "dir": "flat"
      },
      {
        "chunk": "turns difficult",
        "gloss": "变难（把人卡住）",
        "dir": "in"
      },
      {
        "chunk": "tries to get out",
        "gloss": "试图退出（想往外走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：start 时的 easy 是让步，turns difficult 才是重点"
      },
      {
        "word": "from … to",
        "judge": "钉范围：只给列举区间的两端，中间类别未逐一列出"
      },
      {
        "word": "when",
        "judge": "钉范围：只在用户想退出这一情形下才变难"
      }
    ],
    "reading": "暗黑模式 对 用户 先给顺滑入口、再卡住出口，方向反",
    "predict": "若出题，正确项必是「入门容易、退出困难」方向",
    "gist10": "进门容易出门难",
    "traps": [
      {
        "type": "以偏概全",
        "text": "12 种暗黑模式全都属于蟑螂旅馆型",
        "by": "ranging from … to …（roach motel 只是其中一端）"
      },
      {
        "type": "正反颠倒",
        "text": "蟑螂旅馆型设计让退出更顺畅",
        "by": "turns difficult when the user tries to get out"
      },
      {
        "type": "过度推断",
        "text": "用户一旦注册就永远无法注销",
        "by": "tries to get out（只是难，不是不可能）"
      }
    ]
  },
  "y2022-r3-p4-s1": {
    "clauses": [
      "主句：researchers found that …",
      "宾语从句：about one in 10 employs these design practices",
      "介词短语（状语 + 后置定语）：In a 2019 study of …（非从句，无谓语）"
    ],
    "verbs": [
      {
        "chunk": "found",
        "gloss": "发现（拿出证据）",
        "dir": "flat"
      },
      {
        "chunk": "employs",
        "gloss": "使用、采用（把套路用上）",
        "dir": "in"
      },
      {
        "chunk": "employs these design practices",
        "gloss": "把这些设计手法落到页面上",
        "dir": "in"
      },
      {
        "chunk": "about one in 10",
        "gloss": "约占十分之一（比例判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In a 2019 study",
        "judge": "钉范围：结论只出自这项 2019 年研究的样本"
      },
      {
        "word": "about",
        "judge": "钉范围：约数，不是精确比例"
      },
      {
        "word": "these",
        "judge": "钉范围：指回上文的 12 种暗黑模式，不是别的设计"
      }
    ],
    "reading": "约十分之一的页面 对 用户 施加了这类设计，方向反（普遍存在且对用户不利）",
    "predict": "若出题，正确项必是「这些设计相当普遍」方向",
    "gist10": "十分之一页面在用",
    "traps": [
      {
        "type": "偷换概念",
        "text": "十分之一的网站因此倒闭",
        "by": "employs these design practices（是用手法，不是倒闭）"
      },
      {
        "type": "过度推断",
        "text": "绝大多数网站都在使用暗黑模式",
        "by": "one in 10（是十分之一，不是多数）"
      },
      {
        "type": "无中生有",
        "text": "研究证明暗黑模式已经违法",
        "by": "found that … employs（只统计使用比例，未作法律判断）"
      }
    ]
  },
  "y2022-r3-p4-s2": {
    "clauses": [
      "主句：the concept of dark patterns is still not well understood",
      "让步状语从句（省略）：Though (dark patterns are) widely prevalent",
      "被动结构：is … understood（be + 过去分词作谓语，非独立非谓语）"
    ],
    "verbs": [
      {
        "chunk": "is prevalent",
        "gloss": "普遍存在（到处都在用）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（对概念作状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "is not well understood",
        "gloss": "尚未被真正理解（认知没跟上）",
        "dir": "in"
      },
      {
        "chunk": "understood",
        "gloss": "被读懂（把意思收进认知）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Though",
        "judge": "让步只取主句：普遍不普遍先放一边，主句「仍不被理解」才是立场"
      },
      {
        "word": "still",
        "judge": "钉范围：把时间拉到「到如今还没」"
      },
      {
        "word": "not well",
        "judge": "钉范围：否定程度（不够好），不是全盘否定"
      }
    ],
    "reading": "普遍使用 与 公众理解 之间形成落差，方向反（常见却没人真懂）",
    "predict": "若出题，正确项必是「暗黑模式常见但人们认识不足」方向",
    "gist10": "常见却没人真懂",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "暗黑模式已被公众充分理解",
        "by": "still not well understood"
      },
      {
        "type": "以偏概全",
        "text": "所有人都完全不懂暗黑模式",
        "by": "not well（程度不够，非全然不懂）"
      },
      {
        "type": "偷换概念",
        "text": "暗黑模式本身并不普遍",
        "by": "Though widely prevalent（让步已承认普遍）"
      }
    ]
  },
  "y2022-r3-p4-s3": {
    "clauses": [
      "主句：Business and nonprofit leaders should be aware of dark patterns and (should) try …",
      "非谓语（不定式）：to avoid the gray areas（作 try 的宾语）",
      "定语从句（省略关系词）：they engender（修饰 the gray areas）"
    ],
    "verbs": [
      {
        "chunk": "should be aware of",
        "gloss": "应当认识到（把风险收进视野）",
        "dir": "in"
      },
      {
        "chunk": "try",
        "gloss": "设法、努力",
        "dir": "flat"
      },
      {
        "chunk": "avoid",
        "gloss": "避开（把灰色地带挡在外面）",
        "dir": "out"
      },
      {
        "chunk": "engender",
        "gloss": "产生、生出（造出灰色地带）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：aware 只是认知，try to avoid 才是行动，重心后移"
      },
      {
        "word": "should",
        "judge": "钉范围：应然要求，不是既成事实"
      }
    ],
    "reading": "业界领导者 对 暗黑模式 须先认知再回避，方向正（要求主动收手）",
    "predict": "若出题，正确项必是「企业应认识并避开灰色地带」方向",
    "gist10": "业界应避灰色地带",
    "traps": [
      {
        "type": "答非所问",
        "text": "本句要求政府出面立法禁止",
        "by": "Business and nonprofit leaders（主体是业界，不是政府）"
      },
      {
        "type": "偷换概念",
        "text": "灰色地带由领导者自己制造",
        "by": "they engender（they 指 dark patterns）"
      },
      {
        "type": "过度推断",
        "text": "只要避开灰色地带就能彻底消除暗黑模式",
        "by": "try to avoid（只是努力避开，未说消除）"
      }
    ]
  },
  "y2022-r3-p5-s1": {
    "clauses": [
      "主句：Where is the line（特殊疑问句，Where 前置）",
      "介词短语（后置定语）：between ethical, persuasive design and dark patterns",
      "无从句、无非谓语：全句仅一个系动词 is"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是、在于（判定界限所在）",
        "dir": "flat"
      },
      {
        "chunk": "Where is",
        "gloss": "在哪里（追问分界位置）",
        "dir": "flat"
      },
      {
        "chunk": "is the line between",
        "gloss": "划界于两者之间（把二者隔开）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "between … and",
        "judge": "钉范围：把问题限定在这两端之间的分界，不是别处"
      },
      {
        "word": "Where",
        "judge": "钉范围：问的是位置与标准，不是有没有这条线"
      }
    ],
    "reading": "作者 对 劝导设计与暗黑模式的分界 提出追问，方向中性（只提问，未下判断）",
    "predict": "若出题，正确项必是「伦理劝导与暗黑模式界限模糊、需要厘清」方向",
    "gist10": "界线到底在哪",
    "traps": [
      {
        "type": "字面含义",
        "text": "文章在问地图上分界线的位置",
        "by": "between ethical, persuasive design and dark patterns（是抽象界限）"
      },
      {
        "type": "答非所问",
        "text": "本句已给出界限的明确答案",
        "by": "Where is …?（疑问句，只提问未作答）"
      },
      {
        "type": "偷换概念",
        "text": "界线划在 ethical 与 persuasive 之间",
        "by": "between … design and dark patterns（两端是设计与暗黑模式）"
      }
    ]
  },
  "y2022-r3-p5-s2": {
    "clauses": [
      "主句：Businesses should engage in conversations … and (should) include …",
      "非谓语（不定式）：to review their privacy policy（目的状语）",
      "介词短语（插入状语）：in the discussion（夹在谓语与后置宾语之间）",
      "形容词短语后置：responsible for …（省略 who are，分别修饰两类人）"
    ],
    "verbs": [
      {
        "chunk": "should engage in",
        "gloss": "应当参与（把自己放进对话）",
        "dir": "in"
      },
      {
        "chunk": "review",
        "gloss": "审查（把政策翻一遍找问题）",
        "dir": "in"
      },
      {
        "chunk": "include",
        "gloss": "纳入（把人拉进讨论）",
        "dir": "in"
      },
      {
        "chunk": "responsible for",
        "gloss": "负责（对着某摊事担责）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "to review",
        "judge": "钉范围：说明谈话的目的是审查隐私政策，不是泛泛交流"
      },
      {
        "word": "as well as",
        "judge": "递进：在设计与技术人员之外，再加营销与广告一方"
      },
      {
        "word": "and",
        "judge": "并列：engage 与 include 两个动作同受 should 支配"
      }
    ],
    "reading": "企业 对 内部各团队 主动拉进同一场讨论，方向正（向内整合、共同担责）",
    "predict": "若出题，正确项必是「与相关团队沟通协作」方向",
    "gist10": "多方一起谈才管用",
    "traps": [
      {
        "type": "偷换概念",
        "text": "企业应把问题交给独立第三方机构",
        "by": "with IT, compliance, risk, and legal teams（是内部团队）"
      },
      {
        "type": "以偏概全",
        "text": "只需法务团队审查隐私政策即可",
        "by": "as well as the marketers and advertisers（还要设计与营销）"
      },
      {
        "type": "答非所问",
        "text": "企业应直接砍掉所有订阅类产品",
        "by": "review their privacy policy / include … in the discussion（讲流程，不讲砍产品）"
      }
    ]
  },
  "y2022-r3-p5-s3": {
    "clauses": [
      "主句：Any or all these teams can play a role",
      "介词短语：in creating or avoiding \"digital deception\"（修饰 role）",
      "非谓语（动名词）：creating or avoiding \"digital deception\"（作 in 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "can play a role",
        "gloss": "能起作用（有份参与）",
        "dir": "flat"
      },
      {
        "chunk": "creating",
        "gloss": "制造（把欺骗做出来）",
        "dir": "out"
      },
      {
        "chunk": "avoiding",
        "gloss": "避免（把欺骗挡在门外）",
        "dir": "out"
      },
      {
        "chunk": "play a role in creating",
        "gloss": "在制造中出力（往里推一把）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "钉范围：任一或全部都算，不把责任限定在某一个团队"
      },
      {
        "word": "in creating or avoiding",
        "judge": "比较基准：把一正一反两种结果并列，衡量同一批团队"
      }
    ],
    "reading": "这些团队 对 数字欺骗 既可能制造也可能避免，方向双向（责任落在人身上，不在一处）",
    "predict": "若出题，正确项必是「各团队都参与其中、责任全覆盖」方向",
    "gist10": "谁都能造也能防",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "只有技术团队与数字欺骗有关",
        "by": "Any or all these teams"
      },
      {
        "type": "过度推断",
        "text": "这些团队一定在制造数字欺骗",
        "by": "creating or avoiding（两种可能并列）"
      },
      {
        "type": "字面含义",
        "text": "digital deception 指网络诈骗犯罪",
        "by": "digital deception（语境指界面上的欺骗性设计）"
      }
    ]
  },
  "y2022-r3-p6-s1": {
    "clauses": [
      "主句：Lawmakers and regulators are starting to address the ambiguity",
      "非谓语（不定式）：to address the ambiguity（作 starting 的宾语）",
      "介词短语（后置定语 + 状语）：around dark patterns / at the state level"
    ],
    "verbs": [
      {
        "chunk": "are starting",
        "gloss": "正开始（刚起步）",
        "dir": "flat"
      },
      {
        "chunk": "to address",
        "gloss": "着手处理（把问题接过来）",
        "dir": "in"
      },
      {
        "chunk": "address the ambiguity",
        "gloss": "厘清模糊地带（把说不清的收窄）",
        "dir": "in"
      },
      {
        "chunk": "are slowly starting",
        "gloss": "缓慢启动（动作有，节奏拖）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "slowly",
        "judge": "钉范围：限定节奏——动作有了，但很慢"
      },
      {
        "word": "most recently",
        "judge": "钉范围：给出时间上限，最新一步停在州层面"
      }
    ],
    "reading": "立法与监管者 对 暗黑模式 才开始缓慢介入，方向正（承认有必要，但力度不足）",
    "predict": "若出题，正确项必是「监管已起步但仍迟缓、主要在州层面」方向",
    "gist10": "监管刚起步且慢",
    "traps": [
      {
        "type": "过度推断",
        "text": "联邦已全面立法禁止暗黑模式",
        "by": "at the state level / slowly starting"
      },
      {
        "type": "正反颠倒",
        "text": "监管者完全无视暗黑模式",
        "by": "are slowly starting to address"
      },
      {
        "type": "答非所问",
        "text": "本句说明了暗黑模式的技术原理",
        "by": "address the ambiguity（讲监管动作，不讲技术）"
      }
    ]
  },
  "y2022-r3-p6-s2": {
    "clauses": [
      "主句：the California Attorney General announced the approval of additional regulations",
      "定语从句：that \"ensure that …\"（修饰 regulations）",
      "宾语从句：consumers will not be confused or misled",
      "时间状语（省略主语）：when seeking to exercise their data privacy rights",
      "非谓语（不定式）：to exercise their data privacy rights（作 seeking 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "announced",
        "gloss": "宣布（把决定放出来）",
        "dir": "out"
      },
      {
        "chunk": "ensure",
        "gloss": "确保（把结果兜住）",
        "dir": "in"
      },
      {
        "chunk": "will not be confused",
        "gloss": "不被弄糊涂（认知不被搅乱）",
        "dir": "in"
      },
      {
        "chunk": "misled",
        "gloss": "被误导（被引到错的方向）",
        "dir": "out"
      },
      {
        "chunk": "exercise",
        "gloss": "行使（把权利拿出来用）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把 ensure 的主语锁定为 regulations，不是 CCPA"
      },
      {
        "word": "when",
        "judge": "钉范围：只在行使数据隐私权这一场景下适用"
      },
      {
        "word": "not … or",
        "judge": "钉范围：迷惑与误导两种损害被一并排除"
      }
    ],
    "reading": "加州总检察长 对 企业 以法规强制其不得迷惑用户，方向正（保护消费者）",
    "predict": "若出题，正确项必是「法规旨在保护消费者不被欺骗」方向",
    "gist10": "加州立法护消费者",
    "traps": [
      {
        "type": "偷换概念",
        "text": "法规赋予企业数据隐私权",
        "by": "exercise their data privacy rights（权利主体是消费者）"
      },
      {
        "type": "正反颠倒",
        "text": "法规允许企业在注册时适度误导用户",
        "by": "will not be confused or misled"
      },
      {
        "type": "无中生有",
        "text": "该法规由联邦议会统一制定",
        "by": "California Attorney General / at the state level（州层面）"
      }
    ]
  },
  "y2022-r3-p6-s3": {
    "clauses": [
      "主句一：The regulations aim to ban dark patterns",
      "非谓语（不定式）：to ban dark patterns（作 aim 的宾语）",
      "主句二：this means prohibiting companies from using …",
      "非谓语（动名词）：prohibiting / using / forcing（分别作 means 的宾语、from 的宾语、such as 的宾语）",
      "非谓语（不定式）：to click through … / (to) listen to …（作 forcing 的宾补）",
      "定语从句：why they shouldn't opt out"
    ],
    "verbs": [
      {
        "chunk": "aim to ban",
        "gloss": "旨在禁止（把做法挡在门外）",
        "dir": "out"
      },
      {
        "chunk": "prohibiting",
        "gloss": "禁止（不许用）",
        "dir": "out"
      },
      {
        "chunk": "using",
        "gloss": "使用（把措辞、步骤用上）",
        "dir": "in"
      },
      {
        "chunk": "forcing",
        "gloss": "强迫（把人推向某个动作）",
        "dir": "in"
      },
      {
        "chunk": "opt out",
        "gloss": "选择退出（往外走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "this means",
        "judge": "递进：把上句的「禁止」具体化，不留模糊"
      },
      {
        "word": "such as",
        "judge": "钉范围：所举只是例示，不是全部情形"
      },
      {
        "word": "why",
        "judge": "钉范围：限定 reasons 的内容就是「为什么不该退出」"
      }
    ],
    "reading": "法规 对 企业 禁止用困惑措辞与多余步骤卡人，方向正（把出口让给用户）",
    "predict": "若出题，正确项必是「法规禁止用困惑措辞和多余步骤阻碍退出」方向",
    "gist10": "法规封杀退出障碍",
    "traps": [
      {
        "type": "偷换概念",
        "text": "法规禁止企业设置注册流程",
        "by": "opt out / click through multiple screens（管的是退出，不是注册）"
      },
      {
        "type": "以偏概全",
        "text": "法规把所有劝导性设计都视为违法",
        "by": "confusing language or unnecessary steps（只禁这两类）"
      },
      {
        "type": "字面含义",
        "text": "法规要求企业向用户讲清不能退出的理由",
        "by": "listen to reasons why they shouldn't opt out（是被迫听，不是被要求讲）"
      }
    ]
  },
  "y2022-r3-p7-s1": {
    "clauses": [
      "主句：there is a need for greater accountability",
      "时间状语从句：As more states consider promulgating additional regulations",
      "非谓语（动名词）：promulgating additional regulations（作 consider 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "consider",
        "gloss": "考虑（把方案放进议程）",
        "dir": "in"
      },
      {
        "chunk": "promulgating",
        "gloss": "颁布（把法规推出去）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "存在（there be 判定）",
        "dir": "flat"
      },
      {
        "chunk": "need",
        "gloss": "需要（缺口要补）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "As",
        "judge": "钉范围：以「更多州在考虑立法」为背景条件，随其推进而成立"
      },
      {
        "word": "from within",
        "judge": "钉范围：责任来源限定在业界内部，不是外部强加"
      }
    ],
    "reading": "外部立法推进 对 业界 形成内部自律压力，方向正（要求业界自己担责）",
    "predict": "若出题，正确项必是「业界需主动承担更多责任」方向",
    "gist10": "立法推进倒逼自律",
    "traps": [
      {
        "type": "偷换概念",
        "text": "责任应由州政府一力承担",
        "by": "from within the business community"
      },
      {
        "type": "正反颠倒",
        "text": "各州已停止制定新法规",
        "by": "consider promulgating（还在考虑阶段）"
      },
      {
        "type": "过度推断",
        "text": "新法规已经生效实施",
        "by": "consider（只是考虑，尚未颁布）"
      }
    ]
  },
  "y2022-r3-p7-s2": {
    "clauses": [
      "主句：Dark patterns can be addressed on a self-regulatory basis",
      "条件状语从句：if organizations hold themselves accountable",
      "介词短语（并列宾语）：not just to legal requirements but also to industry best practices and standards"
    ],
    "verbs": [
      {
        "chunk": "can be addressed",
        "gloss": "可被处理（问题被接手）",
        "dir": "in"
      },
      {
        "chunk": "hold themselves accountable",
        "gloss": "自我担责（把责任压在自己身上）",
        "dir": "in"
      },
      {
        "chunk": "self-regulatory",
        "gloss": "自我约束（自己管自己）",
        "dir": "in"
      },
      {
        "chunk": "hold … to legal requirements",
        "gloss": "对法律要求负责（守底线）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：自律可行只是让步，only if 后的条件才是重点"
      },
      {
        "word": "only if",
        "judge": "钉范围：把可行性死死限定在双层问责这一条件上"
      },
      {
        "word": "not just … but also",
        "judge": "递进：法律要求是底线，行业标准是加码"
      }
    ],
    "reading": "行业 对 自身 以自律加双层问责处理暗黑模式，方向正（向内自我约束）",
    "predict": "若出题，正确项必是「关键在于企业自律与主动担责」方向",
    "gist10": "自律须双层担责",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "只要出台法律要求就能解决暗黑模式",
        "by": "but only if organizations hold themselves accountable"
      },
      {
        "type": "以偏概全",
        "text": "自律只需满足法律底线",
        "by": "not just to legal requirements but also to industry best practices"
      },
      {
        "type": "过度推断",
        "text": "自我监管一定能根除暗黑模式",
        "by": "can be addressed（可以处理，未说根除）"
      }
    ]
  }
};

window.KAOYAN_VERB_2022.reading4 = {
  "y2022-r4-p1-s1": {
    "clauses": [
      "主句：scientists are unsure",
      "让步状语从句：Although ethics classes are common around the world",
      "宾语从句（if 引导）：their lessons can actually change behavior",
      "分句二（分号并列）：evidence either way is weak",
      "非谓语（-ing）：relying on ...（伴随状语）"
    ],
    "verbs": [
      {
        "chunk": "are common",
        "gloss": "普遍存在（描述现状）",
        "dir": "flat"
      },
      {
        "chunk": "are unsure",
        "gloss": "不确定（判定悬置）",
        "dir": "flat"
      },
      {
        "chunk": "can actually change",
        "gloss": "真能改变（能否推动行为）",
        "dir": "flat"
      },
      {
        "chunk": "is weak",
        "gloss": "薄弱（判定证据不足）",
        "dir": "flat"
      },
      {
        "chunk": "relying on",
        "gloss": "依赖（把结论寄托于某类证据）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Although",
        "judge": "让步只取主句：课程普遍是让步，科学家不确定才是立场"
      },
      {
        "word": "if",
        "judge": "钉范围：把宾语从句限定为「是否」这一疑问内容"
      },
      {
        "word": "either way",
        "judge": "钉范围：正反两类证据都算进来，无一向占优"
      }
    ],
    "reading": "科学家 对 伦理课效果 判定为不确定，方向中性（证据两头都站不住）",
    "predict": "若出题，正确项必是「效果难以判定」方向",
    "gist10": "伦理课效果尚无定论",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "伦理课已被证明能有效改变行为",
        "by": "evidence either way is weak"
      },
      {
        "type": "偷换概念",
        "text": "证据薄弱说明这些课程本身质量差",
        "by": "contrived laboratory tests or sometimes unreliable self-reports（弱在方法，不在课程）"
      },
      {
        "type": "过度推断",
        "text": "伦理课根本无法改变任何行为",
        "by": "are unsure（只是不确定，并未下否定结论）"
      }
    ]
  },
  "y2022-r4-p1-s2": {
    "clauses": [
      "主句：a new study found that ...",
      "非谓语（-ed）：published in Cognition（后置定语，修饰 study）",
      "宾语从句：a single ethics lesson may have had lasting effects"
    ],
    "verbs": [
      {
        "chunk": "found",
        "gloss": "发现（给出新证据）",
        "dir": "flat"
      },
      {
        "chunk": "published",
        "gloss": "发表（把成果公之于众）",
        "dir": "out"
      },
      {
        "chunk": "may have had",
        "gloss": "可能产生了（推测）",
        "dir": "flat"
      },
      {
        "chunk": "lasting effects",
        "gloss": "效果持续留存",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：舍上句「证据薄弱」，取本句「有新证据」"
      },
      {
        "word": "in at least one real-world situation",
        "judge": "钉范围：只限真实情境，且仅「至少一个」，不外推"
      }
    ],
    "reading": "新研究 对 单堂伦理课 给出「可能持久有效」的判断，方向正",
    "predict": "若出题，正确项必是「真实情境下确有效果」方向",
    "gist10": "新研究称效果或持久",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "新研究否定了伦理课的作用",
        "by": "found that ... may have had lasting effects"
      },
      {
        "type": "过度推断",
        "text": "伦理课的效果已被证实永久有效",
        "by": "may have had（推测）+ at least one（仅一个情境）"
      },
      {
        "type": "以偏概全",
        "text": "所有伦理课在所有情境中都有效",
        "by": "in at least one real-world situation"
      }
    ]
  },
  "y2022-r4-p2-s1": {
    "clauses": [
      "主句：The researchers investigated one class session's impact",
      "介词短语（后置修饰 impact）：on eating meat",
      "动名词（-ing）：eating（作 on 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "investigated",
        "gloss": "考察（研究动作）",
        "dir": "flat"
      },
      {
        "chunk": "impact on",
        "gloss": "对……施加影响（作用到行为上）",
        "dir": "in"
      },
      {
        "chunk": "eating meat",
        "gloss": "吃肉（摄入行为）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "on",
        "judge": "钉范围：把影响锁定在「吃肉」这一行为上"
      }
    ],
    "reading": "研究者 对 一节课 考察其作用于吃肉行为的效果，方向中性",
    "predict": "若出题，正确项必是「研究聚焦吃肉行为」方向",
    "gist10": "研究考察吃肉行为",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究者考察的是一节课的教学质量",
        "by": "impact on eating meat（考察对象是吃肉行为）"
      },
      {
        "type": "无中生有",
        "text": "研究已证明伦理课能减少吃肉",
        "by": "investigated（只讲考察，尚未给结论）"
      },
      {
        "type": "过度推断",
        "text": "研究者只调查了一所大学的一节课",
        "by": "one class session（限一节课，四班规模在下句）"
      }
    ]
  },
  "y2022-r4-p2-s2": {
    "clauses": [
      "主句：They chose this particular behavior for three reasons",
      "插入语 + 同位语：according to study co-author Eric Schwitzgebel, a philosopher at the University of California, Riverside",
      "冒号后三个并列分句：students' attitudes are variable and unstable / behavior is easily measurable / ethics literature largely agrees that ...",
      "宾语从句：that eating less meat is good（作 agrees 的宾语）",
      "原因状语从句：because it reduces environmental harm and animal suffering"
    ],
    "verbs": [
      {
        "chunk": "chose",
        "gloss": "选定（圈定研究对象）",
        "dir": "flat"
      },
      {
        "chunk": "are variable and unstable",
        "gloss": "多变不稳（态度漂移）",
        "dir": "flat"
      },
      {
        "chunk": "is easily measurable",
        "gloss": "易于测量（可量化）",
        "dir": "flat"
      },
      {
        "chunk": "largely agrees",
        "gloss": "大体认同（形成共识）",
        "dir": "in"
      },
      {
        "chunk": "reduces",
        "gloss": "减少（压低危害与痛苦）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "for three reasons",
        "judge": "钉范围：把下文三句锁定为「理由」而非结论"
      },
      {
        "word": "according to",
        "judge": "钉范围：标明信息出自合著者本人"
      },
      {
        "word": "because",
        "judge": "递进：由「少吃肉是好事」加码到「为什么好」"
      },
      {
        "word": "and",
        "judge": "钉范围：环境危害与动物痛苦两项都算，缺一不可"
      }
    ],
    "reading": "研究者 对 吃肉行为 给出三点选材理由，方向中性偏正（该行为适合做实验）",
    "predict": "若出题，正确项必是「行为易测量、态度易变」方向",
    "gist10": "选肉食行为有三理由",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究者选吃肉是因为它在学生中很普遍",
        "by": "behavior is easily measurable（理由是易测，不是普遍）"
      },
      {
        "type": "答非所问",
        "text": "他们选这一行为是因为伦理课常讲这个话题",
        "by": "students' attitudes ... are variable and unstable"
      },
      {
        "type": "以偏概全",
        "text": "所有伦理文献都认定少吃肉是好事",
        "by": "largely agrees（大体一致，并非全部）"
      }
    ]
  },
  "y2022-r4-p2-s3": {
    "clauses": [
      "主句：Half of the students read ..., watched ... and joined ...",
      "介词短语（修饰主语）：of the students / in four large philosophy classes",
      "副词状语：optionally（限定 watched 为可选）"
    ],
    "verbs": [
      {
        "chunk": "read",
        "gloss": "阅读（把观点摄入）",
        "dir": "in"
      },
      {
        "chunk": "optionally watched",
        "gloss": "可选地观看（非强制接收）",
        "dir": "in"
      },
      {
        "chunk": "joined",
        "gloss": "加入（走进讨论场）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "optionally",
        "judge": "钉范围：看视频只是可选项，不覆盖全体"
      },
      {
        "word": "and",
        "judge": "递进：三件事叠加成一套完整干预"
      }
    ],
    "reading": "半数学生 对 文章、视频与讨论 依次接收，方向往里（把观点收进自身）",
    "predict": "若出题，正确项必是「实验组接受了完整的伦理干预」方向",
    "gist10": "半数学生接受干预",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有学生都被要求看完视频",
        "by": "optionally（仅可选）"
      },
      {
        "type": "偷换概念",
        "text": "这半学生讨论的是慈善捐赠",
        "by": "on the ethics of factory-farmed meat（慈善是另一半）"
      },
      {
        "type": "无中生有",
        "text": "视频 11 分钟是效果产生的原因",
        "by": "an 11-minute video（只交代时长，未论因果）"
      }
    ]
  },
  "y2022-r4-p2-s4": {
    "clauses": [
      "主句：The other half focused on charitable giving",
      "介词短语（作 focused 的宾语）：on charitable giving",
      "状语副词（句末）：instead（表替代）"
    ],
    "verbs": [
      {
        "chunk": "focused on",
        "gloss": "专注于（把注意力收拢）",
        "dir": "in"
      },
      {
        "chunk": "focused on charitable giving",
        "gloss": "把话题改到慈善捐赠上",
        "dir": "in"
      },
      {
        "chunk": "giving",
        "gloss": "捐赠（把钱物给出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "instead",
        "judge": "取前舍后：舍上句「讨论肉类伦理」，取本句「转向慈善」"
      },
      {
        "word": "The other",
        "judge": "比较基准：与上一句的 Half 对照分组"
      }
    ],
    "reading": "另一半学生 对 慈善捐赠 集中注意力，方向中性（与实验组形成对照）",
    "predict": "若出题，正确项必是「对照组讨论的是慈善而非吃肉」方向",
    "gist10": "另一组改谈慈善",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "两组学生都讨论了吃肉伦理",
        "by": "The other half ... instead"
      },
      {
        "type": "偷换概念",
        "text": "另一半学生被要求实际捐款",
        "by": "focused on（只是讨论主题，未做捐款）"
      },
      {
        "type": "无中生有",
        "text": "慈善组的干预效果更好",
        "by": "本句只交代话题，未做任何效果比较"
      }
    ]
  },
  "y2022-r4-p2-s5": {
    "clauses": [
      "主句：the researchers studied their anonymized meal-card purchases",
      "非谓语（-ed）：unknown to the students（状语）",
      "补充说明（无谓语）：nearly 14,000 receipts for almost 500 students"
    ],
    "verbs": [
      {
        "chunk": "studied",
        "gloss": "查调分析（把数据收进来）",
        "dir": "in"
      },
      {
        "chunk": "unknown",
        "gloss": "不知情（状态描述）",
        "dir": "flat"
      },
      {
        "chunk": "anonymized",
        "gloss": "匿名处理（抹去身份）",
        "dir": "in"
      },
      {
        "chunk": "purchases",
        "gloss": "消费购买（钱花出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Then",
        "judge": "钉范围：标明研究动作的时序在后"
      },
      {
        "word": "unknown to",
        "judge": "钉范围：附加「学生不知情」这一前提条件"
      },
      {
        "word": "for that semester",
        "judge": "钉范围：把记录限定在一学期内"
      }
    ],
    "reading": "研究者 对 学生消费记录 秘密查调，方向往里（把数据收进来）",
    "predict": "若出题，正确项必是「研究以客观消费数据为依据」方向",
    "gist10": "暗中查调餐卡消费",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究者调查的是学生的考试成绩",
        "by": "meal-card purchases（查的是餐卡消费）"
      },
      {
        "type": "无中生有",
        "text": "学生事先同意被观察",
        "by": "unknown to the students（恰是不知情）"
      },
      {
        "type": "过度推断",
        "text": "14,000 份收据意味着 14,000 名学生",
        "by": "for almost 500 students"
      }
    ]
  },
  "y2022-r4-p3-s1": {
    "clauses": [
      "第一分句：Schwitzgebel predicted (that) the intervention would have no effect",
      "第二分句：he had previously found that ...",
      "宾语从句一：the intervention would have no effect",
      "宾语从句二：ethics professors do not differ from other professors",
      "非谓语（-ing）：including voting rates, blood donation and returning library books"
    ],
    "verbs": [
      {
        "chunk": "predicted",
        "gloss": "预测（先给判断）",
        "dir": "flat"
      },
      {
        "chunk": "would have no effect",
        "gloss": "判定毫无作用",
        "dir": "flat"
      },
      {
        "chunk": "had previously found",
        "gloss": "此前已发现（拿出旧证据）",
        "dir": "flat"
      },
      {
        "chunk": "do not differ from",
        "gloss": "与他者持平、无差别",
        "dir": "flat"
      },
      {
        "chunk": "returning library books",
        "gloss": "归还图书（把书交回）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "previously",
        "judge": "钉范围：把证据的时间钉在预测之前"
      },
      {
        "word": "including",
        "judge": "钉范围：把「一系列行为」具体收到三项举例内"
      },
      {
        "word": "on a range of behaviors",
        "judge": "钉范围：限定比较只在这类行为上成立"
      }
    ],
    "reading": "施维茨格贝尔 对 干预效果 判定为零，方向中性（预期不会奏效）",
    "predict": "若出题，正确项必是「教授知行无差别、单堂课难奏效」方向",
    "gist10": "教授知行并无差别",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "伦理学教授的行为比其他人更道德",
        "by": "do not differ from other professors"
      },
      {
        "type": "偷换概念",
        "text": "这项比较的是教授们的教学水平",
        "by": "voting rates, blood donation and returning library books（比的是日常行为）"
      },
      {
        "type": "过度推断",
        "text": "干预已被证明完全无效",
        "by": "predicted（只是他的预测）"
      }
    ]
  },
  "y2022-r4-p4-s1": {
    "clauses": [
      "主句：meal purchases decreased from 52 to 45 percent",
      "定语从句：who discussed meat ethics",
      "非谓语（-ing）：containing meat（后置定语）",
      "并列分句：this effect held steady for the study's duration of several weeks"
    ],
    "verbs": [
      {
        "chunk": "discussed",
        "gloss": "讨论（把话题摊开在众人面前）",
        "dir": "out"
      },
      {
        "chunk": "decreased",
        "gloss": "下降（摄入量压低）",
        "dir": "in"
      },
      {
        "chunk": "containing",
        "gloss": "含有（成分构成）",
        "dir": "flat"
      },
      {
        "chunk": "held steady",
        "gloss": "保持稳定（不回落）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：舍上句「不会有效」，取本句「确有下降」"
      },
      {
        "word": "among student subjects who discussed meat ethics",
        "judge": "钉范围：只限讨论过肉类伦理的这一组人"
      },
      {
        "word": "and",
        "judge": "递进：不止下降，还稳定维持，浓度加码"
      }
    ],
    "reading": "讨论组学生 对 含肉餐食 购买下降并稳住，方向往里（摄入减少）",
    "predict": "若出题，正确项必是「讨论伦理后含肉购买下降且持续」方向",
    "gist10": "讨论组吃肉比例降",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "干预后含肉购买比例反而上升",
        "by": "decreased from 52 to 45 percent"
      },
      {
        "type": "以偏概全",
        "text": "所有学生都减少了吃肉",
        "by": "among student subjects who discussed meat ethics"
      },
      {
        "type": "过度推断",
        "text": "这一效果会永久持续下去",
        "by": "for the study's duration of several weeks（只限研究那几周）"
      }
    ]
  },
  "y2022-r4-p4-s2": {
    "clauses": [
      "主句：Purchases remained at 52 percent",
      "介词短语（后置定语）：from the other group",
      "省略成分：Purchases（containing meat）回指上句"
    ],
    "verbs": [
      {
        "chunk": "Purchases",
        "gloss": "购买（把钱花出去）",
        "dir": "out"
      },
      {
        "chunk": "remained",
        "gloss": "保持不变（状态延续）",
        "dir": "flat"
      },
      {
        "chunk": "remained at 52 percent",
        "gloss": "锁在 52% 未动",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "the other",
        "judge": "比较基准：与上句讨论组并列对读"
      },
      {
        "word": "from the other group",
        "judge": "钉范围：把数据限定在对照组"
      },
      {
        "word": "at 52 percent",
        "judge": "钉范围：数值锚点，未越界即未变"
      }
    ],
    "reading": "对照组 对 含肉购买 保持不变，方向中性（毫无波动）",
    "predict": "若出题，正确项必是「只有讨论组发生变化」方向",
    "gist10": "对照组比例未变",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "两组的含肉购买都下降了",
        "by": "remained at 52 percent"
      },
      {
        "type": "偷换概念",
        "text": "另一组因谈慈善而购买上升",
        "by": "remained（只是维持，未上升）"
      },
      {
        "type": "无中生有",
        "text": "对照组学生不知道自己被研究",
        "by": "本句只给数据，未提知情与否"
      }
    ]
  },
  "y2022-r4-p5-s1": {
    "clauses": [
      "直接引语（主系表）：That is a pretty large effect",
      "主句：Schwitzgebel says（引语作宾语）",
      "介词短语（比较基准）：for a pretty small intervention"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定为大效果）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "表示（把评价抛出来）",
        "dir": "out"
      },
      {
        "chunk": "a pretty large effect",
        "gloss": "显现出相当大的作用",
        "dir": "out"
      },
      {
        "chunk": "for a pretty small intervention",
        "gloss": "只投入很小的干预",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "actually",
        "judge": "取前舍后：舍「看似平常」，取「实际效果很大」"
      },
      {
        "word": "for",
        "judge": "比较基准：以「很小的干预」为参照衡量效果"
      }
    ],
    "reading": "施维茨格贝尔 对 干预效果 评价为「相当大」，方向正",
    "predict": "若出题，正确项必是「小干预产生大效果」方向",
    "gist10": "小干预反而效果大",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他认为这点效果微不足道",
        "by": "a pretty large effect"
      },
      {
        "type": "偷换概念",
        "text": "他评价的是这项研究的成本",
        "by": "effect（评价对象是效果，不是成本）"
      },
      {
        "type": "过度推断",
        "text": "该效果适用于所有课堂",
        "by": "That（只指本研究刚刚测到的结果）"
      }
    ]
  },
  "y2022-r4-p5-s2": {
    "clauses": [
      "主句：Nina Strohminger says (that) ...",
      "定语从句：who was not involved in the study",
      "宾语从句：she wants ... but cannot rule out ...",
      "非谓语（不定式）：to be real（作 wants 的宾语补足语）"
    ],
    "verbs": [
      {
        "chunk": "says",
        "gloss": "表示（公开表态）",
        "dir": "out"
      },
      {
        "chunk": "was not involved",
        "gloss": "未参与（被排除在研究之外）",
        "dir": "out"
      },
      {
        "chunk": "wants",
        "gloss": "希望（主观期待）",
        "dir": "flat"
      },
      {
        "chunk": "cannot rule out",
        "gloss": "无法排除（把可能性留在里面）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：舍「希望是真的」，取「仍无法排除干扰」"
      },
      {
        "word": "who",
        "judge": "钉范围：补一句限定她的身份立场"
      },
      {
        "word": "some unknown",
        "judge": "钉范围：不指明是哪个变量，只留可能性"
      }
    ],
    "reading": "斯特罗明格 对 研究效果 表示希望但存疑，方向中性偏反（不敢认定）",
    "predict": "若出题，正确项必是「效果尚不确定」方向",
    "gist10": "未参与者的保留态度",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "她确认这一效果真实存在",
        "by": "cannot rule out some unknown confounding variable"
      },
      {
        "type": "偷换概念",
        "text": "她参与了研究，所以质疑数据",
        "by": "who was not involved in the study"
      },
      {
        "type": "过度推断",
        "text": "她断定效果一定是混杂变量造成的",
        "by": "some unknown（只是无法排除，未断言成因）"
      }
    ]
  },
  "y2022-r4-p5-s3": {
    "clauses": [
      "主句：it might be reversible by another nudge",
      "条件状语从句（省略）：if (it is) real",
      "插入语：she notes",
      "引语（谚语）：Easy come, easy go"
    ],
    "verbs": [
      {
        "chunk": "notes",
        "gloss": "指出（补充一句判断）",
        "dir": "flat"
      },
      {
        "chunk": "might be reversible",
        "gloss": "可能被扳回去",
        "dir": "out"
      },
      {
        "chunk": "come",
        "gloss": "来得容易（进入）",
        "dir": "in"
      },
      {
        "chunk": "go",
        "gloss": "去得也快（离开）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "if",
        "judge": "让步只取主句：即便效果为真，主句的「可逆转」才成立"
      },
      {
        "word": "And",
        "judge": "递进：在她的保留之上再加一层保留"
      }
    ],
    "reading": "她 对 该效果 判定为可能被另一次助推抵消，方向反",
    "predict": "若出题，正确项必是「效果可能不持久」方向",
    "gist10": "效果可能被逆转",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "她认为这一效果不可逆转",
        "by": "might be reversible"
      },
      {
        "type": "过度推断",
        "text": "该效果最终一定会消失",
        "by": "might（只是可能，未断言必然）"
      },
      {
        "type": "字面含义",
        "text": "她主张再用一次助推来强化效果",
        "by": "reversible by another nudge（是被抵消，不是被加强）"
      }
    ]
  },
  "y2022-r4-p6-s1": {
    "clauses": [
      "主句：Schwitzgebel suspects (that) ...",
      "宾语从句：the greatest impact came from social influence",
      "破折号补充分句：classmates or teaching assistants may have shared their own vegetarianism",
      "非谓语（-ing）：leading the discussions（后置定语）",
      "非谓语（-ing）：showing it as achievable or more common（结果状语）"
    ],
    "verbs": [
      {
        "chunk": "suspects",
        "gloss": "推测（给出判断）",
        "dir": "flat"
      },
      {
        "chunk": "came from",
        "gloss": "来自（影响从人际互动中生出）",
        "dir": "out"
      },
      {
        "chunk": "leading",
        "gloss": "主持带领（把人拢在一起）",
        "dir": "in"
      },
      {
        "chunk": "may have shared",
        "gloss": "可能分享了（把自己的习惯讲出来）",
        "dir": "out"
      },
      {
        "chunk": "showing",
        "gloss": "呈现出来（让人看见）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "from",
        "judge": "钉范围：把影响来源钉在社会影响上"
      },
      {
        "word": "or",
        "judge": "钉范围：同学与助教任一类都算，不特指"
      },
      {
        "word": "as achievable or more common",
        "judge": "比较基准：与「做不到」和「很少见」两种默认印象相比"
      }
    ],
    "reading": "施维茨格贝尔 对 效果来源 判定为同伴示范，方向正（身边人带动改变）",
    "predict": "若出题，正确项必是「同伴示范带来行为改变」方向",
    "gist10": "效果源于同伴示范",
    "traps": [
      {
        "type": "偷换概念",
        "text": "影响主要来自课堂讲授的伦理理论",
        "by": "social influence—classmates or teaching assistants"
      },
      {
        "type": "正反颠倒",
        "text": "助教劝学生不要吃素",
        "by": "shared their own vegetarianism"
      },
      {
        "type": "无中生有",
        "text": "研究已量化社会影响占多大比重",
        "by": "suspects（仅为推测）"
      }
    ]
  },
  "y2022-r4-p6-s2": {
    "clauses": [
      "主句：the video may have had an emotional impact",
      "状语：Second（列举标记，非从句）"
    ],
    "verbs": [
      {
        "chunk": "may have had",
        "gloss": "可能已产生（推测语气）",
        "dir": "flat"
      },
      {
        "chunk": "had an emotional impact",
        "gloss": "造成情感冲击（作用于学生）",
        "dir": "out"
      },
      {
        "chunk": "an emotional impact",
        "gloss": "情绪被触动（impact 还原为「冲击情绪」）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Second",
        "judge": "递进：在上句社会影响之后加码第二项因素"
      },
      {
        "word": "may",
        "judge": "钉范围：只给可能性，不许读成必然"
      }
    ],
    "reading": "视频 对 学生情绪 产生作用，方向往外（内容作用于人）",
    "predict": "若出题，正确项必是「视频属情感因素之一」方向",
    "gist10": "视频或触动情绪",
    "traps": [
      {
        "type": "过度推断",
        "text": "视频必然改变了学生的行为",
        "by": "may have had（推测，未坐实）"
      },
      {
        "type": "偷换概念",
        "text": "视频提供的是理性论证",
        "by": "emotional impact（情感而非理性，理性在下一句）"
      },
      {
        "type": "答非所问",
        "text": "视频时长是效果的关键",
        "by": "本句只讲情感冲击，未提时长"
      }
    ]
  },
  "y2022-r4-p6-s3": {
    "clauses": [
      "主句（完全倒装）：Least rousing was rational argument",
      "插入语：he thinks",
      "让步状语从句：although his co-authors say ...",
      "宾语从句：reason might play a bigger role"
    ],
    "verbs": [
      {
        "chunk": "thinks",
        "gloss": "认为（给出判断）",
        "dir": "flat"
      },
      {
        "chunk": "was",
        "gloss": "是（判定最弱）",
        "dir": "flat"
      },
      {
        "chunk": "say",
        "gloss": "表示（提出异议）",
        "dir": "out"
      },
      {
        "chunk": "might play",
        "gloss": "可能起作用（推测）",
        "dir": "flat"
      },
      {
        "chunk": "rousing",
        "gloss": "激起情绪（把人点燃）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "although",
        "judge": "让步只取主句：合著者的异议只是让路，主句仍是「理性最弱」"
      },
      {
        "word": "bigger",
        "judge": "比较基准：与情感冲击、同伴示范相比，理性的作用更大"
      }
    ],
    "reading": "他 对 理性论证 评价为作用最小，方向反（相对最弱）",
    "predict": "若出题，正确项必是「理性论证作用最小但存争议」方向",
    "gist10": "理性论证作用最小",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他认为理性论证最有效",
        "by": "Least rousing"
      },
      {
        "type": "偷换概念",
        "text": "合著者否定了理性论证的作用",
        "by": "might play a bigger role（是看重，不是否定）"
      },
      {
        "type": "过度推断",
        "text": "作者因此放弃了原有判断",
        "by": "he thinks（仍是他的观点），although 只是让步"
      }
    ]
  },
  "y2022-r4-p6-s4": {
    "clauses": [
      "主句：the researchers are probing the specific effects",
      "介词短语（后置修饰 effects）：of teaching style, teaching assistants' eating habits and students' video exposure",
      "时间状语：Now"
    ],
    "verbs": [
      {
        "chunk": "are probing",
        "gloss": "正在深入探查",
        "dir": "in"
      },
      {
        "chunk": "specific effects",
        "gloss": "产生具体影响（外显作用）",
        "dir": "out"
      },
      {
        "chunk": "video exposure",
        "gloss": "接触视频（把内容接收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Now",
        "judge": "钉范围：时间推进到当前这一步"
      },
      {
        "word": "and",
        "judge": "钉范围：三项变量并列，缺一不可"
      }
    ],
    "reading": "研究者 对 三类变量 逐一深挖其影响，方向往里（把变量拆开收拢）",
    "predict": "若出题，正确项必是「效果由多个因素共同造成」方向",
    "gist10": "研究拆解多种因素",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究者只查教学风格这一项",
        "by": "teaching style, teaching assistants' eating habits and students' video exposure"
      },
      {
        "type": "过度推断",
        "text": "研究已确定各因素的权重",
        "by": "are probing（仍在探究）"
      },
      {
        "type": "字面含义",
        "text": "video exposure 指学生自己拍摄视频",
        "by": "exposure（接触、观看，不是拍摄）"
      }
    ]
  },
  "y2022-r4-p6-s5": {
    "clauses": [
      "主句：Schwitzgebel will be eating his words",
      "定语从句（破折号插入）：who had predicted no effect",
      "状语：Meanwhile（过渡副词）"
    ],
    "verbs": [
      {
        "chunk": "had predicted",
        "gloss": "此前预言（先下判断）",
        "dir": "flat"
      },
      {
        "chunk": "will be eating",
        "gloss": "将要吞回（把说过的话收回来）",
        "dir": "in"
      },
      {
        "chunk": "eating his words",
        "gloss": "认错改口（习语整体义）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Meanwhile",
        "judge": "钉范围：时间上与前述研究同步，兼作全文对照收束"
      },
      {
        "word": "who",
        "judge": "钉范围：用破折号补出「曾断言无效」这一限定"
      }
    ],
    "reading": "施维茨格贝尔 对 自己先前的判断 被迫收回，方向反（自我否定）",
    "predict": "若出题，正确项必是「他先前预测被结果推翻」方向",
    "gist10": "他预测落空要认错",
    "traps": [
      {
        "type": "字面含义",
        "text": "他要把自己写下的话吃下去",
        "by": "eating his words（习语：认错改口）"
      },
      {
        "type": "正反颠倒",
        "text": "他仍坚持原有判断",
        "by": "who had predicted no effect + will be eating his words"
      },
      {
        "type": "过度推断",
        "text": "他已经公开道歉",
        "by": "will be（将来），本句只说将要"
      }
    ]
  }
};
