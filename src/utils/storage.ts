import type { UILang } from '../data/i18n';

export interface ExerciseProgressMap {
  ex1: Record<string, string>;
  ex2: Record<string, string>;
  ex3: Record<string, string[]>;
  ex4: Record<string, string>;
  ex5: Record<string, { pos2: string; end: string }>;
  ex6: Record<string, string>;
  ex7: string;
  completed: Record<string, boolean>;
}

export interface PersistedAppState {
  lang: UILang;
  learnedChunks: number[];
  genderTrainerScore: { correct: number; total: number };
  exercises: ExerciseProgressMap;
}

const STORAGE_KEY = 'linguavela_deutsch_state_v1';

export const DEFAULT_EXERCISES: ExerciseProgressMap = {
  ex1: {},
  ex2: {},
  ex3: {},
  ex4: {},
  ex5: {},
  ex6: {},
  ex7: '',
  completed: {},
};

export const DEFAULT_STATE: PersistedAppState = {
  lang: 'es',
  learnedChunks: [],
  genderTrainerScore: { correct: 0, total: 0 },
  exercises: DEFAULT_EXERCISES,
};

export function loadPersistedState(): PersistedAppState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    return {
      lang: parsed.lang === 'de' ? 'de' : 'es',
      learnedChunks: Array.isArray(parsed.learnedChunks) ? parsed.learnedChunks : [],
      genderTrainerScore:
        parsed.genderTrainerScore &&
        typeof parsed.genderTrainerScore.correct === 'number' &&
        typeof parsed.genderTrainerScore.total === 'number'
          ? parsed.genderTrainerScore
          : { correct: 0, total: 0 },
      exercises: {
        ...DEFAULT_EXERCISES,
        ...(parsed.exercises || {}),
        completed: {
          ...(parsed.exercises?.completed || {}),
        },
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function savePersistedState(state: PersistedAppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota/storage errors in private browsing modes
  }
}
