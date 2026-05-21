/**
 * PDF → JSON変換スクリプト（開発時専用・本番非使用）
 *
 * 使用方法:
 *   npx tsx scripts/pdf-to-json.ts --type=question --exam=kihon --year=2024 --season=spring input/questions/kihon_2024_spring.pdf
 *   npx tsx scripts/pdf-to-json.ts --type=answer   --exam=kihon --year=2024 --season=spring input/answers/kihon_2024_spring_ans.pdf
 */

import * as fs from 'fs'
import * as path from 'path'
import Anthropic from '@anthropic-ai/sdk'
import 'dotenv/config'

const QUESTION_PROMPT = `このPDFは情報処理技術者試験の問題用紙です。
すべての問題を以下のJSON配列として抽出してください。
各問題について:
- questionNumber: 問題番号（整数）
- questionText: 問題文（選択肢を除く本文）
- choices: 選択肢の配列。各要素は { "id": "a"|"b"|"c"|"d", "text": "選択肢テキスト" }

出力はJSON配列のみ。説明文は不要です。
例:
[
  {
    "questionNumber": 1,
    "questionText": "問題文...",
    "choices": [
      {"id": "a", "text": "選択肢A"},
      {"id": "b", "text": "選択肢B"},
      {"id": "c", "text": "選択肢C"},
      {"id": "d", "text": "選択肢D"}
    ]
  }
]`

const ANSWER_PROMPT = `このPDFは情報処理技術者試験の解答用紙です。
問題番号と正解選択肢のマッピングをJSON配列として抽出してください。
各要素は { "questionNumber": 整数, "correctAnswer": "a"|"b"|"c"|"d" } の形式。
出力はJSON配列のみ。`

type ScriptType = 'question' | 'answer'
type ExamType = 'kihon' | 'ouyou' | 'architect' | 'pm' | 'sm' | 'sc'
type Season = 'spring' | 'autumn'

interface Args {
  type: ScriptType
  exam: ExamType
  year: number
  season: Season
  pdfPath: string
}

function parseArgs(): Args {
  const argv = process.argv.slice(2)
  const flags: Record<string, string> = {}
  const positional: string[] = []

  for (const arg of argv) {
    if (arg.startsWith('--')) {
      const [key, val] = arg.slice(2).split('=')
      flags[key] = val
    } else {
      positional.push(arg)
    }
  }

  const pdfPath = positional[0]
  if (!pdfPath) {
    console.error('PDFファイルパスを指定してください')
    process.exit(1)
  }

  return {
    type: (flags.type as ScriptType) || 'question',
    exam: (flags.exam as ExamType) || 'kihon',
    year: parseInt(flags.year ?? '2024', 10),
    season: (flags.season as Season) || 'spring',
    pdfPath,
  }
}

async function callClaudeWithRetry(
  client: Anthropic,
  pdfBase64: string,
  prompt: string,
  maxRetries = 3
): Promise<string> {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await client.messages.create({
        model: 'claude-opus-4-5',
        max_tokens: 8192,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'document',
                source: {
                  type: 'base64',
                  media_type: 'application/pdf',
                  data: pdfBase64,
                },
              } as any,
              {
                type: 'text',
                text: prompt,
              },
            ],
          },
        ],
      })

      const content = response.content[0]
      if (content.type !== 'text') throw new Error('Unexpected response type')
      return content.text
    } catch (err) {
      console.error(`試行 ${attempt}/${maxRetries} 失敗:`, err)
      if (attempt === maxRetries) throw err
      await new Promise(r => setTimeout(r, 2000 * attempt))
    }
  }
  throw new Error('リトライ上限に達しました')
}

function extractJson(text: string): unknown {
  const match = text.match(/\[[\s\S]*\]/)
  if (!match) throw new Error('JSON配列が見つかりません')
  return JSON.parse(match[0])
}

async function main() {
  const args = parseArgs()

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('ANTHROPIC_API_KEY が設定されていません (.env を確認してください)')
    process.exit(1)
  }

  if (!fs.existsSync(args.pdfPath)) {
    console.error(`PDFファイルが見つかりません: ${args.pdfPath}`)
    process.exit(1)
  }

  console.log(`変換開始: ${args.pdfPath}`)
  console.log(`種別: ${args.type} | 試験: ${args.exam} | ${args.year}年 ${args.season}`)

  const pdfBuffer = fs.readFileSync(args.pdfPath)
  const pdfBase64 = pdfBuffer.toString('base64')
  const client = new Anthropic()

  const prompt = args.type === 'question' ? QUESTION_PROMPT : ANSWER_PROMPT
  const rawText = await callClaudeWithRetry(client, pdfBase64, prompt)
  const parsed = extractJson(rawText)

  const prefix = `${args.exam}-${args.year}-${args.season}`
  const outDir = args.type === 'question' ? 'input/questions' : 'input/answers'
  const suffix = args.type === 'question' ? 'questions' : 'answers'
  const outPath = path.join(outDir, `${prefix}-${suffix}.json`)

  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(outPath, JSON.stringify(parsed, null, 2), 'utf-8')
  console.log(`✓ 出力完了: ${outPath}`)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
