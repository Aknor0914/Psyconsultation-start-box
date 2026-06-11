/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DiaryEntry, WordFrequency } from "../types";

// Common Chinese stop words to filter out from word frequency analysis
const CHINESE_STOP_WORDS = new Set([
  "我", "你", "他", "她", "它", "们", "的", "了", "在", "是", "有", "和", "也", "都", "就", 
  "去", "到", "里", "个", "等", "一个", "我们", "你们", "他们", "什么", "因为", "所以", 
  "如果", "而且", "但是", "这", "那", "这个", "那个", "虽然", "然而", "已经", "开始", 
  "没有", "进行", "以及", "能够", "通过", "对于", "关于", "这样", "那样", "怎样", 
  "只是", "还是", "为了", "因此", "就是", "非常", "特别", "有些", "有一点", "觉得", 
  "感觉", "应该", "可以", "可能", "自己", "自己", "一个", "目前", "希望", "需要", 
  "想要", "想要", "能够", "甚至", "随着", "或者", "处于", "选择", "已经", "开始",
  "之后", "准备", "即将", "总是", "容易", "突然", "总是", "完全", "一到", "看到",
  "发现", "甚至", "而且", "比如", "例如", "虽然", "但是", "因为", "所以", "还有",
  "一些", "这个", "那个", "这些", "那些", "由于", "导致", "造成", "产生", "进行",
  "已经", "目前", "当下", "当下", "或者", "这样", "那样", "这么", "那么", "这里",
  "那里", "之上", "之下", "之中"
]);

// Helper for cleaning text and extracting key terms
export function analyzeWordFrequency(entries: DiaryEntry[]): WordFrequency[] {
  if (entries.length === 0) return [];

  const wordCounts: Record<string, number> = {};

  entries.forEach((entry) => {
    // 1. Analyze card texts directly - these are high-value psychological keywords
    const cardTexts: string[] = [];
    if (entry.cards) {
      const { bodyCards = [], timeCards = [], relationCards = [], sceneCards = [], goalCards = [] } = entry.cards;
      [...bodyCards, ...timeCards, ...relationCards, ...sceneCards, ...goalCards].forEach((cardText) => {
        // Split complex cards on slashes or punctuation to get crisp keywords
        const components = cardText.split(/[\/\s,、，；;]/);
        components.forEach((comp) => {
          const cleanTxt = comp.trim();
          if (cleanTxt && cleanTxt.length >= 2) {
            cardTexts.push(cleanTxt);
          }
        });
      });
    }

    cardTexts.forEach((ct) => {
      if (!CHINESE_STOP_WORDS.has(ct)) {
        wordCounts[ct] = (wordCounts[ct] || 0) + 1.5; // Give card selections higher weight!
      }
    });

    // 2. Analyze the editable narrative text + customNotes
    const textToAnalyze = `${entry.title} ${entry.narrative} ${entry.customNotes || ""}`;
    
    // Quick regex to extract Chinese sequences of 2-5 characters as potential words
    const regex = /[\u4e00-\u9fa5]{2,5}/g;
    const matches = textToAnalyze.match(regex);

    if (matches) {
      matches.forEach((word) => {
        if (!CHINESE_STOP_WORDS.has(word)) {
          // Check if word contains sub-words or is a common expression (simple scoring)
          wordCounts[word] = (wordCounts[word] || 0) + 0.5;
        }
      });
    }
  });

  // Convert to sorted list of WordFrequency
  const list = Object.entries(wordCounts)
    .map(([text, value]) => ({ text, value: Math.round(value) }))
    .filter(item => item.value >= 1)
    .sort((a, b) => b.value - a.value);

  // Return the first 15 keywords
  return list.slice(0, 15);
}

// Convert diary log dates to readable format for Recharts with fallback sorting
export function getMoodChartData(entries: DiaryEntry[]) {
  return [...entries]
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .map((entry) => {
      const dateObj = new Date(entry.timestamp);
      const formattedDate = `${dateObj.getMonth() + 1}/${dateObj.getDate()}`;
      return {
        id: entry.id,
        date: formattedDate,
        fullDate: dateObj.toLocaleString("zh-CN", { hour12: false }),
        "心情值": entry.moodValue, // 1-10 rating, shown in chart
        title: entry.title,
        emotion: entry.primaryEmotion,
      };
    });
}
