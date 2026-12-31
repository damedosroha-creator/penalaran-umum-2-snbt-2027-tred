import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Home,
  RotateCcw,
  Target,
  TrendingUp,
} from 'lucide-react';
import { IRTResult } from '../types/quiz';
import { getScoreTierLabel } from '../utils/irt';

interface ResultsScreenProps {
  result: IRTResult;
  onReviewAll: () => void;
  onJumpToQuestion: (questionId: number) => void;
  onRetry: () => void;
  onGoHome: () => void;
}

export function ResultsScreen({
  result,
  onReviewAll,
  onJumpToQuestion,
  onRetry,
  onGoHome,
}: ResultsScreenProps) {
  const tier = getScoreTierLabel(result.score);

  // Semicircle SVG gauge from 200 to 800
  const normalized = (result.score - 200) / 600;
  const clamped = Math.max(0, Math.min(1, normalized));
  const arcRadius = 90;
  const circumference = Math.PI * arcRadius;
  const dashOffset = circumference * (1 - clamped);

  return (
    <main className="min-h-screen bg-slate-50 py-8 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-cyan-700">
              Evaluasi Try Out SNBT 2027
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Hasil Penalaran Umum Gacor Mister Jonas 2
            </h1>
          </div>
          <div className="flex flex-wrap gap-2 lg:flex-nowrap shrink-0">
            <button
              type="button"
              onClick={onReviewAll}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              LIHAT PEMBAHASAN
            </button>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              ULANGI TRY OUT
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              KEMBALI KE HALAMAN AWAL
            </button>
          </div>
        </div>

        {/* Hero IRT score card */}
        <section className="mt-8 wave-card-border-subtle">
          <div className="wave-card-inner-subtle grid grid-cols-1 items-center gap-8 p-6 sm:p-8 md:grid-cols-12">
            {/* Gauge */}
            <div className="flex flex-col items-center md:col-span-5">
              <svg
                viewBox="0 0 220 132"
                className="w-full max-w-[260px]"
                role="img"
                aria-label={`Skor estimasi IRT ${result.score} dari rentang 200 sampai 800`}
              >
                <defs>
                  <linearGradient id="irtGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="55%" stopColor="#0284c7" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
                {/* Background arc */}
                <path
                  d="M 20 112 A 90 90 0 0 1 200 112"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                {/* Value arc */}
                <path
                  d="M 20 112 A 90 90 0 0 1 200 112"
                  fill="none"
                  stroke="url(#irtGrad)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
                <text
                  x="110"
                  y="86"
                  textAnchor="middle"
                  className="fill-slate-900 font-mono text-[42px] font-bold tabular-nums"
                >
                  {result.score}
                </text>
                <text
                  x="110"
                  y="112"
                  textAnchor="middle"
                  className="fill-slate-500 text-[12px] font-medium"
                >
                  Skor Estimasi IRT (200–800)
                </text>
              </svg>
              <div className="mt-1 flex w-full max-w-[220px] justify-between font-mono text-xs tabular-nums text-slate-500">
                <span>200</span>
                <span>500</span>
                <span>800</span>
              </div>
            </div>

            {/* Score metadata & summary */}
            <div className="md:col-span-7">
              <div className="text-sm font-bold text-blue-700">
                Kategori Performa: {tier.label}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {tier.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                  <div className="font-mono text-2xl font-bold tabular-nums text-emerald-800">
                    {result.correctCount}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-emerald-900">
                    Benar
                  </div>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
                  <div className="font-mono text-2xl font-bold tabular-nums text-rose-800">
                    {result.wrongCount}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-rose-900">
                    Salah
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-100 p-3.5">
                  <div className="font-mono text-2xl font-bold tabular-nums text-slate-800">
                    {result.unansweredCount}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-700">
                    Tidak Dijawab
                  </div>
                </div>
                <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3.5">
                  <div className="font-mono text-2xl font-bold tabular-nums text-blue-900">
                    {result.accuracyPercent}%
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-blue-900">
                    Ketepatan
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600 tabular-nums">
                <span>
                  Theta (θ) EAP:{' '}
                  <strong className="font-mono text-slate-900">
                    {result.theta >= 0 ? `+${result.theta}` : result.theta}
                  </strong>
                </span>
                <span>
                  SE(θ):{' '}
                  <strong className="font-mono text-slate-900">
                    {result.standardError}
                  </strong>
                </span>
                <span>
                  Estimasi persentil latihan:{' '}
                  <strong className="font-mono text-slate-900">
                    P{result.percentileEstimate}
                  </strong>
                </span>
              </div>

              <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
                <strong>Catatan transparansi:</strong> Skor dihitung menggunakan
                model <strong>IRT 2-Parameter Logistic (2PL)</strong> metode{' '}
                <em>Expected A Posteriori (EAP)</em> dengan parameter diskriminasi
                (a) dan kesulitan (b) hasil simulasi latihan, bukan hasil kalibrasi
                empiris populasi resmi UTBK-SNBT.
              </p>
            </div>
          </div>
        </section>

        {/* Category breakdown chart + Recommendations */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-slate-900">
              <TrendingUp className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <h2 className="text-lg font-bold">
                Grafik Performa per Bidang Penalaran
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Persentase jawaban benar dibandingkan jumlah total soal pada tiap kompetensi.
            </p>

            <div className="mt-6 space-y-5">
              {result.categoryBreakdown.map((cat) => (
                <div key={cat.category}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold text-slate-900">
                      {cat.category}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-slate-700">
                      {cat.correct}/{cat.total} benar ({cat.accuracy}%)
                    </span>
                  </div>
                  <div className="mt-2 h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${cat.accuracy}%`,
                        background:
                          cat.accuracy >= 75
                            ? 'linear-gradient(90deg, #059669, #0891b2)'
                            : cat.accuracy >= 50
                            ? 'linear-gradient(90deg, #1d4ed8, #06b6d4)'
                            : 'linear-gradient(90deg, #e11d48, #f97316)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-slate-900">
              <Target className="h-5 w-5 text-cyan-700" aria-hidden="true" />
              <h2 className="text-lg font-bold">
                Rekomendasi Peningkatan
              </h2>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              {result.recommendations.map((rec, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 p-3.5"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                    aria-hidden="true"
                  />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Weak sub-skills list */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Evaluasi Soal yang Perlu Ditinjau ({result.weakSubSkills.length})
            </h2>
            <p className="text-xs text-slate-600">
              Klik salah satu soal untuk langsung membuka pembahasan lengkapnya.
            </p>
          </div>

          {result.weakSubSkills.length === 0 ? (
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm font-medium text-emerald-900">
              Luar biasa! Seluruh 30 soal berhasil dijawab dengan tepat. Kamu tetap dapat
              membuka pembahasan Mode Kilat Mister Jonas untuk mempertajam kecepatan.
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {result.weakSubSkills.map((item) => (
                <button
                  key={item.questionId}
                  type="button"
                  onClick={() => onJumpToQuestion(item.questionId)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-left transition-colors hover:border-blue-400 hover:bg-white cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="font-mono font-bold text-slate-900">
                        Soal {item.questionId}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.difficultyLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          item.status === 'wrong'
                            ? 'font-semibold text-rose-700'
                            : 'font-semibold text-slate-600'
                        }
                      >
                        {item.status === 'wrong' ? 'Salah' : 'Kosong'}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold text-slate-800">
                      {item.subSkill}
                    </div>
                  </div>
                  <ArrowLeft
                    className="h-4 w-4 shrink-0 rotate-180 text-blue-700"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
