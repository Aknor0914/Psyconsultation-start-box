/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Card } from "../types";

export const DEFAULT_CARDS: Card[] = [
  // 身体感受卡 (Body Cards)
  {
    id: "b1",
    category: "body",
    text: "胸口沉闷/有压抑感",
    emoji: "🫁",
    description: "觉得呼吸不够深，像压了一块石头"
  },
  {
    id: "b2",
    category: "body",
    text: "肩颈异常僵硬/酸痛",
    emoji: "🪵",
    description: "身体总是习惯性耸肩，难以彻底放松"
  },
  {
    id: "b3",
    category: "body",
    text: "肠胃不适/打结翻腾",
    emoji: "🤢",
    description: "紧张时肚子容易不舒服，胀气或隐痛"
  },
  {
    id: "b4",
    category: "body",
    text: "手脚冰凉/有发抖感",
    emoji: "🥶",
    description: "即使气温舒适，末梢依然冰凉甚至微微颤抖"
  },
  {
    id: "b5",
    category: "body",
    text: "心跳莫名加速/慌乱",
    emoji: "💓",
    description: "突然感到心跳漏拍、加速，伴随一阵心慌"
  },
  {
    id: "b6",
    category: "body",
    text: "浑身无力/疲惫空洞",
    emoji: "🔋",
    description: "感觉精力电量归零，骨子里透出疲劳感"
  },
  {
    id: "b7",
    category: "body",
    text: "大脑胀痛/神经紧绷",
    emoji: "🧠",
    description: "太阳穴隐隐作痛，思路乱，无法安静下来"
  },
  {
    id: "b8",
    category: "body",
    text: "身体悬浮/不真实感",
    emoji: "😶‍🌫️",
    description: "双脚像踩在棉花上，有点飘忽，游离在现实外"
  },

  // 时间线索卡 (Time Cards)
  {
    id: "t1",
    category: "time",
    text: "最近两周内突然爆发",
    emoji: "⚡",
    description: "以前状况还好，最近半个月由于某些原因突然明显化"
  },
  {
    id: "t2",
    category: "time",
    text: "持续数月/漫长背景音",
    emoji: "📅",
    description: "已经这种状态很久了，变成了生活的日常暗流"
  },
  {
    id: "t3",
    category: "time",
    text: "一到深夜或躺在床上时",
    emoji: "🌙",
    description: "白天的喧嚣退去，黑暗中各种思绪感受全涌上来了"
  },
  {
    id: "t4",
    category: "time",
    text: "清晨刚睁眼清醒的刹那",
    emoji: "🌅",
    description: "新的一天开始时，突然涌起莫名的空虚、沉重或焦虑"
  },
  {
    id: "t5",
    category: "time",
    text: "在某次重大转变之后",
    emoji: "🌀",
    description: "如毕业、入职、失恋、搬家等里程碑变故后开始的"
  },
  {
    id: "t6",
    category: "time",
    text: "断断续续/起伏不定",
    emoji: "🌊",
    description: "时好时坏，不知道什么时候它又悄悄冒出来"
  },
  {
    id: "t7",
    category: "time",
    text: "面临重大考验与截止前",
    emoji: "⏱️",
    description: "在有评定、考核、或限期任务压在头顶时明显"
  },

  // 人际关系卡 (Relation Cards)
  {
    id: "r1",
    category: "relation",
    text: "感到不被理解的孤独",
    emoji: "👤",
    description: "周围有人，但觉得没有人真正懂得或支持深处的我"
  },
  {
    id: "r2",
    category: "relation",
    text: "与家庭父母的摩擦束缚",
    emoji: "🏡",
    description: "原生家庭的期待过于沉重，或沟通容易引发暴躁摩擦"
  },
  {
    id: "r3",
    category: "relation",
    text: "与伴侣的情感隔阂/冷漠",
    emoji: "💔",
    description: "关系陷入瓶颈、沉默、或者是小心翼翼的疏离"
  },
  {
    id: "r4",
    category: "relation",
    text: "职场或社交孤立/竞争",
    emoji: "🏢",
    description: "职场人际关系紧绷，或是班级、团队里感到格格不入"
  },
  {
    id: "r5",
    category: "relation",
    text: "过度迎合他人的讨好感",
    emoji: "🤝",
    description: "总是满足别人、不敢拒绝，内心累积了好多委屈"
  },
  {
    id: "r6",
    category: "relation",
    text: "边界感被过度侵犯榨取",
    emoji: "🚧",
    description: "不习惯说‘不’，别人把麻烦都推给我，感觉负荷太大"
  },
  {
    id: "r7",
    category: "relation",
    text: "与昔日好友渐行渐远",
    emoji: "🍃",
    description: "慢慢失去共同话题，昔日真诚的友谊变成朋友圈的点赞"
  },

  // 生活场景卡 (Scene Cards)
  {
    id: "s1",
    category: "scene",
    text: "独自一人面对空房时",
    emoji: "🪑",
    description: "完全安静的环境里，无处可逃的孤寂感会包裹住我"
  },
  {
    id: "s2",
    category: "scene",
    text: "人声鼎沸的社交场合",
    emoji: "🎉",
    description: "聚会、饭局或公共场合中，常感到不知所措，需要扮演外向"
  },
  {
    id: "s3",
    category: "scene",
    text: "听到软件消息震动的瞬间",
    emoji: "💬",
    description: "手机一震动或听到提示音，心就猛地一沉，不想看消息"
  },
  {
    id: "s4",
    category: "scene",
    text: "走进工作场地或学校时",
    emoji: "🎒",
    description: "只要踏入那个空间，身体就会下意识地开启防御、紧绷"
  },
  {
    id: "s5",
    category: "scene",
    text: "躺在床上准备入睡前",
    emoji: "🛏️",
    description: "闭上眼睛后，未处理完的焦虑在脑子里像放电影一幕幕放"
  },
  {
    id: "s6",
    category: "scene",
    text: "处于考核、汇报、谈判中",
    emoji: "📊",
    description: "需要当众呈现自己或接受审视的场景，感到喉咙发紧"
  },
  {
    id: "s7",
    category: "scene",
    text: "通勤路上拥挤的车厢里",
    emoji: "🚇",
    description: "在人多密闭的空间，感到气闷，很想逃离这个水泥森林"
  },

  // 求助与期待卡 (Goal Cards)
  {
    id: "g1",
    category: "goal",
    text: "倾听，而不是评判对错",
    emoji: "👂",
    description: "不需要被指点，只想在一个完全安全、保密的空间诉说"
  },
  {
    id: "g2",
    category: "goal",
    text: "理清脑中乱成乱麻的思绪",
    emoji: "🪢",
    description: "事情太多情绪太乱，希望能有一个线索帮我一点点解开"
  },
  {
    id: "g3",
    category: "goal",
    text: "学会具体调节情绪的方法",
    emoji: "🧗",
    description: "希望掌握实用的心理技巧，在发作时能拉住自己，减轻松弛"
  },
  {
    id: "g4",
    category: "goal",
    text: "明白内心真正的恐惧与痛苦",
    emoji: "🔍",
    description: "我很疑惑为什么今天会这样，想探寻深层行为和情感的根源"
  },
  {
    id: "g5",
    category: "goal",
    text: "勇敢跨出这一步，做出抉择",
    emoji: "🪵",
    description: "处于痛苦折磨中却不敢动弹，想汲取力量打破目前的无解循环"
  },
  {
    id: "g6",
    category: "goal",
    text: "学会温和而坚定地树立边界",
    emoji: "🛡️",
    description: "想掌握说‘不’的权利，保护自己不被一味消耗"
  },
  {
    id: "g7",
    category: "goal",
    text: "重新拿回生活的主动掌控权",
    emoji: "⛵",
    description: "不想再随波逐流被动承受，希望能找回前进的方向感和自律性"
  },
  {
    id: "g8",
    category: "goal",
    text: "接纳自己的不完美与负能量",
    emoji: "🧘‍♀️",
    description: "停止无休止的自责与苛求，和受伤、疲惫、沮丧的自我握手言和"
  }
];
