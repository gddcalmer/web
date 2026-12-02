/* 2025 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2025 = window.KAOYAN_VERB_2025 || {};

window.KAOYAN_VERB_2025.reading1 = {
  "y2025-r1-p1-s1": {
    "clauses": [
      "主句：U.S. customers historically tipped people",
      "定语从句（嵌入式）：they assumed (whom) were earning most of their income via tips",
      "非谓语（-ing）：earning less than the minimum wage（后置修饰 restaurant servers）",
      "介词短语：via tips（表收入来源）"
    ],
    "verbs": [
      {
        "chunk": "tipped",
        "gloss": "给小费（钱从顾客手里递出去）",
        "dir": "out"
      },
      {
        "chunk": "assumed",
        "gloss": "以为、认定（主观判断）",
        "dir": "flat"
      },
      {
        "chunk": "were earning",
        "gloss": "挣得（收入进账）",
        "dir": "in"
      },
      {
        "chunk": "earning less than the minimum wage",
        "gloss": "挣得低于最低工资（收入水平描述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "historically",
        "judge": "钉范围：把这一做法限定在过去的长期惯例，不代表今天"
      },
      {
        "word": "such as",
        "judge": "钉范围：把 people 收窄到餐厅服务员这类典型岗位"
      },
      {
        "word": "less than",
        "judge": "比较基准：与最低工资标准作比较，突出收入之低"
      }
    ],
    "reading": "美国顾客 对 靠小费维生的服务员 给钱，方向往外（钱从顾客流向服务员）",
    "predict": "若出题，正确项必是「小费是这类服务员的主要收入来源」方向",
    "gist10": "小费是服务员主要收入",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "过去顾客给小费是因为对方工资已经很高",
        "by": "earning less than the minimum wage（恰恰是工资低）"
      },
      {
        "type": "偷换概念",
        "text": "顾客给小费的对象是厨师和洗碗工",
        "by": "restaurant servers（举例只点了服务员）"
      },
      {
        "type": "过度推断",
        "text": "所有服务员的收入都低于最低工资",
        "by": "such as（只是举例）与 less than the minimum wage（只描述被举的那类）"
      }
    ]
  },
  "y2025-r1-p1-s2": {
    "clauses": [
      "主句：a wide range of businesses started processing purchases",
      "非谓语（-ing 动名词）：processing purchases（作 started 的宾语）",
      "介词短语：with iPads and other digital payment systems（方式状语）",
      "介词短语：In the early 2010s（时间状语）"
    ],
    "verbs": [
      {
        "chunk": "started",
        "gloss": "开始（动作起点）",
        "dir": "flat"
      },
      {
        "chunk": "processing purchases",
        "gloss": "受理付款（钱进账）",
        "dir": "in"
      },
      {
        "chunk": "started processing … with iPads and other digital payment systems",
        "gloss": "把收款设备铺到顾客面前",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "In the early 2010s",
        "judge": "钉范围：限定变化发生的时间起点"
      },
      {
        "word": "a wide range of",
        "judge": "钉范围：范围放到「各类商家」，但不等于全部商家"
      },
      {
        "word": "and",
        "judge": "并列：iPad 与其他数字支付系统同属一套收款手段"
      }
    ],
    "reading": "商家 对 顾客 用数字设备收款，方向往外（把支付入口推到顾客面前）",
    "predict": "若出题，正确项必是「技术设备改变了收款方式」方向（对应 Q23A）",
    "gist10": "商家改用平板收款",
    "traps": [
      {
        "type": "偷换概念",
        "text": "只有餐饮业改用 iPad 收款",
        "by": "a wide range of businesses（范围是各类商家，不限于餐饮）"
      },
      {
        "type": "过度推断",
        "text": "现金支付已被彻底淘汰",
        "by": "started processing（只说开始用，未说取代）"
      },
      {
        "type": "无中生有",
        "text": "商家换设备是为了多收小费",
        "by": "本句只讲 processing purchases，未提小费目的"
      }
    ]
  },
  "y2025-r1-p1-s3": {
    "clauses": [
      "主句：These systems often prompted customers to tip",
      "非谓语（不定式）：to tip for services（宾语补足语）",
      "定语从句：that were not previously tipped（修饰 services）",
      "介词短语：for services（小费指向的对象）"
    ],
    "verbs": [
      {
        "chunk": "prompted",
        "gloss": "促使（把顾客往掏钱那边推）",
        "dir": "out"
      },
      {
        "chunk": "to tip",
        "gloss": "给小费（钱递出去）",
        "dir": "out"
      },
      {
        "chunk": "were not previously tipped",
        "gloss": "此前不被付小费（被动状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "often",
        "judge": "钉范围：只是常常，不是每次都这样"
      },
      {
        "word": "previously",
        "judge": "比较基准：与「过去不收小费」的旧状态对比"
      },
      {
        "word": "that",
        "judge": "钉范围：把范围收窄到「原本不收小费」的那类服务"
      }
    ],
    "reading": "支付系统 对 顾客 施加推力去掏小费，方向往外（钱从顾客流出）",
    "predict": "若出题，正确项必是「系统把小费范围扩到原本不收小费的服务」方向",
    "gist10": "系统催着顾客给小费",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这些系统劝阻顾客给小费",
        "by": "prompted（是促使，不是阻止）"
      },
      {
        "type": "以偏概全",
        "text": "所有服务都开始收小费了",
        "by": "services that were not previously tipped（只限原本不收的那类）"
      },
      {
        "type": "答非所问",
        "text": "系统把默认小费金额提高了",
        "by": "prompted … to tip（只说给不给，未说给多少）"
      }
    ]
  },
  "y2025-r1-p2-s1": {
    "clauses": [
      "主句：Today's tip requests are often not connected to the salary and service norms",
      "定语从句：that used to determine when and how people tip",
      "非谓语（不定式）：to determine …（used to do 结构的一部分）",
      "宾语从句：when and how people tip（作 determine 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定状态）",
        "dir": "flat"
      },
      {
        "chunk": "are not connected to",
        "gloss": "与……脱钩（切断关联）",
        "dir": "flat"
      },
      {
        "chunk": "used to determine",
        "gloss": "过去常常决定",
        "dir": "flat"
      },
      {
        "chunk": "tip",
        "gloss": "给小费（钱递出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "often",
        "judge": "钉范围：只是常常，未说一律脱钩"
      },
      {
        "word": "not",
        "judge": "取前舍后：否定「关联」，重心落在脱钩这一判断上"
      },
      {
        "word": "when and how",
        "judge": "钉范围：限定被决定的内容只是时间与方式两项"
      }
    ],
    "reading": "如今的小费请求 与 工资、服务规范 断开联系，方向反（背离旧机制）",
    "predict": "若出题，正确项必是「今天的小费与服务质量、旧规范关系变弱」方向（Q22C）",
    "gist10": "小费与旧规矩脱钩",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "今天的小费仍由服务质量决定",
        "by": "not connected to（已脱钩）"
      },
      {
        "type": "偷换概念",
        "text": "顾客如今不再给小费了",
        "by": "tip requests（讲的是被索要，不是拒付）"
      },
      {
        "type": "过度推断",
        "text": "小费制度已被彻底废除",
        "by": "often not（频率限定，未到废除）"
      }
    ]
  },
  "y2025-r1-p2-s2": {
    "clauses": [
      "主句：Customers in the past nearly always paid tips",
      "非谓语（-ing）：after receiving a service（时间状语）",
      "非谓语（-ing）：after getting a haircut（时间状语）",
      "时间状语从句：once a pizza was delivered",
      "介词短语：at the conclusion of a restaurant meal（such as 引出的场景之一）"
    ],
    "verbs": [
      {
        "chunk": "paid",
        "gloss": "付（钱递出去）",
        "dir": "out"
      },
      {
        "chunk": "receiving",
        "gloss": "接受（服务到手）",
        "dir": "in"
      },
      {
        "chunk": "getting",
        "gloss": "得到（理发服务到手）",
        "dir": "in"
      },
      {
        "chunk": "was delivered",
        "gloss": "被送到（货送到门口）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "in the past",
        "judge": "比较基准：把这一时点规则框在过去，与今天对照"
      },
      {
        "word": "nearly always",
        "judge": "钉范围：频率接近全覆盖，但仍留了例外"
      },
      {
        "word": "such as",
        "judge": "钉范围：只举三个场景，不构成穷举"
      },
      {
        "word": "once",
        "judge": "钉范围：把付钱时点钉在「送到那一刻」"
      }
    ],
    "reading": "顾客 对 服务员 等服务结束后才付钱，方向往外（钱在服务完成后才流出）",
    "predict": "若出题，正确项必是「过去小费在服务之后付」方向",
    "gist10": "过去先服务后付小费",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "过去顾客通常在服务开始前就付小费",
        "by": "after receiving a service"
      },
      {
        "type": "以偏概全",
        "text": "过去每一笔消费都必须付小费",
        "by": "nearly always（几乎总是，仍有例外）"
      },
      {
        "type": "偷换概念",
        "text": "过去小费金额由服务时长决定",
        "by": "本句只讲付钱的时点，未提金额依据"
      }
    ]
  },
  "y2025-r1-p2-s3": {
    "clauses": [
      "主句：That timing could reward high-quality service",
      "并列谓语：and give workers an incentive（共用 could）",
      "非谓语（不定式）：to provide it（后置修饰 incentive）",
      "指代衔接：That timing = 上句「服务结束后才付」的时点"
    ],
    "verbs": [
      {
        "chunk": "could reward",
        "gloss": "能奖励（把好处给出去）",
        "dir": "out"
      },
      {
        "chunk": "give workers an incentive",
        "gloss": "给员工动力（把激励给出去）",
        "dir": "out"
      },
      {
        "chunk": "to provide",
        "gloss": "提供（把服务给出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：奖励服务与给员工动力，是同一机制的两个同向结果"
      },
      {
        "word": "could",
        "judge": "钉范围：表可能性与能力，不是必然发生"
      },
      {
        "word": "That",
        "judge": "钉范围：把主语钉死在上句的「服务后付」时点上"
      }
    ],
    "reading": "付小费的时点 对 员工 形成奖励与激励，方向正（好处往员工身上给）",
    "predict": "若出题，正确项必是「事后付小费能激励优质服务」方向",
    "gist10": "事后付钱能激励好服务",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "提前收小费更能激励员工提供好服务",
        "by": "That timing（指服务之后的时点）"
      },
      {
        "type": "过度推断",
        "text": "只要事后付小费，服务就必然好",
        "by": "could（只是可能，不是必然）"
      },
      {
        "type": "偷换概念",
        "text": "小费直接抬高了服务价格",
        "by": "reward high-quality service（奖励的是服务，不是价格）"
      }
    ]
  },
  "y2025-r1-p3-s1": {
    "clauses": [
      "主句：It's becoming more common（It 为形式主语）",
      "非谓语（不定式被动）：to be requested beforehand（真正主语）",
      "介词短语：for tips（引出不定式的逻辑主语）",
      "比较级：more common（与过去「服务后付」对比）"
    ],
    "verbs": [
      {
        "chunk": "is becoming",
        "gloss": "正变得（状态变化）",
        "dir": "flat"
      },
      {
        "chunk": "be requested",
        "gloss": "被索要（钱向顾客收过来）",
        "dir": "in"
      },
      {
        "chunk": "tips",
        "gloss": "小费（给小费这一动作的名词化）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "more",
        "judge": "比较基准：与过去「服务之后才付」的普遍程度相比"
      },
      {
        "word": "beforehand",
        "judge": "钉范围：把索要时点钉在服务开始之前"
      }
    ],
    "reading": "店家 对 顾客 提前索要小费，方向往里（钱在服务尚未提供时就被收走）",
    "predict": "若出题，正确项必是「小费索要时点提前」方向",
    "gist10": "小费开始提前索要",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "如今小费多在服务结束后才付",
        "by": "beforehand（是提前）"
      },
      {
        "type": "过度推断",
        "text": "所有商家都已改成提前收小费",
        "by": "more common（只是更普遍，未到全部）"
      },
      {
        "type": "答非所问",
        "text": "提前索要的小费金额更高",
        "by": "本句只讲时点，未提金额"
      }
    ]
  },
  "y2025-r1-p3-s2": {
    "clauses": [
      "主句：new tipping technology may even automatically add tips",
      "非谓语（-ing 作前置定语）：tipping（修饰 technology，= technology for tipping）",
      "副词层：may + even + automatically 依次叠加可能性、递进与方式"
    ],
    "verbs": [
      {
        "chunk": "may",
        "gloss": "可能（可能性判断）",
        "dir": "flat"
      },
      {
        "chunk": "add tips",
        "gloss": "加上小费（把费用推到账单上）",
        "dir": "out"
      },
      {
        "chunk": "tipping",
        "gloss": "给小费（动作名词化）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：在「提前索要」之上再补一层更狠的做法"
      },
      {
        "word": "even",
        "judge": "递进：把程度推到「连自动加都能做到」"
      },
      {
        "word": "automatically",
        "judge": "钉范围：限定方式为系统自动，无需顾客点头"
      }
    ],
    "reading": "小费技术 对 顾客账单 自动加上小费，方向往外（费用被推到顾客身上）",
    "predict": "若出题，正确项必是「技术让加小费变得自动、无需顾客决定」方向",
    "gist10": "技术能自动加小费",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "新技术让顾客可以自行取消小费",
        "by": "automatically add（是自动加，不是取消）"
      },
      {
        "type": "过度推断",
        "text": "自动加小费已经成为普遍做法",
        "by": "may even（只是可能）"
      },
      {
        "type": "偷换概念",
        "text": "新技术提高了小费的比例",
        "by": "add tips（只说加与不加，未说比例）"
      }
    ]
  },
  "y2025-r1-p4-s1": {
    "clauses": [
      "主句：The prevalence of digital payment devices has made it easier to ask customers for a tip",
      "形式宾语：it = to ask customers for a tip",
      "非谓语（不定式）：to ask customers for a tip（真正宾语）",
      "介词短语：of digital payment devices（修饰 prevalence）"
    ],
    "verbs": [
      {
        "chunk": "has made",
        "gloss": "使……变得（降低门槛，方向中性）",
        "dir": "flat"
      },
      {
        "chunk": "to ask … for a tip",
        "gloss": "开口向顾客要小费（把钱往外要）",
        "dir": "out"
      },
      {
        "chunk": "prevalence",
        "gloss": "普及（设备铺开、扩散）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "easier",
        "judge": "比较基准：与现金时代「不好开口」相比，门槛下降"
      },
      {
        "word": "of digital payment devices",
        "judge": "钉范围：限定为「数字支付设备」的普及，不是泛指一切技术"
      }
    ],
    "reading": "数字设备的普及 对 顾客 降低了被索要小费的门槛，方向往外",
    "predict": "若出题，正确项必是「技术普及让索要小费更容易」方向（Q23A）",
    "gist10": "设备普及让要小费变易",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "数字支付让索要小费变得更难",
        "by": "easier（更容易）"
      },
      {
        "type": "偷换概念",
        "text": "设备普及直接抬高了小费金额",
        "by": "easier to ask（讲的是难度，不是金额）"
      },
      {
        "type": "过度推断",
        "text": "没有数字设备就根本不可能要小费",
        "by": "has made it easier（只是更容易，未说不可能）"
      }
    ]
  },
  "y2025-r1-p4-s2": {
    "clauses": [
      "主句：That helps explain why …",
      "非谓语（不定式省略 to）：(to) explain（help 后的宾语）",
      "宾语从句：why tip requests are creeping into new kinds of services",
      "介词短语：into new kinds of services（表扩散去处）"
    ],
    "verbs": [
      {
        "chunk": "helps",
        "gloss": "有助于（提供解释力）",
        "dir": "flat"
      },
      {
        "chunk": "explain",
        "gloss": "解释（给出因果）",
        "dir": "flat"
      },
      {
        "chunk": "are creeping into",
        "gloss": "正渗入（向外蔓延到新领域）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "why",
        "judge": "钉范围：把解释对象钉在「原因」上，后接陈述语序"
      },
      {
        "word": "new",
        "judge": "钉范围：限定为以前没有小费的服务门类"
      }
    ],
    "reading": "设备普及 对 小费请求 起推动扩散作用，方向往外（渗进更多服务领域）",
    "predict": "若出题，正确项必是「小费请求向新服务领域扩散」方向",
    "gist10": "小费正渗入新服务",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "小费请求正从新服务领域退出",
        "by": "creeping into（是渗进去）"
      },
      {
        "type": "过度推断",
        "text": "所有新服务都已覆盖小费",
        "by": "are creeping（渐进未完成）"
      },
      {
        "type": "答非所问",
        "text": "新服务的小费比例定得更高",
        "by": "本句只讲扩散范围，未讲比例"
      }
    ]
  },
  "y2025-r1-p4-s3": {
    "clauses": [
      "主句：Customers now routinely see menus",
      "介词短语：of suggested default options（修饰 menus）",
      "省略的定语从句：which are often well above 20%（破折号后）",
      "宾语从句：what they owe（作 of 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "see",
        "gloss": "看到（视觉呈现，方向中性）",
        "dir": "flat"
      },
      {
        "chunk": "suggested",
        "gloss": "被预设（系统替顾客先定好）",
        "dir": "in"
      },
      {
        "chunk": "owe",
        "gloss": "欠（应付未付）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "now",
        "judge": "比较基准：与过去现金时代的做法对照"
      },
      {
        "word": "routinely",
        "judge": "钉范围：限定为经常发生，不是偶发"
      },
      {
        "word": "well above",
        "judge": "比较基准：与 20% 这条线相比，强调超出的幅度"
      }
    ],
    "reading": "系统默认选项 对 顾客 报出偏高比例，方向往里（把顾客往高比例上框定）",
    "predict": "若出题，正确项必是「默认小费比例普遍偏高」方向",
    "gist10": "默认小费比例偏高",
    "traps": [
      {
        "type": "字面含义",
        "text": "顾客看到的是餐厅的菜品价目表",
        "by": "menus of suggested default options（是小费选项单）"
      },
      {
        "type": "正反颠倒",
        "text": "默认比例通常低于 20%",
        "by": "well above 20%（远高于）"
      },
      {
        "type": "以偏概全",
        "text": "所有顾客都被强制按 20% 以上付款",
        "by": "suggested（只是建议，非强制）"
      }
    ]
  },
  "y2025-r1-p4-s4": {
    "clauses": [
      "主句：The amounts have risen",
      "介词短语（起点）：from 10% or less in the 1950s",
      "介词短语（两个终点）：to 15% around the year 2000 / to 20% or higher today",
      "并列：or less / or higher（模糊上下限）"
    ],
    "verbs": [
      {
        "chunk": "have risen",
        "gloss": "已上涨（比例被抬高）",
        "dir": "flat"
      },
      {
        "chunk": "have risen from … to … to …",
        "gloss": "从一成抬到两成以上（三段推移）",
        "dir": "flat"
      },
      {
        "chunk": "the amounts",
        "gloss": "（被索要的）比例金额",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "from … to …",
        "judge": "比较基准：起点与终点对照，量出涨幅"
      },
      {
        "word": "or less / or higher",
        "judge": "钉范围：给出模糊上下限，不承诺精确值"
      },
      {
        "word": "today",
        "judge": "钉范围：把终点钉在此刻，与 1950s 首尾呼应"
      }
    ],
    "reading": "小费比例 对 顾客的钱包 一路抬高，方向反（顾客负担逐年加重）",
    "predict": "若出题，正确项必是「小费比例长期持续上升」方向",
    "gist10": "小费比例七十年翻倍",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "小费比例几十年来基本没变",
        "by": "have risen … to 20% or higher"
      },
      {
        "type": "偷换概念",
        "text": "说的是商品价格从 10% 涨到 20%",
        "by": "The amounts（承接上句的小费比例）"
      },
      {
        "type": "过度推断",
        "text": "2000 年以后比例就停止上涨了",
        "by": "to 20% or higher today（today 仍在最高点）"
      }
    ]
  },
  "y2025-r1-p4-s5": {
    "clauses": [
      "主句：This increase is sometimes called tipflation（被动）",
      "同位语：the expectation of ever-higher tip amounts（解释 tipflation）",
      "介词短语：of ever-higher tip amounts（修饰 expectation）"
    ],
    "verbs": [
      {
        "chunk": "is called",
        "gloss": "被称作（命名，方向中性）",
        "dir": "flat"
      },
      {
        "chunk": "increase",
        "gloss": "上涨（幅度被抬高）",
        "dir": "out"
      },
      {
        "chunk": "the expectation",
        "gloss": "预期（心里往上加码）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "sometimes",
        "judge": "钉范围：只是有时这么叫，不排除别的说法"
      },
      {
        "word": "ever-",
        "judge": "递进：不断加码，比 higher 更进一步"
      }
    ],
    "reading": "上涨现象 被 命名为 小费通胀，方向中性（贴标签，不含褒贬）",
    "predict": "若出题，正确项必是「小费金额预期不断走高」方向",
    "gist10": "小费通胀即预期更高",
    "traps": [
      {
        "type": "字面含义",
        "text": "通货膨胀导致餐馆涨价",
        "by": "tipflation（是小费而非物价）"
      },
      {
        "type": "偷换概念",
        "text": "指的是顾客收入在上涨",
        "by": "ever-higher tip amounts（涨的是小费金额）"
      },
      {
        "type": "过度推断",
        "text": "所有人都认同这种持续上涨",
        "by": "is sometimes called（只是命名，未说认同）"
      }
    ]
  },
  "y2025-r1-p5-s1": {
    "clauses": [
      "主句：Tipping has always been a vital source of income",
      "介词短语：for workers in historically tipped services / of income / like restaurants",
      "定语从句：where the tipped minimum wage can be as low as US$2.13 an hour",
      "比较结构：as low as（表下限）"
    ],
    "verbs": [
      {
        "chunk": "has always been",
        "gloss": "一直是（持续判定）",
        "dir": "flat"
      },
      {
        "chunk": "can be",
        "gloss": "可以达到（可能性）",
        "dir": "flat"
      },
      {
        "chunk": "tipping",
        "gloss": "给小费（动作名词化）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "always",
        "judge": "钉范围：时间上全覆盖，强调这不是新现象"
      },
      {
        "word": "like",
        "judge": "钉范围：用餐厅举例，不等于只有餐厅"
      },
      {
        "word": "as low as",
        "judge": "比较基准：与正常工资水平相比，突出低到何种程度"
      }
    ],
    "reading": "小费 对 这类服务业员工 提供重要收入，方向往里（钱进员工口袋）",
    "predict": "若出题，正确项必是「小费对这类员工是重要收入来源」方向（Q21B）",
    "gist10": "小费是员工重要收入",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "小费对餐厅员工只是可有可无的零花",
        "by": "a vital source of income（重要来源）"
      },
      {
        "type": "以偏概全",
        "text": "所有服务业时薪都不到 2.13 美元",
        "by": "where（只指餐厅）与 can be as low as（最低可到）"
      },
      {
        "type": "偷换概念",
        "text": "2.13 美元是法定的一般最低工资",
        "by": "the tipped minimum wage（是计入小费的最低工资）"
      }
    ]
  },
  "y2025-r1-p5-s2": {
    "clauses": [
      "主句：Tip creep and tipflation are now further supplementing the income",
      "介词短语：of many low-wage service workers（修饰 income）",
      "并列主语：Tip creep and tipflation（两个新造名词）",
      "副词层：now（时间）+ further（递进）"
    ],
    "verbs": [
      {
        "chunk": "are supplementing",
        "gloss": "正在补贴（把钱补进收入）",
        "dir": "in"
      },
      {
        "chunk": "supplementing",
        "gloss": "补充而非替代（叠加一层）",
        "dir": "in"
      },
      {
        "chunk": "tip creep and tipflation",
        "gloss": "小费范围外扩、金额上抬",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "now",
        "judge": "钉范围：把这一趋势钉在当下，与「历来」相对"
      },
      {
        "word": "further",
        "judge": "递进：在既有工资之上再加一层"
      },
      {
        "word": "and",
        "judge": "并列：两个趋势同向作用于同一笔收入"
      }
    ],
    "reading": "小费蔓延与通胀 对 低薪员工收入 做叠加补贴，方向往里（钱进员工口袋）",
    "predict": "若出题，正确项必是「小费在补贴低薪员工收入」方向",
    "gist10": "小费补贴低薪者收入",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "小费正在取代低薪员工的工资",
        "by": "supplementing（补充，不是替代）"
      },
      {
        "type": "以偏概全",
        "text": "所有服务业员工都靠小费补贴收入",
        "by": "many（只是许多）"
      },
      {
        "type": "过度推断",
        "text": "小费上涨已经让低薪员工摆脱贫困",
        "by": "supplementing the income（只谈补收入，未谈脱贫）"
      }
    ]
  },
  "y2025-r1-p6-s1": {
    "clauses": [
      "主句：tipping primarily benefits some of these workers",
      "并列否定分句：but (benefits) not others（省略谓语）",
      "介词短语：of these workers / such as waiters / such as cooks and dishwashers",
      "句子副词：Notably（提示关键事实）"
    ],
    "verbs": [
      {
        "chunk": "benefits",
        "gloss": "使受益（钱流进某人手里）",
        "dir": "in"
      },
      {
        "chunk": "benefits",
        "gloss": "同上，省略于 but not others 之后",
        "dir": "in"
      },
      {
        "chunk": "tipping",
        "gloss": "给小费（动作名词化）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but not",
        "judge": "取前舍后：前半是受益者，重心落在后半的「不受益」"
      },
      {
        "word": "primarily",
        "judge": "钉范围：限定为主要，不排除少量外溢"
      },
      {
        "word": "such as",
        "judge": "钉范围：举例而非穷举，别把两类岗位当成全部"
      }
    ],
    "reading": "小费 对 服务员 给好处，对 厨师洗碗工 不给，方向反（分配不均）",
    "predict": "若出题，正确项必是「小费只惠及部分岗位」方向",
    "gist10": "小费只惠及部分岗位",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "小费让后厨与前厅同样受益",
        "by": "but not others（厨师洗碗工不受益）"
      },
      {
        "type": "以偏概全",
        "text": "所有服务员都能靠小费过得很宽裕",
        "by": "some of these workers（只是一部分）"
      },
      {
        "type": "无中生有",
        "text": "厨师因分不到小费而集体抗议",
        "by": "本句只讲受益与否，未提任何抗议"
      }
    ]
  },
  "y2025-r1-p6-s2": {
    "clauses": [
      "目的状语（非谓语 to do）：To ensure that …",
      "宾语从句：that all employees were paid fair wages",
      "主句：some restaurants banned tipping and increased prices",
      "转折分句：but this movement toward no-tipping services has largely fizzled out",
      "介词短语：toward no-tipping services（修饰 movement）"
    ],
    "verbs": [
      {
        "chunk": "banned",
        "gloss": "禁止、取消（把小费挡在门外）",
        "dir": "out"
      },
      {
        "chunk": "increased prices",
        "gloss": "提高价格（向顾客多要）",
        "dir": "out"
      },
      {
        "chunk": "were paid",
        "gloss": "被支付（工资进员工手里）",
        "dir": "in"
      },
      {
        "chunk": "has largely fizzled out",
        "gloss": "基本无疾而终（势头消散）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "To",
        "judge": "钉范围：把举措框定为有明确目的的主动选择"
      },
      {
        "word": "but",
        "judge": "取前舍后：前半是良好初衷，重心落在后半的失败"
      },
      {
        "word": "largely",
        "judge": "钉范围：程度限定为「大部分」，未说彻底消失"
      },
      {
        "word": "and",
        "judge": "并列：禁小费与提价是配套的同一套动作"
      }
    ],
    "reading": "部分餐厅 对 小费制度 取消并提价，方向反（逆潮流而动，最终失败）",
    "predict": "若出题，正确项必是「去小费化意在保障收入公平」方向（Q24D）",
    "gist10": "去小费化求公平终失败",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "去小费化运动如今正蓬勃兴起",
        "by": "has largely fizzled out（已基本失败）"
      },
      {
        "type": "答非所问",
        "text": "餐厅提价是为了多赚利润",
        "by": "To ensure that all employees were paid fair wages（目的是付酬公平）"
      },
      {
        "type": "过度推断",
        "text": "所有餐厅都禁止了小费",
        "by": "some restaurants（只是部分）"
      }
    ]
  },
  "y2025-r1-p7-s1": {
    "clauses": [
      "主句：more employers are succumbing to the temptations",
      "非谓语（不定式）：to increase employee wages（目的状语）",
      "介词短语：without raising prices（否定条件，嵌在不定式内）",
      "介词短语：of tip creep and tipflation（修饰 temptations）"
    ],
    "verbs": [
      {
        "chunk": "to increase",
        "gloss": "提高（把工资往上抬）",
        "dir": "out"
      },
      {
        "chunk": "without raising",
        "gloss": "不上涨（把价格压住）",
        "dir": "in"
      },
      {
        "chunk": "are succumbing to",
        "gloss": "屈服于（顺着诱惑走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "So",
        "judge": "因果：前段「去小费化失败」是因，这里是果"
      },
      {
        "word": "without",
        "judge": "钉范围：给目的加了一条「不涨价」的限制"
      },
      {
        "word": "more",
        "judge": "比较基准：与过去相比，加入的雇主数量在增加"
      }
    ],
    "reading": "雇主 对 顾客 转嫁涨薪成本，方向往外（把成本推进小费里）",
    "predict": "若出题，正确项必是「雇主靠提高小费而非涨价来涨薪」方向",
    "gist10": "雇主靠小费给员工涨薪",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "雇主通过提高菜价来给员工涨工资",
        "by": "without raising prices"
      },
      {
        "type": "偷换概念",
        "text": "雇主压低的是员工工资",
        "by": "increase employee wages（对象是员工工资，方向是往上）"
      },
      {
        "type": "过度推断",
        "text": "所有雇主都已采用这一做法",
        "by": "more employers（更多，不是全部）"
      }
    ]
  },
  "y2025-r1-p7-s2": {
    "clauses": [
      "主句：many customers are frustrated",
      "原因状语从句：because they feel …",
      "宾语从句：they are being asked for too high of a tip, too often",
      "介词短语：for too high of a tip（与 ask 搭配）"
    ],
    "verbs": [
      {
        "chunk": "are frustrated",
        "gloss": "感到不满（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "feel",
        "gloss": "觉得（主观判断）",
        "dir": "flat"
      },
      {
        "chunk": "are being asked for",
        "gloss": "正被索要（钱被要走）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "However",
        "judge": "取前舍后：雇主得利是铺垫，重心落在顾客不满"
      },
      {
        "word": "because",
        "judge": "因果：把不满的理由指向金额与频率"
      },
      {
        "word": "too … too …",
        "judge": "递进：金额与频率双重加码，不满被叠加"
      }
    ],
    "reading": "顾客 被 店家 反复索要过高小费，方向往里（钱被不断要走），态度为反",
    "predict": "若出题，正确项必是「顾客因小费过高过频而不满」方向（Q25A）",
    "gist10": "顾客嫌小费高又频繁",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "顾客对小费上涨表示欢迎",
        "by": "are frustrated（是不满）"
      },
      {
        "type": "过度推断",
        "text": "顾客因此拒绝再进餐厅消费",
        "by": "are frustrated（只说不满，未提抵制行为）"
      },
      {
        "type": "偷换概念",
        "text": "顾客嫌服务员态度不好",
        "by": "too high of a tip, too often（抱怨的是金额与频率）"
      }
    ]
  },
  "y2025-r1-p7-s3": {
    "clauses": [
      "插入定语从句：as our research emphasizes（as 指代后面整句）",
      "主句：tipping now seems to be …",
      "非谓语（不定式）：to be more coercive, less generous and disassociated（作 seems 的表语）",
      "介词短语：from service quality（与 disassociated 搭配）"
    ],
    "verbs": [
      {
        "chunk": "emphasizes",
        "gloss": "强调（研究给出判断）",
        "dir": "flat"
      },
      {
        "chunk": "seems",
        "gloss": "似乎（留有余地的判定）",
        "dir": "flat"
      },
      {
        "chunk": "to be more coercive",
        "gloss": "更具强制性（向顾客施加约束）",
        "dir": "in"
      },
      {
        "chunk": "disassociated from",
        "gloss": "与……脱钩（把关联甩开）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：在「顾客不满」之上再加一层研究定性"
      },
      {
        "word": "as",
        "judge": "钉范围：把判断的来源钉在「我们的研究」上"
      },
      {
        "word": "more … less …",
        "judge": "比较基准：与过去的小费形态相比，两项反向变化"
      },
      {
        "word": "often",
        "judge": "钉范围：脱钩是经常发生，不是每单必然"
      }
    ],
    "reading": "小费 对 顾客 形成强制并脱离服务质量，方向往里（被强制掏钱），态度为反",
    "predict": "若出题，正确项必是「小费更具强制性、与服务质量脱钩」方向（Q22C / Q25A）",
    "gist10": "小费变强制且脱离服务",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "小费如今更能体现服务质量",
        "by": "disassociated from service quality"
      },
      {
        "type": "过度推断",
        "text": "所有小费都是被强迫给的",
        "by": "seems to be more coercive（似乎更具强制性，程度而非全部）"
      },
      {
        "type": "偷换概念",
        "text": "小费正变得越来越慷慨",
        "by": "less generous（是更不慷慨）"
      }
    ]
  }
};

window.KAOYAN_VERB_2025.reading2 = {
  "y2025-r2-p1-s1": {
    "clauses": [
      "主句：the National Health Service was visionary",
      "时间状语从句：When it was established",
      "非谓语（现在分词）：offering high-quality, timely care（补充说明）",
      "非谓语（不定式）：to meet the dominant needs（目的状语）",
      "定语从句：it served（省略关系词，修饰 the population）"
    ],
    "verbs": [
      {
        "chunk": "was established",
        "gloss": "被创立（体系被建起来）",
        "dir": "flat"
      },
      {
        "chunk": "was visionary",
        "gloss": "富有远见（对创立行为的评价）",
        "dir": "flat"
      },
      {
        "chunk": "offering",
        "gloss": "提供（把照护送出去）",
        "dir": "out"
      },
      {
        "chunk": "to meet",
        "gloss": "满足（把服务对接需求）",
        "dir": "out"
      },
      {
        "chunk": "served",
        "gloss": "服务（把服务给到人群）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "When",
        "judge": "钉范围：把“有远见”锁定在创立之初那一刻"
      },
      {
        "word": "to meet",
        "judge": "钉范围：说明提供照护的目的指向哪些需求"
      }
    ],
    "reading": "NHS 对 其所服务人群 提供高质量及时照护，方向正（服务往外给）",
    "predict": "若出题，正确项必是“创立之初设计合理、曾满足民众需求”方向",
    "gist10": "创立之初设计有远见",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "NHS 从建立起就已落后于时代",
        "by": "was visionary 与 offering high-quality, timely care"
      },
      {
        "type": "过度推断",
        "text": "NHS 至今仍能完全满足所有人的需求",
        "by": "When it was established（只限定创立之时）"
      },
      {
        "type": "偷换概念",
        "text": "NHS 的远见在于压低了医疗成本",
        "by": "care / needs（谈的是照护与需求，未提成本）"
      }
    ]
  },
  "y2025-r2-p1-s2": {
    "clauses": [
      "主句：it is clear that …（it 为形式主语）",
      "主语从句：that the model is out of date",
      "介词短语（时间状语）：Nearly 75 years on",
      "with 复合结构：with the UK facing very different health challenges",
      "非谓语（现在分词）：facing（逻辑主语是 the UK）"
    ],
    "verbs": [
      {
        "chunk": "facing",
        "gloss": "面对（挑战压到面前）",
        "dir": "flat"
      },
      {
        "chunk": "is clear",
        "gloss": "显而易见（判断）",
        "dir": "flat"
      },
      {
        "chunk": "is out of date",
        "gloss": "已过时（被时代甩在后面）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Nearly 75 years on",
        "judge": "钉范围：把判断锁定在创立近 75 年后的当下"
      },
      {
        "word": "with",
        "judge": "钉范围：交代“过时”这一判断所依托的背景条件"
      }
    ],
    "reading": "时代 对 NHS 模式 宣判过时，方向反（旧模式被甩出局）",
    "predict": "若出题，正确项必是“NHS 模式已不合时宜、难以满足当下需求”方向",
    "gist10": "七十五年后模式过时",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "NHS 的模式至今仍然先进适用",
        "by": "is out of date"
      },
      {
        "type": "偷换概念",
        "text": "过时的是英国的医疗投入而不是模式",
        "by": "the model（主语明确指模式）"
      },
      {
        "type": "无中生有",
        "text": "文章说 NHS 已被私营医疗取代",
        "by": "out of date（只说落伍，未提被取代）"
      }
    ]
  },
  "y2025-r2-p2-s1": {
    "clauses": [
      "主句：we are lagging behind many of our peers",
      "介词短语（范围状语）：From life expectancy to cancer and infant mortality rates",
      "介词短语（后置修饰）：of our peers（修饰 many）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "处于（进行时助动词，强调差距一直在）",
        "dir": "flat"
      },
      {
        "chunk": "lagging",
        "gloss": "持续落后（长期状态）",
        "dir": "flat"
      },
      {
        "chunk": "lagging behind",
        "gloss": "被同类国家甩在后面",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "From … to …",
        "judge": "钉范围：把比较限定在这几项指标之内"
      },
      {
        "word": "behind",
        "judge": "比较基准：以 peers 为标尺，英国处在后方"
      }
    ],
    "reading": "英国 对 同类国家 在多项指标上落后，方向反（被甩在后面）",
    "predict": "若出题，正确项必是“英国健康表现不如同类国家”方向",
    "gist10": "健康指标全面落后",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "英国在预期寿命等指标上领先同类国家",
        "by": "lagging behind"
      },
      {
        "type": "以偏概全",
        "text": "英国在每一项健康指标上都垫底",
        "by": "From life expectancy to cancer and infant mortality rates（只列这几项）"
      },
      {
        "type": "偷换概念",
        "text": "落后的是英国的医疗投入水平",
        "by": "life expectancy / mortality rates（比的是结果指标）"
      }
    ]
  },
  "y2025-r2-p2-s2": {
    "clauses": [
      "分句一主句：healthcare is becoming increasingly inaccessible",
      "with 复合结构：With more than 6.8 million on waitlists",
      "定语从句：who cannot opt to pay for private treatment",
      "非谓语（不定式）：to pay for private treatment（作 opt 的宾语）",
      "分句二主句：the cost of providing healthcare is squeezing out investment"
    ],
    "verbs": [
      {
        "chunk": "is becoming",
        "gloss": "正变得（状态持续推移）",
        "dir": "flat"
      },
      {
        "chunk": "cannot opt to pay",
        "gloss": "无力选择自费（被挡在付费通道外）",
        "dir": "out"
      },
      {
        "chunk": "is squeezing out",
        "gloss": "挤占、挤走（把别处的投入排挤出去）",
        "dir": "out"
      },
      {
        "chunk": "providing",
        "gloss": "提供（把医疗服务给出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "With",
        "judge": "钉范围：用 680 万人排队交代“难以获得”的背景规模"
      },
      {
        "word": "and",
        "judge": "递进：把财政挤占叠加到可及性下降之上"
      },
      {
        "word": "for those who",
        "judge": "钉范围：把“难以获得”限定在不能自费的人群"
      }
    ],
    "reading": "医疗体系 对 无力自费者 关门、对 其他公共服务 挤走投入，方向反（双重往外排挤）",
    "predict": "若出题，正确项必是“NHS 越来越难满足民众需求、并挤占其他公共服务”方向",
    "gist10": "看病更难且挤占他项",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "医疗服务正变得更易获得、更便宜",
        "by": "increasingly inaccessible"
      },
      {
        "type": "偷换概念",
        "text": "被挤占的是医疗系统内部的投入",
        "by": "investment in other public services"
      },
      {
        "type": "以偏概全",
        "text": "所有英国人都已无法获得医疗服务",
        "by": "for those who cannot opt to pay（限定人群）"
      }
    ]
  },
  "y2025-r2-p2-s3": {
    "clauses": [
      "时间状语从句：As demand for healthcare continues to grow",
      "主句：pressures on the workforce will only become more acute",
      "非谓语（不定式）：to grow（作 continues 的宾语）",
      "定语从句：which is already near breaking point（修饰 the workforce）"
    ],
    "verbs": [
      {
        "chunk": "continues to grow",
        "gloss": "持续增长（需求不断扩张）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "处于（判定状态）",
        "dir": "flat"
      },
      {
        "chunk": "will become more acute",
        "gloss": "变得更加严峻（压力收紧）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "As",
        "judge": "钉范围 + 因果：把压力加剧锁定在需求增长这一条件下"
      },
      {
        "word": "only",
        "judge": "递进：强调只会更糟，排除缓解可能"
      },
      {
        "word": "already",
        "judge": "钉范围：说明需求再涨之前压力就已逼近极限"
      }
    ],
    "reading": "需求增长 对 医疗人力 持续加压，方向反（压力收紧、逼近崩溃）",
    "predict": "若出题，正确项必是“需求上升会使人手压力进一步恶化”方向",
    "gist10": "需求涨人力更吃紧",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "需求增长反而会缓解人力压力",
        "by": "only become more acute"
      },
      {
        "type": "过度推断",
        "text": "医疗人力已经彻底崩溃",
        "by": "near breaking point（只是接近，尚未崩溃）"
      },
      {
        "type": "答非所问",
        "text": "本句在讨论如何增加医护人员数量",
        "by": "pressures … will become more acute（只讲压力，未提方案）"
      }
    ]
  },
  "y2025-r2-p3-s1": {
    "clauses": [
      "主句：Many of the answers are well rehearsed",
      "介词短语（三层后置修饰）：of the answers / to the crisis / in health and care",
      "被动结构：are rehearsed（被动形式作表语，表状态）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定归类）",
        "dir": "flat"
      },
      {
        "chunk": "well rehearsed",
        "gloss": "被反复演练（早已讲熟、收进套路）",
        "dir": "in"
      },
      {
        "chunk": "answers to",
        "gloss": "回应、解答（向危机给出答案）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "to",
        "judge": "钉范围：把“答案”限定为针对这场危机的答案"
      },
      {
        "word": "in",
        "judge": "钉范围：把危机领域限定在健康与社会照护"
      }
    ],
    "reading": "现有方案 对 这场危机 只是被反复复述，方向中性偏反（熟而无新意）",
    "predict": "若出题，正确项必是“这些对策并不新鲜、人人都会说”方向",
    "gist10": "对策多是老生常谈",
    "traps": [
      {
        "type": "字面含义",
        "text": "这些方案经过了充分的排练和演练",
        "by": "well rehearsed（引申为被反复讲，不是排练节目）"
      },
      {
        "type": "以偏概全",
        "text": "所有对策都毫无价值",
        "by": "Many of the answers（只说许多，并非全部）"
      },
      {
        "type": "无中生有",
        "text": "作者认为这些方案在临床上不可行",
        "by": "rehearsed（讲的是“说得多”，未提可行性）"
      }
    ]
  },
  "y2025-r2-p3-s2": {
    "clauses": [
      "主句：We need to be much better at …",
      "非谓语（不定式）：to be much better（作 need 的宾语）",
      "动名词短语：reducing and diverting demand（at 的宾语）",
      "动名词短语：managing it（rather than 后的平行成分）"
    ],
    "verbs": [
      {
        "chunk": "need",
        "gloss": "需要（提出要求）",
        "dir": "flat"
      },
      {
        "chunk": "to be better at",
        "gloss": "更善于（能力往上提）",
        "dir": "in"
      },
      {
        "chunk": "reducing",
        "gloss": "减少（把需求压下去）",
        "dir": "in"
      },
      {
        "chunk": "diverting",
        "gloss": "分流（把需求引到别处）",
        "dir": "out"
      },
      {
        "chunk": "managing",
        "gloss": "管理、应付（在原地硬管住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "rather than",
        "judge": "取前舍后：肯定“减少/分流”，把“只管理”舍掉"
      },
      {
        "word": "simply",
        "judge": "钉范围：否定的不是“管理”本身，而是“仅仅管理”"
      }
    ],
    "reading": "我们 对 医疗需求 要减少并分流，而不是硬管，方向正（往外疏导）",
    "predict": "若出题，正确项必是“应减少和分流需求，而非只做管理”方向",
    "gist10": "要分流需求而非硬管",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者主张把需求管得更严更集中",
        "by": "rather than simply managing it"
      },
      {
        "type": "偷换概念",
        "text": "要在减少医院数量上做得更好",
        "by": "demand on health services（对象是需求，不是医院）"
      },
      {
        "type": "过度推断",
        "text": "只要分流需求就能解决整场危机",
        "by": "much better at（只讲改进方向，未说足够）"
      }
    ]
  },
  "y2025-r2-p3-s3": {
    "clauses": [
      "主句：Much more needs to be invested",
      "非谓语（不定式被动）：to be invested（作 needs 的宾语）",
      "非谓语（不定式）：to reduce our reliance（目的状语）",
      "介词短语：in communities and primary care（投入方向）"
    ],
    "verbs": [
      {
        "chunk": "needs",
        "gloss": "需要（缺口存在）",
        "dir": "flat"
      },
      {
        "chunk": "to be invested",
        "gloss": "被投入（资源投进去）",
        "dir": "in"
      },
      {
        "chunk": "to reduce",
        "gloss": "减少（把依赖降下来）",
        "dir": "in"
      },
      {
        "chunk": "reliance on",
        "gloss": "依赖（凡事靠向医院）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "in",
        "judge": "钉范围：把投入限定在社区与基层医疗"
      },
      {
        "word": "to",
        "judge": "钉范围：说明投入的目的指向“减少依赖”"
      }
    ],
    "reading": "资源 向 社区与基层医疗 倾斜，以削弱对医院的依赖，方向正（资源往里投）",
    "predict": "若出题，正确项必是“应加大对社区与基层医疗的投入”方向",
    "gist10": "多投社区少依赖医院",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "应把更多资源投向大型医院",
        "by": "to reduce our reliance on hospitals"
      },
      {
        "type": "偷换概念",
        "text": "要削减对社区医疗的投入",
        "by": "in communities and primary care（这是投入对象）"
      },
      {
        "type": "答非所问",
        "text": "本句在解释医院为何人满为患",
        "by": "needs to be invested（讲的是投放方向，不是原因）"
      }
    ]
  },
  "y2025-r2-p3-s4": {
    "clauses": [
      "主句：capacity in social care needs to be greater",
      "非谓语（不定式）：to be greater（作 needs 的宾语）",
      "非谓语（不定式）：to support the growing number of people（目的状语）",
      "非谓语（现在分词）：living with long-term conditions（修饰 people）"
    ],
    "verbs": [
      {
        "chunk": "needs",
        "gloss": "需要（能力有缺口）",
        "dir": "flat"
      },
      {
        "chunk": "to be greater",
        "gloss": "变得更强（能力往上加）",
        "dir": "in"
      },
      {
        "chunk": "to support",
        "gloss": "支撑、托住（把病人接住）",
        "dir": "in"
      },
      {
        "chunk": "living with",
        "gloss": "带着……生活（长期共处）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：把社会照护追加进“必须加强”的清单"
      },
      {
        "word": "to",
        "judge": "钉范围：说明扩容的目的是接住长期病患者"
      }
    ],
    "reading": "社会照护 对 长期病患者 扩容承接，方向往里（把人收进来照护）",
    "predict": "若出题，正确项必是“社会照护能力也需同步扩容”方向",
    "gist10": "社会照护也要扩容",
    "traps": [
      {
        "type": "偷换概念",
        "text": "需要扩大的是医院床位",
        "by": "capacity in social care"
      },
      {
        "type": "正反颠倒",
        "text": "长期病患者的人数正在下降",
        "by": "the growing number of people"
      },
      {
        "type": "过度推断",
        "text": "扩容社会照护就能治好长期病",
        "by": "to support（只讲支撑照护，未讲治愈）"
      }
    ]
  },
  "y2025-r2-p4-s1": {
    "clauses": [
      "主句：we have failed to make meaningful progress",
      "让步状语（介词短语）：despite two decades of strategies and a number of major health reforms",
      "非谓语（不定式）：to make meaningful progress（作 failed 的宾语）",
      "介词短语：on any of these aims（修饰 progress）"
    ],
    "verbs": [
      {
        "chunk": "have failed",
        "gloss": "未能做到（二十年努力落空）",
        "dir": "flat"
      },
      {
        "chunk": "to make",
        "gloss": "做出（动作本身）",
        "dir": "flat"
      },
      {
        "chunk": "make meaningful progress",
        "gloss": "取得实质进展（向目标靠拢）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Yet",
        "judge": "取前舍后：前面讲对策人人会说，重心落在“却仍未做成”"
      },
      {
        "word": "despite",
        "judge": "让步只取主句：让步承认战略与改革，立场仍是“失败”"
      },
      {
        "word": "any",
        "judge": "钉范围：在否定句中把范围扩到“一个都没有”"
      }
    ],
    "reading": "二十年改革 对 既定目标 未产出进展，方向反（投入多、结果空）",
    "predict": "若出题，正确项必是“尽管改革不断，这些目标仍未达成”方向",
    "gist10": "改革二十年收效甚微",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "多项改革已让这些目标取得实质进展",
        "by": "have failed to make meaningful progress"
      },
      {
        "type": "偷换概念",
        "text": "失败的原因是战略数量还不够多",
        "by": "two decades of strategies（讲的是时间长、数量多，问题在效果）"
      },
      {
        "type": "以偏概全",
        "text": "所有医疗改革都毫无意义",
        "by": "on any of these aims（限定的是这些目标，不是否定改革本身）"
      }
    ]
  },
  "y2025-r2-p4-s2": {
    "clauses": [
      "主句：That is why …（why 引导表语从句）",
      "表语从句：the Reform think tank is launching a new programme",
      "非谓语（过去分词）：entitled “Reimagining health”（后置定语）",
      "非谓语（过去分词）：supported by ten former health ministers（后置定语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定因果）",
        "dir": "flat"
      },
      {
        "chunk": "is launching",
        "gloss": "正在启动（把项目推出来）",
        "dir": "out"
      },
      {
        "chunk": "entitled",
        "gloss": "命名为（贴标签）",
        "dir": "flat"
      },
      {
        "chunk": "supported by",
        "gloss": "得到……支持（把支持收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "That is why",
        "judge": "钉范围：把“启动项目”锁定为对上一句失败的反应"
      },
      {
        "word": "by",
        "judge": "钉范围：说明支持来自十位前卫生大臣"
      }
    ],
    "reading": "智库 对 医疗议题 推出新项目，方向正（议程往外推出）",
    "predict": "若出题，正确项必是“该项目意在重构医疗体系、重新思考健康”方向",
    "gist10": "智库启动健康重构项目",
    "traps": [
      {
        "type": "偷换概念",
        "text": "该项目由政府卫生部门发起",
        "by": "the Reform think tank（主体是智库）"
      },
      {
        "type": "无中生有",
        "text": "十位前卫生大臣为该智库提供了资金",
        "by": "supported by（只讲支持，未提出资）"
      },
      {
        "type": "过度推断",
        "text": "该项目已经取代了现行医疗模式",
        "by": "is launching（只是启动，尚未取代）"
      }
    ]
  },
  "y2025-r2-p4-s3": {
    "clauses": [
      "主句：we are calling for a conversation and a rethink",
      "介词短语：about the future of health in the UK（修饰 conversation）",
      "介词短语：of the hospital-centric model（修饰 rethink）",
      "定语从句：we retain（省略关系词，修饰 model）"
    ],
    "verbs": [
      {
        "chunk": "are calling for",
        "gloss": "呼吁（把诉求抛出去）",
        "dir": "out"
      },
      {
        "chunk": "retain",
        "gloss": "继续保留（不肯放手）",
        "dir": "in"
      },
      {
        "chunk": "rethink",
        "gloss": "重新思考（把旧想法翻一遍）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Together",
        "judge": "钉范围：强调智库与十位前大臣共同发声"
      },
      {
        "word": "and",
        "judge": "递进：对话之外再加“紧急反思”，诉求加码"
      },
      {
        "word": "much more",
        "judge": "比较基准：与现有讨论的开放度相比，要求更高"
      }
    ],
    "reading": "多方 对 英国医疗模式 要求公开对话与紧急反思，方向正（推动改变）",
    "predict": "若出题，正确项必是“呼吁对以医院为中心的模式做根本反思”方向",
    "gist10": "呼吁反思医院中心模式",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者主张维持现有的以医院为中心的模式",
        "by": "urgent rethink of the hospital-centric model we retain"
      },
      {
        "type": "偷换概念",
        "text": "呼吁的核心是增加医疗预算",
        "by": "conversation / rethink（诉求是对话与反思，不是钱）"
      },
      {
        "type": "以偏概全",
        "text": "所有英国人都支持这一呼吁",
        "by": "we（指智库与十位前大臣，并非全民）"
      }
    ]
  },
  "y2025-r2-p5-s1": {
    "clauses": [
      "主句：This must begin with the question",
      "宾语从句（of 后）：how we maximise the health of the nation",
      "介词短语：of the nation（修饰 the health）",
      "平行成分（rather than 后）：(to) “fix” the NHS"
    ],
    "verbs": [
      {
        "chunk": "must begin with",
        "gloss": "必须从……开始（把起点定在问题上）",
        "dir": "flat"
      },
      {
        "chunk": "maximise",
        "gloss": "最大化（把全民健康往上顶）",
        "dir": "out"
      },
      {
        "chunk": "“fix”",
        "gloss": "修好（把坏掉的东西补回正轨）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "rather than",
        "judge": "取前舍后：要“最大化健康”，舍“修 NHS”"
      },
      {
        "word": "how",
        "judge": "钉范围：把问题限定为“怎么做”，不是“要不要做”"
      }
    ],
    "reading": "作者 对 NHS 议题 换了提问方式，方向正（从修机器转向提升全民健康）",
    "predict": "若出题，正确项必是“应聚焦提升全民健康，而不是修补 NHS”方向",
    "gist10": "先问健康而非修医院",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为当务之急是把 NHS 修好",
        "by": "rather than “fix” the NHS"
      },
      {
        "type": "字面含义",
        "text": "作者主张放弃 NHS、另建新体系",
        "by": "“fix” 加引号（否定的是“修”这个框架，不是否定 NHS 本身）"
      },
      {
        "type": "偷换概念",
        "text": "作者要最大化的是医院的救治效率",
        "by": "the health of the nation（对象是国民健康，不是医院效率）"
      }
    ]
  },
  "y2025-r2-p5-s2": {
    "clauses": [
      "主句：It is estimated that …（It 为形式主语）",
      "主语从句：healthcare accounts for only about 20% of health outcomes",
      "插入语：for example（举例，不作成分）"
    ],
    "verbs": [
      {
        "chunk": "is estimated",
        "gloss": "据估计（被动引出判断，不担责）",
        "dir": "flat"
      },
      {
        "chunk": "accounts for",
        "gloss": "占（把两成份额划到医疗名下）",
        "dir": "in"
      },
      {
        "chunk": "accounts for only about 20%",
        "gloss": "仅约两成（把医疗的权重压小）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "for example",
        "judge": "递进：用数据给上句“健康不只靠医疗”举证"
      },
      {
        "word": "only",
        "judge": "钉范围：把医疗的作用压到两成"
      },
      {
        "word": "about",
        "judge": "钉范围：给数字留余地，不绝对化"
      }
    ],
    "reading": "医疗 对 健康结果 只贡献约两成，方向中性（作用被限定）",
    "predict": "若出题，正确项必是“医疗只是健康结果的一小部分”方向",
    "gist10": "医疗只占健康两成",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "医疗决定了绝大部分健康结果",
        "by": "only about 20%"
      },
      {
        "type": "字面含义",
        "text": "医疗要为两成的健康问题负责",
        "by": "accounts for（是占比，不是担责）"
      },
      {
        "type": "过度推断",
        "text": "因此医疗投入应当完全取消",
        "by": "20%（只说明占比小，未否定其必要）"
      }
    ]
  },
  "y2025-r2-p5-s3": {
    "clauses": [
      "主句一（倒装）：Much more important are the places",
      "定语从句：we live, work and socialise（省略关系词与介词）",
      "主句二（存在句）：there is no clear cross-government strategy",
      "动名词短语：improving these social determinants of health（for 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定何者更重要）",
        "dir": "flat"
      },
      {
        "chunk": "live, work and socialise",
        "gloss": "生活、工作、社交（人在场所里活动）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "存在（战略缺位）",
        "dir": "flat"
      },
      {
        "chunk": "improving",
        "gloss": "改善（把因素往好里调）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "yet",
        "judge": "取前舍后：前半说场所重要，重心落在“却没有战略”"
      },
      {
        "word": "Much more",
        "judge": "比较基准：与医疗相比，场所因素更重要"
      },
      {
        "word": "no",
        "judge": "钉范围：直接否掉战略的存在"
      }
    ],
    "reading": "场所因素 对 健康 更为关键，而政策 对其 缺位，方向反（应有而无）",
    "predict": "若出题，正确项必是“健康的社会因素更关键、却缺乏统筹政策”方向",
    "gist10": "社会因素重要但缺策",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "已有明确的跨部门战略来改善社会因素",
        "by": "there is no clear cross-government strategy"
      },
      {
        "type": "偷换概念",
        "text": "更重要的是医院的诊疗水平",
        "by": "the places we live, work and socialise"
      },
      {
        "type": "过度推断",
        "text": "只要改善社会因素就不再需要医疗系统",
        "by": "Much more important（只说更重要，未说可替代）"
      }
    ]
  },
  "y2025-r2-p5-s4": {
    "clauses": [
      "主句：taxpayers are left with the heavy price tag",
      "时间状语从句：when policies like the national obesity strategy are scrapped",
      "动名词短语：treating the illnesses（of 的宾语）",
      "定语从句：that result（修饰 the illnesses）"
    ],
    "verbs": [
      {
        "chunk": "are scrapped",
        "gloss": "被废止（政策被扔掉）",
        "dir": "out"
      },
      {
        "chunk": "are left with",
        "gloss": "被迫承担（账单压在身上）",
        "dir": "in"
      },
      {
        "chunk": "treating",
        "gloss": "治疗（把钱花在治病上）",
        "dir": "out"
      },
      {
        "chunk": "result",
        "gloss": "由此产生（疾病跟着来）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Worse",
        "judge": "递进：在上句“缺战略”之上再加一层恶果"
      },
      {
        "word": "when",
        "judge": "钉范围：把成本转嫁锁定在“政策被废止”这一条件下"
      },
      {
        "word": "like",
        "judge": "钉范围：用举例限定政策与疾病的范围，非全部"
      }
    ],
    "reading": "政策废止 使 纳税人 承担治疗账单，方向反（成本转嫁给个人）",
    "predict": "若出题，正确项必是“砍掉预防政策最终让纳税人多掏治疗费”方向",
    "gist10": "砍预防政策纳税人买单",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "废止肥胖战略反而为纳税人省了钱",
        "by": "are left with the heavy price tag"
      },
      {
        "type": "偷换概念",
        "text": "承担这笔费用的是保险公司",
        "by": "taxpayers（主体是纳税人）"
      },
      {
        "type": "以偏概全",
        "text": "所有疾病都由肥胖战略被废止引起",
        "by": "like diabetes（举例）、that result（只指由此产生的病）"
      }
    ]
  },
  "y2025-r2-p6-s1": {
    "clauses": [
      "主句：Reform wants to ask …",
      "非谓语（不定式）：to ask（作 wants 的宾语）",
      "宾语从句：how power and resources should be distributed in our health system",
      "被动结构：should be distributed（施动者缺省）"
    ],
    "verbs": [
      {
        "chunk": "wants",
        "gloss": "想要（提出意图）",
        "dir": "flat"
      },
      {
        "chunk": "to ask",
        "gloss": "追问（把问题抛出去）",
        "dir": "out"
      },
      {
        "chunk": "should be distributed",
        "gloss": "应当被分配（把权力资源分下去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "how",
        "judge": "钉范围：问的是分配方式，不是要不要分"
      },
      {
        "word": "and",
        "judge": "并列：权力与资源同属分配对象"
      }
    ],
    "reading": "智库 对 医疗体系 追问权力与资源如何分配，方向中性（先设问）",
    "predict": "若出题，正确项必是“应重新分配医疗体系中的权力与资源”方向",
    "gist10": "追问权力资源怎么分",
    "traps": [
      {
        "type": "答非所问",
        "text": "本句给出了资源分配的具体方案",
        "by": "wants to ask（只是提出要问，未给答案）"
      },
      {
        "type": "偷换概念",
        "text": "要分配的是医护人员而不是权力",
        "by": "power and resources"
      },
      {
        "type": "过度推断",
        "text": "作者主张把全部权力都下放给地方",
        "by": "should be distributed（只问怎么分，未定方案）"
      }
    ]
  },
  "y2025-r2-p7-s1": {
    "clauses": [
      "主句（疑问句一）：What health functions should remain at the centre",
      "并列疑问句二：what should be given to local leaders",
      "形容词短语后置（省略 who are）：often responsible for services that create health",
      "定语从句：that create health（修饰 services）",
      "介词短语：with a much better understanding of the needs of their populations（与 responsible 并列）"
    ],
    "verbs": [
      {
        "chunk": "should remain",
        "gloss": "应留在（收在中央不动）",
        "dir": "in"
      },
      {
        "chunk": "should be given",
        "gloss": "应被交给（把职能递出去）",
        "dir": "out"
      },
      {
        "chunk": "create",
        "gloss": "产生、造就（服务产出健康）",
        "dir": "out"
      },
      {
        "chunk": "understanding",
        "gloss": "了解（把本地需求装进心里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个疑问句是同一分权问题的两面"
      },
      {
        "word": "often",
        "judge": "钉范围：说明这是地方领导者的常态职责，不是偶发"
      },
      {
        "word": "much better",
        "judge": "比较基准：与中央相比，地方更懂本地需求"
      }
    ],
    "reading": "作者 对 卫生职能 提出中央与地方如何分权，方向中性偏正（倾向下放）",
    "predict": "若出题，正确项必是“地方领导者应承担更大角色、更懂民众需求”方向",
    "gist10": "职能该留中央还是下放",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者主张把所有职能都收归中央",
        "by": "what should be given to local leaders"
      },
      {
        "type": "偷换概念",
        "text": "地方领导者更懂的是临床治疗技术",
        "by": "understanding of the needs of their populations（懂的是需求）"
      },
      {
        "type": "过度推断",
        "text": "文章已确定哪些职能必须下放",
        "by": "What health functions should remain（仍是设问，未有定论）"
      }
    ]
  }
};

window.KAOYAN_VERB_2025.reading3 = {
  "y2025-r3-p1-s1": {
    "clauses": [
      "主句：Heat action plans have been proliferating",
      "同位语：or HAPs（与主语同指，非句子成分）",
      "介词短语：in India（地点）/ in the past few years（时间）"
    ],
    "verbs": [
      {
        "chunk": "have been proliferating",
        "gloss": "数量不断增多（往外铺开）",
        "dir": "out"
      },
      {
        "chunk": "have been",
        "gloss": "一直（完成进行，强调持续）",
        "dir": "flat"
      },
      {
        "chunk": "proliferating",
        "gloss": "激增、繁衍（自行变多）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "in the past few years",
        "judge": "钉范围：只限最近几年，不含更早时期"
      },
      {
        "word": "or HAPs",
        "judge": "钉范围：把全称收窄为简称，两者同一对象"
      },
      {
        "word": "in India",
        "judge": "钉范围：地域只限印度"
      }
    ],
    "reading": "印度 对 高温行动计划 持续增订，方向往外（计划数量向外扩张）",
    "predict": "若出题，正确项必是「印度近年不断出台高温行动计划」方向",
    "gist10": "印度高温计划激增",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "印度的高温行动计划近年逐渐减少",
        "by": "have been proliferating（是增多，不是减少）"
      },
      {
        "type": "答非所问",
        "text": "计划规定了何时发布高温预警",
        "by": "proliferating（本句只讲数量变化，内容在下一句）"
      },
      {
        "type": "过度推断",
        "text": "印度所有城市都已制定该计划",
        "by": "in India（只讲全国层面增多，未说全覆盖）"
      }
    ]
  },
  "y2025-r3-p1-s2": {
    "clauses": [
      "主句：an HAP spells out …",
      "宾语从句：when and how officials should issue heat warnings and alert hospitals",
      "并列谓语：should issue … and (should) alert …（共用情态动词）",
      "介词短语：In general（句首状语）"
    ],
    "verbs": [
      {
        "chunk": "spells out",
        "gloss": "明确规定（把要求摊开写清）",
        "dir": "out"
      },
      {
        "chunk": "should issue",
        "gloss": "应当发布（把预警放出去）",
        "dir": "out"
      },
      {
        "chunk": "alert",
        "gloss": "提醒、告警（把消息递到机构）",
        "dir": "out"
      },
      {
        "chunk": "should",
        "gloss": "应当（义务判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In general",
        "judge": "钉范围：只讲通常情形，留出例外空间"
      },
      {
        "word": "when and how",
        "judge": "钉范围：把义务限定在时点与方式两个维度"
      },
      {
        "word": "and",
        "judge": "并列：issue 与 alert 属于同一主体的两个动作"
      }
    ],
    "reading": "计划 对 官员 规定发布预警与通知机构的义务，方向往外（指令向下向外传达）",
    "predict": "若出题，正确项必是「计划明确了发布预警的时点与方式」方向",
    "gist10": "计划规定预警发布方式",
    "traps": [
      {
        "type": "偷换概念",
        "text": "计划只管医院内部的救治流程",
        "by": "issue heat warnings and alert hospitals（先发布预警再通知机构）"
      },
      {
        "type": "过度推断",
        "text": "所有 HAP 都按同一标准执行",
        "by": "In general（只说通常情形）"
      },
      {
        "type": "无中生有",
        "text": "计划规定了预警的具体温度数值",
        "by": "when and how（只说时点与方式，未给数值）"
      }
    ]
  },
  "y2025-r3-p1-s3": {
    "clauses": [
      "主句：Nagpur's plan calls for … and advises …",
      "非谓语（不定式）：to set aside cold wards（calls for 的宾补）",
      "非谓语（不定式）：to give construction laborers a break（advises 的宾补）",
      "介词短语：for treating heatstroke patients（目的）/ on very hot days（时间条件）"
    ],
    "verbs": [
      {
        "chunk": "calls for",
        "gloss": "要求（把义务压给医院）",
        "dir": "in"
      },
      {
        "chunk": "set aside",
        "gloss": "预留出（把病房腾出来备用）",
        "dir": "in"
      },
      {
        "chunk": "advises",
        "gloss": "建议（把意见递给建筑商）",
        "dir": "out"
      },
      {
        "chunk": "give … a break",
        "gloss": "让工人停工歇息（把工时让出去）",
        "dir": "out"
      },
      {
        "chunk": "treating",
        "gloss": "收治（把病人接进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "for instance",
        "judge": "钉范围：纳格普尔只是一个例子，不能推及全国"
      },
      {
        "word": "and",
        "judge": "并列：两个条款同属一份计划"
      },
      {
        "word": "on very hot days",
        "judge": "钉范围：只在酷热天生效，不是常态安排"
      }
    ],
    "reading": "纳格普尔的计划 对 医院与建筑商 布置防暑动作，方向往里（把病房与工时收拢到防暑上）",
    "predict": "若出题，正确项必是「计划提出了应对高温的具体措施」方向（对应 Q31A）",
    "gist10": "计划落医院与工地",
    "traps": [
      {
        "type": "以偏概全",
        "text": "印度所有城市都照搬纳格普尔做法",
        "by": "for instance（只是举例）"
      },
      {
        "type": "偷换概念",
        "text": "计划要求建筑商提高施工质量",
        "by": "give construction laborers a break（是让工人休息，排除 Q31B）"
      },
      {
        "type": "过度推断",
        "text": "低温病房能治愈所有中暑病人",
        "by": "for treating heatstroke patients（只说用于收治，未说治愈）"
      }
    ]
  },
  "y2025-r3-p2-s1": {
    "clauses": [
      "主句：implementation has been uneven",
      "介词短语：of existing HAPs（修饰 implementation）",
      "介词短语：according to a report from the Center for Policy Research（信息来源）",
      "转折连词：But（把上段判断翻面）"
    ],
    "verbs": [
      {
        "chunk": "has been uneven",
        "gloss": "参差不齐（各地落实差距没被拉平）",
        "dir": "flat"
      },
      {
        "chunk": "has been",
        "gloss": "一直处于（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "existing",
        "gloss": "现行的（已经摆在那里的）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前段讲计划写得好，重心落在执行不齐"
      },
      {
        "word": "according to",
        "judge": "钉范围：把结论限定为一家机构的报告，不是定论"
      },
      {
        "word": "existing",
        "judge": "钉范围：只管已出台的计划，不含拟议中的"
      }
    ],
    "reading": "报告 对 现有计划 判定落实不齐，方向中性（描述执行状态）",
    "predict": "若出题，正确项必是「现有计划执行不到位」方向（Q32 的问题入口）",
    "gist10": "现有计划落实不齐",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "现有计划执行得相当均衡",
        "by": "uneven（是不均衡）"
      },
      {
        "type": "过度推断",
        "text": "所有计划都完全没被执行",
        "by": "uneven（是不齐，不是全无）"
      },
      {
        "type": "答非所问",
        "text": "计划内容本身设计得不合理",
        "by": "implementation（讲执行，不讲内容设计）"
      }
    ]
  },
  "y2025-r3-p2-s2": {
    "clauses": [
      "主句：Many lack adequate funding",
      "插入分句：it found（it 指 report，可还原为 as it found）",
      "省略：Many (of them) 后省 of the HAPs"
    ],
    "verbs": [
      {
        "chunk": "lack",
        "gloss": "缺乏（资金不到位）",
        "dir": "flat"
      },
      {
        "chunk": "lack adequate funding",
        "gloss": "经费不达标（该拨进来的钱没拨够）",
        "dir": "in"
      },
      {
        "chunk": "found",
        "gloss": "发现（给出调查结论）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "it found",
        "judge": "钉范围：把判断归于报告，不是作者自述"
      },
      {
        "word": "Many",
        "judge": "钉范围：只说其中许多，不是全部"
      },
      {
        "word": "adequate",
        "judge": "比较基准：与「够用」这条线比，尚未达标"
      }
    ],
    "reading": "报告 对 许多计划 指出资金不足，方向中性（缺钱，未讲钱往哪走）",
    "predict": "若出题，正确项必是「许多计划经费不足」方向",
    "gist10": "许多计划缺钱",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有计划都没有经费",
        "by": "Many（只说许多）"
      },
      {
        "type": "偷换概念",
        "text": "计划缺少执行人员",
        "by": "funding（是资金，不是人手）"
      },
      {
        "type": "无中生有",
        "text": "政府已承诺追加拨款",
        "by": "lack（只讲缺口，未提补救）"
      }
    ]
  },
  "y2025-r3-p2-s3": {
    "clauses": [
      "主句：their triggering thresholds are not customized",
      "介词短语：to the local climate（customize 的搭配）",
      "并列连词：And（承接上句再添一条）"
    ],
    "verbs": [
      {
        "chunk": "are not customized",
        "gloss": "未按本地情况设定（本地参数没被收进来）",
        "dir": "in"
      },
      {
        "chunk": "are",
        "gloss": "是（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "triggering",
        "gloss": "触发（把预警放出去的动作）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：在上句缺钱之外再加一条问题"
      },
      {
        "word": "often",
        "judge": "钉范围：只是往往，不排除个别计划已本地化"
      },
      {
        "word": "to the local climate",
        "judge": "钉范围：把定制标准限定为当地气候"
      }
    ],
    "reading": "计划 对 本地气候 未做阈值适配，方向反（该收进来的本地参数没收）",
    "predict": "若出题，正确项必是「预警阈值未本地化」方向（Q32B）",
    "gist10": "阈值没按本地气候定",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "阈值已按各地气候分别设定",
        "by": "are not customized（是否定式）"
      },
      {
        "type": "以偏概全",
        "text": "所有计划的阈值都不合理",
        "by": "often（只是往往）"
      },
      {
        "type": "偷换概念",
        "text": "计划根本没有设定触发阈值",
        "by": "their triggering thresholds（阈值存在，只是没本地化）"
      }
    ]
  },
  "y2025-r3-p3-s1": {
    "clauses": [
      "主句：high daytime temperatures might serve as an adequate trigger",
      "介词短语：In some areas（地点限定）",
      "介词短语：for alerts（说明触发对象）"
    ],
    "verbs": [
      {
        "chunk": "might serve as",
        "gloss": "或许充当（把温度当作触发条件）",
        "dir": "flat"
      },
      {
        "chunk": "serve as an adequate trigger",
        "gloss": "足以触发（把预警放出去）",
        "dir": "out"
      },
      {
        "chunk": "might",
        "gloss": "或许（推测，不确定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In some areas",
        "judge": "钉范围：只限部分地区，为下句 But 留反转余地"
      },
      {
        "word": "alone",
        "judge": "钉范围：把条件收窄到「仅白天温度」一项"
      },
      {
        "word": "might",
        "judge": "钉范围：推测语气，不能读成必然"
      }
    ],
    "reading": "部分地区 把 白天高温 当作足够触发条件，方向中性（判断是否够用）",
    "predict": "若出题，正确项必是「有些地方只靠白天高温即可预警」方向",
    "gist10": "有的地方看白天高温",
    "traps": [
      {
        "type": "过度推断",
        "text": "白天高温必然触发预警",
        "by": "might（只是或许）"
      },
      {
        "type": "以偏概全",
        "text": "所有地区都只看白天温度",
        "by": "In some areas（只限部分地区）"
      },
      {
        "type": "答非所问",
        "text": "这些地区已建成完整预警体系",
        "by": "serve as an adequate trigger（只说够触发，未说体系建成）"
      }
    ]
  },
  "y2025-r3-p3-s2": {
    "clauses": [
      "主句：nighttime temperatures or humidity might be as important a gauge of risk as daytime highs",
      "比较结构：as … as daytime highs（等比）",
      "介词短语：in other places（地点）/ of risk（修饰 gauge）"
    ],
    "verbs": [
      {
        "chunk": "might be",
        "gloss": "或许是（推测判定）",
        "dir": "flat"
      },
      {
        "chunk": "be as important a gauge … as daytime highs",
        "gloss": "把夜温与湿度抬到与白天高温同级（纳入同等权重）",
        "dir": "in"
      },
      {
        "chunk": "might",
        "gloss": "或许（不确定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：真正立场落在「其他地方标准不同」这半句"
      },
      {
        "word": "or",
        "judge": "并列：夜间温度与湿度二者居其一即可作指标"
      },
      {
        "word": "as … as",
        "judge": "比较基准：以白天最高温为基准做等比"
      }
    ],
    "reading": "其他地方 把 夜间温度或湿度 提到与白天高温同级，方向往里（把更多因素纳入衡量体系）",
    "predict": "若出题，正确项必是「指标应因地区而异、纳入湿度与夜温」方向（Q33A）",
    "gist10": "别处夜温湿度同样关键",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "夜间温度在任何地方都不重要",
        "by": "might be as important … as（是同等重要）"
      },
      {
        "type": "以偏概全",
        "text": "所有地区都该以湿度为主要指标",
        "by": "in other places（只限另一些地方）"
      },
      {
        "type": "过度推断",
        "text": "湿度已取代温度成为唯一指标",
        "by": "as important … as（是并列同等，不是取代）"
      }
    ]
  },
  "y2025-r3-p4-s1": {
    "clauses": [
      "主句：Mumbai's April heat stroke deaths highlighted the need",
      "插入分句：researchers say（信息来源）",
      "介词短语：for more nuanced and localized warnings（修饰 the need）"
    ],
    "verbs": [
      {
        "chunk": "highlighted",
        "gloss": "凸显、暴露（把短板摊到明面上）",
        "dir": "out"
      },
      {
        "chunk": "say",
        "gloss": "表示（给出判断）",
        "dir": "flat"
      },
      {
        "chunk": "highlighted the need",
        "gloss": "把改进要求提上台面",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "researchers say",
        "judge": "钉范围：把判断归于研究者，不是记者断言"
      },
      {
        "word": "more",
        "judge": "比较基准：与现有预警相比，要求更细更本地"
      },
      {
        "word": "and",
        "judge": "并列：nuanced 与 localized 是两个并列的改进方向"
      }
    ],
    "reading": "死亡事件 对 预警体系 暴露短板，方向往外（把问题摆出来）",
    "predict": "若出题，正确项必是「预警需更细且更本地化」方向（Q33A）",
    "gist10": "死亡事件倒逼预警细化",
    "traps": [
      {
        "type": "偷换概念",
        "text": "死亡事件说明应增加医院床位",
        "by": "the need for more nuanced and localized warnings（要的是预警改进）"
      },
      {
        "type": "过度推断",
        "text": "孟买此后已改用新预警系统",
        "by": "highlighted the need（只讲凸显需求，未讲已改）"
      },
      {
        "type": "答非所问",
        "text": "研究者统计了当天的死亡人数",
        "by": "highlighted（讲意义，不讲数字）"
      }
    ]
  },
  "y2025-r3-p4-s2": {
    "clauses": [
      "主句：That day's high temperature was 1°C shy of the heat wave alert threshold",
      "非谓语（过去分词）：set by national meteorological authorities（修饰 threshold）",
      "介词短语：for coastal cities（修饰 threshold）/ of roughly 36°C（修饰 temperature）"
    ],
    "verbs": [
      {
        "chunk": "was 1°C shy of",
        "gloss": "差 1℃ 未达（低于阈值）",
        "dir": "flat"
      },
      {
        "chunk": "was",
        "gloss": "是（判定数值）",
        "dir": "flat"
      },
      {
        "chunk": "set by",
        "gloss": "由……设定（把标准定下来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "shy of",
        "judge": "比较基准：与阈值相比，还差一点"
      },
      {
        "word": "for coastal cities",
        "judge": "钉范围：阈值只适用沿海城市，不覆盖全国"
      },
      {
        "word": "roughly",
        "judge": "钉范围：36℃ 是约数，不是精确值"
      }
    ],
    "reading": "当天高温 对 预警阈值 差 1℃ 未触及，方向中性（接近但未达标）",
    "predict": "若出题，正确项必是「当天温度并未达到官方预警阈值」方向",
    "gist10": "高温差一度未达标",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "当天温度已超过热浪预警阈值",
        "by": "1°C shy of（是差 1℃，未超）"
      },
      {
        "type": "偷换概念",
        "text": "该阈值适用于印度所有城市",
        "by": "for coastal cities（只限沿海城市）"
      },
      {
        "type": "字面含义",
        "text": "当天的温度让人感到「害羞」",
        "by": "shy of（固定搭配，意为不足）"
      }
    ]
  },
  "y2025-r3-p4-s3": {
    "clauses": [
      "主句：the effects were amplified by humidity … and the lack of shade",
      "同位语：an often neglected factor in heat alert systems（解释 humidity）",
      "介词短语：at the late-morning outdoor ceremony（修饰 shade）",
      "并列：humidity and the lack of shade（共用 were amplified by）"
    ],
    "verbs": [
      {
        "chunk": "were amplified",
        "gloss": "被放大（风险被推高）",
        "dir": "out"
      },
      {
        "chunk": "were amplified by",
        "gloss": "由……加剧（把因素叠加进来）",
        "dir": "in"
      },
      {
        "chunk": "neglected",
        "gloss": "被忽视（没被纳入预警体系）",
        "dir": "in"
      },
      {
        "chunk": "lack",
        "gloss": "缺乏（遮阴缺失）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：温度没到阈值，问题在别处"
      },
      {
        "word": "and",
        "judge": "并列：湿度与缺遮阴同为放大因素"
      },
      {
        "word": "often",
        "judge": "钉范围：是「常常」被忽视，不是从来无人提及"
      }
    ],
    "reading": "湿度与缺遮阴 对 高温影响 起放大作用，方向往外（把风险推高）",
    "predict": "若出题，正确项必是「温度之外的因素放大了风险」方向（Q33A）",
    "gist10": "湿度缺阴放大高温",
    "traps": [
      {
        "type": "偷换概念",
        "text": "是温度本身超标导致死亡",
        "by": "were amplified by humidity … and the lack of shade（温度未达阈值）"
      },
      {
        "type": "以偏概全",
        "text": "所有预警系统都只看湿度",
        "by": "an often neglected factor（是被忽视的因素，不是唯一指标）"
      },
      {
        "type": "字面含义",
        "text": "破折号中间的内容在修饰 ceremony",
        "by": "an often neglected factor in heat alert systems（解释的是 humidity）"
      }
    ]
  },
  "y2025-r3-p5-s1": {
    "clauses": [
      "主句：urban planner Kotharkar's team is working on a model plan",
      "非谓语（不定式）：To help improve HAPs（目的状语）",
      "定语从句：that outlines best practices and could be adapted to local conditions",
      "介词短语：to local conditions（adapt 的搭配）"
    ],
    "verbs": [
      {
        "chunk": "is working on",
        "gloss": "正在制定（把方案往前推）",
        "dir": "out"
      },
      {
        "chunk": "outlines",
        "gloss": "列出（把做法摊开写清）",
        "dir": "out"
      },
      {
        "chunk": "could be adapted to",
        "gloss": "可被调整以适配（把本地条件收进来）",
        "dir": "in"
      },
      {
        "chunk": "help improve",
        "gloss": "帮助改进（把水平往上抬）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "To help improve",
        "judge": "钉范围：目的限定为改进现有计划"
      },
      {
        "word": "and",
        "judge": "并列：outlines 与 could be adapted 同属 that 从句"
      },
      {
        "word": "could",
        "judge": "钉范围：只是「可以」，不是必然被采用"
      }
    ],
    "reading": "团队 对 示范计划 编写并留出本地化空间，方向往外（把做法推给各地）",
    "predict": "若出题，正确项必是「团队在编可供各地调整的示范计划」方向",
    "gist10": "团队编制示范计划",
    "traps": [
      {
        "type": "偷换概念",
        "text": "团队已替各城市定好最终计划",
        "by": "a model plan（是示范，不是最终版）"
      },
      {
        "type": "过度推断",
        "text": "该计划一定会被各地采纳",
        "by": "could be adapted（只是可以被调整）"
      },
      {
        "type": "答非所问",
        "text": "团队在统计各城市的死亡数据",
        "by": "is working on a model plan（工作是编计划）"
      }
    ]
  },
  "y2025-r3-p5-s2": {
    "clauses": [
      "主句：all cities should create a vulnerability map",
      "插入分句：she says（信息来源）",
      "非谓语（不定式）：to help focus responses on the populations most at risk（目的状语）",
      "介词短语：on the populations（focus 的搭配）"
    ],
    "verbs": [
      {
        "chunk": "should create",
        "gloss": "应当绘制（把地图做出来）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "表示（给出主张）",
        "dir": "flat"
      },
      {
        "chunk": "focus … on",
        "gloss": "把应对集中到（资源往重点人群收）",
        "dir": "in"
      },
      {
        "chunk": "help",
        "gloss": "有助于（推动目的达成）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Among other things",
        "judge": "钉范围：只是众多建议中的一条"
      },
      {
        "word": "should",
        "judge": "钉范围：是应然建议，不是已发生事实"
      },
      {
        "word": "most at risk",
        "judge": "钉范围：只圈定风险最高的一档人群"
      }
    ],
    "reading": "科塔卡尔 对 各城市 建议绘图以聚焦高风险人群，方向往里（资源向内收拢到重点人群）",
    "predict": "若出题，正确项必是「地图用于锁定需重点关注的地区与人群」方向（Q34B）",
    "gist10": "地图锁定高风险人群",
    "traps": [
      {
        "type": "偷换概念",
        "text": "地图用来预测未来气温",
        "by": "vulnerability map（量的是脆弱性，不是气温）"
      },
      {
        "type": "过度推断",
        "text": "画了地图就不会再有人中暑死亡",
        "by": "to help focus responses（只是辅助聚焦）"
      },
      {
        "type": "以偏概全",
        "text": "只有大城市才需要这张地图",
        "by": "all cities（所有城市）"
      }
    ]
  },
  "y2025-r3-p6-s1": {
    "clauses": [
      "主句：Such mapping doesn't need to be complex",
      "非谓语（不定式）：to be complex（need 的宾语）",
      "插入分句：Kotharkar says（信息来源）"
    ],
    "verbs": [
      {
        "chunk": "doesn't need",
        "gloss": "不需要（把要求往下调）",
        "dir": "flat"
      },
      {
        "chunk": "to be",
        "gloss": "成为（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "说（给出判断）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Such",
        "judge": "钉范围：只指上句那种脆弱性地图"
      },
      {
        "word": "doesn't need",
        "judge": "钉范围：否定「必须复杂」这一前提"
      },
      {
        "word": "Kotharkar says",
        "judge": "钉范围：把判断归于科塔卡尔本人"
      }
    ],
    "reading": "科塔卡尔 对 绘图复杂度 降低门槛，方向中性（否定高要求）",
    "predict": "若出题，正确项必是「脆弱性地图可以很简单」方向",
    "gist10": "地图不必复杂",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "脆弱性地图必须做得非常复杂",
        "by": "doesn't need to be complex"
      },
      {
        "type": "过度推断",
        "text": "简单地图同样能精准预测伤亡",
        "by": "doesn't need to be complex（只说不必复杂，未保证效果）"
      },
      {
        "type": "答非所问",
        "text": "地图应由中央政府统一绘制",
        "by": "Such mapping（讲复杂度，不讲由谁做）"
      }
    ]
  },
  "y2025-r3-p6-s2": {
    "clauses": [
      "主句：A useful map can be created",
      "非谓语（-ing 动名词）：by looking at even a few key parameters（方式状语）",
      "介词短语：at even a few key parameters（look at 的搭配）"
    ],
    "verbs": [
      {
        "chunk": "can be created",
        "gloss": "可以被做出（把图产出）",
        "dir": "out"
      },
      {
        "chunk": "looking at",
        "gloss": "考察、查看（把参数纳入视野）",
        "dir": "in"
      },
      {
        "chunk": "can",
        "gloss": "能够（可行性判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "by",
        "judge": "钉范围：把方法限定为「看参数」这一条路径"
      },
      {
        "word": "even",
        "judge": "递进：连少数几个都足够，强调门槛低"
      },
      {
        "word": "a few",
        "judge": "钉范围：数量少，但不是「一个都不需要」"
      }
    ],
    "reading": "制图者 对 少数关键参数 考察后成图，方向往里（把参数收进依据）",
    "predict": "若出题，正确项必是「少量关键参数即可支撑地图绘制」方向",
    "gist10": "几个参数即可成图",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "地图需要海量数据才能做出",
        "by": "even a few key parameters"
      },
      {
        "type": "字面含义",
        "text": "地图靠「看」这个动作凭空出现",
        "by": "can be created by looking at（by 表方式，含选取参数）"
      },
      {
        "type": "过度推断",
        "text": "参数越少地图越准确",
        "by": "a few key parameters（只说够用，未说越少越好）"
      }
    ]
  },
  "y2025-r3-p6-s3": {
    "clauses": [
      "主句：neighborhoods or informal dwellings could get special warnings or be bolstered with cooling centers",
      "定语从句：that cope poorly with heat（修饰 informal dwellings）",
      "介词短语：with a large elderly population（修饰 neighborhoods）/ with cooling centers（手段）",
      "并列谓语：could get … or (could) be bolstered …（第二个 could 省略）"
    ],
    "verbs": [
      {
        "chunk": "could get",
        "gloss": "可以获得（把预警发到这些地方）",
        "dir": "out"
      },
      {
        "chunk": "be bolstered with",
        "gloss": "被加强（把降温中心配进去）",
        "dir": "in"
      },
      {
        "chunk": "cope poorly with",
        "gloss": "难以应对（扛不住热）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "For example",
        "judge": "钉范围：以下只是举例，不是全部对象"
      },
      {
        "word": "or",
        "judge": "并列：两类地点并列，措施也可二选一"
      },
      {
        "word": "poorly",
        "judge": "比较基准：与「能扛住热」的正常水平相比"
      }
    ],
    "reading": "城市 对 高风险社区 发预警并配置降温中心，方向往里（资源向薄弱地带收拢）",
    "predict": "若出题，正确项必是「对高风险地区给予特别关照」方向（Q34B）",
    "gist10": "高风险社区优先保障",
    "traps": [
      {
        "type": "偷换概念",
        "text": "所有社区都能获得降温中心",
        "by": "a large elderly population or informal dwellings（只限两类）"
      },
      {
        "type": "以偏概全",
        "text": "社区里只要有老人就必须建降温中心",
        "by": "could get … or be bolstered（是可以，不是必须）"
      },
      {
        "type": "过度推断",
        "text": "降温中心能彻底消除高温风险",
        "by": "be bolstered with（只是加强保障）"
      }
    ]
  },
  "y2025-r3-p6-s4": {
    "clauses": [
      "主句：The Nagpur project has already created a risk and vulnerability map",
      "定语从句：which enabled Kotharkar to tell officials …",
      "非谓语（不定式）：to tell officials …（enable sb to do 的宾补）",
      "宾语从句（疑问词 + 不定式）：which neighborhoods to focus on"
    ],
    "verbs": [
      {
        "chunk": "has already created",
        "gloss": "已经做出（把图产出）",
        "dir": "out"
      },
      {
        "chunk": "enabled … to tell",
        "gloss": "使……能够告知（把信息传给决策端）",
        "dir": "out"
      },
      {
        "chunk": "to focus on",
        "gloss": "把注意力集中到（资源往重点社区收）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "already",
        "judge": "钉范围：强调已完成，不是计划中"
      },
      {
        "word": "which",
        "judge": "钉范围：作用只归于这张地图"
      },
      {
        "word": "in the event of",
        "judge": "钉范围：只在热浪真的发生时适用"
      }
    ],
    "reading": "地图 对 官员决策 提供依据，方向往外（信息从研究端流向决策端）",
    "predict": "若出题，正确项必是「地图帮助确定重点关注的社区」方向（Q34B）",
    "gist10": "地图指明重点社区",
    "traps": [
      {
        "type": "偷换概念",
        "text": "地图用来预测今夏气温走势",
        "by": "which neighborhoods to focus on（定的是地点，不是气温）"
      },
      {
        "type": "过度推断",
        "text": "有了地图今夏就不会有人死亡",
        "by": "enabled … to tell（只是让决策有依据）"
      },
      {
        "type": "答非所问",
        "text": "纳格普尔项目已推广到全国",
        "by": "The Nagpur project（只讲这一个项目）"
      }
    ]
  },
  "y2025-r3-p7-s1": {
    "clauses": [
      "主句：HAPs shouldn't just include short-term emergency responses but also recommend medium- to long-term measures",
      "插入分句：researchers say（信息来源）",
      "定语从句：that could make communities cooler（修饰 measures）"
    ],
    "verbs": [
      {
        "chunk": "shouldn't just include",
        "gloss": "不应只包含（把范围限制的反面）",
        "dir": "flat"
      },
      {
        "chunk": "recommend",
        "gloss": "推荐（把措施推给各地）",
        "dir": "out"
      },
      {
        "chunk": "could make",
        "gloss": "能使（产生降温效果）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not just … but also",
        "judge": "递进：前半让步，重心在 but also 之后"
      },
      {
        "word": "researchers say",
        "judge": "钉范围：把主张归于研究者"
      },
      {
        "word": "could",
        "judge": "钉范围：只是「能够」，不是必然奏效"
      }
    ],
    "reading": "研究者 对 HAP 提出扩容要求，方向往外（把中长期措施推到前台）",
    "predict": "若出题，正确项必是「计划应服务更广目标、不止于应急」方向（Q35D）",
    "gist10": "计划应兼顾中长期",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "计划只该管短期应急",
        "by": "shouldn't just include … but also recommend"
      },
      {
        "type": "偷换概念",
        "text": "研究者主张增加中暑救治投入",
        "by": "medium- to long-term measures（讲长效措施）"
      },
      {
        "type": "过度推断",
        "text": "中长期措施一定能消除高温",
        "by": "could make（只是有可能）"
      }
    ]
  },
  "y2025-r3-p7-s2": {
    "clauses": [
      "主句：Kotharkar's team has been able to advise city officials",
      "非谓语（不定式）：to advise city officials …（be able to do）",
      "介词短语：about where to plant trees（建议内容）",
      "非谓语（不定式）：to provide shade（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "has been able to advise",
        "gloss": "得以提出建议（把意见递出去）",
        "dir": "out"
      },
      {
        "chunk": "to plant",
        "gloss": "种植（把树添到地上）",
        "dir": "in"
      },
      {
        "chunk": "to provide",
        "gloss": "提供（把阴凉给出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "for example",
        "judge": "钉范围：只是纳格普尔一地的例子"
      },
      {
        "word": "about",
        "judge": "钉范围：建议只限「在哪种树」这件事"
      },
      {
        "word": "to provide shade",
        "judge": "钉范围：种树目的限定为遮阴"
      }
    ],
    "reading": "团队 对 市政官员 就种树地点提建议，方向往外（把方案递到决策端）",
    "predict": "若出题，正确项必是「计划可指导种树遮阴这类长效措施」方向",
    "gist10": "建议官员何处种树",
    "traps": [
      {
        "type": "偷换概念",
        "text": "团队替官员决定种什么树种",
        "by": "where to plant trees（讲地点，不讲树种）"
      },
      {
        "type": "过度推断",
        "text": "种树已使纳格普尔气温下降",
        "by": "advise … about（只是建议，未说效果）"
      },
      {
        "type": "无中生有",
        "text": "该建议由中央政府下达",
        "by": "Kotharkar's team … city officials（是团队对市官员）"
      }
    ]
  },
  "y2025-r3-p7-s3": {
    "clauses": [
      "主句：HAPs could also guide efforts",
      "非谓语（不定式）：to retrofit homes（修饰 efforts）",
      "非谓语（不定式）：(to) modify building regulations（省略 to，与前者并列）"
    ],
    "verbs": [
      {
        "chunk": "could guide",
        "gloss": "可以指导（把方向带给实践）",
        "dir": "out"
      },
      {
        "chunk": "to retrofit",
        "gloss": "改造（把旧房子翻新加固）",
        "dir": "in"
      },
      {
        "chunk": "modify",
        "gloss": "修订（把规则改掉）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在种树之外再加两条路径"
      },
      {
        "word": "or",
        "judge": "并列：两条路径可择一或并行"
      },
      {
        "word": "could",
        "judge": "钉范围：只是「可以」，非必然采用"
      }
    ],
    "reading": "HAP 对 住宅与建筑法规 施加引导，方向中性偏外（把作用范围往外扩）",
    "predict": "若出题，正确项必是「计划还能推动住房改造与法规修订」方向（Q35D）",
    "gist10": "计划可指导改造修规",
    "traps": [
      {
        "type": "以偏概全",
        "text": "计划只能用于应急响应",
        "by": "also guide efforts to retrofit … or modify（还有长效用途）"
      },
      {
        "type": "过度推断",
        "text": "计划将强制改造所有住宅",
        "by": "could guide（是引导，不是强制）"
      },
      {
        "type": "偷换概念",
        "text": "计划负责制定建筑法规",
        "by": "modify building regulations（是推动修订，不是立法本身）"
      }
    ]
  },
  "y2025-r3-p7-s4": {
    "clauses": [
      "引语分句一：Reducing deaths in an emergency is good target",
      "非谓语（不定式）：to have（后置修饰 target）",
      "引语分句二：it's the lowest target（but 转折）",
      "引述分句：says climate researcher Chandni Singh（主谓倒装）"
    ],
    "verbs": [
      {
        "chunk": "Reducing",
        "gloss": "减少（把死亡人数压下来）",
        "dir": "in"
      },
      {
        "chunk": "is",
        "gloss": "是（判定目标性质）",
        "dir": "flat"
      },
      {
        "chunk": "is the lowest target",
        "gloss": "是最低目标（把定位往下压）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "说（给出评价）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：好目标是让步，最低目标才是立场"
      },
      {
        "word": "the lowest",
        "judge": "比较基准：与其他层级目标比，排在最底"
      },
      {
        "word": "in an emergency",
        "judge": "钉范围：只限紧急状态这一场景"
      }
    ],
    "reading": "辛格 对 减少死亡这一目标 给出低定位，方向反（压低目标层级，要求更高）",
    "predict": "若出题，正确项必是「减少死亡只是最低目标、计划应有更高追求」方向（Q35D）",
    "gist10": "减少死亡只是底线",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "研究者认为减少死亡已经足够",
        "by": "but it's the lowest target"
      },
      {
        "type": "过度推断",
        "text": "研究者否定应急响应的价值",
        "by": "is good target to have（先肯定「好」，再压低）"
      },
      {
        "type": "字面含义",
        "text": "lowest 指死亡人数最低",
        "by": "the lowest target（修饰目标层级，不是死亡数）"
      }
    ]
  }
};

window.KAOYAN_VERB_2025.reading4 = {
  "y2025-r4-p1-s1": {
    "clauses": [
      "主句：desire paths are the unofficial footprints",
      "非谓语（-ing）：Navigating beyond … 作状语，逻辑主语是 desire paths",
      "非谓语（-ing）：revealing … 作伴随状语",
      "介词短语：of a community 修饰 footprints；of humans 修饰三个并列名词"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（判定归类）",
        "dir": "flat"
      },
      {
        "chunk": "Navigating beyond",
        "gloss": "越过、延伸到……之外",
        "dir": "flat"
      },
      {
        "chunk": "revealing",
        "gloss": "透露出（把偏好露出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "beyond",
        "judge": "钉范围：把观察范围定在铺装路面与公园之外"
      },
      {
        "word": "and",
        "judge": "并列：偏好、捷径、选择三项同属被揭示的内容"
      }
    ],
    "reading": "欲望路径 把 社区的隐性偏好 显露出来，方向往外（out：把没说出口的选择摊开）",
    "predict": "若出题，正确项必是「欲望路径反映群体求便的选择」方向",
    "gist10": "路径显露群体偏好",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "欲望路径是官方规划出来的路",
        "by": "unofficial footprints"
      },
      {
        "type": "偷换概念",
        "text": "路径反映的是个别人的审美",
        "by": "collective choices / shared shortcuts"
      },
      {
        "type": "无中生有",
        "text": "欲望路径只存在于公园里面",
        "by": "beyond the organised pavements and parks（范围在公园之外）"
      }
    ]
  },
  "y2025-r4-p1-s2": {
    "clauses": [
      "主句：these routes cut corners, bisect lawns and cross hills",
      "非谓语（-ing）：appearing as … 作方式状语",
      "非谓语（-ing）：representing … 作伴随状语",
      "非谓语（to do）：to go from point A to point B 作 capability 的定语"
    ],
    "verbs": [
      {
        "chunk": "appearing as",
        "gloss": "以……形态出现",
        "dir": "flat"
      },
      {
        "chunk": "cut corners",
        "gloss": "抄近道、省掉绕行",
        "dir": "out"
      },
      {
        "chunk": "bisect",
        "gloss": "横切（把草坪一分为二）",
        "dir": "flat"
      },
      {
        "chunk": "cross",
        "gloss": "翻越",
        "dir": "flat"
      },
      {
        "chunk": "representing",
        "gloss": "体现出（把能力显出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "otherwise",
        "judge": "钉范围：绿地本来是整齐的，只因踩踏才形成反差"
      },
      {
        "word": "as",
        "judge": "钉范围：限定它们以「土路」这一形态出现"
      }
    ],
    "reading": "这些路线 把 绿地 直接切开，方向往外（out：省掉绕行、径直穿出）",
    "predict": "若出题，正确项必是「踩路出于求快求便」方向",
    "gist10": "踩出土路为抄近道",
    "traps": [
      {
        "type": "偷换概念",
        "text": "只有人类才会踩出欲望路径",
        "by": "people （and animals）（括号里并列了动物）"
      },
      {
        "type": "过度推断",
        "text": "这些土路一定比规划道路更短",
        "by": "most effectively（讲效率，未断言更短）"
      },
      {
        "type": "字面含义",
        "text": "这些路是集体反抗政府的产物",
        "by": "collective disobedience（比喻不服从规划）"
      }
    ]
  },
  "y2025-r4-p2-s1": {
    "clauses": [
      "分句一主句：Urban planners interpret desire paths as …",
      "分句二主句：they offer valuable insights",
      "介词短语：into the dynamics 修饰 insights；between planning and behaviour 修饰 dynamics"
    ],
    "verbs": [
      {
        "chunk": "interpret … as",
        "gloss": "把……解读为（下判断）",
        "dir": "flat"
      },
      {
        "chunk": "offer",
        "gloss": "提供、给出（把洞见交出来）",
        "dir": "out"
      },
      {
        "chunk": "planning",
        "gloss": "规划（把秩序收进空间）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "more than just",
        "judge": "递进：否定「只是捷径」，把价值加码到洞见"
      },
      {
        "word": "between … and",
        "judge": "钉范围：把互动限定在规划与行为两端"
      }
    ],
    "reading": "规划者 把 欲望路径 读成规划与行为互动的样本，方向往里收（in：把民间走法纳入专业视野）",
    "predict": "若出题，正确项必是「欲望路径对规划有参考价值」方向",
    "gist10": "路径可反哺规划",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "规划者只把欲望路径当便利捷径",
        "by": "more than just convenient shortcuts"
      },
      {
        "type": "偷换概念",
        "text": "提供洞见的是城市规划者",
        "by": "they offer（they 指 desire paths）"
      },
      {
        "type": "无中生有",
        "text": "规划者已把欲望路径写进正式方案",
        "by": "interpret / offer（只说解读与提供，未提采纳）"
      }
    ]
  },
  "y2025-r4-p2-s2": {
    "clauses": [
      "主句：Ohio State University allowed … then proceeded …",
      "非谓语（to do）：to navigate the Oval … 作宾补",
      "非谓语（to do）：to pave the desire paths 作 proceeded 的宾语",
      "非谓语（-ing）：creating a web … 作结果状语",
      "定语从句：students had established（修饰 routes）"
    ],
    "verbs": [
      {
        "chunk": "allowed",
        "gloss": "放行、把通行权放给学生",
        "dir": "out"
      },
      {
        "chunk": "navigate",
        "gloss": "穿行",
        "dir": "flat"
      },
      {
        "chunk": "proceeded to pave",
        "gloss": "把野路铺成正式路面（收编）",
        "dir": "in"
      },
      {
        "chunk": "creating",
        "gloss": "织出（生成一张路网）",
        "dir": "out"
      },
      {
        "chunk": "had established",
        "gloss": "开辟出、走出",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "then",
        "judge": "递进：放任之后再加一步铺路，动作层层推进"
      },
      {
        "word": "freely",
        "judge": "钉范围：限定为自由穿行，不是按指定路线"
      }
    ],
    "reading": "校方 先放学生 自由踩路、再把踩痕 铺成路网，方向由外放（out）转为内收（in）",
    "predict": "若出题，正确项必是「校方顺势认可并采纳」方向",
    "gist10": "校方照踩痕铺路",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "校方禁止学生踩踏草坪",
        "by": "allowed … freely"
      },
      {
        "type": "答非所问",
        "text": "该校在欲望路径研究上领先",
        "by": "全句只讲放任与铺路，未提研究（对应 37B）"
      },
      {
        "type": "过度推断",
        "text": "该校把所有草坪都改成了道路",
        "by": "the desire paths（只铺被踩出来的那些）"
      }
    ]
  },
  "y2025-r4-p3-s1": {
    "clauses": [
      "主句：reluctance persists",
      "非谓语（to do）：to integrate desire paths into formal plans 作 reluctance 的定语",
      "非谓语（-ing）：citing concerns … 作伴随状语",
      "介词短语：among other planners 限定范围"
    ],
    "verbs": [
      {
        "chunk": "persists",
        "gloss": "持续存在（状态延续）",
        "dir": "flat"
      },
      {
        "chunk": "integrate … into",
        "gloss": "纳入正式规划（收进来）",
        "dir": "in"
      },
      {
        "chunk": "citing",
        "gloss": "举出、给出（把理由摆出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Yet",
        "judge": "取前舍后：前文的肯定在这里被转折盖过，重心落在抵触"
      },
      {
        "word": "primarily",
        "judge": "递进：三项担忧里把美观提到首位"
      }
    ],
    "reading": "部分规划者 把 欲望路径 挡在正式规划之外，方向往里收（in：收紧准入）",
    "predict": "若出题，正确项必是「抵触主要卡在美观」方向",
    "gist10": "规划者因美观抵触",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "规划者普遍愿意纳入欲望路径",
        "by": "Yet + reluctance persists"
      },
      {
        "type": "以偏概全",
        "text": "所有规划者都反对欲望路径",
        "by": "among other planners（只是一部分）"
      },
      {
        "type": "偷换概念",
        "text": "抵触的首要原因是安全隐患",
        "by": "primarily, aesthetics"
      }
    ]
  },
  "y2025-r4-p3-s2": {
    "clauses": [
      "主句：A Reddit webpage showcases images",
      "非谓语（-ed）：devoted to the phenomenon",
      "非谓语（-ing）：boasting nearly 50,000 members",
      "非谓语（-ed）：adorned with signs …",
      "非谓语（-ing）：instructing pedestrians to adhere to …",
      "非谓语（-ing）：underscoring … 作伴随状语"
    ],
    "verbs": [
      {
        "chunk": "showcases",
        "gloss": "展示出来（把画面摆给公众）",
        "dir": "out"
      },
      {
        "chunk": "devoted to",
        "gloss": "专用于、把注意力收进某一主题",
        "dir": "in"
      },
      {
        "chunk": "boasting",
        "gloss": "自称拥有、亮出规模",
        "dir": "out"
      },
      {
        "chunk": "instructing",
        "gloss": "要求、命令（约束行人）",
        "dir": "in"
      },
      {
        "chunk": "underscoring",
        "gloss": "凸显（把性质显出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：把标牌限定为路径上的附加物"
      },
      {
        "word": "nearly",
        "judge": "钉范围：近五万，不是整五万"
      }
    ],
    "reading": "网页 把 带禁令标牌的路径照片 展示出来，方向往外（out：把冲突摆到公众眼前）",
    "predict": "若出题，正确项必是「围绕路径用法存在对立意见」方向（38A）",
    "gist10": "标牌禁令反显叛逆",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "标牌是在鼓励行人走欲望路径",
        "by": "instructing pedestrians to adhere to designated walkways"
      },
      {
        "type": "偷换概念",
        "text": "网页展示的是官方规划图",
        "by": "images of local desire paths"
      },
      {
        "type": "过度推断",
        "text": "五万成员都反对这些路径",
        "by": "boasting nearly 50,000 members（只说人数，未说立场）"
      }
    ]
  },
  "y2025-r4-p3-s3": {
    "clauses": [
      "主句：This clash highlights an ongoing struggle",
      "介词短语：between … and … 修饰 struggle",
      "介词短语：of public spaces 修饰 evolution；for a … environment 修饰 desire"
    ],
    "verbs": [
      {
        "chunk": "highlights",
        "gloss": "凸显（把矛盾显出来）",
        "dir": "out"
      },
      {
        "chunk": "user-driven",
        "gloss": "由使用者驱动的",
        "dir": "flat"
      },
      {
        "chunk": "curated",
        "gloss": "被精心挑选打理（把秩序收进去）",
        "dir": "in"
      },
      {
        "chunk": "controlled",
        "gloss": "被控制、被约束",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "between … and",
        "judge": "比较基准：把两种空间逻辑并置成对立两端"
      },
      {
        "word": "and",
        "judge": "并列：两端同属一场 struggle 的双方"
      }
    ],
    "reading": "冲突 把 自发演化 与 管控诉求 摆成对立，方向中性（一放一收）",
    "predict": "若出题，正确项必是「两种空间逻辑相持不下」方向",
    "gist10": "自发生长对抗管控",
    "traps": [
      {
        "type": "偷换概念",
        "text": "冲突发生在规划者与使用者两拨人之间",
        "by": "between the … evolution … and the desire（两端是两种力量，不是两拨人）"
      },
      {
        "type": "正反颠倒",
        "text": "作者认为视觉管控比自发演化更可取",
        "by": "organic, user-driven（褒义定语在前）"
      },
      {
        "type": "无中生有",
        "text": "这场争论已经有了结论",
        "by": "ongoing（仍在持续）"
      }
    ]
  },
  "y2025-r4-p4-s1": {
    "clauses": [
      "主句：The Wickquasgeck Trail is an example of …",
      "非谓语（-ed）：created by Native Americans 作后置定语",
      "非谓语（to do）：to cross … 与 (to) move … 并列作目的状语"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（归入某类）",
        "dir": "flat"
      },
      {
        "chunk": "created",
        "gloss": "踩出、开辟出",
        "dir": "out"
      },
      {
        "chunk": "cross",
        "gloss": "穿越",
        "dir": "flat"
      },
      {
        "chunk": "move",
        "gloss": "移动、往返",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "by",
        "judge": "钉范围：把踩出者钉在原住民身上"
      },
      {
        "word": "and",
        "judge": "并列：穿越森林与往返聚落是同一目的下的两个动作"
      }
    ],
    "reading": "原住民 把 曼哈顿森林 踩成一条通道，方向往外（out：开辟出可走的路线）",
    "predict": "若出题，正确项必是「欲望路径自古就被实际使用」方向（39D recognition）",
    "gist10": "古已有之的抄近路",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这条小径是荷兰殖民者开辟的",
        "by": "created by Native Americans"
      },
      {
        "type": "答非所问",
        "text": "例子说明城市规划十分重要",
        "by": "an example of a historical desire path（说明路径存在，不是规划）"
      },
      {
        "type": "过度推断",
        "text": "原住民只走这一条路",
        "by": "an example（只是举例）"
      }
    ]
  },
  "y2025-r4-p4-s2": {
    "clauses": [
      "主句：This trail was widened and made …",
      "时间状语从句：when Dutch colonists arrived",
      "非谓语（-ed）：known at the time as … 作后置定语",
      "介词短语：into one of … / across the island"
    ],
    "verbs": [
      {
        "chunk": "arrived",
        "gloss": "到来",
        "dir": "flat"
      },
      {
        "chunk": "was widened",
        "gloss": "被拓宽（把路面往外扩）",
        "dir": "out"
      },
      {
        "chunk": "made into",
        "gloss": "被改造成（纳入正式道路）",
        "dir": "in"
      },
      {
        "chunk": "known as",
        "gloss": "被称为",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "when",
        "judge": "钉范围：把拓宽的时间钉在殖民者到来时"
      },
      {
        "word": "or",
        "judge": "钉范围：同义改写，锁定是同一个街名的两种叫法"
      }
    ],
    "reading": "殖民者 把 小径 拓宽并升级为贸易干道，方向往里收（in：纳入正式路网）",
    "predict": "若出题，正确项必是「欲望路径被官方收编升级」方向",
    "gist10": "小径被拓成干道",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这条小径一直保持原始土路的样子",
        "by": "was widened and made into"
      },
      {
        "type": "偷换概念",
        "text": "拓宽小径的是英国殖民者",
        "by": "when Dutch colonists arrived"
      },
      {
        "type": "字面含义",
        "text": "当时有两条街，一条叫 de Heere Straat，一条叫 Gentlemen's Street",
        "by": "or（同一条街的两个叫法）"
      }
    ]
  },
  "y2025-r4-p4-s3": {
    "clauses": [
      "主句：the street was renamed Broadway",
      "非谓语（-ing）：Following … 作时间状语",
      "介词短语：of control 修饰 assumption；in New York 限定地点"
    ],
    "verbs": [
      {
        "chunk": "Following",
        "gloss": "在……之后",
        "dir": "flat"
      },
      {
        "chunk": "assumption of control",
        "gloss": "接管控制权（把权收进手里）",
        "dir": "in"
      },
      {
        "chunk": "was renamed",
        "gloss": "被改名",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Following",
        "judge": "钉范围：把改名钉在英国接管之后"
      }
    ],
    "reading": "英国 把 街道 改名，方向中性（flat：只换名称，未改走向）",
    "predict": "若出题，正确项必是「街名随控制权更替」方向",
    "gist10": "英国改名百老汇",
    "traps": [
      {
        "type": "字面含义",
        "text": "街道跟着英国人一起搬走了",
        "by": "Following（表时间，不是跟随）"
      },
      {
        "type": "偷换概念",
        "text": "荷兰人把它改名为百老汇",
        "by": "the British assumption of control"
      },
      {
        "type": "过度推断",
        "text": "改名之后街道的走向也变了",
        "by": "was renamed（只提名字）"
      }
    ]
  },
  "y2025-r4-p4-s4": {
    "clauses": [
      "主句：Broadway stands out as one of the few areas",
      "定语从句：that defies the grid-based system",
      "非谓语（-ed）：applied to the rest of the city",
      "非谓语（-ing）：cutting a diagonal … 作伴随状语"
    ],
    "verbs": [
      {
        "chunk": "stands out",
        "gloss": "突出、显出来",
        "dir": "out"
      },
      {
        "chunk": "defies",
        "gloss": "不服从、抗拒",
        "dir": "out"
      },
      {
        "chunk": "applied",
        "gloss": "被套用、施加",
        "dir": "in"
      },
      {
        "chunk": "cutting",
        "gloss": "斜切而过",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Notably",
        "judge": "递进：提示这是需要划重点的例外"
      },
      {
        "word": "the rest of",
        "judge": "比较基准：拿全城其余部分与百老汇对照"
      }
    ],
    "reading": "百老汇 对 全城方格网 构成例外，方向往外（out：不受统一网格约束）",
    "predict": "若出题，正确项必是「百老汇是网格体系的例外」方向",
    "gist10": "百老汇斜穿方格网",
    "traps": [
      {
        "type": "偷换概念",
        "text": "纽约全市都采用斜向路网",
        "by": "the rest of the city（其余部分才是网格）"
      },
      {
        "type": "答非所问",
        "text": "百老汇是纽约最繁华的商业街",
        "by": "全句只讲走向与例外，未提繁华"
      },
      {
        "type": "过度推断",
        "text": "百老汇完全不受任何规划约束",
        "by": "one of the few areas（只是少数例外之一）"
      }
    ]
  },
  "y2025-r4-p5-s1": {
    "clauses": [
      "主句：desire paths have sparked a fascination",
      "定语从句：that can approach obsession",
      "独立主格：with the Reddit page serving as a hub（-ing 短语）"
    ],
    "verbs": [
      {
        "chunk": "have sparked",
        "gloss": "激起（把热度放出来）",
        "dir": "out"
      },
      {
        "chunk": "can approach",
        "gloss": "可能接近（某种程度）",
        "dir": "flat"
      },
      {
        "chunk": "serving as",
        "gloss": "充当、作为",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：把 Reddit 页面定为伴随出现的聚集地"
      },
      {
        "word": "can",
        "judge": "钉范围：只是可能达到痴迷，不是必然"
      }
    ],
    "reading": "网络 把 欲望路径 推成近乎痴迷的话题，方向往外（out：热度扩散）",
    "predict": "若出题，正确项必是「网络关注高到近乎痴迷」方向",
    "gist10": "网络热度近乎痴迷",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "网络对欲望路径反应冷淡",
        "by": "have sparked a fascination"
      },
      {
        "type": "过度推断",
        "text": "所有人都已经为它痴迷",
        "by": "can approach（只是可能接近）"
      },
      {
        "type": "偷换概念",
        "text": "Reddit 页面是官方信息发布源",
        "by": "serving as a hub（只是聚集地）"
      }
    ]
  },
  "y2025-r4-p6-s1": {
    "clauses": [
      "主句：Contributors offer a wide array of stories",
      "介词短语：from … to … 作举例范围",
      "介词短语：of stories 修饰 array"
    ],
    "verbs": [
      {
        "chunk": "offer",
        "gloss": "提供、交上来",
        "dir": "out"
      },
      {
        "chunk": "little-known",
        "gloss": "鲜为人知（知道的人少）",
        "dir": "flat"
      },
      {
        "chunk": "long-established",
        "gloss": "长期确立、固定下来",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "from … to …",
        "judge": "钉范围：把举例的两端钉在新捷径与老路线上"
      },
      {
        "word": "a wide array of",
        "judge": "钉范围：强调种类多，不是只有一种故事"
      }
    ],
    "reading": "投稿者 把 各类路线故事 汇集上来，方向往外（out：把私藏经验交出来）",
    "predict": "若出题，正确项必是「故事种类多、新旧都有」方向",
    "gist10": "故事新旧冷门俱全",
    "traps": [
      {
        "type": "以偏概全",
        "text": "投稿只讲新发现的捷径",
        "by": "to long-established alternate routes"
      },
      {
        "type": "偷换概念",
        "text": "投稿者都是城市规划者",
        "by": "Contributors（未限定身份）"
      },
      {
        "type": "无中生有",
        "text": "这些故事已被官方采纳",
        "by": "offer a wide array of stories（只说提供）"
      }
    ]
  },
  "y2025-r4-p7-s1": {
    "clauses": [
      "主句：Animal desire paths highlight the adaptability",
      "非谓语（-ing）：forging trails … 修饰 ducks",
      "非谓语（-ing）：carving direct routes … 修饰 dogs",
      "介词短语：such as … / of these trails / in both human and animal experiences"
    ],
    "verbs": [
      {
        "chunk": "highlight",
        "gloss": "凸显（把特性显出来）",
        "dir": "out"
      },
      {
        "chunk": "forging",
        "gloss": "踩出、开出",
        "dir": "out"
      },
      {
        "chunk": "carving",
        "gloss": "踩出、刻出直路",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "such as",
        "judge": "钉范围：用鸭子与狗的例子限定动物路径"
      },
      {
        "word": "both … and",
        "judge": "并列：人与动物两端同时覆盖"
      }
    ],
    "reading": "动物 也 踩出直线路径，方向往外（out：把效率本能施展开）",
    "predict": "若出题，正确项必是「人与动物共有此特性」方向（40D）",
    "gist10": "动物同样踩出捷径",
    "traps": [
      {
        "type": "偷换概念",
        "text": "人类是模仿动物才踩出路径的",
        "by": "in both human and animal experiences（并列，不是先后模仿）"
      },
      {
        "type": "以偏概全",
        "text": "只有鸭子和狗会踩出路径",
        "by": "such as（举例，不是全部）"
      },
      {
        "type": "无中生有",
        "text": "动物路径比人类路径更有效率",
        "by": "本句只讲 adaptability，未比较效率"
      }
    ]
  },
  "y2025-r4-p7-s2": {
    "clauses": [
      "状语从句：As desire paths criss-cross …",
      "主句：they stand as a proof",
      "非谓语（动名词）：forging … and embracing … 作 on 的宾语"
    ],
    "verbs": [
      {
        "chunk": "criss-cross",
        "gloss": "纵横交错地穿过",
        "dir": "flat"
      },
      {
        "chunk": "stand as",
        "gloss": "构成、充当",
        "dir": "flat"
      },
      {
        "chunk": "forging",
        "gloss": "开辟（把新路打出来）",
        "dir": "out"
      },
      {
        "chunk": "embracing",
        "gloss": "拥抱、接纳",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "As",
        "judge": "钉范围：表时间或伴随，不是因果"
      },
      {
        "word": "both … and",
        "judge": "并列：现实与虚拟两种景观同时覆盖"
      }
    ],
    "reading": "欲望路径 把 现实与虚拟 连成一片，方向正（肯定集体坚持）",
    "predict": "若出题，正确项必是「欲望路径印证集体选择」方向",
    "gist10": "路径印证集体选择",
    "traps": [
      {
        "type": "字面含义",
        "text": "因为路径交错，所以它们成了证据",
        "by": "As（表伴随或时间，非因果）"
      },
      {
        "type": "偷换概念",
        "text": "证据证明的是个人的偏好",
        "by": "collective insistence / communal choice"
      },
      {
        "type": "过度推断",
        "text": "欲望路径终将取代正式道路",
        "by": "stand as a proof（只是象征性证明，未提取代）"
      }
    ]
  }
};
