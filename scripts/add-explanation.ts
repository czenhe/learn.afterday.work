/**
 * 解説追加CLIツール（開発時専用）
 *
 * 使用方法:
 *   npx tsx scripts/add-explanation.ts --exam=kihon --year=2024 --season=spring
 *
 * ショートカット:
 *   s = スキップ
 *   q = 終了
 */

import * as fs from 'fs'
import * as path from 'path'
import * as readline from 'readline'

type ExamType = 'kihon' | 'ouyou' | 'architect' | 'pm' | 'sm' | 'sc'
type Season = 'spring' | 'autumn'

interface ExamQuestion {
  id: string
  questionNumber: number
  questionText: string
  choices: { id: string; text: string }[]
  correctAnswer: string
  explanation: string | null
  tags: string[]
  difficulty: string
}

interface ExamQuestionFile {
  meta: { examType: ExamType; year: number; season: Season; totalQuestions: number }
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

function ask(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise(resolve => rl.question(prompt, resolve))
}

async function main() {
  const { exam, year, season } = parseArgs()
  const dataPath = path.join('public', 'data', 'exams', exam, `${year}-${season}.json`)

  if (!fs.existsSync(dataPath)) {
    console.error(`データファイルが見つかりません: ${dataPath}`)
    process.exit(1)
  }

  const data: ExamQuestionFile = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
  const targets = data.questions.filter(q => q.explanation === null)

  if (targets.length === 0) {
    console.log('解説が未入力の問題はありません。')
    process.exit(0)
  }

  console.log(`\n解説追加モード — ${data.meta.examType} ${data.meta.year}年 ${data.meta.season}`)
  console.log(`未解説: ${targets.length}問 / 全${data.questions.length}問\n`)
  console.log('ショートカット: s=スキップ  q=終了\n')

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

  let count = 0
  for (const q of targets) {
    console.log('─'.repeat(60))
    console.log(`問 ${q.questionNumber}: ${q.questionText}`)
    console.log(`正解: ${q.correctAnswer.toUpperCase()}`)
    console.log('')

    const input = await ask(rl, '解説を入力 > ')

    if (input.trim() === 'q') {
      console.log('\n終了しました')
      break
    }
    if (input.trim() === 's' || input.trim() === '') {
      console.log('スキップ\n')
      continue
    }

    const idx = data.questions.findIndex(x => x.id === q.id)
    if (idx !== -1) {
      data.questions[idx].explanation = input.trim()
      fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf-8')
      count++
      console.log(`✓ 保存済み (${count}問追加)\n`)
    }
  }

  rl.close()
  console.log(`\n完了: ${count}問の解説を追加しました`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
