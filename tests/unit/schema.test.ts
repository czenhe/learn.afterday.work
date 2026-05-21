import { describe, it, expect } from 'vitest'
import type { ExamQuestion, CodingProblem } from '~/types'

describe('ExamQuestion スキーマ', () => {
  it('必須フィールドを全て持つ', () => {
    const q: ExamQuestion = {
      id: 'kihon_2024_spring_q01',
      questionNumber: 1,
      questionText: 'テスト問題文',
      choices: [
        { id: 'a', text: '選択肢A' },
        { id: 'b', text: '選択肢B' },
        { id: 'c', text: '選択肢C' },
        { id: 'd', text: '選択肢D' },
      ],
      correctAnswer: 'a',
      explanation: null,
      tags: ['ネットワーク'],
      difficulty: 'medium',
    }
    expect(q.id).toBe('kihon_2024_spring_q01')
    expect(q.choices).toHaveLength(4)
    expect(q.explanation).toBeNull()
  })
})

describe('CodingProblem スキーマ', () => {
  it('必須フィールドを全て持つ', () => {
    const p: CodingProblem = {
      id: 'algo_001_two-sum',
      title: 'Two Sum',
      difficulty: 'easy',
      category: 'algorithm',
      description: '問題文',
      constraints: ['1 <= n <= 100'],
      examples: [{ input: '[2,7,11,15], 9', output: '[0,1]', explanation: '' }],
      starterCode: { js: '', ts: '', python: '' },
      testCases: [{ input: '[2,7,11,15]\n9', expectedOutput: '[0,1]' }],
      solution: null,
      explanation: null,
    }
    expect(p.id).toBe('algo_001_two-sum')
    expect(p.solution).toBeNull()
  })
})
