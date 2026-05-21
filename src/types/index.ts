// 試験種別
export type ExamType = 'kihon' | 'ouyou' | 'architect' | 'pm' | 'sm' | 'sc'
export type Season = 'spring' | 'autumn'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type CodingLanguage = 'js' | 'ts' | 'python'

// 試験問題ファイル（1ファイル = 1試験 × 1年度 × 1シーズン）
export interface ExamQuestionFile {
  meta: {
    examType: ExamType
    year: number
    season: Season
    totalQuestions: number
  }
  questions: ExamQuestion[]
}

export interface ExamQuestion {
  id: string
  questionNumber: number
  questionText: string
  choices: { id: string; text: string }[]
  correctAnswer: string
  explanation: string | null
  tags: string[]
  difficulty: Difficulty
}

// コーディング問題
export interface CodingProblem {
  id: string
  title: string
  difficulty: Difficulty
  category: string
  description: string
  constraints: string[]
  examples: {
    input: string
    output: string
    explanation: string
  }[]
  starterCode: {
    js: string
    ts: string
    python: string
  }
  testCases: {
    input: string
    expectedOutput: string
  }[]
  solution: { js: string; ts: string; python: string } | null
  explanation: string | null
}

// 学習進捗ストア（LocalStorage: 'learn_progress'）
export interface ProgressStore {
  expiredAt: number
  answers: Record<string, string>
  results: Record<string, boolean>
  codingResults: Record<string, {
    passed: boolean
    language: CodingLanguage
    solvedAt: number
  }>
}

// Judge0 API
export interface Judge0RunOptions {
  sourceCode: string
  languageId: number
  stdin?: string
}

export interface Judge0Result {
  status: string
  stdout: string | null
  stderr: string | null
  time: string | null
  compileOutput: string | null
}
