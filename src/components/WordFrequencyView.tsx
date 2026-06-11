/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { DiaryEntry } from "../types";
import { analyzeWordFrequency } from "../utils/analysis";
import { BarChart2, Eye } from "lucide-react";

interface WordFrequencyViewProps {
  entries: DiaryEntry[];
  onSearchTerm: (term: string) => void;
  selectedSearchTerm: string;
}

export default function WordFrequencyView({ entries, onSearchTerm, selectedSearchTerm }: WordFrequencyViewProps) {
  const frequencies = analyzeWordFrequency(entries);

  if (entries.length === 0) {
    return (
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center" id="word-freq-empty">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-400 mx-auto shadow-sm mb-3">
          <BarChart2 className="w-5 h-5" />
        </div>
        <p className="text-sm font-semibold text-slate-700">暂无心灵词频分析数据</p>
        <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
          记录几次心灵自白后，系统会自动解剖文字，把你的潜意识高频词汇聚集并提炼成“心理解放词云”。
        </p>
      </div>
    );
  }

  if (frequencies.length === 0) {
    return (
      <div className="text-slate-400 text-xs text-center p-6 border rounded-xl border-dashed">
        已产生记录，但尚未提取到足够多的心理解读代表词。
      </div>
    );
  }

  // Get font sizes and colors corresponding to different frequencies
  const maxVal = Math.max(...frequencies.map((f) => f.value), 1);

  const getBadgeStyle = (value: number) => {
    const ratio = value / maxVal;
    if (ratio > 0.8) {
      return {
        bg: "bg-slate-900 text-white hover:bg-slate-800",
        size: "text-base py-2 px-3 font-semibold",
        border: "border-slate-900"
      };
    } else if (ratio > 0.5) {
      return {
        bg: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100/80 border-indigo-200",
        size: "text-sm py-1.5 px-3 font-medium",
        border: "border"
      };
    } else if (ratio > 0.25) {
      return {
        bg: "bg-slate-100 text-slate-700 hover:bg-slate-200/80 border-slate-200",
        size: "text-xs py-1 px-2.5 font-medium",
        border: "border"
      };
    } else {
      return {
        bg: "bg-slate-50 text-slate-600 hover:bg-slate-100/60 border-slate-100",
        size: "text-[11px] py-1 px-2",
        border: "border"
      };
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6" id="word-freq-container">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <Eye className="w-4 h-4 text-indigo-500" />
          潜意识高频感知词频 (点选可过滤日记)
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          词语越醒目，说明该项身体感觉、压力场景或期待在近期内心投射中最常出现：
        </p>
      </div>

      {/* Tags Clouds */}
      <div className="flex flex-wrap gap-2.5 justify-center items-center py-4 bg-slate-50/50 rounded-xl px-4 border border-slate-50 min-h-36">
        {frequencies.map((item, index) => {
          const style = getBadgeStyle(item.value);
          const isFilterActive = selectedSearchTerm === item.text;

          return (
            <button
              key={`${item.text}-${index}`}
              onClick={() => onSearchTerm(isFilterActive ? "" : item.text)}
              className={`rounded-xl transition-all duration-300 cursor-pointer flex items-center gap-1 ${style.bg} ${style.size} ${style.border} ${
                isFilterActive ? "ring-2 ring-indigo-500 ring-offset-2 scale-105" : ""
              }`}
              title={`出现加权频次: ${item.value}`}
            >
              <span>{item.text}</span>
              <span className="text-[9px] bg-black/10 px-1 rounded-full">{item.value}</span>
            </button>
          );
        })}
      </div>

      {selectedSearchTerm && (
        <div className="mt-3 flex justify-between items-center bg-indigo-50/50 py-1.5 px-3 rounded-lg border border-indigo-100 text-xs text-indigo-700 animate-fade-in">
          <span>正在过滤包含关键字 <strong>“{selectedSearchTerm}”</strong> 的心灵自白记录</span>
          <button
            onClick={() => onSearchTerm("")}
            className="text-xs text-indigo-500 hover:text-indigo-800 underline font-semibold cursor-pointer"
          >
            清除过滤
          </button>
        </div>
      )}
    </div>
  );
}
