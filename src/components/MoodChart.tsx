/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { DiaryEntry } from "../types";
import { getMoodChartData } from "../utils/analysis";
import { Calendar, Smile, AlertTriangle } from "lucide-react";

interface MoodChartProps {
  entries: DiaryEntry[];
}

export default function MoodChart({ entries }: MoodChartProps) {
  const chartData = getMoodChartData(entries);

  if (entries.length === 0) {
    return (
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 text-center" id="mood-chart-empty">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-400 mx-auto shadow-sm mb-3">
          <Calendar className="w-5 h-5 animate-pulse" />
        </div>
        <p className="text-sm font-semibold text-slate-700">没有足够的数据绘制心情波动图</p>
        <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
          在上方选择卡片并保存你的第一篇心灵日记后，系统将在此处展示你心情起伏的动态心电图。
        </p>
      </div>
    );
  }

  // Calculate some insights
  const moodValues = entries.map(e => e.moodValue);
  const averageMood = (moodValues.reduce((a, b) => a + b, 0) / moodValues.length).toFixed(1);
  const minMood = Math.min(...moodValues);
  const maxMood = Math.max(...moodValues);

  // Custom tooltips
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-lg border border-slate-800 text-xs max-w-xs">
          <p className="font-mono text-slate-400 mb-1">{data.fullDate}</p>
          <p className="font-medium text-slate-200 line-clamp-1">主题：{data.title}</p>
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-800">
            <span className="bg-slate-800 px-2 py-0.5 rounded text-[10px] text-amber-300">情绪：{data.emotion}</span>
            <span className="font-sans font-bold">心情分：{data["心情值"]}/10</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6" id="mood-chart-container">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
            <Smile className="w-4 h-4 text-emerald-500" />
            心情波动与反思图
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">纵坐标 (1-10) 表示自我评测的平静度，分值越高代表内心越平和稳定</p>
        </div>

        {/* Quick summary metrics */}
        <div className="flex flex-wrap gap-3">
          <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 text-[11px] font-sans">
            <span className="text-slate-400 font-medium">平均平静度：</span>
            <span className="text-slate-800 font-bold">{averageMood}</span>
          </div>
          <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 text-[11px] font-sans">
            <span className="text-slate-400 font-bold text-rose-500">最困扰：</span>
            <span className="text-slate-800 font-bold">{minMood}/10</span>
          </div>
          <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 text-[11px] font-sans">
            <span className="text-slate-400 font-bold text-emerald-500">最平静：</span>
            <span className="text-slate-800 font-bold">{maxMood}/10</span>
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 w-full" id="recharts-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 15, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey="date" 
              stroke="#94a3b8" 
              fontSize={11} 
              tickLine={false} 
              axisLine={{ stroke: "#e2e8f0" }}
            />
            <YAxis 
              domain={[1, 10]} 
              tickCount={10} 
              stroke="#94a3b8" 
              fontSize={11} 
              tickLine={false} 
              axisLine={{ stroke: "#e2e8f0" }}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Soft threshold reference line for distress indicator */}
            <ReferenceLine y={4} stroke="#fecdd3" strokeDasharray="5 5" label={{ value: "中度心理负荷线", fill: "#fda4af", fontSize: 10, position: "top" }} />

            <Line
              type="monotone"
              dataKey="心情值"
              stroke="#0f172a"
              strokeWidth={3}
              activeDot={{ r: 6, fill: "#10b981", stroke: "#0f172a", strokeWidth: 2 }}
              dot={{ r: 4, stroke: "#0f172a", strokeWidth: 2, fill: "#fff" }}
              animationDuration={500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Mind reflection suggestion */}
      <div className="mt-4 p-3 rounded-xl bg-orange-50/50 border border-orange-100 text-[11px] leading-relaxed text-orange-700 flex items-start gap-2">
        <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
        <span>
          心理提示：如果你的平静度持续低于4，并且伴随频繁的身体僵硬感，这提醒你可能已经处于慢性高压中。建议倾听这些警讯，试着合理分配精力和休息，或寻求专业心理咨询。
        </span>
      </div>
    </div>
  );
}
