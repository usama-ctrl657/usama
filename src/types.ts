export interface WordItem {
  arabic: string;
  urdu: string;
}

export interface Slide {
  id: string;
  stepName: string;
  arabic?: string;
  urdu: string;
  explanation?: string;
  urduTitle?: string;
  order: number;
  wordByWord?: WordItem[];
}

export interface Theme {
  id: 'sand-grid' | 'serene-emerald' | 'midnight-slate' | 'pure-ivory';
  name: string;
  bgClass: string;
  textClass: string;
  accentClass: string;
  cardBg: string;
  gridColor: string;
  borderColor: string;
  arabicColor: string;
  urduColor: string;
}

export interface QuizQuestion {
  id: number;
  arabic: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}
