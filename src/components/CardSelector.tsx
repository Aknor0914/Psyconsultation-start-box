/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { DEFAULT_CARDS } from "../data/cards";
import { Card, CardCategory, SelectionState } from "../types";
import { Heart, Clock, Users, MapPin, Target, Check, HelpCircle } from "lucide-react";

interface CardSelectorProps {
  selection: SelectionState;
  onToggleCard: (category: CardCategory, cardText: string) => void;
}

export default function CardSelector({ selection, onToggleCard }: CardSelectorProps) {
  const [activeCategory, setActiveCategory] = useState<CardCategory>("body");

  const categories: { id: CardCategory; name: string; label: string; icon: any; color: string; bg: string; border: string; text: string }[] = [
    {
      id: "body",
      name: "身体感受",
      label: "身体感受卡",
      icon: Heart,
      color: "bg-[#A3B18A]",
      bg: "bg-[#A3B18A]/10",
      border: "border-[#A3B18A]/30",
      text: "text-[#5A5A40]"
    },
    {
      id: "time",
      name: "时间线索",
      label: "时间线索卡",
      icon: Clock,
      color: "bg-[#CCD5AE]",
      bg: "bg-[#CCD5AE]/15",
      border: "border-[#CCD5AE]/45",
      text: "text-[#5A5A40]"
    },
    {
      id: "relation",
      name: "人际关系",
      label: "人际关系卡",
      icon: Users,
      color: "bg-[#D4A373]",
      bg: "bg-[#FEFAE0]/70",
      border: "border-[#E9EDC9]",
      text: "text-[#6B5A3C]"
    },
    {
      id: "scene",
      name: "生活场景",
      label: "生活场景卡",
      icon: MapPin,
      color: "bg-[#E9EDC9]",
      bg: "bg-[#E9EDC9]/35",
      border: "border-[#E9EDC9]/85",
      text: "text-[#5A5A40]"
    },
    {
      id: "goal",
      name: "求助期待",
      label: "求助与目标卡",
      icon: Target,
      color: "bg-[#5A5A40]",
      bg: "bg-[#EFEDE4]",
      border: "border-[#DEDBCF]",
      text: "text-[#5A5A40]"
    }
  ];

  const getSelectionCount = (cat: CardCategory) => {
    switch (cat) {
      case "body": return selection.bodyCards.length;
      case "time": return selection.timeCards.length;
      case "relation": return selection.relationCards.length;
      case "scene": return selection.sceneCards.length;
      case "goal": return selection.goalCards.length;
    }
  };

  const getSelectionList = (cat: CardCategory) => {
    switch (cat) {
      case "body": return selection.bodyCards;
      case "time": return selection.timeCards;
      case "relation": return selection.relationCards;
      case "scene": return selection.sceneCards;
      case "goal": return selection.goalCards;
    }
  };

  const currentCategoryInfo = categories.find((c) => c.id === activeCategory)!;
  const filteredCards = DEFAULT_CARDS.filter((card) => card.category === activeCategory);

  return (
    <div className="bg-white rounded-[2rem] border border-[#E9E9E0] shadow-xs p-6" id="card-selector-container">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 md:grid md:grid-cols-5 mb-6 border-b border-[#EFEDE4] pb-4">
        {categories.map((cat) => {
          const IconComponent = cat.icon;
          const isActive = activeCategory === cat.id;
          const count = getSelectionCount(cat.id);

          return (
            <button
              key={cat.id}
              id={`tab-btn-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl transition-all duration-300 text-xs font-semibold border cursor-pointer relative overflow-hidden ${
                isActive
                  ? `${cat.bg} border-[#A3B18A] ${cat.text} shadow-xs font-bold bg-white`
                  : "bg-[#F9F8F3] hover:bg-[#EFEDE4] border-[#DEDBCF] text-[#8E8E7A] hover:text-[#4A4A3D]"
              }`}
            >
              <IconComponent className={`w-3.5 h-3.5 ${isActive ? "scale-115 text-[#A3B18A]" : ""}`} />
              <span className="hidden sm:inline">{cat.name}</span>
              <span className="sm:hidden">{cat.name.substring(0, 2)}</span>
              
              {count > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`absolute -top-1 -right-1 w-5 h-5 rounded-full ${cat.color} text-white text-[10px] flex items-center justify-center font-bold shadow-xs`}
                >
                  {count}
                </motion.span>
              )}
            </button>
          );
        })}
      </div>

      {/* Description of Current Category Section */}
      <div className={`p-4 rounded-xl border mb-6 flex items-start gap-3 ${currentCategoryInfo.bg} ${currentCategoryInfo.border}`}>
        <div className={`p-2 rounded-lg ${currentCategoryInfo.color} text-white`}>
          <currentCategoryInfo.icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className={`font-semibold text-sm ${currentCategoryInfo.text}`}>探讨当前类目: {currentCategoryInfo.label}</h3>
          <p className="text-xs text-[#8E8E7A] mt-1 leading-relaxed font-sans">
            {activeCategory === "body" && "身体比理智更诚实。试着将注意力扫过双脚、胃部、胸腔、和头脑，捕捉微小的生理感觉。"}
            {activeCategory === "time" && "时间梳理有助于发现情绪周期的暗流。你的这种处境通常表现并在什么时候显现呢？"}
            {activeCategory === "relation" && "心灵难以脱离人际磁场。这些情绪是在与谁纠结、或者受到怎样的关系投射影响？"}
            {activeCategory === "scene" && "场景激发特定神经反应。这股感受最容易在日常生活的哪些环境场景里爆发/升腾？"}
            {activeCategory === "goal" && "倾诉和反思本身就是转变。理清你对此次倾吐的内在期待，哪怕是一个微小的前行力量。"}
          </p>
        </div>
      </div>

      {/* Cards Deck */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="cards-deck-wrapper">
        {filteredCards.map((card) => {
          const isSelected = getSelectionList(activeCategory).includes(card.text);

          return (
            <motion.div
              key={card.id}
              id={`card-item-${card.id}`}
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onToggleCard(card.category, card.text)}
              className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-300 relative group flex items-start gap-3 select-none ${
                isSelected
                  ? `bg-[#A3B18A] border-[#A3B18A] text-white shadow-md shadow-[#A3B18A]/20`
                  : `bg-[#F9F8F3] hover:bg-white hover:shadow-xs border-[#EFEDE4] text-[#4A4A3D] hover:border-[#A3B18A]/40`
              }`}
            >
              <div className="text-2xl pt-0.5">{card.emoji}</div>
              <div className="flex-1 pr-6">
                <div className={`font-serif font-bold text-sm leading-tight ${isSelected ? "text-white" : "text-[#4A4A3D]"}`}>
                  {card.text}
                </div>
                {card.description && (
                  <div className={`text-xs mt-1.5 leading-relaxed ${isSelected ? "text-[#FEFAE0]/85" : "text-[#8E8E7A] group-hover:text-[#6B6B54]"}`}>
                    {card.description}
                  </div>
                )}
              </div>

              {/* Status Indicator */}
              <div className="absolute top-4 right-4">
                {isSelected ? (
                  <div className="w-5 h-5 rounded-full bg-white text-[#A3B18A] flex items-center justify-center shadow-xs">
                    <Check className="w-3 h-3 stroke-[3px]" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full border border-[#DEDBCF] group-hover:border-[#A3B18A]/40 flex items-center justify-center text-transparent">
                    <span className="text-[9px] font-sans group-hover:text-[#A3B18A] transition-colors">选</span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
