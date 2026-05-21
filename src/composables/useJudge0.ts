import { ref } from 'vue'
import type { Judge0RunOptions, Judge0Result } from '~/types'

const JUDGE0_BASE_URL = 'https://judge0-ce.p.rapidapi.com'

export function useJudge0() {
  const result = ref<Judge0Result | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function runCode(options: Judge0RunOptions): Promise<void> {
    isLoading.value = true
    error.value = null
    result.value = null

    try {
      const submitRes = await fetch(`${JUDGE0_BASE_URL}/submissions?base64_encoded=true&wait=true`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          source_code: btoa(options.sourceCode),
          language_id: options.languageId,
          stdin: options.stdin ? btoa(options.stdin) : undefined,
        }),
      })

      if (!submitRes.ok) {
        throw new Error(`Judge0 API error: ${submitRes.status}`)
      }

      const data = await submitRes.json()

      result.value = {
        status: data.status?.description ?? 'Unknown',
        stdout: data.stdout ? atob(data.stdout) : null,
        stderr: data.stderr ? atob(data.stderr) : null,
        time: data.time ?? null,
        compileOutput: data.compile_output ? atob(data.compile_output) : null,
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'コード実行中にエラーが発生しました'
    } finally {
      isLoading.value = false
    }
  }

  return { runCode, result, isLoading, error }
}
