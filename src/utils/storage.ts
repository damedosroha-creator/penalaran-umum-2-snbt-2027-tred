import { AppMode, OptionKey, SavedQuizProgress } from '../types/quiz';

export const STORAGE_KEY = 'pu_gacor_mister_jonas_2_progress_v1';
const STORAGE_VERSION = 1;

export function createInitialProgress(
  mode: AppMode,
  durationSeconds: number
): SavedQuizProgress {
  return {
    version: STORAGE_VERSION,
    mode,
    currentSlideIndex: 0,
    answers: {},
    flagged: [],
    isSubmitted: false,
    remainingSeconds: durationSeconds,
    updatedAt: new Date().toISOString(),
  };
}

export function loadSavedProgress(
  totalSlides: number,
  durationSeconds: number
): SavedQuizProgress | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedQuizProgress>;
    if (
      parsed.version !== STORAGE_VERSION ||
      (parsed.mode !== 'latihan' && parsed.mode !== 'tryout') ||
      typeof parsed.currentSlideIndex !== 'number' ||
      typeof parsed.answers !== 'object' ||
      parsed.answers === null ||
      !Array.isArray(parsed.flagged)
    ) {
      return null;
    }

    const safeAnswers: Record<number, OptionKey> = {};
    for (const [k, v] of Object.entries(parsed.answers)) {
      const id = Number(k);
      if (
        Number.isInteger(id) &&
        (v === 'A' || v === 'B' || v === 'C' || v === 'D' || v === 'E')
      ) {
        safeAnswers[id] = v;
      }
    }

    const safeFlagged = parsed.flagged.filter(
      (n): n is number => typeof n === 'number' && Number.isInteger(n)
    );

    return {
      version: STORAGE_VERSION,
      mode: parsed.mode,
      currentSlideIndex: Math.max(
        0,
        Math.min(Math.max(0, totalSlides - 1), parsed.currentSlideIndex)
      ),
      answers: safeAnswers,
      flagged: safeFlagged,
      isSubmitted: Boolean(parsed.isSubmitted),
      remainingSeconds:
        typeof parsed.remainingSeconds === 'number' &&
        parsed.remainingSeconds >= 0
          ? Math.floor(parsed.remainingSeconds)
          : durationSeconds,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveProgress(progress: SavedQuizProgress): void {
  try {
    const payload: SavedQuizProgress = {
      ...progress,
      version: STORAGE_VERSION,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Gracefully ignore quota or restricted storage errors
  }
}

export function clearSavedProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Gracefully ignore restricted storage errors
  }
}
