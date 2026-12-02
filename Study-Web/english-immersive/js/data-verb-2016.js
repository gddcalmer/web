/* 2016 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2016 = window.KAOYAN_VERB_2016 || {};

window.KAOYAN_VERB_2016.reading1 = {
  "y2016-r1-p1-s1": {
    "clauses": [
      "主句：It is true that …（It 为形式主语）",
      "主语从句：that high-school coding classes aren’t essential",
      "非谓语（动名词）：learning computer science（作介词 for 的宾语）",
      "介词短语：in college（限定场景）"
    ],
    "verbs": [
      {
        "chunk": "is true",
        "gloss": "是真的（对说法作判定）",
        "dir": "flat"
      },
      {
        "chunk": "aren’t essential",
        "gloss": "并非必需（否定必要性，松开约束）",
        "dir": "flat"
      },
      {
        "chunk": "learning",
        "gloss": "学习（把知识收进头脑）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "It’s true that",
        "judge": "让步只取主句：先认下对方说法，真正立场在下一句 However 之后"
      },
      {
        "word": "in college",
        "judge": "钉范围：只谈大学阶段这一用途，不涉其他场景"
      }
    ],
    "reading": "作者 对 高中编程课 作出「并非大学学习前提」的判定，方向中性（承认非必需，未否定其价值）",
    "predict": "若出题，正确项必是「高中编程课不是大学学计算机的必要条件」方向",
    "gist10": "高中编程课并非必需",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "高中编程课是大学学计算机的必修基础",
        "by": "aren’t essential"
      },
      {
        "type": "过度推断",
        "text": "没学过编程的学生大学一定跟不上",
        "by": "aren’t essential（只说非必需，未说学不好）"
      },
      {
        "type": "偷换概念",
        "text": "高中编程课对学生毫无价值",
        "by": "for learning computer science in college（只否定这一用途，未否定全部价值）"
      }
    ]
  },
  "y2016-r1-p1-s2": {
    "clauses": [
      "主句（引语）：Students can catch up",
      "转述分句：said Tom Cortina（谓语前置的倒装）",
      "介词短语：without experience（修饰 Students）",
      "介词短语：after a few introductory courses（时间状语）"
    ],
    "verbs": [
      {
        "chunk": "can",
        "gloss": "能够（对可能性的判定）",
        "dir": "flat"
      },
      {
        "chunk": "catch up",
        "gloss": "赶上来（把落下的进度收回）",
        "dir": "in"
      },
      {
        "chunk": "said",
        "gloss": "说道（把结论抛给读者）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "without experience",
        "judge": "钉范围：只限定「零基础」这一类学生"
      },
      {
        "word": "after a few introductory courses",
        "judge": "钉范围：给出赶上所需的时间与课程量"
      }
    ],
    "reading": "科尔蒂纳 对 零基础学生 给出「几门入门课后能追上」的判断，方向正（差距可弥补）",
    "predict": "若出题，正确项必是「基础可以后补、差距能追上」方向",
    "gist10": "零基础也能赶上来",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "没有编程经验的学生无法适应大学课程",
        "by": "can catch up"
      },
      {
        "type": "过度推断",
        "text": "上几门入门课就一定追平甚至超过同学",
        "by": "can catch up（只说能赶上，未说超越）"
      },
      {
        "type": "无中生有",
        "text": "这些入门课程由卡内基梅隆大学开设",
        "by": "after a few introductory courses（未交代由谁开设）"
      }
    ]
  },
  "y2016-r1-p2-s1": {
    "clauses": [
      "主句：early exposure is beneficial",
      "插入语（转述）：Cortina said",
      "名词化：exposure ← expose（宾语省略）"
    ],
    "verbs": [
      {
        "chunk": "said",
        "gloss": "表示、认为（把观点抛出）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（判定归类）",
        "dir": "flat"
      },
      {
        "chunk": "is beneficial",
        "gloss": "有益（好处流向学习者）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "However",
        "judge": "取前舍后：上一段「并非必需」被让掉，重心落在「有益」上"
      }
    ],
    "reading": "科尔蒂纳 对 早期接触 给出正面评价，方向正（有益）",
    "predict": "若出题，正确项必是「早点接触有好处」方向",
    "gist10": "早期接触有益",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "科尔蒂纳否认早期接触的作用",
        "by": "beneficial"
      },
      {
        "type": "答非所问",
        "text": "高中编程课应成为大学必修",
        "by": "early exposure is beneficial（只说有益，未说必修）"
      },
      {
        "type": "过度推断",
        "text": "接触得越早效果就一定越好",
        "by": "beneficial（只判定有益，未比较早晚程度）"
      }
    ]
  },
  "y2016-r1-p2-s2": {
    "clauses": [
      "时间状语从句：When younger kids learn computer science",
      "主句：they learn that …",
      "宾语从句：it’s not just a string of letters and numbers—but a tool",
      "非谓语（不定式）：to build apps / create artwork / test hypotheses（并列作后置定语）"
    ],
    "verbs": [
      {
        "chunk": "learn (从句)",
        "gloss": "学习（把知识收进来）",
        "dir": "in"
      },
      {
        "chunk": "learn (主句)",
        "gloss": "认识到（形成判断）",
        "dir": "flat"
      },
      {
        "chunk": "build",
        "gloss": "开发、搭建（把东西做出来）",
        "dir": "out"
      },
      {
        "chunk": "create",
        "gloss": "创作（产出作品）",
        "dir": "out"
      },
      {
        "chunk": "test",
        "gloss": "检验（验证假设）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "When",
        "judge": "钉范围：限定在「更小的孩子学计算机」这一情形"
      },
      {
        "word": "not just … but",
        "judge": "取前舍后：否掉「只是字母数字」的刻板印象，重心落在 a tool"
      },
      {
        "word": "or",
        "judge": "并列：三种用途任选其一，不是递进"
      }
    ],
    "reading": "小学习者 把 计算机 从「字母数字」改判为「能动手的工具」，方向正（去神秘化、抬价值）",
    "predict": "若出题，正确项必是「计算机是能做东西的工具、不只是符号」方向",
    "gist10": "计算机不只是字母数字",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "计算机科学对小孩而言只是一堆难懂的符号",
        "by": "not just … but a tool"
      },
      {
        "type": "以偏概全",
        "text": "学编程就是为了做手机应用",
        "by": "or create artwork, or test hypotheses（三种用途并列）"
      },
      {
        "type": "字面含义",
        "text": "string 指的是一根绳子",
        "by": "a string of letters and numbers（此处是「一串」）"
      }
    ]
  },
  "y2016-r1-p2-s3": {
    "clauses": [
      "主句：It is not as hard（It 为形式主语）",
      "真正主语（不定式）：to transform their thought processes",
      "比较状语从句：as it is for older students",
      "介词短语：for them / for older students（比较双方）"
    ],
    "verbs": [
      {
        "chunk": "is (not as hard)",
        "gloss": "是（判定难度）",
        "dir": "flat"
      },
      {
        "chunk": "to transform",
        "gloss": "转变、改造（重塑内部认知方式）",
        "dir": "in"
      },
      {
        "chunk": "is (比较从句)",
        "gloss": "是（同上判定，谓语省略重复）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not as … as",
        "judge": "比较基准：以年长学生为基准，得出「更不难」的结论"
      },
      {
        "word": "for older students",
        "judge": "钉范围：把比较对象限定为年长学生"
      }
    ],
    "reading": "年幼学生 改造 自身思维方式 的难度低于年长学生，方向正（年龄小更占优）",
    "predict": "若出题，正确项必是「小孩子更容易改变思维方式」方向",
    "gist10": "小孩改思维更容易",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "年长学生比年幼学生更容易转变思维",
        "by": "not as hard … as it is for older students"
      },
      {
        "type": "偷换概念",
        "text": "小孩子学编程比成年人学得更快",
        "by": "transform their thought processes（讲的是改思维方式，不是学编程速度）"
      },
      {
        "type": "过度推断",
        "text": "年龄一大就完全无法转变思维",
        "by": "not as hard（只是相对更难，未说不能）"
      }
    ]
  },
  "y2016-r1-p2-s4": {
    "clauses": [
      "主句：Breaking down problems and using code becomes normal",
      "非谓语（动名词）：Breaking down / using（并列作主语）",
      "非谓语（不定式）：to solve them（目的状语）",
      "介词短语：into bite-sized chunks（结果状语）"
    ],
    "verbs": [
      {
        "chunk": "breaking down",
        "gloss": "拆解（把整体拆成小块摊开）",
        "dir": "out"
      },
      {
        "chunk": "using",
        "gloss": "使用（把代码拿进来当工具）",
        "dir": "in"
      },
      {
        "chunk": "to solve",
        "gloss": "解决（把问题处理掉）",
        "dir": "out"
      },
      {
        "chunk": "becomes",
        "gloss": "变成（状态转变）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个动名词短语共同作主语，缺一不可"
      },
      {
        "word": "into",
        "judge": "钉范围：把拆解粒度限定为「小块」"
      }
    ],
    "reading": "学生 把 大问题 拆小并用代码解决，方向正（能力已内化为习惯）",
    "predict": "若出题，正确项必是「拆解问题、写代码已成为日常习惯」方向",
    "gist10": "拆问题写代码成常态",
    "traps": [
      {
        "type": "偷换概念",
        "text": "学生会把难题丢给别人处理",
        "by": "Breaking down problems（是自己拆解，不是推给别人）"
      },
      {
        "type": "正反颠倒",
        "text": "用代码解题对孩子仍然很难",
        "by": "becomes normal"
      },
      {
        "type": "以偏概全",
        "text": "所有孩子都天生会编程",
        "by": "becomes normal（只说是常态，未说天生）"
      }
    ]
  },
  "y2016-r1-p2-s5": {
    "clauses": [
      "主句：Giving more children this training could increase … and help fill …",
      "非谓语（动名词）：Giving（作主语）",
      "非谓语（过去分词）：interested in the field（后置定语）",
      "插入语：Cortina said"
    ],
    "verbs": [
      {
        "chunk": "Giving",
        "gloss": "给予、提供（把训练递到孩子手里）",
        "dir": "out"
      },
      {
        "chunk": "could increase",
        "gloss": "可能增加（数量上行）",
        "dir": "flat"
      },
      {
        "chunk": "help fill",
        "gloss": "帮助填补（把缺口补上）",
        "dir": "in"
      },
      {
        "chunk": "interested",
        "gloss": "感兴趣（注意力投进去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：increase 与 help fill 是同一主语下的两个结果"
      },
      {
        "word": "more",
        "judge": "递进：比现有规模再多一批孩子"
      },
      {
        "word": "could",
        "judge": "钉范围：只说可能性，不断言必然"
      }
    ],
    "reading": "扩大培训 对 岗位缺口 产生补充作用，方向正（人手往里补）",
    "predict": "若出题，正确项必是「早训练能扩大兴趣人群、填补缺口」方向",
    "gist10": "扩训练可补岗位缺口",
    "traps": [
      {
        "type": "过度推断",
        "text": "多开编程课就一定能填满岗位缺口",
        "by": "could（只说可能）"
      },
      {
        "type": "偷换概念",
        "text": "训练能提高孩子的考试成绩",
        "by": "interested in the field / fill the jobs gap（讲的是兴趣与用工，不是成绩）"
      },
      {
        "type": "无中生有",
        "text": "该项目已在全国推广",
        "by": "Giving more children this training（只是假设性提议）"
      }
    ]
  },
  "y2016-r1-p3-s1": {
    "clauses": [
      "主句：Students also benefit from learning …",
      "时间状语从句：before they get to college",
      "非限制性定语从句（where）：where classes are packed to the brim",
      "非限制性定语从句（which）：which can drive … away",
      "非谓语（动名词）：learning something about coding"
    ],
    "verbs": [
      {
        "chunk": "benefit from",
        "gloss": "从……中获益（好处进入自身）",
        "dir": "in"
      },
      {
        "chunk": "learning",
        "gloss": "学习（把知识收进来）",
        "dir": "in"
      },
      {
        "chunk": "get to",
        "gloss": "到达（走进大学）",
        "dir": "flat"
      },
      {
        "chunk": "are packed",
        "gloss": "被塞满（人往一处挤）",
        "dir": "in"
      },
      {
        "chunk": "can drive … away",
        "gloss": "把弱基础学生赶走",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在「有益」之外再加一条收益"
      },
      {
        "word": "before",
        "judge": "钉范围：限定在进大学之前"
      },
      {
        "word": "which",
        "judge": "钉范围：把因果落点钉在「课太满」这件事上"
      }
    ],
    "reading": "挤爆的入门课 把 经验或决心不足的学生 挤出局，方向反（对弱基础学生是劝退）",
    "predict": "若出题，正确项必是「先学一点可免于被入门课挤走」方向",
    "gist10": "入门课太满会挤走学生",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "提前学编程会让学生在大学更吃力",
        "by": "benefit from"
      },
      {
        "type": "偷换概念",
        "text": "大学入门课把有经验的学生赶走",
        "by": "the less-experienced or -determined students（被挤走的是弱的那部分）"
      },
      {
        "type": "字面含义",
        "text": "drive away 指开车离开",
        "by": "drive … away（此处为「赶走、劝退」）"
      }
    ]
  },
  "y2016-r1-p4-s1": {
    "clauses": [
      "主句：The Flatiron School started as one of the many coding bootcamps",
      "非限制性定语从句（where）：where people pay to learn programming",
      "定语从句（that）：that’s become popular for adults",
      "非谓语（不定式）：to learn programming（目的状语）",
      "非谓语（现在分词）：looking for a career change（后置定语）"
    ],
    "verbs": [
      {
        "chunk": "pay",
        "gloss": "付费（把钱交出去）",
        "dir": "out"
      },
      {
        "chunk": "to learn",
        "gloss": "学习（把技能收进来）",
        "dir": "in"
      },
      {
        "chunk": "started as",
        "gloss": "起初是（交代起点状态）",
        "dir": "flat"
      },
      {
        "chunk": "has become popular",
        "gloss": "变得流行（热度上升）",
        "dir": "flat"
      },
      {
        "chunk": "looking for",
        "gloss": "寻找（向外谋求转行）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as one of",
        "judge": "钉范围：只限定它起家的身份是「众多之一」"
      },
      {
        "word": "where",
        "judge": "钉范围：把「付费学编程」限定在这所学校里"
      }
    ],
    "reading": "机构 从 编程集训营 起家，把 编程课 卖给 转行成年人，方向中性（描述供需关系）",
    "predict": "若出题，正确项必是「它起初是面向转行者的编程集训营」方向",
    "gist10": "学校原是编程集训营",
    "traps": [
      {
        "type": "偷换概念",
        "text": "熨斗学校只招收成年学员",
        "by": "started as one of the many coding bootcamps（只说起源，未限定招生对象）"
      },
      {
        "type": "过度推断",
        "text": "这类集训营已经取代大学教育",
        "by": "one of the many coding bootcamps（只是众多之一）"
      },
      {
        "type": "字面含义",
        "text": "bootcamp 指军事新兵训练营",
        "by": "coding bootcamps（此处指编程集训项目）"
      }
    ]
  },
  "y2016-r1-p4-s2": {
    "clauses": [
      "并列分句一：The high-schoolers get the same curriculum",
      "并列分句二（引语）：we try to gear lessons toward things",
      "定语从句：they’re interested in（省略关系词）",
      "非谓语（不定式）：to gear lessons toward things（作 try 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "get",
        "gloss": "上（课）、接受（把课程收进来）",
        "dir": "in"
      },
      {
        "chunk": "try",
        "gloss": "试图（努力去做）",
        "dir": "flat"
      },
      {
        "chunk": "to gear … toward",
        "gloss": "把课程调向（收拢到学生兴趣上）",
        "dir": "in"
      },
      {
        "chunk": "are interested in",
        "gloss": "对……感兴趣（注意力投进去）",
        "dir": "in"
      },
      {
        "chunk": "said",
        "gloss": "说道（把做法讲出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：课程相同只是铺垫，重心落在按兴趣调整"
      },
      {
        "word": "toward",
        "judge": "钉范围：把课程方向限定在学生感兴趣的内容"
      },
      {
        "word": "the same",
        "judge": "比较基准：与成人班共用同一套课程"
      }
    ],
    "reading": "讲师 把 课程内容 调向 学生兴趣，方向正（主动贴合学习者）",
    "predict": "若出题，正确项必是「按学生兴趣设计课程」方向",
    "gist10": "课程按学生兴趣调整",
    "traps": [
      {
        "type": "偷换概念",
        "text": "高中生使用与成人不同的教材",
        "by": "get the same curriculum（课程是相同的）"
      },
      {
        "type": "正反颠倒",
        "text": "学校只按固定大纲授课，不看兴趣",
        "by": "gear lessons toward things they’re interested in"
      },
      {
        "type": "无中生有",
        "text": "这种调整提高了学生成绩",
        "by": "we try to gear lessons（只说做法，未提结果）"
      }
    ]
  },
  "y2016-r1-p4-s3": {
    "clauses": [
      "主句：one of the apps suggests movies",
      "定语从句：the students are developing（省略关系词）",
      "非谓语（过去分词）：based on your mood（方式状语）",
      "插入语：For instance"
    ],
    "verbs": [
      {
        "chunk": "are developing",
        "gloss": "开发（把产品做出来）",
        "dir": "out"
      },
      {
        "chunk": "suggests",
        "gloss": "推荐（把影片推给用户）",
        "dir": "out"
      },
      {
        "chunk": "based on",
        "gloss": "依据（以心情为准）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "For instance",
        "judge": "钉范围：把上句的结论收窄到一个具体例子"
      },
      {
        "word": "based on",
        "judge": "钉范围：限定推荐依据是用户心情"
      }
    ],
    "reading": "学生开发的应用 把 影片 按心情推给用户，方向正（主动输出、贴合需求）",
    "predict": "若出题，正确项必是「课程对接兴趣、产出实用产品」方向",
    "gist10": "应用按心情推荐电影",
    "traps": [
      {
        "type": "字面含义",
        "text": "suggests 表示暗示某种想法",
        "by": "suggests movies（此处是推荐影片）"
      },
      {
        "type": "偷换概念",
        "text": "应用会根据心情改写电影结局",
        "by": "suggests movies（只推荐，不改内容）"
      },
      {
        "type": "以偏概全",
        "text": "所有学生都在做同一个应用",
        "by": "one of the apps（只是其中之一）"
      }
    ]
  },
  "y2016-r1-p5-s1": {
    "clauses": [
      "主句：The students won’t drop out of high school and (won’t) build the next Facebook",
      "介词短语：in the Flatiron class（修饰 students）",
      "介词短语：of high school（drop out 的固定搭配）"
    ],
    "verbs": [
      {
        "chunk": "won’t drop out",
        "gloss": "不会辍学（离开学校）",
        "dir": "out"
      },
      {
        "chunk": "build",
        "gloss": "打造（把公司做出来）",
        "dir": "out"
      },
      {
        "chunk": "won’t (build)",
        "gloss": "也不会去建（省略的否定情态）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个动作共用 won’t 的否定"
      },
      {
        "word": "probably",
        "judge": "钉范围：把断言降为「多半」，不说绝对"
      }
    ],
    "reading": "这些学生 对 辍学创业 这条路 持否定预期，方向反（不走极端的成功叙事）",
    "predict": "若出题，正确项必是「他们大概率不会辍学去做下一个 Facebook」方向",
    "gist10": "学生不会辍学创业",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这些学生都将成为下一个扎克伯格",
        "by": "probably won’t … build the next Facebook"
      },
      {
        "type": "过度推断",
        "text": "学编程对高中生毫无前途",
        "by": "won’t build the next Facebook（只否定极端成功，未否定前途）"
      },
      {
        "type": "字面含义",
        "text": "学生要建一个叫 Facebook 的网站",
        "by": "the next Facebook（借代指科技巨头）"
      }
    ]
  },
  "y2016-r1-p5-s2": {
    "clauses": [
      "并列分句一：Programming languages have a quick turnover",
      "并列分句二：the language may not even be relevant",
      "定语从句：they learned（省略关系词）",
      "时间状语从句：by the time they enter the job market"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "具有（更替速度这一属性）",
        "dir": "flat"
      },
      {
        "chunk": "learned",
        "gloss": "学过（把知识收进来）",
        "dir": "in"
      },
      {
        "chunk": "may not even be relevant",
        "gloss": "可能连相关性都没有（价值流出）",
        "dir": "out"
      },
      {
        "chunk": "enter",
        "gloss": "进入（走进就业市场）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "so",
        "judge": "因果：换代快是因，语言过时是果"
      },
      {
        "word": "not even",
        "judge": "递进：把否定加码到「连相关都谈不上」"
      },
      {
        "word": "by the time",
        "judge": "钉范围：以进入就业市场为时间界"
      }
    ],
    "reading": "语言更替 把 所学技能 迅速贬值，方向反（对刚学的内容不利）",
    "predict": "若出题，正确项必是「具体语言可能很快就过时」方向",
    "gist10": "编程语言换代太快",
    "traps": [
      {
        "type": "过度推断",
        "text": "学生学的东西完全没用",
        "by": "may not even be relevant（只说可能不相关，下句还有 But）"
      },
      {
        "type": "偷换概念",
        "text": "所有编程语言都会立刻被淘汰",
        "by": "a quick turnover（说的是更替快，不是全部淘汰）"
      },
      {
        "type": "字面含义",
        "text": "turnover 指公司的营业额",
        "by": "a quick turnover（此处指更新换代速度）"
      }
    ]
  },
  "y2016-r1-p5-s3": {
    "clauses": [
      "主句：the skills apply to any coding language",
      "定语从句：they learn（省略关系词）",
      "同位语（how + 不定式）：how to think logically through a problem and organize the results",
      "转述分句：said Deborah Seehorn（倒装）"
    ],
    "verbs": [
      {
        "chunk": "learn",
        "gloss": "学到（把技能收进来）",
        "dir": "in"
      },
      {
        "chunk": "to think … through",
        "gloss": "把问题想透（在内部走完全程）",
        "dir": "in"
      },
      {
        "chunk": "organize",
        "gloss": "整理（把结果归拢成形）",
        "dir": "in"
      },
      {
        "chunk": "apply to",
        "gloss": "适用于（向外覆盖所有语言）",
        "dir": "out"
      },
      {
        "chunk": "said",
        "gloss": "说道（把结论抛出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上一句「语言会过时」被让掉，重心落在「技能通用」"
      },
      {
        "word": "any",
        "judge": "钉范围：把适用范围放大到所有编程语言"
      }
    ],
    "reading": "底层技能 覆盖 所有编程语言，方向正（可迁移、不过时）",
    "predict": "若出题，正确项必是「技能可迁移到其他语言」方向",
    "gist10": "技能适用于所有语言",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "所学技能只对 Ruby on Rails 有效",
        "by": "apply to any coding language"
      },
      {
        "type": "偷换概念",
        "text": "学生应当不断升级所用的语言版本",
        "by": "the skills … apply to any coding language（讲技能通用，不是升级语言）"
      },
      {
        "type": "过度推断",
        "text": "学了这些技能就不必再学任何新东西",
        "by": "any coding language（只把范围限定在语言，未说无需再学）"
      }
    ]
  },
  "y2016-r1-p6-s1": {
    "clauses": [
      "主句：the Flatiron students might not go into IT (at all)",
      "谓语短语：might not go（情态 + 否定，把去向判断整体降为推测）",
      "介词短语：into IT（作 go 的方向状语）"
    ],
    "verbs": [
      {
        "chunk": "might",
        "gloss": "可能（把断言降为推测）",
        "dir": "flat"
      },
      {
        "chunk": "not … at all",
        "gloss": "根本不（全盘否定）",
        "dir": "flat"
      },
      {
        "chunk": "go into",
        "gloss": "进入（走进 IT 行业）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Indeed",
        "judge": "递进：把上段的判断再确认一层"
      },
      {
        "word": "not … at all",
        "judge": "钉范围：把否定扩到「完全不」"
      }
    ],
    "reading": "学生 对 IT 行业 的入行去向 被否定，方向反（学编程不等于进 IT）",
    "predict": "若出题，正确项必是「学编程未必进 IT」方向",
    "gist10": "学生未必进信息业",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "熨斗学校的学生毕业后都进 IT 行业",
        "by": "might not go into IT at all"
      },
      {
        "type": "过度推断",
        "text": "学编程对进 IT 毫无帮助",
        "by": "might not go into IT（只说去向不定，未说无用）"
      },
      {
        "type": "偷换概念",
        "text": "这些学生不会使用电脑",
        "by": "go into IT（指入行，不是会不会用）"
      }
    ]
  },
  "y2016-r1-p6-s2": {
    "clauses": [
      "主句：creating a future army of coders is not the sole purpose of the classes",
      "非谓语（动名词）：creating …（作主语）",
      "介词短语：of the classes（修饰 purpose）"
    ],
    "verbs": [
      {
        "chunk": "creating",
        "gloss": "培养、造出（批量产出程序员）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（判定归类）",
        "dir": "flat"
      },
      {
        "chunk": "is not the sole purpose",
        "gloss": "不是唯一目的（限定目的范围）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：否掉「只为造程序员」，重心在后文真正的目的"
      },
      {
        "word": "not the sole",
        "judge": "钉范围：只否掉「唯一」，不否掉「有目的」本身"
      }
    ],
    "reading": "课程 对 培养程序员 这一定位 作出限制，方向中性偏正（目的更宽）",
    "predict": "若出题，正确项必是「课程目的不止于培养程序员」方向",
    "gist10": "目的不止培养程序员",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "课程并不以培养程序员为目的",
        "by": "not the sole purpose（只否唯一，不否目的）"
      },
      {
        "type": "以偏概全",
        "text": "这些课程就是在批量生产程序员",
        "by": "not the sole purpose"
      },
      {
        "type": "答非所问",
        "text": "课程目的是提高学生的数学成绩",
        "by": "the sole purpose（本句只限定范围，未给具体目的）"
      }
    ]
  },
  "y2016-r1-p6-s3": {
    "clauses": [
      "主句：These kids are going to be surrounded by computers",
      "介词短语：in their pockets / in their offices / in their homes（举例场景）",
      "时间状语：for the rest of their lives"
    ],
    "verbs": [
      {
        "chunk": "are going to",
        "gloss": "将会（标记将来时间）",
        "dir": "flat"
      },
      {
        "chunk": "be surrounded",
        "gloss": "处于被包围之中（外力合围）",
        "dir": "in"
      },
      {
        "chunk": "surrounded by computers",
        "gloss": "被电脑围住（环境全覆盖）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "in their pockets, in their offices, in their homes",
        "judge": "钉范围：把「包围」限定到三个生活场景"
      },
      {
        "word": "for the rest of their lives",
        "judge": "钉范围：把时间拉到余生"
      }
    ],
    "reading": "电脑 对 孩子 形成全天候包围，方向中性（描述环境，不带褒贬）",
    "predict": "若出题，正确项必是「孩子将长期生活在数字化环境中」方向",
    "gist10": "孩子余生被电脑包围",
    "traps": [
      {
        "type": "偷换概念",
        "text": "孩子将来都在电脑公司上班",
        "by": "in their offices（指办公室里有电脑）"
      },
      {
        "type": "过度推断",
        "text": "孩子会沉迷电脑无法自拔",
        "by": "be surrounded by（只说环境包围，未说沉迷）"
      },
      {
        "type": "以偏概全",
        "text": "只有家里才有电脑",
        "by": "in their pockets, in their offices, in their homes（三处并列）"
      }
    ]
  },
  "y2016-r1-p6-s4": {
    "clauses": [
      "主句结构：The younger … the earlier … the better（the + 比较级 连环）",
      "宾语从句：how computers think",
      "宾语从句：that they have the power to do that",
      "非谓语（疑问词 + 不定式）：how to coax the machine into producing（内含宾语从句 what they want）",
      "非谓语（不定式）：to do that（修饰 power）"
    ],
    "verbs": [
      {
        "chunk": "learn (两处)",
        "gloss": "学会、明白（把认知收进来）",
        "dir": "in"
      },
      {
        "chunk": "think",
        "gloss": "思考（机器的运算方式）",
        "dir": "flat"
      },
      {
        "chunk": "to coax … into producing",
        "gloss": "引导机器产出（把结果哄出来）",
        "dir": "out"
      },
      {
        "chunk": "have the power",
        "gloss": "拥有掌控力（能力在自身）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "The younger … the better",
        "judge": "比较基准：三重比较级挂钩，越早越优"
      },
      {
        "word": "the earlier",
        "judge": "递进：在「越早学」之上再加「越早明白」"
      }
    ],
    "reading": "早学 让 孩子 获得对机器的掌控力，方向正（越早越有利）",
    "predict": "若出题，正确项必是「越早学、越早明白越好」方向（第25题 coax 取「引导、说服」义）",
    "gist10": "越早学越会驾驭电脑",
    "traps": [
      {
        "type": "字面含义",
        "text": "coax 是哄骗、欺骗机器",
        "by": "coax the machine into producing what they want（此处为「引导其照做」，故选 persuade）"
      },
      {
        "type": "正反颠倒",
        "text": "孩子越晚接触电脑越好",
        "by": "The younger … the earlier … the better"
      },
      {
        "type": "过度推断",
        "text": "学会编程就能完全控制电脑",
        "by": "have the power to do that（只指让机器产出所需结果）"
      }
    ]
  }
};

window.KAOYAN_VERB_2016.reading2 = {
  "y2016-r2-p1-s1": {
    "clauses": [
      "主句：Biologists estimate (that) …",
      "宾语从句：as many as 2 million lesser prairie chickens once lent red to the landscape",
      "非谓语（现在分词）：living on stretching grasslands（后置定语修饰 bird）",
      "同位语（名词短语）：a kind of bird living on stretching grasslands"
    ],
    "verbs": [
      {
        "chunk": "estimate",
        "gloss": "估计（给出数量判断）",
        "dir": "flat"
      },
      {
        "chunk": "lent red to",
        "gloss": "给……添上红色（把色彩铺给大地）",
        "dir": "out"
      },
      {
        "chunk": "living on",
        "gloss": "栖息于、以……为生（依附草原）",
        "dir": "flat"
      },
      {
        "chunk": "stretching",
        "gloss": "延展开去（草原铺满地面）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "as many as",
        "judge": "钉范围：给的是上限约数，不是精确统计"
      },
      {
        "word": "once",
        "judge": "钉范围：把时态钉在「曾经」，与 today 对照"
      },
      {
        "word": "and",
        "judge": "并列：中西部与西南部同属一个景观范围"
      }
    ],
    "reading": "生物学家 对 小草原松鸡 的过往规模作出估计，方向中性（只描述曾经的繁盛）；若出题，正确项必是「该鸟过去数量极多」方向",
    "predict": "若出题，正确项必是「曾经多达两百万只、如今锐减」方向",
    "gist10": "两百万只曾遍布草原",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这种鸟主要栖息在城市近郊",
        "by": "living on stretching grasslands"
      },
      {
        "type": "过度推断",
        "text": "该物种当时已濒临灭绝",
        "by": "once lent red（只讲曾经繁盛，灭绝与否要看下句）"
      },
      {
        "type": "字面含义",
        "text": "这种鸟把红色借给了整片景观",
        "by": "lent red to（lend 此处为「增添」）"
      }
    ]
  },
  "y2016-r2-p1-s2": {
    "clauses": [
      "主句：just some 22,000 birds remain today",
      "非谓语（现在分词）：occupying about 16% of the species’ historic range（伴随状语）"
    ],
    "verbs": [
      {
        "chunk": "remain today",
        "gloss": "如今仅存（存续状态）",
        "dir": "flat"
      },
      {
        "chunk": "occupying about 16%",
        "gloss": "只占一成六（分布范围被压到极限）",
        "dir": "in"
      },
      {
        "chunk": "historic range",
        "gloss": "历史分布区（range 名词化，还原为 once ranged 曾分布）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前句的繁盛被这句推翻，重心在「只剩两万二」"
      },
      {
        "word": "just",
        "judge": "钉范围：把数量钉在「仅仅」这一极小值上"
      },
      {
        "word": "about",
        "judge": "钉范围：一成六是约数，不是精确比例"
      }
    ],
    "reading": "小草原松鸡 对 历史分布区 只剩一成六的占据，方向往内（分布被压缩到极小范围）；若出题，正确项必是「数量与分布双双骤减」方向",
    "predict": "若出题，正确项必是「数量锐减、分布大幅收缩」方向",
    "gist10": "仅剩两万两千只",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "该鸟如今数量仍然可观",
        "by": "just some 22,000（仅约两万二）"
      },
      {
        "type": "偷换概念",
        "text": "它仍占据历史分布区的六成",
        "by": "about 16%"
      },
      {
        "type": "字面含义",
        "text": "这些鸟正占领新的地盘",
        "by": "occupying（指残余分布，不是扩张）"
      }
    ]
  },
  "y2016-r2-p2-s1": {
    "clauses": [
      "主句：The crash was a major reason",
      "同位语从句（省略 that）：the U.S. Fish and Wildlife Service decided to formally list the bird as threatened",
      "非谓语（不定式）：to formally list the bird as threatened（decided 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "was",
        "gloss": "是（把因果归到「暴跌」头上）",
        "dir": "flat"
      },
      {
        "chunk": "decided",
        "gloss": "决定（立场落定）",
        "dir": "flat"
      },
      {
        "chunk": "list … as threatened",
        "gloss": "列为「受威胁」（把物种收进保护名录）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "as threatened",
        "judge": "钉范围：等级被钉在 threatened，而不是 endangered"
      },
      {
        "word": "a major reason",
        "judge": "钉范围：只说主因之一，未说唯一原因"
      },
      {
        "word": "formally",
        "judge": "钉范围：限定为正式程序上的列级，不是口头表态"
      }
    ],
    "reading": "数量暴跌 对 管理局 形成压力，促其把鸟收进保护名录，方向往内（纳入监管）；若出题，正确项必是「因数量骤降而列级」方向",
    "predict": "若出题，正确项必是「数量锐减是列级主因」方向",
    "gist10": "数量暴跌促成列级",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "列级是因为草原面积被低估",
        "by": "The crash（起因是数量暴跌，不是面积统计）"
      },
      {
        "type": "偷换概念",
        "text": "是生物学家的联名呼吁促成列级",
        "by": "decided（主体是 USFWS）"
      },
      {
        "type": "过度推断",
        "text": "该鸟已被直接列为「濒危」",
        "by": "as threatened（等级是受威胁）"
      }
    ]
  },
  "y2016-r2-p2-s2": {
    "clauses": [
      "引语分句：The lesser prairie chicken is in a desperate situation",
      "主句（完全倒装）：said USFWS Director Daniel Ashe",
      "同位语：USFWS Director（说明 Ashe 身份）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "处于（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "is in a desperate situation",
        "gloss": "陷入绝境（处境被压到极低）",
        "dir": "in"
      },
      {
        "chunk": "said",
        "gloss": "说（把官方判断公开给出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "in a desperate situation",
        "judge": "钉范围：只定性为「危急」，未说已经灭绝"
      }
    ],
    "reading": "局长 对 该物种处境 作出定性，方向往外（把危机公开说出）；若出题，正确项必是「官方承认处境危急」方向",
    "predict": "若出题，正确项必是「该物种濒临绝境」方向",
    "gist10": "局长称其处境危急",
    "traps": [
      {
        "type": "字面含义",
        "text": "这种鸡待在一个令人绝望的地方",
        "by": "in a desperate situation（是处境比喻，不是地点）"
      },
      {
        "type": "偷换概念",
        "text": "说话者是环保组织的负责人",
        "by": "USFWS Director（是官方局长）"
      },
      {
        "type": "过度推断",
        "text": "该物种当时已经灭绝",
        "by": "desperate situation（只讲危急，未讲灭绝）"
      }
    ]
  },
  "y2016-r2-p2-s3": {
    "clauses": [
      "主句：Some environmentalists were disappointed",
      "插入语（逻辑副词）：however（转折标记，不充当成分）",
      "限定成分（主语限定）：Some（只是一部分环保人士）"
    ],
    "verbs": [
      {
        "chunk": "were disappointed",
        "gloss": "感到失望（期待落空）",
        "dir": "in"
      },
      {
        "chunk": "were",
        "gloss": "是（状态判定）",
        "dir": "flat"
      },
      {
        "chunk": "Some",
        "gloss": "一些（把范围收到部分人）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "however",
        "judge": "取前舍后：官方说「危急需保护」，这句把重心翻到「他们不满意」"
      },
      {
        "word": "Some",
        "judge": "钉范围：只是部分环保人士，不是全体"
      }
    ],
    "reading": "部分环保人士 对 列级结果 不接受，方向往内（把认可收回）；若出题，正确项必是「环保一方并不满意」方向",
    "predict": "若出题，正确项必是「部分环保人士反对该定级」方向",
    "gist10": "环保人士大失所望",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有环保人士都反对该决定",
        "by": "Some environmentalists"
      },
      {
        "type": "正反颠倒",
        "text": "环保人士对列级表示欢迎",
        "by": "were disappointed"
      },
      {
        "type": "无中生有",
        "text": "他们因此退出了协商",
        "by": "were disappointed（只说失望，未及行动）"
      }
    ]
  },
  "y2016-r2-p2-s4": {
    "clauses": [
      "主句：They had pushed the agency",
      "非谓语（不定式）：to designate the bird as “endangered”（宾语补足语）",
      "同位语：a status",
      "定语从句：that gives federal officials greater regulatory power",
      "非谓语（不定式）：to crack down on threats（后置定语修饰 power）"
    ],
    "verbs": [
      {
        "chunk": "had pushed",
        "gloss": "曾施压（把诉求推给机构）",
        "dir": "out"
      },
      {
        "chunk": "to designate … as",
        "gloss": "列为「濒危」（把物种收进最高保护档）",
        "dir": "in"
      },
      {
        "chunk": "gives",
        "gloss": "赋予（把权力交出去）",
        "dir": "out"
      },
      {
        "chunk": "to crack down on",
        "gloss": "打击（向外出手压制威胁）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as “endangered”",
        "judge": "钉范围：目标等级是濒危，不是受威胁"
      },
      {
        "word": "greater",
        "judge": "比较基准：与「受威胁」等级的权力相比更大"
      },
      {
        "word": "that",
        "judge": "钉范围：定语从句只修饰 status，不修饰 power"
      }
    ],
    "reading": "环保人士 对 机构 施压要求升级等级，方向往外（把诉求推出）；若出题，正确项必是「濒危等级才带来更大联邦监管权」方向",
    "predict": "若出题，正确项必是「受威胁等级给的联邦监管权更小」方向",
    "gist10": "他们要濒危等级权限",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "「濒危」等级反而削弱联邦监管权",
        "by": "greater regulatory power"
      },
      {
        "type": "偷换概念",
        "text": "他们要求把鸟列为「受威胁」",
        "by": "designate … as “endangered”"
      },
      {
        "type": "答非所问",
        "text": "他们推动的是重新统计草原面积",
        "by": "pushed the agency to designate（诉求是定级）"
      }
    ]
  },
  "y2016-r2-p2-s5": {
    "clauses": [
      "主句：Ashe and others argued (that) …",
      "宾语从句：the “threatened” tag gave the federal government flexibility",
      "非谓语（不定式）：to try out new, potentially less confrontational conservation approaches（定语修饰 flexibility）"
    ],
    "verbs": [
      {
        "chunk": "argued",
        "gloss": "主张（把观点推出）",
        "dir": "out"
      },
      {
        "chunk": "gave",
        "gloss": "给予（把灵活空间交给政府）",
        "dir": "out"
      },
      {
        "chunk": "to try out",
        "gloss": "试行（把新做法拿出来试）",
        "dir": "out"
      },
      {
        "chunk": "less confrontational",
        "gloss": "对抗性更低（关系往缓和收）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上句的失望被这句反驳，重心落在官方辩护"
      },
      {
        "word": "potentially",
        "judge": "钉范围：只是「可能」更少对抗，不是已经如此"
      },
      {
        "word": "less",
        "judge": "比较基准：与强硬手段相比对抗性更低"
      }
    ],
    "reading": "阿什等人 对 「受威胁」定级 作出辩护，方向往外（把灵活空间给政府）；若出题，正确项必是「该等级留出更温和的尝试空间」方向",
    "predict": "若出题，正确项必是「受威胁等级更利于灵活施策」方向",
    "gist10": "受威胁等级更灵活",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "「受威胁」等级限制了政府的手段",
        "by": "gave … flexibility"
      },
      {
        "type": "过度推断",
        "text": "新方式一定不会引发任何对抗",
        "by": "potentially less confrontational"
      },
      {
        "type": "偷换概念",
        "text": "阿什认为该鸟应升为「濒危」",
        "by": "the “threatened” tag（他维护的是受威胁等级）"
      }
    ]
  },
  "y2016-r2-p2-s6": {
    "clauses": [
      "主句：they called for forging closer collaborations",
      "非谓语（动名词）：forging closer collaborations with … and with …（介词宾语）",
      "定语从句：which are often uneasy with federal action",
      "定语从句：who control an estimated 95% of the prairie chicken’s habitat"
    ],
    "verbs": [
      {
        "chunk": "called for",
        "gloss": "呼吁（把主张推出）",
        "dir": "out"
      },
      {
        "chunk": "forging",
        "gloss": "建立（把各方拉进合作）",
        "dir": "in"
      },
      {
        "chunk": "are uneasy with",
        "gloss": "对……不安（保持防备状态）",
        "dir": "flat"
      },
      {
        "chunk": "control",
        "gloss": "掌控（把栖息地握在手里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In particular",
        "judge": "递进：把范围收窄到最关键的合作对象"
      },
      {
        "word": "and",
        "judge": "并列：州政府与土地所有者是同一动作的两个对象"
      },
      {
        "word": "often",
        "judge": "钉范围：只是「常常」不安，不是一律反对"
      }
    ],
    "reading": "阿什一方 对 州政府与私人地主 寻求合作，方向往内（把外部力量纳入协作）；若出题，正确项必是「与州和地主合作」方向",
    "predict": "若出题，正确项必是「寻求与州政府、土地所有者协作」方向",
    "gist10": "拉州政府地主合作",
    "traps": [
      {
        "type": "偷换概念",
        "text": "他们呼吁与联邦机构加强合作",
        "by": "with western state governments … and with the private landowners"
      },
      {
        "type": "正反颠倒",
        "text": "州政府一向积极配合联邦行动",
        "by": "often uneasy with federal action"
      },
      {
        "type": "以偏概全",
        "text": "土地所有者拥有全部栖息地",
        "by": "an estimated 95%（不是百分之百）"
      }
    ]
  },
  "y2016-r2-p3-s1": {
    "clauses": [
      "主句：the agency said (that) …",
      "宾语从句：it would not prosecute landowners or businesses",
      "定语从句：that unintentionally kill, harm, or disturb the bird",
      "条件状语从句：as long as they had signed a range-wide management plan",
      "非谓语（不定式）：to restore prairie chicken habitat（定语修饰 plan）"
    ],
    "verbs": [
      {
        "chunk": "said",
        "gloss": "表示（把承诺公开说出）",
        "dir": "out"
      },
      {
        "chunk": "would not prosecute",
        "gloss": "不予起诉（把追责收回）",
        "dir": "in"
      },
      {
        "chunk": "kill, harm, or disturb",
        "gloss": "杀死、伤害、干扰（对鸟施加伤害）",
        "dir": "out"
      },
      {
        "chunk": "had signed",
        "gloss": "已签署（把承诺纳入文件）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "as long as",
        "judge": "钉范围：免责只在「已签约」这一前提下成立"
      },
      {
        "word": "for example",
        "judge": "钉范围：本句只是举例说明计划内容"
      },
      {
        "word": "or",
        "judge": "并列：两类主体、三个动作均取其一即可"
      },
      {
        "word": "not",
        "judge": "钉范围：否定只落在 prosecute 上，不否定签约"
      }
    ],
    "reading": "机构 对 签约的土地所有者与企业 免除起诉，方向往内（把追责收回）；若出题，正确项必是「签约即可免于起诉」方向",
    "predict": "若出题，正确项必是「只要签了管理计划就不被起诉」方向",
    "gist10": "签约者伤害鸟免诉",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "只要签约，故意杀鸟也不受罚",
        "by": "unintentionally（只限无意行为）"
      },
      {
        "type": "无中生有",
        "text": "免责还须先缴纳一笔罚款",
        "by": "would not prosecute（本句只讲免责，缴费在下句）"
      },
      {
        "type": "过度推断",
        "text": "该计划已让松鸡数量回升",
        "by": "would not prosecute（只讲执法豁免，未讲效果）"
      }
    ]
  },
  "y2016-r2-p3-s2": {
    "clauses": [
      "主句：the plan requires individuals and businesses to pay into a fund",
      "非谓语（过去分词）：Negotiated by USFWS and the states（状语）",
      "定语从句：that damage habitat as part of their operations",
      "非谓语（不定式）：to pay into a fund（宾语补足语）",
      "非谓语（不定式）：to replace every acre destroyed with 2 new acres（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "Negotiated",
        "gloss": "谈成（把各方拉进协议）",
        "dir": "in"
      },
      {
        "chunk": "requires",
        "gloss": "要求（把义务加给对方）",
        "dir": "out"
      },
      {
        "chunk": "damage",
        "gloss": "破坏（对栖息地下手）",
        "dir": "out"
      },
      {
        "chunk": "to pay into",
        "gloss": "缴入（把钱收进基金）",
        "dir": "in"
      },
      {
        "chunk": "to replace … with",
        "gloss": "用……置换（把新地补进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "by USFWS and the states",
        "judge": "钉范围：协议主体只有这两方"
      },
      {
        "word": "as part of their operations",
        "judge": "钉范围：只限经营行为造成的破坏"
      },
      {
        "word": "with 2 new acres",
        "judge": "比较基准：以两倍面积作为补偿标准"
      }
    ],
    "reading": "计划 对 破坏栖息地的个人与企业 施加缴费补地义务，方向往内（把钱与地收进补偿机制）；若出题，正确项必是「按两倍面积补回栖息地」方向",
    "predict": "若出题，正确项必是「破坏者须出资、按两倍补地」方向",
    "gist10": "毁一英亩补两英亩",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "破坏一英亩只须补回一英亩",
        "by": "2 new acres"
      },
      {
        "type": "偷换概念",
        "text": "缴款者是任何无意伤害鸟的个人",
        "by": "that damage habitat as part of their operations（限经营破坏者）"
      },
      {
        "type": "答非所问",
        "text": "该基金用于补贴联邦机构运转",
        "by": "to replace every acre destroyed（用途是补地）"
      }
    ]
  },
  "y2016-r2-p3-s3": {
    "clauses": [
      "主句：The fund will also be used",
      "非谓语（不定式）：to compensate landowners（目的状语）",
      "定语从句：who set aside habitat"
    ],
    "verbs": [
      {
        "chunk": "will be used",
        "gloss": "将被用于（把钱投出去）",
        "dir": "out"
      },
      {
        "chunk": "to compensate",
        "gloss": "补偿（把钱付给地主）",
        "dir": "out"
      },
      {
        "chunk": "set aside",
        "gloss": "留出（把地保留下来不开发）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在补地之外再增加补偿这一用途"
      },
      {
        "word": "who",
        "judge": "钉范围：只补「留出栖息地」的地主"
      }
    ],
    "reading": "基金 对 留出栖息地的地主 付钱，方向往外（把钱付给守地者）；若出题，正确项必是「留地者可获补偿」方向",
    "predict": "若出题，正确项必是「基金用于奖励留出栖息地的地主」方向",
    "gist10": "留地者可得补偿",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "基金用于处罚不开发土地的地主",
        "by": "compensate（是补偿不是处罚）"
      },
      {
        "type": "偷换概念",
        "text": "补偿对象是破坏栖息地的企业",
        "by": "who set aside habitat"
      },
      {
        "type": "无中生有",
        "text": "补偿金额按两倍面积计算",
        "by": "compensate（本句未提标准）"
      }
    ]
  },
  "y2016-r2-p3-s4": {
    "clauses": [
      "主句：USFWS also set an interim goal",
      "介词短语 + 非谓语（动名词）：of restoring prairie chicken populations to an annual average of 67,000 birds（定语）",
      "介词短语：over the next 10 years（时间状语）"
    ],
    "verbs": [
      {
        "chunk": "set",
        "gloss": "设定（把目标立起来）",
        "dir": "out"
      },
      {
        "chunk": "restoring … to",
        "gloss": "恢复到（把数量往上抬）",
        "dir": "in"
      },
      {
        "chunk": "annual average",
        "gloss": "年均（把总量摊到每年）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在补偿之外再加数量目标"
      },
      {
        "word": "to an annual average",
        "judge": "钉范围：目标钉在年均 67,000 这一数值"
      },
      {
        "word": "over the next 10 years",
        "judge": "钉范围：期限只有十年"
      },
      {
        "word": "interim",
        "judge": "钉范围：只是阶段性目标，不是最终目标"
      }
    ],
    "reading": "USFWS 对 松鸡数量 设定回升目标，方向往内（把数量收回目标区间）；若出题，正确项必是「十年年均 6.7 万只的阶段目标」方向",
    "predict": "若出题，正确项必是「目标是年均 6.7 万只、期限十年」方向",
    "gist10": "十年恢复到六万七",
    "traps": [
      {
        "type": "偷换概念",
        "text": "目标是十年内总量达到 6.7 万只",
        "by": "an annual average"
      },
      {
        "type": "过度推断",
        "text": "十年后数量必然达标",
        "by": "an interim goal（只是设定目标）"
      },
      {
        "type": "无中生有",
        "text": "该目标由各州自行设定",
        "by": "USFWS … set（主体是 USFWS）"
      }
    ]
  },
  "y2016-r2-p3-s5": {
    "clauses": [
      "主句：it gives the Western Association of Fish and Wildlife Agencies the job",
      "同位语：a coalition of state agencies",
      "介词短语 + 非谓语（动名词）：of monitoring progress（定语修饰 the job）"
    ],
    "verbs": [
      {
        "chunk": "gives",
        "gloss": "交给（把任务推出去）",
        "dir": "out"
      },
      {
        "chunk": "monitoring",
        "gloss": "监督（持续盯住进展）",
        "dir": "in"
      },
      {
        "chunk": "a coalition of state agencies",
        "gloss": "州机构联合体（把各州并进一个联盟）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：监督责任在数量目标之后再压一层"
      },
      {
        "word": "of monitoring progress",
        "judge": "钉范围：任务只限监督进展，不含决策"
      }
    ],
    "reading": "计划 对 州级协会 下放监督任务，方向往外（把任务交给州）；若出题，正确项必是「监督由州联盟负责」方向",
    "predict": "若出题，正确项必是「WAFWA 负责监督进展」方向",
    "gist10": "监督权交给州联盟",
    "traps": [
      {
        "type": "偷换概念",
        "text": "监督工作由联邦机构承担",
        "by": "gives … the job of monitoring"
      },
      {
        "type": "以偏概全",
        "text": "WAFWA 是唯一的联邦机构",
        "by": "a coalition of state agencies"
      },
      {
        "type": "无中生有",
        "text": "该协会可自行修改数量目标",
        "by": "monitoring progress（只监督，未授权改目标）"
      }
    ]
  },
  "y2016-r2-p3-s6": {
    "clauses": [
      "主句：the idea is to let “states” remain in the driver’s seat",
      "非谓语（不定式）：to let …（表语）",
      "宾补（省略 to 的不定式）：remain in the driver’s seat",
      "引述分句：Ashe said"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "to let",
        "gloss": "让（把主导权放给州）",
        "dir": "out"
      },
      {
        "chunk": "remain",
        "gloss": "保持（留在原位）",
        "dir": "flat"
      },
      {
        "chunk": "managing",
        "gloss": "管理（把物种管起来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Overall",
        "judge": "钉范围：总括整套方案，不是某一细节"
      },
      {
        "word": "in the driver’s seat",
        "judge": "钉范围：主导地位，不是一般参与"
      },
      {
        "word": "for managing the species",
        "judge": "钉范围：只管该物种，不涉其他事务"
      }
    ],
    "reading": "阿什 对 各州 让出主导权，方向往外（联邦把管理权交给州）；若出题，正确项必是「州居主导」方向",
    "predict": "若出题，正确项必是「各州主导该物种管理」方向",
    "gist10": "各州坐稳主导位",
    "traps": [
      {
        "type": "偷换概念",
        "text": "联邦政府仍居主导地位",
        "by": "let “states” remain in the driver’s seat"
      },
      {
        "type": "字面含义",
        "text": "各州官员要亲自开车巡护",
        "by": "in the driver’s seat（比喻主导权）"
      },
      {
        "type": "过度推断",
        "text": "联邦政府已完全退出管理",
        "by": "remain（只说州留在原位，未说联邦退出）"
      }
    ]
  },
  "y2016-r2-p4-s1": {
    "clauses": [
      "主句：Not everyone buys the win-win rhetoric（单一主句）",
      "限定成分（主语限定）：Not everyone（部分否定，把范围限住）",
      "宾语（被质疑的对象）：the win-win rhetoric（双赢说辞）"
    ],
    "verbs": [
      {
        "chunk": "buys",
        "gloss": "相信、接受（把说法收下）",
        "dir": "in"
      },
      {
        "chunk": "Not everyone",
        "gloss": "并非人人（部分否定）",
        "dir": "flat"
      },
      {
        "chunk": "the win-win rhetoric",
        "gloss": "双赢说辞（被质疑的对象）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Not everyone",
        "judge": "钉范围：部分否定，只否定其中一部分人"
      }
    ],
    "reading": "部分人 对 「双赢」说法 不买账，方向往内（拒绝接受）；若出题，正确项必是「有人质疑双赢说法」方向",
    "predict": "若出题，正确项必是「并非人人认可该方案」方向",
    "gist10": "并非人人认可双赢",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "所有人都相信这是双赢",
        "by": "Not everyone"
      },
      {
        "type": "字面含义",
        "text": "不是每个人都在购买双赢产品",
        "by": "buys the rhetoric（buy 意为相信）"
      },
      {
        "type": "过度推断",
        "text": "该方案已被彻底否定",
        "by": "Not everyone（只说不是人人，未说全盘否定）"
      }
    ]
  },
  "y2016-r2-p4-s2": {
    "clauses": [
      "并列分句一：Some Congress members are trying to block the plan",
      "非谓语（不定式）：to block the plan（宾语）",
      "并列分句二：at least a dozen industry groups, four states, and three environmental groups are challenging it in federal court"
    ],
    "verbs": [
      {
        "chunk": "are trying",
        "gloss": "试图（把意图推向行动）",
        "dir": "out"
      },
      {
        "chunk": "to block",
        "gloss": "阻止（把计划挡回去）",
        "dir": "in"
      },
      {
        "chunk": "are challenging",
        "gloss": "起诉挑战（把争议推上法庭）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两股反对力量并置，方向一致"
      },
      {
        "word": "at least",
        "judge": "钉范围：至少十二个，可能更多"
      },
      {
        "word": "in federal court",
        "judge": "钉范围：挑战走的是联邦司法途径"
      }
    ],
    "reading": "部分议员与多方团体 对 该计划 发起阻挠与诉讼，方向往内（把计划拦住）；若出题，正确项必是「多方反对该计划」方向",
    "predict": "若出题，正确项必是「计划面临法律与政治阻力」方向",
    "gist10": "多方起诉阻挠计划",
    "traps": [
      {
        "type": "以偏概全",
        "text": "全体国会议员都反对该计划",
        "by": "Some Congress members"
      },
      {
        "type": "偷换概念",
        "text": "三个环保团体站在该计划一边",
        "by": "are challenging it"
      },
      {
        "type": "答非所问",
        "text": "该计划已被法院判定违法",
        "by": "are challenging（只是起诉，尚未判决）"
      }
    ]
  },
  "y2016-r2-p4-s3": {
    "clauses": [
      "分句一：industry groups and states generally argue (that) it goes too far",
      "分句二：environmentalists say (that) it doesn’t go far enough",
      "引语主句：The federal government is giving responsibility for managing the bird to the same industries",
      "定语从句：that are pushing it to extinction",
      "非谓语（动名词）：managing the bird（介词 for 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "argue",
        "gloss": "主张（把立场推出）",
        "dir": "out"
      },
      {
        "chunk": "goes too far",
        "gloss": "走得太远（尺度推过头）",
        "dir": "out"
      },
      {
        "chunk": "doesn’t go far enough",
        "gloss": "力度不足（管得太松）",
        "dir": "in"
      },
      {
        "chunk": "is giving … to",
        "gloss": "把责任交给（把责任甩出去）",
        "dir": "out"
      },
      {
        "chunk": "are pushing … to extinction",
        "gloss": "推向灭绝（把物种推出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Not surprisingly",
        "judge": "钉范围：这种反应在意料之中，不算意外"
      },
      {
        "word": "generally",
        "judge": "钉范围：只说「普遍」，不是全体"
      },
      {
        "word": "same",
        "judge": "钉范围：点明「管理者」与「破坏者」是同一批行业"
      }
    ],
    "reading": "行业与州 嫌 计划 过头，环保人士 嫌 其 不足，方向相反（两头都不满）；若出题，正确项必是「双方均不满意、方案两头受批」方向",
    "predict": "若出题，正确项必是「利宁格站在环保一方批评该计划」方向",
    "gist10": "两头都不满意",
    "traps": [
      {
        "type": "偷换概念",
        "text": "行业团体认为计划力度不够",
        "by": "goes too far（行业嫌过头）"
      },
      {
        "type": "正反颠倒",
        "text": "环保人士认为计划已足够严格",
        "by": "doesn’t go far enough"
      },
      {
        "type": "答非所问",
        "text": "利宁格支持把责任交给行业",
        "by": "the same industries that are pushing it to extinction"
      }
    ]
  }
};

window.KAOYAN_VERB_2016.reading3 = {
  "y2016-r3-p1-s1": {
    "clauses": [
      "主句：That everyone’s too busy these days is a cliché",
      "主语从句：That everyone’s too busy these days（占据主语位置）",
      "系表结构：is a cliché（对整句判断作降格处理）"
    ],
    "verbs": [
      {
        "chunk": "everyone’s too busy",
        "gloss": "人人都太忙（状态描述）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（判断归类）",
        "dir": "flat"
      },
      {
        "chunk": "is a cliché",
        "gloss": "归为陈词滥调（把说法降格）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "these days",
        "judge": "钉范围：把“人人都忙”限定在当下这段时间"
      }
    ],
    "reading": "作者 对 “人人皆忙”这一说法 作出“老生常谈”的判定，方向中性",
    "predict": "若出题，正确项必是“这只是人人都会说的套话”方向",
    "gist10": "人人都忙是老生常谈",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为人们其实一点都不忙",
        "by": "too busy（作者承认忙的事实，只否定说法新鲜）"
      },
      {
        "type": "偷换概念",
        "text": "cliché 指的是大家都爱抱怨这件事",
        "by": "is a cliché 判定的是“人人都忙”这句话本身"
      },
      {
        "type": "无中生有",
        "text": "研究表明现代人工作时间显著延长",
        "by": "原文只有 a cliché，没有任何数据或研究"
      }
    ]
  },
  "y2016-r3-p1-s2": {
    "clauses": [
      "主句：But one specific complaint is made especially mournfully",
      "从句（冒号后，解释 complaint 的内容）：There’s never any time to read",
      "非谓语（不定式）：to read（后置定语修饰 time）"
    ],
    "verbs": [
      {
        "chunk": "is made",
        "gloss": "被说出、被提出（被动）",
        "dir": "out"
      },
      {
        "chunk": "There’s never any",
        "gloss": "从来没有（存在判定）",
        "dir": "flat"
      },
      {
        "chunk": "to read",
        "gloss": "去读书（目的动作）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前句的套话让路，重心在“具体痛点”"
      },
      {
        "word": "never",
        "judge": "钉范围：把时间彻底否掉，不留余地"
      }
    ],
    "reading": "抱怨者 对 “没有时间读书” 发出哀伤控诉，方向反（否定时间的可得性）",
    "predict": "若出题，正确项必是“人们把没时间读书当成具体苦恼”方向",
    "gist10": "抱怨永远没时间读书",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人们其实并不觉得没时间读书",
        "by": "never any time"
      },
      {
        "type": "以偏概全",
        "text": "所有人都这么哀伤地抱怨",
        "by": "one specific complaint（只挑出一种）"
      },
      {
        "type": "字面含义",
        "text": "complain 是“制造抱怨”",
        "by": "is made 为被动，意为“被提出”"
      }
    ]
  },
  "y2016-r3-p2-s1": {
    "clauses": [
      "主语从句：What makes the problem thornier",
      "主句：… is that …（主系表）",
      "表语从句：that the usual time-management techniques don’t seem sufficient"
    ],
    "verbs": [
      {
        "chunk": "makes the problem thornier",
        "gloss": "使问题更棘手（把难度推高）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "don’t seem sufficient",
        "gloss": "显得不够用（判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：引出表语从句，锁定“更棘手”的具体内容"
      },
      {
        "word": "the usual",
        "judge": "钉范围：只针对惯常技巧，不否定全部方法"
      }
    ],
    "reading": "常规时间管理技巧 对 问题 收效不足，方向反（手段失效）",
    "predict": "若出题，正确项必是“常规时间管理不足以解决问题”方向",
    "gist10": "常规时间管理不够用",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "常规时间管理足以解决读不进书的问题",
        "by": "don’t seem sufficient"
      },
      {
        "type": "无中生有",
        "text": "问题是人们根本不懂时间管理",
        "by": "the usual techniques（技巧已有，只是不够）"
      },
      {
        "type": "过度推断",
        "text": "时间管理技巧完全无效",
        "by": "don’t seem sufficient（只说“似乎不够”）"
      }
    ]
  },
  "y2016-r3-p2-s2": {
    "clauses": [
      "主句：The web’s full of articles",
      "非谓语（现在分词）：offering tips on making time to read（后置定语）",
      "非谓语（动名词）：making time to read（介词 on 的宾语）",
      "引号内祈使句：Give up TV / Carry a book with you at all times"
    ],
    "verbs": [
      {
        "chunk": "is full of",
        "gloss": "满是（存在状态）",
        "dir": "flat"
      },
      {
        "chunk": "offering",
        "gloss": "提供（把建议抛给读者）",
        "dir": "out"
      },
      {
        "chunk": "Give up",
        "gloss": "戒掉、放弃（把电视甩出去）",
        "dir": "out"
      },
      {
        "chunk": "Carry",
        "gloss": "随身携带（把书带在身边）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "钉范围：两种建议二选一，答题时不可只取一端当全部"
      },
      {
        "word": "at all times",
        "judge": "钉范围：把“带书”限定为无时无刻"
      }
    ],
    "reading": "网络文章 对 读者 抛出“戒电视”“随身带书”两类技巧，方向外",
    "predict": "若出题，正确项必是“网上流行这类腾时间的技巧”方向",
    "gist10": "网上满是腾时间技巧",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这些文章在讨论电视对阅读的危害",
        "by": "offering tips on making time to read（主题是挤时间）"
      },
      {
        "type": "以偏概全",
        "text": "所有文章都只建议戒掉电视",
        "by": "or（还有“随身带书”一类）"
      },
      {
        "type": "字面含义",
        "text": "The web’s 是“网络的”所有格",
        "by": "’s = is，构成主系表"
      }
    ]
  },
  "y2016-r3-p2-s3": {
    "clauses": [
      "主句：using such methods to free up the odd 30 minutes doesn’t work",
      "非谓语（动名词）：using such methods（作主语）",
      "非谓语（不定式）：to free up the odd 30 minutes（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "using",
        "gloss": "使用（把方法拿来用）",
        "dir": "in"
      },
      {
        "chunk": "free up",
        "gloss": "腾出（把时间挤出来）",
        "dir": "out"
      },
      {
        "chunk": "doesn’t work",
        "gloss": "不起作用（判定失效）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前面的流行建议让路，本句才是作者判断"
      },
      {
        "word": "in my experience",
        "judge": "钉范围：把结论限定在作者个人经验之内"
      }
    ],
    "reading": "作者 对 “用技巧挤碎片时间” 判定无效，方向反（否定该方法）",
    "predict": "若出题，正确项必是“这类挤时间的办法不管用”方向",
    "gist10": "挤零碎时间不管用",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为这些方法十分有效",
        "by": "doesn’t work"
      },
      {
        "type": "偷换概念",
        "text": "作者反对读书这件事本身",
        "by": "using such methods（只否定方法，不否定读书）"
      },
      {
        "type": "过度推断",
        "text": "所有时间管理方法都无效",
        "by": "such methods（只指上文那一类）"
      }
    ]
  },
  "y2016-r3-p2-s4": {
    "clauses": [
      "祈使分句：Sit down to read",
      "并列分句（and）：the flywheel of work-related thoughts keeps spinning",
      "并列分句（or else）：you’re so exhausted",
      "结果状语从句：that a challenging book’s the last thing you need",
      "非谓语（不定式）：to read（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "Sit down",
        "gloss": "坐下（进入阅读姿势）",
        "dir": "flat"
      },
      {
        "chunk": "keeps spinning",
        "gloss": "持续旋转（念头停不下来）",
        "dir": "flat"
      },
      {
        "chunk": "are exhausted",
        "gloss": "精疲力竭（精力被抽干）",
        "dir": "out"
      },
      {
        "chunk": "need",
        "gloss": "需要（把书纳入需求）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "钉范围：祈使句 + and 构成条件—结果，等于“一旦坐下就会……”"
      },
      {
        "word": "or else",
        "judge": "取前舍后：两种情形二选一，重心落到后一种更糟的"
      },
      {
        "word": "so…that",
        "judge": "递进：把疲惫推到“读不进书”的程度"
      }
    ],
    "reading": "工作思绪 对 阅读 持续干扰，方向反（把人推离书本）",
    "predict": "若出题，正确项必是“坐下也读不进去”方向",
    "gist10": "一坐下就思绪乱飞",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "坐下读书能让人迅速静下心来",
        "by": "keeps spinning"
      },
      {
        "type": "字面含义",
        "text": "费脑子的书是你最后要读的那一本",
        "by": "the last thing you need（固定表达，意为最不需要）"
      },
      {
        "type": "以偏概全",
        "text": "所有人都累到读不了书",
        "by": "or else（只是两种情形中的第二种）"
      }
    ]
  },
  "y2016-r3-p2-s5": {
    "clauses": [
      "主句：The modern mind is overwhelmingly inclined toward communication",
      "同位语插入：Tim Parks, a novelist and critic",
      "表语从句一：that one is interrupted",
      "表语从句二：that one is actually inclined to interruption",
      "引述动词：writes"
    ],
    "verbs": [
      {
        "chunk": "writes",
        "gloss": "写道（抛出观点）",
        "dir": "out"
      },
      {
        "chunk": "is inclined toward",
        "gloss": "倾向于（心理取向）",
        "dir": "in"
      },
      {
        "chunk": "is interrupted",
        "gloss": "被打断（外力切断）",
        "dir": "out"
      },
      {
        "chunk": "is inclined to interruption",
        "gloss": "倾向于被打断（主动迎上去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "not simply…it is that",
        "judge": "取前舍后：否定“被动被打断”，重心落在“主动倾向”"
      },
      {
        "word": "actually",
        "judge": "递进：把“倾向”落实为事实判断"
      },
      {
        "word": "overwhelmingly",
        "judge": "递进：程度加码到“压倒性”"
      }
    ],
    "reading": "现代头脑 对 交流 呈压倒性倾向，方向内（主动向交流与打断靠拢）",
    "predict": "若出题，正确项必是“人主动倾向被打断”方向",
    "gist10": "人主动倾向被打断",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "人只是被动被打断，并不情愿",
        "by": "actually inclined to interruption"
      },
      {
        "type": "偷换概念",
        "text": "现代人讨厌交流",
        "by": "inclined toward communication"
      },
      {
        "type": "过度推断",
        "text": "现代人已经彻底无法读书",
        "by": "原文只谈对交流与打断的倾向，未提读书结果"
      }
    ]
  },
  "y2016-r3-p2-s6": {
    "clauses": [
      "主句：Deep reading requires not just time, but a special kind of time",
      "定语从句：which can’t be obtained merely by becoming more efficient",
      "非谓语（动名词）：becoming more efficient（介词 by 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "requires",
        "gloss": "需要（把某物纳入必要条件）",
        "dir": "in"
      },
      {
        "chunk": "can’t be obtained",
        "gloss": "无法获得（被挡在门外）",
        "dir": "in"
      },
      {
        "chunk": "becoming more efficient",
        "gloss": "变得更高效（状态变化）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not just…but",
        "judge": "取前舍后：否定“只靠时间”，重心落在“特殊的时间”"
      },
      {
        "word": "merely",
        "judge": "钉范围：把手段收窄到“仅仅靠提效”"
      }
    ],
    "reading": "深度阅读 对 时间 提出“质”的要求，方向内（要求纳入一种特殊时间）",
    "predict": "若出题，正确项必是“提效解决不了深度阅读的时间问题”方向",
    "gist10": "提效换不来深度阅读",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "提高效率就能获得深度阅读所需的时间",
        "by": "can’t be obtained merely by becoming more efficient"
      },
      {
        "type": "偷换概念",
        "text": "深度阅读只需要更多时间",
        "by": "not just time（时间只是一半）"
      },
      {
        "type": "过度推断",
        "text": "效率高的人没法进行深度阅读",
        "by": "merely（只否定“仅靠”，未否定高效者）"
      }
    ]
  },
  "y2016-r3-p3-s1": {
    "clauses": [
      "主句：“becoming more efficient” is part of the problem",
      "非谓语（动名词）：becoming more efficient（作主语）"
    ],
    "verbs": [
      {
        "chunk": "becoming more efficient",
        "gloss": "变得更高效（状态变化）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "is part of the problem",
        "gloss": "被归入问题之列（收进病灶范畴）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "In fact",
        "judge": "取前舍后：修正上文设想，重心落在本句判断"
      }
    ],
    "reading": "作者 对 “提效” 作出否定判定，方向反（提效本身是病灶）",
    "predict": "若出题，正确项必是“提效反而构成问题”方向",
    "gist10": "提效本身是问题",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "提效是解决读不进书的关键",
        "by": "part of the problem"
      },
      {
        "type": "无中生有",
        "text": "提效会降低阅读速度",
        "by": "原文只提“问题的一部分”，未提速度"
      },
      {
        "type": "字面含义",
        "text": "part of the problem 意为“部分问题”",
        "by": "part of 表“……的一部分”"
      }
    ]
  },
  "y2016-r3-p3-s2": {
    "clauses": [
      "主句：Thinking of time as a resource means (that) …",
      "宾语从句：you approach it instrumentally",
      "非谓语（动名词）：Thinking of time as a resource（作主语）",
      "非谓语（不定式被动）：to be maximised（修饰 resource）",
      "非谓语（现在分词）：judging any given moment as well spent…（伴随状语）"
    ],
    "verbs": [
      {
        "chunk": "means",
        "gloss": "意味着（等同判定）",
        "dir": "flat"
      },
      {
        "chunk": "approach it instrumentally",
        "gloss": "工具化对待（把时间收为手段）",
        "dir": "in"
      },
      {
        "chunk": "judging…as well spent",
        "gloss": "判定为花得值（评价）",
        "dir": "flat"
      },
      {
        "chunk": "advances progress",
        "gloss": "推进进程（往前送）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "only in so far as",
        "judge": "钉范围：把“值得”严格限定在推进目标的程度内"
      },
      {
        "word": "as a resource",
        "judge": "钉范围：先把时间框定为“资源”这一身份"
      }
    ],
    "reading": "人 对 时间 采取工具化态度，方向内（把时间收作达成目标的手段）",
    "predict": "若出题，正确项必是“以目标产出衡量每一刻”方向",
    "gist10": "把时间当资源工具化",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这种心态是在珍惜时间",
        "by": "instrumentally（工具化，含贬义）"
      },
      {
        "type": "答非所问",
        "text": "本句在讲怎样提高工作效率",
        "by": "judging…as well spent（讲的是如何评判时间）"
      },
      {
        "type": "过度推断",
        "text": "所有目标导向的做法都是错的",
        "by": "本句只描述心态机制，未直接下对错判断"
      }
    ]
  },
  "y2016-r3-p3-s3": {
    "clauses": [
      "主句：Immersive reading depends on being willing to risk…",
      "非谓语（动名词）：being willing（介词 on 的宾语）",
      "非谓语（不定式）：to risk inefficiency, goallessness, even time-wasting（补足 willing）"
    ],
    "verbs": [
      {
        "chunk": "depends on",
        "gloss": "取决于（把自身系于某条件）",
        "dir": "in"
      },
      {
        "chunk": "being willing",
        "gloss": "愿意（心理接受）",
        "dir": "in"
      },
      {
        "chunk": "risk",
        "gloss": "冒……的风险（把代价让出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "by contrast",
        "judge": "比较基准：与上句工具化时间观对照，立场相反"
      },
      {
        "word": "even",
        "judge": "递进：从“低效”加码到“浪费时间”"
      }
    ],
    "reading": "沉浸式阅读 对 读者 要求接受低效与无目标，方向外（把效率让出去）",
    "predict": "若出题，正确项必是“沉浸阅读需甘愿低效无目标”方向",
    "gist10": "沉浸阅读须容低效",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "沉浸式阅读要求高效利用每一分钟",
        "by": "risk inefficiency"
      },
      {
        "type": "偷换概念",
        "text": "沉浸式阅读就等于浪费时间",
        "by": "risk（只是“冒风险”，非等同）"
      },
      {
        "type": "无中生有",
        "text": "沉浸式阅读能显著提升专注力",
        "by": "原文只谈愿意承担低效，未提专注力收益"
      }
    ]
  },
  "y2016-r3-p3-s4": {
    "clauses": [
      "祈使分句：Try to slot it in as a to-do list item",
      "并列结果分句：you’ll manage only goal-focused reading",
      "非谓语（不定式）：to slot it in（try 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "Try",
        "gloss": "尝试（试探性动作）",
        "dir": "flat"
      },
      {
        "chunk": "slot it in",
        "gloss": "把阅读塞进清单（收进任务框架）",
        "dir": "in"
      },
      {
        "chunk": "manage",
        "gloss": "最终只能得到（结果判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "钉范围：祈使 + and 构成条件—结果，等于“只要这么做就……”"
      },
      {
        "word": "only",
        "judge": "钉范围：把结果收窄到“只剩下目标导向”"
      },
      {
        "word": "but",
        "judge": "取前舍后：“有用”只是让步，重心在“不满足”"
      }
    ],
    "reading": "读者 对 阅读 把它塞进待办清单，方向内（收进任务框架），结果被降级",
    "predict": "若出题，正确项必是“当成任务只能得到目标型阅读”方向",
    "gist10": "塞进清单只得目标阅读",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "把阅读列进待办清单是最佳做法",
        "by": "not the most fulfilling kind"
      },
      {
        "type": "偷换概念",
        "text": "目标导向的阅读完全没用",
        "by": "useful, sometimes（承认有时有用）"
      },
      {
        "type": "以偏概全",
        "text": "任何有目标的阅读都不该做",
        "by": "只评判“是否最令人满足”，未否定全部"
      }
    ]
  },
  "y2016-r3-p3-s5": {
    "clauses": [
      "引语一主句：The future comes at us like empty bottles",
      "倒装插入：writes Gary Eberle in his book Sacred Time",
      "引语二主句：we feel a pressure to fill these different-sized bottles",
      "非谓语（不定式）：to fill these different-sized bottles（修饰 pressure）",
      "时间状语从句：as they pass",
      "原因状语从句：for if they get by without being filled, we will have wasted them",
      "条件从句：if they get by without being filled"
    ],
    "verbs": [
      {
        "chunk": "comes at",
        "gloss": "迎面而来（朝我们推来）",
        "dir": "out"
      },
      {
        "chunk": "feel a pressure",
        "gloss": "感到压力（承受）",
        "dir": "flat"
      },
      {
        "chunk": "to fill",
        "gloss": "填满（往里装内容）",
        "dir": "in"
      },
      {
        "chunk": "get by",
        "gloss": "过去、溜走（时间流逝）",
        "dir": "flat"
      },
      {
        "chunk": "will have wasted",
        "gloss": "将会浪费掉（把时间甩掉）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "like",
        "judge": "比较基准：把未来比作空瓶子，只取“待填”这一相似点"
      },
      {
        "word": "as",
        "judge": "钉范围：限定在瓶子经过的那一刻"
      },
      {
        "word": "for",
        "judge": "因果：给出“必须填满”的理由"
      },
      {
        "word": "if",
        "judge": "钉范围：设定“没填满”这一条件"
      }
    ],
    "reading": "流逝的时间 对 人 施压要求填满，方向内（把内容往里装）",
    "predict": "若出题，正确项必是“人们被逼着把流逝的时间填满”方向",
    "gist10": "时间如瓶须填满",
    "traps": [
      {
        "type": "偷换概念",
        "text": "未来本身是空无一物的",
        "by": "like empty bottles（比喻，指“有待填充”）"
      },
      {
        "type": "过度推断",
        "text": "没填满时间就等于人生失败",
        "by": "we will have wasted them（只说时间被浪费）"
      },
      {
        "type": "字面含义",
        "text": "for 表示“为了”",
        "by": "for 后接完整主谓，是原因从句"
      }
    ]
  },
  "y2016-r3-p3-s6": {
    "clauses": [
      "主句：No mind-set could be worse",
      "非谓语（动名词）：losing yourself in a book（介词 for 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "could be worse",
        "gloss": "可能更糟（比较判定，实为最高级）",
        "dir": "flat"
      },
      {
        "chunk": "losing yourself",
        "gloss": "忘我（把自我放出去）",
        "dir": "out"
      },
      {
        "chunk": "(losing yourself) in a book",
        "gloss": "沉入书中（把注意力收进书里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "No",
        "judge": "钉范围：以否定主语把范围清零，等于“最糟”"
      }
    ],
    "reading": "这种心态 对 沉浸阅读 构成最大妨碍，方向反（全盘否定）",
    "predict": "若出题，正确项必是“这种心态最不利于沉浸读书”方向",
    "gist10": "效率心态最碍沉浸",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这种心态其实有助于读书",
        "by": "No…could be worse"
      },
      {
        "type": "字面含义",
        "text": "没有哪种心态会更糟，说明都还不错",
        "by": "否定 + 比较级 = 最高级"
      },
      {
        "type": "无中生有",
        "text": "作者认为读书本身没有价值",
        "by": "losing yourself in a book（是作者推崇的目标）"
      }
    ]
  },
  "y2016-r3-p4-s1": {
    "clauses": [
      "疑问句：what does work（what 作主语的特殊疑问句）",
      "助动词结构：does 构成疑问语气"
    ],
    "verbs": [
      {
        "chunk": "does work",
        "gloss": "起作用（追问哪种方法有效）",
        "dir": "out"
      },
      {
        "chunk": "does",
        "gloss": "助动词，构成疑问",
        "dir": "flat"
      },
      {
        "chunk": "work",
        "gloss": "见效（不及物，省宾语）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "So",
        "judge": "取前舍后：承接前文一连串否定，转向新的追问"
      }
    ],
    "reading": "作者 对 有效方法 发出追问，方向中性（尚未给出答案）",
    "predict": "若出题，正确项必是“下文将给出真正有效的做法”方向",
    "gist10": "什么方法才有效",
    "traps": [
      {
        "type": "字面含义",
        "text": "作者在问“什么工作”",
        "by": "work 为不及物动词“起作用”"
      },
      {
        "type": "答非所问",
        "text": "本句在总结全文观点",
        "by": "问句形式，只是过渡追问"
      },
      {
        "type": "过度推断",
        "text": "作者在此已给出答案",
        "by": "问号，答案在下文"
      }
    ]
  },
  "y2016-r3-p4-s2": {
    "clauses": [
      "片段（无主句）：动名词短语 scheduling regular times for reading",
      "非谓语（动名词）：scheduling（短语中心词）",
      "省略成分：(is) scheduling（承上句省略系动词）"
    ],
    "verbs": [
      {
        "chunk": "scheduling",
        "gloss": "安排（把阅读排进日程）",
        "dir": "in"
      },
      {
        "chunk": "(is) scheduling",
        "gloss": "省略的系动词“是”（判定答案）",
        "dir": "flat"
      },
      {
        "chunk": "reading",
        "gloss": "阅读（把时间投向读书）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Perhaps",
        "judge": "钉范围：把断言弱化为“也许”，不许说成必然"
      }
    ],
    "reading": "作者 对 阅读 安排固定时段，方向内（把阅读纳入固定日程）",
    "predict": "若出题，正确项必是“固定安排阅读时间有效”方向",
    "gist10": "固定时间读书有效",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为日程越灵活越有利于阅读",
        "by": "scheduling regular times"
      },
      {
        "type": "过度推断",
        "text": "只要定时就一定能读完书",
        "by": "regular times（只讲安排，不讲结果）"
      },
      {
        "type": "字面含义",
        "text": "surprisingly 在此是反讽",
        "by": "Perhaps surprisingly 表意外，非反讽"
      }
    ]
  },
  "y2016-r3-p4-s3": {
    "clauses": [
      "主句一：You’d think (that) this might fuel the efficiency mind-set",
      "宾语从句：this might fuel the efficiency mind-set",
      "主句二：such ritualistic behaviour helps us step outside time’s flow",
      "插入语：Eberle notes",
      "非谓语（省略 to 的不定式）：(to) step outside time’s flow"
    ],
    "verbs": [
      {
        "chunk": "would think",
        "gloss": "会以为（主观预期）",
        "dir": "flat"
      },
      {
        "chunk": "might fuel",
        "gloss": "可能助长（给心态添柴）",
        "dir": "out"
      },
      {
        "chunk": "notes",
        "gloss": "指出（抛出判断）",
        "dir": "out"
      },
      {
        "chunk": "helps us step outside",
        "gloss": "帮助我们走出（把人从洪流中带出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：前面的“以为”让路，重心在 but 之后的实情"
      },
      {
        "word": "in fact",
        "judge": "取前舍后：明确纠正上文的设想"
      },
      {
        "word": "You’d think",
        "judge": "钉范围：把前一分句标记为设想，而非事实"
      }
    ],
    "reading": "仪式化定时 对 读者 帮其走出时间洪流，方向外（把人从效率框架里带出）",
    "predict": "若出题，正确项必是“定时不助长效率心态，反而帮人脱离时间洪流”方向",
    "gist10": "定时助人脱离时间",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "定时阅读会强化效率至上的心态",
        "by": "but in fact"
      },
      {
        "type": "偷换概念",
        "text": "仪式化行为等于浪费时间",
        "by": "helps us step outside（是正面作用）"
      },
      {
        "type": "答非所问",
        "text": "本句重点在介绍埃伯尔的身份",
        "by": "Eberle notes 只是插入引述"
      }
    ]
  },
  "y2016-r3-p4-s4": {
    "clauses": [
      "主句：You could limit distractions",
      "非谓语（动名词）：reading only physical books（介词 by 的宾语）",
      "省略的并列非谓语：(reading) on single-purpose e-readers"
    ],
    "verbs": [
      {
        "chunk": "could limit",
        "gloss": "可以限制（把干扰压回去）",
        "dir": "in"
      },
      {
        "chunk": "reading",
        "gloss": "读（阅读动作）",
        "dir": "flat"
      },
      {
        "chunk": "(reading) on single-purpose e-readers",
        "gloss": "只用专用阅读器读（限定载体）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "钉范围：两种方式二选一，答题不可只取一端当全部"
      },
      {
        "word": "only",
        "judge": "钉范围：把选书范围收窄到纸质书或专用设备"
      }
    ],
    "reading": "读者 对 干扰 主动加以限制，方向内（把干扰收进可控范围）",
    "predict": "若出题，正确项必是“限定阅读载体以减少干扰”方向",
    "gist10": "只读纸质书减干扰",
    "traps": [
      {
        "type": "偷换概念",
        "text": "完全不能使用任何电子设备",
        "by": "single-purpose e-readers（专用设备仍可）"
      },
      {
        "type": "过度推断",
        "text": "这样做就能彻底消除干扰",
        "by": "could limit（只说“限制”）"
      },
      {
        "type": "以偏概全",
        "text": "所有人都必须改读纸质书",
        "by": "You could（建议口吻，非强制）"
      }
    ]
  },
  "y2016-r3-p4-s5": {
    "clauses": [
      "主句：“Carry a book with you at all times” can actually work",
      "条件状语从句：providing you dip in often enough",
      "结果状语从句：so that reading becomes the default state",
      "定语从句：from which you temporarily surface",
      "非谓语（不定式）：to take care of business（目的状语）",
      "非谓语（动名词）：dropping back down（介词 before 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "Carry",
        "gloss": "随身携带（把书带在身边）",
        "dir": "in"
      },
      {
        "chunk": "dip in",
        "gloss": "翻上几页（往书里探）",
        "dir": "in"
      },
      {
        "chunk": "becomes",
        "gloss": "成为（状态变化）",
        "dir": "flat"
      },
      {
        "chunk": "surface",
        "gloss": "浮出（从书里露头）",
        "dir": "out"
      },
      {
        "chunk": "dropping back down",
        "gloss": "重新沉回去（回到书中）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "providing",
        "judge": "钉范围：设定这条建议成立的前提"
      },
      {
        "word": "so that",
        "judge": "因果：翻得够勤 → 阅读成为默认状态"
      },
      {
        "word": "too",
        "judge": "递进：与上一种做法并列，也算有效"
      },
      {
        "word": "before",
        "judge": "钉范围：时间先后，处理完正事再回落"
      }
    ],
    "reading": "读者 对 书 随身携带并频繁翻读，方向内（把阅读收为默认状态）",
    "predict": "若出题，正确项必是“阅读成为默认状态、正事只是暂离”方向",
    "gist10": "常翻书成默认状态",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "读书期间不该处理任何正事",
        "by": "temporarily surface to take care of business"
      },
      {
        "type": "偷换概念",
        "text": "providing 意为“提供”",
        "by": "providing = if，引导条件"
      },
      {
        "type": "过度推断",
        "text": "只要随身带书就一定读得进去",
        "by": "often enough（附加“足够频繁”条件）"
      }
    ]
  },
  "y2016-r3-p4-s6": {
    "clauses": [
      "主句：it no longer feels as if …",
      "表语从句：as if you’re making time to read, but just reading, and making time for everything else",
      "非谓语（动名词）：making time to read",
      "非谓语（动名词，省略 you’re）：just reading",
      "非谓语（动名词）：making time for everything else"
    ],
    "verbs": [
      {
        "chunk": "feels",
        "gloss": "感觉（主观判定）",
        "dir": "flat"
      },
      {
        "chunk": "are making time",
        "gloss": "挤时间（把时间硬造出来）",
        "dir": "out"
      },
      {
        "chunk": "(are) just reading",
        "gloss": "只是在读（阅读本身）",
        "dir": "flat"
      },
      {
        "chunk": "making time for everything else",
        "gloss": "为别的事挤时间（把时间让出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "no longer",
        "judge": "取前舍后：否定过去那种感觉，重心在当下的“只是读书”"
      },
      {
        "word": "but",
        "judge": "取前舍后：舍“挤时间读书”，取“就是在读书”"
      },
      {
        "word": "and",
        "judge": "递进：进一步说，反而要为别的事挤时间"
      }
    ],
    "reading": "读者 对 阅读 不再当作任务，方向内（阅读回归为默认状态）",
    "predict": "若出题，正确项必是“读书成为常态、别的事才需挤时间”方向",
    "gist10": "读书成常态无需挤时",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "好日子里仍然要挤时间才能读书",
        "by": "no longer…but just reading"
      },
      {
        "type": "字面含义",
        "text": "making time 意为“制造时间”",
        "by": "固定搭配，意为“挤出时间”"
      },
      {
        "type": "无中生有",
        "text": "好日子里完全不处理正事",
        "by": "making time for everything else"
      }
    ]
  }
};

window.KAOYAN_VERB_2016.reading4 = {
  "y2016-r4-p1-s1": {
    "clauses": [
      "主句：younger Americans are drawing a new 21st-century road map",
      "介词短语状语（三层嵌套）：Against a backdrop of drastic changes in economy and population structure",
      "介词短语后置定语：to success（修饰 road map）",
      "报道分句：a latest poll has found"
    ],
    "verbs": [
      {
        "chunk": "are drawing a … road map",
        "gloss": "正在绘制新路线图（向外推出新方案）",
        "dir": "out"
      },
      {
        "chunk": "drastic changes",
        "gloss": "发生剧变（名词化动作，结构在松动）",
        "dir": "flat"
      },
      {
        "chunk": "has found",
        "gloss": "民调发现（给出判断）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Against a backdrop of",
        "judge": "钉范围：把“重画路线图”死死限定在经济与人口剧变这个背景里"
      }
    ],
    "reading": "年轻美国人 对 成功路径 重画路线图，方向正（主动推出自己的走法）",
    "predict": "若出题，正确项必是“年轻人正按新标准重新定义成功路径”方向",
    "gist10": "年轻人重画成功路线图",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "年轻人已经放弃追求成功",
        "by": "are drawing … road map to success（仍在规划，只是换了画法）"
      },
      {
        "type": "偷换概念",
        "text": "经济与人口剧变是民调得出的结论",
        "by": "Against a backdrop of（剧变只是背景状语，结论是绘制新路线）"
      },
      {
        "type": "无中生有",
        "text": "民调列出了新路线图的具体步骤",
        "by": "a latest poll has found（只说发现这一趋势，未列步骤）"
      }
    ]
  },
  "y2016-r4-p2-s1": {
    "clauses": [
      "主句：Americans continue to prize many of the same traditional milestones",
      "介词短语状语：Across generational lines",
      "非谓语（不定式）：to prize（作 continue 的宾语）",
      "非谓语（现在分词 + 四个动名词）：including getting married, having children, owning a home, and retiring in their sixties"
    ],
    "verbs": [
      {
        "chunk": "continue",
        "gloss": "延续（状态不断）",
        "dir": "flat"
      },
      {
        "chunk": "prize",
        "gloss": "看重、珍守（把传统目标收进价值清单）",
        "dir": "in"
      },
      {
        "chunk": "including",
        "gloss": "把……纳入清单（列举）",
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
        "word": "Across generational lines",
        "judge": "钉范围：结论限定在“跨代际”范围内，两代人都算"
      },
      {
        "word": "including",
        "judge": "钉范围：里程碑清单由 including 划定，不可外推到别的目标"
      }
    ],
    "reading": "美国人 对 传统人生里程碑 继续看重，方向往里（把传统目标收进自己的价值清单）",
    "predict": "若出题，正确项必是“两代人在成功标准上仍共享同一套里程碑”方向",
    "gist10": "两代人都看重老里程碑",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有美国人都按同一顺序完成这些里程碑",
        "by": "many of（只是“许多”，不是全部，也没排顺序）"
      },
      {
        "type": "偷换概念",
        "text": "美国人最看重六十多岁退休这一项",
        "by": "including（四项并列，无轻重之分）"
      },
      {
        "type": "正反颠倒",
        "text": "年轻人已不再看重结婚生子",
        "by": "Across generational lines … continue to prize"
      }
    ]
  },
  "y2016-r4-p2-s2": {
    "clauses": [
      "主句：they offer strikingly different paths",
      "让步状语从句：while young and old mostly agree on …",
      "宾语从句（介词 on 后）：what constitutes the finish line of a fulfilling life",
      "非谓语（动名词）：reaching it（作介词 for 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "agree on",
        "gloss": "就……达成一致（意见收拢到一处）",
        "dir": "in"
      },
      {
        "chunk": "constitutes",
        "gloss": "构成（判定）",
        "dir": "flat"
      },
      {
        "chunk": "offer",
        "gloss": "给出、摆出（把路径端出来）",
        "dir": "out"
      },
      {
        "chunk": "reaching",
        "gloss": "抵达（走到终点）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前面“目标一致”让路，重心落在“路径不同”"
      },
      {
        "word": "while",
        "judge": "让步只取主句：从句只说共识，真正立场在主句的分歧"
      },
      {
        "word": "mostly",
        "judge": "钉范围：共识只是“大体上”，为分歧留了口子"
      }
    ],
    "reading": "年轻与年长两代 对 通往终点的路径 给出不同选择，方向反（共识之下路径分叉）",
    "predict": "若出题，正确项必是“目标相同、路径不同”方向",
    "gist10": "目标相同路径不同",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "两代人对人生目标也看法相反",
        "by": "mostly agree on what constitutes the finish line"
      },
      {
        "type": "过度推断",
        "text": "两代人的路径完全不同、毫无交集",
        "by": "strikingly different（只是差异显著，未说毫无交集）"
      },
      {
        "type": "答非所问",
        "text": "本句说明年轻人比年长者更看重个人成就",
        "by": "they offer … paths（本句只讲路径分歧，未比较看重什么）"
      }
    ]
  },
  "y2016-r4-p3-s1": {
    "clauses": [
      "主句：Young people were more likely than older adults to do A–E",
      "定语从句：who are still getting started in life",
      "宾语从句（三处）：they will advance their careers most / that couples should be financially secure / that children are best served",
      "非谓语（不定式×5）：to prioritize / to believe / to favor / to agree / to maintain",
      "非谓语（现在分词）：working outside the home（修饰 two parents）"
    ],
    "verbs": [
      {
        "chunk": "prioritize",
        "gloss": "优先考虑（把自我实现排到首位）",
        "dir": "in"
      },
      {
        "chunk": "will advance their careers",
        "gloss": "推进职业（把位置往前推）",
        "dir": "out"
      },
      {
        "chunk": "changing jobs",
        "gloss": "换工作（把自己从原岗位挪出去）",
        "dir": "out"
      },
      {
        "chunk": "should be financially secure",
        "gloss": "应先有经济保障（把风险收住）",
        "dir": "in"
      },
      {
        "chunk": "maintain",
        "gloss": "坚持主张（立场不变）",
        "dir": "flat"
      },
      {
        "chunk": "working outside the home",
        "gloss": "在外工作（把劳力送出门）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "more likely than",
        "judge": "比较基准：与年长者比，年轻人这一侧更突出"
      },
      {
        "word": "most",
        "judge": "钉范围：只说“最”有利于晋升，不否认别的途径也有效"
      },
      {
        "word": "before",
        "judge": "钉范围：经济保障必须落在结婚、生育之前"
      }
    ],
    "reading": "年轻人 对 工作、社区与家庭 提出一套更进取的取向，方向往外（向外要发展、要服务、要快节奏）",
    "predict": "若出题，正确项必是“年轻人更重自我实现、频繁跳槽与双职工家庭”方向",
    "gist10": "年轻人取向更偏进取",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "年轻人比年长者更偏好慢节奏生活",
        "by": "a faster pace of life"
      },
      {
        "type": "偷换概念",
        "text": "年轻人认为应当更长久地守住一份工作",
        "by": "by regularly changing jobs"
      },
      {
        "type": "以偏概全",
        "text": "所有年轻人都持这五种看法",
        "by": "were more likely than（是比较倾向，不是人人如此）"
      }
    ]
  },
  "y2016-r4-p4-s1": {
    "clauses": [
      "主句：these contrasts suggest that …",
      "宾语从句：those just starting out in life are defining priorities and expectations",
      "定语从句：that will increasingly spread through virtually all aspects of American life",
      "非谓语（现在分词）：just starting out in life（后置定语）",
      "介词短语：in the aftermath of the searing Great Recession（时间状语）"
    ],
    "verbs": [
      {
        "chunk": "suggest",
        "gloss": "表明、暗示（给出推论）",
        "dir": "flat"
      },
      {
        "chunk": "are defining",
        "gloss": "正在界定（把标准划下来）",
        "dir": "in"
      },
      {
        "chunk": "will spread",
        "gloss": "扩散（往外蔓延）",
        "dir": "out"
      },
      {
        "chunk": "starting out",
        "gloss": "起步（刚开始）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "From career to community and family",
        "judge": "钉范围：把反差的覆盖面框在职业、社区、家庭三块"
      },
      {
        "word": "in the aftermath of",
        "judge": "钉范围：把时间限定在大衰退之后的余波期"
      },
      {
        "word": "virtually",
        "judge": "钉范围：几乎全部，但不是字面上的百分之百"
      },
      {
        "word": "from … to … to",
        "judge": "钉范围：只举消费偏好、居住模式、政治三项为例，不是穷举"
      }
    ],
    "reading": "年轻人的优先事项 对 美国生活各领域 逐渐外溢，方向往外（从个体偏好扩散到全社会）",
    "predict": "若出题，正确项必是“年轻人的优先项将影响美国生活几乎所有方面”方向",
    "gist10": "取向将扩散至全社会",
    "traps": [
      {
        "type": "过度推断",
        "text": "这些取向已经改变了美国的政治格局",
        "by": "will increasingly spread（是将来逐渐扩散，未说已经改变）"
      },
      {
        "type": "以偏概全",
        "text": "所有美国人都接受年轻人的取向",
        "by": "virtually all aspects（讲的是影响领域之广，不是人人认同）"
      },
      {
        "type": "偷换概念",
        "text": "大衰退是年轻人形成新取向的唯一原因",
        "by": "in the aftermath of（只交代时间背景，未说是唯一原因）"
      }
    ]
  },
  "y2016-r4-p5-s1": {
    "clauses": [
      "主句：Young and old converge on one key point",
      "宾语从句（said 后）：they believe …",
      "宾语从句（内层）：it is harder for young people today to get started in life than it was for earlier generations",
      "非谓语（不定式）：to get started in life（真正主语）",
      "比较从句：than it was for earlier generations（省略 harder）"
    ],
    "verbs": [
      {
        "chunk": "converge on",
        "gloss": "在……上趋于一致（意见收拢一处）",
        "dir": "in"
      },
      {
        "chunk": "said",
        "gloss": "表示、说出（把判断讲出来）",
        "dir": "out"
      },
      {
        "chunk": "believe",
        "gloss": "认为（判断）",
        "dir": "flat"
      },
      {
        "chunk": "is harder",
        "gloss": "更难（作难度判定）",
        "dir": "flat"
      },
      {
        "chunk": "to get started",
        "gloss": "起步（开始迈步）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "one key point",
        "judge": "钉范围：共识只落在这一点上，不意味着两代人全面一致"
      },
      {
        "word": "than",
        "judge": "比较基准：与“前几代人”比，今天更难"
      },
      {
        "word": "Overwhelming",
        "judge": "钉范围：程度限定为“绝大多数”，不是全体"
      }
    ],
    "reading": "两代人 对 “今天起步更难” 达成共识，方向反（对当下处境作负面判定）",
    "predict": "若出题，正确项必是“两代人都认为年轻人起步更难”方向",
    "gist10": "两代人都说今天起步难",
    "traps": [
      {
        "type": "偷换概念",
        "text": "两代人都认为老一辈取得的成就更多",
        "by": "it is harder for young people today to get started（比的是起步难度，不是成就数量）"
      },
      {
        "type": "正反颠倒",
        "text": "年轻人认为今天起步比过去容易",
        "by": "harder … than it was for earlier generations"
      },
      {
        "type": "以偏概全",
        "text": "所有人都这么想",
        "by": "Overwhelming majorities（绝大多数，不是全部）"
      }
    ]
  },
  "y2016-r4-p5-s2": {
    "clauses": [
      "让步状语从句：While younger people are somewhat more optimistic …",
      "主句：big majorities in both groups believe …",
      "宾语从句：those “just getting started in life” face a tougher climb than earlier generations in reaching such signpost achievements",
      "非谓语（现在分词）：starting out today（后置定语）",
      "非谓语（动名词并列）：securing / starting / managing / finding（as 后举例）"
    ],
    "verbs": [
      {
        "chunk": "are more optimistic",
        "gloss": "更乐观（态度判定）",
        "dir": "flat"
      },
      {
        "chunk": "believe",
        "gloss": "认为（判断）",
        "dir": "flat"
      },
      {
        "chunk": "face a tougher climb",
        "gloss": "直面更难的攀爬（把压力承在身上）",
        "dir": "in"
      },
      {
        "chunk": "reaching",
        "gloss": "达成、够到（抵达目标）",
        "dir": "flat"
      },
      {
        "chunk": "securing",
        "gloss": "拿到、锁定（把工作攥到手）",
        "dir": "in"
      },
      {
        "chunk": "finding",
        "gloss": "找到（把房源找出来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：乐观只是让步垫底，立场是“绝大多数认为更难”"
      },
      {
        "word": "somewhat",
        "judge": "钉范围：乐观程度只是“略为”，力度被后面的 big majorities 压过"
      },
      {
        "word": "than",
        "judge": "比较基准：乐观与年长者比，难度与前几代比"
      },
      {
        "word": "such … as",
        "judge": "钉范围：四项成就只是举例，不构成全部清单"
      }
    ],
    "reading": "两代人 对 起步难度 判定更高，方向反（认定年轻一代攀爬更难）",
    "predict": "若出题，正确项必是“两代人都承认起步更难，年轻人只是略为乐观”方向",
    "gist10": "两代人仍觉起步更难",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "年轻人对前景比年长者更悲观",
        "by": "are somewhat more optimistic"
      },
      {
        "type": "偷换概念",
        "text": "两代人都认为如今住房贷款更容易获得",
        "by": "finding affordable housing（说的是找可负担住房，不是贷款容易）"
      },
      {
        "type": "过度推断",
        "text": "两代人对所有问题的看法完全一致",
        "by": "somewhat more optimistic（仍存在程度差异）"
      }
    ]
  },
  "y2016-r4-p6-s1": {
    "clauses": [
      "主句：Pete Schneider considers the climb tougher today",
      "宾补结构：consider + the climb + tougher（等价于 considers that the climb is tougher）",
      "省略的比较结构：tougher（than it was for earlier generations），比较对象承上文"
    ],
    "verbs": [
      {
        "chunk": "considers",
        "gloss": "认为、判定（下判断）",
        "dir": "flat"
      },
      {
        "chunk": "considers the climb tougher",
        "gloss": "把攀爬判为更难（上调难度评价）",
        "dir": "flat"
      },
      {
        "chunk": "the climb",
        "gloss": "向上攀爬的过程（名词化动作）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "today",
        "judge": "钉范围：把“更难”限定在当下，对应上文与前几代的比较"
      }
    ],
    "reading": "施耐德 对 当下的攀爬 判定更难，方向反（对当下处境作负面判断）",
    "predict": "若出题，正确项必是“他认为今天起步比过去更难”方向",
    "gist10": "施耐德认定攀爬更难",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他认为今天的攀爬比过去轻松",
        "by": "tougher"
      },
      {
        "type": "偷换概念",
        "text": "他认为难的是自己的技术不过关",
        "by": "the climb tougher（讲的是整体攀爬难度，未提技术水平）"
      },
      {
        "type": "过度推断",
        "text": "他认为自己永远无法成功",
        "by": "tougher（只说更难，未说不可能）"
      }
    ]
  },
  "y2016-r4-p6-s2": {
    "clauses": [
      "主句：Schneider says …",
      "同位语：a 27-year-old auto technician from the Chicago suburbs",
      "宾语从句：he struggled to find a job",
      "非谓语（不定式）：to find a job（作 struggled 的宾语）",
      "介词短语（含动名词）：after graduating from college"
    ],
    "verbs": [
      {
        "chunk": "says",
        "gloss": "说（把经历讲出来）",
        "dir": "out"
      },
      {
        "chunk": "struggled to find",
        "gloss": "费尽力气才找到（艰难争到手）",
        "dir": "in"
      },
      {
        "chunk": "graduating",
        "gloss": "毕业（完成学业、走出校门）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "after",
        "judge": "钉范围：找工作这件事发生在毕业之后"
      },
      {
        "word": "from the Chicago suburbs",
        "judge": "钉范围：把人物背景限定在芝加哥郊区，不是市区"
      }
    ],
    "reading": "施耐德 对 求职 经历艰难，方向往里（费尽力气才把岗位争取到手）",
    "predict": "若出题，正确项必是“他毕业后的求职并不顺利”方向",
    "gist10": "他毕业后求职艰难",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他一毕业就顺利找到了理想工作",
        "by": "struggled to find a job"
      },
      {
        "type": "偷换概念",
        "text": "他是芝加哥市区的汽车技师",
        "by": "from the Chicago suburbs（是郊区）"
      },
      {
        "type": "过度推断",
        "text": "他至今仍然没有工作",
        "by": "struggled to find a job（过去时，已找到只是艰难）"
      }
    ]
  },
  "y2016-r4-p6-s3": {
    "clauses": [
      "让步状语从句：Even now that he is working steadily",
      "插入分句：he said",
      "主句（引语一）：I can’t afford to pay my monthly mortgage payments on my own",
      "结果分句：so I have to rent rooms out to people",
      "非谓语（不定式）：to make that happen（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "is working",
        "gloss": "有稳定工作（状态持续）",
        "dir": "flat"
      },
      {
        "chunk": "can’t afford",
        "gloss": "负担不起（钱拿不出来）",
        "dir": "out"
      },
      {
        "chunk": "pay",
        "gloss": "支付（把钱交出去）",
        "dir": "out"
      },
      {
        "chunk": "rent rooms out",
        "gloss": "把房间租出去（让出居住空间）",
        "dir": "out"
      },
      {
        "chunk": "to make that happen",
        "gloss": "才使这件事成真（促成）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Even now that",
        "judge": "让步只取主句：工作稳定也要让路，主句仍是“付不起”"
      },
      {
        "word": "so",
        "judge": "因果：付不起月供，才被迫出租房间"
      },
      {
        "word": "on my own",
        "judge": "钉范围：限定“独自承担”，不涉及他人分担"
      }
    ],
    "reading": "他 对 房贷 无力独自承担而转租房间，方向往外（钱和空间都往外让，仍不够）",
    "predict": "若出题，正确项必是“即便工作稳定，他仍要靠出租房间才还得起房贷”方向",
    "gist10": "工作稳定仍付不起房贷",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他工作不稳定，所以付不起房贷",
        "by": "Even now that he is working steadily（恰恰是稳定了仍付不起）"
      },
      {
        "type": "偷换概念",
        "text": "他把整套房子租给别人住",
        "by": "rent rooms out（出租的是房间，不是整套房）"
      },
      {
        "type": "过度推断",
        "text": "他完全没有收入来源",
        "by": "working steadily（明明有稳定工作）"
      }
    ]
  },
  "y2016-r4-p6-s4": {
    "clauses": [
      "主句：he is struck that …",
      "非谓语（现在分词）：Looking back（时间状语）",
      "宾语从句：his parents could provide a comfortable life for their children",
      "让步状语从句：even though neither had completed college",
      "时间状语从句：when he was young"
    ],
    "verbs": [
      {
        "chunk": "is struck",
        "gloss": "被触动、被震到（事实打在身上）",
        "dir": "in"
      },
      {
        "chunk": "could provide",
        "gloss": "能够提供（把生活条件给出去）",
        "dir": "out"
      },
      {
        "chunk": "had completed",
        "gloss": "读完（完成学业、走出校门）",
        "dir": "out"
      },
      {
        "chunk": "Looking back",
        "gloss": "回望（把视线收回到过去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "even though",
        "judge": "让步只取主句：没文凭只是让步，立场是“仍提供了舒适生活”"
      },
      {
        "word": "neither",
        "judge": "钉范围：否定范围恰好是父母两人，不牵扯他人"
      },
      {
        "word": "when he was young",
        "judge": "钉范围：把“没读完大学”限定在他年幼那段时期"
      }
    ],
    "reading": "父母 对 子女 在无文凭条件下提供舒适生活，方向往外（把生活条件给到孩子）",
    "predict": "若出题，正确项必是“父母没有大学文凭也能让全家过上舒适生活”方向",
    "gist10": "无文凭父母也养好家",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他父母当年都读完了大学",
        "by": "neither had completed college"
      },
      {
        "type": "偷换概念",
        "text": "让他触动的是父母的收入水平",
        "by": "is struck that his parents could provide（触动他的是“能提供”这件事）"
      },
      {
        "type": "以偏概全",
        "text": "没有文凭的父母都能让家庭过好",
        "by": "his parents could（只讲他父母这一例，未推及所有人）"
      }
    ]
  },
  "y2016-r4-p6-s5": {
    "clauses": [
      "主句（引语）：I still grew up in an upper middle-class home with parents",
      "定语从句：who didn’t have college degrees",
      "报道分句：Schneider said"
    ],
    "verbs": [
      {
        "chunk": "grew up",
        "gloss": "长大（成长）",
        "dir": "flat"
      },
      {
        "chunk": "didn’t have",
        "gloss": "没有（持否定判断）",
        "dir": "flat"
      },
      {
        "chunk": "said",
        "gloss": "说（把话说出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "still",
        "judge": "取前舍后：前面说今不如昔，still 把重心翻回“当年确实过得不错”"
      },
      {
        "word": "with parents",
        "judge": "钉范围：把成长条件限定为“有父母相伴”，不是独自长大"
      }
    ],
    "reading": "施耐德 对 自己的成长条件 作出肯定陈述，方向正（承认当年家庭条件不错）",
    "predict": "若出题，正确项必是“他出身中上阶层家庭，但父母没有大学文凭”方向",
    "gist10": "中上家庭父母无文凭",
    "traps": [
      {
        "type": "偷换概念",
        "text": "他父母是有大学文凭的",
        "by": "who didn’t have college degrees"
      },
      {
        "type": "正反颠倒",
        "text": "他出身贫寒家庭",
        "by": "upper middle-class home"
      },
      {
        "type": "无中生有",
        "text": "他父母是靠做生意致富的",
        "by": "原文只交代家庭阶层与学历，未提致富途径"
      }
    ]
  },
  "y2016-r4-p6-s6": {
    "clauses": [
      "主句：I don’t think …",
      "宾语从句：people are capable of that anymore",
      "否定前移结构：don’t think + 肯定从句（否定实际落在 capable 上）"
    ],
    "verbs": [
      {
        "chunk": "don’t think",
        "gloss": "认为……不（否定判断）",
        "dir": "flat"
      },
      {
        "chunk": "are capable of that",
        "gloss": "有能力做到那件事（具备条件）",
        "dir": "in"
      },
      {
        "chunk": "are",
        "gloss": "是（系动词，把 capable 判为状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "anymore",
        "judge": "钉范围：把否定锁在“如今”这一段，不否定过去"
      }
    ],
    "reading": "他 对 今人 判断“已无此能力”，方向反（把能力判为失去）",
    "predict": "若出题，正确项必是“他认为今天的人已经做不到父辈那样”方向",
    "gist10": "他认为如今已做不到",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他认为今天的人照样能做到",
        "by": "don’t think … are capable"
      },
      {
        "type": "偷换概念",
        "text": "他认为父辈也没能力做到",
        "by": "anymore（只否定现在，父辈当年做到了）"
      },
      {
        "type": "过度推断",
        "text": "他认为今后永远不可能再做到",
        "by": "anymore（只说眼下不再，未断言永远）"
      }
    ]
  }
};
