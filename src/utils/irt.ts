import {
  CategoryBreakdown,
  IRTResult,
  OptionKey,
  Question,
  ReasoningCategory,
} from '../types/quiz';

const MIN_SCORE = 200;
const MAX_SCORE = 800;

/**
 * 2-Parameter Logistic (2PL) IRT Item Response Function:
 * P(correct | theta, a, b) = 1 / (1 + exp(-a * (theta - b)))
 */
export function probability2PL(theta: number, a: number, b: number): number {
  const z = Math.max(-20, Math.min(20, a * (theta - b)));
  return 1 / (1 + Math.exp(-z));
}

/** Standard normal PDF used as Bayesian prior N(0, 1) for EAP estimation */
function normalPdf(theta: number): number {
  return Math.exp(-0.5 * theta * theta) / Math.sqrt(2 * Math.PI);
}

/** Error function approximation (Abramowitz & Stegun 7.1.26) for normal CDF */
function erf(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalCdf(theta: number): number {
  return 0.5 * (1 + erf(theta / Math.SQRT2));
}

/**
 * Maps latent ability theta in [-3.5, +3.5] smoothly onto [200, 800]
 * with a calibrated center at theta = 0 -> 500.
 */
export function thetaToScore(theta: number): number {
  // Using linear scaling theta * 100 + 500 clamped cleanly to [200, 800]
  // Note: 0 correct under EAP N(0,1) prior lands around theta ~ -2.3 -> ~270;
  // full correct lands around theta ~ +2.3 -> ~730+; extreme response patterns stay inside [200, 800].
  const raw = 500 + theta * 110;
  return Math.round(Math.max(MIN_SCORE, Math.min(MAX_SCORE, raw)));
}

/**
 * Computes Expected A Posteriori (EAP) ability estimate under IRT 2PL
 * using a 81-point Gauss-like uniform quadrature over theta ∈ [-4, +4].
 * Unanswered items are scored as incorrect (0), consistent with UTBK-SNBT simulation rules.
 */
export function estimateThetaEAP(
  questions: Question[],
  answers: Record<number, OptionKey>
): { theta: number; standardError: number } {
  if (questions.length === 0) {
    return { theta: 0, standardError: 1 };
  }

  const gridCount = 81;
  const minTheta = -4;
  const maxTheta = 4;
  const step = (maxTheta - minTheta) / (gridCount - 1);

  const logPosteriors: number[] = [];
  const thetas: number[] = [];
  let maxLogP = -Infinity;

  for (let i = 0; i < gridCount; i++) {
    const theta = minTheta + i * step;
    thetas.push(theta);

    let logLikelihood = 0;
    for (const q of questions) {
      const p = probability2PL(theta, q.irt.a, q.irt.b);
      const safeP = Math.max(1e-9, Math.min(1 - 1e-9, p));
      const isCorrect = answers[q.id] === q.correctOption;
      logLikelihood += isCorrect ? Math.log(safeP) : Math.log(1 - safeP);
    }

    const logPrior = Math.log(Math.max(1e-12, normalPdf(theta)));
    const lp = logLikelihood + logPrior;
    logPosteriors.push(lp);
    if (lp > maxLogP) {
      maxLogP = lp;
    }
  }

  let weightSum = 0;
  let weightedTheta = 0;
  const weights: number[] = [];

  for (let i = 0; i < gridCount; i++) {
    const w = Math.exp(logPosteriors[i] - maxLogP);
    weights.push(w);
    weightSum += w;
    weightedTheta += w * thetas[i];
  }

  const theta = weightedTheta / weightSum;

  let variance = 0;
  for (let i = 0; i < gridCount; i++) {
    const diff = thetas[i] - theta;
    variance += (weights[i] / weightSum) * diff * diff;
  }

  return {
    theta: Number(theta.toFixed(3)),
    standardError: Number(Math.sqrt(variance).toFixed(3)),
  };
}

export function computeIRTResult(
  questions: Question[],
  answers: Record<number, OptionKey>
): IRTResult {
  const { theta, standardError } = estimateThetaEAP(questions, answers);
  const rawScore = thetaToScore(theta);
  const score = Math.max(MIN_SCORE, Math.min(MAX_SCORE, rawScore));

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const categoryOrder: ReasoningCategory[] = [
    'Penalaran Deduktif',
    'Penalaran Induktif',
    'Evaluasi Argumen',
    'Penalaran Kuantitatif',
  ];

  const categoryStats = new Map<
    ReasoningCategory,
    { total: number; correct: number; wrong: number; unanswered: number }
  >();
  for (const cat of categoryOrder) {
    categoryStats.set(cat, { total: 0, correct: 0, wrong: 0, unanswered: 0 });
  }

  const weakSubSkills: IRTResult['weakSubSkills'] = [];

  for (const q of questions) {
    const userChoice = answers[q.id];
    const bucket = categoryStats.get(q.category)!;
    bucket.total += 1;

    if (!userChoice) {
      unansweredCount += 1;
      bucket.unanswered += 1;
      weakSubSkills.push({
        questionId: q.id,
        category: q.category,
        subSkill: q.subSkill,
        difficultyLabel: q.irt.difficultyLabel,
        status: 'unanswered',
      });
    } else if (userChoice === q.correctOption) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      wrongCount += 1;
      bucket.wrong += 1;
      weakSubSkills.push({
        questionId: q.id,
        category: q.category,
        subSkill: q.subSkill,
        difficultyLabel: q.irt.difficultyLabel,
        status: 'wrong',
      });
    }
  }

  const totalQuestions = questions.length;
  const accuracyPercent =
    totalQuestions === 0
      ? 0
      : Math.round((correctCount / totalQuestions) * 100);

  const categoryBreakdown: CategoryBreakdown[] = categoryOrder
    .filter((cat) => categoryStats.get(cat)!.total > 0)
    .map((cat) => {
      const s = categoryStats.get(cat)!;
      return {
        category: cat,
        total: s.total,
        correct: s.correct,
        wrong: s.wrong,
        unanswered: s.unanswered,
        accuracy: s.total === 0 ? 0 : Math.round((s.correct / s.total) * 100),
      };
    });

  const percentileEstimate = Math.round(
    Math.max(1, Math.min(99, normalCdf(theta) * 100))
  );

  const recommendations = buildRecommendations(categoryBreakdown, unansweredCount, score);

  return {
    theta,
    score,
    standardError,
    percentileEstimate,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    categoryBreakdown,
    weakSubSkills,
    recommendations,
  };
}

