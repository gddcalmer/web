/* 2020 年阅读 · 动词方向分析（docs/动词方向分析规格.md）
   由 tools/build_intensive_data.py 生成，请勿手改。 */

window.KAOYAN_VERB_2020 = window.KAOYAN_VERB_2020 || {};

window.KAOYAN_VERB_2020.reading1 = {
  "y2020-r1-p1-s1": {
    "clauses": [
      "主句一：Rats and other animals need to be highly attuned to social signals",
      "目的状语从句：so they can identify friends … and enemies …",
      "非谓语（不定式）：to be highly attuned / to cooperate with / to avoid",
      "主句二：Laleh Quinn and her colleagues tested …",
      "宾语从句：whether rats can detect social signals from robotic rats",
      "非谓语（不定式）：To find out（目的状语，内嵌 if 从句）"
    ],
    "verbs": [
      {
        "chunk": "need to be attuned",
        "gloss": "需要保持敏感（把外界信号收进感知）",
        "dir": "in"
      },
      {
        "chunk": "can identify",
        "gloss": "能辨认出（把对象区分开）",
        "dir": "flat"
      },
      {
        "chunk": "to cooperate with",
        "gloss": "与之合作（把关系接上）",
        "dir": "in"
      },
      {
        "chunk": "to avoid",
        "gloss": "躲避（把威胁推开）",
        "dir": "out"
      },
      {
        "chunk": "tested",
        "gloss": "检验（验证判断）",
        "dir": "flat"
      },
      {
        "chunk": "can detect",
        "gloss": "能察觉（把信号接收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "so",
        "judge": "钉范围：限定这份敏感所服务的目的——分辨敌友"
      },
      {
        "word": "if",
        "judge": "钉范围：把研究问题限定在「是否适用于非生命体」"
      },
      {
        "word": "whether",
        "judge": "钉范围：只检验真假，不预设结论"
      }
    ],
    "reading": "老鼠 对 他者信号 高度敏感以分辨敌友，方向往里（把外界信号收进认知）",
    "predict": "若出题，正确项必是「老鼠靠社交信号分辨敌友」方向",
    "gist10": "老鼠靠信号辨敌友",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "老鼠对同类的信号并不敏感",
        "by": "need to be highly attuned（高度敏感）"
      },
      {
        "type": "偷换概念",
        "text": "实验证明老鼠能通过训练获得社交特质",
        "by": "tested whether rats can detect social signals（测的是察觉信号，不是训练特质）"
      },
      {
        "type": "答非所问",
        "text": "实验测量了老鼠躲避敌人的速度",
        "by": "to avoid（只说明敏感的功能，未测速度）"
      }
    ]
  },
  "y2020-r1-p2-s1": {
    "clauses": [
      "主句一：They housed eight adult rats with two types of robotic rat",
      "同位语（省略谓语）：one (was) social and one (was) asocial",
      "主句二：The robot rats were quite minimalist",
      "非谓语（现在分词）：resembling a chunkier version of a computer mouse",
      "非谓语（不定式）：to move around（修饰 wheels）"
    ],
    "verbs": [
      {
        "chunk": "housed",
        "gloss": "安置、合笼饲养（把动物收进同一空间）",
        "dir": "in"
      },
      {
        "chunk": "were minimalist",
        "gloss": "极为简陋（外形判定）",
        "dir": "flat"
      },
      {
        "chunk": "resembling",
        "gloss": "像（外形比附）",
        "dir": "flat"
      },
      {
        "chunk": "to move around",
        "gloss": "四处移动（轮子带着走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "with",
        "judge": "钉范围：限定与老鼠同处的是两类机器鼠"
      },
      {
        "word": "for four days",
        "judge": "钉范围：把实验时长钉在四天"
      },
      {
        "word": "and",
        "judge": "并列：轮子与彩色标记同属这台「鼠标」的特征"
      }
    ],
    "reading": "研究者 对 老鼠 安排与两类机器鼠同住，方向往里（把机器鼠放进鼠群）",
    "predict": "若出题，正确项必是「机器鼠外形极简、分社交与不社交两类」方向",
    "gist10": "八鼠与两类机器鼠同住",
    "traps": [
      {
        "type": "偷换概念",
        "text": "机器鼠外形与真鼠几乎一样",
        "by": "minimalist / a chunkier version of a computer mouse（是极简的鼠标样）"
      },
      {
        "type": "以偏概全",
        "text": "所有机器鼠都会与老鼠互动",
        "by": "one social and one asocial（两类各有一款）"
      },
      {
        "type": "字面含义",
        "text": "研究者把老鼠关进了电脑鼠标里",
        "by": "resembling（只是像鼠标，不是鼠标）"
      }
    ]
  },
  "y2020-r1-p3-s1": {
    "clauses": [
      "主句：the social robot rat followed …, played …, and opened cage doors（三个并列谓语）",
      "介词短语作状语：During the experiment / with the same toys",
      "非谓语（不定式）：to let trapped rats escape（目的状语）",
      "复合宾语：let trapped rats escape（省略 to 的不定式）"
    ],
    "verbs": [
      {
        "chunk": "followed … around",
        "gloss": "跟着转（把距离贴上去）",
        "dir": "in"
      },
      {
        "chunk": "played with",
        "gloss": "一起玩（把互动接上）",
        "dir": "in"
      },
      {
        "chunk": "opened",
        "gloss": "打开（把门向外推开）",
        "dir": "out"
      },
      {
        "chunk": "to let … escape",
        "gloss": "放……逃走（把人放出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "During",
        "judge": "钉范围：限定动作发生在实验期间"
      },
      {
        "word": "and",
        "judge": "并列：三个动作同级，不分主次"
      },
      {
        "word": "the same",
        "judge": "比较基准：与活鼠用同一批玩具，强调同步"
      }
    ],
    "reading": "社交型机器鼠 对 活鼠 主动跟随、共玩并开笼放鼠，方向往外（把帮助给出去）",
    "predict": "若出题，正确项必是「该机器鼠主动做出社交性动作」方向",
    "gist10": "机器鼠陪玩又放鼠",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "机器鼠只顾自己移动，不理活鼠",
        "by": "followed the living rats around, played with the same toys"
      },
      {
        "type": "偷换概念",
        "text": "机器鼠把活鼠关进了笼子",
        "by": "opened cage doors to let … escape（是开门放鼠，不是关鼠）"
      },
      {
        "type": "答非所问",
        "text": "本句说明了机器鼠的外形设计",
        "by": "本句只写动作，外形在下一段"
      }
    ]
  },
  "y2020-r1-p3-s2": {
    "clauses": [
      "主句：the asocial robot simply moved forwards and backwards and side to side",
      "状语：Meanwhile（对比性时间副词，无谓语）",
      "并列方向短语：forwards / backwards / side to side"
    ],
    "verbs": [
      {
        "chunk": "moved",
        "gloss": "移动（机械位移，不带互动）",
        "dir": "flat"
      },
      {
        "chunk": "moved forwards and backwards",
        "gloss": "前后往复（在原地来回）",
        "dir": "flat"
      },
      {
        "chunk": "moved side to side",
        "gloss": "左右摆动（横向晃动）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Meanwhile",
        "judge": "比较基准：与上句社交型的行为形成对照"
      },
      {
        "word": "and",
        "judge": "并列：三组方向短语叠加"
      },
      {
        "word": "simply",
        "judge": "钉范围：把行为收窄为纯移动"
      }
    ],
    "reading": "非社交型机器鼠 对 周围环境 只做机械移动，方向中性（没有任何社交互动）",
    "predict": "若出题，正确项必是「它只机械移动、不参与社交」方向",
    "gist10": "机器鼠只机械移动",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "这只机器鼠也主动去找活鼠互动",
        "by": "asocial / simply moved"
      },
      {
        "type": "过度推断",
        "text": "它的移动方式让老鼠感到害怕",
        "by": "本句只写移动，未写老鼠的任何反应"
      },
      {
        "type": "偷换概念",
        "text": "它前后左右地追赶活鼠",
        "by": "moved forwards and backwards and side to side（原地往复，不是追）"
      }
    ]
  },
  "y2020-r1-p4-s1": {
    "clauses": [
      "主句一：the researchers trapped the robots and gave the rats the opportunity",
      "非谓语（不定式）：to release them（修饰 opportunity）",
      "非谓语（动名词）：by pressing a lever（方式状语）",
      "主句二：the living rats were 52 per cent more likely to set the social robot free than the asocial one",
      "非谓语（不定式）：to set the social robot free（说明 likely 的内容）"
    ],
    "verbs": [
      {
        "chunk": "trapped",
        "gloss": "关进笼子（把对象困住）",
        "dir": "in"
      },
      {
        "chunk": "gave",
        "gloss": "给予（把机会递出去）",
        "dir": "out"
      },
      {
        "chunk": "to release",
        "gloss": "放开（把对象放出门）",
        "dir": "out"
      },
      {
        "chunk": "pressing",
        "gloss": "按压（把杠杆向下压）",
        "dir": "in"
      },
      {
        "chunk": "were … more likely",
        "gloss": "更可能（概率判定）",
        "dir": "flat"
      },
      {
        "chunk": "to set … free",
        "gloss": "放走（把自由给出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Next",
        "judge": "递进：实验步骤往后推进一层"
      },
      {
        "word": "by",
        "judge": "钉范围：限定释放的唯一方式——压杠杆"
      },
      {
        "word": "than",
        "judge": "比较基准：与放走非社交型的那一组相比"
      },
      {
        "word": "Across 18 trials each",
        "judge": "钉范围：统计范围是每只鼠各 18 次"
      }
    ],
    "reading": "活鼠 对 社交型机器鼠 更常放行（高出 52%），方向往外（把自由给出去）",
    "predict": "若出题，正确项必是「活鼠明显偏向解救社交型机器鼠」方向",
    "gist10": "活鼠更愿放走社交鼠",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "活鼠更愿意放走非社交型机器鼠",
        "by": "more likely … the social robot … than the asocial one"
      },
      {
        "type": "偷换概念",
        "text": "52% 的老鼠学会了按压杠杆",
        "by": "52 per cent more likely（是可能性高出 52%，不是 52% 的鼠）"
      },
      {
        "type": "过度推断",
        "text": "老鼠只解救社交型，从不放走非社交型",
        "by": "more likely（只是更可能，非社交型也被放过）"
      }
    ]
  },
  "y2020-r1-p4-s2": {
    "clauses": [
      "主句：This suggests that …",
      "宾语从句：the rats perceived the social robot as a genuine social being",
      "引述分句（倒装）：says Quinn"
    ],
    "verbs": [
      {
        "chunk": "suggests",
        "gloss": "表明（把结论推出来）",
        "dir": "out"
      },
      {
        "chunk": "perceived … as",
        "gloss": "把……看作（把对象纳入同类）",
        "dir": "in"
      },
      {
        "chunk": "says",
        "gloss": "说（把观点讲出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：引出被推论的具体内容"
      },
      {
        "word": "as",
        "judge": "钉范围：把机器鼠钉在「社交存在」这个身份上"
      },
      {
        "word": "genuine",
        "judge": "钉范围：排除「只是道具」的读法，强调被当真"
      }
    ],
    "reading": "老鼠 对 机器鼠 认定为真正的社交存在，方向往里（把他者纳入同类）",
    "predict": "若出题，正确项必是「老鼠把机器鼠当作社交伙伴」方向",
    "gist10": "老鼠视机器鼠为同类",
    "traps": [
      {
        "type": "偷换概念",
        "text": "研究者认定机器鼠就是真老鼠",
        "by": "the rats perceived（是老鼠的认知，不是研究者的判断）"
      },
      {
        "type": "正反颠倒",
        "text": "老鼠把机器鼠当成普通物件",
        "by": "as a genuine social being"
      },
      {
        "type": "过度推断",
        "text": "机器鼠已具备真正的社交能力",
        "by": "perceived … as（只是被当作，未说它真有）"
      }
    ]
  },
  "y2020-r1-p4-s3": {
    "clauses": [
      "主句：The rats may have bonded more with the social robot",
      "原因状语从句：because it displayed behaviors like communal exploring and playing",
      "非谓语（动名词）：communal exploring and playing（作 like 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "may have bonded",
        "gloss": "可能建立了联结（把关系拉近）",
        "dir": "in"
      },
      {
        "chunk": "displayed",
        "gloss": "表现出（把行为呈现出来）",
        "dir": "out"
      },
      {
        "chunk": "exploring",
        "gloss": "探索（往外探）",
        "dir": "out"
      },
      {
        "chunk": "playing",
        "gloss": "玩耍（玩到一起）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "钉范围：把亲近的原因钉在「表现出共同行为」上"
      },
      {
        "word": "more",
        "judge": "比较基准：与另一类机器鼠相比更亲近"
      },
      {
        "word": "like",
        "judge": "钉范围：举例，不是穷尽所有行为"
      },
      {
        "word": "may",
        "judge": "钉范围：把判断限定为可能"
      }
    ],
    "reading": "老鼠 对 社交型机器鼠 因共同行为而更亲近，方向往里（关系被拉近）",
    "predict": "若出题，正确项必是「共同行为促成了亲近」方向",
    "gist10": "共玩让它更亲近",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "共同行为反而让老鼠疏远机器鼠",
        "by": "bonded more … because"
      },
      {
        "type": "过度推断",
        "text": "老鼠已把机器鼠当成血亲",
        "by": "may have bonded（推测，程度也只是 more）"
      },
      {
        "type": "偷换概念",
        "text": "机器鼠在模仿老鼠的探索动作",
        "by": "displayed behaviors like communal exploring（是做出同类行为，未说模仿）"
      }
    ]
  },
  "y2020-r1-p4-s4": {
    "clauses": [
      "主句：This could lead to the rats better remembering … and wanting …",
      "非谓语（完成式动名词）：having freed it earlier（作 remembering 的宾语）",
      "非谓语（不定式）：to return the favour（want sb. to do 的补语）",
      "时间状语从句：when they get trapped",
      "引述分句：she says"
    ],
    "verbs": [
      {
        "chunk": "could lead to",
        "gloss": "可能导致（把结果引出来）",
        "dir": "out"
      },
      {
        "chunk": "remembering",
        "gloss": "记得（把经历留在脑中）",
        "dir": "in"
      },
      {
        "chunk": "having freed",
        "gloss": "曾经放走（把自由给出去）",
        "dir": "out"
      },
      {
        "chunk": "wanting",
        "gloss": "想要（心思往那处去）",
        "dir": "in"
      },
      {
        "chunk": "to return the favour",
        "gloss": "回报（把好处还回去）",
        "dir": "out"
      },
      {
        "chunk": "get trapped",
        "gloss": "被困（被关进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "could",
        "judge": "钉范围：只是可能，不是必然"
      },
      {
        "word": "better",
        "judge": "钉范围：限定在记忆的清晰度上，不作比较对象"
      },
      {
        "word": "when",
        "judge": "钉范围：把回报期待钉在「自己被困」这一刻"
      },
      {
        "word": "and",
        "judge": "并列：记住与期待两个心理动作同级"
      }
    ],
    "reading": "老鼠 对 机器鼠 记住旧恩并期待回报，方向往里（把恩情记进心里）",
    "predict": "若出题，正确项必是「老鼠期待对方回报」方向",
    "gist10": "记恩盼对方回报",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "老鼠放走机器鼠只是碰巧，不含预期",
        "by": "wanting the robot to return the favour"
      },
      {
        "type": "过度推断",
        "text": "老鼠确信机器鼠一定会来救自己",
        "by": "could lead to / wanting（只是可能、只是期待）"
      },
      {
        "type": "偷换概念",
        "text": "老鼠记住的是机器鼠的外形",
        "by": "remembering having freed it（记住的是自己放走它这个动作）"
      }
    ]
  },
  "y2020-r1-p5-s1": {
    "clauses": [
      "主句：Rats have been shown to engage in …",
      "非谓语（不定式）：to engage in multiple forms of reciprocal help and cooperation（主语补足语）",
      "非谓语（现在分词）：including what is referred to as direct reciprocity",
      "名词性从句：what is referred to as direct reciprocity",
      "定语从句：where a rat will help another rat / that has previously helped them",
      "引述分句：says Quinn"
    ],
    "verbs": [
      {
        "chunk": "have been shown",
        "gloss": "已被证明（把证据摆出来）",
        "dir": "out"
      },
      {
        "chunk": "to engage in",
        "gloss": "参与（把行为做进去）",
        "dir": "in"
      },
      {
        "chunk": "is referred to as",
        "gloss": "被称为（命名判定）",
        "dir": "flat"
      },
      {
        "chunk": "will help",
        "gloss": "会帮助（把援手给出去）",
        "dir": "out"
      },
      {
        "chunk": "has previously helped",
        "gloss": "先前帮助过（把恩惠先给出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "including",
        "judge": "递进：在多种互惠形式中再点出直接互惠"
      },
      {
        "word": "where",
        "judge": "钉范围：限定这种互惠的具体形态"
      },
      {
        "word": "previously",
        "judge": "钉范围：限定「对方先帮过」这个前提"
      },
      {
        "word": "that",
        "judge": "钉范围：限定被帮助的是「此前施惠的那一只」"
      }
    ],
    "reading": "老鼠 对 曾帮过自己的同类 反过来相助，方向往外（把帮助给回去）",
    "predict": "若出题，正确项必是「老鼠懂得直接互惠」方向",
    "gist10": "鼠有直接互惠行为",
    "traps": [
      {
        "type": "偷换概念",
        "text": "老鼠只对亲属提供帮助",
        "by": "direct reciprocity（讲的是互惠，不是血缘）"
      },
      {
        "type": "过度推断",
        "text": "老鼠的帮助是无条件的",
        "by": "reciprocal / previously helped（以对方先帮过为前提）"
      },
      {
        "type": "以偏概全",
        "text": "每一只老鼠都会这么做",
        "by": "have been shown to engage in multiple forms（只讲存在这类行为）"
      }
    ]
  },
  "y2020-r1-p6-s1": {
    "clauses": [
      "主句一：The readiness of the rats to befriend the social robot was surprising",
      "非谓语（不定式）：to befriend the social robot（修饰 readiness）",
      "非谓语（过去分词）：given its minimal design（原因状语）",
      "主句二：The robot was the same size as a regular rat but resembled a simple plastic box on wheels（两个并列谓语）",
      "介词短语：on wheels（修饰 box）"
    ],
    "verbs": [
      {
        "chunk": "to befriend",
        "gloss": "主动交好（把关系递过去）",
        "dir": "out"
      },
      {
        "chunk": "was surprising",
        "gloss": "令人意外（超出预期）",
        "dir": "flat"
      },
      {
        "chunk": "given",
        "gloss": "考虑到（把前提纳入判断）",
        "dir": "in"
      },
      {
        "chunk": "was the same size",
        "gloss": "体型相同（比较判定）",
        "dir": "flat"
      },
      {
        "chunk": "resembled",
        "gloss": "像（外形比附）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "given",
        "judge": "让步只取主句：承认设计简陋，重心仍在「却仍被亲近」"
      },
      {
        "word": "but",
        "judge": "取前舍后：体型相同只是铺垫，重心是「不过是个塑料盒」"
      },
      {
        "word": "the same … as",
        "judge": "比较基准：以普通老鼠的体型为参照"
      }
    ],
    "reading": "老鼠 对 极简机器鼠 仍主动亲近，方向往外（把友好给出去）",
    "predict": "若出题，正确项必是「机器鼠外形极简却仍被亲近」方向",
    "gist10": "简陋机器鼠也被亲近",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "机器鼠外形逼真，所以老鼠愿意亲近",
        "by": "minimal design / a simple plastic box on wheels"
      },
      {
        "type": "偷换概念",
        "text": "机器鼠的体型比真鼠更大",
        "by": "the same size as a regular rat"
      },
      {
        "type": "过度推断",
        "text": "老鼠已经把塑料盒认成同类",
        "by": "readiness … to befriend（只是愿意亲近，未说认成同类）"
      }
    ]
  },
  "y2020-r1-p6-s2": {
    "clauses": [
      "主句（引语）：We’d assumed …",
      "宾语从句：we’d have to give it … and put a scent on it",
      "非谓语（不定式）：to make it smell like a real rat（目的状语）",
      "复合宾语：make it smell（make + 宾 + 原形）",
      "转折分句：that wasn’t necessary",
      "定语从句：who helped with the research"
    ],
    "verbs": [
      {
        "chunk": "’d assumed",
        "gloss": "原以为（把想法先收进脑子）",
        "dir": "in"
      },
      {
        "chunk": "’d have to give",
        "gloss": "得给（把部件配上去）",
        "dir": "out"
      },
      {
        "chunk": "put … on",
        "gloss": "抹上（把气味加进去）",
        "dir": "in"
      },
      {
        "chunk": "to make",
        "gloss": "使（把效果造出来）",
        "dir": "out"
      },
      {
        "chunk": "smell",
        "gloss": "闻起来（气味状态）",
        "dir": "flat"
      },
      {
        "chunk": "helped",
        "gloss": "协助（把力气给出）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：原以为只是让步，重心是「其实不必」"
      },
      {
        "word": "to",
        "judge": "钉范围：把动作目的钉在「闻起来像真鼠」"
      },
      {
        "word": "like",
        "judge": "比较基准：以真鼠的气味为参照"
      }
    ],
    "reading": "研究者 对 机器鼠 原以为要加大量拟真部件，方向往里（把特征堆上去），但结论是不必",
    "predict": "若出题，正确项必是「拟真细节对老鼠并非必需」方向",
    "gist10": "拟真细节并非必需",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "研究者证实必须加五官和气味",
        "by": "but that wasn’t necessary"
      },
      {
        "type": "偷换概念",
        "text": "机器鼠确实装上了会动的头尾",
        "by": "We’d assumed we’d have to give（只是原以为要装）"
      },
      {
        "type": "答非所问",
        "text": "本句说明了机器鼠的造价",
        "by": "本句未提任何成本，只讲拟真细节"
      }
    ]
  },
  "y2020-r1-p7-s1": {
    "clauses": [
      "主句：The finding shows …",
      "宾语从句（how 引导）：how sensitive rats are to social cues",
      "让步状语从句：even when they come from basic robots",
      "引述分句：says Wiles"
    ],
    "verbs": [
      {
        "chunk": "shows",
        "gloss": "表明（把结论摆出来）",
        "dir": "out"
      },
      {
        "chunk": "are sensitive",
        "gloss": "敏感（把信号收进来）",
        "dir": "in"
      },
      {
        "chunk": "come from",
        "gloss": "来自（信号从外部发出）",
        "dir": "out"
      },
      {
        "chunk": "says",
        "gloss": "说（把话讲出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "even when",
        "judge": "让步只取主句：线索再基础，也压不住「极度敏感」这个结论"
      },
      {
        "word": "how",
        "judge": "钉范围：限定敏感的程度，不作疑问"
      }
    ],
    "reading": "老鼠 对 社会线索 高度敏感，方向往里（把线索收进感知）",
    "predict": "若出题，正确项必是「老鼠对社交线索异常敏感」方向",
    "gist10": "鼠对线索极敏感",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "老鼠只对复杂机器人的信号有反应",
        "by": "even when they come from basic robots"
      },
      {
        "type": "过度推断",
        "text": "老鼠能理解机器人行为背后的意图",
        "by": "sensitive … to social cues（只讲敏感，未讲理解）"
      },
      {
        "type": "答非所问",
        "text": "本句说明了机器鼠的构造",
        "by": "shows how sensitive rats are（说明的是老鼠）"
      }
    ]
  },
  "y2020-r1-p7-s2": {
    "clauses": [
      "主句：children tend to treat robots",
      "非谓语（不定式）：to treat robots（作 tend 的宾语）",
      "方式状语从句：as if they are fellow beings",
      "让步状语从句：even when they display only simple social signals"
    ],
    "verbs": [
      {
        "chunk": "tend to treat",
        "gloss": "倾向于对待（把态度施加出去）",
        "dir": "out"
      },
      {
        "chunk": "are",
        "gloss": "是（身份判定）",
        "dir": "flat"
      },
      {
        "chunk": "display",
        "gloss": "表现出（把信号发出来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Similarly",
        "judge": "比较基准：与上句老鼠的行为同类相比"
      },
      {
        "word": "as if",
        "judge": "钉范围：设定「当作同类」这一比拟框架"
      },
      {
        "word": "even when",
        "judge": "让步只取主句：信号再简单也不改「当作同类」的结论"
      },
      {
        "word": "only",
        "judge": "钉范围：把信号量压到「仅有简单」"
      }
    ],
    "reading": "儿童 对 机器人 当作同类相待，方向往外（把社交态度给出去）",
    "predict": "若出题，正确项必是「儿童也会把机器人当同类」方向",
    "gist10": "儿童也把机器人当同类",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "只有机器人像人时儿童才亲近它",
        "by": "even when they display only simple social signals"
      },
      {
        "type": "偷换概念",
        "text": "儿童分不清机器人和真人",
        "by": "treat … as if（是「当作」，不是「分不清」）"
      },
      {
        "type": "以偏概全",
        "text": "所有年龄段的人都这样",
        "by": "children（只讲儿童）"
      }
    ]
  },
  "y2020-r1-p7-s3": {
    "clauses": [
      "分句一：We humans seem to be fascinated by robots",
      "非谓语（不定式）：to be fascinated by robots（作 seem 的表语）",
      "分句二：it turns out (that) other animals are too",
      "省略从句：other animals are (fascinated by robots) too"
    ],
    "verbs": [
      {
        "chunk": "seem to be",
        "gloss": "似乎是（状态推测）",
        "dir": "flat"
      },
      {
        "chunk": "to be fascinated",
        "gloss": "被吸引（注意力被拉过去）",
        "dir": "in"
      },
      {
        "chunk": "turns out",
        "gloss": "结果表明（把真相翻出来）",
        "dir": "out"
      },
      {
        "chunk": "are (fascinated)",
        "gloss": "也是如此（省略后的状态）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：由人类再推向动物"
      },
      {
        "word": "too",
        "judge": "递进：动物与人类一样，加码结论"
      }
    ],
    "reading": "人类与其他动物 对 机器人 同样着迷，方向往里（注意力被吸住）",
    "predict": "若出题，正确项必是「动物和人类一样会被机器人吸引」方向",
    "gist10": "人与动物都迷机器人",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "只有人类会对机器人着迷",
        "by": "other animals are too"
      },
      {
        "type": "过度推断",
        "text": "所有动物都能像人一样理解机器人",
        "by": "fascinated（只是被吸引，未说理解）"
      },
      {
        "type": "字面含义",
        "text": "it turns out 中的 it 指某件具体事物",
        "by": "it 为形式主语，真正内容是 other animals are too"
      }
    ]
  }
};

