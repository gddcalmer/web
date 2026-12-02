/* 2016 年阅读 · 逐句手术台（docs/精读教练规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_LAB_2016 = window.KAOYAN_LAB_2016 || {};

window.KAOYAN_LAB_2016.reading1 = {
  "paragraphs": {
    "y2016-r1-p1": {
      "role": "P1 · 让步立论",
      "gist": "高中编程课不是大学学计算机的必要条件，零基础也能追上来"
    },
    "y2016-r1-p2": {
      "role": "P2 · 观点转折",
      "gist": "早期接触有益：小孩更易转变思维，拆解问题会变成常态"
    },
    "y2016-r1-p3": {
      "role": "P3 · 补充理由",
      "gist": "先学一点可避免被大学里挤爆的入门课劝退"
    },
    "y2016-r1-p4": {
      "role": "P4 · 案例举证",
      "gist": "熨斗学校课程与成人班相同，但会朝高中生兴趣调整"
    },
    "y2016-r1-p5": {
      "role": "P5 · 让步再转",
      "gist": "具体语言会过时，底层思维技能却通用于任何语言"
    },
    "y2016-r1-p6": {
      "role": "P6 · 点明目的",
      "gist": "学编程不为造程序员，而为读懂这个被电脑包围的世界"
    }
  },
  "sentences": {
    "y2016-r1-p1-s1": {
      "trim": "It’s true {that high-school coding classes aren’t essential (for [learning computer science]) (in college)}.",
      "trunk": "**It is true** …",
      "trunkZh": "确实如此……（真正的判断内容在 that 从句里）。",
      "hidden": "that 从句主干：high-school coding classes aren’t essential for learning computer science in college。",
      "translation": "诚然，高中的编程课并不是在大学学习计算机科学的必要条件。",
      "verbRestore": "essential 是形容词化的「必需」，还原成动作即「必须事先具备、不能缺」。",
      "grammar": [
        "主句：形式主语 It + 系动词 is + 表语 true，真正的主语是后置的 that 从句。",
        "主语从句：{that high-school coding classes aren’t essential …} 整体作主语，内部是主系表结构。",
        "介词短语：(for [learning computer science]) 修饰 essential，点明「对什么而言不必要」；(in college) 把场景限定在大学阶段。",
        "非谓语：动名词 [learning computer science] 作介词 for 的宾语。",
        "时态：aren’t 为一般现在时，陈述的是一般性判断而非某届学生的情况。"
      ],
      "pitfall": "It 是形式主语，别把它当成「高中编程课」；真正的主语是 that 从句。判断句的重心落在 essential 的否定上：不是「没用」，而是「不是必需」。",
      "logic": "让步（It’s true that）：先承认对方说法，为下一句 However 的转折搭台阶。",
      "pairs": [
        [
          "aren’t essential for",
          "are not necessary for / 并非必需"
        ],
        [
          "high-school coding classes",
          "coding courses taken in high school / 高中编程课"
        ],
        [
          "learning computer science in college",
          "studying computer science at university / 大学阶段学计算机"
        ]
      ],
      "quiz": "It 在句中作什么成分？（形式主语，真正主语是 that 从句）"
    },
    "y2016-r1-p1-s2": {
      "trim": "Students (without experience) can catch up (after a few introductory courses), said Tom Cortina, <the assistant dean (at Carnegie Mellon’s School of Computer Science)>.",
      "trunk": "**Students can catch up**, said Tom Cortina.",
      "trunkZh": "学生能赶上来，汤姆·科尔蒂纳说。",
      "hidden": "引语主干：Students (without experience) can catch up；said 置于主语前属新闻体倒装。",
      "translation": "卡内基梅隆大学计算机科学学院副院长汤姆·科尔蒂纳说，没有编程经验的学生在上过几门入门课程后就能赶上来。",
      "verbRestore": "experience 是名词化的「经验」，还原成「先前动手练过、接触过」这一经历。",
      "grammar": [
        "主句（引语）：Students can catch up 作 said 的宾语前置，said Tom Cortina 为「谓语 + 主语」倒装。",
        "同位语：<the assistant dean at Carnegie Mellon’s School of Computer Science> 解释 Tom Cortina 的身份。",
        "介词短语：(without experience) 后置修饰 Students；(after a few introductory courses) 作时间状语；(at Carnegie Mellon’s School of Computer Science) 修饰 the assistant dean。",
        "情态动词：can catch up 表能力，语气为「能够做到」，不是「必然做到」。",
        "语序：said + 人名 的倒装是转述动词的固定句式，主语在谓语之后。"
      ],
      "pitfall": "said 后面的人名才是说话人，Students 只是引语的主语，别把两者混成一个；同位语里又套了一层介词短语，Carnegie Mellon’s School of Computer Science 是一所学校，不是一个额外的机构。",
      "logic": "",
      "pairs": [
        [
          "catch up",
          "reach the same level / 跟上进度"
        ],
        [
          "without experience",
          "inexperienced / 零基础"
        ],
        [
          "introductory courses",
          "beginner courses / 入门课程"
        ],
        [
          "assistant dean",
          "vice dean / 副院长"
        ]
      ],
      "quiz": "said Tom Cortina 的主语是谁？（Tom Cortina；Students 只是引语里的主语）"
    },
    "y2016-r1-p2-s1": {
      "trim": "However, Cortina said, early exposure is beneficial.",
      "trunk": "**early exposure is beneficial**",
      "trunkZh": "早期接触是有益的。",
      "hidden": "Cortina said 为插入的转述语，剥掉后主句仍完整：early exposure is beneficial。",
      "translation": "不过，科尔蒂纳表示，早期接触（计算机科学）是有益的。",
      "verbRestore": "exposure 是动词 expose 的名词化，还原成「让孩子早点接触计算机科学」这一动作，其逻辑宾语在句中省略。",
      "grammar": [
        "主句：主语 early exposure，系动词 is，表语 beneficial，是极简的主系表判断句。",
        "插入语：Cortina said 夹在主语之前，只交代信息来源，不参与句子成分。",
        "名词化：exposure 由 expose 派生，后面省略了 of computer science 一类的宾语，需按上文补回。",
        "逻辑副词：However 置于句首，直接翻转上一段「并非必需」的判断。"
      ],
      "pitfall": "exposure 后面没有 of 短语，宾语要靠上文补（computer science）；Cortina said 是插入语，别把它当成与 early exposure 搭配的谓语。",
      "logic": "转折（However）：从「并非必需」转到「早期接触有益」，是全篇态度的第一个转向点。",
      "pairs": [
        [
          "early exposure",
          "early contact / 早期接触"
        ],
        [
          "beneficial",
          "helpful, advantageous / 有益的"
        ],
        [
          "However",
          "nevertheless / 话锋一转"
        ]
      ],
      "quiz": "exposure 的逻辑宾语是什么？（上文提到的 computer science，句中省略未写）"
    },
    "y2016-r1-p2-s2": {
      "trim": "{When younger kids learn computer science}, they learn {that it’s not just a confusing, endless string of letters and numbers—but a tool [to build apps], or [create artwork], or [test hypotheses]}.",
      "trunk": "**they learn that …**",
      "trunkZh": "他们认识到……（真正内容在 that 从句里）。",
      "hidden": "that 从句主干：it’s not just a string of letters and numbers—but a tool。",
      "translation": "当更小的孩子学习计算机科学时，他们会明白：它并不只是一串令人困惑、没完没了的字母和数字，而是一种能开发应用、创作艺术作品或检验假设的工具。",
      "verbRestore": "a string of letters and numbers 是名词化的通俗说法，还原成「屏幕上敲出来的一堆符号」。",
      "grammar": [
        "时间状语从句：{When younger kids learn computer science} 修饰主句谓语 learn，点明「在什么阶段」。",
        "主句：主语 they，谓语 learn，宾语为 that 引导的宾语从句。",
        "宾语从句：主系表结构 it’s not just … but …，not just … but … 是否定一半、肯定后一半的并列，重心在 but 之后。",
        "非谓语：三个不定式 [to build apps] / [create artwork] / [test hypotheses] 并列，作 a tool 的后置定语，后两个共用 to。",
        "并列：a confusing, endless string 中两个形容词并列修饰 string。"
      ],
      "pitfall": "not just … but … 不是否定「它是工具」，而是「不只是 A，更是 B」，重心在 but 后；三个 or 连接的不定式共用 to，别把 or create 读成新的谓语。",
      "logic": "转折递进（not just … but …）：先压低「字母数字」的刻板印象，再抬出「能动手做东西的工具」。",
      "pairs": [
        [
          "a confusing, endless string of letters and numbers",
          "meaningless codes / 一堆看不懂的字符"
        ],
        [
          "a tool to build apps",
          "a means of creating applications / 开发应用的手段"
        ],
        [
          "test hypotheses",
          "verify assumptions / 验证假设"
        ]
      ],
      "quiz": "not just … but … 的重心在哪一半？（but 后的 a tool）"
    },
    "y2016-r1-p2-s3": {
      "trim": "It’s not as hard (for them) [to transform their thought processes] as it is (for older students).",
      "trunk": "**It is not as hard** … **as it is** …",
      "trunkZh": "这件事对他们来说没有那么难（对年长学生则不然）。",
      "hidden": "真正主语是不定式 to transform their thought processes；比较从句里 it 指代同一件事。",
      "translation": "对他们来说，转变思维方式并不像对年龄更大的学生那样困难。",
      "verbRestore": "thought processes 是名词化的「思维过程」，还原成「他们思考问题的那套方式」；transform 即「把这套方式换掉」。",
      "grammar": [
        "主句：形式主语 It + 系动词 is + 表语 not as hard，构成 not as … as 的否定同级比较。",
        "真正主语：不定式 [to transform their thought processes] 后置，It 只是占位。",
        "比较状语从句：as it is (for older students) 与前面同级比较，it 指代 to transform their thought processes。",
        "介词短语：(for them) 与 (for older students) 分别点出比较的两方。",
        "时态：两处 is 都是一般现在时，把结论当作普遍规律。"
      ],
      "pitfall": "第一个 as 是程度副词，第二个 as 才引导比较从句；not as … as = 不如……，不是「因为不那么难」；句尾 it 指代的是「转变思维」这件事，不是前面某个名词。",
      "logic": "比较（not as … as）：年幼与年长两方对照，突出年龄小的优势。",
      "pairs": [
        [
          "transform their thought processes",
          "remodel the way of thinking / 重塑思维方式"
        ],
        [
          "not as hard … as",
          "easier than / 不如……难"
        ],
        [
          "older students",
          "students who are older / 年长的学生"
        ]
      ],
      "quiz": "句末的 it 指代什么？（to transform their thought processes）"
    },
    "y2016-r1-p2-s4": {
      "trim": "[Breaking down problems (into bite-sized chunks)] and [using code [to solve them]] becomes normal.",
      "trunk": "**Breaking down problems** … **and using code** … **becomes normal**.",
      "trunkZh": "拆解问题……并用代码解决……成为一种常态。",
      "hidden": "主语是两个动名词短语并列：breaking down problems / using code；谓语 becomes 用单数，说明整体视为一件事。",
      "translation": "把问题拆成一个个小块，再用代码把它们解决掉，这就成了他们的常态。",
      "verbRestore": "breaking down 是 break down 的动名词化，还原成「把一个大问题切成小块」这一动作；normal 是状态形容词。",
      "grammar": [
        "主句：主语为并列的两个动名词短语 [Breaking down problems …] and [using code …]，谓语 becomes，表语 normal。",
        "非谓语：动名词 Breaking down 与 using 并列作主语，因此谓语用单数 becomes。",
        "介词短语：(into bite-sized chunks) 作结果状语，说明拆到什么粒度。",
        "非谓语：不定式 [to solve them] 作 using code 的目的状语，them 回指 problems。"
      ],
      "pitfall": "主语中心不是 problems，而是两个动名词短语整体；and 连接的是 breaking down 与 using 两个 -ing 结构，不是 problems 与 code；谓语用单数 becomes 就是提示。",
      "logic": "",
      "pairs": [
        [
          "Breaking down problems into bite-sized chunks",
          "dividing a problem into small pieces / 把问题切成小块"
        ],
        [
          "becomes normal",
          "turns into a habit / 变成习以为常"
        ],
        [
          "using code to solve them",
          "applying code to tackle problems / 用代码解决问题"
        ]
      ],
      "quiz": "主语的中心是什么？（两个动名词短语 breaking down problems 与 using code，不是 problems）"
    },
    "y2016-r1-p2-s5": {
      "trim": "[Giving more children this training] could increase the number (of people) [interested in the field] and help fill the jobs gap, Cortina said.",
      "trunk": "**Giving more children this training could increase the number** … **and help fill the jobs gap**, Cortina said.",
      "trunkZh": "让更多孩子接受这种训练，可能增加……的人数，并有助于填补岗位缺口，科尔蒂纳说。",
      "hidden": "谓语的并列主干：could increase … and (could) help fill …，两个动作共用同一个动名词主语。",
      "translation": "科尔蒂纳说，让更多孩子接受这类训练，可能会增加对该领域感兴趣的人数，并有助于填补岗位缺口。",
      "verbRestore": "training 是 train 的名词化，还原成「训练孩子」；the number of people interested 是「有多少人感兴趣」的量化表述。",
      "grammar": [
        "主句：主语为动名词短语 [Giving more children this training]，谓语为并列的 could increase 与 (could) help fill。",
        "并列谓语：could increase … and help fill …，第二个 could 承前省略，共用情态动词。",
        "介词短语：(of people) 修饰 the number；(in the field) 修饰 interested；the jobs gap 作 fill 的宾语。",
        "非谓语：过去分词 [interested in the field] 后置修饰 people；[Giving …] 为动名词作主语。",
        "插入语：Cortina said 置于句尾，交代信息来源。"
      ],
      "pitfall": "Giving 是动名词作主语，不是祈使句；help 前省略了 could，与 increase 并列；interested in the field 是后置定语，别把 field 当成 increase 的宾语。",
      "logic": "推论（could）：训练扩容 → 兴趣人群扩大 → 填补岗位缺口，三步都是可能性而非必然。",
      "pairs": [
        [
          "fill the jobs gap",
          "meet the demand for workers / 填补用工缺口"
        ],
        [
          "increase the number of people interested",
          "attract more people to the field / 吸引更多人入行"
        ],
        [
          "Giving more children this training",
          "offering coding training to more kids / 让更多孩子受训"
        ],
        [
          "could",
          "may, might / 可能"
        ]
      ],
      "quiz": "help 前省略了什么？（could，与 increase 并列共用情态动词）"
    },
    "y2016-r1-p3-s1": {
      "trim": "Students also benefit (from [learning something (about coding)]) {before they get to college}, {where introductory computer-science classes are packed (to the brim)}, {which can drive the less-experienced or -determined students away}.",
      "trunk": "**Students also benefit** (from …).",
      "trunkZh": "学生也从中受益（受益于学一点编程）。",
      "hidden": "where 从句主干：classes are packed to the brim；which 从句主干：which can drive the students away。",
      "translation": "学生在进大学之前先学一点编程也会受益：大学里的计算机入门课挤得满满当当，这会把那些经验较少或决心不足的学生挤走。",
      "verbRestore": "the less-experienced or -determined students 是形容词名词化，还原成「经验少的学生、决心弱的学生」。",
      "grammar": [
        "主句：主语 Students，谓语 benefit，状语 also；(from [learning …]) 交代受益来源。",
        "时间状语从句：{before they get to college} 修饰 learning，把时间限定在入学前。",
        "非限制性定语从句：{where introductory computer-science classes are packed to the brim} 修饰 college，where = in college。",
        "非限制性定语从句：{which can drive … away} 修饰前面「课挤到极限」这一整件事，which 指代从句内容而非某个名词。",
        "非谓语：动名词 [learning something about coding] 作介词 from 的宾语；(to the brim) 表程度到顶。"
      ],
      "pitfall": "where 与 which 连着出现要注意分工：where 指地点（大学），which 指「课太满」这个事实；drive … away 是「把人挤走、劝退」，不是「开车送走」。",
      "logic": "因果（which can drive … away）：课太满 → 弱一点的学生被劝退，正好构成「先学一点」的理由。",
      "pairs": [
        [
          "packed to the brim",
          "completely full, overcrowded / 挤爆"
        ],
        [
          "the less-experienced or -determined students",
          "students with less experience or weaker resolve / 经验少或决心弱的学生"
        ],
        [
          "benefit from",
          "gain from / 从……中获益"
        ],
        [
          "drive … away",
          "discourage, push out / 劝退、挤走"
        ]
      ],
      "quiz": "which 指代什么？（前面「入门课挤到极限」这一整件事，不是 classes 这个名词）"
    },
    "y2016-r1-p4-s1": {
      "trim": "The Flatiron School, {where people pay [to learn programming]}, started (as one (of the many coding bootcamps) {that’s become popular (for adults) [looking for a career change]}).",
      "trunk": "**The Flatiron School started as one of the many coding bootcamps.**",
      "trunkZh": "熨斗学校最初是众多编程集训营中的一个。",
      "hidden": "where 从句主干：people pay to learn programming；that 从句主干：that has become popular for adults。",
      "translation": "熨斗学校是一家付费学编程的机构，它最初只是众多编程集训营之一，这类集训营在寻求转行的成年人中流行起来。",
      "verbRestore": "a career change 是名词化，还原成「换一份职业」；bootcamp 是比喻，指短期高强度的集训项目。",
      "grammar": [
        "主句：主语 The Flatiron School，谓语 started，状语 (as one of the many coding bootcamps)。",
        "非限制性定语从句：{where people pay to learn programming} 修饰 The Flatiron School，where = at the school。",
        "定语从句：{that’s become popular for adults …} 修饰 bootcamps；原文 that’s（= that has）与复数先行词不一致，属原句疏漏，按「这类训练营已流行」理解。",
        "非谓语：不定式 [to learn programming] 作 pay 的目的状语；现在分词 [looking for a career change] 后置修饰 adults。",
        "介词短语：(of the many coding bootcamps) 修饰 one；(for adults) 说明流行的对象。"
      ],
      "pitfall": "that’s = that has，与复数先行词 bootcamps 数不一致，这是原文瑕疵，不必因此怀疑先行词；started as 是「起初是」，不是「开始做」。",
      "logic": "",
      "pairs": [
        [
          "started as",
          "began as / 最初是"
        ],
        [
          "coding bootcamps",
          "short intensive programming courses / 编程集训营"
        ],
        [
          "adults looking for a career change",
          "adults seeking to switch careers / 想转行的成年人"
        ],
        [
          "pay to learn programming",
          "charge tuition for coding lessons / 付费上编程课"
        ]
      ],
      "quiz": "that’s 是什么的缩写？（that has，与复数先行词 bootcamps 不一致，属原文瑕疵）"
    },
    "y2016-r1-p4-s2": {
      "trim": "The high-schoolers get the same curriculum, but “we try to gear lessons (toward things) {they’re interested in},” said Victoria Friedman, <an instructor>.",
      "trunk": "**The high-schoolers get the same curriculum, but we try to gear lessons toward things**, said Victoria Friedman.",
      "trunkZh": "高中生上的是同样的课程，但我们努力把课对准……的东西，维多利亚·弗里德曼说。",
      "hidden": "省略关系词的定语从句主干：they’re interested in the things。",
      "translation": "高中生学的课程是一样的，但「我们会努力让课程贴合他们感兴趣的东西」，讲师维多利亚·弗里德曼说。",
      "verbRestore": "curriculum 是课程总称，无需还原；gear … toward 已是动作，意为「把课程调向某个方向」。",
      "grammar": [
        "并列主句：The high-schoolers get the same curriculum 与 we try to gear lessons … 由 but 连接，后者是引语内容。",
        "定语从句：{they’re interested in} 修饰 things，关系代词省略，in 的宾语就是被提前的先行词 things。",
        "非谓语：不定式 [to gear lessons toward things] 作 try 的宾语。",
        "同位语：<an instructor> 说明 Victoria Friedman 的身份。",
        "介词短语：(toward things) 作 gear 的方向状语。"
      ],
      "pitfall": "they’re interested in 后面没有宾语，因为先行词 things 被提到了前面，介词 in 悬空；but 之后才是说话人真正想强调的做法——课程内容对齐学生兴趣。",
      "logic": "转折（but）：课程框架相同只是铺垫，重心在「按兴趣调整教学方向」。",
      "pairs": [
        [
          "gear lessons toward things they’re interested in",
          "tailor lessons to students’ interest / 按兴趣设计课程"
        ],
        [
          "get the same curriculum",
          "follow an identical syllabus / 上同样的课"
        ],
        [
          "high-schoolers",
          "high-school students / 高中生"
        ]
      ],
      "quiz": "they’re interested in 的宾语在哪里？（被提前的先行词 things，介词 in 后悬空）"
    },
    "y2016-r1-p4-s3": {
      "trim": "(For instance), one (of the apps) {the students are developing} suggests movies (based on your mood).",
      "trunk": "**one of the apps suggests movies.**",
      "trunkZh": "其中一款应用会推荐电影。",
      "hidden": "省略关系词的定语从句主干：the students are developing the apps。",
      "translation": "举例来说，学生正在开发的其中一款应用会根据你的心情推荐电影。",
      "verbRestore": "developing 动作化为「学生正在开发」；suggests 在此不是「暗示」，而是「推荐」。",
      "grammar": [
        "主句：主语 one (of the apps)，谓语 suggests，宾语 movies。",
        "定语从句：{the students are developing} 修饰 the apps，关系代词 which/that 省略并作 developing 的宾语。",
        "介词短语：(of the apps) 修饰 one；(based on your mood) 作方式状语，说明推荐的依据。",
        "插入语：(For instance) 作举例标记，把上句结论落到一个具体产品上。",
        "时态：are developing 现在进行时，表示正在推进的项目。"
      ],
      "pitfall": "one of the apps 后面紧跟定语从句，真正的谓语 suggests 被推得很后，别把 developing 当成主句谓语；suggests 在这里是「推荐」，不是「暗示」。",
      "logic": "举例（For instance）：用具体产品证明上一句「课程贴合学生兴趣」。",
      "pairs": [
        [
          "suggests movies",
          "recommends films / 推荐影片"
        ],
        [
          "based on your mood",
          "according to how you feel / 依据心情"
        ],
        [
          "one of the apps the students are developing",
          "a student-built app / 学生开发的应用"
        ]
      ],
      "quiz": "suggests 在这句里是什么意思？（推荐，不是暗示）"
    },
    "y2016-r1-p5-s1": {
      "trim": "The students (in the Flatiron class) probably won’t drop out (of high school) and build the next Facebook.",
      "trunk": "**The students won’t drop out** … **and build** …",
      "trunkZh": "这些学生不会辍学，也不会去做出下一个 Facebook。",
      "hidden": "won’t 同时否定 drop out 与 build，第二个谓语前省略了 won’t。",
      "translation": "熨斗学校班上的学生多半不会从高中辍学，也不会去打造下一个 Facebook。",
      "verbRestore": "the next Facebook 是借代，还原成「下一个现象级科技公司」。",
      "grammar": [
        "主句：主语 The students，状语 probably，谓语为 won’t drop out 与 (won’t) build 的并列否定。",
        "介词短语：(in the Flatiron class) 后置修饰 students；(of high school) 是 drop out of 的固定搭配。",
        "并列：and 连接两个动词短语，共用同一个否定情态 won’t。",
        "借代：the next Facebook 用专名指代「下一个巨头级科技公司」。"
      ],
      "pitfall": "won’t 否定的是两个动作，build 前省略了 won’t；drop out of 是固定搭配，of 不能丢；the next Facebook 是借代，不是真要再做一家同名公司。",
      "logic": "让步铺垫（probably won’t）：先压低期待，为下文「但技能仍然有用」的转折预留空间。",
      "pairs": [
        [
          "drop out of high school",
          "quit school / 辍学"
        ],
        [
          "build the next Facebook",
          "create the next tech giant / 做出下一个科技巨头"
        ],
        [
          "probably won’t",
          "are unlikely to / 多半不会"
        ]
      ],
      "quiz": "won’t 否定几个动作？（两个：drop out 与 build，build 前省略 won’t）"
    },
    "y2016-r1-p5-s2": {
      "trim": "Programming languages have a quick turnover, so the “Ruby on Rails” language {they learned} may not even be relevant {by the time they enter the job market}.",
      "trunk": "**Programming languages have a quick turnover, so the language may not even be relevant.**",
      "trunkZh": "编程语言换代很快，所以这门语言可能连相关都谈不上。",
      "hidden": "定语从句主干：they learned the language；时间状语从句主干：they enter the job market。",
      "translation": "编程语言更新换代很快，所以他们学的那门 Ruby on Rails，到他们进入就业市场时可能已经完全用不上了。",
      "verbRestore": "turnover 是短语动词 turn over 的名词化，还原成「语言不断被换掉、更新」。",
      "grammar": [
        "并列句：前分句 Programming languages have a quick turnover，so 引出结果分句。",
        "定语从句：{they learned} 修饰 the “Ruby on Rails” language，关系代词省略并作 learned 的宾语。",
        "时间状语从句：{by the time they enter the job market} 作时间界限，by the time 后直接跟完整从句。",
        "副词：even 加强否定，not even = 连……都谈不上。",
        "名词化：turnover 由 turn over 而来，表「更替速度」。"
      ],
      "pitfall": "by the time 后直接接从句，不加 when；they learned 用过去时、they enter 用一般现在表将来，两个 they 都指学生；not even 是「连……都不」，不是「甚至不」的反向强调。",
      "logic": "因果（so）：语言换代快 → 所学语言可能过时，为下一句 But 的转折埋伏。",
      "pairs": [
        [
          "have a quick turnover",
          "change rapidly / 更新极快"
        ],
        [
          "may not even be relevant",
          "might already be outdated / 可能已过时"
        ],
        [
          "by the time they enter the job market",
          "when they start job hunting / 到找工作时"
        ]
      ],
      "quiz": "by the time 后面直接跟什么？（一个完整从句 they enter the job market，不加 when）"
    },
    "y2016-r1-p5-s3": {
      "trim": "But the skills {they learn}—<how to think logically through a problem and organize the results>—apply (to any coding language), said Deborah Seehorn, <an education consultant (for the state of North Carolina)>.",
      "trunk": "**the skills apply to any coding language**, said Deborah Seehorn.",
      "trunkZh": "这些技能适用于任何编程语言，黛博拉·西霍恩说。",
      "hidden": "定语从句主干：they learn the skills；同位语内部是两个「how + 不定式」并列：how to think logically / (how to) organize the results。",
      "translation": "但他们学到的技能——如何有逻辑地把一个问题想透，并把结果整理出来——适用于任何一门编程语言，北卡罗来纳州的教育顾问黛博拉·西霍恩说。",
      "verbRestore": "the results 是名词化的「结果」，还原成「把想清楚的东西整理成有条理的结论」。",
      "grammar": [
        "主句：主语 the skills，谓语 apply (to any coding language)；said Deborah Seehorn 为「谓语 + 主语」倒装转述。",
        "定语从句：{they learn} 修饰 the skills，关系代词省略并作 learn 的宾语。",
        "同位语：<how to think logically through a problem and organize the results> 用破折号插入，解释 skills 的具体内容。",
        "非谓语：两个「how + 不定式」并列，[how to think logically through a problem] and [(how to) organize the results]，第二个 how to 省略。",
        "同位语：<an education consultant for the state of North Carolina> 说明 Seehorn 身份；(for the state of North Carolina) 修饰 consultant。"
      ],
      "pitfall": "主语 the skills 与谓语 apply 之间插了一整段破折号同位语，先跳过插入成分抓「the skills apply to any coding language」；apply to 是「适用于」，不是「向……申请」。",
      "logic": "转折（But）：上一句说具体语言会过时，本句反转——底层技能通用，是作者的核心立场。",
      "pairs": [
        [
          "apply to any coding language",
          "be transferable to any language / 适用于任何语言"
        ],
        [
          "think logically through a problem",
          "reason through a problem systematically / 有条理地想透问题"
        ],
        [
          "organize the results",
          "structure the findings / 整理结果"
        ],
        [
          "education consultant",
          "adviser on education / 教育顾问"
        ]
      ],
      "quiz": "apply to 在这句里什么意思？（适用于，不是「向……申请」）"
    },
    "y2016-r1-p6-s1": {
      "trim": "Indeed, the Flatiron students might not go (into IT) at all.",
      "trunk": "**the Flatiron students might not go into IT**",
      "trunkZh": "熨斗学校的学生可能根本不进入 IT 行业。",
      "hidden": "无从句；主干即主句，at all 与 not 呼应，把否定推到「根本不」。",
      "translation": "事实上，熨斗学校的学生可能根本就不会进入 IT 行业。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 the Flatiron students，谓语 might not go，状语 (into IT)。",
        "副词：Indeed 承接上段并加强确认；at all 与 not 呼应，表示「根本不」。",
        "情态动词：might 表可能性，语气明显弱于 will，不能读成确定判断。",
        "介词短语：(into IT) 指明进入的领域。"
      ],
      "pitfall": "not … at all 是「根本不」，不是「一点也不进某个部分」；might 只表可能，别读成「一定不会」。",
      "logic": "确认递进（Indeed）：进一步坐实「学编程 ≠ 进 IT」，为下一句 But 交代真正的目的。",
      "pairs": [
        [
          "go into IT",
          "work in the IT industry / 进入 IT 行业"
        ],
        [
          "might not … at all",
          "may not … in the least / 根本不一定会"
        ],
        [
          "Indeed",
          "in fact / 确实"
        ]
      ],
      "quiz": "might 表达的确定性有多强？（只是可能，不是必然否定）"
    },
    "y2016-r1-p6-s2": {
      "trim": "But [creating a future army of coders] is not the sole purpose (of the classes).",
      "trunk": "**creating a future army of coders is not the sole purpose**",
      "trunkZh": "培养未来一支程序员大军，并不是（这些课程的）唯一目的。",
      "hidden": "无从句；主语是动名词短语，谓语用单数 is。",
      "translation": "但培养未来一支程序员大军，并不是这些课程的唯一目的。",
      "verbRestore": "creating 是 create 的动名词化，还原成「培养出一批程序员」；army 是比喻，指规模庞大的人群。",
      "grammar": [
        "主句：主语为动名词短语 [creating a future army of coders]，系动词 is，表语 not the sole purpose。",
        "介词短语：(of the classes) 修饰 purpose，点明「谁的 purpose」。",
        "非谓语：动名词 [creating …] 作主语，故谓语用单数 is。",
        "比喻：a future army of coders 把程序员群体比作一支军队，强调数量与规模。"
      ],
      "pitfall": "主语是动名词短语，不是 coders；not the sole purpose 是「不是唯一目的」，不是「不是目的」，两者推出结论完全不同。",
      "logic": "转折（But）：否掉「只为培养程序员」的定位，为下文「为了看懂这个世界」让路。",
      "pairs": [
        [
          "not the sole purpose",
          "not the only aim / 并非唯一目的"
        ],
        [
          "a future army of coders",
          "a large future workforce of programmers / 未来大批程序员"
        ],
        [
          "creating",
          "producing, turning out / 培养出"
        ]
      ],
      "quiz": "not the sole purpose 该理解为「不是目的」还是「不是唯一目的」？（后者）"
    },
    "y2016-r1-p6-s3": {
      "trim": "These kids are going to be surrounded (by computers)—(in their pockets), (in their offices), (in their homes)—(for the rest of their lives).",
      "trunk": "**These kids are going to be surrounded by computers.**",
      "trunkZh": "这些孩子将一直被电脑包围。",
      "hidden": "无从句；三个 in 短语用破折号插入，是「包围」的具体场景。",
      "translation": "这些孩子余生都将被电脑包围——口袋里、办公室里、家里，处处都有。",
      "verbRestore": "surrounded 是过去分词构成的被动语态，还原成「电脑围着他们转」；三个 in 短语把「包围」落到具体场景。",
      "grammar": [
        "主句：主语 These kids，谓语 are going to be surrounded（被动），施动者 (by computers)。",
        "介词短语：三个 (in …) 用破折号插入，具体说明被包围的场所，不是三个各自独立的谓语状语。",
        "时间状语：(for the rest of their lives) 把持续时间拉到余生。",
        "时态：are going to 表将来，be surrounded 为被动不定式结构，整体是「将来被动」。"
      ],
      "pitfall": "三个破折号之间的 in 短语只是举例说明「包围」，不要拆成三套并列主谓；are going to be surrounded 是被动将来，不是主动。",
      "logic": "递进（三个 in 短语）：把「被电脑包围」从抽象推到生活的每个角落。",
      "pairs": [
        [
          "be surrounded by computers",
          "live in a digital environment / 身处数字化环境"
        ],
        [
          "for the rest of their lives",
          "for the remainder of their lives / 余生"
        ],
        [
          "in their pockets",
          "on their phones / 随身携带的手机上"
        ]
      ],
      "quiz": "are going to be surrounded 是什么结构？（将来时的被动语态）"
    },
    "y2016-r1-p6-s4": {
      "trim": "The younger {they learn {how computers think}, [how to coax the machine (into producing)] {what they want}}—the earlier {they learn {that they have the power [to do that]}}—the better.",
      "trunk": "**The younger** … **the earlier** … **the better**.",
      "trunkZh": "越早……越早……就越好（the + 比较级 的连环结构）。",
      "hidden": "两个从句主干：they learn how computers think / they learn that they have the power to do that。",
      "translation": "他们越早了解电脑如何「思考」、越早学会如何引导机器产出自己想要的东西——越早明白自己有这样的能力——就越好。",
      "verbRestore": "the power to do that 是名词化，还原成「他们能动手让机器照自己的想法做」。",
      "grammar": [
        "主句结构：the + 比较级 … the + 比较级 … 构成三层挂钩，The younger … / the earlier … 为条件，the better 为结论。",
        "宾语从句：{how computers think} 作第一个 learn 的宾语，用陈述语序。",
        "非谓语：疑问词 + 不定式 [how to coax the machine into producing] 作 learn 的宾语；{what they want} 作 producing 的宾语。",
        "宾语从句：{that they have the power to do that} 作第二个 learn 的宾语；[to do that] 修饰 power。",
        "介词短语：(into producing) 是 coax … into doing 的固定搭配，表「引导去做」。"
      ],
      "pitfall": "the younger / the earlier / the better 是「越……越……」的连环比较，不是三个独立的 the；破折号中间的 the earlier 分句是插入的第二层，读时先锁定 the better 这个结论。",
      "logic": "递进（the … the …）：三层比较层层加码，落到「越早越好」的态度。",
      "pairs": [
        [
          "coax the machine into producing what they want",
          "persuade the computer to do what they want / 说服电脑照做"
        ],
        [
          "how computers think",
          "how computers work / 电脑的工作方式"
        ],
        [
          "have the power to do that",
          "be able to make it happen / 有能力做到"
        ],
        [
          "The younger … the better",
          "the earlier, the better / 越早越好"
        ]
      ],
      "quiz": "coax 在句中最接近哪个词？（persuade，第25题A）"
    }
  }
};

window.KAOYAN_LAB_2016.reading2 = {
  "paragraphs": {
    "y2016-r2-p1": {
      "role": "P1 · 现象引入",
      "gist": "小草原松鸡曾多达两百万只，如今仅剩约两万两千只，只占历史分布区的一成六。"
    },
    "y2016-r2-p2": {
      "role": "P2 · 定级与分歧",
      "gist": "数量暴跌促使 USFWS 将其列为「受威胁」，环保人士嫌太软、要「濒危」，官方称该等级更灵活。"
    },
    "y2016-r2-p3": {
      "role": "P3 · 方案细则",
      "gist": "计划以签约换免诉、毁一英亩补两英亩、十年恢复年均六万七千只，并把管理主导权交给各州。"
    },
    "y2016-r2-p4": {
      "role": "P4 · 争议与质疑",
      "gist": "国会与法院两头施压，行业嫌过头、环保嫌不足，专家指责任被交给致其灭绝的行业。"
    }
  },
  "sentences": {
    "y2016-r2-p1-s1": {
      "trim": "Biologists estimate {that as many as 2 million lesser prairie chickens—<a kind of bird [living (on stretching grasslands)]>—once lent red (to the often grey landscape) (of the midwestern and southwestern United States)}.",
      "trunk": "**Biologists estimate** that …",
      "trunkZh": "生物学家估计……（估算的对象是后面整个宾语从句）。",
      "hidden": "宾语从句主干：as many as 2 million lesser prairie chickens once lent red to the landscape（多达两百万只小草原松鸡曾给这片景观添上红色）。",
      "translation": "生物学家估计，多达两百万只小草原松鸡——一种栖息在广袤草原上的鸟——曾为美国中西部和西南部常年灰暗的景观添上一抹红。",
      "verbRestore": "lend 在此不是「借出」，而是「增添、贡献」；red 由形容词转作名词，还原为「使景观带上红色」。lent red to the landscape 整块还原为「成群的红鸟点缀大地」。",
      "grammar": [
        "主句：主语 Biologists，谓语 estimate，后接 that 引导的宾语从句。",
        "宾语从句：主语 as many as 2 million lesser prairie chickens，谓语 lent，宾语 red，(to the often grey landscape) 作 lent 的对象状语。",
        "同位语：<a kind of bird …> 用一对破折号插入，解释 lesser prairie chickens 是什么鸟。",
        "非谓语：[living on stretching grasslands] 现在分词短语作后置定语修饰 bird；内嵌介词短语 (on stretching grasslands) 说明栖息地。",
        "介词短语：(of the midwestern and southwestern United States) 修饰 landscape，限定地理范围；often 修饰 grey。"
      ],
      "pitfall": "两个破折号之间的同位语把主语 chickens 和谓语 lent 隔开十余词，而 living 只是修饰 bird 的非谓语，不是谓语。读时先跨过破折号，把 chickens 与 lent 直接接上。",
      "logic": "时间对照（once）：先写曾经的繁盛，为下句 But 的骤减蓄势。",
      "pairs": [
        [
          "as many as 2 million",
          "up to 2 million / 多达两百万（与今日 22,000 构成反差）"
        ],
        [
          "lent red to the landscape",
          "added colour to the landscape / 为景观添色"
        ],
        [
          "stretching grasslands",
          "vast grasslands / 广袤草原"
        ],
        [
          "once",
          "in the past / 曾经"
        ]
      ],
      "quiz": "once lent red to the landscape 中的 lent 是什么意思？（增添、使……带上红色，不是「借出」）"
    },
    "y2016-r2-p1-s2": {
      "trim": "But just some 22,000 birds remain today, [occupying about 16% (of the species’ historic range)].",
      "trunk": "**just some 22,000 birds remain today**",
      "trunkZh": "如今仅剩约两万两千只。",
      "hidden": "",
      "translation": "但如今仅剩约两万两千只，只占该物种历史分布区的大约 16%。",
      "verbRestore": "occupying 是「占据」的动作化表达，等于「它们如今只分布在这一范围之内」；historic range 还原为「历史上曾经分布的范围」。",
      "grammar": [
        "主句：主语 some 22,000 birds，谓语 remain，today 为时间状语；just 限定「仅仅」，压低声势。",
        "非谓语：[occupying about 16% of …] 现在分词短语作伴随状语，逻辑主语是 birds。",
        "介词短语：(of the species’ historic range) 修饰 16%，交代百分比的分母。",
        "转折：But 与上句的两百万形成数量落差，是本段的语义开关。"
      ],
      "pitfall": "some 在这里不是「一些」，而是「大约」，与 just 连用强调只剩这么点；occupying 的逻辑主语是鸟，不是 today。",
      "logic": "转折（But）：从两百万跌到两万二，落差本身就是危机证据。",
      "pairs": [
        [
          "some 22,000",
          "about 22,000 / 约两万两千"
        ],
        [
          "remain",
          "are left / 仅存"
        ],
        [
          "historic range",
          "the area it once lived in / 历史分布区"
        ],
        [
          "about 16%",
          "drastically decreased population（题干 26 A 的量化对应）"
        ]
      ],
      "quiz": "some 22,000 里的 some 是什么用法？（大约，不是「一些」）"
    },
    "y2016-r2-p2-s1": {
      "trim": "The crash was a major reason {the U.S. Fish and Wildlife Service （USFWS） decided [to formally list the bird (as threatened)]}.",
      "trunk": "**The crash was a major reason**",
      "trunkZh": "这次数量暴跌是一个主要原因。",
      "hidden": "同位语从句主干：the U.S. Fish and Wildlife Service decided to list the bird as threatened（该局决定把这种鸟列为「受威胁」）。",
      "translation": "这次数量暴跌是美国鱼类及野生动植物管理局（USFWS）决定正式将这种鸟列为「受威胁」物种的主要原因。",
      "verbRestore": "reason 后省略了 that，从句还原为「因为数量暴跌，所以他们决定列级」；list 在此是「列入保护名录」，不是「列出清单」。",
      "grammar": [
        "主句：主语 The crash，系动词 was，表语 a major reason。",
        "同位语从句：{the U.S. Fish and Wildlife Service decided …} 说明 reason 的具体内容，连接词 that 被省略。",
        "非谓语：[to formally list the bird as threatened] 不定式作 decided 的宾语。",
        "介词短语：(as threatened) 作 list 的宾语补足语，限定列成的等级。",
        "插入语：（USFWS）是机构全称的缩写补注，不充当句子成分。"
      ],
      "pitfall": "reason 后面直接跟主谓，是省略 that 的同位语从句，不是定语从句；the U.S. Fish and Wildlife Service 也不是 reason 的同位语。看到 reason + 完整主谓，先在心里补 that。",
      "logic": "因果（was a major reason）：数量暴跌 → 触发列级保护。",
      "pairs": [
        [
          "The crash",
          "its drastically decreased population（题干 26 A）"
        ],
        [
          "list the bird as threatened",
          "classify it as threatened / 列为「受威胁」"
        ],
        [
          "a major reason",
          "the main cause / 主要原因"
        ],
        [
          "formally list",
          "officially designate / 正式列入"
        ]
      ],
      "quiz": "reason 后的从句省略了什么连接词？（that，构成同位语从句说明 reason 的内容）"
    },
    "y2016-r2-p2-s2": {
      "trim": "“The lesser prairie chicken is (in a desperate situation),” said USFWS Director Daniel Ashe.",
      "trunk": "**The lesser prairie chicken is in a desperate situation**",
      "trunkZh": "小草原松鸡处境危急。",
      "hidden": "主句为完全倒装：USFWS Director Daniel Ashe said …（引语作 said 的宾语）。",
      "translation": "「小草原松鸡的处境十分危急，」美国鱼类及野生动植物管理局局长丹尼尔·阿什说。",
      "verbRestore": "situation 前加 desperate，整体还原为「该物种正濒临绝境」；is in 表状态，不表方位。",
      "grammar": [
        "引语分句：The lesser prairie chicken is in a desperate situation，被引号括起作 said 的宾语。",
        "倒装：said USFWS Director Daniel Ashe 为「谓语 + 主语」的完全倒装，主语是 Daniel Ashe。",
        "同位语：USFWS Director 说明 Daniel Ashe 的身份，不是另一个机构。",
        "介词短语：(in a desperate situation) 作表语，表处境而非位置。"
      ],
      "pitfall": "said 提到主语之前是完全倒装，找主语要看 said 之后的名词；in a desperate situation 是「处境危急」，不要按方位理解成「待在某地」。",
      "logic": "态度（desperate）：官方给出最强定性，为列级提供情感依据。",
      "pairs": [
        [
          "in a desperate situation",
          "in critical danger / 处境危急"
        ],
        [
          "said USFWS Director Daniel Ashe",
          "according to the agency’s director / 据该局局长所言"
        ],
        [
          "desperate",
          "extremely serious / 极度严峻"
        ]
      ],
      "quiz": "said 之后的主语是谁？（USFWS Director Daniel Ashe，属完全倒装）"
    },
    "y2016-r2-p2-s3": {
      "trim": "Some environmentalists, however, were disappointed.",
      "trunk": "**Some environmentalists were disappointed**",
      "trunkZh": "一些环保人士感到失望。",
      "hidden": "",
      "translation": "然而，一些环保人士对此感到失望。",
      "verbRestore": "disappointment 还原为「他们原本期待更高，结果落空」；were disappointed 是被动化的心理状态，方向是「期待落空」。",
      "grammar": [
        "主句：主语 Some environmentalists，系动词 were，表语 disappointed。",
        "插入语：however 夹在两个逗号之间，作转折副词，不充当句子成分。",
        "限定词：Some 只指一部分环保人士，不是全体。",
        "时态：一般过去时，与上句官方表态形成即时反应。"
      ],
      "pitfall": "however 插在主语和谓语之间，去掉后句子依然完整；Some 是部分限定，不能读成「所有环保人士都失望」。",
      "logic": "转折（however）：官方满意于「受威胁」，环保一方却不接受，分歧正式出现。",
      "pairs": [
        [
          "disappointed",
          "not satisfied / 不满意"
        ],
        [
          "Some environmentalists",
          "some conservationists / 部分环保人士"
        ],
        [
          "however",
          "yet / 然而"
        ]
      ],
      "quiz": "however 去掉后句子是否仍完整？（是，它只是插入的转折副词）"
    },
    "y2016-r2-p2-s4": {
      "trim": "They had pushed the agency [to designate the bird (as “endangered”)], <a status {that gives federal officials greater regulatory power [to crack down (on threats)]}>.",
      "trunk": "**They had pushed the agency**",
      "trunkZh": "他们曾推动该机构（把这种鸟列为「濒危」）。",
      "hidden": "定语从句主干：a status gives federal officials greater regulatory power（这一等级赋予联邦官员更大的监管权）。",
      "translation": "他们曾推动该机构把这种鸟列为「濒危」——这一等级赋予联邦官员更大的监管权力，用以打击各种威胁。",
      "verbRestore": "status / power 都是名词化：还原为「一旦定为濒危，联邦就能管得更严」；had pushed 用过去完成时，点明施压在列级之前。",
      "grammar": [
        "主句：主语 They，谓语 had pushed，宾语 the agency；过去完成时表示在「受威胁」定级之前已完成。",
        "非谓语：[to designate the bird as “endangered”] 不定式作宾语补足语，说明推动的内容。",
        "同位语：<a status …> 由逗号引出，回指 endangered 这一等级。",
        "定语从句：{that gives federal officials greater regulatory power} 修饰 status，that 在从句中作主语。",
        "非谓语：[to crack down on threats] 不定式作后置定语修饰 power。"
      ],
      "pitfall": "逗号后的 a status 是同位语而非并列宾语；that gives 的主语是单数的 status，不是紧挨着的复数名词 officials。",
      "logic": "目的（to crack down）：升级等级是为了拿到更大监管权，反衬「受威胁」权力不足。",
      "pairs": [
        [
          "pushed the agency",
          "urged the agency / 敦促该机构"
        ],
        [
          "designate … as “endangered”",
          "granted less federal regulatory power（题干 27 C 的反向对应）"
        ],
        [
          "greater regulatory power",
          "more authority to regulate / 更大的监管权"
        ],
        [
          "crack down on threats",
          "take tougher action against threats / 打击威胁"
        ]
      ],
      "quiz": "that gives 的主语是什么？（a status，即「濒危」这一等级，不是 federal officials）"
    },
    "y2016-r2-p2-s5": {
      "trim": "But Ashe and others argued {that the “threatened” tag gave the federal government flexibility [to try out new, potentially less confrontational conservation approaches]}.",
      "trunk": "**Ashe and others argued** that …",
      "trunkZh": "阿什等人主张……",
      "hidden": "宾语从句主干：the “threatened” tag gave the federal government flexibility（「受威胁」标签给了联邦政府灵活性）。",
      "translation": "但阿什等人主张，「受威胁」这一标签给了联邦政府灵活性，可以尝试新的、可能对抗性更弱的保护方式。",
      "verbRestore": "flexibility 还原为「政府可以自行选择手段」；tag 是「定级标签」的名词化说法，等于「把它定为受威胁」。",
      "grammar": [
        "主句：主语 Ashe and others，谓语 argued，后接 that 宾语从句。",
        "宾语从句：主语 the “threatened” tag，谓语 gave，间接宾语 the federal government，直接宾语 flexibility（双宾语）。",
        "非谓语：[to try out new, potentially less confrontational conservation approaches] 不定式作后置定语修饰 flexibility。",
        "形容词并列：new 与 less confrontational 并列修饰 approaches；potentially 弱化断言。",
        "转折：But 与上句环保人士的失望对立，官方开始为「受威胁」辩护。"
      ],
      "pitfall": "gave 后是双宾语（政府 + 灵活性），不是 give sth to sb；flexibility to try out 的 to 是不定式定语，表「灵活在哪」，不是方向。",
      "logic": "转折（But）：环保一方失望，官方则称「受威胁」更灵活，两种立场正面相撞。",
      "pairs": [
        [
          "argued",
          "contended / 主张"
        ],
        [
          "flexibility",
          "room to manoeuvre / 回旋余地"
        ],
        [
          "less confrontational approaches",
          "more cooperative methods / 更少对抗的方式"
        ],
        [
          "try out",
          "experiment with / 试行"
        ]
      ],
      "quiz": "gave 的间接宾语和直接宾语分别是什么？（间接 the federal government；直接 flexibility）"
    },
    "y2016-r2-p2-s6": {
      "trim": "(In particular), they called for [forging closer collaborations (with western state governments), {which are often uneasy (with federal action)}, and (with the private landowners) {who control an estimated 95% (of the prairie chicken’s habitat)}].",
      "trunk": "**they called for forging closer collaborations**",
      "trunkZh": "他们呼吁建立更紧密的合作。",
      "hidden": "定语从句主干：which are often uneasy with federal action；who control an estimated 95% of the habitat。",
      "translation": "他们尤其呼吁与西部各州政府以及私人土地所有者建立更紧密的合作；前者常常对联邦行动心存不安，后者控制着约 95% 的小草原松鸡栖息地。",
      "verbRestore": "collaborations 还原为「各方一起干事」；called for 是「公开呼吁」，不是「打电话叫人」。",
      "grammar": [
        "主句：主语 they，谓语 called for，宾语为动名词短语 forging closer collaborations。",
        "非谓语（动名词）：[forging closer collaborations …] 作 called for 的宾语，后接两个 with 短语。",
        "定语从句：{which are often uneasy with federal action} 修饰 western state governments。",
        "定语从句：{who control an estimated 95% of …} 修饰 the private landowners。",
        "介词短语：(In particular) 句首状语把重点收窄；(with federal action) 说明不安的对象。"
      ],
      "pitfall": "and with the private landowners 与前面的 with western state governments 并列，同受 collaborations 支配；两个定语从句分属两个不同先行词，不要串成一句读。",
      "logic": "递进（In particular）：从「灵活」推进到具体路径——拉州政府与地主入伙。",
      "pairs": [
        [
          "called for",
          "urged / 呼吁"
        ],
        [
          "forging closer collaborations",
          "building closer partnerships / 建立更紧密合作"
        ],
        [
          "uneasy with federal action",
          "wary of federal intervention / 对联邦干预不安"
        ],
        [
          "private landowners",
          "owners of private land / 私人土地所有者"
        ]
      ],
      "quiz": "and with the private landowners 与哪个成分并列？（与 with western state governments 并列，同受 collaborations 支配）"
    },
    "y2016-r2-p3-s1": {
      "trim": "(Under the plan), (for example), the agency said {it would not prosecute landowners or businesses {that unintentionally kill, harm, or disturb the bird}, {as long as they had signed a range-wide management plan [to restore prairie chicken habitat]}}.",
      "trunk": "**the agency said** (that) …",
      "trunkZh": "该机构表示……",
      "hidden": "宾语从句主干：it would not prosecute landowners or businesses；条件从句主干：they had signed a plan（只要他们签了计划）。",
      "translation": "例如，根据该计划，该机构表示，只要土地所有者或企业签署了覆盖整个分布区的管理计划以恢复小草原松鸡栖息地，即便他们无意中杀死、伤害或干扰这种鸟，也不会被起诉。",
      "verbRestore": "prosecution 名词化为 would not prosecute；signed a plan 还原为「他们承诺按计划办事」，是免责的前提条件。",
      "grammar": [
        "主句：主语 the agency，谓语 said，后接省略 that 的宾语从句。",
        "宾语从句：主语 it（指 the agency），谓语 would not prosecute，宾语 landowners or businesses。",
        "定语从句：{that unintentionally kill, harm, or disturb the bird} 修饰 landowners or businesses，三个动词并列。",
        "条件状语从句：{as long as they had signed …} 用过去完成时表示先签约、后免责。",
        "非谓语：[to restore prairie chicken habitat] 不定式作后置定语，说明计划目的。"
      ],
      "pitfall": "as long as 不是「和……一样长」而是「只要」；not 只否定主句的 prosecute，条件从句是免责前提，不要读成「只要签约就一定被起诉」。",
      "logic": "条件（as long as）：免责有前提——先签覆盖全区的管理计划。",
      "pairs": [
        [
          "would not prosecute",
          "will not be prosecuted（题干 28 主干）"
        ],
        [
          "unintentionally kill, harm, or disturb",
          "unintentional harm-doers（题干 28）"
        ],
        [
          "had signed a management plan",
          "agree to a plan / 签署计划"
        ],
        [
          "range-wide",
          "covering the whole range / 覆盖全分布区"
        ]
      ],
      "quiz": "as long as 在此是什么意思？（只要，引导条件状语从句，不是「和……一样长」）"
    },
    "y2016-r2-p3-s2": {
      "trim": "[Negotiated (by USFWS and the states)], the plan requires individuals and businesses {that damage habitat (as part of their operations)} [to pay (into a fund)] [to replace every acre destroyed (with 2 new acres) (of suitable habitat)].",
      "trunk": "**the plan requires individuals and businesses to pay**",
      "trunkZh": "该计划要求个人和企业出钱。",
      "hidden": "定语从句主干：that damage habitat；destroyed 为过去分词后置修饰 acre。",
      "translation": "该计划由 USFWS 与各州协商达成，要求因经营而破坏栖息地的个人和企业向一项基金缴款，以便每毁掉一英亩，就用两英亩适宜栖息地补回来。",
      "verbRestore": "Negotiated 是被动非谓语，还原为「USFWS 与各州谈成了这份计划」；replace 在此不是「替换掉」，而是「置换补足」。",
      "grammar": [
        "主句：主语 the plan，谓语 requires，宾语 individuals and businesses，宾补为不定式 to pay。",
        "非谓语（过去分词）：[Negotiated by USFWS and the states] 作状语，表被动与来源。",
        "定语从句：{that damage habitat as part of their operations} 修饰 individuals and businesses。",
        "非谓语：[to pay into a fund] 作 require sb to do 的宾语补足语。",
        "非谓语：[to replace every acre destroyed with 2 new acres] 目的状语；destroyed 后置修饰 acre。"
      ],
      "pitfall": "require sb to do 的 to pay 被定语从句隔开很远，先抓 requires … to pay；replace A with B 是「拿 B 换掉 A」，方向别读成「用 A 换 B」。",
      "logic": "对价/因果：破坏多少就按两倍补回，体现「净增益」设计。",
      "pairs": [
        [
          "requires … to pay into a fund",
          "agree to pay a sum（题干 28 A，本句限定用途）"
        ],
        [
          "replace every acre … with 2 new acres",
          "set up an equally big habitat（题干 28 B 的反向：原文是两倍）"
        ],
        [
          "damage habitat",
          "harm the habitat / 破坏栖息地"
        ],
        [
          "suitable habitat",
          "usable habitat / 适宜栖息地"
        ]
      ],
      "quiz": "replace every acre with 2 new acres 是「一英亩换几英亩」？（换两英亩，即两倍补偿）"
    },
    "y2016-r2-p3-s3": {
      "trim": "The fund will also be used [to compensate landowners {who set aside habitat}].",
      "trunk": "**The fund will be used to compensate landowners**",
      "trunkZh": "该基金将用于补偿土地所有者。",
      "hidden": "定语从句主干：who set aside habitat（他们留出了栖息地）。",
      "translation": "该基金还将用于补偿那些留出栖息地的土地所有者。",
      "verbRestore": "compensation 名词化为 compensate；set aside 是「留出、不作开发」，不是「搁在一边不管」。",
      "grammar": [
        "主句：主语 The fund，谓语 will be used，被动语态，also 表递进。",
        "非谓语：[to compensate landowners] 不定式作目的状语，说明基金用途。",
        "定语从句：{who set aside habitat} 修饰 landowners，who 作从句主语。",
        "固定结构：be used to do 中 to 是不定式，区别于 be used to doing「习惯于」。"
      ],
      "pitfall": "be used to compensate 是「被用来补偿」，不要读成 be used to doing「习惯于」；set aside 的宾语是 habitat，不是 landowners。",
      "logic": "递进（also）：除补地之外再加补偿，形成对「留地者」的正向激励。",
      "pairs": [
        [
          "compensate",
          "pay / 补偿"
        ],
        [
          "set aside habitat",
          "preserve habitat / 留出栖息地"
        ],
        [
          "will also be used",
          "is additionally intended / 还用于"
        ]
      ],
      "quiz": "be used to compensate 中的 to 是什么成分？（不定式表目的，不是介词「习惯于」）"
    },
    "y2016-r2-p3-s4": {
      "trim": "USFWS also set an interim goal (of [restoring prairie chicken populations (to an annual average) (of 67,000 birds)] (over the next 10 years)).",
      "trunk": "**USFWS set an interim goal**",
      "trunkZh": "USFWS 设定了一个阶段性目标。",
      "hidden": "",
      "translation": "USFWS 还设定了一个阶段性目标：在未来十年内，把小草原松鸡的数量恢复到年均 6.7 万只。",
      "verbRestore": "restoration 名词化为 restoring，还原为「把数量抬回去」；goal of doing 中的 of 说明目标内容，不是所属。",
      "grammar": [
        "主句：主语 USFWS，谓语 set，宾语 an interim goal，also 表递进。",
        "介词短语：(of restoring …) 作后置定语，说明 goal 的具体内容。",
        "非谓语（动名词）：[restoring prairie chicken populations to an annual average of 67,000 birds] 作 of 的宾语；restore A to B 为「把 A 恢复到 B」。",
        "介词短语：(over the next 10 years) 时间状语，限定目标期限。",
        "数量表达：an annual average of 67,000 birds 是年均值，不是总量。"
      ],
      "pitfall": "restore … to 的 to 是介词，后接名词性成分；an annual average 是「年均」而非「每年恰好」；interim 说明这是阶段性目标，不是终点。",
      "logic": "递进（also）：在补偿机制之外再加一个数量目标。",
      "pairs": [
        [
          "interim goal",
          "an intermediate target / 阶段性目标"
        ],
        [
          "restoring … to an annual average of 67,000",
          "bringing numbers back to 67,000 a year / 恢复到年均 6.7 万"
        ],
        [
          "over the next 10 years",
          "within a decade / 十年之内"
        ]
      ],
      "quiz": "an annual average of 67,000 birds 指总量还是年均？（年均，不是总量）"
    },
    "y2016-r2-p3-s5": {
      "trim": "And it gives the Western Association of Fish and Wildlife Agencies （WAFWA）, <a coalition (of state agencies)>, the job (of [monitoring progress]).",
      "trunk": "**it gives the Association the job**",
      "trunkZh": "它把这项工作交给该协会。",
      "hidden": "",
      "translation": "它还把监督进展这项工作交给了西部鱼类与野生动植物机构协会（WAFWA）——一个由各州机构组成的联盟。",
      "verbRestore": "monitoring 是动名词，还原为「持续跟踪进展」；the job of … 等于「由谁负责做」。",
      "grammar": [
        "主句：主语 it（指该计划），谓语 gives，间接宾语 the Western Association …，直接宾语 the job。",
        "同位语：<a coalition of state agencies> 解释 WAFWA 的性质。",
        "介词短语：(of monitoring progress) 修饰 the job，说明工作内容。",
        "非谓语（动名词）：[monitoring progress] 作 of 的宾语。",
        "插入语：（WAFWA）为机构缩写补注。"
      ],
      "pitfall": "gives 是双宾语，中间的同位语把两个宾语隔开；the job of 后只能接动名词，不能换成 to do。",
      "logic": "递进（And）：监督责任继续下放，落到州级联盟。",
      "pairs": [
        [
          "gives … the job of",
          "assigns … the task of / 把任务交给"
        ],
        [
          "monitoring progress",
          "tracking progress / 监督进展"
        ],
        [
          "a coalition of state agencies",
          "an alliance of state agencies / 州机构联盟"
        ],
        [
          "it",
          "the plan（指上文的计划）"
        ]
      ],
      "quiz": "it 指代什么？（上文提到的 the plan，即这份管理计划）"
    },
    "y2016-r2-p3-s6": {
      "trim": "(Overall), the idea is [to let “states” remain (in the driver’s seat) (for managing the species)], Ashe said.",
      "trunk": "**the idea is to let states remain**",
      "trunkZh": "这个思路是让各州继续留在（主导）位置上。",
      "hidden": "",
      "translation": "「总体而言，这个思路就是让各州继续掌管该物种的管理工作，」阿什说。",
      "verbRestore": "名词化的 idea 还原为「他们想要的做法」；driver’s seat 是「驾驶座」的比喻，等于主导权。",
      "grammar": [
        "主句：主语 the idea，系动词 is，表语为不定式 to let …。",
        "非谓语（不定式）：[to let “states” remain in the driver’s seat] 作表语，说明 idea 的内容。",
        "宾语补足语：let 后接宾语 states + 不带 to 的不定式 remain（let sb do）。",
        "介词短语：(in the driver’s seat) 作 remain 的表语性补足语，表地位；(for managing the species) 限定主导的领域。",
        "引述分句：Ashe said 置于句末，交代说话人。"
      ],
      "pitfall": "let 后的补足语不带 to（let states remain，不是 to remain）；driver’s seat 是比喻「主导地位」，不要按字面理解成座位。",
      "logic": "态度（Ashe 定调）：权力归州，联邦退居配合。",
      "pairs": [
        [
          "in the driver’s seat",
          "take the leading role（题干 29 问 leading role）"
        ],
        [
          "states",
          "the states（题干 29 D）"
        ],
        [
          "managing the species",
          "management of the species / 物种管理"
        ],
        [
          "the idea is to let",
          "the intention is to allow / 意图是让"
        ]
      ],
      "quiz": "let 后面为什么用 remain 而不是 to remain？（let sb do 结构，宾补不带 to）"
    },
    "y2016-r2-p4-s1": {
      "trim": "Not everyone buys the win-win rhetoric.",
      "trunk": "**Not everyone buys the win-win rhetoric**",
      "trunkZh": "并非人人都买这套「双赢」说辞的账。",
      "hidden": "",
      "translation": "并非所有人都相信这套「双赢」的说辞。",
      "verbRestore": "buys 在此不是「购买」，而是「相信、接受」；rhetoric 是贬义色彩的「说辞」，暗示作者怀疑其真实性。",
      "grammar": [
        "主句：主语 Not everyone（部分否定），谓语 buys，宾语 the win-win rhetoric。",
        "部分否定：not 与 everyone 连用是「并非人人」，不是「人人都 不」。",
        "复合定语：win-win 作定语修饰 rhetoric，指「双方都赢」。",
        "时态：一般现在时，表普遍现状。"
      ],
      "pitfall": "Not everyone 是部分否定，不能读成全体否定；buy 的宾语是 rhetoric，属熟词生义「相信、接受」，不是购物。",
      "logic": "态度（Not everyone）：为下文列举反对者铺路，作者对「双赢」说法持保留。",
      "pairs": [
        [
          "buys",
          "accepts / believes（相信、接受）"
        ],
        [
          "the win-win rhetoric",
          "the win-win claim / 双赢说辞"
        ],
        [
          "Not everyone",
          "some people do not（部分否定）"
        ]
      ],
      "quiz": "Not everyone buys 是「人人都不信」还是「并非人人都信」？（后者，部分否定）"
    },
    "y2016-r2-p4-s2": {
      "trim": "Some Congress members are trying [to block the plan], and at least a dozen industry groups, four states, and three environmental groups are challenging it (in federal court).",
      "trunk": "**Some Congress members are trying to block the plan, and … groups … are challenging it**",
      "trunkZh": "一些国会议员试图阻止该计划，另有多方在法庭上挑战它。",
      "hidden": "",
      "translation": "一些国会议员正试图阻止该计划，至少有十几个行业团体、四个州和三个环保团体正在联邦法院对它提出挑战。",
      "verbRestore": "challenge 在法律语境中是「起诉质疑」，不是「挑战比赛」；block 是「拦下、使无法推进」。",
      "grammar": [
        "并列分句一：主语 Some Congress members，谓语 are trying，宾语为不定式 to block the plan。",
        "非谓语：[to block the plan] 作 trying 的宾语。",
        "并列分句二：主语 at least a dozen industry groups, four states, and three environmental groups（三项并列），谓语 are challenging，宾语 it。",
        "介词短语：(in federal court) 地点状语，说明挑战的场合。",
        "数量限定：at least a dozen 表「至少十二个」，four / three 为确切数。"
      ],
      "pitfall": "第二个分句主语是三项并列的长名词串，谓语 are challenging 推到很后才出现；it 指 the plan，不要误指 court。",
      "logic": "并列递进：反对力量从国会扩到行业、州与环保团体，四面受压。",
      "pairs": [
        [
          "block the plan",
          "stop the plan / 阻止计划"
        ],
        [
          "challenging it",
          "the plan under challenge（题干 30 D）"
        ],
        [
          "at least a dozen",
          "no fewer than twelve / 至少十二个"
        ],
        [
          "in federal court",
          "through legal action / 诉诸联邦法院"
        ]
      ],
      "quiz": "it 指代什么？（the plan，即这份管理计划）"
    },
    "y2016-r2-p4-s3": {
      "trim": "(Not surprisingly), industry groups and states generally argue {it goes too far}; environmentalists say {it doesn’t go far enough}. “The federal government is giving responsibility (for managing the bird) (to the same industries) {that are pushing it (to extinction)},” says biologist Jay Lininger.",
      "trunk": "**industry groups and states argue … ; environmentalists say …**",
      "trunkZh": "行业团体与各州认为它走得太远；环保人士说它走得还不够远。",
      "hidden": "引语主干：The federal government is giving responsibility to the same industries；定语从句主干：that are pushing it to extinction。",
      "translation": "不出所料，行业团体和各州普遍认为该计划走得太远，而环保人士则说它走得还不够远。「联邦政府把管理这种鸟的责任，交给了那些正把它推向灭绝的行业，」生物学家杰伊·利宁格说。",
      "verbRestore": "responsibility 名词化，还原为「让行业去负责任」；extinction 还原为「使物种灭绝」，是被推着走向的结果。",
      "grammar": [
        "分句一：主语 industry groups and states，谓语 argue，宾语为省略 that 的从句 it goes too far。",
        "分句二：主语 environmentalists，谓语 say，宾语从句 it doesn’t go far enough；两分句用分号对照。",
        "引语主句：主语 The federal government，谓语 is giving，直接宾语 responsibility，间接宾语 (to the same industries)。",
        "定语从句：{that are pushing it to extinction} 修饰 industries，it 指 the bird。",
        "插入语与倒装：(Not surprisingly) 为句首评注；says biologist Jay Lininger 为「谓语 + 主语」倒装。"
      ],
      "pitfall": "分号前后是两个对立评价，go too far 与 not go far enough 看似矛盾，实则分别是行业与环保的立场；引语中 giving … to … 的 to 短语被后置定语隔开。",
      "logic": "对照（分号）+ 让步色彩（Not surprisingly）：两头都不满意，作者借专家之口点出结构性问题。",
      "pairs": [
        [
          "goes too far",
          "overreaches / 走得太远"
        ],
        [
          "doesn’t go far enough",
          "is not strict enough / 力度不够"
        ],
        [
          "giving responsibility … to the same industries",
          "let industries manage it / 把责任交给行业"
        ],
        [
          "pushing it to extinction",
          "driving it to extinction / 推向灭绝"
        ]
      ],
      "quiz": "引语里 pushing it to extinction 的 it 指什么？（the bird，即小草原松鸡）"
    }
  }
};

window.KAOYAN_LAB_2016.reading3 = {
  "paragraphs": {
    "y2016-r3-p1": {
      "role": "P1 · 现象引入",
      "gist": "人人皆忙是老生常谈，真正的痛点是永远没时间读书"
    },
    "y2016-r3-p2": {
      "role": "P2 · 归因转折",
      "gist": "常规时间管理技巧失效，深读要的是特殊时间而非效率"
    },
    "y2016-r3-p3": {
      "role": "P3 · 机制剖析",
      "gist": "把时间当资源必然工具化阅读，沉浸阅读须容得下低效"
    },
    "y2016-r3-p4": {
      "role": "P4 · 解决方案",
      "gist": "固定时段与随身带书，让阅读成为默认状态"
    }
  },
  "sentences": {
    "y2016-r3-p1-s1": {
      "trim": "{That everyone’s too busy these days} is a cliché.",
      "trunk": "That everyone is too busy these days **is a cliché**.",
      "trunkZh": "“人人都忙”这个说法，是一句陈词滥调。",
      "hidden": "主语从句内部主干：everyone is too busy these days（That 从句整体占据主语位置）。",
      "translation": "如今人人都太忙，这话已是老生常谈。",
      "verbRestore": "",
      "grammar": [
        "主句：主语是一个 That 引导的主语从句，系动词 is，表语 a cliché。",
        "主语从句：That everyone’s too busy these days，内部 everyone 作主语，is 作谓语，too busy 作表语。",
        "副词：too 修饰 busy 表程度过头；these days 作时间状语，把判断限定在当下。",
        "标点：全句只有一个句号，是单一主系表判断句，没有并列分句。"
      ],
      "pitfall": "句首 That 不是指示代词“那个”，而是主语从句的引导词，且不可省略。读法：见到句首 That + 完整主谓结构，先把整块框成主语，再找后面的 is。",
      "logic": "铺垫（为下句 But 转折蓄势）：先承认“人人都忙”只是句套话，好让后文的“具体抱怨”显得新鲜。",
      "pairs": [
        [
          "cliché",
          "platitude / 老生常谈"
        ],
        [
          "too busy",
          "over-scheduled / 忙得不可开交"
        ],
        [
          "these days",
          "nowadays / 如今"
        ]
      ],
      "quiz": "句首的 That 是什么成分？（引导主语从句的连接词，从句整体作主语）"
    },
    "y2016-r3-p1-s2": {
      "trim": "But one specific complaint is made especially mournfully: {There’s never any time [to read]}.",
      "trunk": "But **one specific complaint is made** especially mournfully.",
      "trunkZh": "但有一种具体的抱怨被格外哀伤地说了出来。",
      "hidden": "冒号后从句主干：There’s never any time（[to read] 作后置定语修饰 time）。",
      "translation": "但有一种具体的抱怨，说得格外哀伤：永远都没有时间读书。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 one specific complaint，谓语 is made（被动语态），状语 especially mournfully 修饰 made。",
        "冒号结构：冒号后的 {There’s never any time to read} 是对 complaint 内容的具体交代，相当于同位性解释。",
        "非谓语：不定式 [to read] 作后置定语修饰 time。",
        "否定：never + any 构成完全否定，语气强于 not 加名词。",
        "被动语态：is made 省去 by 施动者，视线落在“抱怨”本身而非谁在抱怨。"
      ],
      "pitfall": "冒号不是句末，后面整段都是 complaint 的内容；never any time 是“从来没有一点时间”的强化否定，不能弱化成“没有多少时间”。",
      "logic": "转折（But）+ 具体化：从泛泛的老生常谈，收窄到一个可验证的具体痛点。",
      "pairs": [
        [
          "complaint",
          "grievance / 抱怨"
        ],
        [
          "mournfully",
          "sorrowfully / 哀伤地"
        ],
        [
          "never any time",
          "no time at all / 一点时间都没有"
        ],
        [
          "one specific complaint",
          "a particular grievance / 某一具体抱怨"
        ]
      ],
      "quiz": "冒号后面的从句说明的是什么？（one specific complaint 的具体内容）"
    },
    "y2016-r3-p2-s1": {
      "trim": "{What makes the problem thornier} is {that the usual time-management techniques don’t seem sufficient}.",
      "trunk": "**What makes the problem thornier is that** …",
      "trunkZh": "使问题更棘手的是……（整个 that 从句作表语）",
      "hidden": "表语从句主干：the usual time-management techniques don’t seem sufficient。",
      "translation": "使问题更棘手的是，惯常的那些时间管理技巧似乎并不够用。",
      "verbRestore": "sufficient 是形容词化的“足够”，还原成动作即“这些技巧撑不起深读所需的时间”，而不只是一个静态评价。",
      "grammar": [
        "主句：主语为 What 引导的主语从句，系动词 is，表语为 that 引导的表语从句。",
        "主语从句：{What makes the problem thornier}，what 作 makes 的宾语，the problem 作宾语，thornier 作宾语补足语。",
        "表语从句：{that the usual time-management techniques don’t seem sufficient}，内部 techniques 作主语，seem 作系动词，sufficient 作表语。",
        "比较级：thornier 是 thorny 的比较级，隐含“在原本棘手之上再加一层”。",
        "否定前移：don’t seem sufficient 等于 seem insufficient，否定落在 seem 上而非 sufficient。"
      ],
      "pitfall": "句首 What 不是疑问词，而是名词性从句引导词，整句骨架只有“X is that Y”。that 引导表语从句时不能省略，一看到 is that 就要把后面整句当表语。",
      "logic": "递进式归因：问题升级的原因 = 常规手段失效，为下文的“深层机制”铺路。",
      "pairs": [
        [
          "thornier",
          "more difficult / trickier（更棘手）"
        ],
        [
          "the usual",
          "conventional / 惯常的"
        ],
        [
          "sufficient",
          "adequate / enough（足够）"
        ],
        [
          "don’t seem sufficient",
          "seem inadequate / 显得不够用"
        ]
      ],
      "quiz": "全句的主干是什么？（What makes the problem thornier is that…，主系表结构）"
    },
    "y2016-r3-p2-s2": {
      "trim": "The web’s full (of articles) [offering tips (on making time to read)]: “Give up TV” or “Carry a book (with you) (at all times).”",
      "trunk": "The web’s **full of articles**.",
      "trunkZh": "网上满是这样的文章。",
      "hidden": "冒号后两个引号内都是祈使句片段（无完整主干）：Give up TV / Carry a book with you at all times，作 tips 的例证。",
      "translation": "网上满是教你如何挤出时间读书的文章：“戒掉电视”，或者“随时随身带一本书”。",
      "verbRestore": "tips on making time 还原为动作，即“教你怎样把时间腾出来”，而不是一个静态的“建议清单”。",
      "grammar": [
        "主句：主语 The web，系动词 is（’s），表语 full，(of articles) 介词短语补足 full 的对象。",
        "非谓语：[offering tips on making time to read] 现在分词短语作后置定语修饰 articles。",
        "介词短语：(on making time to read) 修饰 tips，说明建议的主题；making 为动名词作 on 的宾语。",
        "冒号引述：冒号后两个引号内是祈使句，作 tips 的具体例子，都没有主语。"
      ],
      "pitfall": "The web’s 里的 ’s 是 is 的缩写，不是所有格“网络的”；full of 后接名词，不能接 that 从句。见到“名词 + ’s + 形容词”，先还原成 is。",
      "logic": "列举（or）：两种流行建议并列，为下句 But 的反驳立靶子。",
      "pairs": [
        [
          "full of",
          "packed with / 满是"
        ],
        [
          "tips",
          "advice / suggestions（建议）"
        ],
        [
          "at all times",
          "always / 随时随地"
        ],
        [
          "give up",
          "quit / 放弃"
        ]
      ],
      "quiz": "The web’s 中的 ’s 是什么？（is 的缩写，构成主系表）"
    },
    "y2016-r3-p2-s3": {
      "trim": "But (in my experience), [using such methods to free up the odd 30 minutes] doesn’t work.",
      "trunk": "But **using such methods doesn’t work**.",
      "trunkZh": "但用这类方法并不奏效。",
      "hidden": "动名词内部主干：we use such methods to free up 30 minutes（被名词化成主语）。",
      "translation": "但依我的经验，用这类办法去挤出零星的 30 分钟，根本不管用。",
      "verbRestore": "using such methods 还原为“我去用这些方法”，free up 还原为“把时间腾出来”，主语是一个被名词化的动作，不是一件东西。",
      "grammar": [
        "主句：主语为动名词短语 [using such methods to free up the odd 30 minutes]，谓语 doesn’t work。",
        "介词短语：(in my experience) 作状语，限定判断的来源。",
        "非谓语：using 为动名词作主语；[to free up the odd 30 minutes] 为不定式作目的状语。",
        "限定词：the odd 30 minutes 中 odd 意为“零星的、额外的”，不是“奇怪的”。",
        "否定：doesn’t work 用助动词否定，主语虽长但视为单数。"
      ],
      "pitfall": "主语是整条动名词短语，谓语远在句尾，中间的 to free up 是目的状语不是谓语；odd 是熟词生义，这里读“零星的”才通。",
      "logic": "转折（But）+ 经验判断：推翻上句网上流行的建议，作者态度否定“挤碎片时间”。",
      "pairs": [
        [
          "free up",
          "make available / 腾出"
        ],
        [
          "the odd 30 minutes",
          "an occasional 30 minutes / 零星的半小时"
        ],
        [
          "doesn’t work",
          "proves ineffective / 不奏效"
        ],
        [
          "in my experience",
          "personally / 据我经验"
        ]
      ],
      "quiz": "本句的主语是什么？（using such methods to free up the odd 30 minutes 整个动名词短语）"
    },
    "y2016-r3-p2-s4": {
      "trim": "Sit down [to read] and the flywheel (of work-related thoughts) keeps spinning—or else you’re so exhausted {that a challenging book’s the last thing you need}.",
      "trunk": "**Sit down and the flywheel keeps spinning**—or else **you are so exhausted that** …",
      "trunkZh": "你一坐下，飞轮就转个不停；要不然你就是累到……",
      "hidden": "结果从句主干：a challenging book is the last thing you need。",
      "translation": "你一坐下来想读书，与工作有关的思绪就像飞轮一样转个不停；要不然你就是累得不行，一本费脑子的书恰恰是你最不想要的东西。",
      "verbRestore": "",
      "grammar": [
        "并列句一：祈使句 Sit down to read + and 引出结果分句 the flywheel keeps spinning（祈使句 + and = 一……就……）。",
        "介词短语：(of work-related thoughts) 修饰 the flywheel，说明飞轮里装的是什么念头。",
        "并列句二：or else 引出替代情形 you’re so exhausted…。",
        "结果状语从句：{that a challenging book’s the last thing you need} 与 so 呼应，构成 so…that 结构。",
        "缩写与固定表达：book’s = book is；the last thing you need 意为“最不想要的”。"
      ],
      "pitfall": "“祈使句 + and”不是两个命令，而是条件—结果句；the last thing you need 逐词读成“最后需要的东西”会正好读反，它等于“最不需要”。",
      "logic": "二选一列举（or else）：要么思绪乱飞，要么累到读不进，两条路都堵死“坐下就能读”的设想。",
      "pairs": [
        [
          "keeps spinning",
          "keeps turning / 转个不停"
        ],
        [
          "exhausted",
          "worn out / 精疲力竭"
        ],
        [
          "the last thing you need",
          "the least desirable thing / 最不需要的"
        ],
        [
          "work-related thoughts",
          "thoughts about work / 工作念头"
        ]
      ],
      "quiz": "a challenging book’s the last thing you need 中的 ’s 是什么？（is 的缩写；the last thing you need = 最不需要）"
    },
    "y2016-r3-p2-s5": {
      "trim": "The modern mind, <Tim Parks, a novelist and critic>, writes, “is overwhelmingly inclined (toward communication)… It is not simply {that one is interrupted}; it is {that one is actually inclined (to interruption)}.”",
      "trunk": "**The modern mind** … **is overwhelmingly inclined toward communication**.",
      "trunkZh": "现代人的头脑压倒性地倾向于交流。",
      "hidden": "两个表语从句主干：one is interrupted / one is inclined to interruption。",
      "translation": "小说家兼评论家蒂姆·帕克斯写道，现代人的头脑“压倒性地倾向于交流……问题不只是人会被打断，而是人其实倾向于被打断”。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 The modern mind，谓语 is inclined（在引语内），(toward communication) 补足 inclined 的方向。",
        "同位语：<Tim Parks, a novelist and critic> 解释引述者身份，插在主谓之间造成主谓分离。",
        "引述动词：writes 为插入的引述语，前后逗号隔开。",
        "表语从句一：It is not simply that one is interrupted，that 从句作 is 的表语。",
        "表语从句二：it is that one is actually inclined to interruption，与 not simply 构成“不只是……而是……”的对比。",
        "副词：overwhelmingly 修饰 inclined 表程度；actually 强调“实际上”。"
      ],
      "pitfall": "主语 The modern mind 与谓语 is inclined 被同位语、引述动词和引号隔开很远，读到 writes 要意识到引号内的 is 才是主句谓语。It is not simply that…; it is that… 是固定对比，不是两个独立判断。",
      "logic": "递进纠正：从“人被打断”升级为“人主动倾向被打断”，作者转述中带批判态度。",
      "pairs": [
        [
          "inclined toward",
          "tend to / 倾向于"
        ],
        [
          "interrupted",
          "disturbed / 被打断"
        ],
        [
          "overwhelmingly",
          "by a large margin / 压倒性地"
        ],
        [
          "inclined to interruption",
          "welcome being interrupted / 乐于被打断"
        ]
      ],
      "quiz": "The modern mind 的谓语在哪里？（引号内的 is inclined，被同位语和 writes 隔开）"
    },
    "y2016-r3-p2-s6": {
      "trim": "Deep reading requires not just time, but a special kind (of time) {which can’t be obtained merely (by becoming more efficient)}.",
      "trunk": "**Deep reading requires** not just time, **but a special kind of time**.",
      "trunkZh": "深度阅读不仅需要时间，还需要一种特殊的时间。",
      "hidden": "定语从句主干：which can’t be obtained merely by becoming more efficient。",
      "translation": "深度阅读不仅需要时间，还需要一种特殊的时间，而这种时间光靠变得更高效是得不到的。",
      "verbRestore": "becoming more efficient 还原成动作“人把自己变得更高效”，它是手段，不是时间的属性。",
      "grammar": [
        "主句：主语 Deep reading，谓语 requires，宾语为 not just time, but a special kind of time（not just…but… 并列宾语）。",
        "定语从句：{which can’t be obtained…} 修饰 a special kind of time，which 作被动句的主语。",
        "介词短语：(of time) 修饰 kind；(by becoming more efficient) 作方式状语。",
        "非谓语：becoming 为动名词作 by 的宾语。",
        "被动 + 否定：can’t be obtained 表“无法被取得”。"
      ],
      "pitfall": "not just…but… 的重心在 but 之后，考点也在这里；which 从句修饰的是 a special kind of time，不是前面那个泛指的 time。",
      "logic": "递进纠正：不只是“时间够不够”，而是“时间是什么质地”，作者否定用效率换时间。",
      "pairs": [
        [
          "requires",
          "calls for / demands（需要）"
        ],
        [
          "obtained",
          "gained / acquired（获得）"
        ],
        [
          "merely",
          "only（仅仅）"
        ],
        [
          "becoming more efficient",
          "improving efficiency / 提高效率"
        ]
      ],
      "quiz": "which 从句修饰哪个名词？（a special kind of time，而不是前面单独的 time）"
    },
    "y2016-r3-p3-s1": {
      "trim": "(In fact), [“becoming more efficient”] is part (of the problem).",
      "trunk": "**“becoming more efficient” is part of the problem**.",
      "trunkZh": "“变得更高效”正是问题的一部分。",
      "hidden": "",
      "translation": "事实上，“变得更高效”本身就是问题的一部分。",
      "verbRestore": "becoming more efficient 是把动作“人提高效率”名词化成一个被讨论的对象，作者否定的是这个动作，不是某个名词。",
      "grammar": [
        "主句：主语为动名词短语 [“becoming more efficient”]，系动词 is，表语 part (of the problem)。",
        "非谓语：becoming 为动名词作主语，more efficient 作其表语。",
        "介词短语：(In fact) 作逻辑状语，标记对上文的修正；(of the problem) 修饰 part。",
        "引号：引号把“变得更高效”整体名词化，提示这是被引述、被审视的说法。"
      ],
      "pitfall": "主语是带引号的动名词短语，不是句子，别再找第二个谓语；part of the problem 是“问题的一部分”，不是“部分问题”。",
      "logic": "修正强调（In fact）：直接推翻上句“提效换时间”的隐含前提，作者态度否定提效。",
      "pairs": [
        [
          "In fact",
          "actually / 事实上"
        ],
        [
          "part of the problem",
          "itself problematic / 本身就是问题"
        ],
        [
          "becoming more efficient",
          "improving efficiency / 提高效率"
        ]
      ],
      "quiz": "本句的主语是什么？（动名词短语 “becoming more efficient”）"
    },
    "y2016-r3-p3-s2": {
      "trim": "[Thinking (of time) (as a resource) [to be maximised]] means {you approach it instrumentally}, [judging any given moment as well spent only in so far as it advances progress (toward some goal)].",
      "trunk": "**Thinking of time as a resource means** (that) **you approach it instrumentally**.",
      "trunkZh": "把时间看作一种资源，意味着你以工具化的方式对待它。",
      "hidden": "宾语从句主干：you approach it instrumentally（it 指 time）。",
      "translation": "把时间看成一种有待最大化利用的资源，就意味着你会工具化地对待它：只有当某个当下时刻推进了朝向某个目标的进程时，你才认定它“用得值”。",
      "verbRestore": "Thinking of time as a resource 还原为“人把时间想成资源”；judging any given moment as well spent 还原为“人判定某一刻花得值”，两个动作的主语都是 you。",
      "grammar": [
        "主句：主语为动名词短语 [Thinking of time as a resource to be maximised]，谓语 means，宾语为省略 that 的宾语从句。",
        "非谓语：thinking 为动名词作主语；[to be maximised] 不定式被动作后置定语修饰 resource。",
        "宾语从句：{you approach it instrumentally}，it 指代 time。",
        "非谓语：[judging any given moment as well spent…] 现在分词短语作伴随/结果状语，逻辑主语是 you。",
        "固定结构：only in so far as = 只有在……的程度上，表条件限定，不是原因。",
        "介词短语：(toward some goal) 修饰 progress。"
      ],
      "pitfall": "it 指 time，不是紧挨着的 resource；in so far as 是“到……程度为止”的限定，别译成“因为”；judging 的逻辑主语是 you，不是句首的 Thinking。",
      "logic": "因果推演：把时间当资源 → 必然工具化对待 → 只认有产出的时刻，为下句“沉浸式阅读”作反衬。",
      "pairs": [
        [
          "approach it instrumentally",
          "treat it as a tool / 工具化对待"
        ],
        [
          "well spent",
          "worthwhile / 用得值"
        ],
        [
          "advances progress",
          "moves forward / 推进进程"
        ],
        [
          "in so far as",
          "only to the extent that / 在……范围内"
        ]
      ],
      "quiz": "in so far as 引导的是什么关系？（程度/条件限定，不是原因）"
    },
    "y2016-r3-p3-s3": {
      "trim": "Immersive reading, (by contrast), depends (on being willing [to risk inefficiency, goallessness, even time-wasting]).",
      "trunk": "**Immersive reading depends on being willing to risk** …",
      "trunkZh": "沉浸式阅读取决于是否愿意去冒……的风险。",
      "hidden": "",
      "translation": "相比之下，沉浸式阅读取决于你是否愿意冒低效、没有目标、甚至浪费时间的风险。",
      "verbRestore": "depend on being willing 还原成“读者自己要愿意”，是人的意愿动作，不是阅读这种活动的属性。",
      "grammar": [
        "主句：主语 Immersive reading，谓语 depends on，宾语为动名词短语 being willing to risk…。",
        "介词短语：(by contrast) 插入状语，标记与上句“工具化时间观”正面相反。",
        "非谓语：being 为动名词作 on 的宾语；willing 作 being 的表语；[to risk…] 不定式补足 willing 的内容。",
        "并列宾语：inefficiency, goallessness, even time-wasting 三个名词并列作 risk 的宾语。",
        "递进：even 把程度从“低效”加码到“浪费时间”。"
      ],
      "pitfall": "depends on 后只能接名词或动名词，不能接 to do；by contrast 是对比信号，必须和上句“工具化”成对读，别单看本句。",
      "logic": "对比（by contrast）：工具化时间观 ↔ 沉浸式阅读，作者立场偏向后者。",
      "pairs": [
        [
          "depends on",
          "hinges on / 取决于"
        ],
        [
          "willing to risk",
          "ready to accept / 愿意承担"
        ],
        [
          "inefficiency",
          "低效"
        ],
        [
          "by contrast",
          "in comparison / 相比之下"
        ]
      ],
      "quiz": "depends on 后面为什么用 being 而不是 be？（介词 on 后须接动名词）"
    },
    "y2016-r3-p3-s4": {
      "trim": "[Try to slot it in (as a to-do list item)] and you’ll manage only goal-focused reading—useful, sometimes, but not the most fulfilling kind.",
      "trunk": "**Try … and you’ll manage only goal-focused reading**.",
      "trunkZh": "你试着……就只能得到以目标为导向的阅读。",
      "hidden": "",
      "translation": "你若试着把它塞进待办清单、当成一个条目，那你只能得到以目标为导向的阅读——这种阅读有时有用，但不是最让人满足的那一种。",
      "verbRestore": "slot it in as a to-do list item 还原成动作“你把阅读当成任务塞进清单”，it 指上文的 reading。",
      "grammar": [
        "并列结构：祈使句 [Try to slot it in as a to-do list item] + and + 结果分句 you’ll manage only goal-focused reading（= 如果……就……）。",
        "非谓语：to slot 不定式作 try 的宾语；it 指代 reading。",
        "介词短语：(as a to-do list item) 作方式状语，说明以什么身份塞进去。",
        "破折号补充：useful, sometimes, but not the most fulfilling kind 为形容词短语，补充说明 goal-focused reading。",
        "省略：kind 后省略 reading，避免重复。"
      ],
      "pitfall": "“祈使 + and”是条件—结果句，不是两个命令；破折号后的 useful… 是补语不是新分句，but 之后的“不满足”才是作者真正的态度落点。",
      "logic": "让步 + 转折：承认目标导向阅读有时有用，但重点落在“不是最令人满足的那种”。",
      "pairs": [
        [
          "slot it in",
          "fit it in / squeeze it in（塞进去）"
        ],
        [
          "manage",
          "end up with / 最终只落得"
        ],
        [
          "goal-focused",
          "target-driven / 目标导向的"
        ],
        [
          "fulfilling",
          "satisfying / 令人满足的"
        ]
      ],
      "quiz": "“Try … and you’ll manage …”是什么结构？（祈使句表条件，and 引出结果）"
    },
    "y2016-r3-p3-s5": {
      "trim": "“The future comes (at us) (like empty bottles) (along an unstoppable and nearly infinite conveyor belt),” writes Gary Eberle (in his book Sacred Time), and “we feel a pressure [to fill these different-sized bottles （days, hours, minutes）] {as they pass}, {for if they get by without being filled, we will have wasted them}.”",
      "trunk": "**The future comes at us** … and **we feel a pressure** …",
      "trunkZh": "未来朝我们而来……我们感到一种压力……",
      "hidden": "for 从句主干：we will have wasted them；其中 if 从句主干：they get by without being filled（they 指 bottles）。",
      "translation": "“未来像空瓶子一样，沿着一条停不下来、几乎无限的传送带朝我们迎面而来，”加里·埃伯尔在《神圣时间》一书中写道，“而当这些大小不一的瓶子（天、小时、分钟）经过时，我们感到一种要把它们填满的压力，因为如果它们空着过去，我们就等于把它们浪费了。”",
      "verbRestore": "feel a pressure 还原为“我们被逼着去填”，pressure 是动作化的受力，不是一件东西。",
      "grammar": [
        "引语一主句：The future comes (at us)，(like empty bottles) 方式状语，(along…conveyor belt) 方向状语。",
        "引述插入：writes Gary Eberle (in his book Sacred Time) 为完全倒装（谓语 + 主语），插在两句引语之间。",
        "引语二主句：we feel a pressure，[to fill…] 不定式作后置定语修饰 pressure。",
        "时间状语从句：{as they pass} 修饰 fill，they 指 bottles。",
        "原因状语从句：{for if they get by without being filled, we will have wasted them}，for 引导原因，内部再套 if 条件从句。",
        "非谓语：being filled 为动名词被动，作 without 的宾语。"
      ],
      "pitfall": "for 在这里是并列连词“因为”，不是介词“为了”；writes Gary Eberle 是倒装插入语，主句仍是被引号包住的那句；different-sized bottles 后的全角括号是解释性同位语（天、小时、分钟）。",
      "logic": "比喻 + 因果（for…if…）：时间被物化成待填容器 → 不填即浪费，这正是效率心态的心理根源。",
      "pairs": [
        [
          "comes at us",
          "approaches us / 朝我们而来"
        ],
        [
          "unstoppable",
          "irresistible / 不可阻挡的"
        ],
        [
          "different-sized",
          "of various lengths / 长短不一的"
        ],
        [
          "get by",
          "pass by / 过去、溜走"
        ]
      ],
      "quiz": "for 在本句是什么词性？（并列连词，表原因“因为”，不是介词）"
    },
    "y2016-r3-p3-s6": {
      "trim": "No mind-set could be worse (for losing yourself in a book).",
      "trunk": "**No mind-set could be worse**.",
      "trunkZh": "没有哪种心态会更糟。（= 这是最糟的心态）",
      "hidden": "",
      "translation": "要想沉浸在书里，没有哪种心态比这更糟糕了。",
      "verbRestore": "losing yourself 还原为动作“你把自己交给书”，是主动忘我，不是“丢失”。",
      "grammar": [
        "主句：主语 No mind-set，谓语 could be，表语 worse（bad 的比较级）。",
        "否定 + 比较级：No…could be worse 等于最高级“这是最糟的”，是强调结构。",
        "介词短语：(for losing yourself in a book) 表评价的角度与范围。",
        "非谓语：losing 为动名词作介词 for 的宾语；yourself 为反身代词，与逻辑主语一致。"
      ],
      "pitfall": "No…worse 是“否定词 + 比较级 = 最高级”，不能译成“没有更糟的”这种平淡说法；for 引出的是“在什么事上最糟”，不是原因。",
      "logic": "双重否定式强调：对“填满每一刻”的心态作全盘否定，收束本段。",
      "pairs": [
        [
          "mind-set",
          "mentality / 心态"
        ],
        [
          "losing yourself in a book",
          "becoming absorbed in a book / 沉浸书中"
        ],
        [
          "could be worse",
          "更糟（此处表最高级）"
        ]
      ],
      "quiz": "No mind-set could be worse 表达的是什么级？（最高级：这是最糟的心态）"
    },
    "y2016-r3-p4-s1": {
      "trim": "So {what does work}?",
      "trunk": "**What does work**?",
      "trunkZh": "什么才真正管用？",
      "hidden": "",
      "translation": "那么，到底什么才管用呢？",
      "verbRestore": "",
      "grammar": [
        "疑问句：特殊疑问词 What 作主语，does 为助动词，work 为实义动词谓语。",
        "省略：work 后省略宾语（起作用的方法），与上文的 doesn’t work 呼应。",
        "逻辑副词：So 承接上文，引出转折后的追问。",
        "标点：问号收束，全句只有一个分句。"
      ],
      "pitfall": "此处 work 是不及物动词“起作用”，不是“工作”；does 是构成疑问的助动词，不是实义“做”。",
      "logic": "承接 + 追问（So）：否定各种方法之后，把话题转向“什么才有效”。",
      "pairs": [
        [
          "work",
          "be effective / 起作用"
        ],
        [
          "So",
          "therefore / 那么"
        ]
      ],
      "quiz": "本句 work 是什么意思？（起作用、有效，不及物动词）"
    },
    "y2016-r3-p4-s2": {
      "trim": "(Perhaps surprisingly), [scheduling regular times (for reading)].",
      "trunk": "无完整主干（省略式回答）：中心词 **scheduling regular times for reading**",
      "trunkZh": "（答案是）为阅读安排固定的时间。",
      "hidden": "",
      "translation": "答案也许出人意料：为阅读安排固定的时间段。",
      "verbRestore": "scheduling 还原成动作“你把时间定下来”，整句承上句省略了 The answer is。",
      "grammar": [
        "片段：全句为动名词短语 [scheduling regular times for reading]，没有谓语，承上句省略主语和系动词（= The answer is scheduling…）。",
        "非谓语：scheduling 为动名词，是短语中心词；regular times 作其宾语。",
        "介词短语：(for reading) 修饰 times，说明这些时间用来做什么。",
        "句子副词：(Perhaps surprisingly) 修饰整个回答，表“出乎意料”。"
      ],
      "pitfall": "这不是病句，而是口语化的省略回答；不要把 scheduling 当谓语去找主语，要补出承前的 The answer is。",
      "logic": "出人意料（Perhaps surprisingly）：答案竟是“定固定时段”，与“提效”的直觉相反。",
      "pairs": [
        [
          "scheduling",
          "setting aside / arranging（安排）"
        ],
        [
          "regular times",
          "fixed times / 固定时段"
        ],
        [
          "surprisingly",
          "unexpectedly / 出乎意料地"
        ]
      ],
      "quiz": "本句为什么没有谓语？（承上句省略 The answer is，整句是动名词短语作答）"
    },
    "y2016-r3-p4-s3": {
      "trim": "You’d think {this might fuel the efficiency mind-set}, but (in fact), Eberle notes, such ritualistic behaviour helps us [“step outside time’s flow”] (into “soul time”).",
      "trunk": "**such ritualistic behaviour helps us step outside time’s flow**.",
      "trunkZh": "这种仪式化的行为帮助我们走出时间的洪流。",
      "hidden": "宾语从句主干：this might fuel the efficiency mind-set（this 指定时这件事）。",
      "translation": "你大概会以为，这会助长效率至上的心态；但事实上，正如埃伯尔所指出的，这种仪式化的行为反而能帮我们“走出时间的洪流”，进入“灵魂时间”。",
      "verbRestore": "ritualistic behaviour 还原成动作“人按仪式反复做同一件事”，不是某种静态属性。",
      "grammar": [
        "并列句一：You’d think (that) this might fuel the efficiency mind-set，宾语从句省略 that。",
        "转折：but 引出真正的判断，前面整句只是“设想”。",
        "插入语：Eberle notes 前后逗号隔开，是引述插入，不构成主句谓语。",
        "主句二：such ritualistic behaviour helps us [step outside time’s flow]，help sb (to) do 结构，step 前省略 to。",
        "介词短语：(into “soul time”) 与 step outside 呼应，表移动的落点。",
        "缩写与所有格：You’d = You would；time’s 是 time 的所有格。"
      ],
      "pitfall": "help us step 中 step 前省略了 to，别把它当作与 helps 并列的谓语；Eberle notes 是插入语，主句主语是 such ritualistic behaviour，不是 notes 的宾语。",
      "logic": "预期—现实对比（You’d think… but in fact）：先立“会助长效率心态”的担心，再用 but 推翻，作者支持仪式化定时。",
      "pairs": [
        [
          "fuel",
          "reinforce / 助长"
        ],
        [
          "ritualistic behaviour",
          "routine-like practice / 仪式化行为"
        ],
        [
          "step outside time’s flow",
          "走出时间的洪流"
        ],
        [
          "in fact",
          "actually / 事实上"
        ]
      ],
      "quiz": "helps us “step” 前面省略了什么？（不定式符号 to，help sb (to) do 结构）"
    },
    "y2016-r3-p4-s4": {
      "trim": "You could limit distractions (by reading only physical books, or on single-purpose e-readers).",
      "trunk": "**You could limit distractions**.",
      "trunkZh": "你可以限制干扰。",
      "hidden": "",
      "translation": "你可以只读纸质书，或者只用单一用途的电子阅读器，以此限制干扰。",
      "verbRestore": "limit distractions 还原成动作“你把干扰收住”，distractions 是被约束的对象。",
      "grammar": [
        "主句：主语 You，谓语 could limit，宾语 distractions。",
        "介词短语：(by reading only physical books, or on single-purpose e-readers) 作方式状语，说明靠什么限制干扰。",
        "非谓语：reading 为动名词作 by 的宾语；or 后承前省略 reading，只留介词 on。",
        "省略：or (reading) on single-purpose e-readers，第二个 reading 省略。",
        "构词：single-purpose 为复合形容词“单一用途的”，对应 multi-purpose。"
      ],
      "pitfall": "or 后面不是新谓语，而是省略了 reading 的并列方式；only 限定的是“只读纸质书”这一选书范围，不是“只能读”。",
      "logic": "手段并列（or）：给出两种并列的降干扰方案，语气是建议（could）。",
      "pairs": [
        [
          "limit",
          "reduce / curb（限制）"
        ],
        [
          "distractions",
          "干扰"
        ],
        [
          "single-purpose",
          "dedicated / 专用的"
        ],
        [
          "physical books",
          "paper books / 纸质书"
        ]
      ],
      "quiz": "or 后面省略了什么？（reading，与前面 reading only physical books 并列）"
    },
    "y2016-r3-p4-s5": {
      "trim": "“Carry a book (with you) (at all times)” can actually work, too—{providing you dip in often enough}, {so that reading becomes the default state} {from which you temporarily surface [to take care of business]}, (before dropping back down).",
      "trunk": "**“Carry a book …” can actually work, too**.",
      "trunkZh": "“随身带一本书”其实也行得通。",
      "hidden": "providing 从句主干：you dip in often enough；so that 从句主干：reading becomes the default state；from which 从句主干：you temporarily surface from the default state。",
      "translation": "“随时随身带一本书”其实也能奏效——前提是你翻得足够勤，让阅读成为你的默认状态；你只是暂时从这个状态里浮出来处理正事，然后再沉回去。",
      "verbRestore": "dip in 还原成动作“你时不时往书里探一探”，不是某种状态；default state 也还原为“你默认就在读书”。",
      "grammar": [
        "主句：主语为引号内的祈使句 “Carry a book with you at all times”（整体作主语），谓语 can work，too 表追加。",
        "条件状语从句：{providing you dip in often enough}，providing = if，钉住成立前提。",
        "结果状语从句：{so that reading becomes the default state} 承接 dip in，说明结果。",
        "定语从句：{from which you temporarily surface} 修饰 the default state，介词 from 提前，不可省。",
        "非谓语：不定式 [to take care of business] 作目的状语；动名词 dropping back down 作 before 的宾语。"
      ],
      "pitfall": "providing 不是“提供”，而是“只要、如果”；from which 要还原成 you surface from the default state；破折号后整串都是条件与结果，不是新的主句。",
      "logic": "条件限定（providing…so that…）：给上一条建议附加成立条件，作者态度是有条件认可。",
      "pairs": [
        [
          "dip in",
          "read briefly / 翻上几页"
        ],
        [
          "default state",
          "常态、默认状态"
        ],
        [
          "take care of business",
          "handle work / 处理正事"
        ],
        [
          "providing",
          "as long as / 只要"
        ]
      ],
      "quiz": "providing 在本句是什么意思？（= if，只要，引导条件从句）"
    },
    "y2016-r3-p4-s6": {
      "trim": "(On a really good day), it no longer feels {as if you’re “making time to read,” but just reading, and making time (for everything else)}.",
      "trunk": "**it** no longer **feels** as if …",
      "trunkZh": "（你）不再感觉像是……",
      "hidden": "as if 从句主干：you’re just reading, and making time for everything else（与“挤时间读书”形成对比）。",
      "translation": "在状态真正好的日子里，你不再觉得自己是在“挤时间读书”，而只是在读书，反倒是要挤出时间去处理别的事情。",
      "verbRestore": "making time 还原成动作“你把时间硬挤出来”，是动作而非“时间”这个物件。",
      "grammar": [
        "主句：形式主语 it，谓语 no longer feels，后接 as if 引导的表语从句（表“感觉像”）。",
        "介词短语：(On a really good day) 作时间/条件状语。",
        "表语从句：as if you’re making time to read, but just reading, and making time for everything else。",
        "并列与省略：not…but… 把“挤时间读书”与“只是在读书”对立；but just reading 前省略 you’re。",
        "否定：no longer 表状态转变，重心在“现在不再如此”。"
      ],
      "pitfall": "it 是虚指，指整体感受，不是具体名词；as if 从句里 but just reading 省略了 you’re，补全成 you’re just reading 才通。",
      "logic": "转折对照（no longer…but just…）：阅读从“待办任务”变成“默认状态”，态度正面。",
      "pairs": [
        [
          "no longer",
          "not any more / 不再"
        ],
        [
          "making time to read",
          "挤时间读书"
        ],
        [
          "just reading",
          "simply reading / 只是读书"
        ],
        [
          "On a really good day",
          "状态好的时候"
        ]
      ],
      "quiz": "but just reading 前省略了什么？（you’re，与前面 you’re making time to read 并列）"
    }
  }
};

window.KAOYAN_LAB_2016.reading4 = {
  "paragraphs": {
    "y2016-r4-p1": {
      "role": "P1 · 现象引入",
      "gist": "经济与人口剧变之下，年轻人正重画通往成功的路线图"
    },
    "y2016-r4-p2": {
      "role": "P2 · 共识与分歧",
      "gist": "两代人都看重同一批传统里程碑，但抵达路径大不相同"
    },
    "y2016-r4-p3": {
      "role": "P3 · 调查例证",
      "gist": "年轻人更重自我实现、频繁换工作与双职工家庭"
    },
    "y2016-r4-p4": {
      "role": "P4 · 影响推论",
      "gist": "这批新取向将渗透美国生活的几乎各个层面"
    },
    "y2016-r4-p5": {
      "role": "P5 · 唯一共识",
      "gist": "两代人都认定年轻人起步比前几代人更难"
    },
    "y2016-r4-p6": {
      "role": "P6 · 个案佐证",
      "gist": "技师施耐德父母无文凭却养好家的往事已难复制"
    }
  },
  "sentences": {
    "y2016-r4-p1-s1": {
      "trim": "(Against a backdrop (of drastic changes (in economy and population structure))), younger Americans are drawing a new 21st-century road map (to success), a latest poll has found.",
      "trunk": "**younger Americans are drawing a new 21st-century road map**, a latest poll has found.",
      "trunkZh": "年轻的美国人正在绘制一张新的 21 世纪路线图（路线的方向由被剥掉的 to success 补足）。",
      "hidden": "句末报道分句的主干：a latest poll has found（最新一项民调发现）——它是消息来源，不是主句谓语。",
      "translation": "在经济与人口结构剧烈变化的背景下，最新一项民调发现，年轻的美国人正在绘制一张通往成功的 21 世纪新路线图。",
      "verbRestore": "road map（路线图）是名词化的“规划好的走法”，还原成动作即“他们重新安排怎么走才算成功”，而不是一张静态的图。",
      "grammar": [
        "主句：主语 younger Americans，谓语 are drawing（现在进行时），宾语 a new 21st-century road map。",
        "介词短语：(Against a backdrop …) 作句首背景状语；其内部 (of drastic changes) 修饰 backdrop，(in economy and population structure) 修饰 changes，三层嵌套。",
        "后置定语：(to success) 是介词短语修饰 road map，交代这张路线图通向哪里。",
        "报道分句：a latest poll has found 置于句末，交代整句结论的来源，位置后置但不倒装，也不改变主句结构。",
        "时态：are drawing 用进行时，强调“重画”是正在发生、尚未定型的趋势。"
      ],
      "pitfall": "主语之前压了三层介词短语共 11 个词，真正的主语 younger Americans 要到第二个逗号后才出现；句末 a latest poll has found 是“消息来源”，很容易被误当成主句谓语。读法：先掐掉句首状语块与句末报道分句，只剩“谁 + 正在做什么”。",
      "logic": "背景铺垫（Against a backdrop of）：经济与人口剧变在前，重画路线在后，暗示后者是对前者的回应。",
      "pairs": [
        [
          "road map to success",
          "path for reaching the finish line（第 37 题 paths / 第 36 题 mark of a successful life）"
        ],
        [
          "a latest poll has found",
          "the survey found（第 3 段句末同义报道语）"
        ],
        [
          "drastic changes",
          "dramatic shifts / 剧烈变动"
        ]
      ],
      "quiz": "句末的 a latest poll has found 充当什么成分？（消息来源，说明全句结论出自最新民调，不是主句谓语）"
    },
    "y2016-r4-p2-s1": {
      "trim": "(Across generational lines), Americans continue to prize many of the same traditional milestones of a successful life, [including getting married, having children, owning a home, and retiring (in their sixties)].",
      "trunk": "**Americans continue to prize** many of the same traditional milestones of a successful life.",
      "trunkZh": "美国人继续看重成功人生中许多相同的传统里程碑。",
      "hidden": "",
      "translation": "跨越代际来看，美国人依然看重成功人生中许多相同的传统里程碑，包括结婚、生子、买房，以及在六十多岁时退休。",
      "verbRestore": "milestones（里程碑）是名词化的“阶段性目标”，还原成动作即“人生要走到哪几步才算成功”，具体清单由 including 展开。",
      "grammar": [
        "主句：主语 Americans，谓语 continue to prize（continue 后接不定式），宾语 many of the same traditional milestones of a successful life。",
        "介词短语：(Across generational lines) 作范围状语，说明这个“看重”是跨代际成立的。",
        "非谓语（不定式）：to prize 作 continue 的宾语，表示“继续做同一件事”。",
        "非谓语（现在分词）：[including …] 由分词充当介词性列举引导词，其宾语是四个并列动名词 getting / having / owning / retiring。",
        "介词短语：(in their sixties) 修饰 retiring，把退休年龄锁定在六十多岁。"
      ],
      "pitfall": "including 后面是四个动名词的长并列，最后一项 and retiring 与前三项同级，不要读成 including 只管前两项；continue to prize 里的 prize 是动词“看重”，不是名词“奖品”。策略：见 including 先往后找 and 收尾，把整串按同一层级数完。",
      "logic": "共性铺垫：先确认两代人在“目标”上没有分歧，为下句 But 的“路径分歧”蓄足反差。",
      "pairs": [
        [
          "prize",
          "attach importance to（第 37 题 C 的动词短语）"
        ],
        [
          "milestones of a successful life",
          "marks of a successful life（第 36 题）"
        ],
        [
          "having children",
          "having a family with children（第 36 题 B）"
        ],
        [
          "retiring in their sixties",
          "working beyond retirement age（第 36 题 C 的反向设置）"
        ]
      ],
      "quiz": "including 后面一共并列了几个动名词？（四个：getting married / having children / owning a home / retiring）"
    },
    "y2016-r4-p2-s2": {
      "trim": "But {while young and old mostly agree (on {what constitutes the finish line (of a fulfilling life)})}, they offer strikingly different paths (for reaching it).",
      "trunk": "they **offer strikingly different paths**.",
      "trunkZh": "他们却给出了截然不同的路径。",
      "hidden": "让步从句主干：young and old mostly agree；介词 on 后的宾语从句主干：what constitutes the finish line（what 在从句中作主语）。",
      "translation": "但是，尽管年轻人和年长者在“什么才算圆满人生的终点线”上大体一致，他们通往终点的路径却大不相同。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 they，谓语 offer，宾语 strikingly different paths。",
        "让步状语从句：{while young and old mostly agree on …}，此处 while 表“虽然”；从句内 young and old 并列作主语，谓语 agree on 的宾语是 what 从句。",
        "宾语从句：{what constitutes the finish line of a fulfilling life} 作介词 on 的宾语，what 在从句中作主语，语序为陈述语序。",
        "介词短语：(of a fulfilling life) 修饰 finish line，限定是“圆满人生”的终点。",
        "非谓语：动名词 reaching 作介词 for 的宾语，(for reaching it) 整体修饰 paths；it 回指 the finish line。"
      ],
      "pitfall": "while 在这里是“虽然”而非“当……时”，判断依据是主句出现了对比性的 different；agree on 后面接的不是名词而是 what 引导的从句，且从句用陈述语序。策略：见 while + 前后两个对比主语 + 主句不同的评价，直接译“尽管”。",
      "logic": "转折（But）+ 让步（while）：共识停在“终点”，分歧落在“路径”，重心在主句。",
      "pairs": [
        [
          "agree on",
          "share the same view（第 39 题 both young and old agree）"
        ],
        [
          "the finish line of a fulfilling life",
          "a successful life / 成功人生的终点"
        ],
        [
          "strikingly different paths",
          "quite different routes（第 37 题 paths）"
        ],
        [
          "reaching it",
          "getting there / 抵达终点"
        ]
      ],
      "quiz": "本句 while 是什么意思？（虽然，引导让步状语从句，不是“当……时”）"
    },
    "y2016-r4-p3-s1": {
      "trim": "Young people {who are still getting started (in life)} were more likely (than older adults) [to prioritize personal fulfillment (in their work)], [to believe {they will advance their careers most (by regularly changing jobs)}], [to favor communities (with more public services) and (a faster pace of life)], [to agree {that couples should be financially secure (before getting married) or (having children)}], and [to maintain {that children are best served (by two parents) [working (outside the home)]}], the survey found.",
      "trunk": "Young people were **more likely** (than older adults) to do A, B, C, D and E, the survey found.（五个 to do 并列说明“更可能在哪些方面”）",
      "trunkZh": "年轻人比年长者更可能……（调查发现，后面五件事同级并列）。",
      "hidden": "各宾语从句的内部主干：they will advance their careers most；couples should be financially secure；children are best served by two parents working outside the home。",
      "translation": "调查发现，与年长者相比，人生仍处于起步阶段的年轻人更可能在以下方面突出：在工作中优先追求个人成就感；相信频繁更换工作最有利于职业晋升；偏爱公共服务更多、生活节奏更快的社区；认同夫妻在结婚或生育前应先有经济保障；并坚持认为父母双方都在外工作对子女最为有利。",
      "verbRestore": "personal fulfillment（个人实现）是名词化的“把自己想做的事做成”，还原成动作即“他们要先满足自己的志趣，再谈其他”。",
      "grammar": [
        "主句：主语 Young people，系动词 were，表语 more likely，后接五个并列不定式说明“更可能做什么”；(than older adults) 作比较状语。",
        "定语从句：{who are still getting started in life} 修饰 Young people，把主语与谓语 were 隔开；(in life) 修饰 getting started。",
        "非谓语并列（不定式）：prioritize / believe / favor / agree / maintain 五者由逗号 + and 串成同级并列，共用 were more likely。",
        "宾语从句：{they will advance their careers most}、{that couples should be financially secure …}、{that children are best served …} 分别作 believe / agree / maintain 的宾语。",
        "非谓语（分词）：[working outside the home] 现在分词作后置定语修饰 two parents；[getting started]、[changing jobs]、[getting married]、[having children] 均为动名词，分别作介词或宾语。",
        "比较结构：more likely than older adults 是“A 比 B 更可能”的比较级，比较双方必须同为人群。"
      ],
      "pitfall": "五个不定式横跨五行、中间还塞着三个 that 从句，极易读丢统摄全句的 were more likely；第二个 to believe 后的 they 指 young people，不是 older adults。策略：先锁定 were more likely to 这个框架，再数 to 的个数，确认五件事同级。",
      "logic": "举例支撑：用五个“更可能”把上句抽象的“路径不同”落到实处，态度中性偏描述。",
      "pairs": [
        [
          "regularly changing jobs",
          "hold an occupation longer（第 37 题 B 的反向设置）"
        ],
        [
          "a faster pace of life",
          "a slower life pace（第 37 题 A 的反向设置）"
        ],
        [
          "financially secure before getting married",
          "pre-marital finance（第 37 题 C）"
        ],
        [
          "two parents working outside the home",
          "childcare outside the home（第 37 题 D）"
        ]
      ],
      "quiz": "were more likely 后一共并列了几个不定式？（五个：prioritize / believe / favor / agree / maintain）"
    },
    "y2016-r4-p4-s1": {
      "trim": "(From career to community and family), these contrasts suggest {that (in the aftermath (of the searing Great Recession)), those [just starting out (in life)] are defining priorities and expectations {that will increasingly spread (through virtually all aspects) (of American life), (from consumer preferences) (to housing patterns) (to politics)}}.",
      "trunk": "**these contrasts suggest that** …",
      "trunkZh": "这些反差表明……（整个 that 从句作 suggest 的宾语）。",
      "hidden": "宾语从句主干：those just starting out in life are defining priorities and expectations；定语从句主干：that will increasingly spread through virtually all aspects of American life。",
      "translation": "从职业到社区再到家庭，这些反差表明：在灼痛人心的大衰退余波之中，那些刚刚起步的人正在界定自己的优先事项与期望，而这些优先事项与期望将日益渗透到美国生活的几乎方方面面——从消费偏好到居住模式，再到政治。",
      "verbRestore": "priorities and expectations（优先事项与期望）是名词化的“先做什么、指望什么”，还原成动作即“他们在排先后、定标准”，下文才谈这套标准的外溢。",
      "grammar": [
        "主句：主语 these contrasts，谓语 suggest，宾语为 that 引导的宾语从句。",
        "介词短语：(From career to community and family) 作范围状语，交代“反差”覆盖的三个领域。",
        "宾语从句：主干 those … are defining priorities and expectations；(in the aftermath of the searing Great Recession) 是时间状语，插在从句主语之前。",
        "非谓语：[just starting out in life] 现在分词短语作后置定语修饰 those，不是谓语。",
        "定语从句：{that will increasingly spread through virtually all aspects of American life} 修饰 priorities and expectations。",
        "介词短语并列：(from consumer preferences) (to housing patterns) (to politics) 三个短语接力举例，说明 aspects 具体指什么。"
      ],
      "pitfall": "宾语从句里 those 后面紧跟的不是谓语而是分词定语 starting out，真正的谓语是 are defining；句末 from … to … to … 是对 aspects 的举例，不是新增的句子成分。策略：见 those + 分词，先跳过定语，直接找 are。",
      "logic": "推论（suggest that）：由前文两代人的反差，推出影响面——年轻人的取向会外溢到全社会。",
      "pairs": [
        [
          "these contrasts",
          "the differences between young and old（上段路径分歧）"
        ],
        [
          "just starting out in life",
          "getting established（第 39 题 D 的 the young）"
        ],
        [
          "spread through virtually all aspects",
          "reach almost all aspects（第 38 题 D）"
        ],
        [
          "defining priorities and expectations",
          "the priorities and expectations defined by the young（第 38 题题干）"
        ]
      ],
      "quiz": "those 后面的 just starting out in life 是什么成分？（现在分词短语作后置定语，谓语是后面的 are defining）"
    },
    "y2016-r4-p5-s1": {
      "trim": "Young and old converge (on one key point): Overwhelming majorities (of both groups) said {they believe {it is harder (for young people today) [to get started (in life)] than it was (for earlier generations)}}.",
      "trunk": "**Young and old converge on one key point**.",
      "trunkZh": "年轻人和年长者在同一个关键点上看法一致。",
      "hidden": "冒号后宾语从句主干：Overwhelming majorities … said they believe …；内层从句主干：it is harder for young people today to get started in life than it was for earlier generations。",
      "translation": "年轻人和年长者在这样一个关键点上看法一致：两个群体中绝大多数人都表示，他们认为今天的年轻人要在人生中起步，比前几代人更难。",
      "verbRestore": "get started in life（在人生中起步）本身就是动作；句子用 it is harder 把它压成抽象判断，还原即“今天这一步迈出去要比过去费更大劲”。",
      "grammar": [
        "主句：主语 Young and old 并列，谓语 converge，(on one key point) 作状语，说明在什么上一致。",
        "冒号结构：冒号后整句是对 one key point 的具体交代，不是新的独立层级。",
        "宾语从句一：{they believe …} 作 said 的宾语，内部再套一层 believe 的宾语从句。",
        "形式主语：内层从句 it is harder … to get started 中 it 是形式主语，真正的主语是不定式 [to get started in life]。",
        "比较结构：harder … than it was for earlier generations，than 后的 it 指代“起步这件事”，was 后省略了 harder。",
        "介词短语：(for young people today) 引出不定式的逻辑主语，(for earlier generations) 引出比较对象的逻辑主语。"
      ],
      "pitfall": "两个 it 都不是实义指代：前一个是形式主语，后一个指“起步”这件事；than 从句里省略了 harder，不补全就会读成“比过去那件事更难”。策略：先还原 It is harder for A to do X than it was for B (to do X)。",
      "logic": "共识收束（converge）：前面讲分歧，这里转向两代人唯一一致的判断，为后文个案做铺垫。",
      "pairs": [
        [
          "converge on",
          "agree on（第 39 题 Both young and old agree）"
        ],
        [
          "Overwhelming majorities",
          "big majorities（下句同义替换）"
        ],
        [
          "harder … to get started in life",
          "getting established is harder（第 39 题 D）"
        ]
      ],
      "quiz": "it is harder for young people today to get started 中的 it 是什么成分？（形式主语，真正主语是 to get started in life）"
    },
    "y2016-r4-p5-s2": {
      "trim": "{While younger people are somewhat more optimistic (than their elders) (about the prospects) (for those [starting out today])}, big majorities (in both groups) believe {those “just getting started in life” face a tougher climb (than earlier generations) (in reaching such signpost achievements) (as securing a good-paying job, starting a family, managing debt, and finding affordable housing)}.",
      "trunk": "**big majorities believe** …",
      "trunkZh": "绝大多数人认为……（宾语从句说明“认为什么”）。",
      "hidden": "让步从句主干：younger people are more optimistic；宾语从句主干：those … face a tougher climb than earlier generations。",
      "translation": "尽管年轻人对今天起步者的前景比年长者略为乐观，但两个群体中的绝大多数人都认为，那些“刚刚在人生中起步”的人，在取得诸如获得一份高薪工作、组建家庭、偿还债务、找到负担得起的住房这类标志性成就时，要比前几代人爬得更艰难。",
      "verbRestore": "signpost achievements（路标式成就）是名词化的“走到某个节点”，还原成动作即“找到工作、成家、还债、安家”，正是 last 四个动名词在展开的内容。",
      "grammar": [
        "让步状语从句：{While younger people are somewhat more optimistic than their elders about the prospects for those starting out today}，while 表“尽管”，重心在主句。",
        "主句：主语 big majorities，(in both groups) 后置修饰，谓语 believe，宾语为省略 that 的从句。",
        "宾语从句：those … face a tougher climb than earlier generations in reaching such signpost achievements as …。",
        "非谓语：[starting out today] 现在分词短语作后置定语修饰 those。",
        "介词短语：(about the prospects) 修饰 optimistic，(for those starting out today) 修饰 prospects；(in reaching …) 说明“在哪一环”更难。",
        "比较结构：more optimistic than their elders 比“乐观程度”，a tougher climb than earlier generations 比“攀爬难度”，两个 than 基准不同。"
      ],
      "pitfall": "句中两个 than 的比较对象不一样：while 从句里比的是“乐观程度”，主句里比的是“攀爬难度”，混读就会得出“年轻人更悲观”的反结论；such … as 中间被 in reaching 隔开，as 后四个动名词才是成就的举例。策略：先抓 big majorities believe 这个主句骨架，把 while 从句整块当让步垫底。",
      "logic": "让步（While）+ 转折重心：年轻人只是“略为乐观”，两代人的共同判断仍是“起步更难”。",
      "pairs": [
        [
          "somewhat more optimistic",
          "a bit more hopeful / 略为乐观"
        ],
        [
          "a tougher climb",
          "harder / 更艰难（第 39 题 D）"
        ],
        [
          "securing a good-paying job",
          "good-paying jobs are less available（第 39 题 A 的改写）"
        ],
        [
          "finding affordable housing",
          "housing loans today are easy to obtain（第 39 题 C 的反向设置）"
        ]
      ],
      "quiz": "such signpost achievements as 后面并列了几个动名词？（四个：securing / starting / managing / finding）"
    },
    "y2016-r4-p6-s1": {
      "trim": "Pete Schneider considers the climb tougher today.",
      "trunk": "**Pete Schneider considers the climb tougher** today.",
      "trunkZh": "皮特·施耐德认为今天的攀爬更艰难。",
      "hidden": "",
      "translation": "皮特·施耐德认为，如今向上攀爬这一路更难了。",
      "verbRestore": "the climb 是名词化的“向上爬的过程”，还原成动作即“从起步到立足要一级一级往上爬”，tougher 是对这个动作过程难度的判定。",
      "grammar": [
        "主句：主语 Pete Schneider，谓语 considers，宾语 the climb，宾语补足语 tougher，三者构成“consider + 宾语 + 宾补”的判断句型。",
        "比较级：tougher 是 tough 的比较级，句中未出现 than，比较对象由上下文（上段 earlier generations）承接。",
        "副词：today 作时间状语，把“更难”限定在当下，与上段“比前几代更难”呼应。",
        "及物动词：consider 此类句型中宾补可用形容词，等价于 considers that the climb is tougher。"
      ],
      "pitfall": "the climb 是宾语，tougher 是宾语补足语，二者之间没有 be 动词；不要读成“考虑攀爬这件事”而丢掉“更难”这个判断。策略：见 consider / find / think + 名词 + 形容词，直接补成“认为某物怎么样”。",
      "logic": "承接判定：把上段“两代人共识”落到一个具体人身上，正面引出个案。",
      "pairs": [
        [
          "considers the climb tougher",
          "believes it is harder（第 39 题 harder / 上段 a tougher climb）"
        ],
        [
          "the climb",
          "getting started / 起步爬升"
        ],
        [
          "today",
          "nowadays / 如今"
        ]
      ],
      "quiz": "the climb 与 tougher 之间是什么关系？（tougher 是宾语补足语，相当于 considers that the climb is tougher）"
    },
    "y2016-r4-p6-s2": {
      "trim": "Schneider, <a 27-year-old auto technician (from the Chicago suburbs)>, says {he struggled [to find a job] (after graduating (from college))}.",
      "trunk": "**Schneider says** …",
      "trunkZh": "施耐德说……（宾语从句交代说了什么）。",
      "hidden": "宾语从句主干：he struggled to find a job；(after graduating from college) 交代时间。",
      "translation": "施耐德是来自芝加哥郊区的一名 27 岁汽车技师，他说自己大学毕业后费了很大劲才找到工作。",
      "verbRestore": "",
      "grammar": [
        "主句：主语 Schneider，谓语 says，宾语为省略 that 的从句。",
        "同位语：<a 27-year-old auto technician from the Chicago suburbs> 由两个逗号夹住，解释 Schneider 的身份；(from the Chicago suburbs) 修饰 technician。",
        "宾语从句：he struggled to find a job，struggle 后接不定式表示“费力才做成”。",
        "非谓语（不定式）：[to find a job] 作 struggled 的宾语。",
        "介词短语：(after graduating from college) 作时间状语，其中 graduating 是动名词，逻辑主语与 he 一致。"
      ],
      "pitfall": "两个逗号之间是同位语而非插入的谓语，删掉后句子照样成立；struggle to do 是“艰难地做成”，不是“挣扎着不去做”。策略：先删同位语，恢复 Schneider says he struggled to find a job。",
      "logic": "",
      "pairs": [
        [
          "struggled to find a job",
          "had difficulty finding a job / 找工作很费劲"
        ],
        [
          "auto technician",
          "mechanic / 汽车技师"
        ],
        [
          "after graduating from college",
          "after college / 大学毕业后"
        ]
      ],
      "quiz": "两个逗号之间的 a 27-year-old auto technician 是什么成分？（Schneider 的同位语，说明其身份）"
    },
    "y2016-r4-p6-s3": {
      "trim": "Even {now that he is working steadily}, he said, “I can’t afford [to pay my monthly mortgage payments (on my own)], so I have to rent rooms out (to people) [to make that happen].”",
      "trunk": "**I can’t afford to pay my monthly mortgage payments**, so I have to rent rooms out to people.",
      "trunkZh": "我无力支付每月的房贷，所以只好把房间租给别人。",
      "hidden": "让步从句主干：he is working steadily；he said 为插入的报道分句。",
      "translation": "他说，即便如今工作稳定，他也“无力独自承担每月的房贷，所以只好把房间租给别人，才能把房贷还上”。",
      "verbRestore": "mortgage payments（房贷月供）是名词化的“按月把钱付出去”，还原成动作即“每个月都得往外掏一笔钱”。",
      "grammar": [
        "让步状语从句：Even {now that he is working steadily}，now that 表“既然/如今”，even 把让步推到“即便”的强度。",
        "插入分句：he said 插在从句与引语之间，交代引语来源，不参与让步关系。",
        "引语主句一：主语 I，谓语 can’t afford，宾语 [to pay my monthly mortgage payments]。",
        "结果分句：so 引出 I have to rent rooms out to people，与前半构成因果。",
        "非谓语/介词短语：[to make that happen] 不定式作目的状语；(on my own) 方式状语限定“独自”；(to people) 交代出租对象。"
      ],
      "pitfall": "now that 不是“现在那个”，而是连词“既然/如今”，与 even 连用意为“即便现在……也”；rent rooms out 的 out 是副词，宾语 rooms 插在动词与副词之间，别把 out to people 当成一个新介词短语。策略：先删 even 从句与 he said，直接读引号内的“付不起 → 所以出租”。",
      "logic": "让步（Even now that）+ 因果（so）：即便工作稳定，仍要靠出租房间才能还贷。",
      "pairs": [
        [
          "can’t afford to pay",
          "cannot cover the cost / 付不起"
        ],
        [
          "on my own",
          "by myself / 独自"
        ],
        [
          "rent rooms out",
          "let out rooms / 出租房间"
        ],
        [
          "working steadily",
          "having a steady job / 有稳定工作"
        ]
      ],
      "quiz": "now that 在句中是什么意思？（既然、如今，引导让步状语从句，与 even 连用表“即便现在……”）"
    },
    "y2016-r4-p6-s4": {
      "trim": "[Looking back], he is struck {that his parents could provide a comfortable life (for their children) {even though neither had completed college {when he was young}}}.",
      "trunk": "he **is struck that** …",
      "trunkZh": "他深受触动：……（that 从句交代触动他的是什么）。",
      "hidden": "宾语从句主干：his parents could provide a comfortable life；让步从句主干：neither had completed college。",
      "translation": "回想起来，让他感触很深的是：尽管他小时候父母两人都没有读完大学，他们却能给孩子们提供舒适的生活。",
      "verbRestore": "be struck 的 struck 是“被打中”，还原成动作即“这个事实撞了他一下”，所以译“深受触动/震惊”，不是“被罢工”。",
      "grammar": [
        "主句：主语 he，谓语 is struck（被动结构 be struck that …），后接 that 从句说明触动他的内容。",
        "非谓语：[Looking back] 现在分词短语作时间状语，逻辑主语是 he。",
        "宾语从句：his parents could provide a comfortable life for their children，could 表过去的能力。",
        "让步状语从句：{even though neither had completed college …}，neither 是否定代词，指父母两人都不。",
        "时间状语从句：{when he was young} 修饰 had completed，把“没读完大学”锚定在他年幼时期。"
      ],
      "pitfall": "neither 本身已含“两者都不”，后面不能再加 not；had completed 用过去完成时，表示“在提供舒适生活之前就没读完”，时态先后不能抹平成一般过去。策略：先读主句 he is struck，再把 even though 从句当让步垫底。",
      "logic": "让步（even though）+ 反差：没有大学文凭，却仍给孩子提供了舒适生活。",
      "pairs": [
        [
          "Looking back",
          "in retrospect / 回想起来"
        ],
        [
          "is struck",
          "is impressed / 深感触动"
        ],
        [
          "neither had completed college",
          "parents who didn’t have college degrees（下句同义）"
        ]
      ],
      "quiz": "neither 指谁？（his parents 两人，意为“两人都没有”）"
    },
    "y2016-r4-p6-s5": {
      "trim": "“I still grew up (in an upper middle-class home) (with parents) {who didn’t have college degrees},” Schneider said.",
      "trunk": "**I still grew up** in an upper middle-class home with parents, Schneider said.",
      "trunkZh": "我依然是在一个中上阶层家庭里、跟着父母长大的。",
      "hidden": "定语从句主干：who didn’t have college degrees（修饰 parents）。",
      "translation": "施耐德说：“可我依然是在一个中上阶层家庭里长大的，父母并没有大学文凭。”",
      "verbRestore": "",
      "grammar": [
        "引语主句：主语 I，谓语 grew up，(in an upper middle-class home) 作地点状语。",
        "介词短语：(with parents) 作伴随状语，交代成长时与谁一起生活。",
        "定语从句：{who didn’t have college degrees} 修饰 parents，说明父母没有学历。",
        "报道分句：Schneider said 置于引语之后，是英语新闻引语的常规位置，不是并列谓语。",
        "副词：still 与上句“如今更难”对照，强调“当年照样过上了中上阶层生活”。"
      ],
      "pitfall": "引语结束后的 Schneider said 是报道分句，不是主句的第二个谓语；who 从句紧跟 parents 而不是 home，修饰对象别弄错。策略：先读引号内的完整句，再看引号外的 said。",
      "logic": "转折对照（still）：上一句说今天不再可能，这句强调自己当年确实受益于中上阶层家庭。",
      "pairs": [
        [
          "upper middle-class home",
          "a well-off family / 中上阶层家庭"
        ],
        [
          "didn’t have college degrees",
          "neither had completed college（上句同义）"
        ],
        [
          "grew up",
          "was raised / 长大"
        ]
      ],
      "quiz": "who didn’t have college degrees 修饰谁？（parents，不是 home）"
    },
    "y2016-r4-p6-s6": {
      "trim": "“I don’t think {people are capable (of that) anymore}.”",
      "trunk": "**I don’t think** …",
      "trunkZh": "我认为……不（否定从主句前移到从句）。",
      "hidden": "宾语从句主干：people are capable of that（anymore 置句末，把否定的时间范围锁在“如今”）。",
      "translation": "“我认为如今的人已经做不到这一点了。”",
      "verbRestore": "capable 是形容词化的“有能力”，还原成动作即“人们还做得到那件事”，否定实际落在“做得到”上，而不是“我认为”上。",
      "grammar": [
        "主句：主语 I，谓语 don’t think，宾语为省略 that 的宾语从句。",
        "宾语从句：people are capable of that，anymore 置于句末表“如今不再”。",
        "否定前移：I don’t think + 肯定从句，实际否定落在从句的 capable 上，等于 I think people are not capable of that。",
        "形容词短语：be capable of 是固定搭配，of 后接名词或代词，此处 that 回指上句“无文凭也能养好家”这件事。",
        "时间限定：anymore 与否定配合，意为“再也不”，把结论限定在当下。"
      ],
      "pitfall": "don’t think 后跟肯定形式，不能按字面译成“我不认为人们有能力”，要转成“我认为人们做不到”；anymore 与否定前移配合，表示“如今再也不”。策略：遇 I don’t think + 肯定句，先把否定搬到从句里再翻。",
      "logic": "否定判断（don’t think … anymore）：结论是“那种生活在今天已不可能”，与上句中上阶层往事形成今昔对照。",
      "pairs": [
        [
          "are capable of that",
          "can do that / 做得到那件事"
        ],
        [
          "anymore",
          "no longer / 不再"
        ],
        [
          "don’t think",
          "believe … not / 认为……不"
        ]
      ],
      "quiz": "I don’t think people are capable of that 的否定实际落在哪里？（落在从句 capable 上，意为“我认为人们已经做不到了”）"
    }
  }
};
