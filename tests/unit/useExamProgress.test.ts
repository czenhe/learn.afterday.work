import { describe, it, expect, beforeEach, vi } from 'vitest'

const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => { store[key] = value },
    removeItem: (key: string) => { delete store[key] },
    clear: () => { store = {} },
  }
})()
Object.defineProperty(globalThis, 'localStorage', { value: localStorageMock })

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000

describe('useExamProgress — 解答の保存・取得', () => {
  beforeEach(() => localStorageMock.clear())

  it('解答と正誤を保存・取得できる', async () => {
    const { useExamProgress } = await import('~/composables/useExamProgress')
    const { saveAnswer, getAnswer, isCorrect } = useExamProgress()
    saveAnswer('kihon_2024_spring_q01', 'a', true)
    expect(getAnswer('kihon_2024_spring_q01')).toBe('a')
    expect(isCorrect('kihon_2024_spring_q01')).toBe(true)
  })

  it('未解答の問題はnullを返す', async () => {
    const { useExamProgress } = await import('~/composables/useExamProgress')
    const { getAnswer, isCorrect } = useExamProgress()
    expect(getAnswer('not_answered')).toBeNull()
    expect(isCorrect('not_answered')).toBeNull()
  })

  it('進捗率を正しく計算する', async () => {
    const { useExamProgress } = await import('~/composables/useExamProgress')
    const { saveAnswer, getProgress } = useExamProgress()
    saveAnswer('q01', 'a', true)
    saveAnswer('q02', 'b', false)
    expect(getProgress(['q01', 'q02', 'q03'])).toBe(Math.round((2 / 3) * 100))
  })

  it('正答率を正しく計算する', async () => {
    const { useExamProgress } = await import('~/composables/useExamProgress')
    const { saveAnswer, getCorrectRate } = useExamProgress()
    saveAnswer('q01', 'a', true)
    saveAnswer('q02', 'b', false)
    saveAnswer('q03', 'c', true)
    expect(getCorrectRate(['q01', 'q02', 'q03'])).toBe(Math.round((2 / 3) * 100))
  })
})

describe('useExamProgress — 有効期限（30日TTL）', () => {
  beforeEach(() => {
    localStorageMock.clear()
    vi.useRealTimers()
  })

  it('初回保存時に expiredAt が現在時刻 + 30日で設定される', async () => {
    const now = new Date('2025-05-20T00:00:00Z').getTime()
    vi.setSystemTime(now)
    const { useExamProgress } = await import('~/composables/useExamProgress')
    const { saveAnswer, expiredAt } = useExamProgress()
    saveAnswer('q01', 'a', true)
    expect(expiredAt.value).toBe(now + THIRTY_DAYS)
  })

  it('refreshExpiry で expiredAt が現在時刻 + 30日に更新される', async () => {
    const now = new Date('2025-05-20T00:00:00Z').getTime()
    vi.setSystemTime(now)
    const { useExamProgress } = await import('~/composables/useExamProgress')
    const { saveAnswer, refreshExpiry, expiredAt } = useExamProgress()
    saveAnswer('q01', 'a', true)
    const tenDaysLater = now + 10 * 24 * 60 * 60 * 1000
    vi.setSystemTime(tenDaysLater)
    refreshExpiry()
    expect(expiredAt.value).toBe(tenDaysLater + THIRTY_DAYS)
  })

  it('期限切れのデータは自動削除される', async () => {
    const now = new Date('2025-05-20T00:00:00Z').getTime()
    vi.setSystemTime(now)
    const { useExamProgress } = await import('~/composables/useExamProgress')
    const { saveAnswer } = useExamProgress()
    saveAnswer('q01', 'a', true)
    vi.setSystemTime(now + 31 * 24 * 60 * 60 * 1000)
    const { useExamProgress: useExamProgress2 } = await import('~/composables/useExamProgress')
    const { getAnswer: getAnswer2, expiredAt } = useExamProgress2()
    expect(getAnswer2('q01')).toBeNull()
    expect(expiredAt.value).toBeNull()
  })

  it('resetProgress で全データが削除される', async () => {
    const { useExamProgress } = await import('~/composables/useExamProgress')
    const { saveAnswer, resetProgress, getAnswer, expiredAt } = useExamProgress()
    saveAnswer('q01', 'a', true)
    resetProgress()
    expect(getAnswer('q01')).toBeNull()
    expect(expiredAt.value).toBeNull()
    expect(localStorageMock.getItem('learn_progress')).toBeNull()
  })
})