window.KAOYAN_VERB_2020.reading2 = {
  "y2020-r2-p1-s1": {
    "clauses": [
      "主句一：It is true that …（it 为形式主语）",
      "主语从句：that CEO pay has gone up",
      "主句二：top ones may make 300 times the pay",
      "主句三：CEO pay … has gone up by about 500%（被两个插入语隔开）"
    ],
    "verbs": [
      {
        "chunk": "has gone up",
        "gloss": "上涨（薪酬往上走）",
        "dir": "flat"
      },
      {
        "chunk": "may make 300 times the pay",
        "gloss": "可能挣到 300 倍薪酬（把钱收进自己口袋）",
        "dir": "in"
      },
      {
        "chunk": "has gone up by about 500%",
        "gloss": "累计上涨约五倍（幅度确定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：第二个分句把「涨」从倍数换成百分比，进一步加码"
      },
      {
        "word": "since the mid-1970s",
        "judge": "钉范围：把涨幅限定在 70 年代中期至今"
      },
      {
        "word": "by varying estimates",
        "judge": "钉范围：说明 500% 是估算口径，不是精确统计"
      }
    ],
    "reading": "CEO 对 公司薪酬 拿走 300 倍于普通员工的钱，方向往里（收益向高管集中）",
    "predict": "若出题，正确项必是「高管薪酬大幅且长期上涨」方向",
    "gist10": "高管薪酬涨五倍",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "高管薪酬其实并没有明显上涨",
        "by": "has gone up by about 500%（明确上涨）"
      },
      {
        "type": "偷换概念",
        "text": "普通员工的薪酬也涨了 500%",
        "by": "CEO pay（涨的是高管薪酬，不是员工）"
      },
      {
        "type": "过度推断",
        "text": "每位高管都拿到 300 倍薪酬",
        "by": "may make … on average（可能、平均，非人人）"
      }
    ]
  },
  "y2020-r2-p1-s2": {
    "clauses": [
      "主句：The typical CEO … makes about $18.9 million a year",
      "介词短语（后置定语）：of a top American corporation（修饰 CEO，无谓语）",
      "状语：now（时间）/ a year（频率）"
    ],
    "verbs": [
      {
        "chunk": "makes",
        "gloss": "挣得（把钱收进）",
        "dir": "in"
      },
      {
        "chunk": "makes about $18.9 million",
        "gloss": "一年拿到约 1890 万美元（收入进账）",
        "dir": "in"
      },
      {
        "chunk": "makes … a year",
        "gloss": "按年计的收入（频率限定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "now",
        "judge": "钉范围：把数字限定在当下，不含过去"
      },
      {
        "word": "a year",
        "judge": "钉范围：把金额折算为年度口径"
      }
    ],
    "reading": "典型 CEO 对 公司 领取约 1890 万美元年薪，方向往里（钱流入高管）",
    "predict": "若出题，正确项必是「顶尖公司 CEO 年薪以千万美元计」方向",
    "gist10": "典型高管年薪两千万",
    "traps": [
      {
        "type": "字面含义",
        "text": "CEO 一年制造了价值 1890 万美元的产品",
        "by": "makes（与金额连用是挣得，不是制造）"
      },
      {
        "type": "偷换概念",
        "text": "所有美国公司的 CEO 都拿这个数",
        "by": "of a top American corporation（只限顶尖公司）"
      },
      {
        "type": "过度推断",
        "text": "1890 万美元是 CEO 的全部收入",
        "by": "makes about … a year（只说年薪，未涵盖其他收益）"
      }
    ]
  },
  "y2020-r2-p2-s1": {
    "clauses": [
      "主句：The best model is that of limited CEO talent",
      "非谓语（动名词）：understanding the growth of CEO pay（作 for 的宾语）",
      "定语从句：where business opportunities for the top firms are growing rapidly",
      "非谓语（现在分词）：growing（构成进行时，同时作 opportunities 的状态）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定哪一个是好模型）",
        "dir": "flat"
      },
      {
        "chunk": "understanding",
        "gloss": "理解（把信息收进认知）",
        "dir": "in"
      },
      {
        "chunk": "are growing",
        "gloss": "（机会）快速扩张，向外铺开",
        "dir": "out"
      },
      {
        "chunk": "limited",
        "gloss": "（人才）受限、供给被卡住",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "where",
        "judge": "钉范围：限定这是「什么样的世界」里的模型"
      },
      {
        "word": "for the top firms",
        "judge": "钉范围：把机会锁定在顶尖公司，不是所有企业"
      }
    ],
    "reading": "顶尖公司机会扩张 对 有限 CEO 人才 形成争夺，方向往里（稀缺人才被抢进公司）",
    "predict": "若出题，正确项必是「机会多而人才少推高薪酬」方向",
    "gist10": "人才稀缺推高薪酬",
    "traps": [
      {
        "type": "偷换概念",
        "text": "CEO 薪酬高是因为公司数量变多",
        "by": "limited CEO talent（讲人才稀缺，不是公司数量）"
      },
      {
        "type": "正反颠倒",
        "text": "顶尖公司的商业机会正在收缩",
        "by": "are growing rapidly"
      },
      {
        "type": "无中生有",
        "text": "文章给出了衡量人才稀缺程度的具体指标",
        "by": "the best model（只是解释模型，未给指标）"
      }
    ]
  },
  "y2020-r2-p2-s2": {
    "clauses": [
      "主句：The efforts … have been one of the more dynamic elements",
      "介词短语（后置定语）：of America's highest-earning 1%（修饰 efforts）",
      "表语结构：one of the more dynamic elements of the global economy（one of + 复数名词）"
    ],
    "verbs": [
      {
        "chunk": "have been",
        "gloss": "一直是（持续判定）",
        "dir": "flat"
      },
      {
        "chunk": "have been one of",
        "gloss": "位列……之一（归入某一类）",
        "dir": "flat"
      },
      {
        "chunk": "highest-earning",
        "gloss": "赚得最多（把钱收进来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "of the more dynamic",
        "judge": "比较基准：与其余要素相比，属较有活力的一档"
      },
      {
        "word": "1%",
        "judge": "钉范围：只指收入最高的极少数人"
      }
    ],
    "reading": "高收入群体 对 全球经济 注入活力，方向正（作者给出正面评价）",
    "predict": "若出题，正确项必是「高收入者是经济活力来源之一」方向",
    "gist10": "高收入者撑起经济",
    "traps": [
      {
        "type": "以偏概全",
        "text": "高收入者是全球经济最有活力的部分",
        "by": "one of the more dynamic（只是「之一」，非唯一）"
      },
      {
        "type": "偷换概念",
        "text": "高收入者靠剥夺他人变得富有",
        "by": "efforts / dynamic（本句只谈努力与活力，未谈剥夺）"
      },
      {
        "type": "过度推断",
        "text": "高收入者带动了整个经济增长",
        "by": "have been one of（只定位为要素之一，未说带动全局）"
      }
    ]
  },
  "y2020-r2-p2-s3": {
    "clauses": [
      "主句一：It's not popular（it 为形式主语）",
      "非谓语（不定式）：to say（真正主语）",
      "定语从句：their pay has gone up so much（修饰 reason）",
      "表语从句：that CEOs really have upped their game relative to many other workers",
      "介词短语：in the U.S. economy（限定比较范围）"
    ],
    "verbs": [
      {
        "chunk": "is not popular",
        "gloss": "不受欢迎（判定说法处境）",
        "dir": "flat"
      },
      {
        "chunk": "to say",
        "gloss": "说出来（把话抛出去）",
        "dir": "out"
      },
      {
        "chunk": "has gone up",
        "gloss": "上涨（薪酬往上走）",
        "dir": "flat"
      },
      {
        "chunk": "have upped their game",
        "gloss": "提升了自身本领（把能力练进自身）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：不受欢迎只是让步，重心在「原因之一」"
      },
      {
        "word": "relative to",
        "judge": "比较基准：与许多其他劳动者相比才谈得上提升"
      },
      {
        "word": "so much",
        "judge": "钉范围：强调涨幅之大，是争论焦点"
      }
    ],
    "reading": "CEO 对 自身能力 做出提升，方向往里（把本事练进自身），并借此解释涨薪",
    "predict": "若出题，正确项必是「涨薪部分源于 CEO 能力提升」方向",
    "gist10": "涨薪因本事变强",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "CEO 薪酬上涨与能力提升无关",
        "by": "really have upped their game"
      },
      {
        "type": "字面含义",
        "text": "CEO 提高了比赛成绩",
        "by": "upped their game（习语：提升水平）"
      },
      {
        "type": "过度推断",
        "text": "能力提升是薪酬上涨的唯一原因",
        "by": "one reason（只说是原因之一）"
      }
    ]
  },
  "y2020-r2-p3-s1": {
    "clauses": [
      "主句：Today's CEO must have many more skills",
      "比较结构：than simply being able to run the company",
      "非谓语（动名词）：being able to（作 than 的宾语）",
      "非谓语（不定式）：to run the company（作 able 的补足语）"
    ],
    "verbs": [
      {
        "chunk": "must have",
        "gloss": "必须具备（把能力收进自身）",
        "dir": "in"
      },
      {
        "chunk": "being able to",
        "gloss": "有能力做到（具备状态）",
        "dir": "flat"
      },
      {
        "chunk": "to run the company",
        "gloss": "经营管理公司（把事务拢在手里）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "than",
        "judge": "比较基准：把「多技能」与「只会管公司」对照"
      },
      {
        "word": "at least",
        "judge": "钉范围：限定结论只少在大公司成立"
      },
      {
        "word": "simply",
        "judge": "钉范围：把旧标准收窄为「仅仅会管公司」"
      }
    ],
    "reading": "今日 CEO 对 技能 提出更高门槛，方向往里（把更多能力收进自身）",
    "predict": "若出题，正确项必是「CEO 需超出管公司的更多技能」方向",
    "gist10": "高管需更多本事",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "CEO 只要会管理公司就够了",
        "by": "many more skills than simply being able to run the company"
      },
      {
        "type": "以偏概全",
        "text": "所有公司的 CEO 都被这样要求",
        "by": "at least for major American firms（只限大公司）"
      },
      {
        "type": "偷换概念",
        "text": "CEO 必须亲自操作具体业务",
        "by": "skills（泛指技能，未指具体操作）"
      }
    ]
  },
  "y2020-r2-p3-s2": {
    "clauses": [
      "主句一：CEOs must have a good sense of financial markets",
      "宾语从句：how the company should trade in them（作 have 的宾语）",
      "主句二：They also need better public relations skills than their predecessors",
      "原因状语从句：as the costs of even a minor slipup can be significant",
      "比较结构：than their predecessors（比较基准）"
    ],
    "verbs": [
      {
        "chunk": "must have",
        "gloss": "必须具备（把判断力收进自身）",
        "dir": "in"
      },
      {
        "chunk": "should trade",
        "gloss": "应当交易（市场中的买卖动作）",
        "dir": "flat"
      },
      {
        "chunk": "need",
        "gloss": "需要（索取更多能力）",
        "dir": "in"
      },
      {
        "chunk": "can be significant",
        "gloss": "可能很大（对代价的判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：把「懂市场」与「懂怎么交易」并列为两个必备项"
      },
      {
        "word": "even",
        "judge": "递进：连「小失误」都算进来，加重语气"
      },
      {
        "word": "as",
        "judge": "因果：给出公关要求提高的理由"
      },
      {
        "word": "than",
        "judge": "比较基准：与前任的公关能力对比"
      }
    ],
    "reading": "CEO 对 金融与公关能力 提出更高要求，方向往里（把更多能力收进自身）",
    "predict": "若出题，正确项必是「CEO 需兼具金融判断与公关能力」方向",
    "gist10": "高管需懂金融公关",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "小失误对公司几乎没有影响",
        "by": "the costs of even a minor slipup can be significant"
      },
      {
        "type": "偷换概念",
        "text": "CEO 必须亲自在市场上买卖",
        "by": "how the company should trade（是判断公司该怎么做，非亲自操盘）"
      },
      {
        "type": "过度推断",
        "text": "一次失误就必然让公司倒闭",
        "by": "can be significant（只是可能代价大）"
      }
    ]
  },
  "y2020-r2-p3-s3": {
    "clauses": [
      "主句：there's the fact（存在句）",
      "同位语从句：that large American companies are much more globalized than ever before",
      "比较结构：than ever before（时间基准）",
      "独立主格：with supply chains spread across a larger number of countries",
      "非谓语（过去分词）：spread（修饰 supply chains）"
    ],
    "verbs": [
      {
        "chunk": "there's",
        "gloss": "存在、有（引出事实）",
        "dir": "flat"
      },
      {
        "chunk": "are globalized",
        "gloss": "已全球化（把业务铺向海外）",
        "dir": "out"
      },
      {
        "chunk": "spread",
        "gloss": "铺开、分布（供应链向外延伸）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Then",
        "judge": "递进：在上一条理由后再加一条"
      },
      {
        "word": "than ever before",
        "judge": "比较基准：与历史上任何时期对比"
      },
      {
        "word": "with",
        "judge": "钉范围：用供应链分布来具体说明全球化"
      }
    ],
    "reading": "美国大公司 对 供应链 铺向更多国家，方向往外（业务向外扩张）",
    "predict": "若出题，正确项必是「大公司全球化程度空前」方向",
    "gist10": "大公司更加全球化",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "美国大公司的供应链正收缩回本国",
        "by": "spread across a larger number of countries"
      },
      {
        "type": "偷换概念",
        "text": "全球化指公司员工数量增加",
        "by": "supply chains（说的是供应链分布）"
      },
      {
        "type": "以偏概全",
        "text": "所有美国公司都已全球化",
        "by": "large American companies（只限大公司）"
      }
    ]
  },
  "y2020-r2-p3-s4": {
    "clauses": [
      "主句：To lead in that system requires knowledge（不定式作主语）",
      "非谓语（不定式）：to lead（作主语，带动词宾语）",
      "定语从句：that is fairly mind-boggling（修饰 knowledge）",
      "介词短语：in that system（限定领导的范围）"
    ],
    "verbs": [
      {
        "chunk": "to lead",
        "gloss": "领跑、带头（把团队拢住）",
        "dir": "in"
      },
      {
        "chunk": "requires",
        "gloss": "要求、需要（向人索取能力）",
        "dir": "in"
      },
      {
        "chunk": "is",
        "gloss": "是（判定知识量级）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "in that system",
        "judge": "钉范围：把要求限定在全球化体系之内"
      },
      {
        "word": "fairly",
        "judge": "钉范围：把程度钉在「相当」这一档"
      }
    ],
    "reading": "全球化体系 对 领导者知识 提出极高要求，方向往里（把更多知识收进门槛）",
    "predict": "若出题，正确项必是「领导此类企业需要惊人知识」方向",
    "gist10": "领跑需惊人知识",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "领导这类企业并不需要太多专业知识",
        "by": "requires knowledge that is fairly mind-boggling"
      },
      {
        "type": "字面含义",
        "text": "这些知识本身让人头疼",
        "by": "mind-boggling（指难以想象、量级惊人）"
      },
      {
        "type": "无中生有",
        "text": "文章列出了所需知识的具体清单",
        "by": "knowledge（只说需要知识，未列举）"
      }
    ]
  },
  "y2020-r2-p3-s5": {
    "clauses": [
      "主句：all major American companies are becoming tech companies",
      "状语：Plus（追加）/ virtually（程度）/ one way or another（方式）",
      "表语：tech companies（说明转变的终点）"
    ],
    "verbs": [
      {
        "chunk": "are becoming",
        "gloss": "正在变成（把科技纳入业务）",
        "dir": "in"
      },
      {
        "chunk": "are becoming tech companies",
        "gloss": "向科技公司转型（业务重心内移）",
        "dir": "in"
      },
      {
        "chunk": "becoming … one way or another",
        "gloss": "以各种方式完成转型（路径不定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Plus",
        "judge": "递进：在前述要求之外再加一条"
      },
      {
        "word": "virtually",
        "judge": "钉范围：把「全部」放宽为「几乎所有」"
      },
      {
        "word": "one way or another",
        "judge": "钉范围：方式不限，但趋势确定"
      }
    ],
    "reading": "美国大公司 对 自身业务 进行科技化改造，方向往里（把科技收进主业）",
    "predict": "若出题，正确项必是「大公司普遍向科技公司转型」方向",
    "gist10": "大公司转型科技",
    "traps": [
      {
        "type": "过度推断",
        "text": "所有美国公司都已是科技公司",
        "by": "virtually all … are becoming（几乎、正在变）"
      },
      {
        "type": "偷换概念",
        "text": "大公司只是新设了科技部门",
        "by": "are becoming tech companies（是整体转型，不是加部门）"
      },
      {
        "type": "正反颠倒",
        "text": "大公司正在去科技化",
        "by": "are becoming tech companies"
      }
    ]
  },
  "y2020-r2-p3-s6": {
    "clauses": [
      "主句：major CEOs still have to do all the day-to-day work",
      "定语从句：they have always done（省略关系词与宾语 the work）",
      "非谓语（不定式）：to do（作 have to 的补足语）"
    ],
    "verbs": [
      {
        "chunk": "have to",
        "gloss": "不得不（把责任揽在身上）",
        "dir": "in"
      },
      {
        "chunk": "to do",
        "gloss": "去做（承担并完成）",
        "dir": "in"
      },
      {
        "chunk": "have always done",
        "gloss": "一直在做（持续状态）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Beyond this",
        "judge": "递进：在新增要求之外再补一层"
      },
      {
        "word": "still",
        "judge": "钉范围：强调旧职责至今未被免除"
      }
    ],
    "reading": "CEO 对 日常工作 仍需亲力亲为，方向往里（把活揽在身上）",
    "predict": "若出题，正确项必是「CEO 仍承担原有日常职责」方向",
    "gist10": "高管仍要做日常事",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "CEO 已不再处理日常事务",
        "by": "still have to do"
      },
      {
        "type": "无中生有",
        "text": "CEO 已把日常工作全部外包",
        "by": "have to do all the day-to-day work（未提外包）"
      },
      {
        "type": "以偏概全",
        "text": "公司所有员工都要做这些工作",
        "by": "major CEOs（只讲 CEO）"
      }
    ]
  },
  "y2020-r2-p4-s1": {
    "clauses": [
      "主句：The common idea doesn't explain history very well",
      "同位语从句：that high CEO pay is mainly about ripping people off",
      "非谓语（动名词）：ripping people off（作 about 的宾语）",
      "介词短语：about ripping people off（作表语）"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定高薪性质）",
        "dir": "flat"
      },
      {
        "chunk": "ripping people off",
        "gloss": "宰人、把钱扒走",
        "dir": "out"
      },
      {
        "chunk": "doesn't explain",
        "gloss": "解释不了（否定解释力）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "mainly",
        "judge": "钉范围：被质疑的是「主要」，不是全部"
      },
      {
        "word": "very well",
        "judge": "钉范围：只否「解释得好」，未说完全不解释"
      }
    ],
    "reading": "常见看法 对 历史 解释不通，方向反（作者否定该看法）",
    "predict": "若出题，正确项必是「高薪不能只用宰人解释」方向",
    "gist10": "高薪非宰人可解释",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为 CEO 高薪就是宰人",
        "by": "doesn't explain history very well（作者否定该看法）"
      },
      {
        "type": "偷换概念",
        "text": "普遍看法认为高薪能解释历史",
        "by": "The common idea … doesn't explain（该看法恰恰解释不了）"
      },
      {
        "type": "过度推断",
        "text": "作者已找到唯一正确的解释",
        "by": "doesn't explain … very well（只否定一种解释）"
      }
    ]
  },
  "y2020-r2-p4-s2": {
    "clauses": [
      "主句一：corporate governance has become a lot tighter and more rigorous",
      "强调句：it is principally during this period … that CEO pay has been high and rising",
      "主句三：That suggests + 宾语从句",
      "宾语从句：it is in the broader corporate interest to recruit top candidates",
      "非谓语（不定式）：to recruit top candidates（真正主语）"
    ],
    "verbs": [
      {
        "chunk": "has become",
        "gloss": "已变得（治理往紧里收）",
        "dir": "in"
      },
      {
        "chunk": "has been high and rising",
        "gloss": "居高不下且持续上涨",
        "dir": "flat"
      },
      {
        "chunk": "suggests",
        "gloss": "表明（给出推断）",
        "dir": "flat"
      },
      {
        "chunk": "to recruit",
        "gloss": "招募（把人才收进公司）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "By most measures",
        "judge": "钉范围：限定判断所依据的衡量口径"
      },
      {
        "word": "since the 1970s",
        "judge": "钉范围：把治理趋严限定在 70 年代之后"
      },
      {
        "word": "Yet",
        "judge": "取前舍后：治理变严只是铺垫，重心是薪酬仍在涨"
      },
      {
        "word": "principally",
        "judge": "钉范围：把高薪集中锁定在这一时期"
      }
    ],
    "reading": "更强治理 对 CEO 薪酬 未能压住，方向反（治理收紧而薪酬照涨）",
    "predict": "若出题，正确项必是「治理更严却挡不住高薪」方向",
    "gist10": "治理收紧薪酬照涨",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "公司治理变严后 CEO 薪酬随之下降",
        "by": "has been high and rising（仍在涨）"
      },
      {
        "type": "偷换概念",
        "text": "CEO 薪酬高是因为治理更严格",
        "by": "Yet（转折：治理严与薪酬涨是反差，不是因果）"
      },
      {
        "type": "过度推断",
        "text": "招募顶尖人才一定能提高公司利润",
        "by": "in the broader corporate interest（只说符合利益，未保证利润）"
      }
    ]
  },
  "y2020-r2-p5-s1": {
    "clauses": [
      "主句：the highest CEO salaries are paid to outside candidates, not to the cozy insider picks（被动）",
      "同位语：another sign（回指前文现象）",
      "同位语从句：that high CEO pay is not some kind of depredation",
      "介词短语：at the expense of the rest of the company（修饰 depredation）"
    ],
    "verbs": [
      {
        "chunk": "are paid",
        "gloss": "被支付（钱往外给）",
        "dir": "out"
      },
      {
        "chunk": "are paid to outside candidates",
        "gloss": "付给外部人选（薪酬外流）",
        "dir": "out"
      },
      {
        "chunk": "is not",
        "gloss": "不是（否定掠夺定性）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Furthermore",
        "judge": "递进：再补一条反证"
      },
      {
        "word": "not to the cozy insider picks",
        "judge": "取前舍后：肯定付给外人，否定付给内部人"
      },
      {
        "word": "at the expense of",
        "judge": "钉范围：把「掠夺」限定为损害公司其他人"
      }
    ],
    "reading": "公司 对 外部候选人 支付最高薪酬，方向往外（钱流向外部人选），否定「掠夺」定性",
    "predict": "若出题，正确项必是「高薪付给外聘者、非内部输送」方向",
    "gist10": "高薪付外人非掠夺",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "最高薪酬主要付给内部熟人",
        "by": "not to the cozy insider picks"
      },
      {
        "type": "偷换概念",
        "text": "高薪是从公司其他人那里抢来的",
        "by": "is not some kind of depredation at the expense of the rest"
      },
      {
        "type": "以偏概全",
        "text": "所有 CEO 薪酬都付给外部人",
        "by": "the highest CEO salaries（只说最高的那部分）"
      }
    ]
  },
  "y2020-r2-p5-s2": {
    "clauses": [
      "主句：the stock market reacts positively",
      "时间状语从句：when companies tie CEO pay to, say, stock prices",
      "同位语：a sign（回指前述现象）",
      "同位语从句：that those practices build up corporate value not just for the CEO"
    ],
    "verbs": [
      {
        "chunk": "reacts positively",
        "gloss": "作出积极反应（市场给出正面回应）",
        "dir": "flat"
      },
      {
        "chunk": "tie … to",
        "gloss": "把薪酬与股价绑定（捆在一起）",
        "dir": "in"
      },
      {
        "chunk": "build up",
        "gloss": "做大、积累（把价值垒高）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：再添一条支持性证据"
      },
      {
        "word": "when",
        "judge": "钉范围：只在「薪酬与股价挂钩」时成立"
      },
      {
        "word": "not just for the CEO",
        "judge": "钉范围：把受益范围扩大到公司，不止 CEO"
      }
    ],
    "reading": "公司 对 CEO 薪酬 与股价绑定，方向往里（把两者捆在一起），市场反应正面",
    "predict": "若出题，正确项必是「薪酬与股价挂钩能提升公司价值」方向",
    "gist10": "挂钩股价市场叫好",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "把薪酬与股价挂钩会打击股市",
        "by": "reacts positively"
      },
      {
        "type": "偷换概念",
        "text": "这些做法只让 CEO 一人受益",
        "by": "not just for the CEO（明确说不只 CEO）"
      },
      {
        "type": "字面含义",
        "text": "公司直接用股票代替 CEO 薪水",
        "by": "tie … to stock prices（是挂钩，不是以股票支付）"
      }
    ]
  }
};

