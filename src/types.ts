export type PaperType = 'DA' | 'CS' | 'BOTH';
export type QuestionType = 'MCQ' | 'MSQ' | 'NAT';
export type DifficultyLevel = 'Easy' | 'Medium' | 'GATE-Level';

export interface PracticeProblem {
  id: string;
  title: string;
  difficulty: DifficultyLevel;
  type: QuestionType;
  marks: number;
  q: string;
  opts?: string[];
  ans: string | string[];
  hints: string[];
  approach: string[];
  solution: string;
  tenglishTip?: string;
}

export interface TopicLesson {
  id: string;
  title: string;
  chapter: string;
  paper: PaperType;
  priority: string;
  difficulty: string;
  marks: string;
  intuition: string;
  tenglishTip: string;
  concepts: {
    heading: string;
    detail: string;
    quickCheck?: {
      q: string;
      opts: string[];
      ans: string;
      exp: string;
    };
  }[];
  diagramSvg: string;
  tricks: string[];
  mistakes: string[];
  problems: PracticeProblem[];
}

export interface MockQuestion {
  n: number;
  sec: string;
  type: QuestionType;
  m: number;
  q: string;
  opts?: string[];
  ans: string | string[];
  sol: string;
  hints?: string[];
  approach?: string[];
}

export interface MockTest {
  id: string;
  title: string;
  subtitle: string;
  paper: PaperType;
  difficulty: string;
  durationMin: number;
  questions: MockQuestion[];
}

export interface FormulaCategory {
  category: string;
  paper: string;
  items: string[];
}
