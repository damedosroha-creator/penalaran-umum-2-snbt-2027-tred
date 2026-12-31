import { CheckCircle2, Flag, RotateCcw, X } from 'lucide-react';
import { OptionKey, Question } from '../types/quiz';

interface QuestionNavigatorProps {
  questions: Question[];
  answers: Record<number, OptionKey>;
  flagged: number[];
  activeQuestionIds: number[];
  isSubmitted: boolean;
  onSelectQuestion: (questionId: number) => void;
  onFinishClick: () => void;
  onResetClick: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function QuestionNavigator({
  questions,
  answers,
  flagged,
  activeQuestionIds,
  isSubmitted,
  onSelectQuestion,
  onFinishClick,
  onResetClick,
  mobileOpen = false,
  onCloseMobile,
}: QuestionNavigatorProps) {
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const flaggedCount = flagged.length;
  const unansweredCount = questions.length - answeredCount;

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Navigasi Nomor Soal</h2>
          <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
            {answeredCount} terjawab · {unansweredCount} belum · {flaggedCount} ragu
          </p>
        </div>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup navigasi soal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Legend */}
      <div className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1.5 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs bg-blue-700" aria-hidden="true" />
          Sudah dijawab
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs border border-slate-300 bg-white" aria-hidden="true" />
          Belum dijawab
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs bg-amber-400" aria-hidden="true" />
          Ragu-ragu
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs border-2 border-cyan-600 bg-cyan-50" aria-hidden="true" />
          Slide aktif
        </span>
      </div>

      {/* 30-item grid */}
      <div className="mt-4 grid grid-cols-5 gap-2">
        {questions.map((q) => {
          const isAnswered = Boolean(answers[q.id]);
          const isFlagged = flagged.includes(q.id);
          const isActive = activeQuestionIds.includes(q.id);
          const isCorrect = isSubmitted && answers[q.id] === q.correctOption;
          const isWrong = isSubmitted && isAnswered && !isCorrect;

          let stateClasses =
            'border-slate-200 bg-white text-slate-700 hover:border-blue-400';

          if (isSubmitted) {
            if (isCorrect) {
              stateClasses =
                'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700';
            } else if (isWrong) {
              stateClasses =
                'border-rose-500 bg-rose-500 text-white hover:bg-rose-600';
            } else {
              stateClasses =
                'border-slate-300 bg-slate-100 text-slate-600 hover:border-slate-400';
            }
          } else if (isFlagged) {
            stateClasses =
              'border-amber-500 bg-amber-400 text-slate-950 hover:bg-amber-500';
          } else if (isAnswered) {
            stateClasses =
              'border-blue-700 bg-blue-700 text-white hover:bg-blue-800';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                onSelectQuestion(q.id);
                if (onCloseMobile) onCloseMobile();
              }}
              aria-label={`Nomor ${q.id}${
                isFlagged
                  ? ', ditandai ragu-ragu'
                  : isAnswered
                  ? ', sudah dijawab'
                  : ', belum dijawab'
              }`}
              aria-current={isActive ? 'step' : undefined}
              className={`relative flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-all cursor-pointer ${stateClasses} ${
                isActive ? 'ring-2 ring-cyan-500 ring-offset-2' : ''
              }`}
            >
              {q.id}
              {isFlagged && !isSubmitted && (
                <Flag
                  className="absolute top-0.5 right-0.5 h-2.5 w-2.5 text-slate-900"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] text-slate-500">
        Catatan: Nomor 24 dan 25 tampil bersama dalam satu slide grafik garis.
      </p>

      {/* Action buttons */}
      <div className="mt-auto space-y-2.5 pt-5">
        <button
          type="button"
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
            onFinishClick();
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          {isSubmitted ? 'LIHAT HASIL IRT' : 'SELESAIKAN TRY OUT'}
        </button>

        <button
          type="button"
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
            onResetClick();
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          RESET PROGRES
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block lg:w-72 lg:shrink-0">
        <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          {content}
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Panel navigasi nomor soal"
        >
          <div className="h-full w-full max-w-xs overflow-y-auto bg-white p-5 shadow-2xl">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
