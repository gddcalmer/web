/* 2018 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2018 = window.KAOYAN_VERB_2018 || {};

window.KAOYAN_VERB_2018.reading1 = {
  "y2018-r1-p1-s1": {
    "clauses": [
      "主句：It is curious",
      "主语从句：that Stephen Koziatek feels almost as though …",
      "表语从句：he has to justify his efforts",
      "非谓语（不定式）：to give his students a better future（修饰 efforts）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定反常）",
        "dir": "flat"
      },
      {
        "chunk": "feels",
        "gloss": "感觉（主观感受）",
        "dir": "flat"
      },
      {
        "chunk": "has to justify",
        "gloss": "不得不为自己的努力做辩护",
        "dir": "in"
      },
      {
        "chunk": "to give",
        "gloss": "给予学生更好的未来",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "almost",
        "judge": "钉范围：把程度收窄到“几乎”，不是完全等同于“必须”"
      },
      {
        "word": "as though",
        "judge": "钉范围：限定这是他的感觉，不是客观事实"
      }
    ],
    "reading": "科齐亚泰克 为 自己的努力 被迫辩护，方向反（本该受肯定的事却要自证）",
    "predict": "若出题，正确项必是“教师为学生的前途付出却要自辩，这不正常”方向",
    "gist10": "教书还得自我辩解",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "科齐亚泰克认为自己的努力不值得",
        "by": "has to justify his efforts（是被迫辩护，不是自我否定）"
      },
      {
        "type": "偷换概念",
        "text": "他的学生已经获得了更好的未来",
        "by": "to give（目的尚未实现，不是既成事实）"
      },
      {
        "type": "过度推断",
        "text": "全社会都在否定职业教育",
        "by": "It is curious（只说反常，未说全社会否定）"
      }
    ]
  },
  "y2018-r1-p2-s1": {
    "clauses": [
      "主句：Mr. Koziatek is part of something pioneering",
      "介词短语（后置定语）：of something pioneering（修饰 part）",
      "非谓语（现在分词，形容词化）：pioneering（修饰 something）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（归属判定）",
        "dir": "flat"
      },
      {
        "chunk": "is part of",
        "gloss": "属于、参与其中（被纳入某项事业）",
        "dir": "in"
      },
      {
        "chunk": "pioneering",
        "gloss": "开创新路（把新东西推出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "of",
        "judge": "钉范围：限定是“哪件事”的一部分，不是全部"
      }
    ],
    "reading": "科齐亚泰克 参与 一项开创性事业，方向正（作者肯定其开创意义）",
    "predict": "若出题，正确项必是“他所做的事具有开创性”方向",
    "gist10": "他从事开创性事业",
    "traps": [
      {
        "type": "无中生有",
        "text": "他是这项事业的发起人和领导者",
        "by": "is part of（只是其中一部分，未提发起）"
      },
      {
        "type": "字面含义",
        "text": "他只是被拿来做某种试验",
        "by": "pioneering（开创性的，不是试验性的）"
      },
      {
        "type": "答非所问",
        "text": "他所在学校的升学率领先",
        "by": "something pioneering（讲事业性质，未提升学）"
      }
    ]
  },
  "y2018-r1-p2-s2": {
    "clauses": [
      "主句：He is a teacher",
      "定语从句：where learning is not something … but practical",
      "介词短语（后置定语）：at a New Hampshire high school / of books and tests and mechanical memorization",
      "介词短语（关系词）：where = in which（修饰 high school）"
    ],
    "verbs": [
      {
        "chunk": "is a teacher",
        "gloss": "是教师（身份判定）",
        "dir": "flat"
      },
      {
        "chunk": "is not … but",
        "gloss": "不是……而是（否定前者、肯定后者）",
        "dir": "flat"
      },
      {
        "chunk": "learning",
        "gloss": "学习（把知识往内吸收）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：书本考试被否掉，重心落在 practical"
      },
      {
        "word": "where",
        "judge": "钉范围：把判断限定在这所学校的教学上"
      }
    ],
    "reading": "这所学校 把 学习 定义为动手实践而非书本应试，方向反（对书本式学习的反拨）",
    "predict": "若出题，正确项必是“该校重实践、轻死记硬背”方向",
    "gist10": "该校学习重实践",
    "traps": [
      {
        "type": "偷换概念",
        "text": "该校取消了书本和考试",
        "by": "is not something of books and tests（只是不以此为全部，未说取消）"
      },
      {
        "type": "无中生有",
        "text": "该校学生的考试成绩普遍很差",
        "by": "practical（只讲教学取向，未提成绩）"
      },
      {
        "type": "正反颠倒",
        "text": "该校学习仍以机械记忆为主",
        "by": "but practical（but 后才是重点）"
      }
    ]
  },
  "y2018-r1-p2-s3": {
    "clauses": [
      "主句：When did it become accepted wisdom",
      "主语从句：that students should be able to name … but be utterly overwhelmed …",
      "非谓语（不定式）：to name / (to) be utterly overwhelmed（作 be able to 的补足）",
      "介词短语：of the United States / by a broken bike chain"
    ],
    "verbs": [
      {
        "chunk": "did become",
        "gloss": "变成（状态转变）",
        "dir": "flat"
      },
      {
        "chunk": "should be able to name",
        "gloss": "应该能说出（报出名字）",
        "dir": "out"
      },
      {
        "chunk": "be utterly overwhelmed",
        "gloss": "被彻底压垮、束手无策",
        "dir": "in"
      },
      {
        "chunk": "become accepted",
        "gloss": "被普遍接受（观念被收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "When",
        "judge": "钉范围：追问的是一个时间点，不是原因"
      },
      {
        "word": "but",
        "judge": "取前舍后：荒诞感落在后半“被车链难住”上"
      }
    ],
    "reading": "学生 会背总统名字 却 被 断车链 难住，方向反（能力结构错位）",
    "predict": "若出题，正确项必是“学生会背书却不会动手”方向",
    "gist10": "会背总统不会修车",
    "traps": [
      {
        "type": "字面含义",
        "text": "学生们正在研究美国历任总统",
        "by": "name the 13th president（只是能说出名字）"
      },
      {
        "type": "正反颠倒",
        "text": "作者认为学生应当多背这类总统知识",
        "by": "but be utterly overwhelmed（but 后才是讽刺重点）"
      },
      {
        "type": "答非所问",
        "text": "自行车链为什么会断",
        "by": "broken bike chain（只是举例，问题在能力反差）"
      }
    ]
  },
  "y2018-r1-p3-s1": {
    "clauses": [
      "主句：there is learning in just about everything",
      "状语从句：As Koziatek knows",
      "介词短语（后置定语）：in just about everything"
    ],
    "verbs": [
      {
        "chunk": "knows",
        "gloss": "认识到、知道（判断）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "存在（there be 存在判定）",
        "dir": "flat"
      },
      {
        "chunk": "learning",
        "gloss": "学习（把东西吸收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "As",
        "judge": "比较基准：以科齐亚泰克的认知作为判断基准"
      },
      {
        "word": "just about",
        "judge": "钉范围：几乎一切，但不是字面上的全部"
      }
    ],
    "reading": "科齐亚泰克 认为 万事之中皆有学习，方向正（肯定学习的广泛性）",
    "predict": "若出题，正确项必是“学习不限于课堂与书本”方向",
    "gist10": "万事皆可学",
    "traps": [
      {
        "type": "以偏概全",
        "text": "所有事物都应该被开成一门课",
        "by": "just about everything（只是“蕴含学习”，不等于该开课）"
      },
      {
        "type": "过度推断",
        "text": "科齐亚泰克主张取消课堂教学",
        "by": "there is learning in everything（未否定课堂）"
      },
      {
        "type": "偷换概念",
        "text": "学习只发生在动手操作的场合",
        "by": "everything（范围包含动手，也包含其他）"
      }
    ]
  },
  "y2018-r1-p3-s2": {
    "clauses": [
      "主句：Nothing is necessarily gained",
      "介词短语（方式状语）：by forcing students to learn geometry",
      "非谓语（动名词）：forcing students to learn geometry",
      "非谓语（不定式）：to learn geometry（宾补）",
      "非谓语（过去分词）：stuck with generations of discarded chewing gum（修饰 desk）"
    ],
    "verbs": [
      {
        "chunk": "is gained",
        "gloss": "被获得、学到（收益收进来）",
        "dir": "in"
      },
      {
        "chunk": "forcing",
        "gloss": "强迫（把要求压给学生）",
        "dir": "out"
      },
      {
        "chunk": "to learn",
        "gloss": "学习（往内吸收）",
        "dir": "in"
      },
      {
        "chunk": "stuck with",
        "gloss": "粘满（被动状态描述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "by",
        "judge": "钉范围：限定“靠这种逼迫方式”来判断得失"
      },
      {
        "word": "necessarily",
        "judge": "钉范围：削弱绝对性，只说不必然"
      }
    ],
    "reading": "强迫 学生 在脏课桌上学几何，方向反（作者否定这种强制路径的有效性）",
    "predict": "若出题，正确项必是“强制式学几何未必有收获”方向",
    "gist10": "逼着学几何未必有用",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为在教室里学几何毫无价值",
        "by": "necessarily（只是未必，不是全盘否定几何）"
      },
      {
        "type": "以偏概全",
        "text": "所有几何课都被证明无效",
        "by": "at a graffitied desk（限定的是这种情境与方式）"
      },
      {
        "type": "字面含义",
        "text": "口香糖残渣危害了学生健康",
        "by": "stuck with … chewing gum（只在写课桌陈旧，非健康议题）"
      }
    ]
  },
  "y2018-r1-p3-s3": {
    "clauses": [
      "主句：They can also learn geometry",
      "介词短语（方式状语）：by assembling a bicycle",
      "非谓语（动名词）：assembling（作介词 by 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "can",
        "gloss": "能够（能力判定）",
        "dir": "flat"
      },
      {
        "chunk": "learn",
        "gloss": "学会（往内吸收）",
        "dir": "in"
      },
      {
        "chunk": "assembling",
        "gloss": "组装（把零件拼合收拢）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在否定旧方法后再加一条可行路径"
      },
      {
        "word": "by",
        "judge": "钉范围：限定学几何的具体手段"
      }
    ],
    "reading": "学生 通过 组装自行车 学几何，方向正（肯定动手路径可行）",
    "predict": "若出题，正确项必是“动手实践也能学到几何”方向",
    "gist10": "装车也能学几何",
    "traps": [
      {
        "type": "无中生有",
        "text": "组装自行车比上几何课更有效",
        "by": "can also learn（只说可行，未比较优劣）"
      },
      {
        "type": "偷换概念",
        "text": "学校取消了数学课",
        "by": "also（是补充途径，不是替代课程）"
      },
      {
        "type": "过度推断",
        "text": "所有几何知识都能靠装车掌握",
        "by": "learn geometry（未限定为全部知识点）"
      }
    ]
  },
  "y2018-r1-p4-s1": {
    "clauses": [
      "主句：he has found a kind of insidious prejudice",
      "介词短语（后置定语）：of insidious prejudice（修饰 a kind）",
      "时态标记：has found（现在完成时，强调发现已成立）"
    ],
    "verbs": [
      {
        "chunk": "has",
        "gloss": "已经（完成体助动词，强调发现已存在）",
        "dir": "flat"
      },
      {
        "chunk": "found",
        "gloss": "发现、揭示出（把隐藏的东西翻出来）",
        "dir": "out"
      },
      {
        "chunk": "has found a kind of insidious prejudice",
        "gloss": "指认出一种隐蔽偏见的存在",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前面的肯定被压下，重心落在“偏见”上"
      },
      {
        "word": "also",
        "judge": "递进：在已有发现之外再加一层"
      }
    ],
    "reading": "科齐亚泰克 揭示 一种隐蔽偏见 的存在，方向反（发现的是负面现象）",
    "predict": "若出题，正确项必是“存在一种不易察觉却有害的偏见”方向",
    "gist10": "他发现隐蔽偏见",
    "traps": [
      {
        "type": "字面含义",
        "text": "他发现了一种来自内部的偏见",
        "by": "insidious（是隐蔽为害，不是“内部”）"
      },
      {
        "type": "以偏概全",
        "text": "所有人都抱有这种偏见",
        "by": "a kind of prejudice（只说存在一种，未量化范围）"
      },
      {
        "type": "过度推断",
        "text": "这种偏见已经被消除",
        "by": "has found（现在完成时，说明它仍然存在）"
      }
    ]
  },
  "y2018-r1-p4-s2": {
    "clauses": [
      "主句：Working with your hands is seen as a mark of inferiority",
      "非谓语（动名词）：Working with your hands（作主语）",
      "介词短语：with your hands（方式）/ of inferiority（后置定语）/ as almost a mark（主语补足语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（被动语态助动词）",
        "dir": "flat"
      },
      {
        "chunk": "is seen as",
        "gloss": "被视为（外部评价）",
        "dir": "flat"
      },
      {
        "chunk": "working with your hands",
        "gloss": "动手劳作（向外施力做事）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：限定“被当作什么”来看待"
      },
      {
        "word": "almost",
        "judge": "钉范围：把程度收窄到“几乎”，不是完全等同"
      }
    ],
    "reading": "社会 把 动手劳动 看成低人一等的标记，方向反（贬低动手能力）",
    "predict": "若出题，正确项必是“动手工作遭贬低”方向",
    "gist10": "动手被视为低人一等",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "社会高度认可动手能力",
        "by": "a mark of inferiority（是低人一等的标记）"
      },
      {
        "type": "偷换概念",
        "text": "动手的人收入更低",
        "by": "a mark of inferiority（讲的是评价标签，不是收入）"
      },
      {
        "type": "无中生有",
        "text": "只有蓝领工人才动手干活",
        "by": "working with your hands（未限定职业范围）"
      }
    ]
  },
  "y2018-r1-p4-s3": {
    "clauses": [
      "主句：Schools in the family of vocational education have that stereotype",
      "插入语：he says（引述分句）",
      "同位语从句：that it’s for kids who can’t make it academically",
      "定语从句：who can’t make it academically"
    ],
    "verbs": [
      {
        "chunk": "have",
        "gloss": "抱有、背着（把成见收在身上）",
        "dir": "in"
      },
      {
        "chunk": "is (for kids)",
        "gloss": "是（给谁的）判定",
        "dir": "flat"
      },
      {
        "chunk": "can’t make it",
        "gloss": "做不到、成不了（被筛在外）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "说（引述）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "in the family of",
        "judge": "钉范围：限定是哪一类学校被贴标签"
      },
      {
        "word": "that (同位语)",
        "judge": "钉范围：把标签的具体内容钉住"
      }
    ],
    "reading": "职业学校 被 贴上“收差生”的标签，方向反（负面标签）",
    "predict": "若出题，正确项必是“职教被视为学业失败者的去处”方向",
    "gist10": "职教被贴差生标签",
    "traps": [
      {
        "type": "偷换概念",
        "text": "职业学校的目标就是招收成绩差的学生",
        "by": "stereotype（这是外界的刻板印象，不是办学目标）"
      },
      {
        "type": "正反颠倒",
        "text": "作者本人也认为职教只适合差生",
        "by": "insidious prejudice（上文已定性为有害偏见）"
      },
      {
        "type": "无中生有",
        "text": "职校毕业生就业前景很差",
        "by": "can’t make it academically（只说学业，未提就业）"
      }
    ]
  },
  "y2018-r1-p5-s1": {
    "clauses": [
      "主句：that viewpoint is a logical product",
      "介词短语（状语）：On one hand",
      "介词短语（后置定语）：of America’s evolution"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "is a logical product of",
        "gloss": "是……合乎逻辑的产物（把成因归于后者）",
        "dir": "flat"
      },
      {
        "chunk": "evolution",
        "gloss": "演变（状态随时间变化）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "On one hand",
        "judge": "钉范围：标明这只是两面中的一面，立场尚未给出"
      }
    ],
    "reading": "美国的经济演变 产出 了 这种看法，方向中性（只解释成因，不含褒贬）",
    "predict": "若出题，正确项必是“这种看法有其现实成因”方向",
    "gist10": "看法源于美国演变",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为这种看法毫无根据",
        "by": "a logical product（承认它合乎逻辑地产生）"
      },
      {
        "type": "过度推断",
        "text": "作者完全赞同这种看法",
        "by": "On one hand（只是两面中的一面，下文有转折）"
      },
      {
        "type": "偷换概念",
        "text": "美国演变是由这种看法推动的",
        "by": "product of（演变是因、看法是果，方向不能倒）"
      }
    ]
  },
  "y2018-r1-p5-s2": {
    "clauses": [
      "主句：Manufacturing is not the economic engine",
      "定语从句：that it once was（that 作表语）",
      "时态对比：is（现在）对 once was（过去）"
    ],
    "verbs": [
      {
        "chunk": "is not",
        "gloss": "不再是（否定判定）",
        "dir": "flat"
      },
      {
        "chunk": "was",
        "gloss": "曾经是（过去状态）",
        "dir": "flat"
      },
      {
        "chunk": "is not … that it once was",
        "gloss": "今不如昔（地位下降）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not",
        "judge": "取前舍后：否定“经济引擎”这一身份，重心在否定"
      },
      {
        "word": "once",
        "judge": "比较基准：与过去那个身份相比"
      }
    ],
    "reading": "制造业 失去 经济引擎 的地位，方向中性（陈述地位下降的事实）",
    "predict": "若出题，正确项必是“制造业的带动作用已不如从前”方向",
    "gist10": "制造业不再是引擎",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "制造业仍是美国经济的核心引擎",
        "by": "is not … that it once was（否定现在）"
      },
      {
        "type": "过度推断",
        "text": "制造业已经完全消失",
        "by": "not the economic engine（只是不再是引擎，未说消失）"
      },
      {
        "type": "答非所问",
        "text": "制造业的岗位薪资低于过去",
        "by": "economic engine（讲带动作用，未提薪资）"
      }
    ]
  },
  "y2018-r1-p5-s3": {
    "clauses": [
      "主句：The job security has largely evaporated",
      "定语从句：that the US economy once offered to high school graduates",
      "介词短语：to high school graduates（动作接受者）"
    ],
    "verbs": [
      {
        "chunk": "offered",
        "gloss": "提供、给出（把保障给出去）",
        "dir": "out"
      },
      {
        "chunk": "has",
        "gloss": "已经（完成体助动词）",
        "dir": "flat"
      },
      {
        "chunk": "has evaporated",
        "gloss": "已蒸发、消散（像水汽散掉）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "once",
        "judge": "比较基准：与“曾经提供过”的过去对照"
      },
      {
        "word": "largely",
        "judge": "钉范围：程度上大部分，不是全部"
      }
    ],
    "reading": "美国经济 收回 了 给高中毕业生的工作保障，方向反（保障流失）",
    "predict": "若出题，正确项必是“高中毕业生曾有的岗位保障已大幅消失”方向",
    "gist10": "岗位保障已然消散",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "高中毕业生如今仍能获得稳定的工作保障",
        "by": "has largely evaporated（保障已消散）"
      },
      {
        "type": "过度推断",
        "text": "高中毕业生现在完全找不到工作",
        "by": "largely（大部分消失，不是彻底为零）"
      },
      {
        "type": "偷换概念",
        "text": "美国经济不再需要高中毕业生",
        "by": "job security（消失的是保障，不是需求）"
      }
    ]
  },
  "y2018-r1-p5-s4": {
    "clauses": [
      "主句：More education is the new principle",
      "主语限定：More（限定 education 的数量）",
      "表语判定：the new principle（把某种共识定性为信条）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "is the new principle",
        "gloss": "成了新的信条（被普遍信奉）",
        "dir": "in"
      },
      {
        "chunk": "More (education)",
        "gloss": "追加、加码（越多越好）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "new",
        "judge": "比较基准：与旧信条相比，这是新出现的一条"
      }
    ],
    "reading": "更多教育 被奉为 新信条，方向中性（陈述社会共识，褒贬留给下段）",
    "predict": "若出题，正确项必是“社会已把更多教育当成不容置疑的信条”方向",
    "gist10": "更多教育成为信条",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者在此明确反对多受教育",
        "by": "is the new principle（只是陈述共识，反驳在下一段的 But）"
      },
      {
        "type": "偷换概念",
        "text": "教育的原则是越多越贵",
        "by": "principle（信条、准则，与费用无关）"
      },
      {
        "type": "无中生有",
        "text": "美国政府立法要求人人上大学",
        "by": "the new principle（只是观念层面的信条，未提立法）"
      }
    ]
  },
  "y2018-r1-p5-s5": {
    "clauses": [
      "主句：We want more for our kids",
      "并列分句（省略谓语）：and rightfully so（so 回指前句）",
      "介词短语：for our kids（受益对象）"
    ],
    "verbs": [
      {
        "chunk": "want",
        "gloss": "希望、想要（向内索取）",
        "dir": "in"
      },
      {
        "chunk": "want more for our kids",
        "gloss": "为孩子争取更多（把资源往外给）",
        "dir": "out"
      },
      {
        "chunk": "(is) rightfully so",
        "gloss": "理应如此（省略系动词的评价）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：在主张之后追加对它的正当性评价"
      },
      {
        "word": "so",
        "judge": "钉范围：回指前句整件事，不是因果连词"
      }
    ],
    "reading": "家长 为 孩子 争取更多教育，方向正（作者认可其正当性）",
    "predict": "若出题，正确项必是“家长要求更多教育是正当的”方向",
    "gist10": "为孩子多要多合理",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为家长的这种期望不切实际",
        "by": "rightfully so（明确说理应如此）"
      },
      {
        "type": "字面含义",
        "text": "家长们想要更多的孩子",
        "by": "more（后面省略的是 education，不是 kids）"
      },
      {
        "type": "答非所问",
        "text": "家长应当如何为孩子选专业",
        "by": "want more（只讲要得更多，未涉选择）"
      }
    ]
  },
  "y2018-r1-p6-s1": {
    "clauses": [
      "主句：the headlong push … misses an important point",
      "破折号插入并列成分：and the subtle devaluing of anything less",
      "冒号后主句：That’s not the only thing",
      "定语从句：the American economy needs（省略关系词）",
      "非谓语（动名词）：devaluing（作插入成分的中心词）"
    ],
    "verbs": [
      {
        "chunk": "push into",
        "gloss": "一哄而上地冲向（把所有人往外推去读学位）",
        "dir": "out"
      },
      {
        "chunk": "devaluing",
        "gloss": "贬低、压价（把非学位路径的价值压下去）",
        "dir": "in"
      },
      {
        "chunk": "misses",
        "gloss": "漏掉、没抓住（判断偏差）",
        "dir": "flat"
      },
      {
        "chunk": "is not",
        "gloss": "不是（否定判定）",
        "dir": "flat"
      },
      {
        "chunk": "needs",
        "gloss": "需要（向内索取）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前面“更多教育”的共识被压下去，重心在此处的反驳"
      },
      {
        "word": "and",
        "judge": "递进：把“贬低”追加为第二个被批评的对象"
      },
      {
        "word": "not the only",
        "judge": "钉范围：不是唯一，留出其他可能，不是“不需要”"
      }
    ],
    "reading": "唯学位冲动 忽略 经济的真实需要，方向反（批评过度推崇高等教育）",
    "predict": "若出题，正确项必是“过度推崇高等教育、忽视其他人才需求”方向",
    "gist10": "唯学位论漏掉真需求",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者主张人人都应当读本科",
        "by": "But … misses an important point（正是要反驳这一主张）"
      },
      {
        "type": "过度推断",
        "text": "美国经济已经不需要大学毕业生",
        "by": "not the only thing（不是唯一，不等于不需要）"
      },
      {
        "type": "偷换概念",
        "text": "学士学位本身毫无价值",
        "by": "opens more doors（下一句先承认它有用）"
      }
    ]
  },
  "y2018-r1-p6-s2": {
    "clauses": [
      "主句：a bachelor’s degree opens more doors",
      "让步标记：Yes（承认前句，立场后移）",
      "省略的比较从句：than (a high school diploma) does（does = opens）"
    ],
    "verbs": [
      {
        "chunk": "opens",
        "gloss": "打开（门）",
        "dir": "out"
      },
      {
        "chunk": "opens more doors",
        "gloss": "多开几扇门＝给出更多机会",
        "dir": "out"
      },
      {
        "chunk": "(does) = opens",
        "gloss": "比较从句中省略的谓语（比无学位者多）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Yes",
        "judge": "让步只取主句：先承认学位有用，真正立场在下一句 But"
      },
      {
        "word": "more",
        "judge": "比较基准：与没有学位的人相比"
      }
    ],
    "reading": "学士学位 为 持有者 打开更多机会，方向正（承认其价值）",
    "predict": "若出题，正确项必是“学位确有价值，但并非唯一”方向",
    "gist10": "学位确能多开门路",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者否认学士学位的价值",
        "by": "Yes … opens more doors（先明确承认）"
      },
      {
        "type": "过度推断",
        "text": "有学位就一定能成功",
        "by": "opens more doors（只是多开几扇门，不保证走进去）"
      },
      {
        "type": "答非所问",
        "text": "学士学位需要读满四年",
        "by": "opens more doors（讲作用，未讲学制）"
      }
    ]
  },
  "y2018-r1-p6-s3": {
    "clauses": [
      "主句：54 percent of the jobs in the country are middle-skill jobs",
      "介词短语：of the jobs（比例基数）/ in the country（地域）",
      "举例短语：such as construction and high-skill manufacturing"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（量化判定）",
        "dir": "flat"
      },
      {
        "chunk": "are middle-skill jobs",
        "gloss": "构成为中等技能岗位",
        "dir": "flat"
      },
      {
        "chunk": "account for 54 percent",
        "gloss": "占去 54%（原文以 are 表达的占比）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：把“学位越多越好”的判断压下去"
      },
      {
        "word": "even now",
        "judge": "钉范围：把时间钉在“即便当下”，强调反差"
      },
      {
        "word": "such as",
        "judge": "钉范围：举例限定，不是穷尽全部岗位"
      }
    ],
    "reading": "中等技能岗位 占 全国岗位的一半以上，方向正（支撑作者的反驳）",
    "predict": "若出题，正确项必是“中等技能岗位仍占多数”方向",
    "gist10": "过半岗位系中等技能",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "中等技能岗位已基本消失",
        "by": "54 percent … are（仍占一半以上）"
      },
      {
        "type": "偷换概念",
        "text": "54% 的工人拥有学士学位",
        "by": "54 percent of the jobs（是岗位占比，不是学历占比）"
      },
      {
        "type": "以偏概全",
        "text": "中等技能岗位只有建筑和制造业",
        "by": "such as（只是举例，不是全部）"
      }
    ]
  },
  "y2018-r1-p6-s4": {
    "clauses": [
      "主句：only 44 percent of workers are adequately trained",
      "介词短语：of workers（比例基数）",
      "被动结构：are trained（受训）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（被动语态助动词）",
        "dir": "flat"
      },
      {
        "chunk": "trained",
        "gloss": "受训（技能被装进来）",
        "dir": "in"
      },
      {
        "chunk": "are adequately trained",
        "gloss": "获得充分培训（供给仍不足）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：岗位多不是结论，人不够才是重点"
      },
      {
        "word": "only",
        "judge": "钉范围：强调比例之低，收窄到 44%"
      }
    ],
    "reading": "劳动者 中仅 44% 接受 充分培训，方向反（供给不足，缺口明显）",
    "predict": "若出题，正确项必是“受训劳动力不足、缺口难填”方向",
    "gist10": "仅四成工人受训",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "美国劳动者普遍受过良好培训",
        "by": "only 44 percent（远不到一半）"
      },
      {
        "type": "偷换概念",
        "text": "44% 的工人拥有大学学历",
        "by": "trained（讲培训，不是学历）"
      },
      {
        "type": "过度推断",
        "text": "剩下 56% 的工人都失业了",
        "by": "not adequately trained（只是培训不足，未说失业）"
      }
    ]
  },
  "y2018-r1-p7-s1": {
    "clauses": [
      "主句：one obvious solution is staring us in the face",
      "定语从句（when）：when the working class has turned the country on its political head",
      "非谓语（过去分词）：frustrated that …（修饰 the working class）",
      "宾语从句：that the opportunity is vanishing",
      "定语从句：that once defined America（修饰 the opportunity）"
    ],
    "verbs": [
      {
        "chunk": "has turned … on its political head",
        "gloss": "把这个国家的政治彻底掀翻",
        "dir": "out"
      },
      {
        "chunk": "frustrated",
        "gloss": "感到受挫、沮丧（被压住）",
        "dir": "in"
      },
      {
        "chunk": "is vanishing",
        "gloss": "正在消失、散去",
        "dir": "out"
      },
      {
        "chunk": "is staring us in the face",
        "gloss": "就摆在眼前（显而易见）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "In other words",
        "judge": "钉范围：把前文数据换成更直白的说法，不引入新信息"
      },
      {
        "word": "at a time when",
        "judge": "钉范围：把结论限定在这一特定时期"
      }
    ],
    "reading": "工人阶级 掀翻 政治格局 而 解决方案 摆在眼前，方向正（指出出路确实存在）",
    "predict": "若出题，正确项必是“解决办法其实显而易见”方向",
    "gist10": "出路其实就在眼前",
    "traps": [
      {
        "type": "字面含义",
        "text": "解决方案正盯着我们的脸看",
        "by": "is staring us in the face（习语，意为显而易见）"
      },
      {
        "type": "偷换概念",
        "text": "工人阶级已经找到了解决办法",
        "by": "has turned … / frustrated（只讲掀翻与沮丧，未讲找到）"
      },
      {
        "type": "过度推断",
        "text": "这个办法一定能立刻奏效",
        "by": "one obvious solution（只说明显，未说必成）"
      }
    ]
  },
  "y2018-r1-p7-s2": {
    "clauses": [
      "分句一：There is a gap in working-class jobs",
      "分句二：the workers aren’t equipped to do them",
      "定语从句：who need those jobs most",
      "非谓语（不定式）：to do them（与 equipped 搭配）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "存在（there be 存在判定）",
        "dir": "flat"
      },
      {
        "chunk": "need",
        "gloss": "需要（向内索取）",
        "dir": "in"
      },
      {
        "chunk": "aren’t equipped",
        "gloss": "没有被装备好（技能没装进去）",
        "dir": "in"
      },
      {
        "chunk": "to do",
        "gloss": "去做（向外施为）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：缺口不是结论，重心落在“人不胜任”"
      },
      {
        "word": "most",
        "judge": "钉范围：限定是“最需要”的那一批人"
      }
    ],
    "reading": "岗位缺口 与 劳动者能力 对不上，方向反（需求与供给脱节）",
    "predict": "若出题，正确项必是“缺口大但劳动者缺乏技能”方向",
    "gist10": "缺口在人却不胜任",
    "traps": [
      {
        "type": "字面含义",
        "text": "工人没有配备必要的设备",
        "by": "equipped to do them（是能力，不是设备）"
      },
      {
        "type": "正反颠倒",
        "text": "最需要岗位的人恰恰最有能力",
        "by": "aren’t equipped（正相反）"
      },
      {
        "type": "偷换概念",
        "text": "所有工人都没有能力胜任",
        "by": "the workers who need those jobs most（限定为最需要的那批）"
      }
    ]
  },
  "y2018-r1-p7-s3": {
    "clauses": [
      "主句：Koziatek’s Manchester School of Technology High School is trying",
      "非谓语（不定式）：to fill that gap（作 trying 的宾语）",
      "指代：that gap（回指上句缺口）"
    ],
    "verbs": [
      {
        "chunk": "is trying",
        "gloss": "正在试图（努力，结果未定）",
        "dir": "flat"
      },
      {
        "chunk": "to fill",
        "gloss": "填补（把缺口补进来）",
        "dir": "in"
      },
      {
        "chunk": "fill that gap",
        "gloss": "补齐岗位缺口",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：回指上句那个具体缺口，不是泛指"
      }
    ],
    "reading": "这所学校 试图 填补 岗位缺口，方向正（主动补位，作者肯定）",
    "predict": "若出题，正确项必是“该校在补岗位缺口”方向",
    "gist10": "学校试图填缺口",
    "traps": [
      {
        "type": "过度推断",
        "text": "该校已经成功填补了岗位缺口",
        "by": "is trying to（只是试图，未说成功）"
      },
      {
        "type": "偷换概念",
        "text": "该校专门培养制造业工程师",
        "by": "fill that gap（目标是补缺口，未限定具体职业）"
      },
      {
        "type": "答非所问",
        "text": "该校的建校历史有多久",
        "by": "is trying to fill（讲当下作为，未涉校史）"
      }
    ]
  },
  "y2018-r1-p8-s1": {
    "clauses": [
      "主句：Koziatek’s school is a wake-up call",
      "所有格限定：Koziatek’s（限定学校归属）",
      "表语判定：a wake-up call（把学校定性为警钟）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "is a wake-up call",
        "gloss": "是一记警钟（起警示样板作用）",
        "dir": "flat"
      },
      {
        "chunk": "call",
        "gloss": "呼唤、召唤（call 的名词化，向外发出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Koziatek’s (所有格)",
        "judge": "钉范围：限定是哪一所学校被这样评价"
      }
    ],
    "reading": "这所学校 起到 警钟 的作用，方向正（作者肯定其示范意义）",
    "predict": "若出题，正确项必是“作者对该校持支持态度”方向（25 题 A）",
    "gist10": "这所学校是一记警钟",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者批评这所学校的做法",
        "by": "a wake-up call（是正面定性）"
      },
      {
        "type": "字面含义",
        "text": "这所学校负责给学生打叫醒电话",
        "by": "wake-up call（习语，意为警示）"
      },
      {
        "type": "无中生有",
        "text": "这所学校的模式已被全国推广",
        "by": "is a wake-up call（只是提醒，未说已推广）"
      }
    ]
  },
  "y2018-r1-p8-s2": {
    "clauses": [
      "状语从句：When education becomes one-size-fits-all",
      "主句：it risks overlooking a nation’s diversity of gifts",
      "非谓语（动名词）：overlooking a nation’s diversity of gifts（作 risks 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "becomes",
        "gloss": "变成（状态变化）",
        "dir": "flat"
      },
      {
        "chunk": "risks",
        "gloss": "招致……的风险（把风险收进来）",
        "dir": "in"
      },
      {
        "chunk": "overlooking",
        "gloss": "忽视（把多样性挡在视野之外）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "When",
        "judge": "钉范围：把风险限定在“教育一刀切”这个前提之下"
      }
    ],
    "reading": "一刀切的教育 忽视 人才多样性，方向反（批评同质化）",
    "predict": "若出题，正确项必是“教育应尊重才能差异、避免一刀切”方向",
    "gist10": "一刀切会埋没人才",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者主张教育应采用统一标准",
        "by": "risks overlooking a nation’s diversity of gifts（正相反）"
      },
      {
        "type": "过度推断",
        "text": "一刀切的教育必然毁掉所有学生",
        "by": "risks（只是有风险，不是必然）"
      },
      {
        "type": "答非所问",
        "text": "美国学生的才能不如从前",
        "by": "diversity of gifts（讲多样性被忽视，未比较高下）"
      }
    ]
  }
};

window.KAOYAN_VERB_2018.reading2 = {
  "y2018-r2-p1-s1": {
    "clauses": [
      "让步状语从句：While fossil fuels—coal, oil, gas—still generate roughly 85 percent of the world’s energy supply",
      "主句：it’s clearer than ever",
      "主语从句（that 引导，it 为形式主语）：that the future belongs to renewable sources such as wind and solar"
    ],
    "verbs": [
      {
        "chunk": "generate",
        "gloss": "产生（把能源送出来）",
        "dir": "out"
      },
      {
        "chunk": "is clearer",
        "gloss": "更清楚（判断，不带动作）",
        "dir": "flat"
      },
      {
        "chunk": "belongs to",
        "gloss": "归属于（把未来划归清洁能源）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：化石燃料仍占85%只是让路，真正立场是“未来属于可再生能源”"
      },
      {
        "word": "than ever",
        "judge": "比较基准：与过去任何时刻比，强调确定性的上升"
      }
    ],
    "reading": "化石燃料 仍 占 85% 供应，但 未来 归 可再生能源，方向往内收（把未来划给清洁能源），作者态度偏正",
    "predict": "若出题，正确项必是“可再生能源才是未来方向、趋势已定”方向",
    "gist10": "未来属于可再生能源",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "化石燃料已被可再生能源取代",
        "by": "still generate roughly 85 percent"
      },
      {
        "type": "以偏概全",
        "text": "可再生能源已在全球全面替代化石能源",
        "by": "the future belongs to（讲的是未来归属，不是现在）"
      },
      {
        "type": "偷换概念",
        "text": "风能与太阳能是唯一可行的替代能源",
        "by": "such as wind and solar（只是举例，不排除其他）"
      }
    ]
  },
  "y2018-r2-p1-s2": {
    "clauses": [
      "主句：The move to renewables is picking up momentum around the world",
      "冒号后并列分句：They now account for more than half of new power sources",
      "非谓语（-ing 定语）：going on line（修饰 new power sources）"
    ],
    "verbs": [
      {
        "chunk": "is picking up",
        "gloss": "增强、提速（势头往上走）",
        "dir": "flat"
      },
      {
        "chunk": "account for",
        "gloss": "占（比例）",
        "dir": "flat"
      },
      {
        "chunk": "going on line",
        "gloss": "并网投运（接入电网）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "around the world",
        "judge": "钉范围：限定势头是全球性的，不是局部现象"
      },
      {
        "word": "now",
        "judge": "钉范围：把数据钉在当下这个时点"
      }
    ],
    "reading": "可再生能源 在 全球新增电源 中 占比过半，方向中性偏正（势头向上）",
    "predict": "若出题，正确项必是“可再生能源扩张加速、新增占比过半”方向",
    "gist10": "可再生能源势头渐强",
    "traps": [
      {
        "type": "偷换概念",
        "text": "可再生能源已占全球能源供应的一半以上",
        "by": "of new power sources（只算新增电源，不是总供应）"
      },
      {
        "type": "过度推断",
        "text": "化石燃料即将被完全淘汰",
        "by": "new power sources（只讲新增部分的构成）"
      },
      {
        "type": "字面含义",
        "text": "可再生能源正在全世界搬运东西",
        "by": "picking up momentum（是“势头增强”，不是搬物）"
      }
    ]
  },
  "y2018-r2-p2-s1": {
    "clauses": [
      "主句：Some growth stems from a commitment",
      "介词短语：by governments and farsighted businesses（说明承诺的发出者）",
      "非谓语（不定式定语）：to fund cleaner energy sources（修饰 commitment）"
    ],
    "verbs": [
      {
        "chunk": "stems from",
        "gloss": "源自（把原因归到某处）",
        "dir": "flat"
      },
      {
        "chunk": "commitment",
        "gloss": "承诺（自我约束、把责任揽下）",
        "dir": "in"
      },
      {
        "chunk": "to fund",
        "gloss": "出资（把资金投出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Some",
        "judge": "钉范围：只说“部分”增长，为别的原因留位"
      },
      {
        "word": "by",
        "judge": "钉范围：限定承诺的发出者是政府与企业"
      }
    ],
    "reading": "政府与远见企业 对 清洁能源 出资，方向往外给（资金流向能源端）",
    "predict": "若出题，正确项必是“部分增长来自政府与企业的投资”方向",
    "gist10": "部分增长靠政企出资",
    "traps": [
      {
        "type": "以偏概全",
        "text": "可再生能源的增长全部来自政府和企业投资",
        "by": "Some growth（只是一部分）"
      },
      {
        "type": "正反颠倒",
        "text": "清洁能源投资拖累了行业增长",
        "by": "stems from（是增长来源，不是拖累）"
      },
      {
        "type": "偷换概念",
        "text": "只有政府在出钱支持清洁能源",
        "by": "governments and farsighted businesses（还有企业）"
      }
    ]
  },
  "y2018-r2-p2-s2": {
    "clauses": [
      "主句：the story is about the plummeting prices of renewables",
      "非谓语（-ing 定语）：plummeting（修饰 prices）",
      "补充说明：especially wind and solar（把范围缩到风能与太阳能）"
    ],
    "verbs": [
      {
        "chunk": "is about",
        "gloss": "讲的是、核心在于（判定）",
        "dir": "flat"
      },
      {
        "chunk": "plummeting",
        "gloss": "暴跌（价格被一路甩下来）",
        "dir": "out"
      },
      {
        "chunk": "is increasingly",
        "gloss": "越来越成为（程度加码）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前句“政企出资”让路，真原因是价格"
      },
      {
        "word": "especially",
        "judge": "钉范围：把对象收窄到风能与太阳能"
      },
      {
        "word": "increasingly",
        "judge": "递进：主因地位随程度加码"
      }
    ],
    "reading": "可再生能源价格 对 增长叙事 起主导，价格向下暴跌，方向往外（价格被甩下来），作者判定价格是主因",
    "predict": "若出题（第26题词义），正确项必是 falling 方向，绝不是 rising",
    "gist10": "主因是价格暴跌",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "plummeting 意为 rising（上涨）",
        "by": "plummeting 与“the story is about”的主因定位：主因是价格往下走"
      },
      {
        "type": "以偏概全",
        "text": "包括水电、生物质在内的所有可再生能源价格都在跌",
        "by": "especially wind and solar（只特别点名这两类）"
      },
      {
        "type": "偷换概念",
        "text": "增长完全来自价格下跌，政企毫无作用",
        "by": "But … the story is about（只挪重心，前句承诺仍成立）"
      }
    ]
  },
  "y2018-r2-p2-s3": {
    "clauses": [
      "主句一：The cost of solar panels has dropped by 80 percent",
      "主句二（省略谓语）：the cost of wind turbines (has dropped) by close to one-third",
      "时间状语：in the past eight years"
    ],
    "verbs": [
      {
        "chunk": "has dropped",
        "gloss": "下降了（成本往下掉）",
        "dir": "out"
      },
      {
        "chunk": "has (dropped)",
        "gloss": "同样下降了（承前省略的谓语）",
        "dir": "out"
      },
      {
        "chunk": "close to",
        "gloss": "接近（幅度将近但未到）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两类成本同向下降，共用同一谓语"
      },
      {
        "word": "in the past eight years",
        "judge": "钉范围：限定为过去八年的累计变化"
      },
      {
        "word": "close to",
        "judge": "钉范围：将近三分之一，不能读成正好三分之一"
      }
    ],
    "reading": "两类设备成本 对 市场报价 大幅下探，方向往外（成本被甩低），支撑“价格是主因”",
    "predict": "若出题，正确项必是“风光成本大幅下降”方向",
    "gist10": "风光成本八年大跌",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "太阳能与风电成本都在上升",
        "by": "has dropped by 80 percent"
      },
      {
        "type": "偷换概念",
        "text": "风电成本降幅超过太阳能",
        "by": "80 percent 与 close to one-third（前者远大于后者）"
      },
      {
        "type": "过度推断",
        "text": "成本已降到接近免费",
        "by": "close to one-third（只说降幅，未说价格归零）"
      }
    ]
  },
  "y2018-r2-p3-s1": {
    "clauses": [
      "主句：renewable energy is already a principal energy source",
      "地点状语：In many parts of the world"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "is a principal source",
        "gloss": "占据主要能源地位（被纳入主流）",
        "dir": "in"
      },
      {
        "chunk": "in many parts of the world",
        "gloss": "铺开到世界许多地区（覆盖外扩）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "In many parts of the world",
        "judge": "钉范围：只说许多地区，不是全球普遍"
      },
      {
        "word": "already",
        "judge": "钉范围：强调时点已到，不是将来"
      }
    ],
    "reading": "可再生能源 在 许多地区 已 占主要地位，方向往内收（被主流接纳），态度中性偏正",
    "predict": "若出题，正确项必是“可再生能源在部分地区已是主力”方向",
    "gist10": "可再生能源多地成主力",
    "traps": [
      {
        "type": "以偏概全",
        "text": "可再生能源在全球所有地区都是主要能源",
        "by": "In many parts of the world"
      },
      {
        "type": "过度推断",
        "text": "可再生能源已完全取代化石燃料",
        "by": "a principal energy source（只是“之一”，未说唯一）"
      },
      {
        "type": "正反颠倒",
        "text": "可再生能源仍属边缘能源",
        "by": "already … principal"
      }
    ]
  },
  "y2018-r2-p3-s2": {
    "clauses": [
      "主句：wind turbines provide enough electricity",
      "非谓语（不定式）：to power 95 percent of homes（结果/程度）",
      "状语：In Scotland, for example"
    ],
    "verbs": [
      {
        "chunk": "provide",
        "gloss": "提供电力（往外送）",
        "dir": "out"
      },
      {
        "chunk": "to power",
        "gloss": "为……供电（把电输进去）",
        "dir": "in"
      },
      {
        "chunk": "provide enough",
        "gloss": "供量充足（足以覆盖95%）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "for example",
        "judge": "钉范围：把上句的普遍判断落到苏格兰这一个例证"
      },
      {
        "word": "95 percent",
        "judge": "钉范围：不是全部家庭，而是95%"
      }
    ],
    "reading": "风电 对 苏格兰家庭 供电，方向往外给（电力送出），例证可再生能源已成主力",
    "predict": "若出题，正确项必是“风电可满足绝大部分家庭用电”方向",
    "gist10": "风电供九成五家庭",
    "traps": [
      {
        "type": "以偏概全",
        "text": "苏格兰全部家庭都用风电",
        "by": "95 percent of homes"
      },
      {
        "type": "偷换概念",
        "text": "风电提供了苏格兰95%的能源",
        "by": "electricity（只指电力，不是全部能源）"
      },
      {
        "type": "字面含义",
        "text": "风力发电机为家庭提供动力设备",
        "by": "power 是动词“供电”，不是名词"
      }
    ]
  },
  "y2018-r2-p3-s3": {
    "clauses": [
      "让步状语从句：While the rest of the world takes the lead",
      "主句：the United States is also seeing a remarkable shift",
      "同位语：notably China and Europe（说明领先者的代表）"
    ],
    "verbs": [
      {
        "chunk": "takes the lead",
        "gloss": "领跑在前（把身位推到前面）",
        "dir": "out"
      },
      {
        "chunk": "is seeing",
        "gloss": "正在经历（见证）",
        "dir": "flat"
      },
      {
        "chunk": "shift",
        "gloss": "转向（格局向清洁能源挪移）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：他国领先只是让路，重点是美国也在变"
      },
      {
        "word": "notably",
        "judge": "钉范围：把“其他地区”具体到中欧两个代表"
      },
      {
        "word": "also",
        "judge": "递进：美国与他国同向，只是位次不同"
      }
    ],
    "reading": "美国 对 能源格局 也在发生转变，方向往内收（把可再生能源纳入），态度中性偏正",
    "predict": "若出题（第27题），正确项必是“美国可再生能源也在显著推进”方向",
    "gist10": "美国也在显著转变",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "美国在可再生能源上毫无进展",
        "by": "is also seeing a remarkable shift"
      },
      {
        "type": "偷换概念",
        "text": "美国已领先中国和欧洲",
        "by": "While the rest of the world takes the lead"
      },
      {
        "type": "答非所问",
        "text": "美国转变的原因是政策扶持",
        "by": "句中只给 also 与 remarkable shift，未给原因"
      }
    ]
  },
  "y2018-r2-p3-s4": {
    "clauses": [
      "主句：wind and solar power accounted for more than 10 percent of the power",
      "非谓语（过去分词定语）：generated in the US（修饰 the power）",
      "引述倒装：reported the US Energy Information Administration"
    ],
    "verbs": [
      {
        "chunk": "accounted for",
        "gloss": "占（比例）",
        "dir": "flat"
      },
      {
        "chunk": "generated",
        "gloss": "发出（电力产出）",
        "dir": "out"
      },
      {
        "chunk": "reported",
        "gloss": "报告（把数据公布出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "for the first time",
        "judge": "钉范围：强调首次，不能读成常态"
      },
      {
        "word": "more than",
        "judge": "钉范围：以10%为下限，措辞留余量"
      },
      {
        "word": "in the US",
        "judge": "钉范围：限定为美国境内的发电量"
      }
    ],
    "reading": "风光发电 对 美国总发电量 占比首破10%，方向往外（电力被产出并统计出来），作者以数据支持“转变”",
    "predict": "若出题，正确项必是“风光发电占比创新高”方向",
    "gist10": "风光发电首破一成",
    "traps": [
      {
        "type": "偷换概念",
        "text": "风光占美国能源消费总量的10%以上",
        "by": "of the power generated（只指发电量，不是全部能源）"
      },
      {
        "type": "过度推断",
        "text": "风光已成为美国第一大电源",
        "by": "more than 10 percent（刚过一成，远非第一）"
      },
      {
        "type": "正反颠倒",
        "text": "这是美国风光占比第二次突破10%",
        "by": "for the first time"
      }
    ]
  },
  "y2018-r2-p4-s1": {
    "clauses": [
      "主句：President Trump has underlined fossil fuels",
      "介词短语（宾补）：as the path to economic growth",
      "补充说明：especially coal"
    ],
    "verbs": [
      {
        "chunk": "has underlined",
        "gloss": "强调、力挺（把化石燃料推上前台）",
        "dir": "out"
      },
      {
        "chunk": "as the path",
        "gloss": "定性为路径（把位置钉住）",
        "dir": "in"
      },
      {
        "chunk": "underlined … as",
        "gloss": "把化石燃料与增长绑定",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "especially",
        "judge": "钉范围：把化石燃料收窄到煤"
      },
      {
        "word": "as",
        "judge": "钉范围：限定他给出的定位是“增长路径”，不是原因"
      }
    ],
    "reading": "特朗普 对 化石燃料 力挺并定性，方向往外（把化石燃料推上台面），与全文趋势相反",
    "predict": "若出题，正确项必是“特朗普支持化石燃料、视其为增长路径”方向",
    "gist10": "特朗普力挺化石燃料",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "特朗普主张以可再生能源推动增长",
        "by": "fossil fuels—especially coal"
      },
      {
        "type": "偷换概念",
        "text": "特朗普认为煤炭是唯一的经济增长路径",
        "by": "fossil fuels（煤只是被特别强调的一项）"
      },
      {
        "type": "字面含义",
        "text": "特朗普在文件上给化石燃料画了下划线",
        "by": "underline 在此为“强调”"
      }
    ]
  },
  "y2018-r2-p4-s2": {
    "clauses": [
      "主句：he dismissed wind power",
      "介词短语（宾补）：as an unreliable energy source",
      "状语：In a recent speech in Iowa"
    ],
    "verbs": [
      {
        "chunk": "dismissed",
        "gloss": "否定、斥退（推出门外）",
        "dir": "out"
      },
      {
        "chunk": "dismissed … as",
        "gloss": "贬为（定性否定）",
        "dir": "out"
      },
      {
        "chunk": "as an unreliable source",
        "gloss": "被贴上“不可靠”标签",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：限定他给风能贴的标签，不是原因"
      },
      {
        "word": "recent",
        "judge": "钉范围：只就最近一次演讲，不推及全部场合"
      }
    ],
    "reading": "特朗普 对 风能 公开否定，方向往外（把风能排除出可靠能源之列），态度负面",
    "predict": "若出题，正确项必是“特朗普贬低风能、认为其不可靠”方向",
    "gist10": "特朗普斥风能不可靠",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "特朗普在演讲中称赞风能可靠",
        "by": "dismissed … as unreliable"
      },
      {
        "type": "无中生有",
        "text": "特朗普在艾奥瓦宣布了新的能源补贴",
        "by": "只有 speech 与 dismissed，无政策内容"
      },
      {
        "type": "偷换概念",
        "text": "特朗普否定的是全部可再生能源",
        "by": "wind power（只否定风能）"
      }
    ]
  },
  "y2018-r2-p4-s3": {
    "clauses": [
      "主句：that message did not play well with many in Iowa",
      "定语从句一：where wind turbines dot the fields and provide 36 percent of the state’s electricity generation",
      "定语从句二：where tech giants like Microsoft are being attracted by the availability of clean energy",
      "非谓语（不定式）：to power their data centers（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "did not play well",
        "gloss": "不受欢迎、行不通（被顶回去）",
        "dir": "out"
      },
      {
        "chunk": "dot",
        "gloss": "遍布、点缀（铺开）",
        "dir": "out"
      },
      {
        "chunk": "provide",
        "gloss": "提供（占36%发电）",
        "dir": "out"
      },
      {
        "chunk": "are being attracted",
        "gloss": "正被吸引（被拉进来）",
        "dir": "in"
      },
      {
        "chunk": "to power",
        "gloss": "为……供电（把电输进去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：特朗普的说法让路，艾奥瓦的实况才是重点"
      },
      {
        "word": "and",
        "judge": "并列：两个 where 从句地位相同"
      },
      {
        "word": "like",
        "judge": "钉范围：以微软为例，不是全部科技公司"
      }
    ],
    "reading": "艾奥瓦风电 对 特朗普的说法 形成反驳，方向往外（风电铺开、电力外供），作者态度正",
    "predict": "若出题（第28题），正确项必是“风能在艾奥瓦被广泛使用、科技巨头投资清洁能源”方向",
    "gist10": "艾奥瓦风电反驳特朗普",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "艾奥瓦人认同特朗普对风能的批评",
        "by": "did not play well with many in Iowa"
      },
      {
        "type": "偷换概念",
        "text": "风电已取代化石燃料成为全州唯一电源",
        "by": "36 percent of the state’s electricity generation"
      },
      {
        "type": "以偏概全",
        "text": "所有科技巨头都已迁往艾奥瓦",
        "by": "tech giants like Microsoft（举例，不是全部）"
      }
    ]
  },
  "y2018-r2-p5-s1": {
    "clauses": [
      "主句：The question has provided a quick put-down for skeptics",
      "引语内容：what happens",
      "时间状语从句：when the wind doesn’t blow or the sun doesn’t shine"
    ],
    "verbs": [
      {
        "chunk": "has provided",
        "gloss": "提供（把话递出去）",
        "dir": "out"
      },
      {
        "chunk": "put-down (put down)",
        "gloss": "压住对方、噎回去",
        "dir": "out"
      },
      {
        "chunk": "doesn’t blow",
        "gloss": "不吹（风停，状态缺失）",
        "dir": "flat"
      },
      {
        "chunk": "doesn’t shine",
        "gloss": "不照（无阳光，状态缺失）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "并列：无风与无光两种情形任一出现即成立"
      },
      {
        "word": "when",
        "judge": "钉范围：限定在极端天气条件下"
      }
    ],
    "reading": "质疑者 用“无风无光怎么办”对 可再生能源 发难，方向往外（把问题甩给支持方），态度负面",
    "predict": "若出题，正确项必是“质疑者以间歇性为由否定可再生能源”方向",
    "gist10": "质疑者拿无风无光发难",
    "traps": [
      {
        "type": "字面含义",
        "text": "这个问题把质疑者放下（安置）了",
        "by": "put-down 是“反驳、噎人一句”"
      },
      {
        "type": "偷换概念",
        "text": "质疑者怀疑的是可再生能源的价格",
        "by": "when the wind doesn’t blow（怀疑的是间歇性、稳定性）"
      },
      {
        "type": "以偏概全",
        "text": "所有人都认为可再生能源不可行",
        "by": "for skeptics（只限质疑者一方）"
      }
    ]
  },
  "y2018-r2-p5-s2": {
    "clauses": [
      "主句：a boost in the storage capacity of batteries is making their ability more likely",
      "非谓语（不定式定语）：to keep power flowing around the clock",
      "复合结构：keep power flowing（keep ＋ 宾语 ＋ -ing）"
    ],
    "verbs": [
      {
        "chunk": "is making",
        "gloss": "使……变得（往前推一把）",
        "dir": "out"
      },
      {
        "chunk": "keep power flowing",
        "gloss": "让电力持续流动（保持输出）",
        "dir": "out"
      },
      {
        "chunk": "to keep",
        "gloss": "维持（把状态留住）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上句质疑让路，储能进步才是重点"
      },
      {
        "word": "around the clock",
        "judge": "钉范围：全天候，不是某个时段"
      }
    ],
    "reading": "电池储能 对 可再生能源的供电能力 加码，方向往外（让电力持续送出），态度转正",
    "predict": "若出题（第29题），正确项必是“持续供电正变得可行”方向",
    "gist10": "储能让全天供电可行",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "储能不足使全天供电更加困难",
        "by": "a boost … is making … more likely"
      },
      {
        "type": "偷换概念",
        "text": "可再生能源的应用提升了电池储能",
        "by": "因果方向是储能 → 供电，不是反过来"
      },
      {
        "type": "过度推断",
        "text": "可再生能源已能完全替代其他电源",
        "by": "more likely（只是更可能，不是已实现）"
      }
    ]
  },
  "y2018-r2-p6-s1": {
    "clauses": [
      "主句：The advance is driven in part by vehicle manufacturers",
      "非谓语（过去分词）：driven（与 is 构成被动谓语）",
      "定语从句：who are placing big bets on battery-powered electric vehicles"
    ],
    "verbs": [
      {
        "chunk": "is driven",
        "gloss": "被推动（动力来自外部推入）",
        "dir": "in"
      },
      {
        "chunk": "are placing big bets on",
        "gloss": "大举押注、投入",
        "dir": "out"
      },
      {
        "chunk": "battery-powered",
        "gloss": "由电池供电（电力输入）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "in part",
        "judge": "钉范围：只说部分推动力，不排除其他因素"
      },
      {
        "word": "who",
        "judge": "钉范围：限定补充说明的对象就是这些制造商"
      }
    ],
    "reading": "车企 对 储能进步 下重注推动，方向往里收（把资金与动力注入电动车），态度正",
    "predict": "若出题，正确项必是“车企投资电动车推动储能进步”方向",
    "gist10": "车企押注电动车助推",
    "traps": [
      {
        "type": "以偏概全",
        "text": "储能进步完全由车企推动",
        "by": "in part（只是一部分原因）"
      },
      {
        "type": "偷换概念",
        "text": "车企在投资燃油车",
        "by": "battery-powered electric vehicles"
      },
      {
        "type": "正反颠倒",
        "text": "车企对电动车持观望态度",
        "by": "placing big bets on"
      }
    ]
  },
  "y2018-r2-p6-s2": {
    "clauses": [
      "让步状语从句：Although electric cars are still a rarity on roads now",
      "主句：this massive investment could change the picture rapidly in coming years"
    ],
    "verbs": [
      {
        "chunk": "are a rarity",
        "gloss": "少见（存在状态）",
        "dir": "flat"
      },
      {
        "chunk": "could change",
        "gloss": "可能改变（推动局面转动）",
        "dir": "flat"
      },
      {
        "chunk": "change the picture",
        "gloss": "改写局面（把旧格局推走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Although",
        "judge": "让步只取主句：现在少见只是让路，重点是投资会改变局面"
      },
      {
        "word": "now",
        "judge": "钉范围：限定“现在”这个时点"
      },
      {
        "word": "in coming years",
        "judge": "钉范围：把判断放到未来几年"
      }
    ],
    "reading": "巨额投资 对 电动车局面 可能施压改变，方向中性偏外（把旧格局推走），态度谨慎乐观",
    "predict": "若出题，正确项必是“投资可能迅速改变电动车稀少的现状”方向",
    "gist10": "投资或改写电动车局面",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "电动车现在已成主流",
        "by": "are still a rarity"
      },
      {
        "type": "过度推断",
        "text": "电动车必将在几年内取代燃油车",
        "by": "could（只是可能）"
      },
      {
        "type": "偷换概念",
        "text": "投资会改变电动车的价格",
        "by": "the picture（指整体局面，不是价格）"
      }
    ]
  },
  "y2018-r2-p7-s1": {
    "clauses": [
      "让步状语从句：While there’s a long way to go",
      "主句：the trend lines for renewables are spiking"
    ],
    "verbs": [
      {
        "chunk": "there’s",
        "gloss": "存在（还有一段路）",
        "dir": "flat"
      },
      {
        "chunk": "go",
        "gloss": "走完（把这段路走完）",
        "dir": "flat"
      },
      {
        "chunk": "are spiking",
        "gloss": "陡然上扬（曲线往上冲）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：路还长只是让路，趋势上扬才是判断"
      },
      {
        "word": "for renewables",
        "judge": "钉范围：限定是可再生能源的趋势线"
      }
    ],
    "reading": "可再生能源 对 趋势线 上冲，方向往外（势头向上推出），作者态度正",
    "predict": "若出题，正确项必是“可再生能源增长强劲但仍需时间”方向",
    "gist10": "趋势上扬但路还长",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "可再生能源趋势线正在走平甚至下滑",
        "by": "are spiking"
      },
      {
        "type": "过度推断",
        "text": "可再生能源已彻底解决问题",
        "by": "a long way to go"
      },
      {
        "type": "字面含义",
        "text": "趋势线被钉上了尖刺",
        "by": "spiking 是图表说法“急剧上升”"
      }
    ]
  },
  "y2018-r2-p7-s2": {
    "clauses": [
      "主句：The pace appears to be speeding up",
      "非谓语（不定式表语）：to be speeding up",
      "非谓语（不定式）：to have a meaningful effect in slowing climate change",
      "动名词：slowing climate change（作 in 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "appears",
        "gloss": "似乎（判断，留有余地）",
        "dir": "flat"
      },
      {
        "chunk": "to be speeding up",
        "gloss": "正在加快（速度往上推）",
        "dir": "out"
      },
      {
        "chunk": "to have an effect",
        "gloss": "产生作用（把影响施加出去）",
        "dir": "out"
      },
      {
        "chunk": "slowing",
        "gloss": "减缓（把速度压下来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "perhaps",
        "judge": "钉范围：只是“或许”，不把及时性说死"
      },
      {
        "word": "just in time",
        "judge": "钉范围：强调时点刚好赶上"
      },
      {
        "word": "in slowing",
        "judge": "钉范围：限定作用发生的方面是减缓气候变化"
      }
    ],
    "reading": "能源转型 对 气候变化 施加影响，方向往外（速度加快、作用外溢），态度谨慎乐观",
    "predict": "若出题，正确项必是“能源转型加快、或可及时减缓气候变化”方向",
    "gist10": "转型加快或可救气候",
    "traps": [
      {
        "type": "过度推断",
        "text": "能源转型已成功遏制气候变化",
        "by": "perhaps / to have a meaningful effect"
      },
      {
        "type": "正反颠倒",
        "text": "能源变化速度正在放慢",
        "by": "speeding up"
      },
      {
        "type": "偷换概念",
        "text": "加快的是气候变化本身的速度",
        "by": "The pace of change in energy sources"
      }
    ]
  },
  "y2018-r2-p7-s3": {
    "clauses": [
      "主语从句：What Washington does—or doesn’t do—to promote alternative energy",
      "主句：… may mean less and less",
      "非谓语（不定式）：to promote alternative energy（目的状语）"
    ],
    "verbs": [
      {
        "chunk": "does",
        "gloss": "做（采取行动）",
        "dir": "out"
      },
      {
        "chunk": "doesn’t do",
        "gloss": "不做（收手、不作为）",
        "dir": "in"
      },
      {
        "chunk": "to promote",
        "gloss": "推广（往外推）",
        "dir": "out"
      },
      {
        "chunk": "may mean less and less",
        "gloss": "越来越不重要（分量被稀释）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "并列：做与不做都算在内，扩大主语范围"
      },
      {
        "word": "less and less",
        "judge": "比较基准：与过去比，影响力递减"
      },
      {
        "word": "at a time of",
        "judge": "钉范围：限定在全球观念转变这一时点"
      }
    ],
    "reading": "华盛顿 对 替代能源 的作为与不作为，影响力被大势稀释，方向中性，态度偏贬",
    "predict": "若出题（第30题），正确项必是“美国政府的支持力度不足、影响越来越小”方向",
    "gist10": "华盛顿影响越来越小",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "华盛顿的政策决定着全球能源走向",
        "by": "may mean less and less"
      },
      {
        "type": "无中生有",
        "text": "华盛顿已立法补贴替代能源",
        "by": "does—or doesn’t do（只说做或不做，未提具体政策）"
      },
      {
        "type": "偷换概念",
        "text": "全球思想转变发生在美国国内",
        "by": "a global shift in thought（是全球范围）"
      }
    ]
  }
};

window.KAOYAN_VERB_2018.reading3 = {
  "y2018-r3-p1-s1": {
    "clauses": [
      "主句：The power and ambition is astonishing",
      "并列分句：Amazon has just announced the purchase of … for $13.5bn",
      "并列分句：but two years ago Facebook paid even more than that",
      "非谓语（不定式）：to acquire the WhatsApp messaging service（目的状语）",
      "定语从句：which doesn’t have any physical product at all"
    ],
    "verbs": [
      {
        "chunk": "is astonishing",
        "gloss": "令人震惊（对实力的判定）",
        "dir": "flat"
      },
      {
        "chunk": "has announced the purchase",
        "gloss": "宣布收购（把资产买进来）",
        "dir": "in"
      },
      {
        "chunk": "paid even more",
        "gloss": "付出更高价（钱往外给）",
        "dir": "out"
      },
      {
        "chunk": "to acquire",
        "gloss": "收购、纳入囊中",
        "dir": "in"
      },
      {
        "chunk": "doesn’t have any physical product",
        "gloss": "没有任何实体产品（空手状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：前句举例亚马逊，重心落在 Facebook 更贵却更虚的对比上"
      },
      {
        "word": "even more than that",
        "judge": "比较基准：以亚马逊的135亿为标尺，突出 Facebook 出价更高"
      },
      {
        "word": "just",
        "judge": "钉范围：把收购限定为刚刚发生，强调势头之猛"
      }
    ],
    "reading": "数字巨头 对 市场资产 挥金收购，方向往里（把标的与用户资源收进自己囊中）",
    "predict": "若出题，正确项必是“巨头斥巨资扩张、势不可挡”方向",
    "gist10": "巨头斥巨资疯狂收购",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "WhatsApp 拥有大量实体资产，所以卖得贵",
        "by": "doesn’t have any physical product at all"
      },
      {
        "type": "偷换概念",
        "text": "亚马逊收购的是 WhatsApp",
        "by": "the purchase of the upmarket grocery chain Whole Foods"
      },
      {
        "type": "过度推断",
        "text": "巨头已经垄断了整个数字经济",
        "by": "power and ambition … is astonishing（只说实力惊人，未说垄断）"
      }
    ]
  },
  "y2018-r3-p1-s2": {
    "clauses": [
      "主语从句：What WhatsApp offered Facebook（作全句主语）",
      "主句：What … was an intricate and finely detailed web",
      "非谓语（过去分词作形容词）：finely detailed（修饰 web）"
    ],
    "verbs": [
      {
        "chunk": "offered Facebook",
        "gloss": "交给 Facebook（把关系网交出去）",
        "dir": "out"
      },
      {
        "chunk": "was",
        "gloss": "是（判定实质）",
        "dir": "flat"
      },
      {
        "chunk": "finely detailed",
        "gloss": "精细到每条细节（被一条条记录收紧）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：intricate 与 finely detailed 同级修饰 web，friendships 与 social lives 也是并列"
      }
    ],
    "reading": "WhatsApp 对 Facebook 交出 用户关系网，方向往外（把用户社交数据整包让渡）",
    "predict": "若出题，正确项必是“收购真正图的是用户信息”方向",
    "gist10": "买到的是用户关系网",
    "traps": [
      {
        "type": "偷换概念",
        "text": "WhatsApp 卖的是它精巧的通讯软件",
        "by": "web of its users’ friendships and social lives"
      },
      {
        "type": "无中生有",
        "text": "WhatsApp 的产品设计非常精细",
        "by": "finely detailed 修饰的是 web（关系网），不是产品"
      },
      {
        "type": "字面含义",
        "text": "WhatsApp 织了一张蜘蛛网",
        "by": "web of … friendships（比喻关系网）"
      }
    ]
  },
  "y2018-r3-p2-s1": {
    "clauses": [
      "主句一：Facebook promised the European commission then",
      "宾语从句：that it would not link phone numbers to Facebook identities",
      "主句二：but it broke the promise",
      "时间状语从句：almost as soon as the deal went through"
    ],
    "verbs": [
      {
        "chunk": "promised",
        "gloss": "承诺（把保证交出去）",
        "dir": "out"
      },
      {
        "chunk": "would not link … to",
        "gloss": "承诺不把电话号码接入身份",
        "dir": "in"
      },
      {
        "chunk": "broke the promise",
        "gloss": "违背承诺（把先前的保证甩掉）",
        "dir": "out"
      },
      {
        "chunk": "went through",
        "gloss": "（交易）完成、获批通过",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：承诺只是铺垫，重心在“违背承诺”这一事实"
      },
      {
        "word": "almost as soon as",
        "judge": "钉范围：把违背的时间钉在交易完成的那一刻"
      },
      {
        "word": "then",
        "judge": "钉范围：限定承诺发生在“当时”，与两年后的行为区分"
      }
    ],
    "reading": "Facebook 对 欧盟委员会 先承诺后失信，方向反（承诺往里约束，行为往外违背）",
    "predict": "若出题，正确项必是“Facebook 违背承诺、把号码与身份关联”方向",
    "gist10": "承诺不关联转身就违背",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Facebook 一直遵守不关联号码的承诺",
        "by": "broke the promise"
      },
      {
        "type": "偷换概念",
        "text": "Facebook 欺骗的是普通用户",
        "by": "the European commission（承诺对象是监管机构）"
      },
      {
        "type": "过度推断",
        "text": "因为违背承诺，这笔交易被叫停",
        "by": "the deal went through（交易已完成，句中无叫停）"
      }
    ]
  },
  "y2018-r3-p2-s2": {
    "clauses": [
      "让步状语（介词短语）：Even without knowing …",
      "宾语从句：what was in the messages",
      "主句：the knowledge was enormously revealing and still could be",
      "宾语从句（介词 of 后）：who sent them and to whom"
    ],
    "verbs": [
      {
        "chunk": "without knowing",
        "gloss": "不知道（内容未收进来）",
        "dir": "in"
      },
      {
        "chunk": "was enormously revealing",
        "gloss": "极具揭示性（把关系抖出来）",
        "dir": "out"
      },
      {
        "chunk": "was",
        "gloss": "是（判定性质）",
        "dir": "flat"
      },
      {
        "chunk": "could be",
        "gloss": "依然可能是（留有余地）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Even",
        "judge": "让步只取主句：即便不知内容，主句“已足够有揭示性”才是立场"
      },
      {
        "word": "still",
        "judge": "递进：不只是当时，现在依旧如此"
      },
      {
        "word": "without",
        "judge": "钉范围：把结论限定在“不看内容”这个前提下"
      }
    ],
    "reading": "元数据 对 个人隐私 暴露关系网，方向往外（把发送者与收件人抖出来）",
    "predict": "若出题，正确项必是“不看内容也能暴露大量信息”方向",
    "gist10": "不看内容也能露底",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "只有读到聊天内容，这些数据才有价值",
        "by": "Even without knowing what was in the messages"
      },
      {
        "type": "以偏概全",
        "text": "每个人的通讯关系都一定会被公开",
        "by": "could be（只是可能，不是必然）"
      },
      {
        "type": "偷换概念",
        "text": "被泄露的是聊天内容的原文",
        "by": "who sent them and to whom（是收发双方，不是内容）"
      }
    ]
  },
  "y2018-r3-p2-s3": {
    "clauses": [
      "主句（反问）：What political journalist, what party whip, would not want to know the makeup",
      "定语从句：in which Theresa May’s enemies are currently plotting"
    ],
    "verbs": [
      {
        "chunk": "would not want to know",
        "gloss": "不会不想知道（求知欲极强）",
        "dir": "in"
      },
      {
        "chunk": "to know the makeup",
        "gloss": "摸清群组构成（把信息收进来）",
        "dir": "in"
      },
      {
        "chunk": "are currently plotting",
        "gloss": "正在密谋（暗中运作的状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "What … what …",
        "judge": "递进：两次 what 叠加列举，把“人人都想知道”推到不容置疑"
      }
    ],
    "reading": "记者与党鞭 对 群组构成 极度渴求，方向往里（拼命想把这份名单收进来）",
    "predict": "若出题，正确项必是“群组元数据对政客有极高情报价值”方向",
    "gist10": "群组名单政客都想看",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "记者和党鞭对群组构成毫无兴趣",
        "by": "would not want to know（反问，实为都想）"
      },
      {
        "type": "字面含义",
        "text": "作者真在追问具体是哪一位记者",
        "by": "What … would not want to know?（反问句，非实问）"
      },
      {
        "type": "无中生有",
        "text": "特蕾莎·梅的对手已经被查出",
        "by": "are currently plotting（只说正在密谋）"
      }
    ]
  },
  "y2018-r3-p2-s4": {
    "clauses": [
      "主句：It may be（it 为形式主语）",
      "主语从句：that the value of Whole Foods to Amazon is not so much … but …",
      "定语从句：the 460 shops it owns（省略关系代词）",
      "宾语从句：of which customers have purchased what"
    ],
    "verbs": [
      {
        "chunk": "may be",
        "gloss": "可能是（推测，不下断语）",
        "dir": "flat"
      },
      {
        "chunk": "is not so much … but",
        "gloss": "与其说是…不如说是（重心后移）",
        "dir": "flat"
      },
      {
        "chunk": "it owns",
        "gloss": "拥有（把门店握在手里）",
        "dir": "in"
      },
      {
        "chunk": "have purchased",
        "gloss": "购买过（顾客把钱花出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "not so much … but",
        "judge": "取前舍后：门店被降格，重心落在 but 后的消费记录"
      },
      {
        "word": "may",
        "judge": "钉范围：把判断限定为推测，不是事实"
      },
      {
        "word": "of which",
        "judge": "钉范围：把记录的内容限定为“哪些顾客买了什么”"
      }
    ],
    "reading": "作者 对 全食的价值 重新定位，方向中性（真价值不在门店而在消费记录）",
    "predict": "若出题，正确项必是“亚马逊真正看重的是顾客数据”方向",
    "gist10": "要的是消费记录不是店",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "亚马逊看重的是全食的460家门店",
        "by": "not so much … but …"
      },
      {
        "type": "过度推断",
        "text": "亚马逊已经掌握了所有顾客的隐私",
        "by": "may be（推测语气）"
      },
      {
        "type": "偷换概念",
        "text": "记录里存的是 WhatsApp 的聊天内容",
        "by": "which customers have purchased what"
      }
    ]
  },
  "y2018-r3-p3-s1": {
    "clauses": [
      "主句：Competition law appears",
      "非谓语（不定式作表语）：to be the only way",
      "非谓语（不定式作定语）：to address these imbalances of power"
    ],
    "verbs": [
      {
        "chunk": "appears",
        "gloss": "似乎是（判断，留余地）",
        "dir": "flat"
      },
      {
        "chunk": "to be",
        "gloss": "是（归入“唯一途径”）",
        "dir": "flat"
      },
      {
        "chunk": "to address",
        "gloss": "去矫正、应对（把失衡压下去）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "only",
        "judge": "钉范围：把可行手段收窄到“唯一”这一个"
      }
    ],
    "reading": "竞争法 对 权力失衡 出手矫正，方向往里（约束巨头）",
    "predict": "若出题，正确项必是“竞争法是矫正失衡的唯一手段”方向",
    "gist10": "竞争法是唯一办法",
    "traps": [
      {
        "type": "字面含义",
        "text": "竞争法出现了",
        "by": "appears to be（是“似乎是”，不是“出现”）"
      },
      {
        "type": "过度推断",
        "text": "竞争法一定能解决失衡",
        "by": "appears（只是看似，留了余地）"
      },
      {
        "type": "偷换概念",
        "text": "失衡指的是收入差距",
        "by": "imbalances of power（是权力失衡）"
      }
    ]
  },
  "y2018-r3-p3-s2": {
    "clauses": [
      "主句：it is clumsy",
      "指代还原：it 指上句的 competition law（本句无从句、无非谓语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（系动词，下判断）",
        "dir": "flat"
      },
      {
        "chunk": "is clumsy",
        "gloss": "笨拙、不灵便（对手段的负面评价）",
        "dir": "flat"
      },
      {
        "chunk": "clumsy",
        "gloss": "笨重迟缓（与上句“唯一办法”的期待形成反差）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上句“唯一可行”只是让步，本句的“笨拙”才是作者立场"
      }
    ],
    "reading": "作者 对 竞争法 给出负面评价，方向反（否定其可用性）",
    "predict": "若出题，正确项必是“竞争法虽唯一却笨拙难用”方向",
    "gist10": "竞争法笨拙不好用",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为竞争法是灵巧高效的工具",
        "by": "clumsy"
      },
      {
        "type": "偷换概念",
        "text": "笨拙的是数字巨头",
        "by": "it 指 competition law"
      },
      {
        "type": "过度推断",
        "text": "因此应当彻底放弃竞争法",
        "by": "is clumsy（只说笨拙，未说放弃）"
      }
    ]
  },
  "y2018-r3-p3-s3": {
    "clauses": [
      "主句：it is very slow",
      "非谓语（过去分词作比较状语）：compared to the pace of change"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（系动词判定）",
        "dir": "flat"
      },
      {
        "chunk": "is very slow",
        "gloss": "太慢（跟不上节奏）",
        "dir": "flat"
      },
      {
        "chunk": "compared to",
        "gloss": "与……相比（拉出比较基准）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "For one thing",
        "judge": "钉范围：标明这是理由之一，后面还有别的理由"
      },
      {
        "word": "compared to",
        "judge": "比较基准：以数字经济的变革速度为标尺"
      }
    ],
    "reading": "竞争法 对 数字经济变革速度 明显落后，方向反（手段追不上对象）",
    "predict": "若出题，正确项必是“竞争法太慢、跟不上市场变化”方向",
    "gist10": "竞争法慢过市场变化",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "竞争法与市场变化基本同步",
        "by": "very slow compared to"
      },
      {
        "type": "偷换概念",
        "text": "慢的是数字经济的发展",
        "by": "it 指 competition law"
      },
      {
        "type": "以偏概全",
        "text": "竞争法毫无用处",
        "by": "For one thing（只是其一，且上句称其为唯一办法）"
      }
    ]
  },
  "y2018-r3-p3-s4": {
    "clauses": [
      "时间状语从句：By the time a problem has been addressed and remedied",
      "主句：it may have vanished in the marketplace",
      "非谓语（不定式被动作结果状语）：to be replaced by new abuses of power"
    ],
    "verbs": [
      {
        "chunk": "has been addressed",
        "gloss": "被受理、被着手处理",
        "dir": "in"
      },
      {
        "chunk": "has been remedied",
        "gloss": "被纠正、被修好",
        "dir": "in"
      },
      {
        "chunk": "may have vanished",
        "gloss": "可能已经消失（问题退场）",
        "dir": "out"
      },
      {
        "chunk": "to be replaced",
        "gloss": "被取代（新问题顶进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "By the time",
        "judge": "钉范围：把判断钉在“监管完成”这一时间点上"
      },
      {
        "word": "may",
        "judge": "钉范围：推测语气，不是必然消失"
      },
      {
        "word": "and",
        "judge": "并列：受理与纠正是同一套监管动作"
      }
    ],
    "reading": "问题 对 监管 抢先退场，方向往外（问题消失，监管扑空）",
    "predict": "若出题，正确项必是“监管总是慢半拍、问题已被新滥用替代”方向",
    "gist10": "监管到位问题已变样",
    "traps": [
      {
        "type": "过度推断",
        "text": "监管介入后问题一定会消失",
        "by": "may have vanished（只是可能）"
      },
      {
        "type": "正反颠倒",
        "text": "问题被彻底解决，不再出现",
        "by": "to be replaced by new abuses of power"
      },
      {
        "type": "偷换概念",
        "text": "消失的是竞争法本身",
        "by": "it 指 a problem"
      }
    ]
  },
  "y2018-r3-p3-s5": {
    "clauses": [
      "主句：there is a deeper conceptual problem（存在句）",
      "结构说明：too 承接上文，把本句与“慢”的批评并列叠加（本句无从句、无非谓语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（存在判断）",
        "dir": "flat"
      },
      {
        "chunk": "there is",
        "gloss": "存在着（引出新缺陷）",
        "dir": "flat"
      },
      {
        "chunk": "is a deeper problem",
        "gloss": "是更深一层的问题（程度加码）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上文的“慢”只是表层，本句才是更根本的一层"
      },
      {
        "word": "too",
        "judge": "递进：在原有缺陷之外再加一条"
      }
    ],
    "reading": "作者 对 竞争法 指出更深缺陷，方向中性（判断句，无实际动作）",
    "predict": "若出题，正确项必是“竞争法还有理念层面的根本问题”方向",
    "gist10": "还有更深层理念问题",
    "traps": [
      {
        "type": "偷换概念",
        "text": "问题只是执行太慢",
        "by": "conceptual（是理念层面，不是操作层面）"
      },
      {
        "type": "无中生有",
        "text": "作者提出了具体的修法建议",
        "by": "there is a problem（只指出，未给方案）"
      },
      {
        "type": "过度推断",
        "text": "竞争法应当被废除",
        "by": "a deeper problem（只说有问题，未说废除）"
      }
    ]
  },
  "y2018-r3-p3-s6": {
    "clauses": [
      "主句一：Competition law deals with financial disadvantage",
      "并列主句二：and this is not obvious",
      "时间状语从句：when the users of these services don’t pay for them",
      "非谓语（过去分词作定语）：as presently interpreted"
    ],
    "verbs": [
      {
        "chunk": "deals with",
        "gloss": "处理、管（把问题接过来）",
        "dir": "in"
      },
      {
        "chunk": "is not obvious",
        "gloss": "不明显（判断）",
        "dir": "flat"
      },
      {
        "chunk": "don’t pay for",
        "gloss": "不付费（不把钱给出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "as",
        "judge": "钉范围：把结论限定在“按现行解释”这一前提下"
      },
      {
        "word": "when",
        "judge": "钉范围：只在“用户不付费”的条件下成立"
      },
      {
        "word": "and",
        "judge": "并列：第二个分句是对第一个分句的推论性补充"
      }
    ],
    "reading": "竞争法 对 消费者损害 只认“钱”的损失，方向中性偏反（抓手落空）",
    "predict": "若出题，正确项必是“用户不付费，财务损害难以认定”方向",
    "gist10": "免费用户不算受损",
    "traps": [
      {
        "type": "偷换概念",
        "text": "用户付了钱，所以能主张受损",
        "by": "don’t pay for them"
      },
      {
        "type": "无中生有",
        "text": "竞争法明确保护免费用户",
        "by": "as presently interpreted（只说现状，未说保护）"
      },
      {
        "type": "正反颠倒",
        "text": "消费者的财务损害一目了然",
        "by": "this is not obvious"
      }
    ]
  },
  "y2018-r3-p3-s7": {
    "clauses": [
      "主句：The users are not their customers",
      "结构说明：users 与 customers 两个名词对举，为下句“谁是客户”作铺垫（本句无从句、无非谓语）"
    ],
    "verbs": [
      {
        "chunk": "are",
        "gloss": "是（系动词）",
        "dir": "flat"
      },
      {
        "chunk": "are not",
        "gloss": "不是（否定判断）",
        "dir": "flat"
      },
      {
        "chunk": "are not their customers",
        "gloss": "被划出客户范围（用户不算客户）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "not",
        "judge": "钉范围：把“用户”排除在“客户”这个身份之外"
      }
    ],
    "reading": "平台 对 用户 划清身份界限，方向往外（把用户排除在客户之外）",
    "predict": "若出题，正确项必是“用户不被视为客户”方向",
    "gist10": "用户不是平台客户",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "用户就是平台的客户",
        "by": "are not their customers"
      },
      {
        "type": "偷换概念",
        "text": "平台不承认用户的存在",
        "by": "The users（明确承认用户，只是不算客户）"
      },
      {
        "type": "过度推断",
        "text": "用户因此完全不受任何法律保护",
        "by": "are not their customers（只论客户身份，未论全部保护）"
      }
    ]
  },
  "y2018-r3-p3-s8": {
    "clauses": [
      "主句一：That would be the people",
      "定语从句：who buy advertising from them",
      "并列分句（and）：Facebook and Google dominate digital advertising",
      "同位语：the two virtual giants（解释主语，非从句）"
    ],
    "verbs": [
      {
        "chunk": "would be",
        "gloss": "应该是（推测性指认）",
        "dir": "flat"
      },
      {
        "chunk": "buy advertising",
        "gloss": "购买广告（把钱付给平台）",
        "dir": "out"
      },
      {
        "chunk": "dominate",
        "gloss": "主导、支配（把市场攥在手里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：连接两个独立分句，前句指认客户，后句说垄断后果"
      },
      {
        "word": "to the disadvantage of",
        "judge": "钉范围：把垄断的结果限定为“其他媒体与娱乐公司吃亏”"
      }
    ],
    "reading": "双巨头 对 数字广告市场 形成支配，方向往里（把市场收进自己手里，别家受损）",
    "predict": "若出题，正确项必是“平台真正客户是广告商、双巨头垄断广告”方向",
    "gist10": "客户是广告商且被垄断",
    "traps": [
      {
        "type": "偷换概念",
        "text": "平台的客户就是普通用户",
        "by": "the people who buy advertising from them"
      },
      {
        "type": "正反颠倒",
        "text": "垄断让其他媒体也跟着受益",
        "by": "to the disadvantage of"
      },
      {
        "type": "以偏概全",
        "text": "所有数字广告都被这两家吃干净",
        "by": "dominate digital advertising（只说主导，未给份额）"
      }
    ]
  },
  "y2018-r3-p4-s1": {
    "clauses": [
      "主句一：The product is data",
      "定语从句：they’re selling（省略关系代词）",
      "主句二：and we, the users, convert our lives to data",
      "同位语：the users（解释 we）"
    ],
    "verbs": [
      {
        "chunk": "are selling",
        "gloss": "在卖（把数据当商品推出去）",
        "dir": "out"
      },
      {
        "chunk": "is",
        "gloss": "是（判定产品本质）",
        "dir": "flat"
      },
      {
        "chunk": "convert … to",
        "gloss": "把生活转成数据（交出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：两个分句一递一接，先说产品是数据，再说数据从哪来"
      },
      {
        "word": "for the benefit of",
        "judge": "钉范围：把转化的目的钉在“为巨头牟利”上"
      }
    ],
    "reading": "用户 对 平台 无偿交出生活数据，方向往外（把生活变成数据送出去）",
    "predict": "若出题，正确项必是“用户数据被平台变现”方向",
    "gist10": "用户把生活变成数据",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "平台向用户付费购买数据",
        "by": "for the benefit of the digital giants"
      },
      {
        "type": "字面含义",
        "text": "平台卖的产品就是用户的生活本身",
        "by": "convert our lives to data"
      },
      {
        "type": "偷换概念",
        "text": "数据是平台自己生成的",
        "by": "we, the users, convert"
      }
    ]
  },
  "y2018-r3-p4-s2": {
    "clauses": [
      "比较状语从句：Just as some ants farm the bugs for the honeydew",
      "定语从句：they produce（修饰 honeydew，省略关系代词）",
      "时间状语从句：when they feed",
      "主句：so Google farms us for the data",
      "定语从句：that our digital lives yield",
      "非谓语（过去分词作定语）：called aphids"
    ],
    "verbs": [
      {
        "chunk": "farm",
        "gloss": "养殖（把蚜虫养起来取用）",
        "dir": "in"
      },
      {
        "chunk": "produce",
        "gloss": "产出（把蜜露交出来）",
        "dir": "out"
      },
      {
        "chunk": "feed",
        "gloss": "进食（摄取）",
        "dir": "flat"
      },
      {
        "chunk": "farms us",
        "gloss": "圈养我们（把人当资源养）",
        "dir": "in"
      },
      {
        "chunk": "yield",
        "gloss": "产出（把数据交出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Just as … so …",
        "judge": "比较基准：以蚂蚁养蚜虫为标尺，推出谷歌与用户的关系"
      },
      {
        "word": "when",
        "judge": "钉范围：蜜露只在蚜虫进食时才产出"
      }
    ],
    "reading": "谷歌 对 用户 像养蚜虫一样圈养取数据，方向往里（把人当资源收拢）",
    "predict": "若出题，正确项必是“平台与用户是养殖者与被养殖者的关系”方向",
    "gist10": "谷歌养用户如养蚜虫",
    "traps": [
      {
        "type": "偷换概念",
        "text": "蚂蚁与蚜虫是竞争关系",
        "by": "farm the bugs … for the honeydew"
      },
      {
        "type": "过度推断",
        "text": "谷歌把用户当成要消灭的害虫",
        "by": "farms us（是养殖，不是消灭）"
      },
      {
        "type": "字面含义",
        "text": "farms 指的是农场",
        "by": "farms us for the data（动词“养殖”）"
      }
    ]
  },
  "y2018-r3-p4-s3": {
    "clauses": [
      "分句一：Ants keep predatory insects away from …",
      "宾语从句（介词 from 后）：where their aphids feed",
      "分句二：Gmail keeps the spammers out of our inboxes"
    ],
    "verbs": [
      {
        "chunk": "keep … away from",
        "gloss": "挡住、拒之门外",
        "dir": "out"
      },
      {
        "chunk": "feed",
        "gloss": "取食（摄取）",
        "dir": "flat"
      },
      {
        "chunk": "keeps … out of",
        "gloss": "拦在外面（不让进来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "where",
        "judge": "钉范围：把防守范围钉在蚜虫取食的那片地方"
      }
    ],
    "reading": "蚂蚁与 Gmail 对 外来干扰 一律挡在门外，方向往外（把不受欢迎者推出去）",
    "predict": "若出题，正确项必是“平台像蚂蚁护蚜虫一样为用户挡掉干扰”方向",
    "gist10": "平台替用户挡住干扰",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Gmail 让垃圾邮件进入收件箱",
        "by": "keeps the spammers out of our inboxes"
      },
      {
        "type": "偷换概念",
        "text": "蚂蚁赶走的是蚜虫",
        "by": "predatory insects"
      },
      {
        "type": "过度推断",
        "text": "Gmail 能过滤一切有害信息",
        "by": "the spammers（只指垃圾邮件发送者）"
      }
    ]
  },
  "y2018-r3-p4-s4": {
    "clauses": [
      "主句：It doesn’t feel like a human or democratic relationship",
      "让步状语从句：even if both sides benefit"
    ],
    "verbs": [
      {
        "chunk": "doesn’t feel like",
        "gloss": "感觉不像（主观否定判断）",
        "dir": "flat"
      },
      {
        "chunk": "feel like a relationship",
        "gloss": "像是某种关系（定性）",
        "dir": "flat"
      },
      {
        "chunk": "benefit",
        "gloss": "获益（把好处收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "even if",
        "judge": "让步只取主句：双赢只是让路，主句“不像平等关系”才是立场"
      }
    ],
    "reading": "作者 对 平台与用户关系 定性为不民主，方向反（否定性评价）",
    "predict": "若出题，正确项必是“即便双赢，这种关系仍不对等”方向",
    "gist10": "双赢也不像平等关系",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "既然双方都获益，关系就是平等的",
        "by": "even if both sides benefit"
      },
      {
        "type": "过度推断",
        "text": "作者主张关停这些平台",
        "by": "doesn’t feel like（只是感受判断）"
      },
      {
        "type": "字面含义",
        "text": "这种关系不是人与人之间的",
        "by": "a human … relationship（指不像人与人之间应有的关系）"
      }
    ]
  }
};

window.KAOYAN_VERB_2018.reading4 = {
  "y2018-r4-p1-s1": {
    "clauses": [
      "主句：Cal Newport recommends building a habit of “deep work”",
      "非谓语（不定式）：To combat the trap of putting a premium on being busy（目的状语）",
      "非谓语（动名词）：putting a premium on being busy（作 of 的宾语）",
      "非谓语（动名词）：building a habit of “deep work”（作 recommends 的宾语）",
      "非谓语（不定式）：to focus without distraction（修饰 the ability）"
    ],
    "verbs": [
      {
        "chunk": "combat",
        "gloss": "对抗、破除（把陷阱推开）",
        "dir": "out"
      },
      {
        "chunk": "putting a premium on",
        "gloss": "给忙碌贴高价标签（价值判断）",
        "dir": "flat"
      },
      {
        "chunk": "recommends",
        "gloss": "推出建议",
        "dir": "out"
      },
      {
        "chunk": "building a habit",
        "gloss": "养成习惯（把行为收进日常）",
        "dir": "in"
      },
      {
        "chunk": "to focus",
        "gloss": "把注意力收拢",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "To combat",
        "judge": "钉范围：把建议的目的限定为“对抗忙碌崇拜”"
      },
      {
        "word": "without",
        "judge": "钉范围：把“专注”限定为“不受干扰”这一种"
      }
    ],
    "reading": "纽波特 对 忙碌崇拜 给出“深度工作”这一替代方案，方向往外（把方法交到读者手里）",
    "predict": "若出题，正确项必是“养成不受干扰的专注习惯”方向",
    "gist10": "建议养成深度工作习惯",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "深度工作主张把日程排得越满越好",
        "by": "combat the trap of putting a premium on being busy"
      },
      {
        "type": "偷换概念",
        "text": "纽波特认为忙碌本身就等于高产出",
        "by": "the trap of putting a premium on being busy（原文称之为陷阱）"
      },
      {
        "type": "无中生有",
        "text": "深度工作要求每天固定几小时不看手机",
        "by": "without distraction（只说不受干扰，未给时长）"
      }
    ]
  },
  "y2018-r4-p2-s1": {
    "clauses": [
      "主句：There are a number of approaches",
      "非谓语（动名词）：to mastering the art of deep work（介词 to 后，修饰 approaches）",
      "让步倒装：be it lengthy retreats … or taking a “journalistic” approach",
      "非谓语（过去分词）：dedicated to a specific task（修饰 retreats）",
      "非谓语（动名词）：developing a daily ritual / taking a “journalistic” approach",
      "时间状语从句：when you can（省略 seize them）"
    ],
    "verbs": [
      {
        "chunk": "There are",
        "gloss": "存在（列举）",
        "dir": "flat"
      },
      {
        "chunk": "mastering",
        "gloss": "练到手上、掌握",
        "dir": "in"
      },
      {
        "chunk": "dedicated to",
        "gloss": "把时间专供某一任务",
        "dir": "in"
      },
      {
        "chunk": "developing a ritual",
        "gloss": "培养固定仪式",
        "dir": "in"
      },
      {
        "chunk": "taking an approach",
        "gloss": "采取某种做法",
        "dir": "flat"
      },
      {
        "chunk": "seizing",
        "gloss": "把零散时刻抓进手里",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "be it … or …",
        "judge": "让步只取主句：三条途径全退为例举，主句只断言“途径很多”"
      },
      {
        "word": "when you can",
        "judge": "钉范围：只在“有空”的时候才抓"
      }
    ],
    "reading": "文章 对 读者 列出三条通往深度工作的路径，方向中性（只列举不排序）",
    "predict": "若出题，正确项必是“途径多样、可自行选择”方向",
    "gist10": "深度工作路径有多条",
    "traps": [
      {
        "type": "答非所问",
        "text": "文中比较了三种途径哪一种最有效",
        "by": "be it … or …（只并列列举，未比较优劣）"
      },
      {
        "type": "以偏概全",
        "text": "深度工作只能靠长时间静修实现",
        "by": "a number of approaches（途径有多条）"
      },
      {
        "type": "字面含义",
        "text": "journalistic 指必须去当记者",
        "by": "a “journalistic” approach（带引号，喻见缝插针式做法）"
      }
    ]
  },
  "y2018-r4-p2-s2": {
    "clauses": [
      "让步状语从句（省略）：Whichever approach (you take)",
      "主句：the key is to determine … and (to) stick to it",
      "非谓语（不定式）：to determine your length of focus time（作表语）",
      "非谓语（不定式）：(to) stick to it（与前者并列，省略 to）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定关键所在）",
        "dir": "flat"
      },
      {
        "chunk": "determine",
        "gloss": "确定、定下时长",
        "dir": "flat"
      },
      {
        "chunk": "stick to",
        "gloss": "守住、不放宽",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "Whichever",
        "judge": "让步只取主句：途径让路，重心落在 the key is …"
      }
    ],
    "reading": "读者 对 自己的专注时长 先定下再守住，方向往里（收紧并约束自己）",
    "predict": "若出题，正确项必是“固定并遵守专注时长”方向",
    "gist10": "关键在定好并守住时长",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "专注时长越长效果越好",
        "by": "determine your length（只说要定，未说越长越好）"
      },
      {
        "type": "偷换概念",
        "text": "关键在挑对哪一种途径",
        "by": "Whichever approach … the key is（途径无关，重点是时长）"
      },
      {
        "type": "过度推断",
        "text": "只要定下时长就必然高效",
        "by": "stick to it（还要坚持，且未承诺效果）"
      }
    ]
  },
  "y2018-r4-p3-s1": {
    "clauses": [
      "主句：Newport recommends “deep scheduling”",
      "非谓语（不定式）：to combat constant interruptions（目的状语）",
      "非谓语（不定式）：(to) get more done（与 combat 并列，省略 to）",
      "介词短语：in less time（修饰 get more done）"
    ],
    "verbs": [
      {
        "chunk": "recommends",
        "gloss": "推出建议",
        "dir": "out"
      },
      {
        "chunk": "combat",
        "gloss": "把干扰推开",
        "dir": "out"
      },
      {
        "chunk": "get more done",
        "gloss": "把活干出来",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在深度工作之外再加一条方法"
      },
      {
        "word": "less",
        "judge": "比较基准：以“更短时间”为衡量尺度"
      }
    ],
    "reading": "纽波特 对 持续干扰 用排程法压制并挤出更多产出，方向往外（给出方法、要出成果）",
    "predict": "若出题，正确项必是“提前排定深度工作时间以提高产出”方向",
    "gist10": "排程压干扰提高产出",
    "traps": [
      {
        "type": "偷换概念",
        "text": "深度排程就是缩短总工作时间",
        "by": "in less time（是同样产出用时更少，不是缩工时）"
      },
      {
        "type": "正反颠倒",
        "text": "纽波特主张随性安排、不做计划",
        "by": "recommends “deep scheduling”"
      },
      {
        "type": "无中生有",
        "text": "深度排程规定每天工作不超过四小时",
        "by": "get more done in less time（未给具体小时数）"
      }
    ]
  },
  "y2018-r4-p3-s2": {
    "clauses": [
      "主句：I should have deep work scheduled",
      "介词短语：At any given point（时间状语）",
      "非谓语（过去分词）：scheduled for roughly the next month（宾语补足语）"
    ],
    "verbs": [
      {
        "chunk": "should have",
        "gloss": "应当保持（某种状态）",
        "dir": "flat"
      },
      {
        "chunk": "have deep work scheduled",
        "gloss": "把深度工作收进日历",
        "dir": "in"
      },
      {
        "chunk": "scheduled for",
        "gloss": "预定到（某一时段）",
        "dir": "in"
      },
      {
        "chunk": "given",
        "gloss": "给定的（任一时点）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "At any given point",
        "judge": "钉范围：把“已排好”限定为任意时点都成立"
      },
      {
        "word": "roughly",
        "judge": "钉范围：大约一个月，不是精确期限"
      }
    ],
    "reading": "说话人 对 自己的日程 提前一个月排满深度工作，方向往里（把时间收进计划）",
    "predict": "若出题，正确项必是“深度工作被提前排定”方向",
    "gist10": "深度工作提前一月排定",
    "traps": [
      {
        "type": "字面含义",
        "text": "他手上已有一个月的深度工作成果",
        "by": "have deep work scheduled（是排定日程，不是已有成果）"
      },
      {
        "type": "过度推断",
        "text": "他一个月内不做任何其他事",
        "by": "deep work scheduled（只说排了深度工作，未排除他事）"
      },
      {
        "type": "答非所问",
        "text": "这句在解释干扰为何打断工作",
        "by": "scheduled for roughly the next month（讲的是排程长度）"
      }
    ]
  },
  "y2018-r4-p3-s3": {
    "clauses": [
      "主句（引语）：I protect this time",
      "让步状语从句（省略）：Once (it is) on the calendar",
      "比较状语从句：like I would (protect) a doctor’s appointment or important meeting",
      "插入语：he writes"
    ],
    "verbs": [
      {
        "chunk": "protect",
        "gloss": "守住、不让位",
        "dir": "in"
      },
      {
        "chunk": "would (protect)",
        "gloss": "同样会守（省略 protect）",
        "dir": "in"
      },
      {
        "chunk": "writes",
        "gloss": "写出、说出（给出来源）",
        "dir": "out"
      },
      {
        "chunk": "(is) on the calendar",
        "gloss": "已被排进日历（省略 is）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Once",
        "judge": "钉范围：只在“已排进日历”这一条件下才启动守护"
      },
      {
        "word": "like",
        "judge": "比较基准：拿医生预约作同等重要的参照"
      }
    ],
    "reading": "说话人 对 已排定的时间 像守预约一样守住，方向往里（收紧、不让位）",
    "predict": "若出题，正确项必是“排定后的时间不可让渡”方向",
    "gist10": "排定时间如约守护",
    "traps": [
      {
        "type": "偷换概念",
        "text": "他把深度工作当成看病一样的休息",
        "by": "a doctor’s appointment（只比喻重要程度，不指性质）"
      },
      {
        "type": "无中生有",
        "text": "他会为深度工作专门去约医生",
        "by": "like I would a doctor’s appointment（是比喻，非事实）"
      },
      {
        "type": "过度推断",
        "text": "任何情况下他都不会调整这段时间",
        "by": "protect this time（说守护，未说绝不改动）"
      }
    ]
  },
  "y2018-r4-p4-s1": {
    "clauses": [
      "主句：Another approach is to rethink …",
      "非谓语（动名词）：getting more done in less time（作介词 to 的宾语）",
      "非谓语（不定式）：to rethink …（作表语）",
      "宾语从句：how you prioritise your day",
      "宾语从句：how we craft our to-do lists"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "getting more done",
        "gloss": "把活做出来",
        "dir": "out"
      },
      {
        "chunk": "rethink",
        "gloss": "重新审视（认知判断）",
        "dir": "flat"
      },
      {
        "chunk": "prioritise",
        "gloss": "把事项按轻重收拢排序",
        "dir": "in"
      },
      {
        "chunk": "craft",
        "gloss": "精心制定清单",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "in particular",
        "judge": "递进：范围收窄并加重到待办清单"
      },
      {
        "word": "Another",
        "judge": "递进：在已有方法之外再加一条"
      }
    ],
    "reading": "作者 对 日程安排方式 提出重构，方向往里（把事项收进有序清单）",
    "predict": "若出题，正确项必是“重排优先级与清单写法”方向",
    "gist10": "重排优先级与待办清单",
    "traps": [
      {
        "type": "偷换概念",
        "text": "提高效率要靠延长工作时间",
        "by": "in less time（是更少时间）"
      },
      {
        "type": "以偏概全",
        "text": "文章认为待办清单是唯一办法",
        "by": "Another approach（只是又一种）"
      },
      {
        "type": "字面含义",
        "text": "prioritise 就是把所有事都做完",
        "by": "prioritise your day（是排先后，不是全做完）"
      }
    ]
  },
  "y2018-r4-p4-s2": {
    "clauses": [
      "主句一：Tim Harford points to a study",
      "同位语：author of Messy …（解释主语）",
      "定语从句：that divided undergraduates into two groups",
      "并列分句二：some were advised to set out monthly goals and study activities",
      "并列分句三：others were told to plan activities and goals in much more detail",
      "非谓语（不定式）：to set out … / to plan …（主语补足语）"
    ],
    "verbs": [
      {
        "chunk": "points to",
        "gloss": "指出、举出研究",
        "dir": "out"
      },
      {
        "chunk": "divided … into",
        "gloss": "把学生切分成两组",
        "dir": "out"
      },
      {
        "chunk": "were advised",
        "gloss": "被告知建议",
        "dir": "out"
      },
      {
        "chunk": "set out",
        "gloss": "摆出月度目标",
        "dir": "out"
      },
      {
        "chunk": "were told",
        "gloss": "被要求、被告知",
        "dir": "out"
      },
      {
        "chunk": "plan",
        "gloss": "把活动收进计划",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "some … others",
        "judge": "比较基准：两组方案并置对照"
      },
      {
        "word": "in much more detail",
        "judge": "比较基准：与前一组的“月度”粗放程度相比"
      },
      {
        "word": "day by day",
        "judge": "钉范围：把细化程度限定到每一天"
      }
    ],
    "reading": "哈福德 对 两组学生 分别给出粗计划与细计划，方向中性（只陈列研究设计）",
    "predict": "若出题，正确项必是“两组计划的粗细程度不同”方向",
    "gist10": "研究分两组粗细不同",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究按成绩把学生分成两组",
        "by": "divided undergraduates into two groups（按计划方式分，不是成绩）"
      },
      {
        "type": "正反颠倒",
        "text": "两组学生都被要求做详细的每日计划",
        "by": "some … monthly goals … others … day by day（两相对照）"
      },
      {
        "type": "答非所问",
        "text": "该研究证明月度目标更有效",
        "by": "that divided …（只讲分组设计，结论在下句）"
      }
    ]
  },
  "y2018-r4-p5-s1": {
    "clauses": [
      "让步状语从句：While the researchers assumed …",
      "宾语从句：that the well-structured daily plans would be most effective",
      "时间状语从句：when it came to the execution of tasks",
      "主句：they were wrong",
      "解释分句：the detailed daily plans demotivated students"
    ],
    "verbs": [
      {
        "chunk": "assumed",
        "gloss": "假设、认定",
        "dir": "flat"
      },
      {
        "chunk": "would be",
        "gloss": "会是（当时预期）",
        "dir": "flat"
      },
      {
        "chunk": "well-structured",
        "gloss": "被组织得井井有条",
        "dir": "in"
      },
      {
        "chunk": "came to",
        "gloss": "涉及、谈到",
        "dir": "flat"
      },
      {
        "chunk": "were",
        "gloss": "是（判定错误）",
        "dir": "flat"
      },
      {
        "chunk": "demotivated",
        "gloss": "把学生的干劲抽走",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "While",
        "judge": "让步只取主句：研究者的假设让路，重心在 they were wrong"
      },
      {
        "word": "when it came to",
        "judge": "钉范围：只在“任务执行”这一方面作比较"
      }
    ],
    "reading": "细化的日计划 对 学生 抽走了动力，方向反（与研究者的预期完全相反）",
    "predict": "若出题，正确项必是“详细日计划反而降低积极性”方向",
    "gist10": "详细日计划反伤动力",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "详细每日计划最能提升执行效率",
        "by": "they were wrong … demotivated"
      },
      {
        "type": "过度推断",
        "text": "任何计划都会打击学生积极性",
        "by": "the detailed daily plans（只限定“过详细的日计划”）"
      },
      {
        "type": "偷换概念",
        "text": "研究者发现结构良好的计划最有效",
        "by": "assumed（是假设，不是发现）"
      }
    ]
  },
  "y2018-r4-p5-s2": {
    "clauses": [
      "主句：Harford argues that …",
      "宾语从句：inevitable distractions often render the daily to-do list ineffective",
      "对比状语从句：while leaving room for improvisation in such a list can reap the best results",
      "非谓语（动名词）：leaving room for improvisation（从句主语）"
    ],
    "verbs": [
      {
        "chunk": "argues",
        "gloss": "提出观点",
        "dir": "out"
      },
      {
        "chunk": "render",
        "gloss": "致使清单变得无效",
        "dir": "flat"
      },
      {
        "chunk": "leaving room",
        "gloss": "让出、留出余地",
        "dir": "out"
      },
      {
        "chunk": "can reap",
        "gloss": "收获结果",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "while",
        "judge": "比较基准：把“机械清单”与“留白清单”两种做法对照"
      },
      {
        "word": "often",
        "judge": "钉范围：只说常常，不是必然"
      }
    ],
    "reading": "干扰 对 待办清单 使其失效（方向反）；留白 对 结果 带来最佳效果（方向正）",
    "predict": "若出题，正确项必是“给清单留即兴空间才最有效”方向",
    "gist10": "留白清单反而最有效",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "清单排得越详尽效果越好",
        "by": "render the daily to-do list ineffective"
      },
      {
        "type": "过度推断",
        "text": "一有干扰就一定完不成任务",
        "by": "often（只说常常，不是必然）"
      },
      {
        "type": "无中生有",
        "text": "哈福德建议彻底放弃待办清单",
        "by": "leaving room … in such a list（是改造清单，不是取消）"
      }
    ]
  },
  "y2018-r4-p6-s1": {
    "clauses": [
      "目的状语（非谓语不定式）：In order to make the most of our focus and energy",
      "主句：we also need to embrace downtime",
      "并列非谓语：(need to) “be lazy”（省略 need to）",
      "插入定语从句：as Newport suggests"
    ],
    "verbs": [
      {
        "chunk": "make the most of",
        "gloss": "把专注与精力榨到最大",
        "dir": "out"
      },
      {
        "chunk": "need",
        "gloss": "需要（状态）",
        "dir": "flat"
      },
      {
        "chunk": "embrace",
        "gloss": "把停工主动收进来",
        "dir": "in"
      },
      {
        "chunk": "suggests",
        "gloss": "给出建议",
        "dir": "out"
      },
      {
        "chunk": "be lazy",
        "gloss": "处于懒散状态",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "also",
        "judge": "递进：在专注之外再加“停工”这项要求"
      },
      {
        "word": "or",
        "judge": "取前舍后：把“停工”进一步说成“懒”，重心落在后者"
      },
      {
        "word": "as",
        "judge": "比较基准：以纽波特的说法为准"
      }
    ],
    "reading": "作者 对 读者 建议主动接纳停工，方向往里（把休息纳入日程）",
    "predict": "若出题，正确项必是“停工必要、要主动接纳”方向",
    "gist10": "要主动接纳停工偷懒",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "想高效就该压缩一切休息",
        "by": "embrace downtime … “be lazy”"
      },
      {
        "type": "偷换概念",
        "text": "停工就是把自己的活推给别人",
        "by": "downtime（指停下休息，不是推卸）"
      },
      {
        "type": "过度推断",
        "text": "只要偷懒就一定能提高专注力",
        "by": "need to embrace（是必要条件，非充分条件）"
      }
    ]
  },
  "y2018-r4-p7-s1": {
    "clauses": [
      "分句一：Idleness is not just a vacation, an indulgence or a vice",
      "分句二：it is as indispensable to the brain as vitamin D is to the body",
      "比较从句：as vitamin D is (indispensable) to the body",
      "分句三：idleness is necessary to getting any work done",
      "非谓语（动名词）：getting any work done（作介词 to 的宾语）",
      "引述语：he argues"
    ],
    "verbs": [
      {
        "chunk": "is (not just)",
        "gloss": "不只是（先否掉坏标签）",
        "dir": "flat"
      },
      {
        "chunk": "is indispensable",
        "gloss": "对大脑构成必需",
        "dir": "in"
      },
      {
        "chunk": "is necessary",
        "gloss": "成为完成工作的必要条件",
        "dir": "in"
      },
      {
        "chunk": "getting … done",
        "gloss": "把活干完、交出去",
        "dir": "out"
      },
      {
        "chunk": "argues",
        "gloss": "论述、给出判断",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "not just",
        "judge": "递进：先否定“只是休假/放纵”，为后面的升级留口"
      },
      {
        "word": "as … as",
        "judge": "比较基准：拿维生素 D 对身体的作用作等价参照"
      },
      {
        "word": "paradoxically",
        "judge": "钉范围：给结论贴上“反直觉”的限定标签"
      }
    ],
    "reading": "纽波特 对 闲散 从“不是恶习”抬到“必不可少”，方向正（为闲散正名）",
    "predict": "若出题，正确项必是“闲散是完成工作的必要条件”方向",
    "gist10": "闲散是干活的必需品",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "闲散是一种恶习，应当尽量避免",
        "by": "not just a vacation, an indulgence or a vice … necessary"
      },
      {
        "type": "偷换概念",
        "text": "闲散能强身健体，功效等同维生素",
        "by": "to the brain / to the body（比的是“不可或缺”，不是功效相同）"
      },
      {
        "type": "以偏概全",
        "text": "只要闲散就一定有产出",
        "by": "necessary to（必要条件，非充分条件）"
      }
    ]
  },
  "y2018-r4-p8-s1": {
    "clauses": [
      "主句：Srini Pillay believes (that) …",
      "同位语：an assistant professor of psychiatry at Harvard Medical School",
      "宾语从句：this counterintuitive link … may be due to the way …",
      "定语从句（省略关系词）：our brains operate"
    ],
    "verbs": [
      {
        "chunk": "believes",
        "gloss": "认为（判断）",
        "dir": "flat"
      },
      {
        "chunk": "link … between",
        "gloss": "把停工与效率连成一体",
        "dir": "in"
      },
      {
        "chunk": "may be due to",
        "gloss": "可能归因于",
        "dir": "flat"
      },
      {
        "chunk": "operate",
        "gloss": "运转",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "between … and …",
        "judge": "钉范围：把联系限定在“停工—效率”两端之间"
      },
      {
        "word": "may be",
        "judge": "钉范围：只说可能，不下定论"
      },
      {
        "word": "the way",
        "judge": "钉范围：把原因收窄到“运作方式”"
      }
    ],
    "reading": "皮莱 对 反直觉联系 给出可能的原因，方向中性（推测未定论）",
    "predict": "若出题，正确项必是“停工提效或因大脑运作方式”方向",
    "gist10": "停工提效或因大脑机制",
    "traps": [
      {
        "type": "偷换概念",
        "text": "皮莱已证明停工一定能提高效率",
        "by": "may be due to（只是可能）"
      },
      {
        "type": "过度推断",
        "text": "大脑运作方式已被完全破解",
        "by": "the way our brains operate（只说相关，未说破解）"
      },
      {
        "type": "答非所问",
        "text": "这句在说明怎样安排每日计划",
        "by": "link between downtime and productivity（讲的是停工与效率的联系）"
      }
    ]
  },
  "y2018-r4-p8-s2": {
    "clauses": [
      "时间状语从句：When our brains switch between being focused and unfocused on a task",
      "主句：they tend to be more efficient",
      "非谓语（动名词）：being focused and (being) unfocused（作 between 的宾语）",
      "非谓语（不定式）：to be more efficient（作 tend 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "switch",
        "gloss": "来回切换（状态变化）",
        "dir": "flat"
      },
      {
        "chunk": "being focused",
        "gloss": "把注意力收进任务",
        "dir": "in"
      },
      {
        "chunk": "unfocused",
        "gloss": "注意力松开、散出去",
        "dir": "out"
      },
      {
        "chunk": "tend to be",
        "gloss": "倾向于处于某种状态",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "When",
        "judge": "钉范围：只在“来回切换”的条件下才更高效"
      },
      {
        "word": "between … and …",
        "judge": "比较基准：在“专注”与“不专注”两极之间"
      },
      {
        "word": "more",
        "judge": "比较基准：与始终专注的状态相比更高效"
      }
    ],
    "reading": "大脑 在 专注与走神之间 切换后更高效，方向正（切换带来提升）",
    "predict": "若出题，正确项必是“切换带来更高效率”方向",
    "gist10": "专注走神切换更高效",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "一直保持专注才最高效",
        "by": "switch between … they tend to be more efficient"
      },
      {
        "type": "过度推断",
        "text": "切换次数越多效率就越高",
        "by": "more efficient（只说更高效，未说越多越好）"
      },
      {
        "type": "无中生有",
        "text": "这种切换能治好多动症",
        "by": "more efficient（只讲效率，未涉疾病）"
      }
    ]
  },
  "y2018-r4-p9-s1": {
    "clauses": [
      "主语从句：What people don’t realise",
      "主句：… is that …",
      "表语从句：they need to use both the focus and unfocus circuits in their brain",
      "目的状语（非谓语不定式）：in order to complete these tasks",
      "非谓语（不定式）：to use both … circuits（作 need 的宾语）",
      "引述倒装：says Pillay"
    ],
    "verbs": [
      {
        "chunk": "don’t realise",
        "gloss": "未意识到（认知状态）",
        "dir": "flat"
      },
      {
        "chunk": "is",
        "gloss": "是（判定）",
        "dir": "flat"
      },
      {
        "chunk": "need",
        "gloss": "需要",
        "dir": "flat"
      },
      {
        "chunk": "to use",
        "gloss": "把两套回路都调进来用",
        "dir": "in"
      },
      {
        "chunk": "complete",
        "gloss": "把任务做完、交出去",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "说出（给出观点）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "both … and …",
        "judge": "递进：两个回路都要，不是二选一"
      },
      {
        "word": "in order to",
        "judge": "钉范围：把“使用两套回路”限定为“完成任务”这一目的"
      }
    ],
    "reading": "皮莱 对 听众 指出完成任务需两套回路并用，方向往里（把两种能力都纳入使用）",
    "predict": "若出题，正确项必是“专注与不专注回路须同时使用”方向",
    "gist10": "两套回路需一起用",
    "traps": [
      {
        "type": "偷换概念",
        "text": "完成任务只需专注回路",
        "by": "both the focus and unfocus circuits"
      },
      {
        "type": "正反颠倒",
        "text": "人们已经清楚双回路的作用",
        "by": "What people don’t realise"
      },
      {
        "type": "过度推断",
        "text": "多用不专注回路就能提高成绩",
        "by": "need to use（是完成任务之必需，未承诺提分）"
      }
    ]
  }
};
