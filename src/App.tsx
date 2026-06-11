/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SelectionState, DiaryEntry } from "./types";
import CardSelector from "./components/CardSelector";
import MoodChart from "./components/MoodChart";
import WordFrequencyView from "./components/WordFrequencyView";
import { 
  Sparkles, 
  BookOpen, 
  Trash2, 
  Save, 
  HelpCircle, 
  CloudRain, 
  Info, 
  History, 
  Activity, 
  PenTool, 
  ChevronRight, 
  CornerDownRight, 
  Check, 
  Smile, 
  LineChart, 
  RotateCcw,
  Volume2
} from "lucide-react";

// Mock entries to seed the database if the user has no logs, demonstrating insights immediately
const INITIAL_MOCK_DIARIES: DiaryEntry[] = [
  {
    id: "mock-1",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    title: "在深夜消息震动中寻找喘息",
    narrative: "每到深夜准备关灯睡觉躺在床上的那一刻，手机叮咚震动的声音总像一块巨石击中我的胸口。我常感到呼吸浅短，连肩颈也异常酸痛得发木。我不希望给别人添麻烦，也害怕别人觉得我不负责任，于是习惯性地去快速秒回。可是，脑子里一直在放电影，感觉电量已经见底、极其疲惫。我很想寻找具体调节情绪和应对在职场中高压焦虑的方法，夺回生活的主动掌舵权。",
    insights: [
      "请留意：深夜工作消息似乎是你焦虑的主要反射通道，试着在闭眼动作前10分钟给手机调为免打扰？",
      "肩颈发木是身体常年抗拒、防卫姿态的代偿。在工作空档试着做一下简单的沉肩吐气练习。",
      "害怕给他人添麻烦的愧疚潜意识里，是否有你对于‘我不够完美就会被抛弃’的投射？"
    ],
    cards: {
      bodyCards: ["胸口沉闷/有压抑感", "肩颈异常僵硬/酸痛", "浑身无力/疲惫空洞"],
      timeCards: ["一到深夜或躺在床上时", "面临重大考验与截止前"],
      relationCards: ["害怕给他人添麻烦的愧疚感", "面临职场人际摩擦"],
      sceneCards: ["听到软件消息震动的瞬间", "躺在床上准备入睡前"],
      goalCards: ["学会具体调节情绪的方法", "重新拿回生活的主动掌控权"]
    },
    customNotes: "最近手头项目要上线，每天晚上群里艾特我，真的头大，一秒也不得安生。",
    moodValue: 3,
    primaryEmotion: "焦虑"
  },
  {
    id: "mock-2",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    title: "关于家庭沟通与退缩感",
    narrative: "最近只要听到电话铃声，我的心跳就会一阵莫名加速、慌乱。特别是一回到原生家庭面对父母时，那种被审视和无处安放的压抑感就会卷土重来。我爱我的家人，却又觉得极其痛苦，哪怕独自一个人面对空旷房间也会陷入长久的冷清自责。这一次，我想明白自己到底在害怕和难过什么，我不想再过度迎合父母来换取虚假的和谐了。我想要学会勇敢跨出属于我的一小步。",
    insights: [
      "与父母的边界错位往往是由‘必须维持完美孩子’的观念带来的。父母的话代表他们的焦虑，并不等于你的真实属性。",
      "独自待着的时候涌起的自责，是否是把对家人的压抑怒火，反向对准了自己？",
      "心跳加速是一种战斗或逃跑反应，在不得不面对家庭摩擦前，进行3次4s吸气、4s呼气的规律吐纳，对神经有镇静功效。"
    ],
    cards: {
      bodyCards: ["心跳莫名加速/慌乱", "胸口沉闷/有压抑感"],
      timeCards: ["持续数月/漫长背景音"],
      relationCards: ["与家庭父母的摩擦束缚", "过度迎合他人的讨好感"],
      sceneCards: ["独自一人面对空房时", "走进工作场地或学校时"],
      goalCards: ["明白内心真正的恐惧与痛苦", "接纳自己的不完美与负能量"]
    },
    customNotes: "和老妈通完电话总是这样，他们一句‘为你好’让我无话可说，又满心苦涩。",
    moodValue: 5,
    primaryEmotion: "迷茫"
  },
  {
    id: "mock-3",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    title: "重建边界与微小的和解",
    narrative: "今天的情况似乎断断续续地有了一些好转。虽然胸口依然隐隐沉闷，但我的头脑已经开始有一些回血，呼吸稍微能够踩在实地上了。回想我总在人声鼎沸的公共交通、或拥挤通勤车厢里觉得呼吸局促，其实那是因为在那些狭窄里，我失去了最起码的安全边界。我想保护好我自己的能量。我正尝试接受自己并不是无所不能的，并学着用温和的心态和自己的负能量待在一起。",
    insights: [
      "非常棒的觉察，‘退后一步’或者接受状态起伏并不是妥协，而是重积电量的智慧姿态。",
      "在拥挤通勤车厢等密闭场景中，可以尝试将视线聚焦于一张卡片、或用耳机播放平缓频率的白噪音隔离感官超载。",
      "学会不自责地抱持自己的焦虑，这其实就已经是和完美主义最深处的和解。"
    ],
    cards: {
      bodyCards: ["胸口沉闷/有压抑感", "大脑胀痛/神经紧绷"],
      timeCards: ["断断续续/起伏不定"],
      relationCards: ["边界感被过度侵犯榨取"],
      sceneCards: ["通勤路上拥挤的车厢里"],
      goalCards: ["接纳自己的不完美与负能量", "倾听，而不是评判对错"]
    },
    customNotes: "今天开始试着上下班通勤戴降噪耳机，感觉世界安静了一大半，胸口没有平时那么难受了！",
    moodValue: 7,
    primaryEmotion: "释怀"
  }
];

