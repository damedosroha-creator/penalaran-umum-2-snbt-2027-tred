import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import { ExplanationMode, OptionKey, Question } from '../types/quiz';
import { SpeechStatus } from '../utils/speech';
import { NarratorBar } from './NarratorBar';

interface ExplanationPanelProps {
  question: Question;
  userAnswer?: OptionKey;
  speechStatus: SpeechStatus;
  activeSpeechId: string | null;
  onSpeak: (text: string, sourceId: string) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  defaultOpen?: boolean;
}

export function ExplanationPanel({
  question,
  userAnswer,
  speechStatus,
  activeSpeechId,
  onSpeak,
  onPause,
  onResume,
  onStop,
  defaultOpen = false,
}: ExplanationPanelProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [mode, setMode] = useState<ExplanationMode>('formal');

  const isCorrect = userAnswer === question.correctOption;

  const getNarrationText = () => {
    if (mode === 'formal') {
      const f = question.explanation.formal;
      return [
        `Pembahasan formal soal nomor ${question.id}.`,
        `Kunci jawaban benar adalah opsi ${question.correctOption}.`,
        `Inti permasalahan: ${f.intiPermasalahan}`,
        `Informasi penting dari stimulus: ${f.informasiStimulus}`,
        `Konsep penalaran: ${f.konsepPenalaran}`,
        `Langkah penyelesaian: ${f.langkahPenyelesaian.join(' ')}`,
        `Alasan jawaban benar: ${f.alasanBenar}`,
        `Kesimpulan akhir: ${f.kesimpulan}`,
      ].join(' ');
    }
    const k = question.explanation.kilat;
    return [
      `Pembahasan Mode Kilat Mister Jonas soal nomor ${question.id}.`,
      `Strategi cepat: ${k.strategiCepat}`,
      `Kenali pola: ${k.kenaliPola}`,
      `Eliminasi opsi: ${k.eliminasiOpsi.join(' ')}`,
      `Trik Mister Jonas: ${k.trikMisterJonas}`,
      k.kesimpulanKilat,
    ].join(' ');
  };

  return (
    <div className="mt-5 border-t border-slate-200 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isOpen
              ? 'bg-slate-900 text-white hover:bg-slate-800'
              : 'bg-blue-700 text-white hover:bg-blue-800'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          {isOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}
          {isOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
        </button>

        {userAnswer && isOpen && (
          <span
            className={`text-sm font-semibold ${
              isCorrect ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {isCorrect
              ? `Jawaban kamu (${userAnswer}) tepat`
              : `Jawaban kamu (${userAnswer}) · Kunci: ${question.correctOption}`}
          </span>
        )}
      </div>

      {isOpen && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5">
          {/* Style switcher + narrator */}
          <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="inline-flex rounded-lg bg-slate-200/70 p-1"
              role="tablist"
              aria-label="Mode pembahasan"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'formal'}
                onClick={() => setMode('formal')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'formal'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                MODE FORMAL
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'kilat'}
                onClick={() => setMode('kilat')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'kilat'
                    ? 'bg-blue-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                MODE KILAT MISTER JONAS
              </button>
            </div>

            <NarratorBar
              compact
              speechStatus={speechStatus}
              activeSpeechId={activeSpeechId}
              targetId={`exp-${question.id}-${mode}`}
              label="DENGARKAN PEMBAHASAN"
              onPlay={() =>
                onSpeak(getNarrationText(), `exp-${question.id}-${mode}`)
              }
              onPause={onPause}
              onResume={onResume}
              onStop={onStop}
            />
          </div>

          <div className="mt-4 mb-4 flex flex-wrap items-baseline gap-2 text-sm">
            <span className="font-semibold text-slate-700">Kunci Jawaban:</span>
            <span className="font-mono font-bold text-blue-700">
              Opsi {question.correctOption}
            </span>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <span className="text-slate-600">
              Tingkat {question.irt.difficultyLabel}
            </span>
          </div>

          {mode === 'formal' ? (
            <div className="space-y-4 text-sm leading-relaxed text-slate-800 sm:text-[15px]">
              <section>
                <h4 className="font-bold text-slate-900">1. Inti Permasalahan</h4>
                <p className="mt-1">{question.explanation.formal.intiPermasalahan}</p>
              </section>

              <section>
                <h4 className="font-bold text-slate-900">
                  2. Informasi Penting dari Stimulus
                </h4>
                <p className="mt-1">{question.explanation.formal.informasiStimulus}</p>
              </section>

              <section>
                <h4 className="font-bold text-slate-900">
                  3. Konsep Penalaran yang Digunakan
                </h4>
                <p className="mt-1">{question.explanation.formal.konsepPenalaran}</p>
              </section>

              <section>
                <h4 className="font-bold text-slate-900">
                  4. Langkah Penyelesaian Sistematis
                </h4>
                <ol className="mt-1.5 list-decimal space-y-1.5 pl-5">
                  {question.explanation.formal.langkahPenyelesaian.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </section>

              <section>
                <h4 className="font-bold text-slate-900">5. Analisis Tiap Opsi</h4>
                <div className="mt-2 space-y-2">
                  {(['A', 'B', 'C', 'D', 'E'] as OptionKey[]).map((key) => {
                    const isKeyCorrect = key === question.correctOption;
                    return (
                      <div
                        key={key}
                        className={`rounded-lg border px-3.5 py-2.5 ${
                          isKeyCorrect
                            ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        <span className="font-mono font-bold mr-2">
                          Opsi {key}:
                        </span>
                        <span>{question.explanation.formal.analisisOpsi[key]}</span>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section>
                <h4 className="font-bold text-slate-900">6. Alasan Jawaban Benar</h4>
                <p className="mt-1">{question.explanation.formal.alasanBenar}</p>
              </section>

              <section className="rounded-lg border border-blue-200 bg-blue-50/80 px-4 py-3">
                <h4 className="font-bold text-blue-950">7. Kesimpulan Akhir</h4>
                <p className="mt-1 text-blue-900">
                  {question.explanation.formal.kesimpulan}
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-4 text-sm leading-relaxed text-slate-800 sm:text-[15px]">
              <section className="rounded-lg border border-cyan-200 bg-cyan-50/70 px-4 py-3">
                <h4 className="font-bold text-cyan-950">Strategi Cepat</h4>
                <p className="mt-1 text-cyan-900">
                  {question.explanation.kilat.strategiCepat}
                </p>
              </section>

              <section>
                <h4 className="font-bold text-slate-900">Kenali Pola Soal</h4>
                <p className="mt-1">{question.explanation.kilat.kenaliPola}</p>
              </section>

              <section>
                <h4 className="font-bold text-slate-900">
                  Eliminasi Opsi Pengecoh
                </h4>
                <ul className="mt-1.5 list-disc space-y-1.5 pl-5">
                  {question.explanation.kilat.eliminasiOpsi.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-lg border border-blue-200 bg-blue-50/80 px-4 py-3">
                <h4 className="font-bold text-blue-950">
                  Trik Mister Jonas
                </h4>
                <p className="mt-1 text-blue-900">
                  {question.explanation.kilat.trikMisterJonas}
                </p>
              </section>

              <div className="text-right font-semibold text-blue-700">
                {question.explanation.kilat.kesimpulanKilat}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