window.KAOYAN_VERB_2020.reading3 = {
  "y2020-r3-p1-s1": {
    "clauses": [
      "主句：Madrid was hailed as a public health beacon",
      "时间状语从句：when it rolled out ambitious restrictions",
      "介词短语：on the most polluting cars（修饰 restrictions）",
      "非谓语：本句无 to do / -ing / -ed 结构，两处动词均为谓语（was hailed / rolled out）"
    ],
    "verbs": [
      {
        "chunk": "was hailed as",
        "gloss": "被赞为、被树为（把赞誉给出去）",
        "dir": "out"
      },
      {
        "chunk": "rolled out",
        "gloss": "推出（把措施甩到路面上）",
        "dir": "out"
      },
      {
        "chunk": "restrictions on",
        "gloss": "对……的限制（把车约束住）",
        "dir": "in"
      },
      {
        "chunk": "polluting",
        "gloss": "污染（往外排放尾气）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "when",
        "judge": "钉范围：把“获誉”限定在推出限行那段时间"
      },
      {
        "word": "last November",
        "judge": "钉范围：时间起点，与后句七个月后形成对照"
      },
      {
        "word": "on the most polluting cars",
        "judge": "钉范围：只针对最脏的那部分车，不是全部车辆"
      }
    ],
    "reading": "马德里 对 高污染车辆 推出严限并因此获誉，方向往外（把约束推给车主，把好评收进来）",
    "predict": "若出题，正确项必是“该区起点高、措施严厉且获正面评价”方向",
    "gist10": "马德里限车获誉",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "该区一设立就被批评为摆设",
        "by": "was hailed as a public health beacon"
      },
      {
        "type": "偷换概念",
        "text": "限制针对的是所有机动车",
        "by": "the most polluting cars"
      },
      {
        "type": "过度推断",
        "text": "限行立刻让空气全面达标",
        "by": "rolled out restrictions（只讲推出措施，未讲效果）"
      }
    ]
  },
  "y2020-r3-p1-s2": {
    "clauses": [
      "主句：a new conservative city council suspended enforcement",
      "介词短语：of the clean air zone（修饰 enforcement）",
      "同位语：a first step toward its possible demise（名词短语，无谓语）",
      "非谓语：本句无 to do / -ing / -ed 结构，suspended 为谓语"
    ],
    "verbs": [
      {
        "chunk": "suspended",
        "gloss": "暂停（把管制松开、不再施加）",
        "dir": "out"
      },
      {
        "chunk": "enforcement of",
        "gloss": "对……的执法（把规则压下去）",
        "dir": "in"
      },
      {
        "chunk": "election",
        "gloss": "选举（更替程序）",
        "dir": "flat"
      },
      {
        "chunk": "possible demise",
        "gloss": "可能的终结（存废未定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "later",
        "judge": "钉范围：以“七个月零一个选举日”为时间跨度"
      },
      {
        "word": "and",
        "judge": "并列：把七个月与选举日合成一个时间块"
      }
    ],
    "reading": "新市议会 对 清洁空气区 暂停执法，方向往外（把刚设的约束放开）",
    "predict": "若出题，正确项必是“该区执行被叫停、命运待定”方向",
    "gist10": "新议会暂停执法",
    "traps": [
      {
        "type": "偷换概念",
        "text": "市议会直接废除了清洁空气区",
        "by": "suspended enforcement（只停执行，未废除）"
      },
      {
        "type": "过度推断",
        "text": "该区已经彻底终结",
        "by": "possible demise（只是可能）"
      },
      {
        "type": "无中生有",
        "text": "选举日市民投票反对环保",
        "by": "one election day later（只说隔了一个选举日）"
      }
    ]
  },
  "y2020-r3-p2-s1": {
    "clauses": [
      "主句：Mayor Jose Luis Martinez-Almeida made opposition a centrepiece",
      "介词短语：to the zone / of his election campaign / despite its success / in improving air quality",
      "非谓语（-ing）：improving air quality（作介词 in 的宾语）",
      "本句无从句（despite 是介词，不引导从句）"
    ],
    "verbs": [
      {
        "chunk": "made … a centrepiece",
        "gloss": "把……摆到中心（推出去当主打）",
        "dir": "out"
      },
      {
        "chunk": "opposition to",
        "gloss": "反对（把矛头对准该区）",
        "dir": "out"
      },
      {
        "chunk": "success in improving",
        "gloss": "成功改善（把好处放出来）",
        "dir": "out"
      },
      {
        "chunk": "was (hailed)",
        "gloss": "上下文隐含的正面判定被 despite 折回",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "despite",
        "judge": "让步只取主句：空气变好是让步项，主句“拿它当竞选靶子”才是立场"
      },
      {
        "word": "in improving air quality",
        "judge": "钉范围：把“成功”限定在空气质量这一项"
      }
    ],
    "reading": "市长 对 清洁空气区 公开反对并捧为竞选核心，方向往外（把攻击甩给该区）",
    "predict": "若出题，正确项必是“反对该区出于政治动机”方向",
    "gist10": "市长借反环保拉票",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "市长因该区有效而支持它",
        "by": "despite its success（让步项被主句否掉）"
      },
      {
        "type": "偷换概念",
        "text": "市长反对改善空气质量",
        "by": "opposition to the zone（反对对象是该区，不是空气改善）"
      },
      {
        "type": "无中生有",
        "text": "多数市民都反对该区",
        "by": "his election campaign（只说市长把它当议题）"
      }
    ]
  },
  "y2020-r3-p2-s2": {
    "clauses": [
      "主句：A judge has overruled the city's decision",
      "非谓语（不定式）：to stop levying fines（修饰 decision）",
      "非谓语（动名词）：levying fines（stop 的宾语）",
      "非谓语（现在分词）：ordering them reinstated（伴随状语）"
    ],
    "verbs": [
      {
        "chunk": "has overruled",
        "gloss": "推翻、撤销（把原决定打回去）",
        "dir": "out"
      },
      {
        "chunk": "stop levying",
        "gloss": "停止征收（把收纳动作停掉）",
        "dir": "out"
      },
      {
        "chunk": "levying fines",
        "gloss": "征收罚款（把钱收进来）",
        "dir": "in"
      },
      {
        "chunk": "ordering … reinstated",
        "gloss": "下令恢复（把罚款重新收起来）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "now",
        "judge": "钉范围：时间点，与七个月前的停罚形成先后对照"
      }
    ],
    "reading": "法官 对 市政府的停罚决定 予以推翻并恢复罚款，方向往里（重新把钱收起来）",
    "predict": "若出题，正确项必是“司法阻止停罚、罚款恢复”方向",
    "gist10": "法官推翻停罚决定",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "法官支持市政府停征罚款",
        "by": "has overruled the city's decision"
      },
      {
        "type": "偷换概念",
        "text": "法官下令取消罚款",
        "by": "reinstated（是恢复，不是取消）"
      },
      {
        "type": "过度推断",
        "text": "该区因此彻底保住",
        "by": "overruled the decision（只解决停罚，未定存废）"
      }
    ]
  },
  "y2020-r3-p2-s3": {
    "clauses": [
      "主句：the zone's future looks uncertain",
      "介词/复合结构：with legal battles ahead（背景状语）",
      "程度状语：at best（无谓语）",
      "本句无从句、无非谓语动词"
    ],
    "verbs": [
      {
        "chunk": "looks uncertain",
        "gloss": "看起来不确定（判定）",
        "dir": "flat"
      },
      {
        "chunk": "battles ahead",
        "gloss": "还有官司要打（双方对抗）",
        "dir": "out"
      },
      {
        "chunk": "ahead",
        "gloss": "尚在前面、尚未发生",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：上句的司法胜利被折回，重心落在“前景未定”"
      },
      {
        "word": "at best",
        "judge": "钉范围：把最好的情形也压在“不确定”这一档"
      }
    ],
    "reading": "诉讼 对 该区前景 形成压制，方向中性偏反（充其量未定）",
    "predict": "若出题，正确项必是“该区前途仍悬而未决”方向",
    "gist10": "官司未打前途未定",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "该区前景已经明朗",
        "by": "uncertain at best"
      },
      {
        "type": "过度推断",
        "text": "该区必将被取消",
        "by": "uncertain（只是不确定，非必废）"
      },
      {
        "type": "字面含义",
        "text": "该区前景最好",
        "by": "at best（充其量，非“最好”）"
      }
    ]
  },
  "y2020-r3-p3-s1": {
    "clauses": [
      "主句：the measures are politically contentious and therefore vulnerable",
      "定语从句：cities must employ (that)（关系代词省略）",
      "时间状语从句（省略）：when (they are) left to tackle dirty air",
      "非谓语（-ed）：left（被动补足，省略了 are）",
      "非谓语（to do）：to tackle dirty air（be left to do 的补足语）"
    ],
    "verbs": [
      {
        "chunk": "must employ",
        "gloss": "必须采用（把手段用起来）",
        "dir": "in"
      },
      {
        "chunk": "are contentious",
        "gloss": "有争议（被各方争论）",
        "dir": "flat"
      },
      {
        "chunk": "vulnerable",
        "gloss": "易受攻击、暴露在外",
        "dir": "out"
      },
      {
        "chunk": "left to tackle",
        "gloss": "被留下独自应对（把担子丢给城市）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "Among other weaknesses",
        "judge": "钉范围：这只是众多缺陷中的一项"
      },
      {
        "word": "when",
        "judge": "钉范围：只在“被独自留下应对”这个前提下成立"
      },
      {
        "word": "therefore",
        "judge": "取前舍后：争议是因，脆弱是果，重心落在脆弱"
      }
    ],
    "reading": "城市 对 脏空气 只能自行出招，而这些措施政治上受攻击，方向反（作者质疑其可持续）",
    "predict": "若出题，正确项必是“城市层面措施有争议、难持久”方向",
    "gist10": "城市措施有争议难持久",
    "traps": [
      {
        "type": "偷换概念",
        "text": "这些措施在技术上不可行",
        "by": "politically contentious（是政治争议，非技术问题）"
      },
      {
        "type": "以偏概全",
        "text": "所有城市措施都注定失败",
        "by": "Among other weaknesses … vulnerable（只说脆弱，未说必败）"
      },
      {
        "type": "正反颠倒",
        "text": "城市独自应对效果最好",
        "by": "when left to … on their own（语境是被迫独自应对）"
      }
    ]
  },
  "y2020-r3-p3-s2": {
    "clauses": [
      "主句：That is (because …)",
      "表语/原因从句：they inevitably put the costs on to individual drivers rather than on to the car manufacturers",
      "定语从句：who must pay fees or buy better vehicles",
      "定语从句：whose cheating is the real cause of our toxic pollution",
      "非谓语（-ing）：cleaning the air（of 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "put … on to",
        "gloss": "把成本推到……身上",
        "dir": "out"
      },
      {
        "chunk": "must pay",
        "gloss": "必须承担费用（成本落到自己身上）",
        "dir": "in"
      },
      {
        "chunk": "buy better vehicles",
        "gloss": "买更清洁的车（把新车换进来）",
        "dir": "in"
      },
      {
        "chunk": "is the real cause",
        "gloss": "才是真正原因（判定）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "取前舍后：前半只是引子，重心在原因从句"
      },
      {
        "word": "rather than",
        "judge": "取前舍后：取车主、舍车企，取舍即立场"
      },
      {
        "word": "inevitably",
        "judge": "钉范围：把这种转嫁说成无法避免"
      }
    ],
    "reading": "政策 对 个体车主 转嫁成本、放过制造商，方向往外（把负担甩给车主）",
    "predict": "若出题，正确项必是“成本错配给车主、真凶是车企”方向",
    "gist10": "成本甩给车主放过车企",
    "traps": [
      {
        "type": "偷换概念",
        "text": "污染主要来自车主日常用车",
        "by": "whose cheating is the real cause"
      },
      {
        "type": "正反颠倒",
        "text": "治理成本由制造商承担",
        "by": "rather than on to the car manufacturers"
      },
      {
        "type": "无中生有",
        "text": "政府已起诉车企造假",
        "by": "cheating（只说造假是原因，未说追责）"
      }
    ]
  },
  "y2020-r3-p4-s1": {
    "clauses": [
      "主句：It is not hard (to imagine …)",
      "非谓语（不定式）：to imagine a similar reversal happening（真正主语）",
      "非谓语（现在分词）：happening（宾补）",
      "介词短语：in London（修饰 happening）"
    ],
    "verbs": [
      {
        "chunk": "is not hard",
        "gloss": "不难（判定）",
        "dir": "flat"
      },
      {
        "chunk": "imagine",
        "gloss": "想象、预判",
        "dir": "flat"
      },
      {
        "chunk": "a similar reversal",
        "gloss": "类似的政策反转（把现行政策推翻）",
        "dir": "out"
      },
      {
        "chunk": "happening",
        "gloss": "上演、发生",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "not hard",
        "judge": "钉范围：双重否定转强肯定，等于 easy to imagine"
      },
      {
        "word": "similar",
        "judge": "比较基准：与马德里那次反转同类"
      }
    ],
    "reading": "作者 对 伦敦 预判类似反转，方向中性偏反（暗示政策可能被推翻）",
    "predict": "若出题，正确项必是“伦敦可能出现同样的倒退”方向",
    "gist10": "伦敦或现同样反转",
    "traps": [
      {
        "type": "过度推断",
        "text": "伦敦已经发生了同样的反转",
        "by": "to imagine（只是想象，非事实）"
      },
      {
        "type": "偷换概念",
        "text": "伦敦照搬了马德里的限车措施",
        "by": "a similar reversal（被复制的是反转，不是措施）"
      },
      {
        "type": "正反颠倒",
        "text": "伦敦不会重蹈覆辙",
        "by": "not hard to imagine"
      }
    ]
  },
  "y2020-r3-p4-s2": {
    "clauses": [
      "主句：The zone is likely (to be a big issue)",
      "非谓语（不定式）：to be a big issue（作 likely 的补足）",
      "同位注解：（Ulez）与主语同指，无谓语",
      "介词短语：in next year's mayoral election"
    ],
    "verbs": [
      {
        "chunk": "is likely",
        "gloss": "很可能（推测）",
        "dir": "flat"
      },
      {
        "chunk": "to be",
        "gloss": "成为（判断）",
        "dir": "flat"
      },
      {
        "chunk": "emission",
        "gloss": "排放（把尾气排到外面）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "likely",
        "judge": "钉范围：只是可能性，不保证成真"
      },
      {
        "word": "next year's",
        "judge": "钉范围：把议题限定在明年那场选举"
      }
    ],
    "reading": "该区 对 市长选举 构成潜在议题，方向中性（尚未成为事实）",
    "predict": "若出题，正确项必是“Ulez 将成为选举争议点”方向",
    "gist10": "新区将成选举议题",
    "traps": [
      {
        "type": "过度推断",
        "text": "Ulez 一定会决定选举结果",
        "by": "likely to be a big issue（只是议题，不是结果）"
      },
      {
        "type": "偷换概念",
        "text": "Ulez 已经覆盖全伦敦",
        "by": "The new … zone（新设，范围本句未提）"
      },
      {
        "type": "无中生有",
        "text": "多数市民反对 Ulez",
        "by": "a big issue（议题不等于反对）"
      }
    ]
  },
  "y2020-r3-p4-s3": {
    "clauses": [
      "主句：it is sure to spark intense opposition",
      "条件状语从句：if Sadiq Khan wins and extends it to the North and South Circular roads",
      "方式状语从句：as he intends",
      "非谓语（不定式）：to spark intense opposition",
      "定语从句：who will then be affected"
    ],
    "verbs": [
      {
        "chunk": "wins",
        "gloss": "赢得选举（把选票收进来）",
        "dir": "in"
      },
      {
        "chunk": "extends",
        "gloss": "扩展（把管制范围推出去）",
        "dir": "out"
      },
      {
        "chunk": "is sure to spark",
        "gloss": "必定激起（把反弹引爆）",
        "dir": "out"
      },
      {
        "chunk": "will be affected",
        "gloss": "将受影响（被波及）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "And",
        "judge": "递进：在上句议题之上再叠一层条件"
      },
      {
        "word": "if",
        "judge": "钉范围：全部结论只在“赢得选举并扩区”时成立"
      },
      {
        "word": "as",
        "judge": "比较基准：按他本人的打算，等于 his intention"
      }
    ],
    "reading": "扩区 对 更多车主 施加限制并激起反对，方向往外（把负担甩给更大群体，反弹随之而来）",
    "predict": "若出题，正确项必是“扩区将招致强烈抵制”方向",
    "gist10": "扩区必招车主反对",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "扩区会赢得车主拥护",
        "by": "spark intense opposition"
      },
      {
        "type": "偷换概念",
        "text": "受影响的就是现有那批车主",
        "by": "the far larger number … who will then be affected（扩区后新增人群）"
      },
      {
        "type": "过度推断",
        "text": "汗因此一定连任",
        "by": "if Sadiq Khan wins（是前提条件，不是预测）"
      }
    ]
  },
  "y2020-r3-p5-s1": {
    "clauses": [
      "主句：It is not that …",
      "表语从句：measures such as London's Ulez are useless",
      "介词短语：such as London's Ulez（举例）",
      "本句无其他从句，无 to do / -ing / -ed 结构"
    ],
    "verbs": [
      {
        "chunk": "is not",
        "gloss": "不是（否定判断）",
        "dir": "flat"
      },
      {
        "chunk": "are useless",
        "gloss": "毫无用处（否定评价）",
        "dir": "flat"
      },
      {
        "chunk": "measures",
        "gloss": "采取的措施（把手段使出去）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "not that",
        "judge": "钉范围：把否定严格限定在“无用”这一说法上"
      },
      {
        "word": "such as",
        "judge": "钉范围：只指伦敦 Ulez 这一类措施，不是全部"
      }
    ],
    "reading": "作者 对 Ulez 类措施 否认“无用”，方向正（实为肯定其价值）",
    "predict": "若出题，正确项必是“作者认为这类措施有用”方向",
    "gist10": "措施并非无用",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者认为这些措施毫无用处",
        "by": "It's not that … useless"
      },
      {
        "type": "字面含义",
        "text": "作者否认存在这类措施",
        "by": "measures such as London's Ulez（承认存在，只否认无用）"
      },
      {
        "type": "以偏概全",
        "text": "作者认为这些措施完美有效",
        "by": "not … useless（只否认无用，未说万能）"
      }
    ]
  },
  "y2020-r3-p5-s2": {
    "clauses": [
      "省略句：Far from it（补全为 It is far from being useless）",
      "本句无从句",
      "非谓语：补全后为 being useless（动名词）",
      "显性成分只有 Far（副词）+ from it（介词短语）"
    ],
    "verbs": [
      {
        "chunk": "(it) is",
        "gloss": "补全的系动词：是这样",
        "dir": "flat"
      },
      {
        "chunk": "far from",
        "gloss": "远非（强烈否定上一判断）",
        "dir": "flat"
      },
      {
        "chunk": "(being) useless",
        "gloss": "补全的动名词：无用",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "far from",
        "judge": "取前舍后：把上一句的判断整体否掉，重心在“恰恰相反”"
      }
    ],
    "reading": "作者 对“无用论” 再加一层否定，方向正（强调措施确有用处）",
    "predict": "若出题，正确项必是“作者明确不认同无用论”方向",
    "gist10": "远非无用",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "作者承认这些措施无用",
        "by": "Far from it（强烈否定）"
      },
      {
        "type": "字面含义",
        "text": "这些措施离目标还很远",
        "by": "Far from it（是固定否定表达，非距离）"
      },
      {
        "type": "无中生有",
        "text": "措施已被证明完全有效",
        "by": "Far from it（只否认无用，未证有效程度）"
      }
    ]
  },
  "y2020-r3-p5-s3": {
    "clauses": [
      "主句：Local officials are using the levers",
      "定语从句：that are available to them",
      "非谓语（不定式）：to safeguard residents' health（目的状语）",
      "介词短语：in the face of a serious threat"
    ],
    "verbs": [
      {
        "chunk": "are using",
        "gloss": "正在动用（把手段使出去）",
        "dir": "out"
      },
      {
        "chunk": "are available",
        "gloss": "可用、可支配",
        "dir": "flat"
      },
      {
        "chunk": "to safeguard",
        "gloss": "守护（把健康护在里头）",
        "dir": "in"
      },
      {
        "chunk": "threat",
        "gloss": "威胁（压过来）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：只限“他们可动用”的那部分手段"
      },
      {
        "word": "in the face of",
        "judge": "钉范围：把行动背景限定在“严重威胁当前”"
      }
    ],
    "reading": "地方官员 对 居民健康 动用可用手段加以守护，方向往里（把保护收拢到居民身上）",
    "predict": "若出题，正确项必是“地方官员在尽力保护居民健康”方向",
    "gist10": "地方官全力护居民",
    "traps": [
      {
        "type": "偷换概念",
        "text": "官员在等国家政府出手",
        "by": "are using the levers that are available（是他们自己在动手）"
      },
      {
        "type": "过度推断",
        "text": "这些手段已彻底解决问题",
        "by": "to safeguard（表目的，非结果）"
      },
      {
        "type": "以偏概全",
        "text": "所有地方政府都这么干",
        "by": "Local officials（未量化，且下段说只能做这么多）"
      }
    ]
  },
  "y2020-r3-p5-s4": {
    "clauses": [
      "分句一：The zones do deliver some improvements to air quality",
      "分句二：the science tells us that …",
      "宾语从句：that that means real health benefits",
      "非谓语：本句无 to do / -ing / -ed 结构，deliver 与 means 均为谓语",
      "介词短语：to air quality（修饰 improvements）"
    ],
    "verbs": [
      {
        "chunk": "do deliver",
        "gloss": "确实带来（把改善给出去）",
        "dir": "out"
      },
      {
        "chunk": "tells",
        "gloss": "告知、给出结论",
        "dir": "out"
      },
      {
        "chunk": "means",
        "gloss": "意味着（指向结果）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "并列：实有效果 + 科学佐证，两层同向叠加"
      },
      {
        "word": "do",
        "judge": "钉范围：强调“确实”，但同时被 some 收在有限幅度内"
      },
      {
        "word": "some",
        "judge": "钉范围：只是部分改善，不是彻底解决"
      }
    ],
    "reading": "排放区 对 空气质量 带来有限但真实的改善，方向正（往外给出健康收益）",
    "predict": "若出题，正确项必是“措施确有健康收益但幅度有限”方向",
    "gist10": "措施确有健康收益",
    "traps": [
      {
        "type": "过度推断",
        "text": "这些区域已彻底解决污染",
        "by": "some improvements（只是部分改善）"
      },
      {
        "type": "正反颠倒",
        "text": "科学证明这些措施没有健康收益",
        "by": "real health benefits"
      },
      {
        "type": "偷换概念",
        "text": "收益指的是经济收益",
        "by": "health benefits 后的疾病清单（心梗、中风、早产）"
      }
    ]
  },
  "y2020-r3-p5-s5": {
    "clauses": [
      "省略句：Fewer untimely deaths（承接上句列举，无谓语）",
      "本句无从句",
      "非谓语：无显性非谓语",
      "中心词：deaths（fewer 修饰，untimely 定语）"
    ],
    "verbs": [
      {
        "chunk": "Fewer",
        "gloss": "更少（数量下降）",
        "dir": "flat"
      },
      {
        "chunk": "untimely deaths",
        "gloss": "过早死亡（人被病夺走）",
        "dir": "out"
      },
      {
        "chunk": "(there are)",
        "gloss": "补全的存在句：有",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Fewer",
        "judge": "比较基准：与上句列举的疾病数字相比，死亡数更少"
      }
    ],
    "reading": "空气改善 对 居民 意味着更少早死，方向正（把人命保住）",
    "predict": "若出题，正确项必是“健康收益最终体现在死亡减少”方向",
    "gist10": "早死人数减少",
    "traps": [
      {
        "type": "字面含义",
        "text": "死亡来得更早了",
        "by": "Fewer（是数量更少，不是时间更早）"
      },
      {
        "type": "以偏概全",
        "text": "这些疾病已经彻底消失",
        "by": "Fewer / less（只是减少，不是消除）"
      },
      {
        "type": "无中生有",
        "text": "本句给出了具体的下降比例",
        "by": "全句无任何数字"
      }
    ]
  },
  "y2020-r3-p6-s1": {
    "clauses": [
      "主句：mayors and councilors can only do so much",
      "定语从句：that is far bigger than any one city or town",
      "介词短语：about a problem",
      "非谓语：本句无 to do / -ing / -ed 结构"
    ],
    "verbs": [
      {
        "chunk": "can only do",
        "gloss": "只能做到（能力被封顶）",
        "dir": "in"
      },
      {
        "chunk": "is far bigger",
        "gloss": "远大于（规模对比）",
        "dir": "flat"
      },
      {
        "chunk": "than any one city",
        "gloss": "超过任何单个城市（比较基准）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "But",
        "judge": "取前舍后：前面的肯定退为让步，重心落在“能力有限”"
      },
      {
        "word": "only",
        "judge": "钉范围：把能力严格封在 so much 之内"
      },
      {
        "word": "than",
        "judge": "比较基准：问题的体量与单个城市相比"
      }
    ],
    "reading": "地方主政者 对 超大范围污染 只能有限作为，方向往里（能力被收窄）",
    "predict": "若出题，正确项必是“地方层面力有不逮、需更高层级出手”方向",
    "gist10": "地方能力终有上限",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "市长和议员完全能解决该问题",
        "by": "can only do so much"
      },
      {
        "type": "偷换概念",
        "text": "问题只影响某一个城市",
        "by": "far bigger than any one city or town"
      },
      {
        "type": "过度推断",
        "text": "地方政府什么都没做",
        "by": "can only do so much（是做而不够，非不做）"
      }
    ]
  },
  "y2020-r3-p6-s2": {
    "clauses": [
      "主句：They are acting",
      "原因状语从句：because national governments have failed to do so",
      "同位语：Britain's and others across Europe",
      "介词短语：across Europe"
    ],
    "verbs": [
      {
        "chunk": "are acting",
        "gloss": "正在行动（把措施做出去）",
        "dir": "out"
      },
      {
        "chunk": "have failed",
        "gloss": "未能做到（该给而没给，责任缺位）",
        "dir": "out"
      },
      {
        "chunk": "do so",
        "gloss": "这样做（替代 act）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "because",
        "judge": "取前舍后：行动是表象，重心在后面的责任归属"
      },
      {
        "word": "破折号同位",
        "judge": "钉范围：把“national governments”钉死为英国及欧洲各国"
      }
    ],
    "reading": "各国政府 对 治污 该为而未为，方向反（责任缺位，把担子留给地方）",
    "predict": "若出题，正确项必是“责任在国家政府而非地方”方向",
    "gist10": "中央失职地方补位",
    "traps": [
      {
        "type": "偷换概念",
        "text": "地方政府不肯行动",
        "by": "They are acting"
      },
      {
        "type": "答非所问",
        "text": "应为污染负责的是市民",
        "by": "national governments … have failed"
      },
      {
        "type": "无中生有",
        "text": "欧洲各国政府已立法治污",
        "by": "have failed to do so"
      }
    ]
  },
  "y2020-r3-p7-s1": {
    "clauses": [
      "主句：Restrictions are a response",
      "定语从句：that keep highly polluting cars out of certain areas",
      "同位语：city centres, “school streets”, even individual roads",
      "非谓语（不定式）：to properly enforce existing regulations / (to) require auto companies …（修饰 effort）",
      "非谓语（-ing / -ed）：polluting、existing 作定语，bring … into compliance 作 require 的宾补"
    ],
    "verbs": [
      {
        "chunk": "keep … out of",
        "gloss": "把……挡在……之外",
        "dir": "out"
      },
      {
        "chunk": "are a response",
        "gloss": "是对……的回应（判定性质）",
        "dir": "flat"
      },
      {
        "chunk": "enforce",
        "gloss": "执行（把法规压下去）",
        "dir": "in"
      },
      {
        "chunk": "require … to bring into compliance",
        "gloss": "要求车企合规（把车企收进规则）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "even",
        "judge": "递进：小到个别路段也算，强调限制已细到极致"
      },
      {
        "word": "and",
        "judge": "并列：执行法规与要求车企是同一份“更大努力”的两半"
      },
      {
        "word": "to the absence of",
        "judge": "取前舍后：真正该做的是更大努力，限行只是替补"
      }
    ],
    "reading": "限制措施 对 高污染车 形成围挡，方向往里（把车收在外面），本质是监管缺位的替代",
    "predict": "若出题，正确项必是“限行源于上级监管不力”方向",
    "gist10": "限行是监管缺位替补",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "限行是为了限制城市向外扩张",
        "by": "keep highly polluting cars out of certain areas"
      },
      {
        "type": "偷换概念",
        "text": "现有法规已足够严格，无需新规",
        "by": "the absence of a larger effort to properly enforce existing regulations（缺的是执行力度）"
      },
      {
        "type": "无中生有",
        "text": "车企已被强制整改到位",
        "by": "require auto companies to bring … into compliance（是应有之举，非已发生）"
      }
    ]
  },
  "y2020-r3-p7-s2": {
    "clauses": [
      "主句：Wales has introduced special low speed limits",
      "非谓语（不定式）：to minimise pollution（目的状语）",
      "本句无从句",
      "修饰成分：special low speed（定语链）"
    ],
    "verbs": [
      {
        "chunk": "has introduced",
        "gloss": "推出（把规定发出去）",
        "dir": "out"
      },
      {
        "chunk": "low speed limits",
        "gloss": "限速（把车速收住）",
        "dir": "in"
      },
      {
        "chunk": "to minimise",
        "gloss": "降到最低（把污染往下压）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "to minimise",
        "judge": "钉范围：交代推出限速的目的，不等于效果"
      }
    ],
    "reading": "威尔士 对 车速 设限以压低污染，方向往里（把速度与排放收住）",
    "predict": "若出题，正确项必是“地方只能另辟蹊径、手段零碎”方向",
    "gist10": "威尔士限速降污",
    "traps": [
      {
        "type": "偷换概念",
        "text": "威尔士禁止汽车通行",
        "by": "low speed limits（是限速，不是禁行）"
      },
      {
        "type": "过度推断",
        "text": "限速已彻底解决污染",
        "by": "to minimise（表目的，未讲结果）"
      },
      {
        "type": "答非所问",
        "text": "威尔士在执行欧盟统一标准",
        "by": "special … limits（自设特例，未提欧盟）"
      }
    ]
  },
  "y2020-r3-p7-s3": {
    "clauses": [
      "主句：We are doing everything but insist",
      "非谓语（省略 to 的不定式）：insist（与 do 并列，作 but 的宾语）",
      "宾语从句：that manufacturers clean up their cars（虚拟语气，省略 should）",
      "本句无其他从句"
    ],
    "verbs": [
      {
        "chunk": "are doing",
        "gloss": "在做（把事一件件做出去）",
        "dir": "out"
      },
      {
        "chunk": "insist",
        "gloss": "坚持要求（向车企施压）",
        "dir": "in"
      },
      {
        "chunk": "clean up",
        "gloss": "整治（把污染清除）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "but",
        "judge": "取前舍后：everything 全给，唯独这一项被排除"
      },
      {
        "word": "that",
        "judge": "钉范围：把“要求”的内容限定为车企整治自家车"
      }
    ],
    "reading": "我们 对 车企 唯独不肯施压，方向反（该收的没收，责任落空）",
    "predict": "若出题，正确项必是“应当强制车企达标”方向",
    "gist10": "独独不敢管车企",
    "traps": [
      {
        "type": "字面含义",
        "text": "我们做了所有事，也包括要求车企",
        "by": "but insist（but = 除了，把这一项排除）"
      },
      {
        "type": "正反颠倒",
        "text": "我们已经强制车企整改",
        "by": "insist（只是“坚持要求”，且 but 表明没做）"
      },
      {
        "type": "偷换概念",
        "text": "问题出在车主不配合",
        "by": "manufacturers … their cars（对象是制造商）"
      }
    ]
  }
};

