/* 2015 年阅读 · 逐句手术台（docs/精读教练规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_LAB_2015 = window.KAOYAN_LAB_2015 || {};

window.KAOYAN_LAB_2015.reading1 = {
  "paragraphs": {
    "y2015-r1-p1": {
      "role": "P1 · 现象引入",
      "gist": "新研究推翻常识：人在家里比在职场压力更大。"
    },
    "y2015-r1-p2": {
      "role": "P2 · 数据佐证",
      "gist": "男女都是职场压力更低，只是男性报告在家更快乐，无子女者差异更明显。"
    },
    "y2015-r1-p3": {
      "role": "P3 · 原因剖析",
      "gist": "角色模糊让女性在家无法真正下班，家务还得补做。"
    },
    "y2015-r1-p4": {
      "role": "P4 · 职场机制",
      "gist": "职场规则干净：出力换钱，目标与回报都明确。"
    },
    "y2015-r1-p5": {
      "role": "P5 · 家庭机制",
      "gist": "家庭分工模糊、回报不足，还不能解雇家人。"
    },
    "y2015-r1-p6": {
      "role": "P6 · 结论收束",
      "gist": "任务无穷、同事难劝，结论顺理成章。"
    }
  },
  "sentences": {
    "y2015-r1-p1-s1": {
      "trim": "A new study suggests {that (contrary to most surveys) people are actually more stressed (at home) than (at work)}.",
      "trunk": "A new study suggests that …",
      "trunkZh": "一项新研究显示……（真正内容在 that 从句里）",
      "hidden": "宾语从句主干：people are more stressed at home than at work。",
      "translation": "一项新研究显示，与大多数调查的结论相反，人们实际上在家里比在工作时压力更大。",
      "verbRestore": "most surveys 是「调查」这一动作的名词化，还原即「以往多数调查所得出的结论」。",
      "grammar": [
        "主句：主语 A new study，谓语 suggests，后接 that 引导的宾语从句。",
        "宾语从句：主语 people，谓语 are，表语 more stressed，比较结构 more … than … 对比 at home 与 at work。",
        "插入状语：(contrary to most surveys) 为形容词性介词短语作状语，插在 that 与从句主语之间，表「与多数调查相反」。",
        "比较结构：than 后省略了 they are stressed，只剩 at work，避免重复。",
        "副词 actually：修饰整个从句判断，起纠正既有印象的作用。"
      ],
      "pitfall": "that 与 people 之间插入了 contrary to most surveys，很容易顺手把紧邻的 surveys 当成从句主语。读到 that 先跳到 people，先立起「people are more stressed」再回头补插入语。",
      "logic": "转折反差（contrary to）：与既有调查相反，作者以此引出新发现。",
      "pairs": [
        [
          "contrary to most surveys",
          "most previous surveys found the opposite / 与以往调查相反"
        ],
        [
          "is actually more stressed at home",
          "generated more stress than the workplace（C 项）"
        ],
        [
          "suggests",
          "found / indicates / 显示"
        ]
      ],
      "quiz": "that 从句的真正主语是谁？（people，不是紧挨着的 surveys）"
    },
    "y2015-r1-p1-s2": {
      "trim": "Researchers measured people’s cortisol, {which is stress marker}, {while they were at work} and {while they were at home} and found it higher (at {what is supposed to be a place of refuge}).",
      "trunk": "Researchers measured people’s cortisol and found it higher.",
      "trunkZh": "研究人员测量了人们的皮质醇，并发现它更高。",
      "hidden": "定语从句主干：which is stress marker；at 后名词性从句主干：what is a place of refuge（本应是避风港的地方）。",
      "translation": "研究人员测量了人们的皮质醇——一种压力标志物——分别在他们上班时和在家时测量，结果发现，在这个本应是避风港的地方，皮质醇水平反而更高。",
      "verbRestore": "measurement 一类的抽象说法在此已是动词 measured；place of refuge 可还原为「人们躲进去歇口气的地方」。",
      "grammar": [
        "主句：主语 Researchers，并列谓语 measured 与 found，found 的宾语 it（指 cortisol），宾语补足语 higher。",
        "定语从句：{which is stress marker} 修饰 cortisol，交代它是什么。",
        "时间状语从句：{while they were at work} 与 {while they were at home} 由 and 并列，修饰 measured。",
        "介词短语 + 名词性从句：(at {what is supposed to be a place of refuge}) 作 higher 的地点状语，what 从句作介词 at 的宾语。",
        "被动结构：is supposed to be 表「本应被视作」，暗含名不副实。"
      ],
      "pitfall": "两个 while 从句只修饰 measured，不修饰 found；found 的地点状语是句末 at what is supposed to be a place of refuge。别把 while they were at home 当成「发现于家中」的证据。",
      "logic": "对比（at work vs at home）叠加反差（supposed to be refuge 却更高）。",
      "pairs": [
        [
          "cortisol",
          "stress marker / 皮质醇（压力标志物）"
        ],
        [
          "place of refuge",
          "safe haven / 避风港"
        ],
        [
          "is supposed to be",
          "is expected to be / 本应是"
        ],
        [
          "found it higher",
          "discovered a higher level / 发现水平更高"
        ]
      ],
      "quiz": "found it higher 里的 it 指什么？（people’s cortisol）"
    },
    "y2015-r1-p2-s1": {
      "trim": "“[Further contradicting conventional wisdom], we found {that women as well as men have lower levels (of stress) (at work) than (at home)},” writes one (of the researchers), <Sarah Damaske>.",
      "trunk": "we found that … / writes one of the researchers.",
      "trunkZh": "我们发现……／其中一位研究员写道。",
      "hidden": "宾语从句主干：women as well as men have lower levels of stress at work than at home。",
      "translation": "“进一步与世俗看法相悖的是，我们发现无论女性还是男性，在职场时的压力水平都比在家时更低。”其中一位研究员萨拉·达马斯克写道。",
      "verbRestore": "conventional wisdom 是「人们普遍相信」的名词化，还原即「大家一向这么认为」。",
      "grammar": [
        "主句（引语）：主语 we，谓语 found，后接 that 宾语从句。",
        "非谓语：[Further contradicting conventional wisdom] 现在分词短语作状语，表伴随并追加一层反驳。",
        "宾语从句：主语 women as well as men，谓语 have，宾语 lower levels (of stress)，比较结构 at work than at home。",
        "as well as：连接 women 与 men，但谓语与前面的 women 保持一致，语义重心在前项。",
        "引述倒装：writes one of the researchers 谓语前置，主语在后，<Sarah Damaske> 为同位语。"
      ],
      "pitfall": "as well as 不同于 and，它不改变主谓一致，have 随 women；引述部分 writes one of the researchers 是倒装，主语在谓语之后，别当成 writes 没有主语。",
      "logic": "递进反驳（Further contradicting）：在上一发现之上再加一层反常识。",
      "pairs": [
        [
          "conventional wisdom",
          "common belief / 世俗看法"
        ],
        [
          "as well as",
          "in addition to / 以及"
        ],
        [
          "lower levels of stress at work than at home",
          "less stressed at work than at home（同义转述）"
        ]
      ],
      "quiz": "as well as men 出现时，从句谓语 have 与谁一致？（women，as well as 后的成分不影响主谓一致）"
    },
    "y2015-r1-p2-s2": {
      "trim": "(In fact) women even say {they feel better at work}, she notes, “It is men, not women, {who report [being happier at home than at work]}.”",
      "trunk": "women say they feel better at work. / It is men who report being happier.",
      "trunkZh": "女性说她们在职场感觉更好。／是男性报告自己更快乐。",
      "hidden": "宾语从句主干：they feel better at work；强调句主干：men report being happier at home。",
      "translation": "事实上，女性甚至说自己上班时感觉更好，她指出，“在家比上班更快乐的是男性，而非女性。”",
      "verbRestore": "report being happier 里 being 是系表结构的名词化，还原即「男性报告说自己是更快乐的」。",
      "grammar": [
        "主句一：(In fact) 状语；主语 women，副词 even 加强，谓语 say，后接省略 that 的宾语从句。",
        "宾语从句：they feel better at work，better 为比较级表语，比较对象隐含为 at home。",
        "插入主谓：she notes 交代引语出处，独立于前后引语。",
        "强调句：It is men, not women, who report …，强调主语 men；not women 为插入对比，删去后句子仍完整。",
        "非谓语：[being happier at home than at work] 动名词短语作 report 的宾语。"
      ],
      "pitfall": "It is men … who … 是强调句型，不是「它是男人」；not women 只是插入的对比成分，读时先跳过两个逗号，直接连 It is men who report。",
      "logic": "对比纠正（not women）：把「在家更快乐」的标签从女性移到男性。",
      "pairs": [
        [
          "feel better at work",
          "be happier at work / 在职场更舒服"
        ],
        [
          "report being happier",
          "say they are happier / 自称更快乐"
        ],
        [
          "not women",
          "rather than women / 而非女性"
        ],
        [
          "men … happier at home",
          "childless husbands（Q22 推理方向）"
        ]
      ],
      "quiz": "It is men, not women, who ... 属于什么句型？（强调句，强调主语 men）"
    },
    "y2015-r1-p2-s3": {
      "trim": "Another surprise is {that the findings hold true (for both those (with children) and without)}, but more so (for nonparents).",
      "trunk": "Another surprise is that …",
      "trunkZh": "另一个意外是……（内容在 that 从句中）",
      "hidden": "表语从句主干：the findings hold true for both those with children and without。",
      "translation": "另一个意外是，这一结论对有孩子和没孩子的人都成立，但在无子女者身上体现得更为明显。",
      "verbRestore": "surprise 是「令人意外」的名词化，还原即「还有一点让人意外」。",
      "grammar": [
        "主句：主语 Another surprise，系动词 is，表语为 that 引导的表语从句。",
        "表语从句：主语 the findings，谓语 hold true，状语 (for both those with children and without)。",
        "省略并列：and (those) without (children)，省略 those 与 children，靠 both … and … 撑起对称。",
        "补充状语：but more so (for nonparents)，so 代指 hold true，more 表程度更高。",
        "指示代词：those 指「那些人」，由 with children / without 后置限定。"
      ],
      "pitfall": "and without 后面省略了 those 与 children，必须补成 and those without children 才通；more so 的 so 是代动词，代指 hold true，不是「所以」。",
      "logic": "转折递进（but more so）：结论普遍成立，但在无子女者身上更突出。",
      "pairs": [
        [
          "hold true",
          "remain valid / 依然成立"
        ],
        [
          "nonparents",
          "childless people（Q22 的 childless）"
        ],
        [
          "more so",
          "to a greater degree / 更是如此"
        ],
        [
          "those … without",
          "those without children / 没有孩子的人"
        ]
      ],
      "quiz": "more so 中的 so 代指什么？（hold true，即「这一结论成立」）"
    },
    "y2015-r1-p2-s4": {
      "trim": "This is {why people {who work outside the home} have better health}.",
      "trunk": "This is why …",
      "trunkZh": "这就是为什么……（原因内容在 why 从句里）",
      "hidden": "表语从句主干：people have better health；定语从句主干：who work outside the home。",
      "translation": "这就是为什么在外工作的人身体状况更好。",
      "verbRestore": "better health 是「更健康」的名词化，还原即「身体更健康」。",
      "grammar": [
        "主句：主语 This，系动词 is，表语为 why 引导的从句。",
        "表语从句：主语 people，谓语 have，宾语 better health，{why …} 说明「为什么」。",
        "定语从句：{who work outside the home} 修饰 people，把主谓 have 隔开。",
        "比较级 better：隐含参照为「不外出的在家者」。",
        "指代：This 回指上文「职场压力更低」这一发现。"
      ],
      "pitfall": "why 从句在此是表语从句而非疑问句；people 与 have 之间插了 who 从句，读时跨过定语直接连 people have。",
      "logic": "因果（This is why）：承接上文，把「职场压力低」接到「健康更好」。",
      "pairs": [
        [
          "work outside the home",
          "have a job outside / 外出工作"
        ],
        [
          "better health",
          "healthier / 更健康"
        ],
        [
          "This is why",
          "that explains why / 这就是原因"
        ]
      ],
      "quiz": "who work outside the home 修饰哪个词？（people）"
    },
    "y2015-r1-p3-s1": {
      "trim": "{What the study doesn’t measure} is {whether people are still doing work {when they’re at home}}, {whether it is household work or work [brought home (from the office)]}.",
      "trunk": "What the study doesn’t measure is whether …",
      "trunkZh": "这项研究没有测量的是，是否……",
      "hidden": "主语从句主干：the study doesn’t measure (what)；表语从句一主干：people are still doing work；表语从句二主干：it is household work or work。",
      "translation": "这项研究没有测量的是：人们在家时是否仍在工作，以及这工作是家务，还是从办公室带回家的工作。",
      "verbRestore": "measurement 为「测量」的名词化；此处直接用 doesn’t measure，即「研究没有去测」。",
      "grammar": [
        "主句：主语为 what 引导的主语从句 {What the study doesn’t measure}，系动词 is，后接两个 whether 表语从句。",
        "主语从句：what 作 measure 的宾语，the study 为主语，谓语 doesn’t measure。",
        "表语从句一：whether people are still doing work …，内含时间状语从句 {when they’re at home}。",
        "表语从句二：whether it is household work or work …，or 并列两类工作。",
        "非谓语：[brought home (from the office)] 过去分词短语后置修饰 work。"
      ],
      "pitfall": "句首 what 从句整体作主语，别把 study 当主句主语；两个 whether 是并列表语，不是宾语，第二个 whether 前省略了 and。",
      "logic": "留白限定（doesn’t measure）：点出研究未覆盖的变量，为下文的解释埋伏笔。",
      "pairs": [
        [
          "doesn’t measure",
          "fails to examine / 未测量"
        ],
        [
          "still doing work",
          "continue working / 仍在工作"
        ],
        [
          "work brought home",
          "work taken home / 带回家的工作"
        ]
      ],
      "quiz": "句首 What the study doesn’t measure 在句中作什么成分？（主语从句，全句主语）"
    },
    "y2015-r1-p3-s2": {
      "trim": "(For many men), the end (of the workday) is a time [to kick back].",
      "trunk": "The end is a time.",
      "trunkZh": "（工作日的）终点是一个时刻。（下班后是用来放松的）",
      "hidden": "无从句；[to kick back] 后置修饰 time。",
      "translation": "对许多男性而言，一天工作的结束就是一个放松歇着的时刻。",
      "verbRestore": "the end of the workday 是「工作日结束」的名词化，还原即「一天的工作收了尾」。",
      "grammar": [
        "主句：主语 the end (of the workday)，系动词 is，表语 a time。",
        "介词短语：(For many men) 作状语，限定对象；(of the workday) 后置修饰 the end。",
        "非谓语：[to kick back] 不定式作后置定语，修饰 time，说明「什么样的时刻」。",
        "主谓分离：主语 the end 与 is 之间被 of 短语隔开一个词的位置。"
      ],
      "pitfall": "to kick back 修饰 time 作定语，不是目的状语；For many men 只是限定对象，本句并不是对所有人的判断。",
      "logic": "限定对象（For many men）：只对多数男性成立，为下文女性的对照铺垫。",
      "pairs": [
        [
          "the end of the workday",
          "the time work finishes / 下班时间"
        ],
        [
          "kick back",
          "relax / 放松歇着"
        ],
        [
          "a time to",
          "a moment for / 一个……的时刻"
        ]
      ],
      "quiz": "to kick back 修饰哪个词？（time，作后置定语）"
    },
    "y2015-r1-p3-s3": {
      "trim": "(For women {who stay home}), they never get [to leave the office].",
      "trunk": "they never get to leave the office.",
      "trunkZh": "她们始终无法离开办公室。",
      "hidden": "定语从句主干：who stay home。",
      "translation": "而对全职在家的女性来说，她们永远无法真正离开「办公室」。",
      "verbRestore": "office 在此是「工作状态」的转喻，并非实指某间办公室。",
      "grammar": [
        "主句：主语 they（指 stay-home women），谓语 get，宾语 [to leave the office]，never 否定频率。",
        "介词短语：(For women …) 作状语，限定对象。",
        "定语从句：{who stay home} 修饰 women。",
        "固定结构：get to do 表「有机会、得以做」，never get to 即「始终无法」。"
      ],
      "pitfall": "For women who stay home 与主语 they 指同一群体（外位同位），不要以为句中有两拨人；never get to 是「始终不能」，不是「从未得到」。",
      "logic": "对比铺垫：与上句能放松的男性形成对照。",
      "pairs": [
        [
          "stay home",
          "not work outside / 全职在家"
        ],
        [
          "never get to",
          "are never able to / 始终不能"
        ],
        [
          "leave the office",
          "get away from work / 脱离工作"
        ]
      ],
      "quiz": "never get to 中的 get to 是什么意思？（有机会、得以）"
    },
    "y2015-r1-p3-s4": {
      "trim": "And (for women {who work outside the home}), they often are playing catch-up-with-household tasks.",
      "trunk": "they are playing catch-up-with-household tasks.",
      "trunkZh": "她们在忙着补做家务。",
      "hidden": "定语从句主干：who work outside the home。",
      "translation": "而对于在外工作的女性，她们常常是在补做落下的家务。",
      "verbRestore": "catch-up 是「追赶、补上」的名词化，还原即「把落下的活赶紧补回来」。",
      "grammar": [
        "主句：主语 they，谓语 are playing，宾语 catch-up-with-household tasks，often 表频率。",
        "介词短语：(for women …) 作状语，限定对象。",
        "定语从句：{who work outside the home} 修饰 women。",
        "And：承接上句，与全职主妇并列列举。",
        "复合定语：catch-up-with-household 为连字符复合修饰语，整体修饰 tasks。"
      ],
      "pitfall": "catch-up-with-household tasks 是一个整体宾语，playing 后面没有两个动作；不要拆成 play 与 catch 两个动词。",
      "logic": "并列递进（And）：与全职主妇并列，说明职场女性回家同样不得闲。",
      "pairs": [
        [
          "work outside the home",
          "have a job outside / 外出工作"
        ],
        [
          "playing catch-up",
          "trying to make up for / 追赶补做"
        ],
        [
          "household tasks",
          "housework / 家务"
        ]
      ],
      "quiz": "playing catch-up-with-household tasks 整体是什么意思？（忙着补做落下的家务）"
    },
    "y2015-r1-p3-s5": {
      "trim": "(With the blurring (of roles), and the fact {that the home front lags well behind the workplace (in making adjustments) (for working women)}), it’s not surprising {that women are more stressed at home}.",
      "trunk": "it’s not surprising that …",
      "trunkZh": "这并不令人意外：……",
      "hidden": "同位语从句主干：the home front lags well behind the workplace；真正主语从句主干：women are more stressed at home。",
      "translation": "由于角色日益模糊，也由于家庭这一端在为职场女性作出调整方面远远落后于职场，女性在家压力更大并不令人意外。",
      "verbRestore": "the blurring of roles 是「角色变模糊」的名词化，还原即「工作与家庭的角色界限越来越不清楚」。",
      "grammar": [
        "主句：形式主语 it，系动词 is，表语 not surprising，真正主语是句末 that 从句。",
        "原因状语：(With the blurring …, and the fact …) 介词短语，内含两个并列宾语。",
        "同位语从句：{that the home front lags well behind the workplace …} 说明 the fact 的具体内容。",
        "非谓语：[making adjustments] 动名词作 in 的宾语；(for working women) 修饰 adjustments。",
        "比较结构：lags well behind 中 well 加强差距。"
      ],
      "pitfall": "With 后面并列的是 the blurring 与 the fact 两个宾语，that 从句只解释 the fact，不解释 blurring；主句的真正主语在句末，it 只是形式主语。",
      "logic": "因果（With …）：角色模糊 + 家庭端滞后 → 女性在家更紧张。",
      "pairs": [
        [
          "blurring of roles",
          "both bread winners and housewives（Q23 的转述）"
        ],
        [
          "lags well behind",
          "falls far behind / 远远落后"
        ],
        [
          "not surprising",
          "predictable / 不足为奇"
        ],
        [
          "making adjustments",
          "adapting / 作出调整"
        ]
      ],
      "quiz": "句首 it 指代什么？（句末 that women are more stressed at home 这个真正主语）"
    },
    "y2015-r1-p4-s1": {
      "trim": "But it’s not just a gender thing.",
      "trunk": "it’s not just a gender thing.",
      "trunkZh": "这不仅仅是性别问题。",
      "hidden": "",
      "translation": "但这不仅仅是性别问题。",
      "verbRestore": "a gender thing 是「性别因素」的笼统名词化，还原即「把原因归到性别上」。",
      "grammar": [
        "主句：主语 it，系动词 is，表语 a gender thing。",
        "部分否定：not just 限定范围，意为「不只是」，并非全部否定。",
        "指代：it 回指上段「女性在家压力更大」这一现象。",
        "转折：But 承接上段，开启新的解释层次。"
      ],
      "pitfall": "not just 是部分否定「不只是」，漏掉 just 就会读成全盘否定「这不是性别问题」，方向正好反过来。",
      "logic": "转折 + 部分否定（But / not just）：从性别因素转向更普遍的原因。",
      "pairs": [
        [
          "not just",
          "more than / 不只是"
        ],
        [
          "a gender thing",
          "a matter of gender / 性别问题"
        ],
        [
          "But",
          "however / 然而"
        ]
      ],
      "quiz": "not just 表示全部否定还是部分否定？（部分否定：不只是）"
    },
    "y2015-r1-p4-s2": {
      "trim": "(At work), people pretty much know {what they’re supposed to be doing}: [working], [making money], [doing the tasks] {they have to do} (in order to draw an income).",
      "trunk": "people know what …",
      "trunkZh": "人们清楚自己该做什么。",
      "hidden": "宾语从句主干：they’re supposed to be doing what；定语从句主干：they have to do the tasks。",
      "translation": "在职场，人们基本清楚自己该做什么：干活、挣钱、完成那些为了拿到收入而必须做的任务。",
      "verbRestore": "draw an income 是「领取收入」的动作化表达；income 本身是「挣进来」的名词化。",
      "grammar": [
        "主句：主语 people，状语 (At work)，谓语 know，宾语为 what 从句。",
        "宾语从句：{what they’re supposed to be doing}，what 作 doing 的宾语，用陈述语序。",
        "冒号列举：[working]、[making money]、[doing the tasks] 三个动名词短语并列，解释 what 的具体内容。",
        "定语从句：{they have to do} 修饰 the tasks，省略关系词 that。",
        "目的状语：(in order to draw an income) 不定式表目的。"
      ],
      "pitfall": "冒号后三个 -ing 是并列举例，不是与 know 并列的谓语；they have to do 是省略 that 的定语从句，别误当成新的主谓。",
      "logic": "举例说明（冒号）：职场规则清晰，为下文家庭「无清晰规则」作对照。",
      "pairs": [
        [
          "pretty much",
          "more or less / 基本上"
        ],
        [
          "be supposed to",
          "be expected to / 应该"
        ],
        [
          "draw an income",
          "earn money / 挣得收入"
        ],
        [
          "tasks they have to do",
          "required tasks / 必须做的任务"
        ]
      ],
      "quiz": "they have to do 修饰什么？（the tasks，省略 that 的定语从句）"
    },
    "y2015-r1-p4-s3": {
      "trim": "The bargain is very pure: Employee puts in hours (of physical or mental labor) and employee draws out life-sustaining moola.",
      "trunk": "The bargain is very pure. / Employee puts in hours and draws out moola.",
      "trunkZh": "这笔交易很纯粹：员工投入工时，取出养命的钱。",
      "hidden": "",
      "translation": "这笔交易非常纯粹：员工投入数小时的体力或脑力劳动，再取出维持生活的钞票。",
      "verbRestore": "the bargain 是「讨价还价后达成的交换」的名词化，还原即「双方各出一物、各取所需」。",
      "grammar": [
        "主句一：主语 The bargain，系动词 is，表语 pure，very 加强程度。",
        "冒号后并列句：主语 Employee，谓语 puts in，宾语 hours (of physical or mental labor)。",
        "并列谓语：and 连接 puts in 与 draws out，两个动作同属 employee。",
        "介词短语：(of physical or mental labor) 修饰 hours，说明劳动类型。",
        "复合形容词：life-sustaining 作定语修饰 moola。"
      ],
      "pitfall": "puts in 与 draws out 是一对方向相反的动词（投入／取出），是全句的语义骨架；moola 是口语「钱」，靠与 labor 的交换关系才能定意。",
      "logic": "对举（puts in … draws out …）：投入劳动、换回金钱，规则干净利落。",
      "pairs": [
        [
          "bargain",
          "deal / 交易"
        ],
        [
          "puts in",
          "invests / 投入"
        ],
        [
          "draws out",
          "takes out / 取出"
        ],
        [
          "moola",
          "earnings（Q24 正确项 C）"
        ]
      ],
      "quiz": "moola 在句中指什么？（钱、收入，由 draws out 与 labor 的交换关系判断）"
    },
    "y2015-r1-p5-s1": {
      "trim": "(On the home front), however, people have no such clarity.",
      "trunk": "people have no such clarity.",
      "trunkZh": "人们没有这样的清晰。",
      "hidden": "",
      "translation": "然而在家庭这一边，人们却没有这种清晰。",
      "verbRestore": "clarity 是「清楚明白」的名词化，还原即「像职场那样清楚知道该做什么」。",
      "grammar": [
        "主句：主语 people，谓语 have，宾语 no such clarity。",
        "介词短语：(On the home front) 作范围状语，与上句 At work 对照。",
        "逻辑副词：however 插入主语前，表转折。",
        "回指限定：such 回指上句「职场规则清楚」那种清晰。"
      ],
      "pitfall": "such 是回指词，必须回到上句「职场规则清楚」才读得通；however 夹在状语与主语之间，不影响主谓。",
      "logic": "转折（however）：职场清楚 ↔ 家庭模糊。",
      "pairs": [
        [
          "the home front",
          "home / 家庭这一边"
        ],
        [
          "no such clarity",
          "not so clear / 没有这种清晰"
        ],
        [
          "however",
          "by contrast / 然而"
        ]
      ],
      "quiz": "such 指代什么？（上文职场那种「清楚知道该做什么」的清晰）"
    },
    "y2015-r1-p5-s2": {
      "trim": "Rare is the household {in which the division (of labor) is so clinically and methodically laid out}.",
      "trunk": "Rare is the household.",
      "trunkZh": "这样的家庭很罕见。",
      "hidden": "定语从句主干：the division of labor is laid out。",
      "translation": "很少有哪个家庭能把劳动分工安排得如此精确、如此有条理。",
      "verbRestore": "the division of labor 是「把活分开」的名词化，还原即「谁干什么，被一条条分开」。",
      "grammar": [
        "主句：表语 Rare 前置构成倒装，主语 the household，系动词 is。",
        "定语从句：{in which the division of labor is … laid out} 修饰 household。",
        "介词短语：(of labor) 修饰 the division。",
        "被动结构：is laid out 表「被安排、被铺开」。",
        "副词并列：clinically and methodically 修饰 laid out，表精确与有条理。"
      ],
      "pitfall": "Rare is the household 是倒装，正常语序为 The household is rare；in which 引出定语从句，别把 in which 当疑问。",
      "logic": "强调罕见（Rare 前置）：家庭分工极少像职场那样清清楚楚。",
      "pairs": [
        [
          "rare",
          "uncommon / 罕见"
        ],
        [
          "division of labor",
          "work split / 劳动分工"
        ],
        [
          "laid out",
          "arranged / 安排"
        ],
        [
          "Rare … laid out",
          "division of labor at home is seldom clear-cut（Q25 正确项 D）"
        ]
      ],
      "quiz": "Rare is the household 的正常语序是什么？（The household is rare）"
    },
    "y2015-r1-p5-s3": {
      "trim": "There are a lot (of tasks) [to be done], there are inadequate rewards (for most of them).",
      "trunk": "There are a lot of tasks; there are inadequate rewards.",
      "trunkZh": "有很多任务要做；回报却不足。",
      "hidden": "",
      "translation": "有大量任务要做，而其中大多数任务的回报都不足。",
      "verbRestore": "rewards 是「回报」的名词化，与 tasks 形成「付出—回报」的对价关系。",
      "grammar": [
        "并列句一：There be 句型，主语 a lot of tasks，[to be done] 不定式被动作后置定语。",
        "并列句二：There be 句型，主语 inadequate rewards，状语 (for most of them)。",
        "指代：them 回指 tasks。",
        "连接方式：两个分句以逗号并置，无语形连词，靠语义形成对比。"
      ],
      "pitfall": "两个 There be 分句之间没有连词，是并列对比而非因果；to be done 是不定式被动，修饰 tasks，不是句子谓语。",
      "logic": "对比（任务多 ↔ 回报少）：家庭付出与回报严重不对等。",
      "pairs": [
        [
          "a lot of tasks",
          "many chores / 大量任务"
        ],
        [
          "to be done",
          "that need doing / 待完成"
        ],
        [
          "inadequate rewards",
          "insufficient payback / 回报不足"
        ],
        [
          "most of them",
          "the majority of the tasks / 其中大多数"
        ]
      ],
      "quiz": "to be done 修饰什么？（tasks，表「待完成」）"
    },
    "y2015-r1-p5-s4": {
      "trim": "Your home colleagues—<your family>—have no clear rewards (for their labor); they need [to be talked into it], or {if they’re teenagers}, [threatened (with complete removal) (of all electronic devices)].",
      "trunk": "colleagues have no clear rewards; they need to be talked into it, or threatened.",
      "trunkZh": "你的「家庭同事」没有明确报酬；他们需要被劝说，或被威胁。",
      "hidden": "条件状语从句主干：they’re teenagers。",
      "translation": "你的家庭同事——也就是你的家人——劳动没有明确报酬；你得劝说他们去做，如果他们是青少年，还得威胁把他们的所有电子设备全部没收。",
      "verbRestore": "removal of devices 是「没收设备」的名词化，还原即「把设备全部拿走」。",
      "grammar": [
        "主句一：主语 Your home colleagues，同位语 <your family> 破折号引出，谓语 have，宾语 no clear rewards。",
        "介词短语：(for their labor) 修饰 rewards。",
        "分号后主句二：主语 they，谓语 need，宾语为并列的 [to be talked into it] 与 [threatened …]。",
        "条件状语从句：{if they’re teenagers} 插在 or 之后，只限定 threatened 这一半。",
        "非谓语：to be talked into it 不定式被动；threatened with … 过去分词，与前面共用 need to be。"
      ],
      "pitfall": "or 后的 threatened 与 to be talked into it 并列，共用 need to be；if they’re teenagers 只限定后半句，不能管到「劝说」那一半。",
      "logic": "条件分化（if teenagers）：成人靠劝、青少年靠威胁，凸显家务动员之难。",
      "pairs": [
        [
          "home colleagues",
          "family members / 家人（戏称同事）"
        ],
        [
          "talked into",
          "persuaded to do / 被说服去做"
        ],
        [
          "threatened with",
          "warned with / 被以……相威胁"
        ],
        [
          "removal of devices",
          "taking away devices / 没收设备"
        ]
      ],
      "quiz": "threatened 与前面哪个成分并列？（to be talked into it，二者共用 need to be）"
    },
    "y2015-r1-p5-s5": {
      "trim": "Plus, they’re your family.",
      "trunk": "they’re your family.",
      "trunkZh": "他们是你的家人。",
      "hidden": "",
      "translation": "再说，他们可是你的家人。",
      "verbRestore": "family 在此是「被血缘绑在一起的一群人」的名词化，暗含义务不可推卸。",
      "grammar": [
        "主句：主语 they，系动词 are，表语 your family。",
        "逻辑副词：Plus 为口语用法，表「再说、此外」，引出一条追加理由。",
        "指代：they 回指上句的家人（home colleagues）。",
        "语气：独立短句收尾，短促而带调侃。"
      ],
      "pitfall": "Plus 在这里不是介词「加上」，而是口语「再说」，作用是追加一条理由，不能按数学加法理解。",
      "logic": "递进（Plus）：在「没有回报」之外，再加「还是自家人」这一层。",
      "pairs": [
        [
          "Plus",
          "besides / 再说"
        ],
        [
          "your family",
          "your own kin / 自家人"
        ]
      ],
      "quiz": "Plus 在这里是什么意思？（再说、此外，引出追加理由）"
    },
    "y2015-r1-p5-s6": {
      "trim": "You cannot fire your family.",
      "trunk": "You cannot fire your family.",
      "trunkZh": "你不能解雇你的家人。",
      "hidden": "",
      "translation": "你没法把家人解雇掉。",
      "verbRestore": "fire 由「点火」转为「解雇」，是把人「请出去」的动作化转义。",
      "grammar": [
        "主句：主语 You，情态动词 cannot + 实义动词 fire，宾语 your family。",
        "熟词生义：fire 在职场语境中为「解雇」。",
        "否定情态：cannot 表「做不到／不允许」，语气强于 don’t。",
        "呼应结构：与上段职场可解雇、可换人形成对照。"
      ],
      "pitfall": "fire 不是「点火、开火」，在职场比喻里是「解雇」；cannot 表客观不可能，不只是「不去做」。",
      "logic": "对比收束（cannot fire）：职场能辞退，家庭不能，点出根本差别。",
      "pairs": [
        [
          "fire",
          "dismiss / lay off / 解雇"
        ],
        [
          "cannot",
          "are unable to / 不能"
        ],
        [
          "your family",
          "your relatives / 家人"
        ]
      ],
      "quiz": "fire 在这里是什么意思？（解雇）"
    },
    "y2015-r1-p5-s7": {
      "trim": "You never really get [to go home (from home)].",
      "trunk": "You never get to go home.",
      "trunkZh": "你始终无法回家。",
      "hidden": "",
      "translation": "你永远没法真正从「家」回到「家」。",
      "verbRestore": "go home from home 把「下班回家」的动作名词化对照，还原即「从家里下班、退到能休息的地方」。",
      "grammar": [
        "主句：主语 You，谓语 get，宾语 [to go home]，never 否定频率，really 加强语气。",
        "非谓语：[to go home] 不定式作 get 的宾语，构成 get to do 结构。",
        "介词短语：(from home) 修饰 go，表来源。",
        "修辞：home … from home 同词回环，强调无处可退。"
      ],
      "pitfall": "never really get to 是「始终无法真正」，不是「从未得到」；home from home 不是笔误，而是同词回环的修辞，指「从家里下班」。",
      "logic": "回环强调（home … from home）：家庭无法成为真正的休息地。",
      "pairs": [
        [
          "get to",
          "be able to / 得以"
        ],
        [
          "go home from home",
          "leave work at home behind / 从家里「下班」"
        ],
        [
          "never really",
          "not truly / 始终未能真正"
        ]
      ],
      "quiz": "from home 与前面的 home 构成什么效果？（同词回环，强调无处可退）"
    },
    "y2015-r1-p6-s1": {
      "trim": "So it’s not surprising {that people are more stressed at home}.",
      "trunk": "it’s not surprising that …",
      "trunkZh": "这并不奇怪：……",
      "hidden": "主语从句主干：people are more stressed at home。",
      "translation": "所以，人们在家压力更大并不奇怪。",
      "verbRestore": "not surprising 是「不感到意外」的形容词化，还原即「没人会觉得意外」。",
      "grammar": [
        "主句：形式主语 it，系动词 is，表语 not surprising。",
        "主语从句：{that people are more stressed at home} 为真正主语。",
        "因果承接：So 引出由前文论证推出的结论。",
        "比较级 more stressed：与 at work 隐含对比。"
      ],
      "pitfall": "it 是形式主语，真正主语在后面 that 从句；So 是因果收束，不是「所以我认为」这种主观表态。",
      "logic": "因果收束（So）：把前文原因汇总成结论。",
      "pairs": [
        [
          "not surprising",
          "predictable / 意料之中"
        ],
        [
          "more stressed at home",
          "home causes more stress / 家里压力更大"
        ]
      ],
      "quiz": "句首 it 指代什么？（that people are more stressed at home 这个从句）"
    },
    "y2015-r1-p6-s2": {
      "trim": "{Not only are the tasks apparently infinite}, the co-workers are much harder [to motivate].",
      "trunk": "the tasks are infinite; the co-workers are harder to motivate.",
      "trunkZh": "任务无穷无尽；「同事」更难被激励。",
      "hidden": "",
      "translation": "不仅任务看上去无穷无尽，这些「同事」也难激励得多。",
      "verbRestore": "motivate 是「给动力」的动词化，此处为被动不定式，还原即「你得想办法把干劲送进他们心里」。",
      "grammar": [
        "倒装分句：Not only 置于句首引起部分倒装，are 提前，主语 the tasks。",
        "表语：apparently infinite 说明任务「看似无穷」。",
        "第二分句：主语 the co-workers，系动词 are，表语 harder，[to motivate] 不定式补足。",
        "省略：Not only … (but) … 结构中，后半句省略 but。",
        "被动含义：to motivate 的逻辑宾语是 the co-workers，即「被激励」。"
      ],
      "pitfall": "Not only 置句首要倒装（are the tasks），不能按陈述语序读；to motivate 表面主动，实际含被动义「被激励」。",
      "logic": "递进（Not only）：任务多之上再加「人难激励」，双重困难收尾。",
      "pairs": [
        [
          "apparently infinite",
          "seemingly endless / 看似无穷"
        ],
        [
          "harder to motivate",
          "more difficult to inspire / 更难激励"
        ],
        [
          "co-workers",
          "family members / 家人（此处戏称同事）"
        ]
      ],
      "quiz": "Not only are the tasks ... 为什么要倒装？（Not only 置于句首，引起部分倒装）"
    }
  }
};

window.KAOYAN_LAB_2015.reading2 = {
  "paragraphs": {
    "y2015-r2-p1": {
      "role": "P1 · 现象与悖论",
      "gist": "研究长期显示第一代大学生成绩更低、辍学率更高，高校却仍力推扩招，结果招进来又任其失败，反而把阶层成就差距越拉越大。"
    },
    "y2015-r2-p2": {
      "role": "P2 · 转折：有解",
      "gist": "论文其实乐观：一个一小时、近乎零成本的项目就能缩小六成三的成就差距。"
    },
    "y2015-r2-p3": {
      "role": "P3 · 样本与界定",
      "gist": "样本只有一所不具名私立大学的 147 名学生，并以父母有无四年制学历界定「第一代」。"
    },
    "y2015-r2-p4": {
      "role": "P4 · 论点与依据",
      "gist": "论文主张小干预可有大效果，因为第一代学生最缺的不是潜力，而是应对校园实务的实用知识。"
    },
    "y2015-r2-p5": {
      "role": "P5 · 归因",
      "gist": "学生难以融入中产校园文化，而高校讳谈阶层作用，使他们既看不清失败原因，也看不到进步路径。"
    }
  },
  "sentences": {
    "y2015-r2-p1-s1": {
      "trim": "(For years), studies have found {that first-generation college students—<those {who do not have a parent (with a college degree)}>—lag other students (on a range of education achievement factors)}.",
      "trunk": "**studies have found** that …",
      "trunkZh": "多年来的研究已经发现……（发现的内容是后面整个宾语从句）。",
      "hidden": "宾语从句主干：first-generation college students lag other students（第一代大学生在一系列教育成就指标上落后于其他学生）。",
      "translation": "多年来，研究不断发现，第一代大学生——即父母没有大学学历的学生——在一系列教育成就指标上都落后于其他学生。",
      "verbRestore": "education achievement factors 是名词化的「教育成就指标」，还原为「学生在学业上取得的成果」；first-generation college students 还原为「家里第一个上大学的人」。",
      "grammar": [
        "主句：主语 studies，谓语 have found，后接 that 引导的宾语从句；(For years) 作时间状语修饰 have found。",
        "宾语从句：主语 first-generation college students，谓语 lag，宾语 other students；lag 此处是及物动词「落后于」，不是名词「滞后」。",
        "同位语：<those who …> 用一对破折号插入，解释第一代大学生具体指谁。",
        "定语从句：{who do not have a parent with a college degree} 修饰 those；(with a college degree) 后置修饰 parent，限定的正是「家长」的学历。",
        "介词短语：(on a range of education achievement factors) 说明落后发生在哪些维度，不是全面落后。",
        "时态：have found 用现在完成，强调这是多年累积、反复验证的结论。"
      ],
      "pitfall": "主语 students 与谓语 lag 之间被「两个破折号 + who 从句」隔开十余词，lag 不是 have found 的并列谓语；读时跨过破折号，把 students 与 lag 直接接上。",
      "logic": "铺垫（For years）：先立起「落后」的既有共识，为下句 But 的转折蓄势。",
      "pairs": [
        [
          "first-generation college students",
          "students whose parents lack a college degree / 父母无大学学历的学生"
        ],
        [
          "lag other students",
          "fall behind other students / 落后于其他学生"
        ],
        [
          "a range of education achievement factors",
          "various measures of academic achievement / 多项学业成就指标"
        ]
      ],
      "quiz": "lag 的主语是谁？（first-generation college students，不是 studies）"
    },
    "y2015-r2-p1-s2": {
      "trim": "Their grades are lower {and their dropout rates are higher}.",
      "trunk": "**Their grades are lower** and **their dropout rates are higher**.",
      "trunkZh": "他们的成绩更低，辍学率更高。",
      "hidden": "两个分句都是主句级（{} 只标出并列的第二分句，非从句）；两个比较级后各省略 than those of other students。",
      "translation": "他们的成绩更低，辍学率也更高。",
      "verbRestore": "dropout rates 是名词化的「辍学率」，还原为「学生中途走出校门」；grades 还原为「学生拿到的分数」。",
      "grammar": [
        "主句一：主语 Their grades，系动词 are，表语 lower（形容词比较级）。",
        "主句二：and 并列，主语 their dropout rates，系动词 are，表语 higher。",
        "比较结构：lower / higher 都是隐性比较，基准承接上句的 other students，句内省略 than those of other students。",
        "指代：Their 回指上句的 first-generation college students，两处 their 同指一群人。",
        "时态：一般现在时，陈述长期存在的统计事实，不是某次调查的瞬时结果。"
      ],
      "pitfall": "lower / higher 后面没有 than，比较基准藏在上句的 other students 里；补全成 lower than those of other students 才读得通，且比的是「成绩」与「辍学率」，不是学生本人。",
      "logic": "并列递进（and）：两个指标同向恶化，加重上句「落后」的结论。",
      "pairs": [
        [
          "grades are lower",
          "poorer academic performance / 学业成绩更差"
        ],
        [
          "dropout rates are higher",
          "more likely to drop out / 更容易中途退学"
        ],
        [
          "dropout",
          "quitting school before finishing / 未读完就离校"
        ]
      ],
      "quiz": "lower 和 higher 的比较基准分别是什么？（其他学生的成绩、其他学生的辍学率）"
    },
    "y2015-r2-p1-s3": {
      "trim": "But {since such students are most likely [to advance economically] {if they succeed (in higher education)}}, colleges and universities have pushed (for decades) [to recruit more (of them)].",
      "trunk": "**colleges and universities have pushed** … to recruit more of them.",
      "trunkZh": "高校几十年来一直在力推多招这类学生。",
      "hidden": "原因从句主干：such students are most likely to advance economically；内嵌条件从句主干：they succeed in higher education。",
      "translation": "但由于这类学生一旦在高等教育中取得成功，就最有可能实现经济上的跃升，高校几十年来一直在力推多招收这类学生。",
      "verbRestore": "advance economically 还原为「经济地位往上走」；push to recruit 还原为「使劲去争取名额」，不是物理上的「推」。",
      "grammar": [
        "主句：主语 colleges and universities，谓语 have pushed，后接不定式 [to recruit more of them] 作目的状语。",
        "原因状语从句：{since such students are most likely to advance economically …} 说明高校为何力推招生；since 在此是「因为」，不是「自从」。",
        "条件状语从句：{if they succeed in higher education} 嵌在 since 从句内部，限定「经济跃升」成立的前提。",
        "非谓语：[to advance economically] 是 be likely to do 结构中的不定式；[to recruit more of them] 作目的状语。",
        "介词短语：(for decades) 修饰 have pushed，说明持续时间；(in higher education) 限定 succeed 的场域；(of them) 修饰 more，指这类学生。",
        "时态：have pushed + for decades 用现在完成，强调力推持续至今。"
      ],
      "pitfall": "since 紧跟 such students 容易读成「自从」，但主句用现在完成 have pushed，且 since 从句讲的是原因，必须读成「因为」；另外 if 从句嵌在 since 从句内部，它不是主句的条件。",
      "logic": "因果（since）＋ 条件（if）：给出高校扩招第一代学生的动机与前提。",
      "pairs": [
        [
          "be most likely to",
          "be most probable to / 最有可能"
        ],
        [
          "advance economically",
          "move up the economic ladder / 经济地位上升"
        ],
        [
          "push to recruit more",
          "make efforts to enroll more / 力推多招"
        ],
        [
          "succeed in higher education",
          "do well in college / 在大学里读出名堂"
        ]
      ],
      "quiz": "since 在这里是什么意思？（因为，表原因；不能译成「自从」）"
    },
    "y2015-r2-p1-s4": {
      "trim": "This has created “a paradox” {in that [recruiting first-generation students, but then watching many (of them) fail], means {that higher education has “continued to reproduce and widen, rather than close” an achievement gap [based (on social class)]}}, (according to the depressing beginning) (of a paper) [forthcoming (in the journal Psychological Science)].",
      "trunk": "**This has created “a paradox”** …",
      "trunkZh": "这就造成了一个「悖论」……（悖论的内容由 in that 从句展开）。",
      "hidden": "in that 从句主干：recruiting … but then watching … fail means that …；means 的宾语从句主干：higher education has continued to reproduce and widen … an achievement gap。",
      "translation": "这就造成了一个「悖论」：招收第一代大学生，随后却眼看他们中许多人失败，这意味着高等教育「继续复制并扩大、而非缩小」基于社会阶层的成就差距——这是即将发表在《心理科学》期刊上的一篇论文令人沮丧的开篇所言。",
      "verbRestore": "reproduce and widen 是两个动作并列，方向一致：把差距做大的那一边；the depressing beginning of a paper 还原为「一篇论文的开头读来令人沮丧」。",
      "grammar": [
        "主句：主语 This，谓语 has created，宾语 “a paradox”。",
        "原因/解释从句：{in that …} 是固定搭配 in that = 在于、因为，用来说明「悖论」到底是什么。",
        "从句内主语：两个动名词短语并列 [recruiting …] but [watching … fail]，共同作 means 的主语。",
        "宾语从句：{that higher education has continued to reproduce and widen, rather than close an achievement gap …} 作 means 的宾语。",
        "非谓语：[based on social class] 过去分词短语后置修饰 gap；[forthcoming in the journal Psychological Science] 修饰 paper。",
        "介词短语：(according to the depressing beginning of a paper) 是整句的信息来源状语，被后置到句尾。"
      ],
      "pitfall": "in that 不是「在……里面」，而是「在于、因为」；主语是两个动名词并列，谓语 means 拖到第三个逗号之后才出现。先锁定 means，再回头把 recruiting … but watching … 装进主语位。",
      "logic": "转折（but then / rather than）：招生本是「给机会」，失败却把机会收回，结果反把差距扩大。",
      "pairs": [
        [
          "a paradox",
          "a self-contradictory situation / 自相矛盾的局面"
        ],
        [
          "reproduce and widen",
          "keep and enlarge / 复制并扩大"
        ],
        [
          "rather than close",
          "instead of narrowing / 而非缩小"
        ],
        [
          "based on social class",
          "rooted in class background / 源于阶层出身"
        ],
        [
          "forthcoming",
          "about to be published / 即将发表"
        ]
      ],
      "quiz": "in that 是什么意思？（在于、因为，引导解释性从句，不是「在……里面」）"
    },
    "y2015-r2-p2-s1": {
      "trim": "But the article is actually quite optimistic, {as it outlines a potential solution (to this problem)}, [suggesting {that an approach （which involves a one-hour, next-to-no-cost program） can close 63 percent (of the achievement gap) （measured by such factors as grades） (between first-generation and other students)}].",
      "trunk": "**the article is actually quite optimistic**",
      "trunkZh": "这篇文章其实相当乐观。",
      "hidden": "as 从句主干：it outlines a potential solution；suggesting 的宾语从句主干：an approach can close 63 percent of the achievement gap。",
      "translation": "但这篇文章其实相当乐观，因为它勾勒出这一难题的一个可能解法，并指出一种方法——只需一个一小时、几乎零成本的方案——就能缩小第一代学生与其他学生之间 63% 的成就差距（以成绩等指标衡量）。",
      "verbRestore": "a potential solution 还原为「有可能把这个问题解决掉」；next-to-no-cost 还原为「几乎不用花钱」；can close 63 percent 还原为「把差距砍掉六成三」。",
      "grammar": [
        "主句：主语 the article，系动词 is，表语 optimistic；actually 是副词，修饰 is。",
        "原因状语从句：{as it outlines a potential solution to this problem}，as = 因为，说明乐观的依据。",
        "非谓语：[suggesting that …] 现在分词短语作伴随状语，逻辑主语是 it（文章），不是 solution。",
        "宾语从句：{that an approach … can close 63 percent of the achievement gap …} 作 suggesting 的宾语。",
        "定语从句：（which involves a one-hour, next-to-no-cost program）用全角括号插入，修饰 approach。",
        "非谓语与后置修饰：（measured by such factors as grades）过去分词短语修饰 gap；(between first-generation and other students) 也修饰 gap，限定比较双方。"
      ],
      "pitfall": "suggesting 的逻辑主语是 it（文章），后面 that 从句的主语才是 an approach，别把 suggesting 当谓语、也别把两个当成同一主语；两个全角括号都是插入修饰，跳过它们直取 an approach can close 63 percent。",
      "logic": "转折（But）＋ 因果（as）：从上一段「令人沮丧的悖论」翻到「其实乐观」，并给出乐观理由。",
      "pairs": [
        [
          "optimistic",
          "hopeful / 乐观"
        ],
        [
          "outlines a potential solution",
          "sketches a possible fix / 勾勒出可能解法"
        ],
        [
          "next-to-no-cost",
          "almost free / 几乎零成本"
        ],
        [
          "close 63 percent of the gap",
          "narrow 63% of the gap / 缩小六成三的差距"
        ],
        [
          "measured by such factors as grades",
          "assessed by indicators like grades / 以成绩等指标衡量"
        ]
      ],
      "quiz": "suggesting 的逻辑主语是谁？（it，即 the article，不是 solution）"
    },
    "y2015-r2-p3-s1": {
      "trim": "The authors (of the paper) are (from different universities), and their findings are based (on a study) [involving 147 students] （who completed the project） (at an unnamed private university).",
      "trunk": "**The authors are from different universities**, and **their findings are based on a study** …",
      "trunkZh": "论文作者来自不同大学，他们的结论建立在一项研究之上……",
      "hidden": "（who completed the project）是定语从句，内部主干：who completed the project，说明这 147 人是完成项目者。",
      "translation": "这篇论文的作者来自不同大学，他们的发现基于一项研究，该研究涉及一所不具名私立大学的 147 名学生（这些学生完成了该项目）。",
      "verbRestore": "their findings are based on a study 还原为「他们从一项研究里得出结论」；recipients 式的名词化在本句换成 involving，即「把 147 名学生纳入研究」。",
      "grammar": [
        "主句一：主语 The authors，系动词 are，表语 (from different universities)，介词短语作表语。",
        "主句二：and 并列，主语 their findings，谓语 are based on，宾语 a study（be based on 固定搭配）。",
        "非谓语：[involving 147 students] 现在分词短语后置修饰 study，说明研究涉及谁。",
        "定语从句：（who completed the project）修饰 students，限定样本只算完成项目的那 147 人。",
        "介词短语：(of the paper) 修饰 authors；(at an unnamed private university) 说明地点，修饰 students / study 所在的学校。"
      ],
      "pitfall": "括号里的 who 从句紧跟 students，修饰的是学生而不是 study；and 前后主语不同（authors / findings），别把 are based on 的主语读成 authors。",
      "logic": "并列（and）：一句交代作者背景，一句交代研究基础，为下文的界定与数据铺垫。",
      "pairs": [
        [
          "are based on",
          "rest on / 依据于"
        ],
        [
          "involving 147 students",
          "with 147 student participants / 涉及 147 名学生"
        ],
        [
          "an unnamed private university",
          "a private university not identified / 一所不具名私立大学"
        ],
        [
          "completed the project",
          "finished the program / 完成项目"
        ]
      ],
      "quiz": "who completed the project 修饰谁？（147 students，不是 a study）"
    },
    "y2015-r2-p3-s2": {
      "trim": "First generation was defined (as [not having a parent (with a four-year college degree)]).",
      "trunk": "**First generation was defined** as …",
      "trunkZh": "「第一代」被界定为……",
      "hidden": "as 后的动名词短语主干：not having a parent with a four-year college degree。",
      "translation": "「第一代」被界定为：父母没有四年制大学学历。",
      "verbRestore": "被动 was defined 还原为「研究者给『第一代』下了一个可操作的定义」；not having 是名词化的「没有」，还原为「父母没读到四年制学位」。",
      "grammar": [
        "主句：主语 First generation，谓语 was defined（被动语态），(as …) 介词短语作主语补足语，说明定义内容。",
        "非谓语：[not having a parent …] 动名词短语作 as 的宾语，整体充当定义。",
        "介词短语：(with a four-year college degree) 后置修饰 parent，限定「有学历」的具体层级。",
        "语态与时态：一般过去时被动，报告研究中的操作定义，动作施事（研究者）被省略。"
      ],
      "pitfall": "被定义的对象其实是被省略的 students，not having 的逻辑主语是这些学生，而不是 First generation 这个标签本身；as 后接的是动名词短语，不是从句。",
      "logic": "",
      "pairs": [
        [
          "was defined as",
          "was operationalized as / 被操作化界定为"
        ],
        [
          "not having a parent with a degree",
          "neither parent holds a degree / 父母均无学历"
        ],
        [
          "a four-year college degree",
          "a bachelor's degree / 四年制本科学位"
        ]
      ],
      "quiz": "not having 的逻辑主语是谁？（被归为「第一代」的那些学生）"
    },
    "y2015-r2-p3-s3": {
      "trim": "Most (of the first-generation students) （59.1 percent） were recipients (of Pell Grants), <a federal grant (for undergraduates) (with financial need)>, {while this was true only (for 8.6 percent) (of the students) (with at least one parent) (with a four-year degree)}.",
      "trunk": "**Most of the first-generation students were recipients of Pell Grants**, while this was true only for 8.6 percent …",
      "trunkZh": "第一代学生中多数是佩尔助学金受助者，而对照组中只有 8.6% 如此。",
      "hidden": "while 从句主干：this was true only for 8.6 percent of the students。",
      "translation": "第一代学生中大多数人（59.1%）是佩尔助学金——一项面向有经济需要的本科生的联邦助学金——的受助者，而父母至少有一方拥有四年制学位的学生中，这一比例仅为 8.6%。",
      "verbRestore": "were recipients of 名词化，还原为「领取佩尔助学金」；this was true only for 还原为「只有……也属于这一类」。",
      "grammar": [
        "主句：主语 Most of the first-generation students，系动词 were，表语 recipients of Pell Grants。",
        "同位语：<a federal grant for undergraduates with financial need> 解释 Pell Grants 是什么性质的资助。",
        "对照状语从句：{while this was true only for 8.6 percent …}，while = 而，把两个群体放在同一指标上对照。",
        "介词短语：层层后置——(of the first-generation students) 修饰 Most；(with financial need) 修饰 undergraduates；(of the students) 修饰 8.6 percent；(with at least one parent) 修饰 students；(with a four-year degree) 修饰 parent。",
        "指代：this 指前一分句的整个事实「是佩尔助学金受助者」，不是 Pell Grants 本身。"
      ],
      "pitfall": "句尾连着三个 with，逐层往上挂（students → parent → degree），不能都算作 students 的定语；this 回指的是前半个分句的事实，不是某个名词。",
      "logic": "对照（while）：59.1% 对 8.6%，以数据坐实两组学生的经济差距。",
      "pairs": [
        [
          "recipients of Pell Grants",
          "students receiving Pell Grants / 领取佩尔助学金者"
        ],
        [
          "with financial need",
          "in need of money / 有经济需要"
        ],
        [
          "this was true only for 8.6 percent",
          "only 8.6% fell into this group / 仅 8.6% 属于这一类"
        ],
        [
          "at least one parent",
          "one or both parents / 父母至少一方"
        ]
      ],
      "quiz": "this 指代什么？（前一分句的事实：是 Pell Grants 的受助者）"
    },
    "y2015-r2-p4-s1": {
      "trim": "Their thesis—<{that a relatively modest intervention could have a big impact}>—was based (on the view) {that first-generation students may be most lacking not (in potential) but (in practical knowledge) (about {how [to deal (with the issues)] {that face most college students}})}.",
      "trunk": "**Their thesis was based on the view** that …",
      "trunkZh": "他们的论点建立在这样一种看法之上……",
      "hidden": "破折号内同位语从句主干：a relatively modest intervention could have a big impact；the view 的同位语从句主干：first-generation students may be most lacking not in potential but in practical knowledge。",
      "translation": "他们的论点是——一个相对温和的干预就能产生巨大影响——这一论点基于这样一种看法：第一代学生最缺的也许不是潜力，而是关于如何应对大多数大学生都会遇到的问题的实用知识。",
      "verbRestore": "be most lacking in 还原为「最缺的是」；practical knowledge about how to deal with 还原为「知道该怎么办」这件本事。",
      "grammar": [
        "主句：主语 Their thesis，谓语 was based on，宾语 the view。",
        "同位语从句一：{that a relatively modest intervention could have a big impact} 用一对破折号插入，说明 thesis 的具体内容。",
        "同位语从句二：{that first-generation students may be most lacking …} 说明 the view 的内容。",
        "固定结构：not … but … 并列两个 in 短语，否定「潜力」，肯定「实用知识」，重心在后。",
        "介词短语与从句：(about how to deal with the issues) 修饰 knowledge；{that face most college students} 修饰 issues；[to deal with the issues] 是 how 后的不定式。"
      ],
      "pitfall": "主谓被破折号同位语隔开（thesis … was based）；not … but … 的重心在 but 之后，别读成「他们缺潜力」；that face 的先行词是 issues，不是 students。",
      "logic": "取舍（not … but …）：否定潜力论，肯定实用知识论，这是本题考查的核心定位点。",
      "pairs": [
        [
          "a modest intervention",
          "a small-scale program / 温和的小干预"
        ],
        [
          "have a big impact",
          "make a big difference / 产生大影响"
        ],
        [
          "most lacking not in potential but in practical knowledge",
          "short of know-how rather than ability / 缺的是实用知识而非潜力"
        ],
        [
          "practical knowledge about how to deal with",
          "know-how in handling / 处理问题的实用知识"
        ],
        [
          "the issues that face most college students",
          "problems most students encounter / 多数学生面对的问题"
        ]
      ],
      "quiz": "not … but … 的重心在哪一侧？（but 之后：缺的是 practical knowledge）"
    },
    "y2015-r2-p4-s2": {
      "trim": "They cite past research (by several authors) [to show {that this is the gap} {that must be narrowed} [to close the achievement gap]].",
      "trunk": "**They cite past research** to show that …",
      "trunkZh": "他们引用过往研究来表明……",
      "hidden": "宾语从句主干：this is the gap；定语从句主干：that must be narrowed。",
      "translation": "他们引用几位作者的过往研究，以表明必须缩小的正是这一差距，才能弥合成就差距。",
      "verbRestore": "the gap that must be narrowed 还原为「必须把这一差距收窄」；must 还原为「非做不可」的强制语气，不是「可以」。",
      "grammar": [
        "主句：主语 They，谓语 cite，宾语 past research。",
        "非谓语：[to show that …] 不定式作目的状语，说明为何引用。",
        "宾语从句：{that this is the gap} 作 show 的宾语。",
        "定语从句：{that must be narrowed} 修饰 gap，that 作从句主语，被动语态 must be narrowed。",
        "非谓语：[to close the achievement gap] 不定式作目的状语，说明缩小前一个 gap 是为了什么。",
        "介词短语：(by several authors) 修饰 research，交代出处。"
      ],
      "pitfall": "句中出现两个 gap：前面 this is the gap 是要先缩小的那一类，后面 the achievement gap 是最终目标，二者不是同一个东西；to close 的动作主体是「缩小前者」这件事。",
      "logic": "目的（to show / to close）：引用研究是为论证「先缩小这一差距，才能缩小学业成就差距」。",
      "pairs": [
        [
          "cite past research",
          "refer to earlier studies / 引用过往研究"
        ],
        [
          "this is the gap that must be narrowed",
          "this is the gap needing to be closed / 这才是必须缩小的差距"
        ],
        [
          "close the achievement gap",
          "eliminate the achievement gap / 弥合成就差距"
        ]
      ],
      "quiz": "句中两个 gap 分别指什么？（先要缩小的那类差距 vs 最终的 achievement gap）"
    },
    "y2015-r2-p5-s1": {
      "trim": "Many first-generation students “struggle [to navigate the middle-class culture (of higher education)], [learn the ‘rules (of the game)’], and [take advantage (of college resources)],” they write.",
      "trunk": "**Many first-generation students struggle** … , they write.",
      "trunkZh": "许多第一代学生苦苦挣扎……，他们写道。",
      "hidden": "三个不定式并列作 struggle 的宾语：to navigate … / (to) learn … / (to) take advantage of …。",
      "translation": "他们写道，许多第一代学生「艰难地摸索高等教育的中产阶层文化，学习『游戏规则』，并利用大学资源」。",
      "verbRestore": "struggle to navigate 还原为「在一种文化里找不到路」；take advantage of 是固定搭配「利用」，不是「占便宜」。",
      "grammar": [
        "主句：主语 Many first-generation students，谓语 struggle，后接三个并列不定式。",
        "并列非谓语：[to navigate …]、[(to) learn …]、[(to) take advantage of …]，后两个共用 to，构成三项并列。",
        "插入主句：they write 后置，标明前面是论文作者的引语。",
        "介词短语：(of higher education) 修饰 culture；(of the game) 修饰 rules；(of college resources) 是 take advantage of 的固定搭配，不能拆。",
        "引号：双引号内的整段是直接引语，struggle 的语气带同情。"
      ],
      "pitfall": "struggle 后三个 to 是并列关系，第二个 to 被省略，别把 learn 当作与 struggle 并列的谓语；take advantage of 是一个整体动词短语。",
      "logic": "引述（they write）：把前文的机制落到学生的具体困境上，态度同情。",
      "pairs": [
        [
          "struggle to navigate",
          "have difficulty finding their way in / 难以融入"
        ],
        [
          "the ‘rules of the game’",
          "the unwritten rules / 不成文的规矩"
        ],
        [
          "take advantage of college resources",
          "make use of campus resources / 利用学校资源"
        ],
        [
          "they write",
          "the authors say / 作者写道"
        ]
      ],
      "quiz": "struggle 后面并列了几个不定式？（三个：navigate / learn / take advantage of）"
    },
    "y2015-r2-p5-s2": {
      "trim": "And this becomes more of a problem {when colleges don’t talk (about the class advantages and disadvantages) (of different groups of students)}. “Because US colleges and universities seldom acknowledge {how social class can affect students’ educational experiences}, many first-generation students lack insight (about {why they are struggling}) and do not understand {how students ‘like them’ can improve}.”",
      "trunk": "**this becomes more of a problem** when … / **many first-generation students lack insight** … and **do not understand** …",
      "trunkZh": "当高校闭口不谈时，问题变得更严重；许多第一代学生看不清原因，也不明白出路。",
      "hidden": "when 从句主干：colleges don’t talk about the class advantages and disadvantages；Because 从句主干：US colleges and universities seldom acknowledge how …。",
      "translation": "而当高校不讨论不同学生群体在阶层上的优势与劣势时，这个问题就更加严重。「由于美国高校很少承认社会阶层会影响学生的教育经历，许多第一代学生看不清自己为何挣扎，也不明白像他们这样的学生怎样才能进步。」",
      "verbRestore": "lack insight about why 还原为「说不出自己为什么挣扎」；seldom acknowledge 还原为「很少把这件事认下来」，方向是拒不认账。",
      "grammar": [
        "主句一：主语 this，系动词 becomes，表语 more of a problem；{when } 引导时间/条件状语从句。",
        "主句二（引文）：主语 many first-generation students，谓语 lack 与 do not understand 并列。",
        "原因状语从句：{Because US colleges and universities seldom acknowledge …} 说明第二句的成因。",
        "宾语从句：{how social class can affect students’ educational experiences} 作 acknowledge 的宾语；{how students ‘like them’ can improve} 作 understand 的宾语，用陈述语序。",
        "介词短语：(about the class advantages and disadvantages) 修饰 talk；(of different groups of students) 修饰 advantages and disadvantages；(about why they are struggling) 修饰 insight。"
      ],
      "pitfall": "lack 与 do not understand 是同一主语的并列谓语，中间被 about why 从句隔开，别以为 understand 换了主语；how … can improve 是陈述语序的宾语从句，不是疑问句。",
      "logic": "递进（And this becomes more of a problem）＋ 因果（Because）：把责任指向高校的沉默，态度批评。",
      "pairs": [
        [
          "becomes more of a problem",
          "makes matters worse / 使问题更严重"
        ],
        [
          "seldom acknowledge",
          "rarely admit / 很少承认"
        ],
        [
          "lack insight about why",
          "fail to see the reason / 看不清原因"
        ],
        [
          "students ‘like them’",
          "students from similar backgrounds / 像他们这样的学生"
        ],
        [
          "how social class can affect",
          "the impact of class background / 阶层如何影响"
        ]
      ],
      "quiz": "引文中 lack 和 do not understand 的主语是谁？（many first-generation students，二者并列）"
    }
  }
};

window.KAOYAN_LAB_2015.reading3 = {
  "paragraphs": {
    "y2015-r3-p1": {
      "role": "P1 · 现象引入",
      "gist": "科恩指出美国企业通用语比20年前更感性、更右脑，并以1990年企业话语作对照。"
    },
    "y2015-r3-p2": {
      "role": "P2 · 归因：团队与体育",
      "gist": "这种团队导向并非偶然，源头是男性主导的企业界里至今有效的体育隐喻。"
    },
    "y2015-r3-p3": {
      "role": "P3 · 术语来源与意图",
      "gist": "企业把非营利与宗教组织的术语搬进来，意在给工作注入意义并增强对公司的忠诚。"
    },
    "y2015-r3-p4": {
      "role": "P4 · 双刃效果",
      "gist": "关注个人实现能提振员工，但激情话语同时把工作与生活之间的界线重新抹掉。"
    },
    "y2015-r3-p5": {
      "role": "P5 · 反讽收束",
      "gist": "职场话语人人嘲笑却人人依赖，它反而帮人在冷漠职场里定位自我。"
    }
  },
  "sentences": {
    "y2015-r3-p1-s1": {
      "trim": "Even (in traditional offices), “the lingua franca (of corporate America) has gotten much more emotional and much more right-brained than it was 20 years ago,” said Harvard Business School professor Nancy Koehn.",
      "trunk": "The lingua franca has gotten much more emotional and much more right-brained.",
      "trunkZh": "这套通用语言变得感性得多，也“右脑”得多。（比较的另一端由 than 从句给出）",
      "hidden": "",
      "translation": "哈佛商学院教授南希·科恩说：“即便在传统办公室里，美国企业界的通用语言也变得比20年前感性得多、也更‘右脑’得多。”",
      "verbRestore": "lingua franca 是名词化的“通用语”，还原成动作就是“美国企业界彼此交流时共同使用的那套说法”。",
      "grammar": [
        "主句（直接引语）：主语 the lingua franca，谓语 has gotten，后接两个并列的比较级形容词 emotional 与 right-brained 作表语。",
        "比较状语从句：than it was 20 years ago，it 回指 the lingua franca，两个 more 共用这一个 than 从句。",
        "介词短语：(in traditional offices) 前置作范围状语，把结论扩大到“连最保守的场景”；(of corporate America) 后置修饰 lingua franca。",
        "引述倒装：said Harvard Business School professor Nancy Koehn 为“谓语 + 主语”的全倒装，主语带三重头衔，位置很长。",
        "程度修饰：much 修饰比较级 more emotional / more right-brained，表示差距大，而非“很感性”。"
      ],
      "pitfall": "难点是两处：一是引述句把 said 提到主语前，读到引号结束要立刻找 said 后面的真正主语；二是 much more ... and much more ... than 共用一个 than，别以为只有最后一个形容词参与比较。",
      "logic": "让步（Even in traditional offices）：连最传统的办公室都如此，等于强化“变化是普遍的”这一判断。",
      "pairs": [
        [
          "lingua franca",
          "common language / 通用语"
        ],
        [
          "much more emotional",
          "more emotional（Q31 D 原词复现）"
        ],
        [
          "right-brained",
          "intuitive / creative / 偏感性直觉"
        ],
        [
          "got much more",
          "has become more"
        ]
      ],
      "quiz": "两个 more 比较级共用哪一个 than 从句？（than it was 20 years ago，it 指 the lingua franca）"
    },
    "y2015-r3-p1-s2": {
      "trim": "She started [spinning off examples].",
      "trunk": "She started spinning off examples.",
      "trunkZh": "她开始接连抛出例子。",
      "hidden": "",
      "translation": "她开始一个接一个地举例子。",
      "verbRestore": "spinning off 本义“把东西甩出去”，这里名词化的宾语 examples 是“被甩出来的一串例子”，还原为“她逐个把例子抛给听众”。",
      "grammar": [
        "主句：主语 She，谓语 started，宾语为动名词短语，构成 start doing 结构。",
        "非谓语：[spinning off examples] 为动名词短语作 started 的宾语，动作与主语 she 同体。",
        "动词短语：spin off 是“动词 + 副词小品词”结构，off 表“向外甩出”，宾语 examples 置于 off 之后。",
        "时态与篇章：一般过去时 started，标记叙述从引语转入举例环节。"
      ],
      "pitfall": "spin off 不能按字面读成“旋转脱落”，它在此处是“接连抛出、列举”；另外 start 后接 doing 表“开始做”，换成 to do 语感会变成“打算做”。",
      "logic": "",
      "pairs": [
        [
          "spinning off",
          "giving / listing / 接连举出"
        ],
        [
          "examples",
          "instances / cases / 例证"
        ]
      ],
      "quiz": "spin off 在这句里的意思是什么？（接连抛出、列举，不是“旋转脱落”）"
    },
    "y2015-r3-p1-s3": {
      "trim": "“{If you and I parachuted back (to Fortune 500 companies) (in 1990)}, we would see much less frequent use (of terms) (like journey, mission, passion).",
      "trunk": "we would see much less frequent use of terms.",
      "trunkZh": "我们会看到这类词的使用频率低得多。",
      "hidden": "条件从句主干：you and I parachuted back to Fortune 500 companies in 1990。",
      "translation": "“如果你我在1990年空降到《财富》500强企业，我们会发现 journey、mission、passion 这类词的使用频率要低得多。",
      "verbRestore": "use 是名词化的“使用”，还原成动作即“人们把这类词拿出来说”。",
      "grammar": [
        "主句：we would see much less frequent use of terms，would + 动词原形构成虚拟语气主句。",
        "条件状语从句：{If you and I parachuted back ...}，parachuted 用过去式表与现在/将来事实相反的假设，不是过去叙事。",
        "介词短语：(to Fortune 500 companies) 表方向，(in 1990) 表时间定位，(of terms) 后置修饰 use，(like journey, mission, passion) 举例说明 terms。",
        "比较结构：much less frequent 中 much 修饰比较级 less frequent，修饰对象是 use 而不是 terms。"
      ],
      "pitfall": "parachuted 是虚拟语气的过去式，不是“1990年真的空降过”；less frequent 修饰的也是 use（使用频率），不是 terms 本身变少。",
      "logic": "假设对比（If ... would）：用1990年的情形反衬当下的变化幅度。",
      "pairs": [
        [
          "parachuted back to",
          "dropped into / 置身于"
        ],
        [
          "much less frequent use",
          "used far less often / 用得少得多"
        ],
        [
          "terms",
          "words / expressions / 说法"
        ]
      ],
      "quiz": "parachuted 为什么用过去式？（与现在事实相反的虚拟条件句，需用过去式）"
    },
    "y2015-r3-p1-s4": {
      "trim": "There were goals, there were strategies, there were objectives, but we didn’t talk (about energy); we didn’t talk (about passion).”",
      "trunk": "There were goals, there were strategies, there were objectives, but we didn’t talk …; we didn’t talk …",
      "trunkZh": "当时有目标、有战略、有任务指标，但我们不谈……；我们也不谈……。",
      "hidden": "",
      "translation": "那时有目标，有战略，有任务指标，但我们不谈“能量”，我们也不谈“激情”。",
      "verbRestore": "",
      "grammar": [
        "并列存在句：三个 there be 结构并列（goals / strategies / objectives），构成排比铺垫。",
        "转折：but 引出两个用分号并列的否定分句 we didn't talk about energy; we didn't talk about passion。",
        "介词短语：(about energy) 与 (about passion) 分别是 talk about 的固定搭配，作 talk 的后置补充。",
        "时态呼应：全句一般过去时，与上句“1990年”的假设场景保持一致。"
      ],
      "pitfall": "三个 there be 是铺排而非重点，真正信息在 but 之后；两个 didn't talk about 是刻意重复的强调，不是冗余，读时不要跳过第二个分句。",
      "logic": "转折（but）：过去有硬指标，却没有“能量/激情”这类软话语——正是全文要对比的落差。",
      "pairs": [
        [
          "goals / strategies / objectives",
          "目标 / 战略 / 指标（近义堆叠，指硬性管理语言）"
        ],
        [
          "didn’t talk about",
          "was not a topic / 不涉及"
        ],
        [
          "energy",
          "干劲 / 精神头（与 passion 并列，非物理能量）"
        ]
      ],
      "quiz": "but 之后作者真正强调的对比是什么？（有硬性指标 vs 完全不谈“能量、激情”）"
    },
    "y2015-r3-p2-s1": {
      "trim": "Koehn pointed out {that this new era (of corporate vocabulary) is very “team”-oriented—and not (by coincidence)}.",
      "trunk": "Koehn pointed out that …",
      "trunkZh": "科恩指出……（整个 that 从句作 pointed out 的宾语）",
      "hidden": "宾语从句主干：this new era of corporate vocabulary is very “team”-oriented。",
      "translation": "科恩指出，这个企业词汇的新时代非常以“团队”为导向——而这并非偶然。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 Koehn，谓语 pointed out，后接 that 引导的宾语从句。",
        "宾语从句：主语 this new era (of corporate vocabulary)，系动词 is，表语 very “team”-oriented。",
        "省略并列：破折号后的 and not by coincidence 与前面并列，实为 and (it is) not by coincidence，省略了 it is。",
        "介词短语：(of corporate vocabulary) 修饰 era；(by coincidence) 表原因方式，被 not 否定。"
      ],
      "pitfall": "破折号后的 and not by coincidence 不是否定前面的 oriented，而是省略了 it is 的并列小句，意思恰是“绝非偶然”；漏掉省略就会读反。",
      "logic": "递进强调（and not by coincidence）：把“团队导向”定性为有深层原因的必然，而非巧合。",
      "pairs": [
        [
          "pointed out",
          "noted / observed / 指出"
        ],
        [
          "not by coincidence",
          "not accidental / 并非偶然"
        ],
        [
          "“team”-oriented",
          "focused on teams / 以团队为导向"
        ]
      ],
      "quiz": "破折号后省略了什么成分？（and it is not by coincidence 中的 it is）"
    },
    "y2015-r3-p2-s2": {
      "trim": "“Let’s not forget sports—(in male-dominated corporate America), it’s still a big deal.",
      "trunk": "Let’s not forget sports—it’s still a big deal.",
      "trunkZh": "别忘了体育——它仍然是件大事。",
      "hidden": "",
      "translation": "“别忘了体育——在男性主导的美国企业界，它至今仍是件大事。",
      "verbRestore": "",
      "grammar": [
        "祈使句：Let's not forget sports，Let's 后的否定用 not，不用 don't。",
        "破折号后主句：it's still a big deal，it 回指 sports。",
        "介词短语：(in male-dominated corporate America) 作范围状语，male-dominated 为“名词 + 过去分词”复合形容词。",
        "副词：still 表持续，与上句“新时代”的时间坐标形成对照。"
      ],
      "pitfall": "Let's not forget 是否定祈使，不能写成 Let's don't forget；it 指 sports，不是 corporate America，指代一错整句就跑偏。",
      "logic": "插入提醒（破折号）：补出一个被忽视的解释变量——体育，为下句“教练”隐喻铺垫。",
      "pairs": [
        [
          "a big deal",
          "important / significant / 大事"
        ],
        [
          "male-dominated",
          "男性主导的"
        ],
        [
          "forget",
          "overlook / 忽略"
        ]
      ],
      "quiz": "it 指代什么？（sports）"
    },
    "y2015-r3-p2-s3": {
      "trim": "It’s not explicitly conscious; it’s the idea {that I’m a coach, and you’re my team, and we’re in this together}.",
      "trunk": "It’s not explicitly conscious; it’s the idea that …",
      "trunkZh": "这不是明确意识到的；它是一种观念……",
      "hidden": "同位语从句主干：I’m a coach, you’re my team, we’re in this together（三个并列系表小句）。",
      "translation": "这并非人们明确意识到的；它是一种观念：我是教练，你们是我的队伍，我们同舟共济。",
      "verbRestore": "",
      "grammar": [
        "并列表语分句：分号连接 It's not explicitly conscious 与 it's the idea，两个 it 同指上文那种“团队心态”。",
        "同位语从句：{that I'm a coach, and you're my team, and we're in this together} 说明 idea 的具体内容，不是定语从句。",
        "从句内部：三个并列分句均为系表结构，第二个 and 前省略了重复的 that。",
        "副词：explicitly 修饰 conscious，表“明确地、有意识地”。"
      ],
      "pitfall": "that 从句是 idea 的同位语（讲内容），不是修饰 idea 的定语从句；三个 and 串的是三个完整小句，不要按并列名词去切。",
      "logic": "更正（分号）：不是有意识地使用，而是已经内化成了默认观念。",
      "pairs": [
        [
          "explicitly conscious",
          "clearly aware / 明确意识到"
        ],
        [
          "the idea that",
          "the notion that / 一种观念"
        ],
        [
          "in this together",
          "sharing the same fate / 同舟共济"
        ]
      ],
      "quiz": "that 从句在句中作什么成分？（idea 的同位语从句，说明其内容）"
    },
    "y2015-r3-p2-s4": {
      "trim": "There are lots and lots (of CEOs) (in very different companies), but most think (of themselves) (as coaches) and this is their team and they want [to win].”",
      "trunk": "There are lots and lots … , but most think … as coaches and they want to win.",
      "trunkZh": "有许许多多（首席执行官），但大多数把自己视为教练，而且他们想赢。",
      "hidden": "",
      "translation": "在形形色色的公司里，有许许多多的首席执行官，但大多数人把自己视为教练，这是他们的队伍，他们想赢。”",
      "verbRestore": "",
      "grammar": [
        "存在句：There are lots and lots of CEOs，lots and lots 为口语化叠用，表数量极多。",
        "转折并列：but 后接三个并列分句——most think of themselves as coaches / this is their team / they want to win。",
        "介词短语：(of CEOs) 修饰 lots and lots；(in very different companies) 紧跟 CEOs，是后置定语而非状语；(of themselves) 与 (as coaches) 构成 think of ... as ... 搭配。",
        "非谓语：[to win] 作 want 的宾语。",
        "宾补：think of themselves as coaches 中 as coaches 作宾语补足语。"
      ],
      "pitfall": "but 后连续两个 and 串的是三个独立分句，不是同一个动词的并列宾语；in very different companies 修饰的是 CEOs，说明公司各不相同，而不是“在不同公司里想”。",
      "logic": "转折（but）：公司千差万别，CEO 的自我想象却高度一致——反差即为论据。",
      "pairs": [
        [
          "think of themselves as",
          "regard themselves as / 自视为"
        ],
        [
          "lots and lots of",
          "a great many / 大量"
        ],
        [
          "want to win",
          "aim to succeed / 求胜"
        ]
      ],
      "quiz": "but 后的两个 and 连接了什么？（三个并列分句：most think…、this is their team、they want to win）"
    },
    "y2015-r3-p3-s1": {
      "trim": "These terms are also intended [to infuse work (with meaning)]—and, as Rakesh Khurana, <another professor>, points out, [increase allegiance (to the firm)].",
      "trunk": "These terms are intended to infuse … and increase …",
      "trunkZh": "这些词意在注入……并提升……。",
      "hidden": "as 插入结构的主干：Rakesh Khurana points out（另一位教授指出）。",
      "translation": "这些词还意在为工作注入意义——而且，正如另一位教授拉凯什·库拉纳所指出的，还能增强（员工）对公司的忠诚。",
      "verbRestore": "allegiance 是名词化的“忠诚”，还原成动作即“员工愿意忠于这家公司”。",
      "grammar": [
        "主句：These terms are intended，被动语态，后接两个并列不定式说明“意图内容”。",
        "非谓语：[to infuse work with meaning] 与 [increase allegiance to the firm] 并列，第二个不定式省略 to。",
        "插入结构：as Rakesh Khurana, another professor, points out，as 引导“正如……所指出的”，another professor 是同位语。",
        "介词短语：(with meaning) 是 infuse A with B 的固定搭配；(to the firm) 后置修饰 allegiance。",
        "副词 also 表追加：除前文作用之外还有这一层。"
      ],
      "pitfall": "第二个不定式 increase 前省略了 to，而且被 as 插入语从中间劈开，容易误读成 points out increase；读时先跳过插入语，把 to infuse ... and (to) increase ... 接起来。",
      "logic": "递进（also ... and）：在“注入意义”之外再加“增强忠诚”，两层意图并列。",
      "pairs": [
        [
          "infuse work with meaning",
          "give work meaning / 赋予工作意义"
        ],
        [
          "allegiance to the firm",
          "loyalty to the company（Q33 D 的 strengthen employee loyalty）"
        ],
        [
          "are intended to",
          "are meant to / aim to"
        ]
      ],
      "quiz": "increase 前面省略了什么？（省略 to，与 to infuse 并列作 are intended 的补足）"
    },
    "y2015-r3-p3-s2": {
      "trim": "“You have the importation (of terminology) {that historically used to be associated (with non-profit organizations and religious organizations)}: terms (like vision, values, passion, and purpose),” said Khurana.",
      "trunk": "You have the importation of terminology: terms …",
      "trunkZh": "你（看到的）是术语的引进：诸如……这样的词。",
      "hidden": "定语从句主干：terminology used to be associated with organizations。",
      "translation": "“你看到的是术语的引进——这些术语历史上常与非营利组织和宗教组织联系在一起：比如愿景、价值观、激情、使命这类词，”库拉纳说。",
      "verbRestore": "importation 是名词化的“引进”，还原成动作即“企业把外部领域的词搬进自己的话语体系”。",
      "grammar": [
        "主句：You have the importation of terminology，have 为口语化的存在表达，相当于“这里出现的是……”。",
        "定语从句：{that historically used to be associated with ...} 修饰 terminology，that 在从句中作主语。",
        "同位解释：冒号后的 terms like vision, values, passion, and purpose 是对 terminology 的举例同位语。",
        "固定搭配：(with non-profit organizations and religious organizations) 是 be associated with 的搭配部分。",
        "引述倒装：said Khurana，谓语在前、主语在后。"
      ],
      "pitfall": "used to be associated with 里 used to 表“过去常常”，不是“被使用”；冒号后的 terms 是同位语举例，不是新分句的主语。",
      "logic": "今昔对比暗示（historically / used to）：这些词本属非营利与宗教领域，如今被企业挪用。",
      "pairs": [
        [
          "importation",
          "borrowing / 引进、搬用"
        ],
        [
          "used to be associated with",
          "was once linked to / 过去常与……相关"
        ],
        [
          "non-profit organizations",
          "非营利组织"
        ],
        [
          "religious organizations",
          "宗教组织（Q33 干扰项 revive historical terms 的诱饵）"
        ]
      ],
      "quiz": "used to be associated with 里的 used to 是什么意思？（过去常常，暗示今昔不同）"
    },
    "y2015-r3-p4-s1": {
      "trim": "This new focus (on personal fulfillment) can help keep employees motivated (amid increasingly loud debates) (over work-life balance).",
      "trunk": "This new focus can help keep employees motivated.",
      "trunkZh": "这一新的关注有助于让员工保持干劲。",
      "hidden": "",
      "translation": "这种对个人价值实现的新关注，能在围绕工作与生活平衡日益激烈的争论中，帮助员工保持干劲。",
      "verbRestore": "focus 是名词化的“关注”，还原成动作即“企业开始把注意力放到员工的个人价值实现上”。",
      "grammar": [
        "主句：主语 This new focus，谓语 can help，宾语为 keep employees motivated。",
        "嵌套结构：help (to) keep + 宾语 + 宾补，motivated 是过去分词作 employees 的宾语补足语。",
        "介词短语：(on personal fulfillment) 修饰 focus；(amid increasingly loud debates) 表背景；(over work-life balance) 修饰 debates。",
        "副词：increasingly 修饰 loud，表示争论声量不断加码。"
      ],
      "pitfall": "help keep employees motivated 是三层结构（help + keep + 宾 + 宾补），motivated 不是谓语；amid 引出的是背景而不是原因，别译成“因为争论”。",
      "logic": "让步背景 + 正向作用（amid … can help）：争论越激烈，这种关注越显价值。",
      "pairs": [
        [
          "personal fulfillment",
          "个人价值实现"
        ],
        [
          "keep employees motivated",
          "keep staff driven / 保持员工积极性"
        ],
        [
          "amid",
          "in the middle of / 在……之中"
        ],
        [
          "work-life balance",
          "工作与生活的平衡"
        ]
      ],
      "quiz": "motivated 在句中作什么成分？（employees 的宾语补足语）"
    },
    "y2015-r3-p4-s2": {
      "trim": "The “mommy wars” (of the 1990s) are still going on today, [prompting arguments (about {why women still can’t have it all}) and books (like Sheryl Sandberg’s Lean In), {whose title has become a buzzword (in its own right)}].",
      "trunk": "The “mommy wars” are still going on today.",
      "trunkZh": "“妈妈大战”至今仍在继续。（后半句是它带来的结果）",
      "hidden": "分词状语内部并列宾语：arguments about why … and books like Lean In。",
      "translation": "20世纪90年代的“妈妈大战”至今仍在继续，由此引发了关于“女性为何仍无法兼顾一切”的争论，也催生了像谢丽尔·桑德伯格的《向前一步》这样的书——这本书的书名本身就已成了流行语。",
      "verbRestore": "",
      "grammar": [
        "主句：The “mommy wars” are still going on today，现在进行时表持续。",
        "非谓语：[prompting arguments … and books …] 现在分词作结果状语，逻辑主语是前面的 mommy wars。",
        "介词短语：(of the 1990s) 修饰 wars；(about {why …}) 修饰 arguments；(like Sheryl Sandberg's Lean In) 举例修饰 books。",
        "宾语从句：{why women still can't have it all} 作介词 about 的宾语，用陈述语序。",
        "定语从句：{whose title has become a buzzword} 修饰 Lean In，whose 表所属。"
      ],
      "pitfall": "prompting 的逻辑主语是“妈妈大战”，不是 today；whose 指书名 Lean In，不是桑德伯格本人；can't have it all 是固定说法“无法事业家庭兼得”，不要逐字译成“不能拥有全部”。",
      "logic": "因果（prompting）：旧争论延续 → 催生新讨论与畅销书。",
      "pairs": [
        [
          "still going on",
          "continuing / 仍在继续"
        ],
        [
          "have it all",
          "兼顾事业与家庭"
        ],
        [
          "buzzword",
          "流行语、热词"
        ],
        [
          "prompting",
          "giving rise to / 引发"
        ]
      ],
      "quiz": "whose title 里的 whose 指代什么？（书名 Lean In）"
    },
    "y2015-r3-p4-s3": {
      "trim": "Terms (like unplug, offline, life-hack, bandwidth, and capacity) are all (about [setting boundaries] (between the office and the home)).",
      "trunk": "Terms are all about setting boundaries.",
      "trunkZh": "这些词都与划界有关。",
      "hidden": "",
      "translation": "诸如“拔掉网线”“下线”“生活小妙招”“带宽”“容量”这类词，讲的都是在办公室与家之间划出界线。",
      "verbRestore": "setting boundaries 是动名词化的“划界”，还原成动作即“人们主动在工作与生活之间拉一条线”。",
      "grammar": [
        "主句：主语 Terms，系动词 are，表语 all about setting boundaries。",
        "介词短语：(like unplug, offline, life-hack, bandwidth, and capacity) 举例说明 Terms；(about [setting boundaries]) 作表语。",
        "非谓语：[setting boundaries] 动名词短语作介词 about 的宾语。",
        "介词短语：(between the office and the home) 修饰 boundaries，界定“哪两者之间”的界。"
      ],
      "pitfall": "about 是介词，后面必须接动名词 setting，不能换成 set；between ... and ... 修饰 boundaries，不要误当成 are 的表语。",
      "logic": "归纳（are all about）：把一串零散新词统一归结为“划界”这一功能。",
      "pairs": [
        [
          "setting boundaries",
          "drawing a line / 划定界限"
        ],
        [
          "between the office and the home",
          "工作与生活的分界"
        ],
        [
          "terms like",
          "words such as / 诸如……这类词"
        ]
      ],
      "quiz": "about 后面为什么用 setting 而不是 set？（about 是介词，后接动名词）"
    },
    "y2015-r3-p4-s4": {
      "trim": "But {if your work is your “passion”}, you’ll be more likely [to devote yourself (to it)], {even if that means [going home (for dinner)] and then [working long {after the kids are in bed}]}.",
      "trunk": "you’ll be more likely to devote yourself to it",
      "trunkZh": "你更可能全身心投入其中。",
      "hidden": "条件从句主干：your work is your “passion”；让步从句主干：that means going home … and working long …",
      "translation": "但如果你把工作当作自己的“激情”所在，你就更可能全身心投入其中——即便这意味着回家吃个饭，然后在孩子睡下之后还要工作很久。",
      "verbRestore": "",
      "grammar": [
        "主句：you'll be more likely to devote yourself to it，be likely to do 结构，more 修饰 likely。",
        "条件状语从句：{if your work is your “passion”} 修饰整个主句。",
        "让步状语从句：{even if that means ...} 修饰 devote，that 回指“全身心投入”这件事。",
        "非谓语：[going home for dinner] 与 [working long ...] 并列作 means 的宾语。",
        "时间状语从句：{after the kids are in bed} 修饰 working。"
      ],
      "pitfall": "even if 从句里的 that 指“投入工作”这件事，不是 work；means 后接两个并列动名词，going 不是谓语，读到 and then working 要把它接回 means。",
      "logic": "转折（But）+ 让步（even if）：表面在讲划分界线，实际揭示“激情”话语会把刚划好的界线重新抹掉。",
      "pairs": [
        [
          "devote yourself to",
          "全身心投入"
        ],
        [
          "even if",
          "即便、哪怕"
        ],
        [
          "more likely to",
          "更有可能"
        ],
        [
          "that means",
          "那就意味着"
        ]
      ],
      "quiz": "even if 从句中的 that 指代什么？（全身心投入工作这件事）"
    },
    "y2015-r3-p5-s1": {
      "trim": "But this seems [to be the irony (of office speak)]: Everyone makes fun (of it), but managers love it, companies depend (on it), and regular people willingly absorb it.",
      "trunk": "this seems to be the irony: Everyone makes fun of it, but managers love it …",
      "trunkZh": "这似乎是（职场话语的）讽刺之处：人人都在取笑它，但……",
      "hidden": "",
      "translation": "但这似乎正是职场话语的讽刺之处：人人都拿它开玩笑，可管理者喜欢它，公司依赖它，普通人还心甘情愿地接受它。",
      "verbRestore": "",
      "grammar": [
        "主句：this seems to be the irony of office speak，seem to be 表推测判断。",
        "冒号后四个并列分句：Everyone makes fun of it / managers love it / companies depend on it / regular people willingly absorb it。",
        "介词短语：(of office speak) 修饰 irony；(of it) 与 (on it) 分别是 make fun of、depend on 的固定搭配。",
        "副词：willingly 修饰 absorb，点出“自愿”这一层反差。"
      ],
      "pitfall": "冒号后是四个独立分句，由 but 与 and 串成，不是一串并列宾语；四个 it 全部回指 office speak，逐个还原才读得出反讽结构。",
      "logic": "转折（But）+ 对照：取笑它的人与依赖它的人是同一群人，这就是 irony。",
      "pairs": [
        [
          "makes fun of",
          "mock / 取笑"
        ],
        [
          "depend on",
          "rely on / 依赖"
        ],
        [
          "absorb",
          "take in / 全盘接受"
        ],
        [
          "irony",
          "反讽、悖论"
        ]
      ],
      "quiz": "冒号后的四个 it 都指什么？（office speak）"
    },
    "y2015-r3-p5-s2": {
      "trim": "As a linguist once said, “You can get people [to think {it’s nonsense}] (at the same time) {that you buy into it}.”",
      "trunk": "You can get people to think … at the same time that …",
      "trunkZh": "你能让人认为……，同时又……。",
      "hidden": "think 的宾语从句：it’s nonsense；same time 后的 that 从句：you buy into it。",
      "translation": "正如一位语言学家曾说过的：“你能让人一边觉得它是废话，一边自己却深信不疑。”",
      "verbRestore": "",
      "grammar": [
        "主句：You can get people to think …，get sb. to do 使役结构。",
        "宾语从句：{it's nonsense} 作 think 的宾语，it 指 office speak。",
        "时间从句：{at the same time that you buy into it}，that 从句说明 same time 的具体内容。",
        "插入引述：As a linguist once said 为 as 引导的引述结构，置于句首。",
        "固定搭配：buy into 意为“信服、买账”。"
      ],
      "pitfall": "at the same time that 不是“当……的同时发生”，that 从句解释的是 same time 的内容；buy into 不是“买进”，而是“买账、深信”。",
      "logic": "悖论对照（at the same time that）：认知上否定它是废话，行为上却照单全收。",
      "pairs": [
        [
          "buy into",
          "accept / be convinced by / 买账"
        ],
        [
          "nonsense",
          "rubbish / 废话"
        ],
        [
          "get people to think",
          "make people believe / 让人以为"
        ]
      ],
      "quiz": "buy into 在这里是什么意思？（信服、买账，不是“买入”）"
    },
    "y2015-r3-p5-s3": {
      "trim": "(In a workplace {that’s fundamentally indifferent (to your life and its meaning)}), office speak can help you [figure out {how you relate (to your work)}]—and [how your work defines {who you are}].",
      "trunk": "office speak can help you figure out how … — and how …",
      "trunkZh": "职场话语能帮你弄清楚……，以及……。",
      "hidden": "定语从句主干：a workplace is fundamentally indifferent to your life and its meaning。",
      "translation": "在一个对你的生活及其意义根本漠不关心的职场里，职场话语能帮你弄清自己与工作的关系——以及你的工作如何定义你是谁。",
      "verbRestore": "",
      "grammar": [
        "主句：office speak can help you figure out …，help sb. (to) do 结构，figure out 后接两个并列 how 宾语从句。",
        "介词短语前置：(In a workplace …) 作整句的情境状语，因此主句主语 office speak 被推后。",
        "定语从句：{that's fundamentally indifferent to your life and its meaning} 修饰 workplace。",
        "宾语从句：{how you relate to your work} 与 {how your work defines who you are} 并列作 figure out 的宾语。",
        "嵌套：第二个 how 从句内部再套 {who you are} 作 defines 的宾语。"
      ],
      "pitfall": "句首 In a workplace … 很长，主句主语 office speak 被推后，别把 workplace 当主语；defines who you are 里还嵌了一层宾语从句，要剥两层才见底。",
      "logic": "让步背景 + 转折价值（indifferent … can help）：环境冷漠，话语反而提供定位功能。",
      "pairs": [
        [
          "figure out",
          "弄清、搞明白"
        ],
        [
          "indifferent to",
          "漠不关心"
        ],
        [
          "defines who you are",
          "界定你的身份"
        ],
        [
          "relate to",
          "与……的关系"
        ]
      ],
      "quiz": "figure out 后接了几个宾语从句？（两个并列的 how 从句）"
    }
  }
};

window.KAOYAN_LAB_2015.reading4 = {
  "paragraphs": {
    "y2015-r4-p1": {
      "role": "P1 · 就业数据利好",
      "gist": "6 月新增 28.8 万岗位、失业率降至 6.1%，被普遍当作好消息，作者认可这一判断但只给当下的评价。"
    },
    "y2015-r4-p2": {
      "role": "P2 · 转折：被忽视的一面",
      "gist": "就业图景还有被大体忽视的一面——自称自愿做兼职的人数同比大增。"
    },
    "y2015-r4-p3": {
      "role": "P3 · 区分自愿与否",
      "gist": "必须先区分两类兼职：自愿兼职是主动选择，非自愿兼职是别无选择，后者才是劳动力市场疲软的证据。"
    },
    "y2015-r4-p4": {
      "role": "P4 · 非自愿兼职走势",
      "gist": "非自愿兼职 6 月小幅上升，但总体方向向下，且仍远高于衰退前水平。"
    },
    "y2015-r4-p5": {
      "role": "P5 · 统计口径",
      "gist": "自愿与否全靠受访者自述：调查以 35 小时为界，再追问少工时是主动选择还是别无选择。"
    },
    "y2015-r4-p6": {
      "role": "P6 · 与医改的关联",
      "gist": "医改的目的之一就是让人脱离雇主也能投保，而在医改之前，重症者只能靠提供医保的工作。"
    },
    "y2015-r4-p7": {
      "role": "P7 · 医改成效",
      "gist": "医改已让逾千万人经医疗补助或交易所参保，就业与保险之间不再挂钩。"
    }
  },
  "sentences": {
    "y2015-r4-p1-s1": {
      "trim": "Many people talked of the 288,000 new jobs {the Labor Department reported (for June)}, along with the drop (in the unemployment rate) (to 6.1 percent), as good news.",
      "trunk": "Many people talked of the 288,000 new jobs … as good news.",
      "trunkZh": "许多人都把这 28.8 万个新岗位当作好消息来谈论。",
      "hidden": "定语从句内主干：the Labor Department reported the jobs for June（关系词省略，reported 后缺宾语）。",
      "translation": "许多人都把劳工部报告的 6 月新增 28.8 万个岗位、以及失业率降至 6.1% 一事，当作好消息来谈论。",
      "verbRestore": "the drop in the unemployment rate 还原成动作即 the unemployment rate dropped（失业率下降了），是“变化”而不是一个静态名词。",
      "grammar": [
        "主句：主语 Many people，谓语 talked of，宾语 the 288,000 new jobs，as good news 作宾语补足语。",
        "定语从句：{the Labor Department reported for June} 修饰 jobs，关系代词 which/that 省略，reported 后留空位作宾语。",
        "介词短语：(for June) 限定 reported 的时间；(in the unemployment rate) 修饰 drop；(to 6.1 percent) 说明下降的落点。",
        "并列：along with 把 the drop 与 the new jobs 并列，同为 talked of 的宾语，因此 as good news 同时评价这两件事。",
        "名词化：the drop in … 等于 the rate dropped，读时先还原成动作再判断褒贬。"
      ],
      "pitfall": "真正难点是谓语 talked of 与宾补 as good news 之间插了 30 来个词（定语从句 + along with 并列 + 两个介词短语）。先锁死 talked of … as good news 这个框架，中间一律当填充内容。",
      "logic": "态度（正面）：把数据定性为 good news，作者随后用 were right 予以认可。",
      "pairs": [
        [
          "talked of … as good news",
          "regarded … as positive（视为利好）"
        ],
        [
          "the drop in the unemployment rate",
          "the unemployment rate fell（失业率下降）"
        ],
        [
          "new jobs",
          "job gains（新增岗位）"
        ]
      ],
      "quiz": "as good news 评价的是哪个成分？（the 288,000 new jobs 与 the drop 这一整串宾语，不只新岗位）"
    },
    "y2015-r4-p1-s2": {
      "trim": "And they were right.",
      "trunk": "They were right.",
      "trunkZh": "他们（这样看）是对的。",
      "hidden": "",
      "translation": "而他们这样看是对的。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 they，系动词 were，表语 right；And 承接上句，表顺承并列。",
        "指代：they 回指上句的 Many people，评价对象仍是那句里的就业数据。",
        "省略：right 后省略了 in thinking so 一类介词短语，靠上文补足。",
        "时态：一般过去时 were，与上句 talked 一致，评价的是当时那个判断。"
      ],
      "pitfall": "全句只有四个词，难点全在省略与指代：right 后面省掉了介词短语，they 回指上句主语。读成“他们（把这事看成好消息）没有看错”，而不是孤立的“他们是对的”。",
      "logic": "态度（肯定）：作者认可公众的乐观判断。",
      "pairs": [
        [
          "And",
          "顺承并列，进一步确认上句"
        ],
        [
          "were right",
          "were correct（判断正确）"
        ]
      ],
      "quiz": "they 指谁？（上句的 Many people，即把数据当好消息的那群人）"
    },
    "y2015-r4-p1-s3": {
      "trim": "(For now) it appears {the economy is creating jobs (at a decent pace)}.",
      "trunk": "It appears (that) …",
      "trunkZh": "看起来……（it 为形式主语，真主语是后面整个从句）。",
      "hidden": "主语从句主干：the economy is creating jobs at a decent pace。",
      "translation": "就目前来看，经济似乎在以还算不错的速度创造就业岗位。",
      "verbRestore": "",
      "grammar": [
        "主句：形式主语 it，谓语 appears，真正的主语是后面省略 that 的主语从句。",
        "主语从句：{the economy is creating jobs at a decent pace}，用现在进行时强调“正在持续”的过程。",
        "介词短语：(For now) 作时间状语，把结论压在当下；(at a decent pace) 作方式状语修饰 creating。",
        "时态配合：appears 一般现在时表当前判断，is creating 现在进行时表进行中的趋势。"
      ],
      "pitfall": "it 不是代词，别再去找它指代谁；它是形式主语，谓语 appears 用单数。真主语是从句，其内部主谓是 the economy is creating。",
      "logic": "态度（有限乐观）：For now 给结论装了时间闸门，只对当前负责。",
      "pairs": [
        [
          "For now",
          "for the time being（就目前而言）"
        ],
        [
          "at a decent pace",
          "at a reasonable rate（以尚可的速度）"
        ],
        [
          "appears",
          "seems（似乎）"
        ]
      ],
      "quiz": "it 指代什么？（形式主语，真正主语是 the economy is creating jobs … 这个从句）"
    },
    "y2015-r4-p1-s4": {
      "trim": "We still have a long way [to go] [to get back (to full employment)], but (at least) we are now finally moving forward (at a faster pace).",
      "trunk": "We have a long way to go, but we are moving forward.",
      "trunkZh": "我们还有很长的路要走，但我们正在前进。",
      "hidden": "",
      "translation": "要回到充分就业，我们仍有很长的路要走，但至少现在我们终于在以更快的速度向前推进了。",
      "verbRestore": "at a faster pace 还原成动作即 we are moving faster（我们在加速），速度名词背后是移动这个动词。",
      "grammar": [
        "并列句：but 连接两个分句，前句 We still have a long way to go，后句 we are … moving forward。",
        "非谓语（不定式）：[to go] 作 way 的后置定语；[to get back to full employment] 作目的状语，说明走这段路要达成什么。",
        "介词短语：(to full employment) 作 get back 的方向状语；(at a faster pace) 作速度状语；(at least) 为插入性限定。",
        "副词叠加：now finally 连用，把“转折发生在当下、而且是好不容易才发生”这层意思压进去。"
      ],
      "pitfall": "a long way 后面两个 to do 功能完全不同：to go 是 way 的定语，to get back 是目的状语，别当成并列不定式。判断办法是看 to get back 能不能挪到句首当“为了……”。",
      "logic": "转折让步（but）：先承认差距，再把重心落在“终于加速”上；at least 进一步压低期待值。",
      "pairs": [
        [
          "a long way to go",
          "still a lot to be done（仍有很大差距）"
        ],
        [
          "get back to full employment",
          "return to full employment（回到充分就业）"
        ],
        [
          "moving forward",
          "making progress（向前推进）"
        ]
      ],
      "quiz": "a long way 后的 to go 与 to get back 各是什么成分？（前者定语，后者目的状语）"
    },
    "y2015-r4-p2-s1": {
      "trim": "(However), there is another important part (of the jobs picture) {that was largely overlooked}.",
      "trunk": "There is another important part.",
      "trunkZh": "还有另一个重要部分。",
      "hidden": "定语从句主干：that（指 the part）was largely overlooked。",
      "translation": "然而，就业图景中还有另一个重要部分，在很大程度上被忽视了。",
      "verbRestore": "was overlooked 本身就是被动动作，还原成主动即 people largely overlooked it（人们大体上没看见它）。",
      "grammar": [
        "主句：There be 句型，there is，主语为 another important part。",
        "定语从句：{that was largely overlooked} 修饰 part，that 作从句主语，谓语为被动语态。",
        "介词短语：(of the jobs picture) 后置修饰 part，界定是哪一幅图景里的部分。",
        "逻辑副词：(However) 独立成分，实现段与段之间的转折。"
      ],
      "pitfall": "两个坑：一是 There be 的主语在 is 之后，谓语单数与 another part 一致；二是定语从句被 of 短语隔开，先行词是 part 而不是 the jobs picture。",
      "logic": "转折（However）：从前段的“好消息”翻到“被忽视的一面”，为下文立靶。",
      "pairs": [
        [
          "another important part",
          "one more aspect（另一个方面）"
        ],
        [
          "was largely overlooked",
          "was neglected（被忽视）"
        ],
        [
          "the jobs picture",
          "the employment situation（就业全貌）"
        ]
      ],
      "quiz": "定语从句 that was largely overlooked 修饰谁？（another important part，不是 the jobs picture）"
    },
    "y2015-r4-p2-s2": {
      "trim": "There was a big jump (in the number of people) {who report [voluntarily working part-time]}.",
      "trunk": "There was a big jump.",
      "trunkZh": "出现了一次大幅上升。",
      "hidden": "定语从句主干：who report voluntarily working part-time（report 后接动名词作宾语）。",
      "translation": "自称自愿从事兼职工作的人数出现了大幅上升。",
      "verbRestore": "a big jump in the number of people 还原成动作即 the number of people jumped（人数猛增），jump 在这里是“激增”不是“跳跃”。",
      "grammar": [
        "主句：There be 句型，There was，主语 a big jump。",
        "介词短语：(in the number of people) 说明这次跃升发生在哪个量上。",
        "定语从句：{who report …} 修饰 people，who 作从句主语，report 后接动名词。",
        "非谓语（动名词）：[voluntarily working part-time] 作 report 的宾语，表示“自称正在做”。"
      ],
      "pitfall": "三个易错点叠在一句：jump 是数量激增不是跳槽；who 的先行词是 people 不是 number；report 后面是动名词不是从句，不要再等 that。",
      "logic": "客观陈述，接上句给出“被忽视的一面”的具体内容。",
      "pairs": [
        [
          "a big jump",
          "a sharp increase（大幅上升）"
        ],
        [
          "voluntarily",
          "by choice（自愿地）"
        ],
        [
          "report working part-time",
          "say they work part-time（自称做兼职）"
        ]
      ],
      "quiz": "report 后面接的是什么形式？（动名词短语 voluntarily working part-time，作宾语）"
    },
    "y2015-r4-p2-s3": {
      "trim": "This figure is now 830,000（4.4 percent）(above its year ago level).",
      "trunk": "This figure is now 830,000（4.4 percent）.",
      "trunkZh": "这一数字目前是 83 万（4.4%）。",
      "hidden": "",
      "translation": "这一数字目前比一年前的水平高出 83 万（4.4%）。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 This figure，系动词 is，表语 830,000（4.4 percent），now 为时间副词。",
        "介词短语：(above its year ago level) 作比较状语，说明 83 万是“高出”的差量而非总量。",
        "数字关系：830,000 是绝对增量，括号内 4.4 percent 是同一件事的相对增幅，二者不是两组数据。",
        "名词短语：its year ago level 中 year ago 作前置定语修饰 level，its 指这一数字所属的统计对象。"
      ],
      "pitfall": "关键是把 is 830,000 与 above 连起来读：漏掉 above，意思就从“高出 83 万”错成“总数是 83 万”；括号里的百分比是同位补充，不是另一个统计口径。",
      "logic": "",
      "pairs": [
        [
          "This figure",
          "this number（这一数字）"
        ],
        [
          "above its year ago level",
          "higher than a year earlier（高于一年前）"
        ],
        [
          "830,000 (4.4 percent)",
          "绝对增量与相对增幅并列"
        ]
      ],
      "quiz": "83 万是总量还是增量？（增量，靠 above its year ago level 判定）"
    },
    "y2015-r4-p3-s1": {
      "trim": "[Before explaining the connection (to the Obamacare)], it is worth making an important distinction.",
      "trunk": "It is worth making an important distinction.",
      "trunkZh": "值得做一处重要的区分。",
      "hidden": "",
      "translation": "在解释这种联系与奥巴马医改的关联之前，有必要先做一处重要的区分。",
      "verbRestore": "making a distinction 还原成动作即 we distinguish two kinds（我们把两类分开），distinction 是动作的名词化。",
      "grammar": [
        "主句：形式主语 it，系动词 is，表语 worth，真正主语是动名词短语 making an important distinction。",
        "非谓语（介词 + 动名词）：[Before explaining the connection to the Obamacare] 作时间状语，逻辑主语与主句一致（我们）。",
        "介词短语：(to the Obamacare) 修饰 connection，说明“与什么的关联”。",
        "固定句型：it is worth doing sth，worth 后只能接动名词，不能接 to do。"
      ],
      "pitfall": "两处误判最常见：把 it 当成代词去找指代（其实是形式主语）；把 Before 当成连词等一个从句（后面跟的是动名词，属介词短语）。",
      "logic": "铺垫：先立区分，再谈关联，属于行文上的方法论提示。",
      "pairs": [
        [
          "it is worth",
          "it is necessary to（值得、有必要）"
        ],
        [
          "making a distinction",
          "drawing a line（作出区分）"
        ],
        [
          "the connection to",
          "the link with（与……的关联）"
        ]
      ],
      "quiz": "worth 后面为什么用 making 而不是 to make？（it is worth doing 为固定句型）"
    },
    "y2015-r4-p3-s2": {
      "trim": "Many people {who work part-time jobs} actually want full-time jobs.",
      "trunk": "Many people want full-time jobs.",
      "trunkZh": "许多人想要全职工作。",
      "hidden": "定语从句主干：who work part-time jobs。",
      "translation": "许多做着兼职工作的人，其实想要的是全职工作。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 Many people，谓语 want，宾语 full-time jobs，actually 为评注性副词。",
        "定语从句：{who work part-time jobs} 修饰 people，who 作从句主语。",
        "对比：work part-time（现状）与 want full-time（意愿）构成反差，是 actually 的落点。"
      ],
      "pitfall": "actually 不是“其实没这回事”的让步，而是揭穿表面身份与真实意愿的落差：正在做兼职 ≠ 想干兼职。别把 part-time 误当成他们的选择。",
      "logic": "对比（actually）：身份是兼职，意愿却是全职，直接反驳“自愿”的表象。",
      "pairs": [
        [
          "actually want",
          "in fact desire（其实想要）"
        ],
        [
          "part-time jobs",
          "兼职岗位"
        ],
        [
          "full-time jobs",
          "全职岗位"
        ]
      ],
      "quiz": "actually 在这里对比的是哪两点？（work part-time 的现状与 want full-time 的意愿）"
    },
    "y2015-r4-p3-s3": {
      "trim": "They take part-time work {because this is all {they can get}}.",
      "trunk": "They take part-time work.",
      "trunkZh": "他们接受兼职工作。",
      "hidden": "原因从句主干：this is all；内层定语从句：they can get（关系代词 that 省略）。",
      "translation": "他们之所以接受兼职，是因为这已经是他们能拿到的全部了。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 They，谓语 take，宾语 part-time work。",
        "原因状语从句：{because this is all …} 修饰 take，说明为什么只能接受。",
        "定语从句：{they can get} 修饰 all，关系代词 that 省略；先行词为 all 时关系词只能用 that。",
        "表语：this is all，all 在此等于 the only thing，this 回指前面说的兼职机会。"
      ],
      "pitfall": "all 后面省了 that，而且先行词是 all 时不能用 which，这是固定规则。读不通时把 all they can get 还原成 the only thing that they can get，意思立刻清楚。",
      "logic": "因果（because）：不是选择兼职，而是没有别的选择。",
      "pairs": [
        [
          "take part-time work",
          "accept part-time jobs（接受兼职）"
        ],
        [
          "all they can get",
          "the only thing available（只能拿到这些）"
        ],
        [
          "this is all",
          "that is the limit（到顶了）"
        ]
      ],
      "quiz": "all 后面省略了什么？（关系代词 that，即 all that they can get）"
    },
    "y2015-r4-p3-s4": {
      "trim": "An increase (in involuntary part-time work) is evidence (of weakness) (in the labor market), and it means {that many people will be having a very hard time [making ends meet]}.",
      "trunk": "An increase is evidence, and it means that …",
      "trunkZh": "增长是证据，而且它意味着……",
      "hidden": "宾语从句主干：many people will be having a very hard time。",
      "translation": "非自愿兼职的增加是劳动力市场疲软的证据，它也意味着许多人将很难维持生计。",
      "verbRestore": "an increase in involuntary part-time work 还原成 involuntary part-time work increased；evidence of weakness 还原成 the labor market is weak。",
      "grammar": [
        "并列句：and 连接两个分句，前句 An increase … is evidence，后句 it means that …。",
        "介词短语链：(in involuntary part-time work) 修饰 increase；(of weakness) 修饰 evidence；(in the labor market) 修饰 weakness，三层 of/in 逐级定位。",
        "宾语从句：{that many people will be having a very hard time …} 作 means 的宾语。",
        "非谓语（动名词）：[making ends meet] 紧跟 a hard time，构成 have a hard time doing sth 固定搭配。",
        "时态：will be having 将来进行时，强调届时持续处在困难状态。"
      ],
      "pitfall": "evidence 后面连着挂了三个介词短语，容易读成一串不知道谁修饰谁。策略是先按 and 把句子劈成两半，再在每半句里由后往前剥：in the labor market → weakness → evidence。",
      "logic": "递进（and it means）：从“这是证据”加码到“它意味着什么后果”。",
      "pairs": [
        [
          "involuntary part-time work",
          "非自愿兼职"
        ],
        [
          "evidence of weakness",
          "a sign of a weak market（疲软的迹象）"
        ],
        [
          "making ends meet",
          "covering basic expenses（维持生计）"
        ]
      ],
      "quiz": "making ends meet 修饰什么？（a very hard time，固定搭配 have a hard time doing sth）"
    },
    "y2015-r4-p4-s1": {
      "trim": "There was an increase (in involuntary part-time) (in June), but the general direction has been down.",
      "trunk": "There was an increase, but the direction has been down.",
      "trunkZh": "出现了增长，但总体方向一直是向下的。",
      "hidden": "",
      "translation": "6 月非自愿兼职有所增加，但总体趋势一直在下降。",
      "verbRestore": "an increase 还原成 it increased；the general direction has been down 还原成 it has generally been falling。",
      "grammar": [
        "并列句：but 连接两个分句，前句 There was an increase，后句 the general direction has been down。",
        "介词短语：(in involuntary part-time) 限定增长的对象；(in June) 限定时间。",
        "时态对比：was（一般过去，讲单月事实）对 has been（现在完成，讲长期趋势），这正是 but 的分量所在。",
        "表语：down 为副词作表语，表示持续下行的状态。"
      ],
      "pitfall": "看似自相矛盾，其实是两个维度：in June 是点（单月回升），the general direction 是线（长期下行）。抓住 has been down 的完成时，就知道作者立场在后半句。",
      "logic": "转折（but）：单月反弹只是噪声，总体下行才是结论。",
      "pairs": [
        [
          "There was an increase",
          "it rose（有所上升）"
        ],
        [
          "the general direction",
          "the overall trend（总体趋势）"
        ],
        [
          "has been down",
          "has been declining（持续下降）"
        ]
      ],
      "quiz": "单月上升与总体下降为什么不冲突？（一个是 6 月的点数据，一个是 general direction 的长期趋势）"
    },
    "y2015-r4-p4-s2": {
      "trim": "Involuntary part-time employment is still far higher (than before the recession), but it is down by 640,000（7.9 percent）(from its year ago level).",
      "trunk": "Involuntary part-time employment is still far higher, but it is down.",
      "trunkZh": "非自愿兼职就业仍远高于（衰退前），但已经降下来了。",
      "hidden": "",
      "translation": "非自愿兼职就业仍远高于衰退前的水平，但比一年前减少了 64 万（7.9%）。",
      "verbRestore": "",
      "grammar": [
        "并列句：but 连接两个分句，前句 is still far higher，后句 it is down。",
        "比较结构：(than before the recession) 与 higher 搭配，far 修饰比较级；(from its year ago level) 与 down 搭配，交代相对基准。",
        "介词短语：(by 640,000（7.9 percent）) 表下降幅度，by 标记差量。",
        "时态：两个 is 都是现在时，一个说存量仍高，一个说同比在降。"
      ],
      "pitfall": "两个比较基准不同，混成一个就读成自相矛盾：higher than 比的是“衰退前”，down from 比的是“一年前”。做题时先分别标出 than 和 from 的对象。",
      "logic": "转折（but）：绝对水平仍高是让步，同比改善才是重点。",
      "pairs": [
        [
          "far higher than",
          "still well above（仍远高于）"
        ],
        [
          "before the recession",
          "pre-recession（衰退之前）"
        ],
        [
          "down by 640,000",
          "decreased by 640,000（减少了 64 万）"
        ]
      ],
      "quiz": "higher 与 down 各自的比较基准是什么？（higher than before the recession；down from its year ago level）"
    },
    "y2015-r4-p5-s1": {
      "trim": "We know the difference (between voluntary and involuntary part-time employment) {because people tell us}.",
      "trunk": "We know the difference.",
      "trunkZh": "我们知道这个区别。",
      "hidden": "原因从句主干：people tell us。",
      "translation": "我们之所以能区分自愿与非自愿兼职，是因为人们会告诉我们。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 We，谓语 know，宾语 the difference。",
        "介词短语：(between voluntary and involuntary part-time employment) 后置修饰 difference，指明是哪两者之间的区别。",
        "原因状语从句：{because people tell us} 修饰 know，交代认知的来源。",
        "省略：tell us 后省略了 which one it is 一类内容，靠上文补足。"
      ],
      "pitfall": "between A and B 的长定语把 know 和 because 隔开，容易读丢。更关键的是问对问题：because 从句回答的是“凭什么知道”，不是“为什么会有这个区别”。",
      "logic": "因果（because）：区分依据来自受访者的自述，而不是调查者的观察。",
      "pairs": [
        [
          "the difference between",
          "the distinction between（……之间的区别）"
        ],
        [
          "voluntary and involuntary",
          "自愿与非自愿"
        ],
        [
          "people tell us",
          "self-reported（由本人告知）"
        ]
      ],
      "quiz": "because 从句说明的是什么？（我们凭什么知道这个区别，而不是区别为何存在）"
    },
    "y2015-r4-p5-s2": {
      "trim": "The survey [used (by the Labor Department)] asks people {if they worked less than 35 hours (in the reference week)}.",
      "trunk": "The survey asks people.",
      "trunkZh": "这项调查询问人们。",
      "hidden": "宾语从句主干：they worked less than 35 hours in the reference week。",
      "translation": "劳工部采用的这项调查会询问受访者：在参照周内，工作时间是否少于 35 小时。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 The survey，谓语 asks，宾语 people。",
        "非谓语（过去分词）：[used by the Labor Department] 作后置定语修饰 survey，相当于 which is used by …。",
        "宾语从句：{if they worked less than 35 hours …} 作 asks 的直接宾语，if 表“是否”。",
        "介词短语：(in the reference week) 限定时间范围，是统计口径的关键。"
      ],
      "pitfall": "used 是过去分词定语，不是谓语，真正的谓语是后面的 asks；if 在这里是“是否”，不是“如果”。这两点看错，整句结构就散了。",
      "logic": "",
      "pairs": [
        [
          "the survey used by",
          "the survey conducted by（所采用的调查）"
        ],
        [
          "asks people if",
          "asks respondents whether（询问受访者是否）"
        ],
        [
          "the reference week",
          "统计参照周"
        ]
      ],
      "quiz": "used 在本句作什么成分？（过去分词后置定语修饰 survey，不是谓语）"
    },
    "y2015-r4-p5-s3": {
      "trim": "{If the answer is “yes,”} they are classified (as working part-time).",
      "trunk": "They are classified as working part-time.",
      "trunkZh": "他们被归类为从事兼职工作。",
      "hidden": "条件从句主干：the answer is “yes”。",
      "translation": "如果回答是“是”，他们就会被归类为从事兼职工作。",
      "verbRestore": "are classified as 还原成动作即 the survey puts them in the part-time group（调查把他们归入兼职一类）。",
      "grammar": [
        "条件状语从句：{If the answer is “yes,”} 修饰主句，构成分类的前提。",
        "主句：主语 they，谓语 are classified，被动语态，施动者（调查方）省略。",
        "介词短语：(as working part-time) 与 classify 搭配，as 引出分类结果，working 为动名词。",
        "引号内 yes 为受访者原话，作表语。"
      ],
      "pitfall": "are classified 是被动，they 是受事不是施事，别读成“他们去分类”；as 后面接动名词短语表示“被归为哪一类”，不是原因状语。",
      "logic": "条件（if）：只要回答“是”，就进入兼职统计。",
      "pairs": [
        [
          "are classified as",
          "are categorized as（被归为）"
        ],
        [
          "the answer is yes",
          "回答为“是”"
        ],
        [
          "working part-time",
          "从事兼职"
        ]
      ],
      "quiz": "are classified 的施动者是谁？（调查方，被省略；they 是受事）"
    },
    "y2015-r4-p5-s4": {
      "trim": "The survey then asks {whether they worked less than 35 hours (in that week) {because they wanted [to work less than full time]} or {because they had no choice}}.",
      "trunk": "The survey asks whether …",
      "trunkZh": "调查询问他们是否……",
      "hidden": "宾语从句主干：they worked less than 35 hours；两个 because 从句由 or 并列，形成二选一。",
      "translation": "调查随后会问：那一周工作时间少于 35 小时，是因为他们想少干一点，还是因为别无选择。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 The survey，谓语 asks，宾语为 whether 引导的从句。",
        "宾语从句：{whether they worked less than 35 hours …}，whether … or … 引出两种互斥原因。",
        "原因状语从句并列：{because they wanted to work less than full time} 与 {because they had no choice} 由 or 连接，分别对应自愿与非自愿。",
        "非谓语（不定式）：[to work less than full time] 作 wanted 的宾语。",
        "介词短语：(in that week) 限定时间，与上句 reference week 呼应。"
      ],
      "pitfall": "最容易错的是把两个 because 当成叠加原因（既想少干又别无选择）。其实是 or 连接的二选一，而这正是判定自愿与否的分水岭，读时先把 whether A or B 的骨架拎出来。",
      "logic": "选择（whether … or）：两种原因对应两种统计归类，非此即彼。",
      "pairs": [
        [
          "whether … or",
          "是……还是……（二选一）"
        ],
        [
          "wanted to work less",
          "主动想少工作"
        ],
        [
          "had no choice",
          "别无选择"
        ]
      ],
      "quiz": "两个 because 是什么关系？（由 or 连接的二选一，不是同时成立）"
    },
    "y2015-r4-p5-s5": {
      "trim": "They are only classified (as voluntary part-time workers) {if they tell the survey taker {they chose [to work less than 35 hours a week]}}.",
      "trunk": "They are only classified as voluntary part-time workers.",
      "trunkZh": "他们才会被归为自愿兼职者。",
      "hidden": "条件从句主干：they tell the survey taker …；内层宾语从句：they chose to work less than 35 hours a week。",
      "translation": "只有当他们告诉调查员自己是主动选择每周工作少于 35 小时，才会被归为自愿兼职者。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 they，谓语 are classified，被动语态，as voluntary part-time workers 为分类结果。",
        "条件状语从句：{if they tell the survey taker …} 修饰 classified，only 提前把条件收紧为唯一条件。",
        "宾语从句（省略 that）：{they chose to work less than 35 hours a week} 作 tell 的宾语，构成 tell sb sth 双宾语。",
        "非谓语（不定式）：[to work less than 35 hours a week] 作 chose 的宾语。"
      ],
      "pitfall": "only 与 if 分开写，合起来才是“只有……才……”的强限定；tell 后面是双宾语（the survey taker + 从句），别把 the survey taker 误当成从句主语。",
      "logic": "条件限定（only if）：门槛是受访者自述为“主动选择”。",
      "pairs": [
        [
          "only … if",
          "只有……才……"
        ],
        [
          "are classified as",
          "are counted as（被计入）"
        ],
        [
          "chose to work less",
          "主动选择少工作"
        ]
      ],
      "quiz": "only 限定的是哪个成分？（if 条件从句，构成 only if 的强限定）"
    },
    "y2015-r4-p6-s1": {
      "trim": "The issue (of voluntary part-time) relates to Obamacare {because one (of the main purposes) was [to allow people to get insurance (outside of employment)]}.",
      "trunk": "The issue relates to Obamacare.",
      "trunkZh": "这个问题与奥巴马医改有关。",
      "hidden": "原因从句主干：one of the main purposes was to allow people to get insurance。",
      "translation": "自愿兼职这一问题与奥巴马医改相关，因为其主要目的之一，就是让人们能在就业之外获得保险。",
      "verbRestore": "the issue of voluntary part-time 还原成动作即 the question whether part-time is voluntary（兼职是否出于自愿这个问题）。",
      "grammar": [
        "主句：主语 The issue，谓语 relates to，宾语 Obamacare。",
        "介词短语：(of voluntary part-time) 修饰 issue，指明是哪一议题。",
        "原因状语从句：{because one of the main purposes was to allow …} 修饰 relates to，交代关联所在。",
        "非谓语（不定式）：[to allow people to get insurance] 作表语；get 前省略 to，作 allow 的宾语补足语。",
        "介词短语：(outside of employment) 修饰 get insurance，点明“不靠雇主”。"
      ],
      "pitfall": "从句里 one of the main purposes 的 purposes 是“医改的目的”，不是“兼职的目的”，主语归属一错整句就歪。另外 allow sb to do 的 to 不能丢，而 get 前的 to 是被 allow 吃掉的。",
      "logic": "因果（because）：把兼职议题挂到医改的立法目标上。",
      "pairs": [
        [
          "relates to",
          "is connected with（与……相关）"
        ],
        [
          "the main purposes",
          "主要目的"
        ],
        [
          "outside of employment",
          "not through a job（不依赖就业）"
        ]
      ],
      "quiz": "one of the main purposes 是谁的目的？（奥巴马医改的目的）"
    },
    "y2015-r4-p6-s2": {
      "trim": "(For many people), <especially those (with serious health conditions) or family members (with serious health conditions)>, (before Obamacare) the only way [to get insurance] was (through a job) {that provided health insurance}.",
      "trunk": "The only way was through a job.",
      "trunkZh": "唯一的途径是通过一份工作。",
      "hidden": "定语从句主干：that provided health insurance。",
      "translation": "对许多人来说——尤其是那些本人或家人患有严重疾病的人——在奥巴马医改之前，获得保险的唯一途径就是找一份提供医保的工作。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 the only way，系动词 was，表语 through a job（介词短语作表语）。",
        "同位语：<especially those … or family members …> 解释 many people 的具体所指，其中两个 (with …) 分别修饰 those 与 family members。",
        "介词短语：(For many people) 划定人群；(before Obamacare) 限定时间；(through a job) 表途径。",
        "非谓语（不定式）：[to get insurance] 修饰 way，说明是哪方面的途径。",
        "定语从句：{that provided health insurance} 修饰 job，that 作从句主语。"
      ],
      "pitfall": "主语 the only way 与谓语 was 之间塞了同位语和两个状语，先跳过这些把 way 与 was 接上；those 后省略了 people with serious health conditions，别去找先行词。",
      "logic": "对比铺垫（before Obamacare）：为下一段的“如今”作反衬。",
      "pairs": [
        [
          "the only way",
          "the sole route（唯一途径）"
        ],
        [
          "serious health conditions",
          "重病、严重健康问题"
        ],
        [
          "provided health insurance",
          "offered coverage（提供医保）"
        ]
      ],
      "quiz": "主语 the only way 的谓语在哪？（was，被同位语和时间状语隔开）"
    },
    "y2015-r4-p7-s1": {
      "trim": "(However), Obamacare has allowed more than 12 million people [to either get insurance (through Medicaid or the exchanges)].",
      "trunk": "Obamacare has allowed more than 12 million people to get insurance.",
      "trunkZh": "奥巴马医改已让 1200 多万人得以获得保险。",
      "hidden": "",
      "translation": "然而，奥巴马医改已使 1200 多万人得以通过医疗补助计划或保险交易所获得保险。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 Obamacare，谓语 has allowed，宾语 more than 12 million people，后接不定式作宾补。",
        "非谓语（不定式）：[to either get insurance …] 作宾语补足语；either … or … 并列两个渠道。",
        "介词短语：(through Medicaid or the exchanges) 修饰 get insurance，说明投保渠道。",
        "时态：has allowed 现在完成时，强调从过去累计到现在的成果。"
      ],
      "pitfall": "either 的位置在 to 之后，它管的是 or 两边的“渠道”，不是两个动作；allow sb to do 的 to 不能省，去掉就读成 allowed people get。",
      "logic": "转折（However）+ 成果递进：与上段“医改前只能靠工作”正面反转。",
      "pairs": [
        [
          "has allowed",
          "has enabled（使……得以）"
        ],
        [
          "more than 12 million people",
          "over 12 million（逾一千二百万）"
        ],
        [
          "through Medicaid or the exchanges",
          "经由医疗补助或交易所"
        ]
      ],
      "quiz": "either 并列的是哪两个成分？（through Medicaid 与 the exchanges 两条渠道）"
    },
    "y2015-r4-p7-s2": {
      "trim": "These are people {who may previously have felt the need [to get a full-time job {that provided insurance}] [in order to cover themselves and their families]}.",
      "trunk": "These are people.",
      "trunkZh": "这些人（就是这样的人）。",
      "hidden": "定语从句主干：who may previously have felt the need to get a full-time job。",
      "translation": "这些人过去可能觉得自己必须找一份提供保险的全职工作，才能让自己和家人有保障。",
      "verbRestore": "the need to get a full-time job 还原成 they felt they needed to get a job（他们感到自己不得不找一份工作）。",
      "grammar": [
        "主句：主语 These，系动词 are，表语 people，后接定语从句。",
        "定语从句：{who may previously have felt the need …} 修饰 people；may 表推测，previously 指医改之前。",
        "非谓语（不定式）：[to get a full-time job] 修饰 need，是“需求的内容”；[in order to cover …] 作目的状语。",
        "定语从句：{that provided insurance} 修饰 job，that 作从句主语。",
        "时态：may … have felt 为“情态动词 + 完成式”，表示对过去状态的推测。"
      ],
      "pitfall": "一个 who 从句里套了两个不定式加一个定语从句。功能要分清：to get 说明 need 的内容，in order to cover 说明找工作的目的，二者不能互换也不能并列。",
      "logic": "对比（previously）：这些人如今处境已不同于过去，为下句的“脱钩”作反衬。",
      "pairs": [
        [
          "felt the need",
          "认为有必要（感到必须）"
        ],
        [
          "in order to cover",
          "so as to protect（为了保障）"
        ],
        [
          "provided insurance",
          "offered coverage（提供保险）"
        ]
      ],
      "quiz": "to get 与 in order to cover 分别是什么成分？（前者修饰 need，后者是目的状语）"
    },
    "y2015-r4-p7-s3": {
      "trim": "(With Obamacare) there is no longer a link (between employment and insurance).",
      "trunk": "There is no longer a link.",
      "trunkZh": "不再存在这种关联。",
      "hidden": "",
      "translation": "有了奥巴马医改，就业与保险之间不再挂钩。",
      "verbRestore": "a link between A and B 还原成动作即 A and B were linked（二者原本被绑在一起），现在这个绑定被解开了。",
      "grammar": [
        "主句：There be 句型，there is，主语 a link，no longer 否定其存续。",
        "介词短语：(With Obamacare) 表条件兼伴随，相当于“在医改之下”；(between employment and insurance) 后置修饰 link。",
        "否定副词：no longer 表“从有到无”的变化，比 not 更强，隐含与过去的对比。",
        "名词化：a link 还原为 be linked，即“被绑在一起”。"
      ],
      "pitfall": "no longer 不是“没那么强”，而是“关系已断”，语气很硬；There be + no longer 的主语仍是被否定的 a link，别误读成“没有就业就没有保险”。",
      "logic": "结论（与 p6s2 的 before Obamacare 正面对照）：旧链条已经断开。",
      "pairs": [
        [
          "no longer",
          "not … any more（不再）"
        ],
        [
          "a link between",
          "a tie between（之间的关联）"
        ],
        [
          "With Obamacare",
          "在医改之下"
        ]
      ],
      "quiz": "no longer 否定的是什么？（a link 的存续，即两者已不再挂钩）"
    }
  }
};