const PRESET_EMOTIONS = ["焦虑", "无力", "迷茫", "郁闷", "自责", "委屈", "释怀", "平静", "愤怒", "期待"];

export default function App() {
  // --- STATE ---
  const [selectedCards, setSelectedCards] = useState<SelectionState>({
    bodyCards: [],
    timeCards: [],
    relationCards: [],
    sceneCards: [],
    goalCards: []
  });
  const [customNotes, setCustomNotes] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Synthesized result from API (can be edited by the user)
  const [activeTitle, setActiveTitle] = useState<string>("");
  const [activeNarrative, setActiveNarrative] = useState<string>("");
  const [activeInsights, setActiveInsights] = useState<string[]>([]);
  const [showResultCard, setShowResultCard] = useState<boolean>(false);

  // Form states during save diary
  const [moodValue, setMoodValue] = useState<number>(6);
  const [emotionTag, setEmotionTag] = useState<string>("平静");
  const [isSavedSuccessfully, setIsSavedSuccessfully] = useState<boolean>(false);

  // History/Diary entries
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [selectedDiaryId, setSelectedDiaryId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  // Tabs for switching main view dashboards on desktop
  const [activeDashboardTab, setActiveDashboardTab] = useState<"workspace" | "history" | "insights">("workspace");

  // --- PERSISTENCE ---
  useEffect(() => {
    try {
      const stored = localStorage.getItem("psych_starter_diaries");
      if (stored) {
        setDiaries(JSON.parse(stored));
      } else {
        // First load seeding
        localStorage.setItem("psych_starter_diaries", JSON.stringify(INITIAL_MOCK_DIARIES));
        setDiaries(INITIAL_MOCK_DIARIES);
      }
    } catch (e) {
      console.error("Local storage initialization failed:", e);
    }
  }, []);

  const saveDiariesToLocalStorage = (updated: DiaryEntry[]) => {
    try {
      localStorage.setItem("psych_starter_diaries", JSON.stringify(updated));
      setDiaries(updated);
    } catch (e) {
      console.error("Failed saving to Local Storage:", e);
    }
  };

  // --- ACTIONS ---
  // Toggle card choice
  const handleToggleCard = (cat: "body" | "time" | "relation" | "scene" | "goal", cardText: string) => {
    setSelectedCards((prev) => {
      const listKey = `${cat}Cards` as keyof SelectionState;
      const currentList = prev[listKey];
      const isSelected = currentList.includes(cardText);
      const updatedList = isSelected
        ? currentList.filter((t) => t !== cardText)
        : [...currentList, cardText];

      return {
        ...prev,
        [listKey]: updatedList
      };
    });
  };

  // Total selected count
  const totalSelectedCount = 
    selectedCards.bodyCards.length + 
    selectedCards.timeCards.length + 
    selectedCards.relationCards.length + 
    selectedCards.sceneCards.length + 
    selectedCards.goalCards.length;

  // Clear selections
  const handleClearSelections = () => {
    setSelectedCards({
      bodyCards: [],
      timeCards: [],
      relationCards: [],
      sceneCards: [],
      goalCards: []
    });
    setCustomNotes("");
    setErrorMessage("");
  };

  // Synthesize narrative using server endpoint (calls Gemini)
  const handleSynthesizeNarrative = async () => {
    if (totalSelectedCount === 0) {
      setErrorMessage("请先选择至少 1 张主题卡片作为叙述的引子。");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    setIsSavedSuccessfully(false);
    
    // Simulate comforting psychological synthesis step indicators
    const loadingIndicators = [
      "正在链接你所点选的身体感觉...",
      "正在串联时间周期与场景线索...",
      "正在解读内在关系磁场...",
      "整合你的求助期待，心灵钥匙正在合拢..."
    ];

    let stepIdx = 0;
    setLoadingStep(loadingIndicators[0]);
    const stepInterval = setInterval(() => {
      stepIdx++;
      if (stepIdx < loadingIndicators.length) {
        setLoadingStep(loadingIndicators[stepIdx]);
      }
    }, 1200);

    try {
      const response = await fetch("/api/generate-narrative", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cards: selectedCards,
          customNotes
        })
      });

      clearInterval(stepInterval);

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || "连接服务器失败，可能未正确配置 API Key。");
      }

      const result = await response.json();
      
      // Update states
      setActiveTitle(result.title || "我的心理探索专题");
      setActiveNarrative(result.narrative || "");
      setActiveInsights(result.insights || []);
      
      // Open result screen
      setShowResultCard(true);
      // Automatically focus or scroll to result card
      setTimeout(() => {
        document.getElementById("narrative-result-card")?.scrollIntoView({ behavior: "smooth" });
      }, 100);

    } catch (err: any) {
      clearInterval(stepInterval);
      console.error(err);
      setErrorMessage(err.message || "由于网络或者服务配置原因，心灵合成中断。");
    } finally {
      setIsLoading(false);
    }
  };

  // Save editable narrative into diaries list
  const handleSaveToDiary = () => {
    if (!activeNarrative.trim()) return;

    const newEntry: DiaryEntry = {
      id: "diary-" + Date.now(),
      timestamp: new Date().toISOString(),
      title: activeTitle.trim() || "心理探索简述",
      narrative: activeNarrative,
      insights: activeInsights,
      cards: { ...selectedCards },
      customNotes: customNotes.trim() || undefined,
      moodValue: moodValue,
      primaryEmotion: emotionTag
    };

    const updated = [newEntry, ...diaries];
    saveDiariesToLocalStorage(updated);
    
    setIsSavedSuccessfully(true);
    
    // Auto-show success banner, then shift view to archive
    setTimeout(() => {
      setIsSavedSuccessfully(false);
      // Highlight the diary page
      setActiveDashboardTab("history");
      setSelectedDiaryId(newEntry.id);
      // Smooth reset builder card
      setShowResultCard(false);
      handleClearSelections();
    }, 1500);
  };

  // Delete an entry
  const handleDeleteDiary = (id: string) => {
    if (confirm("确定要删除这篇心灵自白日记吗？该操作不可撤销。")) {
      const updated = diaries.filter((d) => d.id !== id);
      saveDiariesToLocalStorage(updated);
      if (selectedDiaryId === id) {
        setSelectedDiaryId(null);
      }
    }
  };

  // Clear all data
  const handleResetAllData = () => {
    if (confirm("确定要清除所有的日记记录吗？这将恢复为系统预设的初始心灵日志，清除你之前保存的自定义叙述。")) {
      saveDiariesToLocalStorage(INITIAL_MOCK_DIARIES);
      setSelectedDiaryId(null);
      setSearchTerm("");
    }
  };

  // Filtered list of diaries based on search keyword
  const filteredDiaries = diaries.filter((diary) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.trim().toLowerCase();
    
    // Check key texts
    const textFieldsMatch = 
      diary.title.toLowerCase().includes(term) || 
      diary.narrative.toLowerCase().includes(term) ||
      (diary.customNotes && diary.customNotes.toLowerCase().includes(term));
      
    // Check selected card text
    const cardsMatch = [
      ...diary.cards.bodyCards,
      ...diary.cards.timeCards,
      ...diary.cards.relationCards,
      ...diary.cards.sceneCards,
      ...diary.cards.goalCards
    ].some(card => card.toLowerCase().includes(term));

    return textFieldsMatch || cardsMatch || diary.primaryEmotion.includes(term);
  });

  return (
    <div className="min-h-screen bg-[#F9F8F3] text-[#4A4A3D] flex flex-col font-sans" id="applet-root">
      {/* Top Serene Header */}
      <header className="bg-[#EFEDE4] border-b border-[#DEDBCF] py-5 px-6 sticky top-0 z-30 shadow-xs" id="applet-navbar">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo & Meta */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#A3B18A] rounded-xl flex items-center justify-center text-white shadow-xs font-sans" id="logo-icon">
              <Sparkles className="w-5 h-5 text-[#FEFAE0] animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-serif font-bold tracking-tight text-[#5A5A40] md:text-base">心理咨询启动盒</h1>
                <span className="text-[9px] bg-[#E9EDC9] text-[#5A5A40] font-mono py-0.5 px-2 rounded-full font-bold">PSY-BOX v1.2</span>
              </div>
              <p className="text-xs text-[#8E8E7A] mt-0.5 font-light">搭建从模糊体验、零碎感觉走向清晰第一人称表达的心灵桥梁</p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <div className="flex bg-[#E4E2D5] p-1 rounded-xl border border-[#DEDBCF]" id="nav-tabs-wrapper">
            <button
              onClick={() => setActiveDashboardTab("workspace")}
              className={`flex items-center gap-1.5 py-1.5 px-4 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeDashboardTab === "workspace"
                  ? "bg-[#F9F8F3] text-[#5A5A40] shadow-xs"
                  : "text-[#8E8E7A] hover:text-[#5A5A40]"
              }`}
            >
              <PenTool className="w-3.5 h-3.5 text-[#5A5A40]" />
              卡片沙盒室
            </button>
            <button
              onClick={() => setActiveDashboardTab("history")}
              className={`flex items-center gap-1.5 py-1.5 px-4 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeDashboardTab === "history"
                  ? "bg-[#F9F8F3] text-[#5A5A40] shadow-xs"
                  : "text-[#8E8E7A] hover:text-[#5A5A40]"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#5A5A40]" />
              自白日记簿
              {diaries.length > 0 && (
                <span className="bg-[#EFEDE4] text-[#5A5A40] text-[9px] px-1.5 rounded-full font-bold">{diaries.length}</span>
              )}
            </button>
            <button
              onClick={() => setActiveDashboardTab("insights")}
              className={`flex items-center gap-1.5 py-1.5 px-4 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeDashboardTab === "insights"
                  ? "bg-[#F9F8F3] text-[#5A5A40] shadow-xs"
                  : "text-[#8E8E7A] hover:text-[#5A5A40]"
              }`}
            >
              <LineChart className="w-3.5 h-3.5 text-[#5A5A40]" />
              潜意识洞察
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6" id="workbench-layout">
        
        {/* Workspace Hub (Tab 1) */}
        {activeDashboardTab === "workspace" && (
          <>
            {/* Left side: Card selection grid */}
            <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
              
              {/* Box Welcome Banner */}
              <div className="bg-[#EFEDE4] text-[#4A4A3D] rounded-3xl p-6 shadow-xs border border-[#DEDBCF] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1 pr-4">
                  <h2 className="text-base font-serif font-bold text-[#5A5A40] flex items-center gap-1.5">
                    🌿 欢迎使用心理咨询启动盒
                  </h2>
                  <p className="text-xs text-[#6B6B54] leading-relaxed font-sans">
                    当你走向咨询或需要自省时，体验往往是含糊甚至沉重的。选择这套特别设计的卡片，我们会协助你将身体感受、时间脉络、人际纠结、环境场景和求助目标穿针引线，串联成一副属于你的<b>心灵叙述卡</b>。
                  </p>
                </div>
                {totalSelectedCount > 0 && (
                  <button
                    onClick={handleClearSelections}
                    className="shrink-0 flex items-center gap-1 bg-white hover:bg-[#F9F8F3] border border-[#DEDBCF] py-1.5 px-3.5 rounded-xl text-xs font-semibold text-[#5A5A40] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#A3B18A]" />
                    重置自白盒子
                  </button>
                )}
              </div>

              {/* Selector Board */}
              <CardSelector selection={selectedCards} onToggleCard={handleToggleCard} />

              {/* Free Text Note Box */}
              <div className="bg-white rounded-[2rem] border border-[#E9E9E0] p-6 shadow-xs">
                <h3 className="text-sm font-serif font-bold text-[#5A5A40] flex items-center gap-1.5 mb-2">
                  <PenTool className="w-4 h-4 text-[#A3B18A]" />
                  零碎细节与心事补充 (任意输入，选填)
                </h3>
                <p className="text-xs text-[#8E8E7A] mb-3 font-sans">
                  如果某些卡片未能言尽，你可以在此写入当下的零星想法、甚至任意发脾气/碎碎念，这能让AI写出的心里话更精细。
                </p>
                <textarea
                  id="custom-notes-input"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="例：今天中午开会，项目经理的一句话让我特别感到自责... 或者可以说说这周最让你抓狂的一瞬间..."
                  className="w-full h-24 p-3.5 rounded-2xl border border-[#DEDBCF] focus:border-[#A3B18A] text-xs font-sans text-[#4A4A3D] bg-[#F9F8F3]/50 focus:bg-white focus:outline-hidden transition-all duration-300"
                />
              </div>
            </div>

            {/* Right side: Selection summary, trigger, and output cards */}
            <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
              
              {/* Cards Dock Drawer */}
              <div className="bg-white rounded-[2rem] border border-[#E9E9E0] p-6 shadow-xs relative" id="selected-cards-drawer">
                <h3 className="text-sm font-serif font-bold text-[#5A5A40] flex items-center gap-1.5 mb-3">
                  <Activity className="w-4 h-4 text-[#A3B18A] animate-pulse" />
                  当前已选启动卡
                  <span className="font-mono bg-[#EFEDE4] text-[#5A5A40] text-xs py-0.5 px-2 rounded-full ml-auto font-bold">
                    {totalSelectedCount} 张
                  </span>
                </h3>

                {totalSelectedCount === 0 ? (
                  <div className="py-8 text-center text-[#8E8E7A] border border-[#DEDBCF] border-dashed rounded-2xl">
                    <CloudRain className="w-8 h-8 text-[#B0B09E] mx-auto mb-2 animate-bounce" />
                    <p className="text-xs font-serif font-medium">你现在的盒子里是空的</p>
                    <p className="text-[10px] mt-1 text-[#8E8E7A]">请点击左侧卡片堆，挑选匹配你感受的卡片</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                    {/* Category specific lists */}
                    {Object.entries({
                      "body": { label: "身体", list: selectedCards.bodyCards, color: "text-[#5A5A40] bg-[#A3B18A]/15 border-[#A3B18A]/30" },
                      "time": { label: "时间", list: selectedCards.timeCards, color: "text-[#5A5A40] bg-[#CCD5AE]/15 border-[#CCD5AE]/40" },
                      "relation": { label: "人际", list: selectedCards.relationCards, color: "text-[#6B5A3C] bg-[#FEFAE0] border-[#E9EDC9]" },
                      "scene": { label: "场景", list: selectedCards.sceneCards, color: "text-[#5A5A40] bg-[#E9EDC9]/35 border-[#E9EDC9]/80" },
                      "goal": { label: "目的", list: selectedCards.goalCards, color: "text-[#5A5A40] bg-[#EFEDE4] border-[#DEDBCF]" }
                    }).map(([key, data]) => {
                      if (data.list.length === 0) return null;
                      return (
                        <div key={key} className="space-y-1">
                          <span className="text-[10px] text-[#8E8E7A] tracking-wider font-semibold uppercase">{data.label}：</span>
                          <div className="flex flex-wrap gap-1.5">
                            {data.list.map((item, i) => (
                              <span key={i} className={`text-[11px] py-1 px-2.5 rounded-lg border font-medium ${data.color}`}>
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Synthesis Action Trigger */}
                <div className="mt-5 pt-4 border-t border-[#EFEDE4]">
                  <button
                    onClick={handleSynthesizeNarrative}
                    disabled={totalSelectedCount === 0 || isLoading}
                    className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer text-xs font-semibold text-white tracking-wide transition-all duration-300 shadow-xs ${
                      totalSelectedCount === 0
                        ? "bg-[#E4E2D5] text-[#8E8E7A] cursor-not-allowed shadow-none"
                        : "bg-[#5A5A40] hover:bg-[#3F3F2D] hover:-translate-y-0.5 active:translate-y-0 shadow-xs shadow-[#5A5A40]/10"
                    }`}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-1.5">
                        <svg className="animate-spin -ml-1 mr-3 h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>连接心灵中...</span>
                      </div>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-[#FEFAE0]" />
                        <span>自动合成心灵自白</span>
                      </>
                    )}
                  </button>
                  {errorMessage && (
                    <p className="mt-3 text-xs text-[#8E8E7A] leading-normal text-center bg-[#FEFAE0] p-2 rounded-lg border border-[#E9EDC9]">
                      {errorMessage}
                    </p>
                  )}
                </div>
              </div>

              {/* Waiting Loading Card Backdrop */}
              {isLoading && (
                <div className="bg-[#A3B18A]/5 whitespace-pre-line text-xs font-sans text-[#5A5A40] p-5 rounded-2xl border border-[#A3B18A]/20 flex flex-col items-center justify-center text-center py-10 animate-pulse">
                  <Activity className="w-8 h-8 text-[#A3B18A] mb-3 animate-spin" />
                  <p className="font-serif font-bold">{loadingStep}</p>
                  <p className="text-[10px] text-[#8E8E7A] mt-2 max-w-[200px]">正在利用叙事学同理引擎整理内在感受，请稍付片刻耐心...</p>
                </div>
              )}

              {/* Result Self-Disclosure Editable Parchment Box */}
              {!isLoading && showResultCard && (
                <div 
                  id="narrative-result-card"
                  className="bg-white rounded-[2rem] border-2 border-[#A3B18A] p-6 shadow-md shadow-[#A3B18A]/5 relative overflow-hidden"
                >
                  {/* Design ribbon indicators */}
                  <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden">
                    <div className="absolute top-2.5 -right-6 text-[8px] uppercase tracking-widest bg-[#A3B18A] text-white py-1 w-24 text-center select-none rotate-45 font-bold">
                      Editable
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] text-[#8E8E7A] font-mono tracking-wider mb-2 font-bold uppercase">
                    <PenTool className="w-3.5 h-3.5 text-[#5A5A40]" />
                    <span>心灵桥梁 • 自白叙说卡 (可自由修改)</span>
                  </div>

                  {/* Editable Title */}
                  <div className="mb-3">
                    <input
                      type="text"
                      className="w-full text-base font-serif font-bold text-[#5A5A40] bg-transparent border-b border-dashed border-[#DEDBCF] focus:border-[#A3B18A] focus:outline-hidden py-1"
                      value={activeTitle}
                      onChange={(e) => setActiveTitle(e.target.value)}
                      placeholder="自白卡主题..."
                    />
                  </div>

                  {/* Narrative Body Text (Completely Editable by user as requested) */}
                  <textarea
                    value={activeNarrative}
                    onChange={(e) => setActiveNarrative(e.target.value)}
                    className="w-full min-h-64 p-3.5 border border-[#E9E9E0] focus:border-[#A3B18A] rounded-xl bg-[#F9F8F3]/50 focus:bg-white text-xs text-[#4A4A3D] leading-relaxed font-sans placeholder-[#8E8E7A] focus:outline-hidden transition-all duration-300"
                    placeholder="心灵自白卡内容，可以直接在这里修改、添加或删除文字..."
                  />

                  {/* Empathetic reflection block */}
                  {activeInsights && activeInsights.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-[#EFEDE4] space-y-2">
                      <h4 className="text-[11px] font-serif font-bold text-[#5A5A40] uppercase flex items-center gap-1">
                        <Info className="w-3 h-3 text-[#A3B18A]" />
                        叙事建议 & 觉察提问：
                      </h4>
                      <ol className="list-decimal pl-4 text-[10px] text-[#6B6B54] space-y-1.5 leading-relaxed">
                        {activeInsights.map((insight, index) => (
                           <li key={index}>{insight}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Recording Setup Interface */}
                  <div className="mt-5 pt-4 border-t-2 border-[#DEDBCF] space-y-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-serif font-bold text-[#5A5A40] flex justify-between items-center">
                        <span>此刻心情指数 (平静度)：</span>
                        <span className="font-mono text-[#5A5A40] font-bold text-sm bg-[#E9EDC9] px-2 py-0.5 rounded">{moodValue}/10</span>
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={moodValue}
                        onChange={(e) => setMoodValue(parseInt(e.target.value))}
                        className="w-full accent-[#A3B18A] h-1 bg-[#EFEDE4] rounded-lg cursor-pointer"
                      />
                      <div className="flex justify-between text-[9px] text-[#8E8E7A] font-medium px-0.5">
                        <span>1 很累/痛苦</span>
                        <span>5 一般</span>
                        <span>10 平静安宁</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-serif font-bold text-[#5A5A40]">选择或输入最贴切的情绪标签：</span>
                      <div className="flex flex-wrap gap-1">
                        {PRESET_EMOTIONS.map((label) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => setEmotionTag(label)}
                            className={`text-[10px] py-1 px-2.5 rounded-lg border font-medium cursor-pointer transition-colors ${
                              emotionTag === label
                                ? "bg-[#A3B18A] border-[#A3B18A] text-white font-semibold"
                                : "bg-[#F9F8F3] hover:bg-[#EFEDE4] border-[#DEDBCF] text-[#8E8E7A]"
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span className="text-[10px] text-[#8E8E7A]">手写自定义：</span>
                        <input
                          type="text"
                          maxLength={10}
                          value={emotionTag}
                          onChange={(e) => setEmotionTag(e.target.value)}
                          placeholder="输入其他情绪字..."
                          className="flex-1 bg-[#F9F8F3] border border-[#DEDBCF] rounded-lg py-1 px-2 text-[10px] focus:outline-hidden focus:border-[#A3B18A] text-[#4A4A3D]"
                        />
                      </div>
                    </div>

                    {/* Commit Save Button */}
                    <button
                      onClick={handleSaveToDiary}
                      className="w-full mt-2 py-3 px-4 bg-[#5A5A40] hover:bg-[#3F3F2D] text-white rounded-xl text-xs font-bold transition-transform shadow-xs hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4 text-[#FEFAE0]" />
                      <span>保存心灵日记（永久留档）</span>
                    </button>

                    {isSavedSuccessfully && (
                      <div className="bg-[#FEFAE0] border border-[#E9EDC9] text-[#5A5A40] text-xs font-medium p-3 rounded-xl text-center flex items-center justify-center gap-1.5 animate-fade-in">
                        <Check className="w-4 h-4 text-[#A3B18A] stroke-[3px]" />
                        <span>自白日记保存成功！已载入你的心旅历程中。</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* History Diary Room (Tab 2) */}
        {activeDashboardTab === "history" && (
          <div className="col-span-1 lg:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Left Column: Log index cards */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <div className="bg-white rounded-[2rem] border border-[#E9E9E0] p-5 shadow-xs">
                {/* Search box to filter entries */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-serif font-bold text-[#5A5A40] shrink-0">查找自白：</span>
                  <input
                    type="search"
                    placeholder="输入心情、词汇或内容搜索..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 bg-[#F9F8F3] hover:bg-[#EFEDE4]/50 focus:bg-white border border-[#DEDBCF] rounded-xl py-2 px-3 text-xs focus:outline-hidden transition-all duration-300 text-[#4A4A3D]"
                  />
                  {searchTerm && (
                    <button 
                      onClick={() => setSearchTerm("")} 
                      className="text-xs text-[#8E8E7A] hover:text-[#A3B18A] font-semibold cursor-pointer underline shrink-0"
                    >
                      清除
                    </button>
                  )}
                </div>

                {/* Subtitle counter */}
                <div className="flex justify-between items-center text-xs text-[#8E8E7A] mb-3 border-b border-[#EFEDE4] pb-2">
                  <span>共找到 {filteredDiaries.length} 篇日记</span>
                  {diaries.length > 0 && (
                    <button
                      onClick={handleResetAllData}
                      className="text-[10px] text-red-600 hover:text-red-800 hover:underline font-semibold cursor-pointer"
                    >
                      清空我的全库
                    </button>
                  )}
                </div>

                {/* Vertical lists of entries summary */}
                {filteredDiaries.length === 0 ? (
                  <div className="text-center py-12 text-[#8E8E7A]">
                    <CloudRain className="w-10 h-10 mx-auto text-[#B0B09E] animate-bounce mb-2" />
                    <p className="text-xs font-serif font-semibold">未搜索到对应的自白日志</p>
                    <p className="text-[10px] mt-1 text-[#8E8E7A]">试着敲击其他关键字，或在沙盒卡中重新合成</p>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                    {filteredDiaries.map((diary) => {
                      const isSelected = selectedDiaryId === diary.id;
                      const dateObj = new Date(diary.timestamp);
                      const formattedDate = dateObj.toLocaleDateString("zh-CN", {
                        month: "long",
                        day: "numeric"
                      });

                      return (
                        <div
                          key={diary.id}
                          id={`history-item-lnk-${diary.id}`}
                          onClick={() => setSelectedDiaryId(diary.id)}
                          className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all duration-300 relative group ${
                            isSelected
                              ? "bg-[#A3B18A] border-[#A3B18A] text-white shadow-md shadow-[#A3B18A]/10 scale-[1.01]"
                              : "bg-[#F9F8F3] hover:bg-white border-[#EFEDE4] text-[#4A4A3D] hover:border-[#A3B18A]/30"
                          }`}
                        >
                          <div className="flex justify-between items-start gap-2 mb-1.5">
                            <span className={`text-[10px] font-mono tracking-wider font-semibold uppercase ${isSelected ? "text-[#FEFAE0]/80" : "text-[#8E8E7A]"}`}>
                              {formattedDate}
                            </span>
                            <div className="flex gap-1.5">
                              <span className="bg-[#CCD5AE] text-[#5A5A40] text-[9px] font-bold px-1.5 py-0.2 rounded">
                                平静度 {diary.moodValue}
                              </span>
                              <span className="bg-[#5A5A40] text-white text-[9px] font-bold px-1.5 py-0.2 rounded">
                                {diary.primaryEmotion}
                              </span>
                            </div>
                          </div>

                          <h4 className="text-xs font-serif font-bold line-clamp-1 pr-4">{diary.title}</h4>
                          <p className={`text-[11px] leading-relaxed mt-1 line-clamp-2 ${isSelected ? "text-[#FEFAE0]/90" : "text-[#8E8E7A] group-hover:text-[#6B6B54]"}`}>
                            {diary.narrative}
                          </p>
                          
                          <div className={`absolute bottom-3 right-3 transition-colors pointer-events-none ${isSelected ? "text-white/80" : "text-[#B0B09E] group-hover:text-[#5A5A40]"}`}>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Active diary full reader */}
            <div className="md:col-span-8">
              {selectedDiaryId ? (
                (() => {
                  const activeDiary = diaries.find((d) => d.id === selectedDiaryId);
                  if (!activeDiary) return <p className="text-[#8E8E7A] text-xs">选择的日记不存在</p>;

                  const timeStr = new Date(activeDiary.timestamp).toLocaleString("zh-CN", { 
                    year: "numeric", 
                    month: "long", 
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit"
                  });

                  return (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white rounded-[2rem] border border-[#E9E9E0] p-6 shadow-xs space-y-6"
                      id="diary-full-reader-body"
                    >
                      {/* Reader Header */}
                      <div className="border-b border-[#EFEDE4] pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="bg-[#EFEDE4] text-[#8E8E7A] text-[10px] font-mono py-0.5 px-2.5 rounded-lg font-bold">
                              {timeStr}
                            </span>
                            <span className="bg-[#A3B18A] text-white text-[9px] font-bold px-2 py-0.5 rounded">
                              平静度等级: {activeDiary.moodValue}/10
                            </span>
                            <span className="bg-[#E9EDC9] text-[#5A5A40] text-[9px] font-bold px-2 py-0.5 rounded">
                              主控情绪: {activeDiary.primaryEmotion}
                            </span>
                          </div>
                          <h2 className="text-base font-serif font-bold text-[#50503B] mt-2">{activeDiary.title}</h2>
                        </div>

                        {/* Actions */}
                        <button
                          onClick={() => handleDeleteDiary(activeDiary.id)}
                          className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-800 border border-[#DEDBCF] hover:border-red-200 hover:bg-red-50/50 py-1.5 px-3 rounded-xl transition-all cursor-pointer font-medium shrink-0"
                          title="删除这篇日记"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>删除</span>
                        </button>
                      </div>

                      {/* Chosen cards during this session */}
                      <div className="space-y-2 bg-[#F9F8F3] p-4 rounded-2xl border border-[#EFEDE4]">
                        <span className="text-[10px] text-[#8E8E7A] font-semibold tracking-wider block">所选的探索钥匙 (卡片)：</span>
                        <div className="flex flex-wrap gap-1.5">
                          {Object.entries(activeDiary.cards || {}).map(([key, categoryList]) => {
                            if (!Array.isArray(categoryList)) return null;
                            const colorsMap: Record<string, string> = {
                              bodyCards: "text-[#5A5A40] bg-[#A3B18A]/15 border-[#A3B18A]/30",
                              timeCards: "text-[#5A5A40] bg-[#CCD5AE]/15 border-[#CCD5AE]/40",
                              relationCards: "text-[#6B5A3C] bg-[#FEFAE0] border-[#E9EDC9]",
                              sceneCards: "text-[#5A5A40] bg-[#E9EDC9]/35 border-[#E9EDC9]/85",
                              goalCards: "text-[#5A5A40] bg-[#EFEDE4] border-[#DEDBCF]"
                            };

                            const labelNameMap: Record<string, string> = {
                              bodyCards: "身体感受",
                              timeCards: "时间线索",
                              relationCards: "人际纠纷",
                              sceneCards: "生活场景",
                              goalCards: "求助目标"
                            };

                            return categoryList.map((card, idx) => (
                              <span key={`${key}-${idx}`} className={`text-[10px] px-2 py-0.5 rounded-md border font-medium ${colorsMap[key] || "bg-slate-150 border-slate-200 text-slate-700"}`} title={labelNameMap[key]}>
                                {card}
                              </span>
                            ));
                          })}
                        </div>
                      </div>

                      {/* Core narrative reader */}
                      <div className="p-5 bg-amber-50/10 border-l-4 border-[#A3B18A] rounded-r-2xl space-y-4">
                        <h3 className="text-xs font-serif font-bold text-[#5A5A40] tracking-wide">叙事自白：</h3>
                        <p className="text-[#4A4A3D] text-xs leading-relaxed whitespace-pre-line font-serif">
                          {activeDiary.narrative}
                        </p>
                      </div>

                      {/* Optional custom notes */}
                      {activeDiary.customNotes && (
                        <div className="space-y-1">
                          <span className="text-[10px] text-[#8E8E7A] font-semibold tracking-wider block">当时手动填写的补充零碎记录：</span>
                          <div className="p-3 bg-[#F9F8F3] rounded-2xl text-[11px] text-[#6B6B54] font-sans leading-relaxed italic border border-[#EFEDE4]">
                            "{activeDiary.customNotes}"
                          </div>
                        </div>
                      )}

                      {/* Suggestion block */}
                      {activeDiary.insights && activeDiary.insights.length > 0 && (
                        <div className="bg-[#FEFAE0]/80 p-4 rounded-2xl border border-[#E9EDC9] space-y-2">
                          <h4 className="text-xs font-serif font-bold text-[#5A5A40] flex items-center gap-1">
                            <Info className="w-3.5 h-3.5 text-[#A3B18A]" />
                            心灵微观反思重点：
                          </h4>
                          <ol className="list-decimal pl-4 text-[11px] text-[#6B6B54] space-y-1.5 leading-relaxed font-sans">
                            {activeDiary.insights.map((ins, i) => (
                              <li key={i}>{ins}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </motion.div>
                  );
                })()
              ) : (
                <div className="bg-white border border-[#E9E9E0] rounded-[2rem] p-12 text-center" id="diary-reader-empty">
                  <div className="w-16 h-16 bg-[#F9F8F3] rounded-full flex items-center justify-center text-[#A3B18A] mx-auto shadow-xs mb-4">
                    <BookOpen className="w-7 h-7" />
                  </div>
                  <h3 className="text-[#5A5A40] font-serif font-bold text-base">选择一篇心灵日记仔细品味</h3>
                  <p className="text-[#8E8E7A] text-xs mt-1.5 max-w-xs mx-auto leading-relaxed">
                    左侧列表列出了你过往进行情绪挑选、自动合成并进行手写修改的心语。点击单篇即可在此处还原它的全貌、反思点和身体感觉卡片。
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Temporal Insights Analytics (Tab 3) */}
        {activeDashboardTab === "insights" && (
          <div className="col-span-1 lg:col-span-12 flex flex-col gap-6" id="insights-dashboard-view">
            
            {/* Visual Charts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MoodChart entries={diaries} />
              
              <WordFrequencyView 
                entries={diaries} 
                selectedSearchTerm={searchTerm} 
                onSearchTerm={(term) => {
                  setSearchTerm(term);
                  if (term) {
                    setActiveDashboardTab("history"); // Auto flip tab to diaries list
                  }
                }} 
              />
            </div>

            {/* Structured Self Healing Steps */}
            <div className="bg-white rounded-[2rem] border border-[#E9E9E0] p-6 shadow-xs">
              <h3 className="text-sm font-serif font-bold text-[#5A5A40] border-b border-[#EFEDE4] pb-3 mb-4">
                🌿 如何使用你的心灵自白记录包？（叙事疗法入门指导）
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#A3B18A]/15 text-[#5A5A40] font-mono text-xs flex items-center justify-center rounded-lg font-bold">1</div>
                    <h4 className="text-xs font-serif font-bold text-[#5A5A40]">外化问题 (Externalize)</h4>
                  </div>
                  <p className="text-[11px] text-[#6B6B54] leading-relaxed">
                    “我不等于这股焦虑”。自动合成的第一人称自白将无形的情绪拉扯变成了纸面上的文字，支持你在这个网站上有意增删修改。当你凝视、编辑这块文字时，你正在把它从你内心“拆解”到纸面上，和这股问题建立一段安全的距离。
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#CCD5AE]/20 text-[#5A5A40] font-mono text-xs flex items-center justify-center rounded-lg font-bold">2</div>
                    <h4 className="text-xs font-serif font-bold text-[#5A5A40]">解构与觉察 (Deconstruct)</h4>
                  </div>
                  <p className="text-[11px] text-[#6B6B54] leading-relaxed">
                    利用底部的 “潜意识高频词汇墙” 观察你。你会发现很多未在脑中成型的词语（如 “界限”、“心跳加速”、“迎合”、“放电影”）频频高亮，说明 these 也许才是当下困扰你、阻截你自我复原的秘密节点。
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#E9EDC9] text-[#5A5A40] font-mono text-xs flex items-center justify-center rounded-lg font-bold">3</div>
                    <h4 className="text-xs font-serif font-bold text-[#5A5A40]">重构支线故事 (Re-author)</h4>
                  </div>
                  <p className="text-[11px] text-[#6B6B54] leading-relaxed">
                    咨询的意义在于寻找“支线故事”——那些平静度打到7分以上的罕见日子。去心情波动图中找到最高的那几个波段点，反思那几天你做了什么微调？你做出了哪个微小的肯定动作？那是你内在自愈力重新掌控方向的时刻。
                  </p>
                </div>
              </div>
            </div>

            {/* Clear All action in settings box */}
            <div className="bg-red-50/30 border border-red-100/60 p-5 rounded-[2rem] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h4 className="text-xs font-serif font-bold text-red-950">心灵自白库数据安全与重置</h4>
                <p className="text-[10px] text-red-600/80 mt-1 leading-relaxed">
                  本站点的数据完全存储在你的本地浏览器安全沙盒 (Local Storage) 中，绝不会上传。如果你感到心灵垃圾已满并希望建立一个全新的空心理盒子，一键清空将释放这些历史足迹。
                </p>
              </div>
              <button 
                onClick={handleResetAllData}
                type="button" 
                className="py-1.5 px-3 bg-red-50 hover:bg-red-100 text-red-700 border border-red-100 text-xs rounded-lg transition-colors cursor-pointer font-semibold shrink-0"
              >
                重置我所有的历史档案
              </button>
            </div>

          </div>
        )}

      </main>

      {/* Footer copyright */}
      <footer className="bg-[#EFEDE4] border-t border-[#DEDBCF] py-4 mt-auto text-center" id="applet-footer">
        <p className="text-[10px] text-[#8E8E7A] font-sans">
          © 2026 心理咨询启动盒 • 基于人本主义叙事学心理诊断学开发面世。所有个人日记均完全私密存储于当前浏览器本地，可安心自省。
        </p>
      </footer>
    </div>
  );
}
