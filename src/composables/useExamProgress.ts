import { ref, computed } from 'vue'
import type { ProgressStore } from '~/types'

const STORAGE_KEY = 'learn_progress'
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000

function loadStore(): ProgressStore | null {
  if (typeof localStorage === 'undefined') return null
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    const store: ProgressStore = JSON.parse(raw)
    if (Date.now() > store.expiredAt) {
      localStorage.removeItem(STORAGE_KEY)
      return null
    }
    return store
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

function saveStore(store: ProgressStore): void {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
}

function createStore(): ProgressStore {
  return {
    expiredAt: Date.now() + THIRTY_DAYS,
    answers: {},
    results: {},
    codingResults: {},
  }
}

export function useExamProgress() {
  const expiredAt = ref<number | null>(loadStore()?.expiredAt ?? null)

  const daysRemaining = computed<number | null>(() => {
    if (expiredAt.value === null) return null
    const ms = expiredAt.value - Date.now()
    return ms > 0 ? Math.ceil(ms / (24 * 60 * 60 * 1000)) : 0
  })

  function refreshExpiry(): void {
    const store = loadStore() ?? createStore()
    store.expiredAt = Date.now() + THIRTY_DAYS
    expiredAt.value = store.expiredAt
    saveStore(store)
  }

  function saveAnswer(questionId: string, choiceId: string, isCorrectAnswer: boolean): void {
    const store = loadStore() ?? createStore()
    store.answers[questionId] = choiceId
    store.results[questionId] = isCorrectAnswer
    expiredAt.value = store.expiredAt
    saveStore(store)
  }

  function getAnswer(questionId: string): string | null {
    return loadStore()?.answers[questionId] ?? null
  }

  function isCorrect(questionId: string): boolean | null {
    const store = loadStore()
    if (!store) return null
    const result = store.results[questionId]
    return result !== undefined ? result : null
  }

  function getProgress(questionIds: string[]): number {
    if (questionIds.length === 0) return 0
    const store = loadStore()
    if (!store) return 0
    const answered = questionIds.filter(id => store.answers[id] !== undefined).length
    return Math.round((answered / questionIds.length) * 100)
  }

  function getCorrectRate(questionIds: string[]): number {
    if (questionIds.length === 0) return 0
    const store = loadStore()
    if (!store) return 0
    const correct = questionIds.filter(id => store.results[id] === true).length
    return Math.round((correct / questionIds.length) * 100)
  }

  function resetProgress(): void {
    if (typeof localStorage === 'undefined') return
    localStorage.removeItem(STORAGE_KEY)
    expiredAt.value = null
  }

  return {
    saveAnswer,
    getAnswer,
    isCorrect,
    getProgress,
    getCorrectRate,
    expiredAt,
    daysRemaining,
    refreshExpiry,
    resetProgress,
  }
}
