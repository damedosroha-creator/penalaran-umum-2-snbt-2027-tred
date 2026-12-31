import { useState } from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { AppMode } from '../types/quiz';
import { TOTAL_QUESTIONS, TOTAL_SLIDES } from '../data/questions';

const COVER_IMAGE_PATH =
  '/src/assets/images/snbt_cover_neural_academic_1798679774975.jpg';

interface CoverScreenProps {
  selectedMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  hasSavedProgress: boolean;
  savedAnsweredCount: number;
  onStart: () => void;
  onResume: () => void;
  onResetSaved: () => void;
}

export function CoverScreen({
  selectedMode,
  onModeChange,
  hasSavedProgress,
  savedAnsweredCount,
  onStart,
  onResume,
  onResetSaved,
}: CoverScreenProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-blue-50/40">
      <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-8 lg:py-9">
        {/* Top subtle academic identity line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="text-sm font-bold tracking-tight text-slate-900">
            Mister Jonas Academic Lab
          </div>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-600 tabular-nums">
            <span>UTBK-SNBT 2027</span>
            <span aria-hidden="true">·</span>
            <span>{TOTAL_QUESTIONS} Soal Terdeteksi</span>
            <span aria-hidden="true">·</span>
            <span>{TOTAL_SLIDES} Slide</span>
          </div>
        </div>

        {/* Symmetric two-column hero */}
        <section className="mt-7 grid grid-cols-1 items-center gap-8 lg:mt-9 lg:grid-cols-12 lg:gap-10">
          {/* Copy column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-cyan-700">
              Latihan Intensif dan Try Out SNBT 2027
            </p>

            <h1 className="headline-balance mt-2.5 text-[clamp(2.15rem,4.1vw,3.4rem)] font-extrabold leading-[1.06] tracking-tight text-slate-900">
              PENALARAN UMUM
              <span className="mt-1 block bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                GACOR MISTER JONAS 2
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Platform evaluasi penalaran deduktif, induktif, evaluasi argumen,
              dan kuantitatif dengan struktur soal autentik serta penilaian
              estimasi IRT 2PL rentang 200–800.
            </p>

            {/* Key bullets */}
            <ul className="mt-5 grid grid-cols-1 gap-2 text-sm font-medium text-slate-800 sm:grid-cols-2">
              <li className="flex items-center gap-2.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-blue-700"
                  aria-hidden="true"
                />
                Persiapan UTBK-SNBT 2027
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-blue-700"
                  aria-hidden="true"
                />
                Latihan Penalaran Umum
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-blue-700"
                  aria-hidden="true"
                />
                Tingkat kesulitan bertahap hingga HOTS
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-blue-700"
                  aria-hidden="true"
                />
                Dibimbing oleh Mister Jonas
              </li>
            </ul>

            {/* Mode selector */}
            <div className="mt-6">
              <span className="mb-2 block text-xs font-semibold text-slate-600">
                Pilih mode pengerjaan:
              </span>
              <div
                className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
                role="tablist"
                aria-label="Pilih mode pengerjaan"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedMode === 'latihan'}
                  onClick={() => onModeChange('latihan')}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedMode === 'latihan'
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Mode Latihan
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedMode === 'tryout'}
                  onClick={() => onModeChange('tryout')}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedMode === 'tryout'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Mode Try Out (30 Menit)
                </button>
              </div>
              <p className="mt-1.5 text-xs text-slate-600">
                {selectedMode === 'latihan'
                  ? 'Pembahasan Mode Formal dan Mode Kilat dapat langsung dibuka pada tiap soal.'
                  : 'Kunci jawaban dan pembahasan terkunci hingga kamu menekan Selesaikan Try Out.'}
              </p>
            </div>

            {/* Primary CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-700 to-cyan-600 px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-700/20 transition-transform hover:scale-[1.01] hover:from-blue-800 hover:to-cyan-700 active:scale-[0.99] whitespace-nowrap cursor-pointer"
              >
                MULAI LATIHAN
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>

              {hasSavedProgress && (
                <>
                  <button
                    type="button"
                    onClick={onResume}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-white px-5 py-3.5 text-sm font-bold text-blue-800 hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    LANJUTKAN ({savedAnsweredCount}/{TOTAL_QUESTIONS})
                  </button>
                  <button
                    type="button"
                    onClick={onResetSaved}
                    aria-label="Hapus progres tersimpan"
                    className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 hover:text-rose-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Illustration column */}
          <div className="lg:col-span-5">
            <div className="wave-card-border mx-auto max-w-[390px] lg:max-w-[420px]">
              <div className="wave-card-inner overflow-hidden p-3 sm:p-4">
                {!imgFailed ? (
                  <img
                    src={COVER_IMAGE_PATH}
                    alt="Ilustrasi jaringan saraf buatan, pola logika, dan kurva penalaran matematis bernuansa biru elektrik dan cyan"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex aspect-square w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-700 p-8 text-center text-white">
                    <Brain className="h-16 w-16 text-cyan-300" aria-hidden="true" />
                    <p className="mt-4 text-lg font-bold">
                      Penalaran Umum SNBT 2027
                    </p>
                    <p className="mt-1 text-sm text-blue-100">
                      Jaringan logika & pemetaan kognitif
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom 3-column summary strip aligned strictly to PDF structure */}
        <section className="mt-9 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-3">
          <div className="flex items-start gap-3.5">
            <Layers className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900">
                {TOTAL_QUESTIONS} Soal
              </div>
              <p className="mt-0.5 text-sm text-slate-600">
                Jumlah dan struktur identik dengan sumber PDF dalam {TOTAL_SLIDES} slide interaktif.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700" aria-hidden="true" />
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900">
                30 Menit
              </div>
              <p className="mt-0.5 text-sm text-slate-600">
                Timer standar try out SNBT dengan penyimpanan otomatis di browser.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Brain className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" aria-hidden="true" />
            <div>
              <div className="font-mono text-2xl font-bold tabular-nums text-slate-900">
                200–800
              </div>
              <p className="mt-0.5 text-sm text-slate-600">
                Estimasi skor berbasis model IRT 2PL dengan pembahasan Formal dan Kilat.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
