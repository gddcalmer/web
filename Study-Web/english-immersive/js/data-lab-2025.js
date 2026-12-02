/* 2025 年阅读 · 逐句手术台（docs/精读教练规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_LAB_2025 = window.KAOYAN_LAB_2025 || {};

window.KAOYAN_LAB_2025.reading1 = {
  "paragraphs": {
    "y2025-r1-p1": {
      "role": "P1 · 历史惯例",
      "gist": "美国小费历来给靠小费维生的服务员；2010 年代数字支付改写了收款方式。"
    },
    "y2025-r1-p2": {
      "role": "P2 · 旧规矩的机制",
      "gist": "过去小费与工资水平、服务规范挂钩，且发生在服务之后，因此能奖励好服务。"
    },
    "y2025-r1-p3": {
      "role": "P3 · 时点反转",
      "gist": "小费索要的时点被提前，技术甚至把加小费变成自动动作。"
    },
    "y2025-r1-p4": {
      "role": "P4 · 技术与比例",
      "gist": "设备普及让开口要小费变容易，默认比例一路涨到 20% 以上，被称为小费通胀。"
    },
    "y2025-r1-p5": {
      "role": "P5 · 员工收入",
      "gist": "小费向来是 tipped 行业工人的重要收入，如今还在补贴低薪服务业员工。"
    },
    "y2025-r1-p6": {
      "role": "P6 · 分配不均与失败尝试",
      "gist": "小费只惠及服务员等前厅岗位，去小费化运动虽为公平却基本失败。"
    },
    "y2025-r1-p7": {
      "role": "P7 · 因果与批判",
      "gist": "雇主为不涨价而涨薪转投小费，顾客不堪其扰，小费变强制且脱离服务质量。"
    }
  },
  "sentences": {
    "y2025-r1-p1-s1": {
      "trim": "U.S. customers historically tipped people {they assumed were earning most (of their income) (via tips)}, (such as restaurant servers [earning less than the minimum wage]).",
      "trunk": "U.S. customers historically **tipped** people.",
      "trunkZh": "美国顾客历来会给这样一群人小费。",
      "hidden": "定语从句内部主干：they were earning most of their income via tips（they assumed 是插入的主谓）。",
      "translation": "美国顾客历来会给那些他们认为主要靠小费谋生的人小费，比如时薪还低于最低工资标准的餐厅服务员。",
      "verbRestore": "earning most of their income via tips 把「收入」名词化，还原成动作即「他们的钱大部分是从小费里挣来的」。",
      "grammar": [
        "主句：主语 U.S. customers，谓语 tipped，宾语 people，historically 为时间副词，说明这是长期惯例。",
        "定语从句（嵌入式）：{they assumed were earning most of their income via tips} 修饰 people，关系代词 whom/that 在 assumed 后省略，were earning 才是从句真正的谓语。",
        "介词短语：(of their income) 修饰代词 most，说明「其中大部分」；(via tips) 表收入来源。",
        "非谓语：[earning less than the minimum wage] 现在分词短语作后置定语，修饰 restaurant servers。",
        "举例结构：(such as restaurant servers …) 用 such as 把 people 收窄到具体岗位，避免读者理解成全体劳动者。"
      ],
      "pitfall": "they assumed 只是插入的主谓，真正的从句谓语是后面的 were earning；读到 assumed 不要收句，必须接上 were earning 才成立。另外 most 在此是代词（大部分收入），不是形容词最高级。",
      "logic": "无转折无因果，纯客观交代旧惯例，为下段「如今脱钩」立参照。",
      "pairs": [
        [
          "earning most of their income via tips",
          "was considered essential for waiters（Q21B：收入主要靠小费）"
        ],
        [
          "tipped",
          "gave tips to / 给小费"
        ],
        [
          "restaurant servers",
          "waiters / 服务员"
        ],
        [
          "less than the minimum wage",
          "below the minimum wage / 低于最低工资"
        ]
      ],
      "quiz": "they assumed 后面省略了什么成分？（关系代词 whom/that，作 assumed 的宾语）"
    },
    "y2025-r1-p1-s2": {
      "trim": "(In the early 2010s), a wide range (of businesses) started [processing purchases (with iPads and other digital payment systems)].",
      "trunk": "a wide range **started** [processing purchases].",
      "trunkZh": "一大批商家开始处理收款。",
      "hidden": "",
      "translation": "2010 年代初，一大批商家开始用 iPad 及其他数字支付系统来处理收款。",
      "verbRestore": "processing purchases 把「购买」名词化，还原成动作即「顾客买单、商家用设备走账收钱」。",
      "grammar": [
        "主句：主语 a wide range (of businesses)，谓语 started，宾语为动名词短语 [processing purchases]。",
        "介词短语：(In the early 2010s) 时间状语，把变化钉在具体年代；(of businesses) 修饰 a wide range，说明范围的主体。",
        "非谓语：[processing purchases] 动名词作 started 的宾语，构成 start doing「开始做某事」。",
        "介词短语：(with iPads and other digital payment systems) 方式状语，说明「用什么收」。",
        "并列结构：iPads and other digital payment systems 由 and 并列，前者是代表，后者是类别。"
      ],
      "pitfall": "started 后面接的是动名词而非第二个谓语，processing 不能当谓语读；a wide range of businesses 的语法中心词是 range，谓语由 range 决定，不要被复数的 businesses 带偏。",
      "logic": "时间推进：用 In the early 2010s 把叙述从「历来」切到「技术介入之后」。",
      "pairs": [
        [
          "a wide range of businesses",
          "many kinds of businesses / 各类商家"
        ],
        [
          "processing purchases",
          "handling payments / 收款结账"
        ],
        [
          "digital payment systems",
          "electronic payment tools / 电子支付工具"
        ]
      ],
      "quiz": "started 后面的 processing 是什么成分？（动名词作宾语，start doing 结构，不是谓语）"
    },
    "y2025-r1-p1-s3": {
      "trim": "These systems often prompted customers [to tip (for services) {that were not previously tipped}].",
      "trunk": "These systems often **prompted** customers [to tip].",
      "trunkZh": "这些系统常常促使顾客给小费。",
      "hidden": "定语从句内部主干：services were not previously tipped（被动，主语是 services）。",
      "translation": "这些系统常常促使顾客为原本不收小费的服务付小费。",
      "verbRestore": "were not previously tipped 把动作转成被动状态，还原即「过去没人给这类服务小费」。",
      "grammar": [
        "主句：主语 These systems，谓语 prompted，宾语 customers，often 为频率副词修饰 prompted。",
        "非谓语：[to tip for services] 不定式作宾语补足语，构成 prompt sb to do「促使某人做某事」。",
        "介词短语：(for services) 与 tip 搭配，说明小费指向的对象。",
        "定语从句：{that were not previously tipped} 修饰 services，被动语态，previously 表「在此之前」。",
        "时态对照：主句用一般过去时 prompted，从句用 were not tipped 交代更早的状态。"
      ],
      "pitfall": "to tip 不是目的状语而是宾补，去掉后 customers 与 tip 的关系就断了；从句 were tipped 是被动，被给小费的是 services（服务），不是顾客。",
      "logic": "因果（prompted）：支付系统是推力，顾客多掏小费是结果。",
      "pairs": [
        [
          "prompted",
          "led / encouraged … to / 促使"
        ],
        [
          "were not previously tipped",
          "had never been tipped before / 此前不收小费"
        ],
        [
          "services",
          "kinds of services / 服务种类"
        ]
      ],
      "quiz": "that were not previously tipped 的主语是谁？（services，服务「被」给小费，被动语态）"
    },
    "y2025-r1-p2-s1": {
      "trim": "Today's tip requests are often not connected (to the salary and service norms) {that used [to determine {when and how people tip}]}.",
      "trunk": "Today's tip requests are often **not connected** (to the salary and service norms).",
      "trunkZh": "如今的小费请求常常与工资和服务规范脱钩。",
      "hidden": "定语从句主干：norms used to determine when and how people tip。",
      "translation": "如今的小费请求，往往与过去决定人们何时给小费、怎样给小费的工资水平和服务规范脱了钩。",
      "verbRestore": "tip requests 把动作压成名词，还原即「有人向顾客开口索要小费」。",
      "grammar": [
        "主句：主语 Today's tip requests，系动词 are，表语 not connected（被动分词形容词化），often 为频率副词。",
        "介词短语：(to the salary and service norms) 与 be connected to 搭配，说明与什么脱钩。",
        "定语从句：{that used to determine when and how people tip} 修饰 norms，that 在从句中作主语。",
        "非谓语：[to determine …] 属于 used to do 结构，表过去的习惯性动作，不是「被用来」。",
        "宾语从句：{when and how people tip} 作 determine 的宾语，用陈述语序，两个疑问词并列。"
      ],
      "pitfall": "used to determine 是「过去常常决定」，不是 be used to do「被用来做」；not connected to 是「与……无关」，不要按字面读成「没接上线」。两个陷阱撞在同一句，先定 used to 的词义，再定 connected 的搭配。",
      "logic": "对比（Today's vs used to）：旧的决定机制是工资与服务规范，如今这条链条断了。",
      "pairs": [
        [
          "not connected to the salary and service norms",
          "have less to do with service quality（Q22C：与服务质量关系变弱）"
        ],
        [
          "not connected to",
          "unrelated to / 与……无关"
        ],
        [
          "norms",
          "standards / 规范"
        ],
        [
          "used to determine",
          "once decided / 过去常常决定"
        ]
      ],
      "quiz": "used to determine 中的 used to 是什么意思？（过去常常，不是「被用来」，后者是 be used to do）"
    },
    "y2025-r1-p2-s2": {
      "trim": "Customers (in the past) nearly always paid tips [after receiving a service], (such as at the conclusion of a restaurant meal), [after getting a haircut] or {once a pizza was delivered}.",
      "trunk": "Customers **paid** tips.",
      "trunkZh": "顾客付小费。",
      "hidden": "时间从句主干：a pizza was delivered（被动）。",
      "translation": "过去顾客几乎总是在接受完服务之后才付小费，比如用餐结束时、理完发后，或者披萨送到之后。",
      "verbRestore": "receiving a service 把「服务」名词化，还原成动作顺序：先被服务，后付钱。",
      "grammar": [
        "主句：主语 Customers，(in the past) 时间状语，nearly always 频率状语，谓语 paid，宾语 tips。",
        "非谓语：[after receiving a service] 介词 after + 动名词，作时间状语，给出「付钱在服务之后」的总规则。",
        "举例结构：(such as …) 引出三个并列场景，分别用介词短语、动名词短语、时间从句三种形式表达同一功能。",
        "非谓语：[after getting a haircut] 同样是 after + 动名词，与前面的 receiving 平行。",
        "时间状语从句：{once a pizza was delivered} once 引导，意为「一……就」，被动语态，主语 a pizza。"
      ],
      "pitfall": "such as 后面三项形式不对称（介词短语 / 动名词短语 / 从句），但功能一致，都在回答「什么时候付」；once 在此是连词「一……就」，不是数量词「一次」。",
      "logic": "时间对比（in the past）：为下段「如今提前索要」埋下反向参照。",
      "pairs": [
        [
          "in the past",
          "previously / 过去"
        ],
        [
          "at the conclusion of a restaurant meal",
          "when a meal ends / 用餐结束时"
        ],
        [
          "once a pizza was delivered",
          "right after a pizza arrived / 披萨送到之后"
        ]
      ],
      "quiz": "once 在句中是什么词性？（连词，引导时间状语从句，意为「一……就」）"
    },
    "y2025-r1-p2-s3": {
      "trim": "That timing could reward high-quality service and give workers an incentive [to provide it].",
      "trunk": "That timing could **reward** high-quality service and **give** workers an incentive.",
      "trunkZh": "这种时点安排能奖励优质服务，并给员工一份动力。",
      "hidden": "",
      "translation": "这种「服务结束后才付」的时点安排，能够奖励优质服务，也能给员工提供提供优质服务的动力。",
      "verbRestore": "an incentive 是名词化的「激励」，还原成动作即「促使员工愿意把服务做好」。",
      "grammar": [
        "主句：主语 That timing，情态动词 could 后接并列谓语 reward … and give …。",
        "并列结构：reward high-quality service 与 give workers an incentive 共用同一主语和 could，是两件并行的好处。",
        "双宾语：give workers an incentive 为 give sb sth 结构，workers 是间接宾语，an incentive 是直接宾语。",
        "非谓语：[to provide it] 不定式作 incentive 的后置定语，说明是什么动力。",
        "指代：That timing 回指上句「服务完成之后才付小费」，it 指代 high-quality service。"
      ],
      "pitfall": "it 指的不是 timing 而是 high-quality service；give workers an incentive 是双宾语，中间不能加 to，读成 give workers to … 就错了。",
      "logic": "机制说明（因果链）：时点 → 奖励好服务 → 员工有动力提供好服务。",
      "pairs": [
        [
          "could reward",
          "might encourage / 能够奖励"
        ],
        [
          "give workers an incentive",
          "motivate workers / 给员工动力"
        ],
        [
          "provide it",
          "deliver good service / 提供优质服务"
        ]
      ],
      "quiz": "句尾 it 指代什么？（high-quality service）"
    },
    "y2025-r1-p3-s1": {
      "trim": "It's becoming more common (for tips) [to be requested beforehand].",
      "trunk": "**It's becoming more common** [to be requested beforehand].",
      "trunkZh": "（小费被提前索要）这件事正变得越来越普遍。",
      "hidden": "真正主语：for tips to be requested beforehand（小费被提前索要）。",
      "translation": "小费被提前索要，正变得越来越普遍。",
      "verbRestore": "be requested 把动作转成被动，还原即「店家在服务开始前就向顾客开口要小费」。",
      "grammar": [
        "主句：It 为形式主语，is becoming 为现在进行时的系动词，more common 是比较级表语。",
        "真正主语：[to be requested beforehand] 不定式短语后置，It 只是占位。",
        "介词短语：(for tips) 引出不定式的逻辑主语，构成 for sb to do 结构。",
        "被动式：to be requested 是不定式的被动形式，索要的执行者（商家）被省略。",
        "比较级：more common 隐含与「过去服务之后才付」作对比。"
      ],
      "pitfall": "It 是形式主语，真主语是后面整串 for tips to be requested beforehand；beforehand 是「事先」，与上段 after receiving a service 正好相反，这一正一反是本篇的时间轴开关。",
      "logic": "对比反转（与 P2 的 after 相对）：付小费的时点被推到服务之前。",
      "pairs": [
        [
          "becoming more common",
          "increasingly frequent / 越来越普遍"
        ],
        [
          "requested beforehand",
          "asked for in advance（Q22B 把方向说反）"
        ],
        [
          "tips",
          "gratuities / 小费"
        ]
      ],
      "quiz": "It 指代什么？（形式主语，真正的主语是 for tips to be requested beforehand）"
    },
    "y2025-r1-p3-s2": {
      "trim": "And new [tipping] technology may even automatically add tips.",
      "trunk": "new technology may even automatically **add** tips.",
      "trunkZh": "新技术甚至可能自动把小费加上去。",
      "hidden": "",
      "translation": "而新的小费技术，甚至可能自动把小费加上去。",
      "verbRestore": "tips 在此是名词（小费金额），真正的动作由 add 承担：系统替顾客把这一项加上。",
      "grammar": [
        "主句：主语 new tipping technology，情态动词 may，副词 even 与 automatically，谓语 add，宾语 tips。",
        "非谓语（-ing 动名词作前置定语）：[tipping] 修饰 technology，说明技术的用途是处理小费。",
        "副词层：even 表递进（在「提前索要」之上再进一步），automatically 表方式（无需人工、也无需顾客决定）。",
        "情态：may 表可能性，不构成事实断言。",
        "句首衔接：And 承接上句，把「提前要」推进到「自动加」。"
      ],
      "pitfall": "add tips 的 tips 是宾语（金额），不是动词；automatically 修饰 add 而非 technology；even 是递进，不是「连……都不」的否定用法。",
      "logic": "递进（And … even）：从人工提前索要，升级为机器自动添加。",
      "pairs": [
        [
          "automatically add tips",
          "add tips without being asked / 无需索要就自动加上"
        ],
        [
          "may even",
          "might go so far as to / 甚至可能"
        ],
        [
          "tipping technology",
          "point-of-sale tipping tools / 收银端的小费工具"
        ]
      ],
      "quiz": "automatically 修饰哪个词？（谓语 add，不是 technology）"
    },
    "y2025-r1-p4-s1": {
      "trim": "The prevalence (of digital payment devices) has made it easier [to ask customers (for a tip)].",
      "trunk": "The prevalence **has made** it easier [to ask customers for a tip].",
      "trunkZh": "这种普及让向顾客要小费变得更容易。",
      "hidden": "",
      "translation": "数字支付设备的普及，使得向顾客开口要小费变得更容易了。",
      "verbRestore": "The prevalence 是名词化的「普及开来」，还原成动作即「数字支付设备被大量铺开使用」。",
      "grammar": [
        "主句：主语 The prevalence，谓语 has made（现在完成时），宾语 it（形式宾语），宾补 easier。",
        "形式宾语：it 代替后面的不定式，真正的宾语是 [to ask customers for a tip]。",
        "介词短语：(of digital payment devices) 修饰 prevalence，说明是什么东西在普及。",
        "非谓语：[to ask customers for a tip] 不定式作真正宾语，内部是 ask sb for sth 结构。",
        "比较级：easier 隐含与现金支付时代「难以开口索要」作对比。"
      ],
      "pitfall": "it 是形式宾语不是「它」，别去找它指代哪个名词；ask customers for a tip 是 ask sb for sth（向某人要某物），不是 ask sb to do（要求某人做），方向正好相反。",
      "logic": "因果（make … easier）：设备普及是因，索要门槛下降是果（Q23 考的就是这条因）。",
      "pairs": [
        [
          "digital payment devices",
          "the advancement of technology（Q23A：技术推进）"
        ],
        [
          "prevalence",
          "widespread use / 普及"
        ],
        [
          "has made it easier",
          "has made … more feasible / 使……更可行"
        ],
        [
          "ask customers for a tip",
          "request a tip from customers / 向顾客索要小费"
        ]
      ],
      "quiz": "it 指代什么？（形式宾语，真正的宾语是 to ask customers for a tip）"
    },
    "y2025-r1-p4-s2": {
      "trim": "That helps explain {why tip requests are creeping (into new kinds of services)}.",
      "trunk": "That **helps explain** why …",
      "trunkZh": "这有助于解释为什么……",
      "hidden": "宾语从句主干：tip requests are creeping into new kinds of services。",
      "translation": "这有助于解释，为什么小费请求正一点点渗入新的服务领域。",
      "verbRestore": "tip requests 把动作压成名词，还原即「店家向顾客开口索要小费」。creeping 则把扩散写得像慢慢渗进去。",
      "grammar": [
        "主句：主语 That（回指上句设备普及），谓语 helps，宾语为 explain 引导的动词短语。",
        "省略：help (to) explain，help 后不定式符号 to 可省，help 不表示「帮助某人」而是「有助于」。",
        "宾语从句：{why tip requests are creeping into new kinds of services} 作 explain 的宾语，用陈述语序。",
        "介词短语：(into new kinds of services) 与 creep 搭配，表扩散方向与去处。",
        "进行时：are creeping 表渐进、持续的过程，不是一次性动作。"
      ],
      "pitfall": "helps explain 之间省略了 to，别把 explain 当谓语；why 从句用陈述语序（why + 主语 + 谓语），不要按疑问句倒装去读。",
      "logic": "因果（helps explain）：前句设备普及是原因，本句点出它造成的结果——渗入新服务。",
      "pairs": [
        [
          "helps explain",
          "as a result of（Q23 因果链）／accounts for"
        ],
        [
          "creeping into",
          "spreading gradually into / 慢慢渗入"
        ],
        [
          "new kinds of services",
          "new service categories / 新的服务门类"
        ]
      ],
      "quiz": "helps explain 中间省略了什么？（不定式符号 to，help (to) do 结构）"
    },
    "y2025-r1-p4-s3": {
      "trim": "Customers now routinely see menus (of suggested default options)—often well above 20% (of {what they owe}).",
      "trunk": "Customers now routinely **see** menus.",
      "trunkZh": "顾客如今经常看到一列选项。",
      "hidden": "宾语从句主干：they owe（what 作 owe 的宾语）。",
      "translation": "顾客如今经常看到一列系统默认推荐的小费选项——这些比例往往远高于他们所欠金额的 20%。",
      "verbRestore": "suggested default options 把动作压成形容词，还原即「系统事先替顾客挑好一个比例摆在那里」。",
      "grammar": [
        "主句：主语 Customers，状语 now 与 routinely，谓语 see，宾语 menus。",
        "介词短语：(of suggested default options) 修饰 menus，说明这「菜单」列的是什么选项。",
        "破折号补充：often well above 20% … 是对 options 比例的补充说明，省略了 which are。",
        "介词短语：(of what they owe) 修饰 20%，what 从句作 of 的宾语。",
        "宾语从句：{what they owe} 等于 the amount they owe，不能读成疑问句。"
      ],
      "pitfall": "破折号后面省略了 which are，补充的是「选项的比例」，不是账单总额；menus 不是餐厅菜单，而是屏幕上那串小费比例选项。",
      "logic": "补充递进：用具体数字坐实「默认选项偏高」，为下句给比例曲线做起点。",
      "pairs": [
        [
          "menus of suggested default options",
          "pre-set choices / 系统预设选项"
        ],
        [
          "routinely",
          "regularly / 经常"
        ],
        [
          "what they owe",
          "the amount they owe / 应付金额"
        ]
      ],
      "quiz": "破折号后的 often well above 20% 补充说明什么？（前面 options 的比例，省略了 which are）"
    },
    "y2025-r1-p4-s4": {
      "trim": "The amounts have risen (from 10% or less in the 1950s) (to 15% around the year 2000) (to 20% or higher today).",
      "trunk": "The amounts **have risen**.",
      "trunkZh": "这些比例一路涨了上来。",
      "hidden": "",
      "translation": "这一比例从 1950 年代的 10% 甚至更低，涨到 2000 年前后的 15%，再到如今的 20% 甚至更高。",
      "verbRestore": "The amounts 名词化「金额」，还原成动作即「顾客被要求付的比例在往上抬」。",
      "grammar": [
        "主句：主语 The amounts，谓语 have risen（现在完成时），表从过去到现在的累积变化。",
        "介词短语链：(from 10% or less in the 1950s) 起点，两个 (to …) 是 2000 年与 today 两个节点，构成三段式上升。",
        "并列：or less / or higher 由 or 连接，给的是模糊上下限，不是精确值。",
        "时间状语内嵌：in the 1950s、around the year 2000、today 分别嵌在三个介词短语里，标出三个时间截面。",
        "省略：两个 to 短语共用 have risen，第二个 to 前不再重复谓语。"
      ],
      "pitfall": "两个 to 不是重复啰嗦，而是「从……到……再到……」的递进链条，少读一个就丢了 today 这个最高点；or less / or higher 是区间模糊语，不能当精确数值去做计算题。",
      "logic": "时间递进：三个节点逐级抬高，为下句命名 tipflation 提供数据。",
      "pairs": [
        [
          "have risen",
          "have gone up / 已经上涨"
        ],
        [
          "from … to … to …",
          "a three-stage increase / 三段式上升"
        ],
        [
          "or higher",
          "or more / 或更多"
        ]
      ],
      "quiz": "句中有几个 to 引导的终点？（两个：15% around the year 2000 与 20% or higher today）"
    },
    "y2025-r1-p4-s5": {
      "trim": "This increase is sometimes called tipflation—<the expectation (of ever-higher tip amounts)>.",
      "trunk": "This increase is sometimes **called** tipflation.",
      "trunkZh": "这种上涨有时被叫作「小费通胀」。",
      "hidden": "",
      "translation": "这种上涨有时被称为「小费通胀」——也就是人们预期小费金额会不断走高。",
      "verbRestore": "the expectation 名词化「预期」，还原成动作即「大家默认小费只会一年比一年高」。",
      "grammar": [
        "主句：主语 This increase，谓语 is called（被动），sometimes 为频率副词。",
        "同位语：<the expectation of ever-higher tip amounts> 由破折号引出，解释 tipflation 这个新造词。",
        "介词短语：(of ever-higher tip amounts) 修饰 expectation，说明预期的是什么。",
        "复合形容词：ever-higher 由副词 ever + 比较级 higher 构成，表「不断更高」。",
        "被动语态：is called 省略了 by 引导的施动者，重点在「这个说法」。"
      ],
      "pitfall": "破折号后的同位语解释的是 tipflation 这个词，不是 increase；ever-higher 是「越来越高」，不是「曾经更高」；tipflation 是小费领域的仿词，别按通货膨胀去理解成因。",
      "logic": "命名定义：给上句现象贴标签，把「涨」定性为一种持续的预期。",
      "pairs": [
        [
          "is sometimes called",
          "is sometimes referred to as / 有时被称作"
        ],
        [
          "tipflation",
          "tip inflation / 小费通胀"
        ],
        [
          "ever-higher tip amounts",
          "continuously rising tips / 不断走高的小费"
        ]
      ],
      "quiz": "破折号后的同位语解释哪个词？（tipflation）"
    },
    "y2025-r1-p5-s1": {
      "trim": "Tipping has always been a vital source (of income) (for workers) (in historically tipped services), (like restaurants), {where the tipped minimum wage can be as low as US$2.13 an hour}.",
      "trunk": "Tipping has always been a vital **source** (of income).",
      "trunkZh": "小费一直是（一项）重要的收入来源。",
      "hidden": "定语从句主干：the tipped minimum wage can be as low as US$2.13 an hour。",
      "translation": "对于那些历来靠小费的服务行业（比如餐厅）的从业者来说，小费一直是一项重要收入来源；在这些地方，计入小费的时薪最低可以低到每小时 2.13 美元。",
      "verbRestore": "a vital source of income 名词化，还原成动作即「这些工人主要靠小费吃饭」。",
      "grammar": [
        "主句：主语 Tipping（动名词），谓语 has always been（现在完成时），表语 a vital source (of income)。",
        "介词短语：(of income) 修饰 source；(for workers) 说明对谁而言；(in historically tipped services) 后置修饰 workers。",
        "举例：(like restaurants) 对 services 举例，把范围落到具体业态。",
        "定语从句：{where the tipped minimum wage can be as low as US$2.13 an hour} 修饰 restaurants，where = in which。",
        "比较结构：as low as 表下限程度，can be 表可能性，不是日常常态。"
      ],
      "pitfall": "where 只修饰 restaurants，不能把 2.13 美元的时薪套到所有服务行业；as low as 是「低到」的下限表达，不是 as … as 的等比。",
      "logic": "铺垫（vital source）：先立起小费对员工的重要性，为 P6「只惠及部分岗位」的反差做前提。",
      "pairs": [
        [
          "a vital source of income",
          "was considered essential for waiters（Q21B：被视为必不可少）"
        ],
        [
          "historically tipped services",
          "services traditionally relying on tips / 历来靠小费的服务"
        ],
        [
          "as low as US$2.13 an hour",
          "no more than $2.13 per hour / 低至每小时 2.13 美元"
        ]
      ],
      "quiz": "where 修饰哪个词？（restaurants，等于 in which）"
    },
    "y2025-r1-p5-s2": {
      "trim": "Tip creep and tipflation are now further supplementing the income (of many low-wage service workers).",
      "trunk": "Tip creep and tipflation are now further **supplementing** the income.",
      "trunkZh": "「小费蔓延」和「小费通胀」如今在进一步补充收入。",
      "hidden": "",
      "translation": "如今，「小费蔓延」和「小费通胀」正在进一步补贴许多低薪服务业员工的收入。",
      "verbRestore": "supplementing 把「补充」落在 income 上，还原即「用多要来的小费去填工资的缺口」。",
      "grammar": [
        "主句：并列主语 Tip creep and tipflation，谓语 are supplementing（现在进行时），宾语 the income。",
        "介词短语：(of many low-wage service workers) 修饰 income，说明是谁的收入。",
        "副词层：now 表时间（当下），further 表递进（在原有基础上再加一层）。",
        "词汇辨析：supplement 是「补充、补贴」，与 replace「取代」形成对立。",
        "并列：and 连接两个新造名词，二者是同一趋势的两个侧面。"
      ],
      "pitfall": "supplement 是「补」不是「替」，further 说明是在工资之外再加一层；many 只限定一部分员工，读成全体就把范围放大了。",
      "logic": "递进（further）：从 P5 首句「重要来源」升级到「额外补贴」。",
      "pairs": [
        [
          "supplementing",
          "adding to / 补贴、补充"
        ],
        [
          "further",
          "even more / 进一步"
        ],
        [
          "low-wage service workers",
          "低薪服务业员工"
        ]
      ],
      "quiz": "further 在这里表达什么？（递进：在原有收入之上再补一层，不是「更远」）"
    },
    "y2025-r1-p6-s1": {
      "trim": "Notably, tipping primarily benefits some (of these workers), (such as waiters), but not others, (such as cooks and dishwashers).",
      "trunk": "tipping primarily **benefits** some of these workers but not others.",
      "trunkZh": "小费主要让其中一部分工人受益，而不是另一部分。",
      "hidden": "",
      "translation": "值得注意的是，小费主要让这些工人中的一部分人受益，比如服务员；而另一部分人，比如厨师和洗碗工，则得不到好处。",
      "verbRestore": "benefits 把「受益」落在钱上，还原即「这笔钱最终落进谁的口袋」。",
      "grammar": [
        "主句：主语 tipping（动名词），谓语 benefits，宾语 some (of these workers)，primarily 修饰谓语表主要程度。",
        "并列否定：but not others 与 benefits some 并列，后面省略了谓语 benefits。",
        "介词短语：(of these workers) 修饰 some；(such as waiters) 与 (such as cooks and dishwashers) 分别举例。",
        "句子副词：Notably 置于句首，提示这是作者特意点出的关键事实。",
        "代词对照：some … others 构成「一部分……另一部分」的对立框架。"
      ],
      "pitfall": "but not others 后面省略了 benefits，必须补出才能读出「另一部分不受益」；some … others 是两部分之间的对立，不是「一些……所有」。",
      "logic": "转折（but not）：小费的好处分配不均，这直接构成 P7「分配不公」的支点。",
      "pairs": [
        [
          "primarily benefits",
          "mainly favors / 主要惠及"
        ],
        [
          "some … but not others",
          "only part of them / 只是一部分"
        ],
        [
          "waiters / cooks and dishwashers",
          "前厅服务员 / 后厨厨师与洗碗工"
        ]
      ],
      "quiz": "but not others 后面省略了什么？（谓语 benefits）"
    },
    "y2025-r1-p6-s2": {
      "trim": "[To ensure {that all employees were paid fair wages}], some restaurants banned tipping and increased prices, but this movement (toward no-tipping services) has largely fizzled out.",
      "trunk": "some restaurants **banned** tipping and **increased** prices.",
      "trunkZh": "一些餐厅禁止小费并提高了菜价。",
      "hidden": "目的状语内从句主干：all employees were paid fair wages；转折分句主干：this movement has largely fizzled out。",
      "translation": "为确保所有员工都能拿到公平的报酬，一些餐厅禁止收小费并提高菜价；但这场「去小费化」的运动，基本上已经无疾而终。",
      "verbRestore": "this movement 名词化「运动」，还原成动作即「一批餐厅联合起来推行不收小费」。",
      "grammar": [
        "目的状语：[To ensure that …] 不定式短语置句首，说明举措的初衷。",
        "宾语从句：{that all employees were paid fair wages} 作 ensure 的宾语，被动语态（员工被付薪）。",
        "主句：主语 some restaurants，并列谓语 banned tipping and increased prices。",
        "转折分句：but this movement … has largely fizzled out，主语 this movement，谓语 has fizzled out（现在完成时）。",
        "介词短语：(toward no-tipping services) 修饰 movement，说明运动的方向与内容。"
      ],
      "pitfall": "目的状语里的 were paid 是被动（员工被付钱），不是员工掏钱；fizzled out 是「归于失败、无声结束」，不能按字面读成「冒泡」。Q24 问的 intended to，答案就藏在 To ensure 这一层。",
      "logic": "转折（but）：初衷是收入公平，结局是运动失败——命题点正在「目的 vs 结果」的落差上。",
      "pairs": [
        [
          "To ensure",
          "was intended to（Q24 题干）／in order to guarantee"
        ],
        [
          "fair wages",
          "income fairness（Q24D：收入公平）"
        ],
        [
          "has largely fizzled out",
          "has mostly failed / 基本无疾而终"
        ],
        [
          "no-tipping services",
          "services without tipping / 不收小费的服务"
        ]
      ],
      "quiz": "To ensure 引导的目的状语修饰谁？（整个主句 some restaurants banned tipping and increased prices）"
    },
    "y2025-r1-p7-s1": {
      "trim": "So, [to increase employee wages (without raising prices)], more employers are succumbing (to the temptations) (of tip creep and tipflation).",
      "trunk": "more employers are **succumbing** (to the temptations).",
      "trunkZh": "更多雇主正屈服于这些诱惑。",
      "hidden": "",
      "translation": "所以，为了在不涨价的前提下提高员工工资，越来越多的雇主正屈服于「小费蔓延」和「小费通胀」的诱惑。",
      "verbRestore": "the temptations 名词化「诱惑」，还原成动作即「雇主明知不妥，还是忍不住往小费上加码」。",
      "grammar": [
        "因果衔接：句首 So 承接上段「去小费化失败」，引出雇主的替代方案。",
        "目的状语：[to increase employee wages without raising prices] 不定式表目的，说明为何要走这条路。",
        "介词短语：(without raising prices) 嵌在不定式内部，是「不涨价」的否定条件。",
        "主句：主语 more employers，谓语 are succumbing，宾语 (to the temptations)。",
        "介词短语：(of tip creep and tipflation) 修饰 temptations，说明诱惑来自什么。"
      ],
      "pitfall": "succumb to 是「屈服于（不好的东西）」，带贬义，不能读成中性的「采用」；without raising prices 修饰 increase，不是修饰 succumbing。",
      "logic": "因果（So）+ 目的：既想涨薪又不想涨价，于是把成本转进小费。",
      "pairs": [
        [
          "succumbing to",
          "giving in to / 屈服于"
        ],
        [
          "temptations",
          "lures / 诱惑"
        ],
        [
          "without raising prices",
          "while keeping prices unchanged / 不涨价"
        ]
      ],
      "quiz": "without raising prices 修饰哪个动作？（increase employee wages，说明涨工资但不涨价）"
    },
    "y2025-r1-p7-s2": {
      "trim": "However, many customers are frustrated {because they feel {they are being asked (for too high of a tip), too often}}.",
      "trunk": "many customers are **frustrated**.",
      "trunkZh": "许多顾客感到不满。",
      "hidden": "原因从句主干：they feel …；宾语从句主干：they are being asked for too high of a tip, too often。",
      "translation": "然而，许多顾客感到不满，因为他们觉得自己被索要的小费太高、次数也太频繁。",
      "verbRestore": "frustrated 是形容词化的被动感受，还原成「顾客被反复索要，憋出一肚子火」。",
      "grammar": [
        "主句：主语 many customers，系动词 are，表语 frustrated（过去分词形容词化，表状态）。",
        "原因状语从句：{because they feel …} 说明为什么不满。",
        "宾语从句：{they are being asked for too high of a tip, too often} 作 feel 的宾语，现在进行时被动。",
        "介词短语：(for too high of a tip) 与 ask 搭配，too high 修饰比例；口语中多出的 of 等于 too high a tip。",
        "副词层：too often 与 too high 并列，构成「金额 + 频率」双重抱怨。"
      ],
      "pitfall": "are being asked 是「正被索要」的进行时被动，不是顾客在问；too high of a tip 是口语里多插一个 of，等于 too high a tip，别当成固定搭配去分析结构。However 的转折对象是上句「雇主乐于加小费」。",
      "logic": "转折（However）+ 因果（because）：雇主得利，顾客却不胜其扰。",
      "pairs": [
        [
          "are frustrated",
          "is becoming a burden for customers（Q25A：成为顾客负担）"
        ],
        [
          "too high of a tip",
          "an excessively large tip / 过高的小费"
        ],
        [
          "too often",
          "too frequently / 过于频繁"
        ]
      ],
      "quiz": "are being asked 是什么时态语态？（现在进行时被动：正被索要）"
    },
    "y2025-r1-p7-s3": {
      "trim": "And, {as our research emphasizes}, tipping now seems [to be more coercive, less generous and often completely disassociated (from service quality)].",
      "trunk": "tipping now **seems** [to be more coercive, less generous and disassociated].",
      "trunkZh": "小费如今看起来更具强制性、更谈不上慷慨，而且与服务质量脱钩。",
      "hidden": "插入从句主干：our research emphasizes（this）。",
      "translation": "而且，正如我们的研究所强调的，如今的小费似乎更具强制性、更谈不上慷慨，还常常与服务质量完全脱钩。",
      "verbRestore": "disassociated 把「脱钩」写成被动分词，还原即「小费给不给、给多少，已经和服务好不好不再挂钩」。",
      "grammar": [
        "插入定语从句：{as our research emphasizes} 由 as 引导，as 指代后面整个主句判断，作插入语。",
        "主句：主语 tipping，系动词 seems，表语为不定式 [to be …]。",
        "非谓语：[to be more coercive, less generous and often completely disassociated] 作 seems 的表语。",
        "并列表语：more coercive / less generous / disassociated from service quality 三项并列，前两项是比较级，第三项带 from。",
        "介词短语：(from service quality) 与 disassociated 搭配，说明与什么脱钩。"
      ],
      "pitfall": "as 在这里是「正如」的关系代词式用法，指代后面整句，不是「因为」；三个并列表语中只有第三项带 from，别把 disassociated 误读成谓语。",
      "logic": "递进（And）+ 比较（more / less）：三项负面定性层层加码，收束全文批判。",
      "pairs": [
        [
          "coercive",
          "pressuring / 带强迫性"
        ],
        [
          "less generous",
          "not as giving / 更不慷慨"
        ],
        [
          "disassociated from service quality",
          "have less to do with service quality（Q22C：与服务质量关系更小）"
        ]
      ],
      "quiz": "as our research emphasizes 中的 as 指代什么？（后面整个主句的判断：小费更具强制性等）"
    }
  }
};

window.KAOYAN_LAB_2025.reading2 = {
  "paragraphs": {
    "y2025-r2-p1": {
      "role": "P1 · 昔日荣光与今日过时",
      "gist": "NHS 创立时极具远见，七十五年后这套模式已不合时宜。"
    },
    "y2025-r2-p2": {
      "role": "P2 · 表现全面落后",
      "gist": "英国多项健康指标落后于同类国家，就医难与财政挤占同时恶化。"
    },
    "y2025-r2-p3": {
      "role": "P3 · 耳熟能详的对策",
      "gist": "对策早已人人会说：减少并分流需求、投向社区与基层、扩容社会照护。"
    },
    "y2025-r2-p4": {
      "role": "P4 · 改革失效与倡议",
      "gist": "二十年改革未达目标，智库联合十位前卫生大臣启动“重新想象健康”。"
    },
    "y2025-r2-p5": {
      "role": "P5 · 追问真正的起点",
      "gist": "起点应是最大化国民健康：医疗只占两成，社会因素更关键却缺统筹政策。"
    },
    "y2025-r2-p6": {
      "role": "P6 · 权力如何分配",
      "gist": "Reform 要追问医疗体系中的权力与资源应当如何分配。"
    },
    "y2025-r2-p7": {
      "role": "P7 · 中央与地方之问",
      "gist": "哪些职能留在中央、哪些下放给更懂本地需求的地方领导者。"
    }
  },
  "sentences": {
    "y2025-r2-p1-s1": {
      "trim": "{When it was established}, the National Health Service （NHS） was visionary: [offering high-quality, timely care [to meet the dominant needs (of the population) {it served}]]. ",
      "trunk": "**The National Health Service was visionary.**",
      "trunkZh": "国家医疗服务体系曾富有远见。",
      "hidden": "时间从句内部主干：it was established（it 指 NHS）。",
      "translation": "国民保健署（NHS）创立之初颇具远见：它提供高质量、及时的医疗服务，以满足其所服务人群的主要需求。",
      "verbRestore": "visionary 表面是形容人的形容词，实为对“创立”这一动作的评价，还原为“创立者当初就预见到了时代需求”。",
      "grammar": [
        "主句：主语 the National Health Service，系动词 was，表语 visionary；（NHS）为同位语，说明全称缩写。",
        "时间状语从句：{When it was established} 修饰 was visionary，it 指代 NHS。",
        "非谓语（现在分词）：[offering high-quality, timely care] 用冒号引出，补充说明“有远见”具体体现在哪里，不作谓语。",
        "非谓语（不定式）：[to meet the dominant needs ...] 作 offering 的目的状语。",
        "介词短语 + 定语从句：(of the population) 修饰 needs；{it served} 是省略关系代词 that/which 的定语从句，修饰 population，it 指 NHS。"
      ],
      "pitfall": "冒号后不是新句子，而是对 visionary 的解释；offering 与 to meet 两个非谓语一主一辅，别把 offering 当谓语。{it served} 前省略了关系代词，served 的宾语正是 population。",
      "logic": "解释（冒号）：用“提供及时照护”把 visionary 落到实处，态度正面。",
      "pairs": [
        [
          "was established",
          "was set up / 成立"
        ],
        [
          "visionary",
          "far-sighted / 有远见的"
        ],
        [
          "dominant needs",
          "main needs / 主要需求"
        ],
        [
          "timely care",
          "prompt treatment / 及时救治"
        ]
      ],
      "quiz": "冒号后的 offering ... 是什么成分？（现在分词短语，补充说明 visionary 的表现，不是谓语）"
    },
    "y2025-r2-p1-s2": {
      "trim": "(Nearly 75 years on), (with the UK facing very different health challenges), it is clear {that the model is out of date}.",
      "trunk": "**It is clear that the model is out of date.**",
      "trunkZh": "很明显，这套模式已经过时。",
      "hidden": "真正的主语（that 从句）主干：the model is out of date。",
      "translation": "近 75 年过去，英国面临的健康挑战已大不相同，显然这套模式已经过时。",
      "verbRestore": "health challenges 是名词化的“挑战”，还原为动作即“英国要应付一堆新的健康问题”。",
      "grammar": [
        "主句：形式主语 it + 系动词 is + 表语 clear，真正主语是后面的 that 从句。",
        "主语从句：{that the model is out of date}，that 只起引导作用，在从句中不作成分。",
        "介词短语：(Nearly 75 years on) 作时间状语，on 表“……之后”。",
        "with 复合结构：(with the UK facing very different health challenges) 作伴随/原因状语，the UK 是 facing 的逻辑主语。",
        "非谓语（现在分词）：facing 与 the UK 构成主动关系，说明英国正处在什么处境中。"
      ],
      "pitfall": "it 是形式主语，别去找它指代谁；判断内容全在 that 从句里。with 后面的 the UK 不是介词宾语，而是 facing 的逻辑主语（with 复合结构）。",
      "logic": "对比 + 判断：75 年前的挑战与现在不同 → 模式过时，态度负面。",
      "pairs": [
        [
          "is out of date",
          "can hardly satisfy people's needs（第26题B）"
        ],
        [
          "out of date",
          "obsolete / 过时的"
        ],
        [
          "Nearly 75 years on",
          "almost 75 years later / 近75年后"
        ],
        [
          "very different health challenges",
          "changed health needs / 已变的健康需求"
        ]
      ],
      "quiz": "句首的 it 指什么？（形式主语，真正主语是 that the model is out of date）"
    },
    "y2025-r2-p2-s1": {
      "trim": "(From life expectancy to cancer and infant mortality rates), we are lagging behind many (of our peers).",
      "trunk": "**We are lagging behind many of our peers.**",
      "trunkZh": "我们落后于许多同类国家。",
      "hidden": "",
      "translation": "从预期寿命到癌症与婴儿死亡率，我们都落后于许多同类国家。",
      "verbRestore": "life expectancy、mortality rates 是数据名词，背后是“人活多久、婴儿死多少”的状态，读时还原成可比较的指标。",
      "grammar": [
        "主句：主语 we（指英国），谓语 are lagging behind，宾语 many of our peers。",
        "介词短语：(From life expectancy to cancer and infant mortality rates) 作范围状语，from ... to ... 框定比较维度。",
        "介词短语：(of our peers) 修饰 many，peers 指同类国家。",
        "并列：cancer and infant mortality rates 是“癌症（发病率）”与“婴儿死亡率”两项，共用 rates。",
        "时态：现在进行时 are lagging 表示差距持续存在、并非一时。"
      ],
      "pitfall": "from ... to ... 在此是列举比较维度，不是时间推移；cancer and infant mortality rates 是两项指标共用一个 rates，别数成三样东西。",
      "logic": "比较（lagging behind）：以同类国家为基准，态度负面。",
      "pairs": [
        [
          "lagging behind",
          "falling behind / 落后于"
        ],
        [
          "peers",
          "comparable countries / 同类国家"
        ],
        [
          "life expectancy",
          "预期寿命"
        ],
        [
          "infant mortality rates",
          "婴儿死亡率"
        ]
      ],
      "quiz": "cancer and infant mortality rates 是几项指标？（两项：癌症发病率与婴儿死亡率，共用 rates）"
    },
    "y2025-r2-p2-s2": {
      "trim": "(With more than 6.8 million on waitlists), healthcare is becoming increasingly inaccessible (for those) {who cannot opt [to pay (for private treatment)]}; and the cost (of [providing healthcare]) is increasingly squeezing out investment (in other public services).",
      "trunk": "**Healthcare is becoming increasingly inaccessible; and the cost is squeezing out investment.**",
      "trunkZh": "医疗服务正变得越来越难以获得；而（提供医疗的）成本正在挤走（其他公共服务的）投入。",
      "hidden": "定语从句内部主干：those cannot opt to pay（who 作主语）；不定式 to pay 作 opt 的宾语。",
      "translation": "随着超过 680 万人排队候诊，对无力自费接受私人治疗的人来说，医疗服务正变得越来越难以获得；而提供医疗的成本也日益挤占对其他公共服务的投入。",
      "verbRestore": "the cost of providing healthcare 是名词化，还原为动作即“提供医疗服务要花掉多少钱”。",
      "grammar": [
        "分句一主句：主语 healthcare，谓语 is becoming，表语 increasingly inaccessible。",
        "with 复合结构：(With more than 6.8 million on waitlists) 作伴随状语，交代排队规模。",
        "定语从句：{who cannot opt to pay for private treatment} 修饰 those。",
        "非谓语（不定式）：[to pay for private treatment] 作 opt 的宾语；(for private treatment) 修饰 pay。",
        "分句二：and 并列第二个分句，主语 the cost (of providing healthcare)，谓语 is squeezing out，宾语 investment (in other public services)；(of providing healthcare) 中 providing 为动名词。"
      ],
      "pitfall": "分号加 and 才是第二分句的起点；squeezing out 是“挤出、挤占”，不是“挤压”。cannot opt to pay 是“无力选择自费”，不是“不愿意自费”。",
      "logic": "并列递进（and / increasingly）：可及性下降与财政挤占同时加剧，态度负面。",
      "pairs": [
        [
          "inaccessible",
          "can hardly satisfy people's needs（第26题B）"
        ],
        [
          "squeezing out investment",
          "crowding out spending / 挤占投入"
        ],
        [
          "opt to pay",
          "choose to pay / 选择自费"
        ],
        [
          "on waitlists",
          "waiting for care / 在候诊名单上"
        ]
      ],
      "quiz": "squeezing out 的宾语是谁？（investment in other public services，被挤走的是其他公共服务的投入）"
    },
    "y2025-r2-p2-s3": {
      "trim": "{As demand (for healthcare) continues [to grow]}, pressures (on the workforce)—{which is already near breaking point}—will only become more acute.",
      "trunk": "**Pressures will only become more acute.**",
      "trunkZh": "压力只会变得更加严峻。",
      "hidden": "定语从句内部主干：which is near breaking point（which 指 the workforce）。",
      "translation": "随着医疗需求持续增长，本已濒临崩溃的人力队伍所承受的压力只会更加严峻。",
      "verbRestore": "pressures 是名词化的“施压”，还原为动作即“不断上涨的需求在向医护人员施压”。",
      "grammar": [
        "主句：主语 pressures (on the workforce)，谓语 will become，表语 more acute，only 修饰谓语表“只会”。",
        "时间/伴随状语从句：{As demand for healthcare continues to grow} 修饰主句。",
        "非谓语（不定式）：[to grow] 作 continues 的宾语。",
        "定语从句：{which is already near breaking point} 用破折号插入，修饰 the workforce。",
        "介词短语：(on the workforce) 修饰 pressures；(for healthcare) 修饰 demand。"
      ],
      "pitfall": "破折号夹住的定语从句是插入成分，读到 pressures 就要跳过它去找谓语 will become；only 在此不是“只有”而是“只会”，强调恶化不可避免。",
      "logic": "因果 + 递进（As ... only）：需求上涨 → 压力更紧，态度负面。",
      "pairs": [
        [
          "near breaking point",
          "on the verge of collapse / 濒临崩溃"
        ],
        [
          "more acute",
          "more severe / 更严峻"
        ],
        [
          "continues to grow",
          "keeps rising / 持续增长"
        ],
        [
          "the workforce",
          "staff / 人力队伍"
        ]
      ],
      "quiz": "only 在这里是什么意思？（“只会”，强调恶化趋势，不是“仅仅”）"
    },
    "y2025-r2-p3-s1": {
      "trim": "Many (of the answers (to the crisis (in health and care))) are well rehearsed.",
      "trunk": "**Many of the answers are well rehearsed.**",
      "trunkZh": "许多答案都早已被反复讲过。",
      "hidden": "",
      "translation": "应对健康与社会照护危机的许多方案，其实早已是老生常谈。",
      "verbRestore": "answers 是名词化的“作答”，还原为动作即“人们提出的应对办法”；rehearsed 还原为“这些办法被反复讲了多少遍”。",
      "grammar": [
        "主句：主语 many (of the answers)，系动词 are，表语 well rehearsed（过去分词作表语）。",
        "介词短语：(of the answers) 修饰 many。",
        "介词短语：(to the crisis) 修饰 answers，说明是哪件事的答案。",
        "介词短语：(in health and care) 修饰 crisis，三层后置修饰连续嵌套。",
        "被动义：are rehearsed 用被动形式表状态，强调“被排练过、被讲熟”，不是一次性动作。"
      ],
      "pitfall": "of / to / in 三个介词短语连续后置，主语 many 被推得很远，先抓 Many ... are well rehearsed；rehearsed 不是“排练节目”，而是“被反复说过、毫无新意”。",
      "logic": "让步铺垫（well rehearsed）：先承认方案人人会说，为下文“问题在落实”埋伏笔，态度偏保留。",
      "pairs": [
        [
          "answers to the crisis",
          "one answer to the crisis in health and care（第27题题干）"
        ],
        [
          "well rehearsed",
          "repeatedly stated / 早已讲熟的"
        ],
        [
          "in health and care",
          "医疗与社会照护"
        ]
      ],
      "quiz": "well rehearsed 在此是什么意思？（被反复讲过、人人都会说，不是“排练得好”）"
    },
    "y2025-r2-p3-s2": {
      "trim": "We need [to be much better (at [reducing and diverting demand (on health services)])], rather than simply [managing it].",
      "trunk": "**We need to be much better at reducing and diverting demand.**",
      "trunkZh": "我们需要更善于减少和分流需求。",
      "hidden": "",
      "translation": "我们必须在减少和分流医疗服务需求上做得更好，而不是仅仅把它管起来。",
      "verbRestore": "reducing / diverting 保留了动作性；demand 是名词化的“需求”，还原为“人们不断来看病这件事”。",
      "grammar": [
        "主句：主语 we，谓语 need，宾语为不定式 to be much better。",
        "非谓语（不定式）：[to be much better at ...] 作 need 的宾语，much 修饰比较级 better。",
        "动名词短语：[reducing and diverting demand] 作介词 at 的宾语，两个动作由 and 并列。",
        "介词短语：(on health services) 修饰 demand，说明是哪方面的需求。",
        "比较结构：rather than 连接 reducing/diverting 与 managing 两个平行成分，后项被否定。"
      ],
      "pitfall": "rather than 后的 managing 与前面的 reducing / diverting 平行，同作 at 的宾语；rather than 意为“而不是”，重心在前项。it 指 demand，不是 health services。",
      "logic": "取舍（rather than）：肯定“减少/分流”，否定“只管”，态度明确。",
      "pairs": [
        [
          "diverting demand",
          "redirecting demand / 分流需求"
        ],
        [
          "rather than simply managing",
          "not merely coping with / 而不只是应付"
        ],
        [
          "reducing",
          "cutting down / 减少"
        ]
      ],
      "quiz": "rather than 后为什么用 managing？（与 reducing / diverting 平行，同作介词 at 的宾语，表被否定的做法）"
    },
    "y2025-r2-p3-s3": {
      "trim": "Much more needs [to be invested (in communities and primary care)] [to reduce our reliance (on hospitals)].",
      "trunk": "**Much more needs to be invested.**",
      "trunkZh": "（在这些方面）需要投入多得多的资源。",
      "hidden": "",
      "translation": "需要在社区和基层医疗上投入多得多的资源，以减少我们对医院的依赖。",
      "verbRestore": "reliance 是名词化的“依赖”，还原为动作即“我们凡事先去找医院”。",
      "grammar": [
        "主句：主语 much more（省略了 resources / funding），谓语 needs，宾语为不定式被动 to be invested。",
        "非谓语（不定式被动）：[to be invested] 作 needs 的宾语，句首 much more 是它的逻辑宾语。",
        "介词短语：(in communities and primary care) 表投入方向，两个地点并列。",
        "非谓语（不定式）：[to reduce our reliance on hospitals] 作目的状语。",
        "介词短语：(on hospitals) 修饰 reliance，说明依赖的对象。"
      ],
      "pitfall": "much more 后面省了名词（resources），别读成“更多的事情”；to be invested 是被动不定式，逻辑宾语正是句首的 much more。",
      "logic": "目的（to reduce）：投向社区与基层是为了削弱对医院的依赖。",
      "pairs": [
        [
          "invested in primary care",
          "increase resources for primary care（第27题C）"
        ],
        [
          "primary care",
          "基层医疗 / 初级诊疗"
        ],
        [
          "reliance on hospitals",
          "dependence on hospitals / 对医院的依赖"
        ]
      ],
      "quiz": "to be invested 的逻辑宾语是谁？（句首的 much more，即“更多资源”）"
    },
    "y2025-r2-p3-s4": {
      "trim": "And capacity (in social care) needs to be greater, [to support the growing number (of people) [living (with long-term conditions)]].",
      "trunk": "**Capacity needs to be greater.**",
      "trunkZh": "（社会照护的）能力需要更强。",
      "hidden": "",
      "translation": "而且社会照护的能力也必须增强，以支撑人数不断增加的长期病患者。",
      "verbRestore": "capacity 是名词化的“承载能力”，还原为动作即“社会照护能接住多少人”。",
      "grammar": [
        "主句：主语 capacity (in social care)，谓语 needs，宾语为不定式 to be greater。",
        "非谓语（不定式）：[to be greater] 作 needs 的宾语，greater 是比较级形容词作表语。",
        "非谓语（不定式）：[to support the growing number ...] 作目的状语。",
        "非谓语（现在分词）：[living with long-term conditions] 作 people 的后置定语，表主动。",
        "介词短语 + 并列：(of people) 修饰 number；And 承接上句，把“社会照护”追加进要补强的清单。"
      ],
      "pitfall": "capacity 后的 in social care 是修饰语，主语和谓语 needs 被隔开；living with 是“带着（疾病）生活”，不是“住在……”。",
      "logic": "递进（And）：在社区与基层之外再补一条，态度坚定。",
      "pairs": [
        [
          "capacity",
          "capability / 承载能力"
        ],
        [
          "social care",
          "社会照护"
        ],
        [
          "living with long-term conditions",
          "suffering chronic illnesses / 患长期病"
        ],
        [
          "the growing number of people",
          "more and more people / 越来越多的人"
        ]
      ],
      "quiz": "to support ... 是什么成分？（目的状语，说明为何要提升社会照护能力）"
    },
    "y2025-r2-p4-s1": {
      "trim": "Yet (despite two decades (of strategies) and a number (of major health reforms)), we have failed [to make meaningful progress (on any of these aims)].",
      "trunk": "**We have failed to make meaningful progress.**",
      "trunkZh": "我们未能取得实质性进展。",
      "hidden": "",
      "translation": "然而，尽管二十年来出台了不少战略、也推行了多项重大医疗改革，我们在这些目标上却一个都没有取得实质性进展。",
      "verbRestore": "reforms 是名词化的“改革”，还原为动作即“人们推行了多项重大改革”。",
      "grammar": [
        "主句：主语 we，谓语 have failed，宾语为不定式 to make progress。",
        "让步状语：(despite two decades of strategies and a number of major health reforms) 由 despite 引导，是介词短语而非从句。",
        "并列：and 并列 two decades of strategies 与 a number of major health reforms，同作 despite 的宾语。",
        "非谓语（不定式）：[to make meaningful progress] 作 failed 的宾语。",
        "介词短语：(on any of these aims) 修饰 progress；any 在否定语境中表示“任何一个都不”。"
      ],
      "pitfall": "despite 后只能接名词短语，这里没有主谓结构，别误当从句；any 在 failed 的否定语境里是强否定“一个都没有”，不是“一些”。",
      "logic": "转折 + 让步（Yet / despite）：承认投入多，转折点出结果为零，态度批评。",
      "pairs": [
        [
          "failed to make meaningful progress",
          "did not achieve substantial progress / 未取得实质进展"
        ],
        [
          "a number of major health reforms",
          "several big reforms / 多项重大改革"
        ],
        [
          "on any of these aims",
          "on none of these goals / 一个目标都没达成"
        ]
      ],
      "quiz": "despite 后面跟的是从句还是名词短语？（名词短语，所以用介词 despite 而不是 although）"
    },
    "y2025-r2-p4-s2": {
      "trim": "That is {why the Reform think tank is launching a new programme (of work) [entitled “Reimagining health”], [supported (by ten former health ministers)]}.",
      "trunk": "**That is why the Reform think tank is launching a new programme.**",
      "trunkZh": "这就是为什么 Reform 智库正在启动一个新项目。",
      "hidden": "表语从句内部主干：the Reform think tank is launching a new programme（why 作原因状语）。",
      "translation": "正因如此，Reform 智库正在启动一个名为“重新想象健康”的新项目，该项目由十位前卫生大臣支持。",
      "verbRestore": "launching 保留动作义；supported 是“被支持”，还原为“十位前卫生大臣站出来为这个项目背书”。",
      "grammar": [
        "主句：主语 That，系动词 is，表语为 why 引导的表语从句。",
        "表语从句：{why the Reform think tank is launching a new programme ...}，why 在从句中作原因状语。",
        "非谓语（过去分词）：[entitled “Reimagining health”] 作后置定语修饰 programme。",
        "非谓语（过去分词）：[supported by ten former health ministers] 作后置定语，修饰 programme。",
        "介词短语：(of work) 修饰 programme；(by ten former health ministers) 引出支持者。"
      ],
      "pitfall": "That is why ... 后接表语从句，不是定语从句；句末 entitled 与 supported 两个过去分词并列后置修饰 programme，中间没有连词，别当成两个谓语。",
      "logic": "因果（That is why）：承接上句“改革失败”，给出应对动作，态度积极。",
      "pairs": [
        [
          "“Reimagining health”",
          "restructure the health system（第28题C）"
        ],
        [
          "think tank",
          "智库"
        ],
        [
          "launching a new programme",
          "starting a new project / 启动新项目"
        ],
        [
          "supported by",
          "backed by / 得到……支持"
        ]
      ],
      "quiz": "supported by ... 修饰谁？（programme，与 entitled 并列的两个过去分词后置定语）"
    },
    "y2025-r2-p4-s3": {
      "trim": "(Together), we are calling for a much more open and honest conversation (about the future (of health) (in the UK)), and an “urgent rethink” (of the hospital-centric model) {we retain}.",
      "trunk": "**We are calling for a conversation and a rethink.**",
      "trunkZh": "我们呼吁展开一场对话，并进行一次反思。",
      "hidden": "定语从句内部主干：we retain the model（省略关系词，model 作 retain 的宾语）。",
      "translation": "我们共同呼吁，就英国健康的未来展开一场更开放、更坦诚的对话，并对我们仍在沿用的以医院为中心的模式进行一次“紧急反思”。",
      "verbRestore": "rethink 是名词化的“重新思考”，还原为动作即“我们要把这套模式从头再想一遍”。",
      "grammar": [
        "主句：主语 we，谓语 are calling for，宾语为并列的两个名词短语（a conversation / an “urgent rethink”）。",
        "并列：and 连接 calling for 的两个宾语，第二个宾语前省略了 calling for。",
        "介词短语：(about the future of health in the UK) 修饰 conversation；(of health) 修饰 future；(in the UK) 限定范围。",
        "介词短语：(of the hospital-centric model) 修饰 rethink，说明反思的对象。",
        "定语从句：{we retain} 省略关系代词 that/which，修饰 model，we 作从句主语。"
      ],
      "pitfall": "and 后是 calling for 的第二个宾语，不是新谓语；句末 {we retain} 前省略了关系代词，retain 的宾语正是 model。hospital-centric 是“以医院为中心”，本身带批评色彩。",
      "logic": "并列递进（and）：对话 + 反思双诉求，倡议性强，态度明确。",
      "pairs": [
        [
          "urgent rethink of the hospital-centric model",
          "restructure the health system（第28题C）"
        ],
        [
          "calling for",
          "urging / 呼吁"
        ],
        [
          "we retain",
          "we keep / 我们仍在沿用"
        ],
        [
          "open and honest conversation",
          "坦诚公开的讨论"
        ]
      ],
      "quiz": "we retain 前省略了什么？（关系代词 that / which，修饰 the hospital-centric model）"
    },
    "y2025-r2-p5-s1": {
      "trim": "This must begin (with the question (of {how we maximise the health (of the nation)})), rather than [“fix” the NHS].",
      "trunk": "**This must begin with the question.**",
      "trunkZh": "这必须从那个问题开始。",
      "hidden": "of 后宾语从句主干：we maximise the health of the nation。",
      "translation": "这必须从“如何让全民健康最大化”这个问题入手，而不是去“修好”NHS。",
      "verbRestore": "the health of the nation 是名词化，还原为动作即“让整个国家的人更健康”。",
      "grammar": [
        "主句：主语 This，谓语 must begin with，宾语 the question。",
        "介词短语 + 宾语从句：(of how we maximise the health of the nation)，of 后接 how 引导的宾语从句作 question 的同位内容。",
        "介词短语：(of the nation) 修饰 the health，限定范围。",
        "平行成分：rather than 连接 begin with the question 与 (to) “fix” the NHS，后项被否定。",
        "引号：fix 加引号表示作者不认可“把 NHS 当机器修”这一说法。"
      ],
      "pitfall": "rather than 后接与 begin 平行的动词原形 fix，不是句子；fix 加引号是反讽，重点在“换一个问题”，不是“不修 NHS”。",
      "logic": "取舍（rather than）：要“最大化国民健康”，不要“修 NHS”，态度鲜明。",
      "pairs": [
        [
          "maximise the health of the nation",
          "improve national health / 提升全民健康"
        ],
        [
          "rather than “fix” the NHS",
          "not merely repair the NHS / 而不只是修好NHS"
        ],
        [
          "begin with the question",
          "start from the question / 从问题入手"
        ]
      ],
      "quiz": "rather than 后为什么用原形 fix？（与前面 begin 平行，同属 must 后的动词短语）"
    },
    "y2025-r2-p5-s2": {
      "trim": "It is estimated, (for example), {that healthcare accounts (for only about 20%) (of health outcomes)}.",
      "trunk": "**It is estimated that …**",
      "trunkZh": "据估计……",
      "hidden": "主语从句主干：healthcare accounts for only about 20% of health outcomes。",
      "translation": "例如，据估计，医疗照护只占健康结果的大约 20%。",
      "verbRestore": "accounts for 表面是“占比”，还原为动作即“在决定健康结果的因素里，医疗只分到两成”。",
      "grammar": [
        "主句：形式主语 It + 被动谓语 is estimated，真正主语是 that 从句。",
        "主语从句：{that healthcare accounts for only about 20% of health outcomes}，that 不作成分。",
        "插入语：(for example) 插在主谓之间，举例支撑上句。",
        "介词短语：(of health outcomes) 与 account for 搭配，说明比例的分母。",
        "限定：only 强调“只有”，about 保留“大约”，既下判断又不把数字说死。"
      ],
      "pitfall": "It 是形式主语，不要找指代；account for 在此是“占（比例）”，不是“解释/负责”。only 与 about 并存，是“只有大约”，不是矛盾。",
      "logic": "举例 + 限定（for example / only about）：用数据削弱“医疗决定健康”的直觉。",
      "pairs": [
        [
          "accounts for",
          "makes up / 占（比例）"
        ],
        [
          "health outcomes",
          "健康结果"
        ],
        [
          "only about 20%",
          "just roughly one fifth / 仅约两成"
        ]
      ],
      "quiz": "account for 在这里是什么意思？（占……比例，不是“解释原因”）"
    },
    "y2025-r2-p5-s3": {
      "trim": "Much more important are the places {we live, work and socialise}—yet there is no clear cross-government strategy (for [improving these social determinants (of health)]).",
      "trunk": "**Much more important are the places; yet there is no strategy.**",
      "trunkZh": "更重要的是（我们生活、工作、社交的）场所；然而并没有（明确的跨部门）战略。",
      "hidden": "定语从句内部主干：we live, work and socialise（修饰 the places，省略关系词与句末介词）。",
      "translation": "更重要的是我们生活、工作和社交的场所——然而，对于改善这些健康的社会决定因素，并没有明确的跨部门战略。",
      "verbRestore": "social determinants of health 是名词化，还原为判断句“社会条件决定了人的健康”。",
      "grammar": [
        "主句一：表语前置的完全倒装，正常语序为 The places ... are much more important。",
        "定语从句：{we live, work and socialise} 修饰 the places，省略关系词和句末介词（in which）。",
        "转折：yet 引出存在句 there is no clear cross-government strategy。",
        "介词短语 + 动名词：(for improving these social determinants of health) 修饰 strategy，improving 为动名词。",
        "介词短语：(of health) 修饰 determinants，说明是哪方面的决定因素。"
      ],
      "pitfall": "Much more important are the places 是表语前置的完全倒装，主语在 are 之后；{we live, work and socialise} 后省略了 in which，别去找 places 的谓语。cross-government 是“跨部门”，不是“反政府”。",
      "logic": "转折（yet）：前半强调场所更重要，后半点出政策缺位，态度批评。",
      "pairs": [
        [
          "social determinants of health",
          "social factors（第29题B）"
        ],
        [
          "cross-government strategy",
          "joined-up policy / 跨部门战略"
        ],
        [
          "Much more important",
          "far more significant / 重要得多"
        ],
        [
          "the places we live, work and socialise",
          "where people live and work / 生活工作的场所"
        ]
      ],
      "quiz": "Much more important are the places 是什么结构？（表语前置的完全倒装，真正的主语是 the places）"
    },
    "y2025-r2-p5-s4": {
      "trim": "Worse, {when policies (like the national obesity strategy) are scrapped}, taxpayers are left (with the heavy price tag (of [treating the illnesses, (like diabetes), {that result}])).",
      "trunk": "**Taxpayers are left with the heavy price tag.**",
      "trunkZh": "纳税人只能背负沉重的账单。",
      "hidden": "时间从句内部主干：policies are scrapped（政策被废止）。",
      "translation": "更糟的是，当国民肥胖战略这类政策被废止时，由此产生的疾病（如糖尿病）的治疗费用这笔沉重账单，就落到了纳税人头上。",
      "verbRestore": "the heavy price tag of treating ... 是名词化，还原为动作即“纳税人掏钱去治这些病”。",
      "grammar": [
        "主句：主语 taxpayers，谓语 are left with，宾语 the heavy price tag。",
        "时间状语从句：{when policies like the national obesity strategy are scrapped} 修饰主句，被动 are scrapped 表“被废止”。",
        "介词短语：(like the national obesity strategy) 举例修饰 policies。",
        "介词短语 + 动名词：(of treating the illnesses) 修饰 price tag，treating 为动名词。",
        "定语从句：{that result} 修饰 the illnesses，(like diabetes) 为插入举例。"
      ],
      "pitfall": "are left with 是被动，“纳税人被留下……”即“只能承担”；that result 的先行词是 the illnesses，不是 diabetes（后者只是 like 引出的例子）。",
      "logic": "递进 + 因果（Worse / when）：政策废止 → 治疗成本转嫁纳税人，态度负面。",
      "pairs": [
        [
          "are scrapped",
          "are abandoned / 被废止"
        ],
        [
          "are left with the heavy price tag",
          "end up bearing the cost / 最终承担费用"
        ],
        [
          "treating the illnesses",
          "治疗这些疾病"
        ],
        [
          "Worse",
          "更糟的是（递进）"
        ]
      ],
      "quiz": "that result 修饰谁？（the illnesses，不是 diabetes，后者只是 like 举例）"
    },
    "y2025-r2-p6-s1": {
      "trim": "Reform wants [to ask {how power and resources should be distributed (in our health system)}].",
      "trunk": "**Reform wants to ask …**",
      "trunkZh": "Reform 智库想要追问……",
      "hidden": "宾语从句主干：power and resources should be distributed（how 作方式状语）。",
      "translation": "Reform 智库想要追问：在我们的医疗体系中，权力与资源应当如何分配。",
      "verbRestore": "distribution 隐含在 should be distributed 里，还原为动作即“谁把权力和资源分给谁”。",
      "grammar": [
        "主句：主语 Reform（智库名），谓语 wants，宾语为不定式 to ask。",
        "非谓语（不定式）：[to ask ...] 作 wants 的宾语。",
        "宾语从句：{how power and resources should be distributed in our health system} 作 ask 的宾语，用陈述语序。",
        "被动结构：should be distributed 为情态动词 + 被动，施动者缺省，正是文章要追问的“由谁来分”。",
        "并列 + 介词短语：and 并列 power 与 resources 作从句主语；(in our health system) 限定分配场域。"
      ],
      "pitfall": "how 从句用陈述语序（power and resources should be ...），不要按疑问句倒装；被动没给施动者，这是作者刻意留白。",
      "logic": "提问（ask how）：把议题推进到权力与资源分配的层面。",
      "pairs": [
        [
          "how power and resources should be distributed",
          "restructure the health system（第28题C）"
        ],
        [
          "power and resources",
          "authority and funding / 权力与资源"
        ],
        [
          "wants to ask",
          "seeks to raise the question / 想追问"
        ]
      ],
      "quiz": "how 从句为什么不是疑问语序？（宾语从句一律用陈述语序：power and resources should be distributed）"
    },
    "y2025-r2-p7-s1": {
      "trim": "{What health functions should remain (at the centre)}, and {what should be given (to local leaders)}, often [responsible (for services) {that create health}], and (with a much better understanding (of the needs) (of their populations))?",
      "trunk": "**What health functions should remain, and what should be given to local leaders?**",
      "trunkZh": "哪些卫生职能应当留在中央，哪些又应当下放给地方领导者？",
      "hidden": "后置形容词短语的逻辑主语是 local leaders：local leaders are often responsible for services ... and (are) with a much better understanding ...。",
      "translation": "哪些卫生职能应当留在中央，哪些又应当交给地方领导者——他们往往负责那些能产生健康的服务，并且更了解本地居民的需求？",
      "verbRestore": "understanding 是名词化的“了解”，还原为动作即“地方领导者更懂本地人要什么”。",
      "grammar": [
        "主句一（特殊疑问句）：主语 What health functions，谓语 should remain，(at the centre) 表位置。",
        "并列疑问句：and 连接第二个特殊疑问句 what should be given to local leaders，what 作主语。",
        "形容词短语后置：often responsible for services ... 修饰 local leaders，相当于省略 who are。",
        "定语从句：{that create health} 修饰 services，说明是哪类服务。",
        "介词短语：(with a much better understanding of the needs of their populations) 与 responsible 并列，同修饰 local leaders。"
      ],
      "pitfall": "often responsible ... 与 with a much better understanding ... 都是省略 who are 的后置修饰，主语仍是 local leaders；两个 what 引导的是并列疑问句，不是从句套从句。",
      "logic": "并列设问（and）：把“中央还是地方”的分权问题摆上台面，倾向下放。",
      "pairs": [
        [
          "a much better understanding of the needs",
          "understand people's health needs better（第30题D）"
        ],
        [
          "should be given to local leaders",
          "play a bigger role in the health system（第30题C）"
        ],
        [
          "health functions",
          "卫生职能"
        ],
        [
          "local leaders",
          "地方领导者"
        ]
      ],
      "quiz": "often responsible for ... 的逻辑主语是谁？（local leaders，前面省略了 who are）"
    }
  }
};

window.KAOYAN_LAB_2025.reading3 = {
  "paragraphs": {
    "y2025-r3-p1": {
      "role": "P1 · 概念引入",
      "gist": "高温行动计划在印度激增，核心是规定发布预警的时点与方式，纳格普尔计划即有低温病房与工地歇工条款。"
    },
    "y2025-r3-p2": {
      "role": "P2 · 执行落差",
      "gist": "报告指出既有计划落实不齐：多数缺钱，触发阈值也没按当地气候设定。"
    },
    "y2025-r3-p3": {
      "role": "P3 · 阈值因地而异",
      "gist": "有的地方白天高温就够触发预警，有的地方夜温或湿度与白天高温同等关键。"
    },
    "y2025-r3-p4": {
      "role": "P4 · 孟买反例",
      "gist": "孟买四月热射病死亡说明预警要更细更本地：气温差 1℃ 未触发，湿度与缺遮阴却放大了风险。"
    },
    "y2025-r3-p5": {
      "role": "P5 · 解决路径",
      "gist": "科塔卡尔团队在编可本地化的示范计划，主张各城市绘制脆弱性地图锁定高风险人群。"
    },
    "y2025-r3-p6": {
      "role": "P6 · 地图门槛",
      "gist": "地图不必复杂，几个关键参数即可；高风险社区可获特别预警与降温中心，纳格普尔已据此指明重点社区。"
    },
    "y2025-r3-p7": {
      "role": "P7 · 目标升级",
      "gist": "计划不该止于短期应急，还该推动种树、住宅改造与法规修订；减少死亡只是最低目标。"
    }
  },
  "sentences": {
    "y2025-r3-p1-s1": {
      "trim": "Heat action plans, <or HAPs>, have been proliferating (in India) (in the past few years).",
      "trunk": "Heat action plans **have been proliferating**.",
      "trunkZh": "高温行动计划一直在迅速增多。",
      "hidden": "",
      "translation": "高温行动计划（简称 HAP）过去几年在印度不断涌现。",
      "verbRestore": "proliferating 由名词 proliferation 而来，还原成动作即「一份接一份被制定出来、数量不断往上翻」。",
      "grammar": [
        "主句：主语 Heat action plans，谓语 have been proliferating（现在完成进行时），表示从过去持续至今且仍在继续。",
        "同位语：<or HAPs> 由 or 引出简称，与主语同指，读句时可整块跳过，别误认作并列主语。",
        "介词短语：(in India) 地点状语限定范围；(in the past few years) 时间状语与该完成进行时配套。",
        "用词：proliferate 为不及物动词「激增、迅速繁衍」，主语是物，不能读成被动「被推广」。"
      ],
      "pitfall": "主语后紧跟 <or HAPs> 同位语，谓语 have been 被推远，必须先把 Heat action plans 与 have been proliferating 连起来；同时这是主动的完成进行时，plans 自己「变多」，不是「被变多」。",
      "logic": "背景引入：用「过去几年激增」立起话题，无转折。",
      "pairs": [
        [
          "proliferating",
          "mushrooming / 迅速增多"
        ],
        [
          "in the past few years",
          "recently / 近年来"
        ],
        [
          "Heat action plans",
          "HAPs / 高温行动计划"
        ]
      ],
      "quiz": "have been proliferating 是什么时态？（现在完成进行时，表持续到现在仍在增多）"
    },
    "y2025-r3-p1-s2": {
      "trim": "(In general), an HAP spells out {when and how officials should issue heat warnings and alert hospitals and other institutions}.",
      "trunk": "an HAP **spells out** …（宾语是整个 when/how 从句）",
      "trunkZh": "一份高温行动计划会明确规定……。",
      "hidden": "宾语从句主干：officials should issue heat warnings and alert hospitals and other institutions。",
      "translation": "一般来说，一份高温行动计划会明确规定官员应在何时、以何种方式发布高温预警，并提醒医院及其他机构。",
      "verbRestore": "heat warnings 把动作压成名词，还原即「向公众发出高温警报」。",
      "grammar": [
        "主句：主语 an HAP，谓语 spells out，宾语为 {when and how …} 引导的宾语从句。",
        "介词短语：(In general) 句首状语，把语气限定为「通常情况下」，暗示仍有例外。",
        "宾语从句：{when and how officials should issue … and alert …} 由 when 与 how 两个疑问词并列引导，用陈述语序。",
        "并列谓语：should 之后 issue 与 alert 两个动词共用同一主语 officials，alert 前省略 should。"
      ],
      "pitfall": "when and how 引导的是宾语从句而非疑问句，语序为 officials should issue；should 后面管着 issue 与 alert 两个动作，只译「发布」就会漏掉「提醒机构」。",
      "logic": "定义说明：交代 HAP 的功能，为下文「执行不到位」树标准。",
      "pairs": [
        [
          "spells out",
          "specifies / 明确规定"
        ],
        [
          "issue heat warnings",
          "release heat alerts / 发布高温预警"
        ],
        [
          "alert hospitals",
          "warn hospitals / 提醒医院"
        ]
      ],
      "quiz": "when and how 后面为什么用 officials should issue 而非 should officials issue？（宾语从句用陈述语序）"
    },
    "y2025-r3-p1-s3": {
      "trim": "Nagpur's plan, (for instance), calls for hospitals [to set aside “cold wards” (in the summer) (for treating heatstroke patients)], and advises builders [to give construction laborers a break (from work) (on very hot days)].",
      "trunk": "Nagpur's plan **calls for** hospitals [to set aside “cold wards”] and **advises** builders [to give … a break].",
      "trunkZh": "纳格普尔的计划要求医院留出「低温病房」，并建议建筑商让工人歇一歇。",
      "hidden": "两个不定式内部动宾：hospitals set aside cold wards / builders give construction laborers a break。",
      "translation": "以纳格普尔的计划为例，它要求医院在夏季留出“低温病房”收治中暑病人，并建议建筑商在酷热天让建筑工人停工休息。",
      "verbRestore": "a break 把动作名词化，还原即「让工人停下来歇一段」。",
      "grammar": [
        "主句：主语 Nagpur's plan，两个并列谓语 calls for 与 advises，由 and 连接。",
        "插入语：(for instance) 举例标记，说明纳格普尔只是样本，不是全部。",
        "非谓语：[to set aside …] 作 calls for 的宾语补足语内容（call for sb to do「要求某人做某事」）。",
        "介词短语：(in the summer) 时间限定；(for treating heatstroke patients) 目的状语，说明病房用途。",
        "非谓语：[to give … a break] 作 advises 的宾语补足语（advise sb to do）；(from work) 说明「从工作中」停歇，(on very hot days) 时间条件。"
      ],
      "pitfall": "一个主语挂两个谓语（calls for / advises），中间隔着逗号插入语，容易只读到第一个就收句；两个 to do 都是宾补而非目的状语。“cold wards” 是计划里的说法，不是温度指标。",
      "logic": "举例（for instance）：把抽象的 HAP 落到纳格普尔的具体条款，语气中性偏肯定。",
      "pairs": [
        [
          "calls for",
          "requires / 要求"
        ],
        [
          "set aside",
          "reserve / 预留"
        ],
        [
          "give … a break from work",
          "let … stop working / 让……停工休息"
        ],
        [
          "heatstroke patients / very hot days",
          "extreme weather（Q31A：应对极端天气）"
        ]
      ],
      "quiz": "calls for 与 advises 共用哪个主语？（Nagpur's plan，两个谓语由 and 并列）"
    },
    "y2025-r3-p2-s1": {
      "trim": "But implementation (of existing HAPs) has been uneven, (according to a report) (from the Center for Policy Research).",
      "trunk": "implementation **has been uneven**.",
      "trunkZh": "落实情况一直参差不齐。",
      "hidden": "",
      "translation": "但政策研究中心的一份报告显示，现有高温行动计划的落实情况一直参差不齐。",
      "verbRestore": "implementation 由动词 implement 名词化而来，还原即「各地去执行这些计划」。",
      "grammar": [
        "主句：主语 implementation，谓语 has been，表语 uneven，现在完成时表持续状态。",
        "介词短语：(of existing HAPs) 后置修饰 implementation，说明「什么被落实」。",
        "介词短语：(according to a report) 引出信息来源；(from the Center for Policy Research) 修饰 report，交代机构。",
        "转折：句首 But 把上段「计划条款具体」翻到「执行不齐」。"
      ],
      "pitfall": "主语中心词是抽象名词 implementation（不可数），不是 HAPs，故谓语用 has been 单数；according to 挂在句末只是出处，先抓「implementation has been uneven」这个判断再回填来源。",
      "logic": "转折（But）：条款写得细 ≠ 执行到位，作者态度转向质疑。",
      "pairs": [
        [
          "implementation",
          "carrying out / 落实"
        ],
        [
          "uneven",
          "inconsistent / 参差不齐"
        ],
        [
          "according to a report",
          "a report shows / 报告显示"
        ]
      ],
      "quiz": "本句主语中心词是 HAPs 还是 implementation？（implementation，故谓语用 has been）"
    },
    "y2025-r3-p2-s2": {
      "trim": "Many lack adequate funding, {it found}.",
      "trunk": "Many **lack** adequate funding.",
      "trunkZh": "许多（计划）缺乏充足资金。",
      "hidden": "插入分句主干：it found（it 指上句的 report）。",
      "translation": "报告发现，其中许多计划缺乏充足资金。",
      "verbRestore": "funding 由 fund 名词化，还原即「给这些计划拨钱」。",
      "grammar": [
        "主句：主语 Many（代指 many of the HAPs），谓语 lack，宾语 adequate funding。",
        "插入分句：{it found} 报道来源插入句，it 指上句 report；相当于 as it found。",
        "省略与指代：Many 后省略 of them / of the HAPs，须回指上句 existing HAPs。",
        "时态：主句用一般现在时陈述普遍状况，插入句用过去时 found，标明这是报告的调查结论。"
      ],
      "pitfall": "Many 是代词不是形容词，后面省略了 of the plans；it found 是插入的报道语，主语 it 指报告，不能读成「许多计划发现」。",
      "logic": "证据补充（承上）：为 uneven 给出第一条具体原因。",
      "pairs": [
        [
          "Many",
          "many of them / 其中许多计划"
        ],
        [
          "lack adequate funding",
          "be short of money / 资金不足"
        ],
        [
          "it found",
          "the report found / 报告发现"
        ]
      ],
      "quiz": "Many 后面省略了什么？（of the HAPs / of them，回指上句的现有计划）"
    },
    "y2025-r3-p2-s3": {
      "trim": "And their triggering thresholds often are not customized (to the local climate).",
      "trunk": "their triggering thresholds **are not customized** (to the local climate).",
      "trunkZh": "它们的触发阈值没有按当地气候来定制。",
      "hidden": "",
      "translation": "而且，这些计划的触发阈值往往并没有根据当地气候来设定。",
      "verbRestore": "customized 由 custom（惯例）而来，还原成动作即「按当地气候一条条调参数」。",
      "grammar": [
        "主语：their triggering thresholds（触发阈值），their 回指上文 HAPs。",
        "谓语：are not customized，被动语态，often 插在助动词前，说明是常见而非必然。",
        "介词短语：(to the local climate) 与 customize … to … 搭配，表示「按……定制」。",
        "并列：句首 And 承接上句，把「缺钱」与「阈值不本地化」并列为两条问题。"
      ],
      "pitfall": "否定落在 customized 上（没被定制），不是「被定制成不本地」；often 的位置只表频率，不改变否定范围。",
      "logic": "并列递进（And）：第二条问题——阈值未本地化，直接对应 Q32「lack localized alert-issuing criteria」。",
      "pairs": [
        [
          "triggering thresholds",
          "alert-issuing criteria（Q32B：发布预警的标准）"
        ],
        [
          "not customized to the local climate",
          "not localized / 未本地化"
        ],
        [
          "often",
          "frequently / 往往"
        ]
      ],
      "quiz": "not 否定的是哪个词？（customized，即「没有被定制」，不是「被定制成不本地」）"
    },
    "y2025-r3-p3-s1": {
      "trim": "(In some areas), high daytime temperatures alone might serve (as an adequate trigger) (for alerts).",
      "trunk": "high daytime temperatures alone might **serve as** an adequate trigger.",
      "trunkZh": "仅凭白天的高温或许就足以充当触发条件。",
      "hidden": "",
      "translation": "在有些地区，单靠白天的高温或许就足以作为发布预警的触发条件。",
      "verbRestore": "trigger 名词化，还原成动作即「把预警触发出来」。",
      "grammar": [
        "主句：主语 high daytime temperatures，谓语 might serve as，表语 an adequate trigger，alone 后置强调「仅凭」。",
        "介词短语：(In some areas) 地点状语，把结论限定在部分地区，与下句 But in other places 对照。",
        "介词短语：(for alerts) 修饰 trigger，说明触发什么。",
        "情态：might 表推测，语气不确定，不能读成「一定」。"
      ],
      "pitfall": "alone 放在名词后意为「仅仅、单凭」，不是「独自」；might 是推测，若读成必然就属过度推断。这句还是下句 But 的让步铺垫。",
      "logic": "让步铺垫（In some areas …）：先承认部分地区的情形，为下句 But 的反转留空间。",
      "pairs": [
        [
          "high daytime temperatures alone",
          "temperature only / 仅白天温度"
        ],
        [
          "serve as an adequate trigger",
          "be enough to set off alerts / 足以触发预警"
        ],
        [
          "might",
          "may / 或许"
        ]
      ],
      "quiz": "alone 在这里是什么意思？（仅仅、单凭，修饰 high daytime temperatures，不是「独自地」）"
    },
    "y2025-r3-p3-s2": {
      "trim": "But (in other places), nighttime temperatures or humidity might be as important a gauge (of risk) as daytime highs.",
      "trunk": "nighttime temperatures or humidity might be as important a gauge of risk as daytime highs.",
      "trunkZh": "夜间温度或湿度可能是与白天最高温同等重要的风险指标。",
      "hidden": "",
      "translation": "但在另一些地方，夜间温度或湿度可能是与白天最高温同等重要的风险衡量指标。",
      "verbRestore": "a gauge of risk 把动作压成名词，还原即「用某个数值去量风险有多大」。",
      "grammar": [
        "主句：主语 nighttime temperatures or humidity，系动词 might be，表语 as important a gauge。",
        "比较结构：as important a gauge of risk as daytime highs 为「as + 形容词 + a + 名词 + as」等比结构，比较对象是 daytime highs。",
        "介词短语：(in other places) 与上句 In some areas 对照；(of risk) 修饰 gauge，说明衡量什么。",
        "情态：might 仍为推测，前后两句对称，构成两个假设情形。"
      ],
      "pitfall": "as important a gauge as 是等比的倒装语序（正常为 a gauge as important as），中间的 a 不能丢；比较对象是 daytime highs，不是夜间温度自己。",
      "logic": "转折（But）+ 对照（other places vs some areas）：触发条件因地而异。",
      "pairs": [
        [
          "humidity",
          "moisture in the air / 湿度"
        ],
        [
          "as important a gauge of risk as daytime highs",
          "equally important as temperature（Q33A：温度之外的因素）"
        ],
        [
          "in other places",
          "elsewhere / 在其他地方"
        ],
        [
          "gauge of risk",
          "measure of risk / 风险衡量标准"
        ]
      ],
      "quiz": "as important a gauge of risk as daytime highs 的比较对象是谁？（daytime highs，白天最高温）"
    },
    "y2025-r3-p4-s1": {
      "trim": "Mumbai's April heat stroke deaths highlighted the need (for more nuanced and localized warnings), {researchers say}.",
      "trunk": "Mumbai's April heat stroke deaths **highlighted** the need.",
      "trunkZh": "孟买四月的热射病死亡事件凸显了这种需要。",
      "hidden": "插入分句主干：researchers say（研究者说）。",
      "translation": "研究者表示，孟买四月的热射病死亡事件凸显出：预警需要更细致、更本地化。",
      "verbRestore": "the need for … 把动作名词化，还原即「人们需要把预警做得更细、更贴本地」。",
      "grammar": [
        "主句：主语 Mumbai's April heat stroke deaths，谓语 highlighted，宾语 the need。",
        "介词短语：(for more nuanced and localized warnings) 修饰 the need，说明需要什么；more 构成比较级，与现有预警比。",
        "插入分句：{researchers say} 报道来源，可移至句首。",
        "并列形容词：nuanced and localized 由 and 并列，分别对应「更细」与「更本地」两个改进方向。"
      ],
      "pitfall": "主语是三个名词叠加的长块（Mumbai's / April / heat stroke deaths），谓语 highlighted 被推到后面，先把主语整块看作「孟买四月的高温致死事件」；researchers say 是插入报道语，不是 deaths 的动作。",
      "logic": "因果（highlighted）：死亡事件 → 暴露预警不够细、不够本地。",
      "pairs": [
        [
          "highlighted",
          "underlined / 凸显"
        ],
        [
          "nuanced",
          "more finely tuned / 更细致"
        ],
        [
          "localized warnings",
          "region-specific alerts / 本地化预警"
        ],
        [
          "the need for",
          "the demand for / 对……的需要"
        ]
      ],
      "quiz": "researchers say 在句中作什么？（插入的报道分句，交代信息来源，不是主句谓语）"
    },
    "y2025-r3-p4-s2": {
      "trim": "That day's high temperature (of roughly 36°C) was 1°C shy (of the heat wave alert threshold) (for coastal cities) [set (by national meteorological authorities)].",
      "trunk": "That day's high temperature **was** 1°C shy of the heat wave alert threshold.",
      "trunkZh": "当天最高气温距热浪预警阈值还差 1℃。",
      "hidden": "过去分词内部主干：the threshold was set by national meteorological authorities。",
      "translation": "当天最高气温约为 36℃，距离国家气象部门为沿海城市设定的热浪预警阈值仅差 1℃。",
      "verbRestore": "was 1°C shy of 把差距说成状态，还原即「再高 1℃ 就会触及阈值」。",
      "grammar": [
        "主句：主语 That day's high temperature，系动词 was，表语 1°C shy of the threshold（形容词短语作表语）。",
        "介词短语：(of roughly 36°C) 后置修饰 temperature，roughly 表约数；(of the heat wave alert threshold) 与 shy 搭配，shy of = 差……。",
        "介词短语：(for coastal cities) 修饰 threshold，说明该阈值只适用于沿海城市。",
        "非谓语：[set by national meteorological authorities] 过去分词短语后置修饰 threshold，内部 (by …) 表施动者。"
      ],
      "pitfall": "shy of 不是「害羞」而是「差一点、不足」，1°C shy of the threshold 意为「差 1℃ 没到阈值」；set by … 修饰 threshold，不是 temperature。",
      "logic": "转折铺垫：气温「差 1℃ 未到阈值」却在下一句被当作反例，暗示阈值本身失灵。",
      "pairs": [
        [
          "1°C shy of the threshold",
          "just below the threshold / 差一点未达阈值"
        ],
        [
          "set by national meteorological authorities",
          "fixed by weather agencies / 气象部门设定"
        ],
        [
          "threshold",
          "cut-off point / 临界值"
        ],
        [
          "coastal cities",
          "cities along the coast / 沿海城市"
        ]
      ],
      "quiz": "1°C shy of the threshold 是「超过阈值」还是「差 1℃ 没到」？（差 1℃ 没到，shy of = 不足）"
    },
    "y2025-r3-p4-s3": {
      "trim": "But the effects (of the heat) were amplified (by humidity)—<an often neglected factor (in heat alert systems)>—and the lack (of shade) (at the late-morning outdoor ceremony).",
      "trunk": "the effects **were amplified** (by humidity) and the lack of shade.",
      "trunkZh": "高温的影响被湿度和缺乏遮阴放大了。",
      "hidden": "同位语内部主干：humidity is an often neglected factor in heat alert systems。",
      "translation": "但高温的影响被湿度放大了——这是高温预警系统里常被忽视的因素——同时也被上午稍晚那场户外仪式上缺乏遮阴所放大。",
      "verbRestore": "the lack of shade 名词化，还原即「现场没有树荫可躲」。",
      "grammar": [
        "主句：主语 the effects，谓语 were amplified（被动），(by humidity) 引出施动因素。",
        "同位语：<an often neglected factor in heat alert systems> 由破折号插入，解释 humidity，不是并列成分。",
        "并列：and the lack of shade … 与 humidity 并列，同作 amplified 的施动因素（共用 were amplified by）。",
        "介词短语：(of the heat) 修饰 effects；(at the late-morning outdoor ceremony) 修饰 shade，交代地点与时段。"
      ],
      "pitfall": "两个破折号之间是插入的同位语，读句时整块跳过，把 humidity 与 the lack of shade 一起接回 were amplified by；否则会误读成 and 连接两个独立分句。",
      "logic": "转折（But）+ 因果（were amplified by）：真正放大风险的是湿度与无遮阴，而非温度本身。",
      "pairs": [
        [
          "were amplified by",
          "were intensified by / 被……放大"
        ],
        [
          "an often neglected factor",
          "an overlooked element / 常被忽视的因素（Q33A）"
        ],
        [
          "the lack of shade",
          "no shelter from the sun / 缺乏遮阴"
        ],
        [
          "neglected",
          "ignored / 被忽视"
        ]
      ],
      "quiz": "两个破折号之间的 an often neglected factor … 是什么成分？（解释 humidity 的同位语，不是并列主语）"
    },
    "y2025-r3-p5-s1": {
      "trim": "[To help improve HAPs], urban planner Kotharkar's team is working (on a model plan) {that outlines best practices and could be adapted (to local conditions)}.",
      "trunk": "Kotharkar's team **is working on** a model plan.",
      "trunkZh": "科塔卡尔的团队正在做一份示范性计划。",
      "hidden": "定语从句主干：the plan outlines best practices and could be adapted to local conditions。",
      "translation": "为帮助改进高温行动计划，城市规划师科塔卡尔的团队正在制定一份示范计划，它列出了最佳做法，并可依各地情况调整。",
      "verbRestore": "best practices 名词化，还原即「各地已经验证过、值得照做的做法」。",
      "grammar": [
        "主句：主语 urban planner Kotharkar's team（urban planner 为称谓性前置修饰），谓语 is working on，宾语 a model plan。",
        "非谓语：[To help improve HAPs] 不定式作目的状语，help 后省略 to（help (to) do）。",
        "定语从句：{that outlines best practices and could be adapted to local conditions} 修饰 plan，that 作主语并带两个并列谓语。",
        "介词短语：(to local conditions) 与 be adapted to 搭配，表适配对象。"
      ],
      "pitfall": "从句里 outlines 与 could be adapted 是同一个 that 带出的两个并列谓语，不是两句；be adapted to 是被动「可被调整以适配」，不是主动「去适应」。",
      "logic": "目的（To help improve HAPs）：从问题诊断转向建设性方案，态度转为积极。",
      "pairs": [
        [
          "model plan",
          "template plan / 示范计划"
        ],
        [
          "best practices",
          "proven approaches / 最佳做法"
        ],
        [
          "be adapted to local conditions",
          "be tailored locally / 因地制宜"
        ],
        [
          "is working on",
          "is developing / 正在制定"
        ]
      ],
      "quiz": "that 从句里并列了哪两个谓语？（outlines best practices 与 could be adapted to local conditions）"
    },
    "y2025-r3-p5-s2": {
      "trim": "(Among other things), {she says}, all cities should create a vulnerability map [to help focus responses (on the populations) (most at risk)].",
      "trunk": "all cities **should create** a vulnerability map.",
      "trunkZh": "所有城市都应绘制一张脆弱性地图。",
      "hidden": "插入分句主干：she says。",
      "translation": "她表示，除其他事项外，所有城市都应绘制一张脆弱性地图，以便把应对措施集中到风险最高的人群上。",
      "verbRestore": "focus responses on … 把动作名词化，还原即「把人力物力往最危险的人群那边投」。",
      "grammar": [
        "主句：主语 all cities，谓语 should create，宾语 a vulnerability map。",
        "插入分句：{she says} 报道来源，插在句首状语之后。",
        "非谓语：[to help focus responses on …] 不定式作目的状语，help 后省略 to（help (to) do）。",
        "介词短语：(on the populations) 与 focus … on … 搭配；(most at risk) 后置修饰 populations。"
      ],
      "pitfall": "she says 夹在状语和主句之间，不是主句谓语；most at risk 是后置定语（= who are most at risk），省略了关系词与 be 动词。",
      "logic": "建议（should）：从问题诊断转向「应当怎么做」，语气为倡导。",
      "pairs": [
        [
          "vulnerability map",
          "risk map / 脆弱性地图"
        ],
        [
          "focus responses on",
          "concentrate efforts on / 把应对集中于"
        ],
        [
          "the populations most at risk",
          "target areas needing special attention（Q34B：需重点关注的地区）"
        ],
        [
          "Among other things",
          "besides other measures / 除此之外"
        ]
      ],
      "quiz": "most at risk 修饰谁？（the populations，后置定语，相当于 who are most at risk）"
    },
    "y2025-r3-p6-s1": {
      "trim": "Such mapping doesn't need [to be complex], Kotharkar says.",
      "trunk": "Such mapping **doesn't need to be** complex.",
      "trunkZh": "这类地图绘制不必做到复杂。",
      "hidden": "插入分句主干：Kotharkar says。",
      "translation": "科塔卡尔说，这类地图绘制不必做得复杂。",
      "verbRestore": "mapping 由 map 名词化，还原即「把风险一块块标到地图上」。",
      "grammar": [
        "主句：主语 Such mapping，谓语 doesn't need，宾语 [to be complex]（不定式作宾语）。",
        "指代：Such mapping 回指上句 a vulnerability map 的绘制工作。",
        "插入分句：Kotharkar says 置于句末，交代说话人，逗号隔开。",
        "否定：not 落在 need 上，意为「不需要」，不是「必须不」。"
      ],
      "pitfall": "need 后必须接不定式 to be 才完整，不能删成 doesn't need complex；Such 是回指，须回到上句「绘制脆弱性地图」才读得通。",
      "logic": "让步式补充：先降低门槛（不必复杂），为下句「几个参数就够」铺路。",
      "pairs": [
        [
          "mapping",
          "making a map / 绘制地图"
        ],
        [
          "doesn't need to be complex",
          "can be simple / 不必复杂"
        ],
        [
          "Such",
          "this kind of / 这类"
        ]
      ],
      "quiz": "doesn't need 后面为什么必须接 to be？（need 后接不定式作宾语，need to be complex）"
    },
    "y2025-r3-p6-s2": {
      "trim": "“A useful map can be created [by looking (at even a few key parameters)].”",
      "trunk": "A useful map **can be created**.",
      "trunkZh": "一张有用的地图是可以做出来的。",
      "hidden": "by 短语内部主干：one looks at even a few key parameters。",
      "translation": "“只要考察哪怕少数几个关键参数，就能绘制出一张有用的地图。”",
      "verbRestore": "created 的动作还原即「人去挑几个参数、把图做出来」。",
      "grammar": [
        "主句：主语 A useful map，谓语 can be created（情态 + 被动），施动者泛指并被省略。",
        "非谓语：[by looking at …] 介词 by + 动名词，表方式手段。",
        "介词短语：(at even a few key parameters) 与 look at 搭配；even 强调「哪怕只有几个也够」。",
        "被动语态：can be created 不点明谁做，突出「做法可行」而非「谁来做」。"
      ],
      "pitfall": "by looking 是方式状语「通过看参数」，不是「被看」；even 修饰 a few，语气是「连少数几个都够」，不是「只有几个不够」。",
      "logic": "递进（even）：把门槛再往下压——几个参数就够。",
      "pairs": [
        [
          "key parameters",
          "crucial variables / 关键参数"
        ],
        [
          "can be created",
          "can be made / 可以做出"
        ],
        [
          "even a few",
          "as few as a few / 哪怕只有几个"
        ],
        [
          "a useful map",
          "a workable map / 可用的地图"
        ]
      ],
      "quiz": "by looking at … 在句中作什么？（方式状语，说明「靠什么」做出地图）"
    },
    "y2025-r3-p6-s3": {
      "trim": "(For example), neighborhoods (with a large elderly population) or informal dwellings {that cope poorly (with heat)} could get special warnings or be bolstered (with cooling centers).",
      "trunk": "neighborhoods or informal dwellings **could get** special warnings or **be bolstered** (with cooling centers).",
      "trunkZh": "社区或非正规住所可以获得特别预警，或被增设降温中心来加强保障。",
      "hidden": "定语从句主干：informal dwellings cope poorly with heat。",
      "translation": "例如，老年人口众多的社区，或难以抵御炎热的非正规住所，可以获得特别预警，也可以通过增设降温中心来加强保障。",
      "verbRestore": "be bolstered with cooling centers 还原即「给这些地方添置降温中心来托底」。",
      "grammar": [
        "主句：主语 neighborhoods … or informal dwellings，谓语 could get 与 could be bolstered 并列（第二个 could 省略）。",
        "介词短语：(For example) 举例标记；(with a large elderly population) 后置修饰 neighborhoods。",
        "定语从句：{that cope poorly with heat} 修饰 informal dwellings（就近修饰，不修饰 neighborhoods）。",
        "介词短语：(with cooling centers) 与 be bolstered with 搭配，表手段。"
      ],
      "pitfall": "that 从句紧跟 informal dwellings，只修饰后者；could get … or be bolstered 是同一主语的并列谓语，or 表「二选一或并用」。",
      "logic": "举例（For example）：把「聚焦高风险人群」落到具体对象与手段。",
      "pairs": [
        [
          "a large elderly population",
          "many older residents / 老年人口多"
        ],
        [
          "informal dwellings",
          "makeshift housing / 非正规住所"
        ],
        [
          "cope poorly with heat",
          "handle heat badly / 难以抗热"
        ],
        [
          "be bolstered with cooling centers",
          "be reinforced by cooling facilities / 增设降温中心"
        ]
      ],
      "quiz": "that cope poorly with heat 修饰哪个名词？（informal dwellings，就近修饰，不修饰 neighborhoods）"
    },
    "y2025-r3-p6-s4": {
      "trim": "The Nagpur project has already created a risk and vulnerability map, {which enabled Kotharkar [to tell officials {which neighborhoods to focus on} (in the event of a heat wave this summer)]}.",
      "trunk": "The Nagpur project has already **created** a risk and vulnerability map.",
      "trunkZh": "纳格普尔项目已经绘制出一张风险与脆弱性地图。",
      "hidden": "定语从句主干：the map enabled Kotharkar to tell officials which neighborhoods to focus on。",
      "translation": "纳格普尔项目已经绘制出一张风险与脆弱性地图，这使科塔卡尔得以告诉官员：今年夏天一旦发生热浪，应重点关注哪些社区。",
      "verbRestore": "enabled … to tell 把「能力」动作化，还原即「有了这张图，她才说得清该盯哪儿」。",
      "grammar": [
        "主句：主语 The Nagpur project，谓语 has already created，宾语 a risk and vulnerability map。",
        "定语从句：{which enabled Kotharkar to tell officials …} 修饰 map，which 作主语，指代整张图带来的作用。",
        "非谓语：[to tell officials …] 作 enabled 的宾语补足语（enable sb to do）。",
        "宾语从句：{which neighborhoods to focus on} 为「疑问词 + 不定式」结构，作 tell 的直接宾语。",
        "介词短语：(in the event of a heat wave this summer) 条件状语，等于 if a heat wave occurs。"
      ],
      "pitfall": "which neighborhoods to focus on 不是定语从句而是「疑问词 + to do」作 tell 的宾语；in the event of 意为「万一发生」，不是「在……事件中」。",
      "logic": "结果（which enabled）：地图 → 决策有依据，作为前文主张的实证。",
      "pairs": [
        [
          "enabled",
          "made it possible for / 使……能够"
        ],
        [
          "which neighborhoods to focus on",
          "target areas needing attention（Q34B：需重点关注的地区）"
        ],
        [
          "in the event of a heat wave",
          "if a heat wave occurs / 一旦发生热浪"
        ],
        [
          "risk and vulnerability map",
          "map of risk and exposure / 风险与脆弱性地图"
        ]
      ],
      "quiz": "which neighborhoods to focus on 是什么结构？（疑问词 + 不定式，作 tell 的宾语，不是定语从句）"
    },
    "y2025-r3-p7-s1": {
      "trim": "HAPs shouldn't just include short-term emergency responses, {researchers say}, but also recommend medium- to long-term measures {that could make communities cooler}.",
      "trunk": "HAPs shouldn't just include … but also **recommend** medium- to long-term measures.",
      "trunkZh": "高温行动计划不应只包含……，还应推荐中长期措施。",
      "hidden": "定语从句主干：the measures could make communities cooler。",
      "translation": "研究者表示，高温行动计划不应只包含短期应急响应，还应推荐能够使社区更凉爽的中长期措施。",
      "verbRestore": "recommend 后面压着「把中长期措施写进计划、让各地去做」。",
      "grammar": [
        "主句：主语 HAPs，谓语 shouldn't just include … but also recommend …（not just … but also 并列两个谓语）。",
        "插入分句：{researchers say} 报道来源，插在两个谓语之间。",
        "定语从句：{that could make communities cooler} 修饰 measures，that 作主语。",
        "复合形容词：medium- to long-term 由连字符构成，等于 medium-term to long-term，与 short-term 对照。"
      ],
      "pitfall": "not just … but also 连接的是 include 与 recommend 两个谓语，不是两个宾语；medium- to long-term 中的「- to -」是范围表达，别读成「中期去长期」。",
      "logic": "递进纠正（not just … but also）：不止于应急，重心在长效目标。",
      "pairs": [
        [
          "short-term emergency responses",
          "immediate crisis actions / 短期应急响应"
        ],
        [
          "medium- to long-term measures",
          "longer-range steps / 中长期措施"
        ],
        [
          "not just … but also",
          "more than … as well / 不仅……而且"
        ],
        [
          "make communities cooler",
          "serve a broader range of purposes（Q35D：服务更广目标）"
        ]
      ],
      "quiz": "not just … but also 连接的是哪两个成分？（include 与 recommend 两个谓语）"
    },
    "y2025-r3-p7-s2": {
      "trim": "(In Nagpur), (for example), Kotharkar's team has been able [to advise city officials (about {where to plant trees [to provide shade]})].",
      "trunk": "Kotharkar's team **has been able to advise** city officials.",
      "trunkZh": "科塔卡尔的团队得以向市政官员提建议。",
      "hidden": "about 后内部主干：trees should be planted in certain places（where to plant trees）。",
      "translation": "例如在纳格普尔，科塔卡尔团队已经能够就「在哪里种树以提供遮阴」向市政官员提出建议。",
      "verbRestore": "advise … about 把建议动作化，还原即「告诉官员该在哪块地种树」。",
      "grammar": [
        "主句：主语 Kotharkar's team，谓语 has been able to advise（be able to do 的完成时），宾语 city officials。",
        "介词短语：(In Nagpur) 地点；(for example) 举例标记，说明这是上句主张的实例。",
        "介词短语：(about {where to plant trees}) 与 advise sb about sth 搭配，说明建议内容。",
        "非谓语：[where to plant trees] 疑问词 + 不定式，作 about 的宾语；[to provide shade] 不定式作目的状语。"
      ],
      "pitfall": "advise … about where to plant 里 about 后是「疑问词 + 不定式」而非从句，别去找主谓；to provide shade 表目的，不是 plant 的宾语。",
      "logic": "举例（for example）：把「中长期措施」落到种树遮阴这一具体做法。",
      "pairs": [
        [
          "advise city officials about",
          "advise local authorities on / 向市政官员建议"
        ],
        [
          "where to plant trees",
          "sites for tree planting / 种树地点"
        ],
        [
          "provide shade",
          "offer shelter from sun / 提供遮阴"
        ],
        [
          "has been able to",
          "has managed to / 得以"
        ]
      ],
      "quiz": "where to plant trees 是什么结构？（疑问词 + 不定式，作介词 about 的宾语，不是从句）"
    },
    "y2025-r3-p7-s3": {
      "trim": "HAPs could also guide efforts [to retrofit homes] or [modify building regulations].",
      "trunk": "HAPs could also **guide** efforts.",
      "trunkZh": "高温行动计划还能指导相关工作。",
      "hidden": "两个不定式内部动宾：retrofit homes / modify building regulations。",
      "translation": "高温行动计划还可以指导住宅改造或建筑法规修订方面的工作。",
      "verbRestore": "retrofit / modify 本是动作，efforts 把动作压成名词，还原即「去改房子、去改法规」。",
      "grammar": [
        "主句：主语 HAPs，谓语 could guide，宾语 efforts，also 表递进。",
        "非谓语：[to retrofit homes] 与 [modify building regulations] 由 or 并列，作 efforts 的后置定语。",
        "省略：modify 前省略 to，与 retrofit 共用同一个 to。",
        "并列宾语：homes 与 building regulations 分别是两个动作的对象，一为实体一为规则。"
      ],
      "pitfall": "第二个不定式省略 to（to retrofit … or (to) modify …），modify 不是谓语；efforts to do 是「做某事的工作」，不是「努力去 guide」。",
      "logic": "递进（also）：在种树之外再加两条长效路径。",
      "pairs": [
        [
          "guide efforts",
          "direct work / 指导工作"
        ],
        [
          "retrofit homes",
          "upgrade housing / 改造住宅"
        ],
        [
          "modify building regulations",
          "change building codes / 修订建筑法规"
        ],
        [
          "also",
          "in addition / 此外"
        ]
      ],
      "quiz": "modify 前面省略了什么？（to，与 to retrofit 并列，共用 to）"
    },
    "y2025-r3-p7-s4": {
      "trim": "“Reducing deaths (in an emergency) is good target [to have], but it's the lowest target,” {says climate researcher Chandni Singh}.",
      "trunk": "Reducing deaths is good target, but **it's the lowest target**.",
      "trunkZh": "减少死亡是个好目标，但它是最低的目标。",
      "hidden": "引语内部两个分句：Reducing deaths is good target / it's the lowest target。",
      "translation": "气候研究者钱德妮·辛格说：“在紧急情况下减少死亡，是个该有的好目标，但它是最低层次的目标。”",
      "verbRestore": "Reducing deaths 是动名词短语作主语，还原成动作即「把死亡人数压下来」。",
      "grammar": [
        "引语第一分句：主语 Reducing deaths（动名词短语），系动词 is，表语 good target。",
        "介词短语：(in an emergency) 限定场景，说明「在紧急状态下」。",
        "非谓语：[to have] 不定式后置修饰 target，意为「该有的目标」。",
        "引语第二分句：it 指前面的 good target；but 转折；表语 the lowest target，lowest 为最高级。",
        "引述分句：{says climate researcher Chandni Singh} 主谓倒装，等于 Chandni Singh says。"
      ],
      "pitfall": "引述部分 says climate researcher Chandni Singh 是「谓语 + 主语」倒装，主语中心词是 Singh 而非 researcher；it 指「减少死亡」这个目标，不是「紧急情况」。",
      "logic": "转折（but）：承认价值（good）却压低定位（the lowest），态度是「还不够，要更高」。",
      "pairs": [
        [
          "the lowest target",
          "the minimum goal / 最低目标"
        ],
        [
          "good target to have",
          "a worthwhile aim / 值得有的目标"
        ],
        [
          "Reducing deaths",
          "cutting the death toll / 减少死亡"
        ],
        [
          "in an emergency",
          "during a crisis / 紧急状态下"
        ]
      ],
      "quiz": "it's the lowest target 里的 it 指什么？（指 reducing deaths in an emergency 这个目标）"
    }
  }
};

window.KAOYAN_LAB_2025.reading4 = {
  "paragraphs": {
    "y2025-r4-p1": {
      "role": "P1 · 定义与特征",
      "gist": "欲望路径是社区踩出的非正式足迹，暴露群体未言明的偏好与求便本能。"
    },
    "y2025-r4-p2": {
      "role": "P2 · 规划价值",
      "gist": "规划者把它当作规划与行为互动的样本，俄亥俄州立大学索性照踩痕铺路。"
    },
    "y2025-r4-p3": {
      "role": "P3 · 抵触与冲突",
      "gist": "部分规划者因美观等顾虑拒绝纳入，禁令标牌反而坐实其叛逆性。"
    },
    "y2025-r4-p4": {
      "role": "P4 · 历史案例",
      "gist": "曼哈顿小径被殖民者拓宽改名，最终成为斜穿方格网的百老汇。"
    },
    "y2025-r4-p5": {
      "role": "P5 · 网络热度",
      "gist": "网络把欲望路径炒成近乎痴迷的话题，Reddit 页面成了聚集中心。"
    },
    "y2025-r4-p6": {
      "role": "P6 · 投稿内容",
      "gist": "投稿者提供从新捷径到老路线的多样故事，冷门与老牌俱全。"
    },
    "y2025-r4-p7": {
      "role": "P7 · 人与动物",
      "gist": "动物也会踩出路径，欲望路径印证人与动物的共同选择。"
    }
  },
  "sentences": {
    "y2025-r4-p1-s1": {
      "trim": "[Navigating (beyond the organised pavements and parks) (of our urban spaces)], desire paths are the unofficial footprints (of a community), [revealing the unspoken preferences, shared shortcuts and collective choices (of humans)].",
      "trunk": "desire paths **are** the unofficial footprints.",
      "trunkZh": "欲望路径是（社区的）非正式足迹。",
      "hidden": "",
      "translation": "欲望路径延伸到我们城市空间中规划整齐的人行道与公园之外，成为一个社区的非正式足迹，透露出人们未曾言明的偏好、共享的捷径与集体选择。",
      "verbRestore": "footprints 把「反复踩踏」名词化，还原成动作即「人们一遍遍走，才踩出这条痕迹」；revealing 还原成「这条痕迹把偏好露出来」。",
      "grammar": [
        "主句：主语 desire paths，系动词 are，表语 the unofficial footprints，(of a community) 后置限定「谁的非正式足迹」。",
        "非谓语（现在分词）：[Navigating beyond …] 作状语，逻辑主语与主句一致，都是 desire paths——是路径延伸、越出铺装路面与公园，不是人在走。",
        "非谓语（现在分词）：[revealing …] 作伴随状语，说明 footprints 一出现就「透露」了什么；preferences、shortcuts、choices 三个名词并列作 revealing 的宾语。",
        "介词短语：(beyond the organised pavements and parks) 表越界位置；(of our urban spaces) 修饰 pavements and parks；(of humans) 修饰前面三个并列名词，把偏好、捷径、选择归到人身上。"
      ],
      "pitfall": "句首 Navigating 的逻辑主语是 desire paths 而不是「人们」；若读成「人们穿行」，后面 are 的主语就会错位。拆法是：逗号后第一个名词就是分词的逻辑主语。",
      "logic": "态度偏肯定：把民间的野路定性为「社区足迹」，等于承认它代表群体。",
      "pairs": [
        [
          "unofficial footprints",
          "informal traces / 非正式痕迹"
        ],
        [
          "unspoken preferences",
          "unstated likes / 未言明的偏好"
        ],
        [
          "shared shortcuts",
          "common shortcuts / 共享捷径（对应 36C 的 convenience）"
        ],
        [
          "collective choices",
          "group decisions / 集体选择"
        ]
      ],
      "quiz": "句首 Navigating 的逻辑主语是谁？（desire paths，不是 people）"
    },
    "y2025-r4-p1-s2": {
      "trim": "Often [appearing as trodden dirt tracks (through otherwise neat green spaces)], these routes (of collective disobedience) cut corners, bisect lawns and cross hills, [representing the natural capability (of people) （and animals） [to go (from point A) (to point B) most effectively]].",
      "trunk": "these routes **cut** corners, **bisect** lawns and **cross** hills.",
      "trunkZh": "这些路线抄近道、横切草坪、翻越山丘。",
      "hidden": "",
      "translation": "这些「集体不服从」的路线常常表现为穿过原本齐整的绿地、被踩实的土路，它们抄近道、横切草坪、翻过山丘，体现出人（以及动物）以最高效率从 A 点走到 B 点的天然能力。",
      "verbRestore": "capability 是名词化的「能」，还原成动作即「人本来就能这样走」；disobedience 还原成「人不肯照规划走」。",
      "grammar": [
        "主句：主语 these routes，(of collective disobedience) 后置修饰；三个并列谓语 cut corners、bisect lawns、cross hills。",
        "非谓语（现在分词）：[appearing as trodden dirt tracks …] 作方式状语，逻辑主语 these routes；as 后名词短语作表语，说明以什么形态出现。",
        "非谓语（现在分词）：[representing the natural capability …] 作伴随状语，把前面的行为解释成「能力的体现」。",
        "非谓语（不定式）：[to go from point A to point B] 作 capability 的后置定语；most effectively 修饰 go，不修饰 representing。",
        "介词短语：(through otherwise neat green spaces) 修饰 tracks；otherwise 暗示绿地本来整齐，被踩破后才形成对照。"
      ],
      "pitfall": "三个谓语里只有 cross 带 hills，bisect lawns 后没有重复 and；读到逗号加 representing 时不要当第四个并列谓语，它是伴随状语。",
      "logic": "态度中性偏正：把不走正道解释为效率本能，而不是道德问题。",
      "pairs": [
        [
          "cut corners",
          "take shortcuts / 抄近道（对应 36C pursue convenience）"
        ],
        [
          "trodden dirt tracks",
          "worn footpaths / 踩实的土路"
        ],
        [
          "natural capability",
          "innate ability / 天生能力"
        ],
        [
          "most effectively",
          "in the most efficient way / 最高效地"
        ]
      ],
      "quiz": "representing 与 cut / bisect / cross 是并列谓语吗？（不是，它是现在分词作伴随状语）"
    },
    "y2025-r4-p2-s1": {
      "trim": "Urban planners interpret desire paths as more than just convenient shortcuts; they offer valuable insights (into the dynamics) (between planning and behaviour).",
      "trunk": "Urban planners **interpret** desire paths as more than just convenient shortcuts; they **offer** valuable insights.",
      "trunkZh": "规划者把欲望路径解读为不只是便利的捷径；它们提供了有价值的洞见。",
      "hidden": "",
      "translation": "城市规划者并不把欲望路径仅仅看作图方便的捷径；它们为「规划与行为之间的互动关系」提供了有价值的洞见。",
      "verbRestore": "insights 是名词化的「看出来」，还原成动作即「从这些路里看门道」；planning 还原成「人去规划、去施加秩序」。",
      "grammar": [
        "分句一：主语 Urban planners，谓语 interpret，宾语 desire paths，as more than just convenient shortcuts 作宾语补足语。",
        "分句二：主语 they（指 desire paths），谓语 offer，宾语 insights，(into the dynamics) 后置修饰 insights。",
        "介词短语：(between planning and behaviour) 修饰 dynamics，点明互动发生在规划与行为之间。",
        "标点逻辑：分号连接两个并列分句，后句用 more than just 的升级义补足前句，构成递进而非转折。"
      ],
      "pitfall": "more than just 等于「不只是」，不是「比……更多」；as 后是宾补不是比较对象。they 回指 desire paths，若指 planners，第二句就成了规划者自我表扬，逻辑不通。",
      "logic": "递进（分号 + more than just）：从捷径升格为研究素材。",
      "pairs": [
        [
          "interpret … as",
          "regard … as / 把……看成"
        ],
        [
          "more than just",
          "not merely / 不只是"
        ],
        [
          "insights into",
          "understanding of / 对……的洞见"
        ],
        [
          "dynamics between",
          "interaction between / ……之间的互动"
        ]
      ],
      "quiz": "分号后的 they 指代什么？（desire paths，不是 planners）"
    },
    "y2025-r4-p2-s2": {
      "trim": "Ohio State University allowed its students [to navigate the Oval, <a lawn (in the centre) (of campus)>, freely], then proceeded [to pave the desire paths], [creating a web (of effective routes) {students had established}].",
      "trunk": "Ohio State University **allowed** its students to navigate the Oval, then **proceeded** to pave the desire paths.",
      "trunkZh": "俄亥俄州立大学允许学生穿行椭圆广场，随后把这些欲望路径铺成了路。",
      "hidden": "定语从句内部主干：students had established (routes)。",
      "translation": "俄亥俄州立大学任由学生自由穿行校园中央的草坪「椭圆广场」，随后干脆把踩出来的欲望路径铺成路面，织成一张由学生自己走出来的高效路网。",
      "verbRestore": "a web of routes 是名词化结果，还原成动作即「学生反复走，把路走成了一张网」；established 还原成「他们自己蹚出来」。",
      "grammar": [
        "主句：主语 Ohio State University，两个并列谓语 allowed 与 proceeded，then 表先后顺承。",
        "宾补结构：allow sb to do → its students 是宾语，[to navigate the Oval …] 是宾语补足语，freely 修饰 navigate。",
        "同位语：<a lawn in the centre of campus> 解释 the Oval 的实体，两个逗号把它与主句隔开。",
        "非谓语（不定式）：[to pave the desire paths] 作 proceeded 的宾语，proceed to do 表示接着做。",
        "非谓语（现在分词）：[creating a web …] 作结果状语；{students had established} 是省略关系词的定语从句，修饰 routes。"
      ],
      "pitfall": "freely 被同位语推到后面，仍修饰 navigate；creating 前有逗号，是结果状语，不能与 proceeded 并列成第三个谓语。",
      "logic": "顺承加因果（then、creating）：先放任走，再按走出来的痕迹铺路。",
      "pairs": [
        [
          "allowed … to navigate",
          "let … walk / 允许……穿行（对应 37D positive view）"
        ],
        [
          "proceeded to pave",
          "went on to pave / 接着铺路（对应 37A improve）"
        ],
        [
          "a web of routes",
          "a network of paths / 路网"
        ],
        [
          "had established",
          "had created / 已经走出"
        ]
      ],
      "quiz": "freely 修饰哪个动作？（navigate，不是 pave）"
    },
    "y2025-r4-p3-s1": {
      "trim": "Yet, reluctance persists (among other planners) [to integrate desire paths (into formal plans)], [citing concerns (about safety, environmental impact, or primarily, aesthetics)].",
      "trunk": "reluctance **persists**.",
      "trunkZh": "抵触情绪依然存在。",
      "hidden": "不定式的逻辑主语是 other planners：planners integrate desire paths into formal plans。",
      "translation": "然而，另一些规划者仍不愿把欲望路径纳入正式规划，理由是担心安全、环境影响，而首要的是美观。",
      "verbRestore": "reluctance 是名词化的「不愿意」，还原成动作即「规划者不肯做」；concerns 还原成「他们担心……」。",
      "grammar": [
        "主句：抽象名词 reluctance 作主语，persists 为不及物谓语，Yet 把本句与前文的肯定态度切开。",
        "介词短语：(among other planners) 限定抵触者的范围——只是另一些规划者。",
        "非谓语（不定式）：[to integrate desire paths into formal plans] 后置修饰 reluctance，说明抵触的具体内容。",
        "非谓语（现在分词）：[citing concerns …] 作伴随状语，逻辑主语是 other planners，不是 reluctance。",
        "介词短语：(about safety, environmental impact, or primarily, aesthetics) 修饰 concerns；primarily 只抬升最后一项 aesthetics 的分量。"
      ],
      "pitfall": "主语是抽象名词 reluctance，句子里没有「谁 reluctance」；动作主体要从 among other planners 和 citing 的逻辑主语里补。primarily 前有 or，是在给三项排序，不是三项同等并列。",
      "logic": "转折（Yet）加重心后置（primarily）：安全、环境是陪衬，美观才是主因。",
      "pairs": [
        [
          "reluctance",
          "unwillingness / 不情愿"
        ],
        [
          "integrate … into",
          "build … into / 纳入"
        ],
        [
          "concerns about",
          "worries about / 对……的担忧"
        ],
        [
          "primarily",
          "above all / 首要的是"
        ]
      ],
      "quiz": "primarily 抬升的是哪一项？（aesthetics 美观）"
    },
    "y2025-r4-p3-s2": {
      "trim": "A Reddit webpage [devoted (to the phenomenon)], [boasting nearly 50,000 members], showcases images (of local desire paths) [adorned (with signs) [instructing pedestrians [to adhere (to designated walkways)]]], [underscoring the rebellious nature [inherent (in these human-made tracks)]].",
      "trunk": "A Reddit webpage **showcases** images.",
      "trunkZh": "一个 Reddit 网页展示了图片。",
      "hidden": "",
      "translation": "一个专门记录这一现象的 Reddit 网页拥有近五万名成员，它展示的本地欲望路径照片上立着标牌，要求行人走指定步道，这恰恰凸显了这些人为踩出的小路与生俱来的叛逆性。",
      "verbRestore": "boasting 还原成「网页亮出自己的成员数」；instructing 还原成「标牌在命令行人」；rebellious nature 还原成「这些路天生不听指挥」。",
      "grammar": [
        "主句：主语 A Reddit webpage，谓语 showcases，宾语 images。",
        "非谓语（过去分词）：[devoted to the phenomenon] 后置定语，说明网页主题。",
        "非谓语（现在分词）：[boasting nearly 50,000 members] 插入式后置定语，补充规模，把主语与谓语隔开。",
        "非谓语（过去分词）：[adorned with signs …] 修饰 desire paths；[instructing pedestrians to adhere to designated walkways] 修饰 signs，形成路径、标牌、行人三级结构。",
        "非谓语（现在分词）：[underscoring …] 作伴随状语，对整幅画面下判断；[inherent in these human-made tracks] 后置修饰 nature。"
      ],
      "pitfall": "主语 A Reddit webpage 与谓语 showcases 之间隔了两个分词块，boasting 不是谓语；underscoring 的逻辑主语是「标牌禁令」这件事，不是 webpage。",
      "logic": "反讽：禁令标牌越密集，越坐实这些路径的叛逆性。",
      "pairs": [
        [
          "devoted to",
          "dedicated to / 专用于"
        ],
        [
          "showcases",
          "displays / 展示（对应 38 题 images reflect）"
        ],
        [
          "adhere to",
          "stick to / 遵守"
        ],
        [
          "rebellious nature",
          "defiant character / 叛逆性"
        ]
      ],
      "quiz": "句中真正的谓语动词是哪个？（showcases；devoted、boasting 都是分词）"
    },
    "y2025-r4-p3-s3": {
      "trim": "This clash highlights an ongoing struggle (between the organic, user-driven evolution (of public spaces)) and the desire (for a visually curated and controlled urban environment).",
      "trunk": "This clash **highlights** an ongoing struggle.",
      "trunkZh": "这种冲突凸显出一场持续的拉锯。",
      "hidden": "",
      "translation": "这种冲突凸显出一场持续的拉锯：一边是公共空间自发的、由使用者推动的演化，另一边是人们想要一个视觉上被精心打理、受控的城市环境。",
      "verbRestore": "evolution 还原成「使用者自己把空间改出来」；desire 还原成「人们想要管起来」；curated 还原成「有人去挑选、整理」。",
      "grammar": [
        "主句：主语 This clash，谓语 highlights，宾语 an ongoing struggle。",
        "介词短语：(between … and …) 后置修饰 struggle，把对立两端并置：evolution 与 desire。",
        "介词短语：(of public spaces) 嵌在 between 短语内，修饰 evolution，说明演化的对象。",
        "名词化定语：organic, user-driven 修饰 evolution；visually curated and controlled 修饰 urban environment，两个过去分词把人为打理写进定语。",
        "冠词细节：the organic … evolution 与 the desire for … 都用 the，表明两端都是前文已激活的确定概念。"
      ],
      "pitfall": "between … and … 的两端是 evolution 与 desire，中间的 of public spaces 只是 evolution 的修饰语；若把 public spaces 当第一端，就会误读成「公共空间对环境」。",
      "logic": "张力与对立（between … and …）：自下而上的生长对自上而下的管控。",
      "pairs": [
        [
          "clash",
          "conflict / 冲突（对应 38A conflicting opinions）"
        ],
        [
          "highlights",
          "underscores / 凸显"
        ],
        [
          "organic, user-driven",
          "spontaneous, bottom-up / 自发、自下而上"
        ],
        [
          "curated and controlled",
          "carefully managed / 精心打理并受控"
        ]
      ],
      "quiz": "between … and … 的两端分别是什么？（the organic evolution of public spaces 与 the desire for a controlled environment）"
    },
    "y2025-r4-p4-s1": {
      "trim": "The Wickquasgeck Trail is an example (of a historical desire path), [created (by Native Americans) [to cross the forests (of Manhattan)] and [(to) move (between settlements) quickly]].",
      "trunk": "The Wickquasgeck Trail **is** an example.",
      "trunkZh": "威克夸斯格克小径是一个例子。",
      "hidden": "",
      "translation": "威克夸斯格克小径就是一条历史上欲望路径的实例，由美洲原住民踩出，用来穿越曼哈顿的森林、在聚落之间快速往返。",
      "verbRestore": "example 还原成「这条小径可以拿来说明问题」；created 是被动还原成「原住民把它走出来」。",
      "grammar": [
        "主句：主语 The Wickquasgeck Trail，系动词 is，表语 an example，(of a historical desire path) 后置限定例子所属类别。",
        "非谓语（过去分词）：[created by Native Americans] 后置定语，修饰 path，交代踩出者。",
        "非谓语（不定式）：[to cross the forests of Manhattan] 与 [(to) move between settlements] 并列作目的状语，第二个 to 承前省略。",
        "介词短语：(of Manhattan) 修饰 forests；(between settlements) 修饰 move，表往返区间；quickly 修饰 move 而非 cross。"
      ],
      "pitfall": "created 不是谓语而是分词定语；两个不定式共用目的，第二个 to 被省略，move 看起来像谓语。拆法：锁定 is an example of … 后，谓语只有 is。",
      "logic": "举例（an example）：用历史案例证明欲望路径自古存在。",
      "pairs": [
        [
          "an example of",
          "an instance of / ……的一个实例（对应 39 题 example）"
        ],
        [
          "created by",
          "made by / 由……踩出"
        ],
        [
          "move between settlements",
          "travel between settlements / 在聚落间往返"
        ],
        [
          "quickly",
          "rapidly / 快速地"
        ]
      ],
      "quiz": "created by Native Americans 修饰哪个名词？（a historical desire path）"
    },
    "y2025-r4-p4-s2": {
      "trim": "This trail, {when Dutch colonists arrived}, was widened and made (into one) (of the main trade roads) (across the island), [known (at the time) as de Heere Straat, <or Gentlemen's Street>].",
      "trunk": "This trail **was widened** and **made** into one of the main trade roads.",
      "trunkZh": "这条小径被拓宽，并被改造成主要的贸易道路之一。",
      "hidden": "时间从句主干：Dutch colonists arrived。",
      "translation": "荷兰殖民者到来后，这条小径被拓宽，改造成横贯全岛的主要贸易道路之一，当时被称为「绅士街」（de Heere Straat）。",
      "verbRestore": "was widened、was made 都是被动结果，还原成动作即「殖民者把它拓开、把它改成路」。",
      "grammar": [
        "主句：主语 This trail，两个并列被动谓语 was widened 与 (was) made。",
        "时间状语从句：{when Dutch colonists arrived} 插在主谓之间，把主语与谓语隔开。",
        "介词短语：(into one of the main trade roads) 作 made 的结果补足；(across the island) 修饰 roads，说明横贯范围。",
        "非谓语（过去分词）：[known at the time as …] 后置定语，修饰 roads，交代当时名称。",
        "释义同位语：<or Gentlemen's Street> 是 de Heere Straat 的英文意译，不是二选一。"
      ],
      "pitfall": "主语后紧跟 when 从句，was widened 被推到后半句；known 是分词定语不是第三个谓语。or 在此是「换句话说」，不是选择。",
      "logic": "时间推进（when）：殖民者到来之后，野径升级为正式商路。",
      "pairs": [
        [
          "was widened",
          "was broadened / 被拓宽"
        ],
        [
          "made into",
          "turned into / 被改造成"
        ],
        [
          "main trade roads",
          "key commercial routes / 主要商路"
        ],
        [
          "known as",
          "called / 被称为"
        ]
      ],
      "quiz": "known at the time as … 修饰哪个名词？（the main trade roads）"
    },
    "y2025-r4-p4-s3": {
      "trim": "[Following the British assumption (of control) (in New York)], the street was renamed Broadway.",
      "trunk": "the street **was renamed** Broadway.",
      "trunkZh": "这条街被改名为百老汇。",
      "hidden": "",
      "translation": "英国夺取纽约的控制权之后，这条街被改名为「百老汇」。",
      "verbRestore": "assumption of control 把「接管」压成名词，还原成动作即「英国人把控制权拿到手里」；was renamed 还原成「当局给它换了名字」。",
      "grammar": [
        "主句：主语 the street，谓语 was renamed，Broadway 作主语补足语，说明改名结果。",
        "非谓语（现在分词）：[Following …] 已介词化，作时间状语，意为在……之后，不是跟随。",
        "介词短语：(of control) 修饰 assumption，说明接管的是什么；(in New York) 限定地点。",
        "被动语态：was renamed 不提施动者，叙述重心落在「街名换了」这一结果上。",
        "名词化：the British assumption of control 把动作接管压成名词短语，是典型的信息浓缩。"
      ],
      "pitfall": "Following 不是「跟着英国人走」，而是「在……之后」；was renamed 后直接跟新名，不加 as，Broadway 也不是宾语。",
      "logic": "时间推进：控制权易手，命名权随之更替。",
      "pairs": [
        [
          "Following",
          "after / 在……之后"
        ],
        [
          "assumption of control",
          "takeover / 接管"
        ],
        [
          "was renamed",
          "was given a new name / 被改名"
        ]
      ],
      "quiz": "Following 在本句是什么意思？（在……之后，表时间）"
    },
    "y2025-r4-p4-s4": {
      "trim": "Notably, Broadway stands out as one (of the few areas) (in NYC) {that defies the grid-based system [applied (to the rest) (of the city)]}, [cutting a diagonal (across parts) (of the city)].",
      "trunk": "Broadway **stands out** as one of the few areas.",
      "trunkZh": "百老汇作为少数几个区域之一格外突出。",
      "hidden": "定语从句主干：that defies the grid-based system。",
      "translation": "值得注意的是，百老汇是纽约市少数不服从网格状道路体系的区域之一，那套体系被套用到城市其余部分；它斜切过城区的若干地段。",
      "verbRestore": "applied 还原成「规划者把网格套到全城」；cutting a diagonal 还原成「这条路斜着划过去」。",
      "grammar": [
        "主句：主语 Broadway，谓语 stands out，as one of the few areas 作状语，Notably 为评注副词。",
        "定语从句：{that defies the grid-based system} 修饰 one（百老汇作为少数区域之一），单数谓语 defies 与 one 一致，先行词与从句被 (in NYC) 隔开。",
        "非谓语（过去分词）：[applied to the rest of the city] 后置定语修饰 system，说明网格体系适用到哪里。",
        "非谓语（现在分词）：[cutting a diagonal …] 作伴随状语，逻辑主语是 Broadway。",
        "介词短语：(across parts of the city) 表斜穿经过的区域，parts 前不加 the，指部分地段而非全城。"
      ],
      "pitfall": "that 从句的先行词是 one（百老汇这个区域），不是 NYC；单数 defies 就是线索。stands out as 是「以……身份突出」，不是「作为……站出来」。cutting 的主语是 Broadway，不是 system。",
      "logic": "对比（the rest of the city）：全城方格，唯它斜穿。",
      "pairs": [
        [
          "stands out",
          "is conspicuous / 突出"
        ],
        [
          "defies",
          "resists / 不服从"
        ],
        [
          "the rest of the city",
          "the remaining city / 城市其余部分"
        ],
        [
          "cutting a diagonal",
          "running diagonally / 斜穿"
        ]
      ],
      "quiz": "that defies … 的先行词是哪个词？（one，故用单数 defies）"
    },
    "y2025-r4-p5-s1": {
      "trim": "(In online spaces), desire paths have sparked a fascination {that can approach obsession}, (with the Reddit page) [serving as a hub].",
      "trunk": "desire paths **have sparked** a fascination.",
      "trunkZh": "欲望路径激起了一股着迷。",
      "hidden": "定语从句主干：that can approach obsession（that 指 fascination）。",
      "translation": "在网络空间里，欲望路径激起了一股近乎痴迷的热度，而 Reddit 那个页面则成了聚集中心。",
      "verbRestore": "fascination 还原成「人们被它吸住」；obsession 还原成「着迷到放不下」；serving as a hub 还原成「大家往这里聚」。",
      "grammar": [
        "主句：主语 desire paths，谓语 have sparked，宾语 a fascination。",
        "定语从句：{that can approach obsession} 修饰 fascination，approach 在此是接近某种程度，不是靠近某地。",
        "介词短语：(In online spaces) 限定讨论场域，(with the Reddit page) 引出伴随对象。",
        "独立主格：[serving as a hub] 的逻辑主语是 the Reddit page，with 结构整体作伴随状语。",
        "程度限制：can 表有可能达到，把热度上限说成近乎痴迷，而非已经痴迷。"
      ],
      "pitfall": "approach 后接抽象名词 obsession，是接近某种程度，不是靠近某物；with 加名词加 -ing 是独立主格，serving 不是谓语。",
      "logic": "程度递进（can approach）：从关注升到近乎痴迷。",
      "pairs": [
        [
          "sparked",
          "triggered / 激发"
        ],
        [
          "fascination",
          "keen interest / 着迷"
        ],
        [
          "approach obsession",
          "border on obsession / 近乎痴迷"
        ],
        [
          "serving as a hub",
          "acting as a centre / 充当中心"
        ]
      ],
      "quiz": "approach obsession 是什么意思？（接近痴迷的程度，不是靠近某物）"
    },
    "y2025-r4-p6-s1": {
      "trim": "Contributors offer a wide array (of stories), (from little-known new shortcuts) (to long-established alternate routes).",
      "trunk": "Contributors **offer** a wide array of stories.",
      "trunkZh": "投稿者提供了大量故事。",
      "hidden": "",
      "translation": "投稿者提供了形形色色的故事，从鲜为人知的新捷径，到存在已久的替代路线。",
      "verbRestore": "contributors 还原成「人们把故事投上来」；a wide array 还原成「一堆东西摆开」；long-established 还原成「早就被走熟、固定下来」。",
      "grammar": [
        "主句：主语 Contributors，谓语 offer，宾语 a wide array，(of stories) 后置修饰 array。",
        "介词短语：(from … to …) 表列举范围，不是空间起止；两端分别是 new shortcuts 与 alternate routes。",
        "并列定语：little-known 与 new 修饰 shortcuts；long-established 与 alternate 修饰 routes，新旧形成对照。",
        "名词化：a wide array of 以「排列成阵」喻种类多，中心词是 array，不是 stories。"
      ],
      "pitfall": "from … to … 在此是「从……到……都有」的举例框架，不是从某地到某地；a wide array of 不要译成「一排故事」，它只表示种类丰富。",
      "logic": "范围铺开（from … to …）：冷门新路与老牌路线都被覆盖。",
      "pairs": [
        [
          "a wide array of",
          "a great variety of / 各种各样的"
        ],
        [
          "little-known",
          "obscure / 鲜为人知"
        ],
        [
          "long-established",
          "long-standing / 由来已久"
        ],
        [
          "alternate routes",
          "alternative paths / 替代路线"
        ]
      ],
      "quiz": "from … to … 在此表示什么？（举例范围：从新捷径到老路线）"
    },
    "y2025-r4-p7-s1": {
      "trim": "Animal desire paths, (such as ducks [forging trails (through frozen ponds)] or dogs [carving direct routes (in gardens)]), highlight the adaptability (of these trails) (in both human and animal experiences).",
      "trunk": "Animal desire paths **highlight** the adaptability.",
      "trunkZh": "动物的欲望路径凸显了适应性。",
      "hidden": "",
      "translation": "动物的欲望路径——比如鸭子在结冰的池塘上踩出的道、狗在花园里踩出的直路——凸显出这类路径在人类与动物经验中的适应性。",
      "verbRestore": "adaptability 还原成「这些路径能适应不同主体与环境」；forging、carving 还原成「一脚一脚踩出来」。",
      "grammar": [
        "主句：主语 Animal desire paths，谓语 highlight，宾语 the adaptability。",
        "介词短语：(such as …) 举例，内含两个并列名词 ducks 与 dogs，各带现在分词短语作后置定语。",
        "非谓语（现在分词）：[forging trails through frozen ponds] 修饰 ducks；[carving direct routes in gardens] 修饰 dogs，两者结构对称。",
        "介词短语：(of these trails) 修饰 adaptability；(in both human and animal experiences) 限定适用范围，both … and … 把人与动物并列。",
        "主谓分离：主语与谓语之间插入二十余词的举例，highlight 被推远。"
      ],
      "pitfall": "forging / carving 是修饰 duck、dog 的分词，不是与 highlight 并列的谓语；these trails 回指包括动物路径在内的 desire paths，不是只指 human-made tracks。",
      "logic": "类比扩展：由人及动物，证明该行为具有普遍性。",
      "pairs": [
        [
          "such as",
          "for example / 例如"
        ],
        [
          "forging trails",
          "making paths / 踩出小道"
        ],
        [
          "carving direct routes",
          "cutting straight paths / 踩出直路"
        ],
        [
          "adaptability",
          "flexibility / 适应性（对应 40D shared trait）"
        ]
      ],
      "quiz": "forging trails 修饰哪个名词？（ducks，与 dogs 并列）"
    },
    "y2025-r4-p7-s2": {
      "trim": "{As desire paths criss-cross (through both physical and virtual landscapes)}, they stand as a proof (of the collective insistence) (on forging unconventional routes and embracing the spirit) (of communal choice).",
      "trunk": "they **stand** as a proof.",
      "trunkZh": "它们构成了一份证明。",
      "hidden": "状语从句主干：desire paths criss-cross through … landscapes。",
      "translation": "当欲望路径纵横交错地穿过现实与虚拟两种景观时，它们便成了一纸证明：人们集体坚持开辟非常规路线，并拥抱共同选择的精神。",
      "verbRestore": "insistence 还原成「人们坚持要这么走」；choice 还原成「大家一起选」；proof 还原成「这些路把选择证实了」。",
      "grammar": [
        "状语从句：{As desire paths criss-cross …} 中 As 表随着、当……时，不是因果。",
        "主句：主语 they（指 desire paths），谓语 stand，as a proof 作状语，说明以什么身份成立。",
        "介词短语：(of the collective insistence) 修饰 proof，说明证明的是什么；(on forging … and embracing …) 修饰 insistence，点出坚持的内容。",
        "非谓语（动名词）：forging 与 embracing 并列作介词 on 的宾语，embracing 前省略 on。",
        "介词短语：(through both physical and virtual landscapes) 表穿越范围，both … and … 并列现实与虚拟。"
      ],
      "pitfall": "As 从句是时间或伴随，不是「因为」；on 后接两个动名词并列，第二个前省略 on，别把 embracing 当谓语。a proof 用不定冠词，是「一份证明」而非唯一证据。",
      "logic": "总结升华（As … they stand as …）：由现象收束到对集体选择的价值肯定。",
      "pairs": [
        [
          "criss-cross",
          "weave across / 纵横交错"
        ],
        [
          "stand as a proof",
          "serve as evidence / 构成证据"
        ],
        [
          "insistence on",
          "persistence in / 坚持"
        ],
        [
          "unconventional routes",
          "non-standard paths / 非常规路线"
        ]
      ],
      "quiz": "介词 on 后面并列的两个动名词是什么？（forging … 与 embracing …）"
    }
  }
};