function buildRecommendations(
  categories: CategoryBreakdown[],
  unansweredCount: number,
  score: number
): string[] {
  const recs: string[] = [];
  const sortedWeak = [...categories].sort((a, b) => a.accuracy - b.accuracy);

  for (const cat of sortedWeak.slice(0, 2)) {
    if (cat.accuracy < 75) {
      if (cat.category === 'Penalaran Deduktif') {
        recs.push(
          `Perkuat ${cat.category} (${cat.accuracy}%): latih pemetaan implikasi (P → Q), Modus Tollens, dan waspadai kata ekstrem seperti "semua", "pasti", atau "hanya".`
        );
      } else if (cat.category === 'Penalaran Induktif') {
        recs.push(
          `Pertajam ${cat.category} (${cat.accuracy}%): biasakan menggambar rantai panah sebab-akibat dan bedakan antara "tidak meningkat/stagnan" dengan "menurun".`
        );
      } else if (cat.category === 'Evaluasi Argumen') {
        recs.push(
          `Tingkatkan ${cat.category} (${cat.accuracy}%): pisahkan fakta latar dari klaim utama pakar sebelum menilai apakah data memperkuat, memperlemah, atau netral.`
        );
      } else {
        recs.push(
          `Mantapkan ${cat.category} (${cat.accuracy}%): latih kecepatan menghitung selisih barisan ganda, saldo kumulatif grafik, persentase terbalik, dan konversi bobot tabel.`
        );
      }
    }
  }

  if (unansweredCount > 0) {
    recs.push(
      `Manajemen waktu: terdapat ${unansweredCount} soal yang belum terjawab. Biasakan memberi tanda ragu-ragu pada soal lebih dari 60 detik agar seluruh butir sempat diisi.`
    );
  }

  if (score >= 680) {
    recs.push(
      'Pertahankan konsistensi! Fokus berikutnya adalah mempertahankan akurasi tinggi pada butir tingkat HOTS di bawah tekanan waktu 30 menit.'
    );
  } else if (score >= 520) {
    recs.push(
      'Fondasi logikamu sudah solid. Gunakan Mode Kilat Mister Jonas untuk memangkas waktu eliminasi opsi pengecoh pada soal bacaan panjang.'
    );
  } else {
    recs.push(
      'Mulailah meninjau ulang pembahasan Mode Formal satu per satu agar pola penalaran dasar tertanam kuat sebelum mengulang sesi try out.'
    );
  }

  return recs;
}

export function getScoreTierLabel(score: number): {
  label: string;
  description: string;
} {
  if (score >= 700) {
    return {
      label: 'Sangat Tinggi',
      description: 'Penguasaan penalaran deduktif, induktif, dan kuantitatif sangat matang.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Tinggi',
      description: 'Konsisten menyelesaikan mayoritas butir menengah hingga HOTS dengan akurat.',
    };
  }
  if (score >= 500) {
    return {
      label: 'Kompetitif',
      description: 'Fondasi logika baik; dorong ketelitian pada pengecoh halus dan soal kuantitatif.',
    };
  }
  if (score >= 400) {
    return {
      label: 'Berkembang',
      description: 'Terus latih identifikasi premis inti dan struktur pola numerik dasar.',
    };
  }
  return {
    label: 'Perlu Penguatan',
    description: 'Fokus pahami konsep tiap pembahasan Mode Formal sebelum mencoba ulang.',
  };
}
