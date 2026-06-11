/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CardCategory = "body" | "time" | "relation" | "scene" | "goal";

export interface Card {
  id: string;
  category: CardCategory;
  text: string;
  description?: string;
  emoji?: string;
}

export interface SelectionState {
  bodyCards: string[];
  timeCards: string[];
  relationCards: string[];
  sceneCards: string[];
  goalCards: string[];
}

export interface DiaryEntry {
  id: string;
  timestamp: string; // ISO string
  title: string;
  narrative: string;
  insights: string[];
  cards: SelectionState;
  customNotes?: string;
  moodValue: number; // 1-10 scale (1 = extremely distressed / low, 10 = extremely peaceful / high)
  primaryEmotion: string; // e.g. "焦虑", "郁闷", "平静", "愤怒", "迷茫", "自责", "期待"
}

export interface WordFrequency {
  text: string;
  value: number;
}