window.KAOYAN_VERB_2020.reading4 = {
  "y2020-r4-p1-s1": {
    "clauses": [
      "主句：the attention has been rising steadily",
      "原因状语从句：Now that members of Generation Z are graduating college this spring",
      "插入句（独立分句）：the most commonly-accepted definition says …",
      "宾语从句：this generation was born after 1995",
      "固定短语作补充：give or take a year"
    ],
    "verbs": [
      {
        "chunk": "are graduating",
        "gloss": "即将毕业（走出校门）",
        "dir": "out"
      },
      {
        "chunk": "has been rising",
        "gloss": "持续上升（数值走高）",
        "dir": "flat"
      },
      {
        "chunk": "says",
        "gloss": "称、界定（陈述说法）",
        "dir": "flat"
      },
      {
        "chunk": "was born",
        "gloss": "出生（被动出身）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Now that",
        "judge": "钉范围：把关注升温的原因限定为「Z 世代毕业」"
      },
      {
        "word": "give or take",
        "judge": "钉范围：把出生年份的弹性限定在一年上下"
      }
    ],
    "reading": "Z 世代毕业 使 公众关注 持续升温，方向正（关注度往上走）",
    "predict": "若出题，正确项必是「这代人正获得越来越多关注」方向",
    "gist10": "这代人毕业引关注",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "公众对 Z 世代的关注正在降温",
        "by": "has been rising steadily"
      },
      {
        "type": "偷换概念",
        "text": "Z 世代就是 1995 年出生的人",
        "by": "born after 1995（是 1995 年之后）"
      },
      {
        "type": "无中生有",
        "text": "今年毕业的 Z 世代人数创下历史纪录",
        "by": "members … are graduating（只说毕业，未提人数）"
      }
    ]
  },
  "y2020-r4-p1-s2": {
    "clauses": [
      "主句：Gen Zs are about to hit the streets",
      "非谓语（-ing）：looking for work（伴随状语）",
      "定语从句：that's tighter than it's been in decades",
      "比较从句：than it's been (tighter) in decades"
    ],
    "verbs": [
      {
        "chunk": "are about to hit",
        "gloss": "即将涌上（街头）",
        "dir": "out"
      },
      {
        "chunk": "looking for",
        "gloss": "寻找（谋一份工作）",
        "dir": "flat"
      },
      {
        "chunk": "is tighter",
        "gloss": "更紧俏（供给端收紧）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "than",
        "judge": "比较基准：拿今年与过去几十年比紧俏程度"
      },
      {
        "word": "in decades",
        "judge": "钉范围：把「几十年」设为比较的时间区间"
      }
    ],
    "reading": "Z 世代 对 劳动力市场 发起求职冲击，方向中性（市场紧俏，机会与竞争并存）",
    "predict": "若出题，正确项必是「就业市场比多年来更紧俏」方向",
    "gist10": "毕业生涌入紧俏市场",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "劳动力市场比过去几十年宽松",
        "by": "tighter than"
      },
      {
        "type": "字面含义",
        "text": "Z 世代真的要露宿街头",
        "by": "hit the streets 是「上街求职」的固定说法"
      },
      {
        "type": "无中生有",
        "text": "市场紧张已经推高了失业率",
        "by": "tighter（只说供给紧，未提失业率）"
      }
    ]
  },
  "y2020-r4-p1-s3": {
    "clauses": [
      "主句：employers are planning on hiring more new graduates",
      "非谓语（-ing）：hiring about 17 percent more new graduates（作 planning on 的宾语）",
      "非谓语（-ed）：conducted by the National Association …（修饰 survey）",
      "比较成分：than last (year)"
    ],
    "verbs": [
      {
        "chunk": "are planning on",
        "gloss": "计划、打算",
        "dir": "flat"
      },
      {
        "chunk": "hiring",
        "gloss": "招聘（把人招进来）",
        "dir": "in"
      },
      {
        "chunk": "conducted",
        "gloss": "开展（实施调查）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "than",
        "judge": "比较基准：今年招聘量与去年对比"
      },
      {
        "word": "And",
        "judge": "递进：继续为「市场利好」补证据"
      }
    ],
    "reading": "雇主 对 应届毕业生 扩大招聘，方向正（用人需求增加）",
    "predict": "若出题，正确项必是「今年招聘规模大于去年」方向",
    "gist10": "雇主扩招应届生",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "今年雇主计划缩减应届生招聘",
        "by": "17 percent more … than last"
      },
      {
        "type": "偷换概念",
        "text": "17% 的岗位专门留给应届生",
        "by": "17 percent more（是比较增量，不是占比）"
      },
      {
        "type": "以偏概全",
        "text": "全美所有雇主都在扩招",
        "by": "a survey（只是一家机构做的一项调查）"
      }
    ]
  },
  "y2020-r4-p1-s4": {
    "clauses": [
      "主句：Everybody wants to know …",
      "非谓语（to do）：to know …（作 wants 的宾语）",
      "宾语从句（how 引导）：the people will differ from those",
      "定语从句：who will soon inhabit those empty office cubicles",
      "定语从句：who came before them"
    ],
    "verbs": [
      {
        "chunk": "wants to know",
        "gloss": "想知道（求答案）",
        "dir": "in"
      },
      {
        "chunk": "will inhabit",
        "gloss": "将进驻（占下工位）",
        "dir": "in"
      },
      {
        "chunk": "will differ from",
        "gloss": "与……不同",
        "dir": "flat"
      },
      {
        "chunk": "came before",
        "gloss": "先于他们出现（前辈）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "how",
        "judge": "钉范围：把「想知道」的内容限定为「差异的方式」"
      },
      {
        "word": "before",
        "judge": "比较基准：以「他们」为界划出前后两代人"
      }
    ],
    "reading": "公众 对 新一代 好奇其与前辈的差异，方向中性（只问差异，未判优劣）",
    "predict": "若出题，正确项必是「人们想了解新一代有何不同」方向",
    "gist10": "众人关注代际差异",
    "traps": [
      {
        "type": "答非所问",
        "text": "空工位的数量即将增加",
        "by": "want to know how … will differ（问的是差异，不是工位）"
      },
      {
        "type": "偷换概念",
        "text": "这些空工位是前辈留下的",
        "by": "who came before them（指人，未说工位归属）"
      },
      {
        "type": "过度推断",
        "text": "新一代一定比前辈更优秀",
        "by": "differ from（只讲不同，未讲优劣）"
      }
    ]
  },
  "y2020-r4-p2-s1": {
    "clauses": [
      "主句：the catchwords for Generation Z are practical and cautious",
      "条件状语从句：If “entitled” is the most common adjective …",
      "非谓语（-ed）：applied to millennials（修饰 adjective）",
      "同位语（含非谓语）：those born between 1981 and 1995"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定最常用）",
        "dir": "flat"
      },
      {
        "chunk": "applied to",
        "gloss": "被用来形容（往外贴标签）",
        "dir": "out"
      },
      {
        "chunk": "born",
        "gloss": "出生",
        "dir": "flat"
      },
      {
        "chunk": "are",
        "gloss": "是（给出定性）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "If",
        "judge": "钉范围：以「如果说」设定对照前提"
      },
      {
        "word": "fairly or not",
        "judge": "让步只取主句：插进来的让步不打乱主句判断"
      }
    ],
    "reading": "作者 对 两代人 各贴一个标签作对照，方向中性（Z 世代务实谨慎）",
    "predict": "若出题，正确项必是「Z 世代被形容为务实谨慎」方向",
    "gist10": "两代人标签截然不同",
    "traps": [
      {
        "type": "偷换概念",
        "text": "千禧一代确实就是理所应得",
        "by": "fairly or not（作者对这一标签存疑）"
      },
      {
        "type": "正反颠倒",
        "text": "Z 世代的标签是浮躁冒险",
        "by": "practical and cautious"
      },
      {
        "type": "无中生有",
        "text": "Z 世代出生于 1981 至 1995 年",
        "by": "those born between 1981 and 1995 说的是 millennials"
      }
    ]
  },
  "y2020-r4-p2-s2": {
    "clauses": [
      "主句：Generation Zs are clear-eyed, economic pragmatists",
      "介词短语作状语：According to the career counselors and experts",
      "定语从句：who study them"
    ],
    "verbs": [
      {
        "chunk": "study",
        "gloss": "研究（深入考察对象）",
        "dir": "in"
      },
      {
        "chunk": "are",
        "gloss": "是（贴上定性标签）",
        "dir": "flat"
      },
      {
        "chunk": "are clear-eyed",
        "gloss": "看得清醒（判断清明）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "According to",
        "judge": "钉范围：把结论限定为专家观点，而非作者自述"
      },
      {
        "word": "who",
        "judge": "钉范围：限定是「研究他们」的那批专家"
      }
    ],
    "reading": "专家 对 Z 世代 给出定性，方向中性（务实、清醒）",
    "predict": "若出题，正确项必是「Z 世代被评价为务实清醒」方向",
    "gist10": "专家称其务实清醒",
    "traps": [
      {
        "type": "偷换概念",
        "text": "所有年轻人都这么务实",
        "by": "Generation Zs（限定在 Z 世代）"
      },
      {
        "type": "无中生有",
        "text": "专家建议企业去迎合 Z 世代",
        "by": "are clear-eyed, economic pragmatists（只下定义，未给建议）"
      },
      {
        "type": "答非所问",
        "text": "专家用的是问卷调查法",
        "by": "who study them（未交代研究方法）"
      }
    ]
  },
  "y2020-r4-p2-s3": {
    "clauses": [
      "主句：Gen Zs know …",
      "宾语从句（what 引导）：an economic train wreck looks like …",
      "非谓语（-ing）：graduating into the best economy（Despite 后作让步状语）"
    ],
    "verbs": [
      {
        "chunk": "graduating into",
        "gloss": "毕业进入（踏进某个环境）",
        "dir": "in"
      },
      {
        "chunk": "know",
        "gloss": "知道（心里有底）",
        "dir": "flat"
      },
      {
        "chunk": "looks like",
        "gloss": "看起来像（描述样貌）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "Despite",
        "judge": "让步只取主句：经济好让路，「清楚灾难模样」才是重心"
      },
      {
        "word": "in the past 50 years",
        "judge": "钉范围：把「最好」限定在这段区间内"
      }
    ],
    "reading": "Z 世代 对 经济风险 心里有数，方向反（好光景下仍记得坏光景）",
    "predict": "若出题，正确项必是「他们清楚经济崩盘是什么样」方向",
    "gist10": "好经济下仍知风险",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Z 世代对经济前景一无所知",
        "by": "know what … looks like"
      },
      {
        "type": "过度推断",
        "text": "Z 世代断定经济马上就要崩盘",
        "by": "know … looks like（认得样子，未做预测）"
      },
      {
        "type": "偷换概念",
        "text": "他们毕业时经济最糟糕",
        "by": "the best economy"
      }
    ]
  },
  "y2020-r4-p2-s4": {
    "clauses": [
      "主句：They were impressionable kids",
      "定语从句（when 引导）：many of their parents lost their jobs or their life savings",
      "并列结构：lost A or B or both"
    ],
    "verbs": [
      {
        "chunk": "were",
        "gloss": "是（当时的状态）",
        "dir": "flat"
      },
      {
        "chunk": "lost their jobs",
        "gloss": "丢掉工作（被推出岗位）",
        "dir": "out"
      },
      {
        "chunk": "lost their life savings",
        "gloss": "失去毕生积蓄（被卷走）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "when",
        "judge": "钉范围：把时间锚定在 2008 年危机期间"
      },
      {
        "word": "or … or both",
        "judge": "递进：损失层层加码，可能两者兼有"
      }
    ],
    "reading": "金融危机 对 其父母 夺走工作与积蓄，方向反（家庭受重创）",
    "predict": "若出题，正确项必是「父母在危机中损失惨重」方向",
    "gist10": "危机中父母受重创",
    "traps": [
      {
        "type": "偷换概念",
        "text": "2008 年 Z 世代自己失了业",
        "by": "many of their parents lost their jobs（主语是父母）"
      },
      {
        "type": "以偏概全",
        "text": "所有父母都既失业又失积蓄",
        "by": "many … or … or both"
      },
      {
        "type": "过度推断",
        "text": "这场危机让他们一生贫困",
        "by": "were impressionable kids（只说当时年幼易受影响）"
      }
    ]
  },
  "y2020-r4-p2-s5": {
    "clauses": [
      "主句：They aren't interested",
      "介词短语：in taking any chances",
      "非谓语（-ing）：taking any chances（作介词 in 的宾语）"
    ],
    "verbs": [
      {
        "chunk": "are not",
        "gloss": "是（否定判定）",
        "dir": "flat"
      },
      {
        "chunk": "interested in",
        "gloss": "有意于（心思投向）",
        "dir": "in"
      },
      {
        "chunk": "taking chances",
        "gloss": "冒风险（把不确定揽上身）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "any",
        "judge": "钉范围：否定句里把「冒险」压到零"
      }
    ],
    "reading": "他们 对 风险 一律回避，方向反（拒绝冒险）",
    "predict": "若出题，正确项必是「Z 世代不愿冒任何风险」方向",
    "gist10": "他们拒绝冒险",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "他们很爱碰运气",
        "by": "aren't interested in taking any chances"
      },
      {
        "type": "字面含义",
        "text": "他们对任何机会都没兴趣",
        "by": "chances 在此指风险，不是机会"
      },
      {
        "type": "无中生有",
        "text": "他们害怕接受任何新工作",
        "by": "taking chances（只说不冒险，未说怕新工作）"
      }
    ]
  },
  "y2020-r4-p2-s6": {
    "clauses": [
      "主句：The booming economy seems …",
      "非谓语（to do）：to have done little（作 seems 的表语）",
      "非谓语（to do）：to assuage …（说明没起作用的方面）",
      "定语从句：who have college debt"
    ],
    "verbs": [
      {
        "chunk": "seems",
        "gloss": "似乎（判断，非事实断言）",
        "dir": "flat"
      },
      {
        "chunk": "to have done little",
        "gloss": "几乎没起作用（收效甚微）",
        "dir": "flat"
      },
      {
        "chunk": "to assuage",
        "gloss": "缓解（把焦虑压下去）",
        "dir": "in"
      },
      {
        "chunk": "have",
        "gloss": "背负（债务在身）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "especially",
        "judge": "递进：把范围收窄到负债者，程度加码"
      },
      {
        "word": "little",
        "judge": "钉范围：把效果压到近乎为零"
      }
    ],
    "reading": "繁荣经济 对 世代焦虑 几乎无缓解，方向反（预期落空）",
    "predict": "若出题，正确项必是「经济好转并未减轻焦虑」方向",
    "gist10": "繁荣难解世代焦虑",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "繁荣经济已经消除了他们的焦虑",
        "by": "done little to assuage"
      },
      {
        "type": "以偏概全",
        "text": "所有 Z 世代都背学贷",
        "by": "especially for those who have college debt"
      },
      {
        "type": "偷换概念",
        "text": "这种焦虑源于经济不景气",
        "by": "The booming economy（经济是繁荣的）"
      }
    ]
  },
  "y2020-r4-p2-s7": {
    "clauses": [
      "主句：College loan balances stand at a record $1.5 trillion",
      "介词短语作状语：according to the Federal Reserve"
    ],
    "verbs": [
      {
        "chunk": "stand at",
        "gloss": "达到、处于（某数值）",
        "dir": "flat"
      },
      {
        "chunk": "record",
        "gloss": "创纪录（数字冲到高点）",
        "dir": "out"
      },
      {
        "chunk": "according to",
        "gloss": "据……所述（引述来源）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "now",
        "judge": "钉范围：把数据锁定在当前时点"
      },
      {
        "word": "according to",
        "judge": "钉范围：把数字归于美联储，非作者估算"
      }
    ],
    "reading": "学贷余额 对 借贷者 形成创纪录负担，方向反（债务高企）",
    "predict": "若出题，正确项必是「学贷规模创下历史新高」方向",
    "gist10": "学贷余额创新高",
    "traps": [
      {
        "type": "偷换概念",
        "text": "美国居民储蓄达到 1.5 万亿美元",
        "by": "College loan balances（是贷款不是储蓄）"
      },
      {
        "type": "过度推断",
        "text": "每个学生都欠下 1.5 万亿美元",
        "by": "balances（是总额，不是人均）"
      },
      {
        "type": "无中生有",
        "text": "美联储将推出学贷减免政策",
        "by": "according to the Federal Reserve（只提供数据）"
      }
    ]
  },
  "y2020-r4-p3-s1": {
    "clauses": [
      "主句：One survey found that …",
      "宾语从句：88 percent of graduating seniors chose their major",
      "介词短语作方式状语：with a job in mind"
    ],
    "verbs": [
      {
        "chunk": "found",
        "gloss": "发现（拿出数据）",
        "dir": "flat"
      },
      {
        "chunk": "chose",
        "gloss": "选择（把专业定下来）",
        "dir": "in"
      },
      {
        "chunk": "with … in mind",
        "gloss": "心里装着（预先考虑）",
        "dir": "in"
      }
    ],
    "connectors": [
      {
        "word": "that",
        "judge": "钉范围：把 found 的内容限定为后面的数据结论"
      }
    ],
    "reading": "调查 对 毕业生 揭示择业导向，方向正（务实导向明确）",
    "predict": "若出题，正确项必是「多数人按就业前景选专业」方向",
    "gist10": "八成人按就业选专业",
    "traps": [
      {
        "type": "偷换概念",
        "text": "88% 的毕业生已经找到了工作",
        "by": "chose their major with a job in mind（是选专业时考虑就业）"
      },
      {
        "type": "以偏概全",
        "text": "所有毕业生都这么想",
        "by": "88 percent"
      },
      {
        "type": "无中生有",
        "text": "埃森哲调查了全美所有高校",
        "by": "One survey（只是一项调查）"
      }
    ]
  },
  "y2020-r4-p3-s2": {
    "clauses": [
      "主句：the career office found …",
      "宾语从句（省略 that）：the most desirable trait was the ability",
      "非谓语（to do）：to offer secure employment（修饰 ability）",
      "非谓语（-ed）：followed by …（补充排序）"
    ],
    "verbs": [
      {
        "chunk": "found",
        "gloss": "发现（给出调查结论）",
        "dir": "flat"
      },
      {
        "chunk": "was",
        "gloss": "是（判定为最看重）",
        "dir": "flat"
      },
      {
        "chunk": "to offer",
        "gloss": "提供（把保障给出去）",
        "dir": "out"
      },
      {
        "chunk": "followed by",
        "gloss": "紧随其后（排序在后）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "meanwhile",
        "judge": "递进：与前一项调查并列补充"
      },
      {
        "word": "followed by",
        "judge": "比较基准：按重要性排序，越往后越次要"
      }
    ],
    "reading": "学生 对 未来雇主 首重稳定保障，方向正（求稳求安）",
    "predict": "若出题，正确项必是「稳定就业最受看重」方向",
    "gist10": "学生最看重稳定就业",
    "traps": [
      {
        "type": "偷换概念",
        "text": "职业培训是学生最看重的特质",
        "by": "the most desirable trait … secure employment（培训排第二）"
      },
      {
        "type": "正反颠倒",
        "text": "学生最不在乎工作是否稳定",
        "by": "the most desirable trait"
      },
      {
        "type": "过度推断",
        "text": "佐治亚大学学生代表全美学生",
        "by": "University of Georgia students（只这一所学校）"
      }
    ]
  },
  "y2020-r4-p3-s3": {
    "clauses": [
      "主句：Job security or stability was the second most important career goal",
      "插入句：work-life balance was number one",
      "非谓语（-ed）：followed by …（补充排序）",
      "非谓语（-ing）：being dedicated to a cause（介词 of 后）",
      "非谓语（to do）：to feel good about …（与 of being 并列）"
    ],
    "verbs": [
      {
        "chunk": "was",
        "gloss": "是（排定名次）",
        "dir": "flat"
      },
      {
        "chunk": "was number one",
        "gloss": "排在第一位",
        "dir": "flat"
      },
      {
        "chunk": "followed by",
        "gloss": "紧随其后",
        "dir": "flat"
      },
      {
        "chunk": "being dedicated to",
        "gloss": "投身于（把自己交付出去）",
        "dir": "out"
      },
      {
        "chunk": "to feel good about",
        "gloss": "因……而感觉良好",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "or",
        "judge": "并列：把「工作保障」与「稳定性」视为同一目标"
      },
      {
        "word": "followed by",
        "judge": "比较基准：按重要性依次递减"
      }
    ],
    "reading": "毕业生 对 职业目标 排出次序，方向正（先求稳定后求意义）",
    "predict": "若出题，正确项必是「稳定排在意义感之前」方向",
    "gist10": "稳定居次意义随后",
    "traps": [
      {
        "type": "偷换概念",
        "text": "工作与生活的平衡排第二",
        "by": "was number one（它排的是第一）"
      },
      {
        "type": "正反颠倒",
        "text": "稳定性是学生最不看重的目标",
        "by": "the second most important"
      },
      {
        "type": "以偏概全",
        "text": "所有人都把稳定放在第一位",
        "by": "the second … number one（平衡才是第一）"
      }
    ]
  },
  "y2020-r4-p4-s1": {
    "clauses": [
      "主句：That's a big change",
      "介词短语作比较：from the previous generation"
    ],
    "verbs": [
      {
        "chunk": "is",
        "gloss": "是（判定为变化）",
        "dir": "flat"
      },
      {
        "chunk": "a big change",
        "gloss": "巨大转变（名词化的「变」）",
        "dir": "flat"
      },
      {
        "chunk": "from the previous generation",
        "gloss": "与上一代拉开距离",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "from",
        "judge": "比较基准：以上一代为参照系"
      }
    ],
    "reading": "这一代 对 上一代 形成明显反差，方向正（差异之大）",
    "predict": "若出题，正确项必是「Z 世代与千禧一代取向不同」方向",
    "gist10": "代际取向大变",
    "traps": [
      {
        "type": "无中生有",
        "text": "上一代人也同样求稳",
        "by": "a big change from the previous generation"
      },
      {
        "type": "过度推断",
        "text": "这是有史以来最大的变化",
        "by": "a big change（只说大，未说最大）"
      },
      {
        "type": "答非所问",
        "text": "变化发生在就业市场本身",
        "by": "That（指择业取向，不是市场）"
      }
    ]
  },
  "y2020-r4-p4-s2": {
    "clauses": [
      "主句（倒装）：notes Tanya Michelsen（即 Tanya Michelsen notes）",
      "定语从句：that conducts regular 60-day surveys of British youth",
      "定语从句：that might just as well apply to American youth",
      "复合形容词（非谓语来源）：UK-based（由被动结构压缩而成）"
    ],
    "verbs": [
      {
        "chunk": "wanted",
        "gloss": "想要（主动争取）",
        "dir": "in"
      },
      {
        "chunk": "notes",
        "gloss": "指出（陈述观点）",
        "dir": "flat"
      },
      {
        "chunk": "conducts",
        "gloss": "开展（实施调查）",
        "dir": "flat"
      },
      {
        "chunk": "might apply to",
        "gloss": "或许适用于（结论外推）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "that might just as well",
        "judge": "递进：把结论从英国青年推广到美国青年"
      }
    ],
    "reading": "专家 对 两代人 作出对比判断，方向中性（千禧一代更求灵活）",
    "predict": "若出题，正确项必是「千禧一代更看重灵活性」方向",
    "gist10": "千禧一代更求灵活",
    "traps": [
      {
        "type": "偷换概念",
        "text": "Z 世代更追求生活的灵活性",
        "by": "Millennials wanted more flexibility（主语是千禧一代）"
      },
      {
        "type": "过度推断",
        "text": "该结论已在美国得到验证",
        "by": "might just as well apply（只是「或许也适用」）"
      },
      {
        "type": "无中生有",
        "text": "调查每 60 天发布一次报告",
        "by": "60-day surveys（指调查周期，未说发布频率）"
      }
    ]
  },
  "y2020-r4-p4-s3": {
    "clauses": [
      "主句：Generation Zs are looking for more certainty and stability",
      "介词短语表原因：because of the rise of the gig economy"
    ],
    "verbs": [
      {
        "chunk": "are looking for",
        "gloss": "寻求（主动去找）",
        "dir": "in"
      },
      {
        "chunk": "the rise of",
        "gloss": "兴起、壮大（规模外扩）",
        "dir": "out"
      },
      {
        "chunk": "because of",
        "gloss": "因为（归因框架）",
        "dir": "flat"
      }
    ],
    "connectors": [
      {
        "word": "because of",
        "judge": "因果：把「求稳」归因于零工经济兴起"
      },
      {
        "word": "more",
        "judge": "比较基准：与过去相比要求更多"
      }
    ],
    "reading": "零工经济 对 Z 世代 造成不安，方向反（越不确定越求稳）",
    "predict": "若出题，正确项必是「零工经济促使其更求稳定」方向",
    "gist10": "零工经济催生求稳",
    "traps": [
      {
        "type": "正反颠倒",
        "text": "Z 世代更喜欢零工经济",
        "by": "because of the rise of the gig economy（是因其兴起而求稳）"
      },
      {
        "type": "偷换概念",
        "text": "他们追求的是更高的收入",
        "by": "certainty and stability"
      },
      {
        "type": "过度推断",
        "text": "零工经济将取代全职工作",
        "by": "the rise of（只说兴起，未说取代）"
      }
    ]
  },
  "y2020-r4-p4-s4": {
    "clauses": [
      "并列句一：They have troubles",
      "非谓语（-ing）：seeing a financial future（修饰 troubles）",
      "并列句二：they are quite risk averse"
    ],
    "verbs": [
      {
        "chunk": "have troubles",
        "gloss": "有困难（做不到）",
        "dir": "flat"
      },
      {
        "chunk": "seeing",
        "gloss": "看清、预见（把未来纳入视野）",
        "dir": "in"
      },
      {
        "chunk": "are risk averse",
        "gloss": "厌恶风险（把风险推开）",
        "dir": "out"
      }
    ],
    "connectors": [
      {
        "word": "and",
        "judge": "递进：两层表现并列叠加，同指求稳"
      },
      {
        "word": "quite",
        "judge": "钉范围：程度加码，限定为「相当」"
      }
    ],
    "reading": "他们 对 未来财务 看不清且怕风险，方向反（回避不确定性）",
    "predict": "若出题，正确项必是「Z 世代更保守、不愿冒险」方向",
    "gist10": "看不清未来怕风险",
    "traps": [
      {
        "type": "字面含义",
        "text": "他们对风险持相反态度",
        "by": "risk averse 是「厌恶风险」，averse 非「相反」"
      },
      {
        "type": "正反颠倒",
        "text": "他们乐于冒险博一个未来",
        "by": "risk averse"
      },
      {
        "type": "无中生有",
        "text": "他们没有任何储蓄",
        "by": "seeing a financial future（只是看不清前景）"
      }
    ]
  }
};
