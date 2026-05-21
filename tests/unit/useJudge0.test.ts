import { describe, it, expect, vi } from 'vitest'

globalThis.fetch = vi.fn()

describe('useJudge0', () => {
  it('正常レスポンスをパースできる', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        status: { id: 3, description: 'Accepted' },
        stdout: btoa('Hello, World!\n'),
        stderr: null,
        time: '0.012',
      }),
    } as Response)

    const { useJudge0 } = await import('~/composables/useJudge0')
    const { runCode, result } = useJudge0()
    await runCode({ sourceCode: 'print("Hello")', languageId: 71 })
    expect(result.value?.status).toBe('Accepted')
    expect(result.value?.stdout).toBe('Hello, World!\n')
  })

  it('エラーレスポンスを適切に処理する', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        status: { id: 6, description: 'Compilation Error' },
        stdout: null,
        stderr: btoa('SyntaxError'),
        time: null,
      }),
    } as Response)

    const { useJudge0 } = await import('~/composables/useJudge0')
    const { runCode, result } = useJudge0()
    await runCode({ sourceCode: 'invalid code', languageId: 71 })
    expect(result.value?.status).toBe('Compilation Error')
  })
})
