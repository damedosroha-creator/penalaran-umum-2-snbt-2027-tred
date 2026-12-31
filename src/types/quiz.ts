export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type AppView = 'cover' | 'quiz' | 'results';

export type AppMode = 'latihan' | 'tryout';

export type ExplanationMode = 'formal' | 'kilat';

export type ReasoningCategory =
  | 'Penalaran Deduktif'
  | 'Penalaran Induktif'
  | 'Evaluasi Argumen'
  | 'Penalaran Kuantitatif';

export interface OptionItem {
  key: OptionKey;
  text: string;
}

export interface LineChartSeriesPoint {
  week: number;
  label: string;
  income: number;
  expense: number;
}

export interface LineChartStimulusData {
  type: 'line_chart';
  title: string;
  subtitle: string;
  yUnitLabel: string;
  xAxisLabel: string;
  points: LineChartSeriesPoint[];
}

export interface PieChartSlice {
  label: string;
  percentage: number;
  color: string;
}

export interface PieChartStimulusData {
  type: 'pie_chart';
  title: string;
  subtitle: string;
  totalLabel: string;
  totalValue: number;
  slices: PieChartSlice[];
}

export interface TableStimulusData {
  type: 'table';
  title: string;
  caption?: string;
  headers: string[];
  rows: Array<Array<string | number>>;
}

export interface TextStimulusData {
  type: 'text';
  paragraphs: string[];
}

export type StimulusVisual =
  | LineChartStimulusData
  | PieChartStimulusData
  | TableStimulusData;

export interface ExplanationData {
  formal: {
    intiPermasalahan: string;
    informasiStimulus: string;
    konsepPenalaran: string;
    langkahPenyelesaian: string[];
    analisisOpsi: Record<OptionKey, string>;
    alasanBenar: string;
    kesimpulan: string;
  };
  kilat: {
    strategiCepat: string;
    kenaliPola: string;
    eliminasiOpsi: string[];
    trikMisterJonas: string;
    kesimpulanKilat: string;
  };
}

export interface IRTParameters {
  /** Discrimination parameter (a) in 2PL model, typically 0.7–1.8 */
  a: number;
  /** Difficulty parameter (b) in 2PL model, typically -1.8 to +2.0 */
  b: number;
  difficultyLabel: 'Dasar' | 'Menengah' | 'Lanjut' | 'HOTS';
}

export interface Question {
  id: number;
  category: ReasoningCategory;
  subSkill: string;
  prompt: string;
  options: OptionItem[];
  correctOption: OptionKey;
  irt: IRTParameters;
  explanation: ExplanationData;
}

export interface SlideGroup {
  slideNumber: number;
  label: string;
  stimulusTypeLabel: string;
  introParagraphs: string[];
  visual?: StimulusVisual;
  footerNote?: string;
  questions: Question[];
  headerMotivation: string;
  footerMotivation: string;
}

export interface SavedQuizProgress {
  version: number;
  mode: AppMode;
  currentSlideIndex: number;
  answers: Record<number, OptionKey>;
  flagged: number[];
  isSubmitted: boolean;
  remainingSeconds: number;
  updatedAt: string;
}

export interface CategoryBreakdown {
  category: ReasoningCategory;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
}

export interface IRTResult {
  theta: number;
  score: number;
  standardError: number;
  percentileEstimate: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  categoryBreakdown: CategoryBreakdown[];
  weakSubSkills: Array<{
    questionId: number;
    category: ReasoningCategory;
    subSkill: string;
    difficultyLabel: IRTParameters['difficultyLabel'];
    status: 'wrong' | 'unanswered';
  }>;
  recommendations: string[];
}
