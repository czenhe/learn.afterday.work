/**
 * 問題JSON + 解答JSON → マージスクリプト（開発時専用）
 *
 * 使用方法:
 *   npx tsx scripts/merge-qa.ts --exam=kihon --year=2024 --season=spring
 */

import * as fs from 'fs'
import * as path from 'path'
import * as readline from 'readline'

type ExamType = 'kihon' | 'ouyou' | 'architect' | 'pm' | 'sm' | 'sc'
type Season = 'spring' | 'autumn'
type Difficulty = 'easy' | 'medium' | 'hard'

interface RawQuestion {
  questionNumber: number
  questionText: string
  choices: { id: string; text: string }[]
}

interface RawAnswer {
  questionNumber: number
  correctAnswer: string
}

interface ExamQuestion {
  id: string
  questionNumber: number
  questionText: string
  choices: { id: string; text: string }[]
  correctAnswer: string
  explanation: null
  tags: string[]
  difficulty: Difficulty
}

interface ExamQuestionFile {
  meta: {
    examType: ExamType
    year: number
    season: Season
    totalQuestions: number
  }
  questions: ExamQuestion[]
}

function parseArgs() {
  const argv = process.argv.slice(2)
  const flags: Record<string, string> = {}
  for (const arg of argv) {
    if (arg.startsWith('--')) {
      const [key, val] = arg.slice(2).split('=')
      flags[key] = val
    }
  }
  return {
    exam: (flags.exam as ExamType) || 'kihon',
    year: parseInt(flags.year ?? '2024', 10),
    season: (flags.season as Season) || 'spring',
  }
}

async function confirm(message: string): Promise<boolean> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  return new Promise(resolve => {
    rl.question(`${message} [y/N]: `, answer => {
      rl.close()
      resolve(answer.toLowerCase() === 'y')
    })
  })
}

async function main() {
  const { exam, year, season } = parseArgs()
  const prefix = `${exam}-${year}-${season}`

  const questionsPath = path.join('input', 'questions', `${prefix}-questions.json`)
  const answersPath = path.join('input', 'answers', `${prefix}-answers.json`)
  const outDir = path.join('public', 'data', 'exams', exam)
  const outPath = path.join(outDir, `${year}-${season}.json`)

  if (!fs.existsSync(questionsPath)) {
    console.error(`問題ファイルが見つかりません: ${questionsPath}`)
    process.exit(1)
  }
  if (!fs.existsSync(answersPath)) {
    console.error(`解答ファイルが見つかりません: ${answersPath}`)
    process.exit(1)
  }

  if (fs.existsSync(outPath)) {
    const ok = await confirm(`既存ファイルがあります: ${outPath}\n上書きしますか?`)
    if (!ok) {
      console.log('中断しました')
      process.exit(0)
    }
  }

  const rawQuestions: RawQuestion[] = JSON.parse(fs.readFileSync(questionsPath, 'utf-8'))
  const rawAnswers: RawAnswer[] = JSON.parse(fs.readFileSync(answersPath, 'utf-8'))

  const answerMap = new Map(rawAnswers.map(a => [a.questionNumber, a.correctAnswer]))

  const questions: ExamQuestion[] = rawQuestions.map(q => {
    const correctAnswer = answerMap.get(q.questionNumber)
    if (!correctAnswer) {
      console.warn(`警告: 問題 ${q.questionNumber} の解答が見つかりません`)
    }
    return {
      id: `${exam}_${year}_${season}_q${String(q.questionNumber).padStart(2, '0')}`,
      questionNumber: q.questionNumber,
      questionText: q.questionText,
      choices: q.choices,
      correctAnswer: correctAnswer ?? '',
      explanation: null,
      tags: [],
      difficulty: 'medium' as Difficulty,
    }
  })

  const output: ExamQuestionFile = {
    meta: { examType: exam, year, season, totalQuestions: questions.length },
    questions,
  }

  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(outPath, JSON.stringify(output, null, 2), 'utf-8')
  console.log(`✓ マージ完了: ${outPath} (${questions.length}問)`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
