import { Type } from "@google/genai";

export enum Tab {
  HOME = 'HOME',
  LEARN = 'LEARN',
  RESOURCES = 'RESOURCES',
  MENTOR = 'MENTOR',
  PROFILE = 'PROFILE'
}

export enum LessonType {
  READING = 'READING',
  QUIZ = 'QUIZ',
  ARRANGE = 'ARRANGE'
}

export interface LessonStep {
  type: LessonType;
  content: string; // The text to read or the question
  options?: string[]; // For quiz or arrange
  correctOrder?: string[]; // For arrange
  correctAnswer?: string; // For quiz
  explanation?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  locked: boolean;
  completed: boolean;
  xpReward: number;
  steps: LessonStep[];
}

export interface Product {
  id: string;
  title: string;
  description: string;
  type: 'BOOK' | 'COURSE' | 'MERCH';
  price: string;
  imageColor: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface UserStats {
  xp: number;
  streak: number;
  level: number;
  gems: number;
}
