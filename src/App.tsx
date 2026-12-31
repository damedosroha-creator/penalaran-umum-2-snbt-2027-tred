import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Grid2x2,
  Home,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  SLIDE_GROUPS,
  TOTAL_QUESTIONS,
  TOTAL_SLIDES,
  TRYOUT_DURATION_SECONDS,
  findSlideIndexByQuestionId,
} from './data/questions';
import { AppMode, AppView, OptionKey } from './types/quiz';
import { computeIRTResult } from './utils/irt';
import {
  clearSavedProgress,
  loadSavedProgress,
  saveProgress,
} from './utils/storage';
import { narrator, SpeechStatus } from './utils/speech';
import { CoverScreen } from './components/CoverScreen';
import { StimulusRenderer } from './components/StimulusRenderer';
import { NarratorBar } from './components/NarratorBar';
import { ExplanationPanel } from './components/ExplanationPanel';
import { QuestionNavigator } from './components/QuestionNavigator';
import { ConfirmModal } from './components/ConfirmModal';
import { ResultsScreen } from './components/ResultsScreen';

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function App() {
  const initialSaved = useMemo(
    () => loadSavedProgress(TOTAL_SLIDES, TRYOUT_DURATION_SECONDS),
    []
  );

  const shouldAutostart = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  }, []);

  const [view, setView] = useState<AppView>(() =>
    shouldAutostart ? 'quiz' : 'cover'
  );
  const [mode, setMode] = useState<AppMode>(
    () => initialSaved?.mode ?? 'latihan'
  );
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(
    () => initialSaved?.currentSlideIndex ?? 0
  );
  const [answers, setAnswers] = useState<Record<number, OptionKey>>(
    () => initialSaved?.answers ?? {}
  );
  const [flagged, setFlagged] = useState<number[]>(
    () => initialSaved?.flagged ?? []
  );
  const [isSubmitted, setIsSubmitted] = useState<boolean>(
    () => initialSaved?.isSubmitted ?? false
  );
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    () => initialSaved?.remainingSeconds ?? TRYOUT_DURATION_SECONDS
  );

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenNotice, setFullscreenNotice] = useState<string | null>(null);
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>('idle');
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);

  const currentSlide = SLIDE_GROUPS[currentSlideIndex] ?? SLIDE_GROUPS[0];
  const answeredCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => Boolean(answers[q.id])).length,
    [answers]
  );
  const hasSavedProgress = answeredCount > 0 || flagged.length > 0 || currentSlideIndex > 0 || isSubmitted;

  const irtResult = useMemo(
    () => computeIRTResult(ALL_QUESTIONS, answers),
    [answers]
  );

  // Subscribe to TTS controller
  useEffect(() => {
    return narrator.subscribe((status, id) => {
      setSpeechStatus(status);
      setActiveSpeechId(id);
    });
  }, []);

  // Stop speech when navigating slides or views
  useEffect(() => {
    narrator.stop();
  }, [currentSlideIndex, view]);

  // Persist progress automatically to localStorage
  useEffect(() => {
    saveProgress({
      version: 1,
      mode,
      currentSlideIndex,
      answers,
      flagged,
      isSubmitted,
      remainingSeconds,
      updatedAt: new Date().toISOString(),
    });
  }, [mode, currentSlideIndex, answers, flagged, isSubmitted, remainingSeconds]);

  // Countdown timer in active Try Out mode
  useEffect(() => {
    if (view !== 'quiz' || mode !== 'tryout' || isSubmitted) return;
    if (remainingSeconds <= 0) {
      setIsSubmitted(true);
      setView('results');
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view, mode, isSubmitted, remainingSeconds]);

  // Sync fullscreen status
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    setFullscreenNotice(null);
    const el = document.documentElement;
    if (
      !document.fullscreenEnabled ||
      typeof el.requestFullscreen !== 'function'
    ) {
      setFullscreenNotice(
        'Browser ini tidak mendukung mode layar penuh (Fullscreen API).'
      );
      return;
    }
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else if (typeof document.exitFullscreen === 'function') {
        await document.exitFullscreen();
      }
    } catch {
      setFullscreenNotice(
        'Mode layar penuh diblokir oleh pengaturan browser atau frame saat ini.'
      );
    }
  }, []);

  const handleSelectOption = useCallback(
    (questionId: number, optionKey: OptionKey) => {
      if (isSubmitted) return;
      setAnswers((prev) => ({ ...prev, [questionId]: optionKey }));
    },
    [isSubmitted]
  );

  const handleToggleFlag = useCallback((questionId: number) => {
    setFlagged((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  }, []);

  const goToSlide = useCallback((idx: number) => {
    const bounded = Math.max(0, Math.min(TOTAL_SLIDES - 1, idx));
    setCurrentSlideIndex(bounded);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectQuestion = useCallback(
    (questionId: number) => {
      const idx = findSlideIndexByQuestionId(questionId);
      if (idx !== -1) {
        goToSlide(idx);
      }
    },
    [goToSlide]
  );

  // Keyboard shortcuts for desktop speed
  useEffect(() => {
    if (view !== 'quiz' || showFinishModal || showResetModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' && currentSlideIndex < TOTAL_SLIDES - 1) {
        goToSlide(currentSlideIndex + 1);
      } else if (e.key === 'ArrowLeft' && currentSlideIndex > 0) {
        goToSlide(currentSlideIndex - 1);
      } else if (
        !isSubmitted &&
        currentSlide.questions.length === 1 &&
        ['a', 'b', 'c', 'd', 'e'].includes(e.key.toLowerCase())
      ) {
        const key = e.key.toUpperCase() as OptionKey;
        handleSelectOption(currentSlide.questions[0].id, key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    view,
    showFinishModal,
    showResetModal,
    currentSlideIndex,
    currentSlide,
    isSubmitted,
    goToSlide,
    handleSelectOption,
  ]);

  const performReset = useCallback(() => {
    narrator.stop();
    clearSavedProgress();
    setAnswers({});
    setFlagged([]);
    setCurrentSlideIndex(0);
    setIsSubmitted(false);
    setRemainingSeconds(TRYOUT_DURATION_SECONDS);
    setShowResetModal(false);
    setView('quiz');
  }, []);

  const handleStartFreshOrResume = useCallback(() => {
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleFinishAction = useCallback(() => {
    if (isSubmitted) {
      setView('results');
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      setShowFinishModal(true);
    }
  }, [isSubmitted]);

  const handleConfirmFinish = useCallback(() => {
    narrator.stop();
    setIsSubmitted(true);
    setShowFinishModal(false);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSpeakStimulus = () => {
    const parts: string[] = [
      `${currentSlide.label}.`,
      ...currentSlide.introParagraphs,
    ];
    if (currentSlide.visual?.type === 'line_chart') {
      parts.push(
        `Grafik garis ${currentSlide.visual.title}, satuan ${currentSlide.visual.yUnitLabel}.`,
        ...currentSlide.visual.points.map(
          (p) =>
            `${p.label}: pemasukan ${p.income} ribu rupiah, pengeluaran ${p.expense} ribu rupiah.`
        )
      );
    } else if (currentSlide.visual?.type === 'pie_chart') {
      parts.push(
        `Diagram lingkaran ${currentSlide.visual.title}, total ${currentSlide.visual.totalValue} orang.`,
        ...currentSlide.visual.slices.map(
          (s) => `${s.label} sebesar ${s.percentage} persen.`
        )
      );
    } else if (currentSlide.visual?.type === 'table') {
      parts.push(
        `Tabel ${currentSlide.visual.title}.`,
        ...currentSlide.visual.rows.map(
          (r) => `${r[0]}: Token P ${r[1]}, Token Q ${r[2]}.`
        )
      );
    }
    narrator.speak(parts.join(' '), `stim-${currentSlide.slideNumber}`);
  };

  const canShowExplanation = mode === 'latihan' || isSubmitted;
  const activeQuestionIds = currentSlide.questions.map((q) => q.id);

  if (view === 'cover') {
    return (
      <>
        <CoverScreen
          selectedMode={mode}
          onModeChange={(nextMode) => setMode(nextMode)}
          hasSavedProgress={hasSavedProgress}
          savedAnsweredCount={answeredCount}
          onStart={() => {
            if (isSubmitted) {
              setIsSubmitted(false);
              setRemainingSeconds(TRYOUT_DURATION_SECONDS);
            }
            handleStartFreshOrResume();
          }}
          onResume={handleStartFreshOrResume}
          onResetSaved={() => setShowResetModal(true)}
        />
        <ConfirmModal
          open={showResetModal}
          tone="danger"
          title="Reset Seluruh Progres?"
          description="Seluruh jawaban tersimpan dan tanda ragu-ragu akan dihapus. Data soal tetap utuh."
          confirmLabel="YA, RESET PROGRES"
          onConfirm={() => {
            clearSavedProgress();
            setAnswers({});
            setFlagged([]);
            setCurrentSlideIndex(0);
            setIsSubmitted(false);
            setRemainingSeconds(TRYOUT_DURATION_SECONDS);
            setShowResetModal(false);
          }}
          onCancel={() => setShowResetModal(false)}
        />
      </>
    );
  }

  if (view === 'results') {
    return (
      <ResultsScreen
        result={irtResult}
        onReviewAll={() => {
          setView('quiz');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onJumpToQuestion={(qId) => {
          const idx = findSlideIndexByQuestionId(qId);
          if (idx !== -1) setCurrentSlideIndex(idx);
          setView('quiz');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onRetry={() => {
          clearSavedProgress();
          setAnswers({});
          setFlagged([]);
          setCurrentSlideIndex(0);
          setIsSubmitted(false);
          setRemainingSeconds(TRYOUT_DURATION_SECONDS);
          setView('quiz');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        onGoHome={() => {
          setView('cover');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Compact single-row sticky top bar (<= 15% mobile height) */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setView('cover')}
            className="truncate text-left text-sm font-extrabold tracking-tight text-slate-900 hover:text-blue-700 transition-colors cursor-pointer sm:text-base whitespace-nowrap shrink-0"
          >
            PU GACOR MISTER JONAS 2
          </button>

          <div className="flex items-center gap-2 sm:gap-4 text-xs font-medium text-slate-600 shrink-0">
            <span className="hidden md:inline whitespace-nowrap tabular-nums">
              {mode === 'tryout' ? 'Try Out' : 'Latihan'} · {answeredCount}/{TOTAL_QUESTIONS} dijawab
            </span>
            {mode === 'tryout' && !isSubmitted && (
              <span
                className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold tabular-nums whitespace-nowrap ${
                  remainingSeconds <= 300 ? 'text-rose-600' : 'text-blue-700'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatClock(remainingSeconds)}
              </span>
            )}
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={
                isFullscreen ? 'Keluar layar penuh' : 'Aktifkan layar penuh'
              }
              title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 transition-colors cursor-pointer shrink-0"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline whitespace-nowrap">
                {isFullscreen ? 'Keluar' : 'Fullscreen'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Buka navigasi soal"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-blue-400 lg:hidden cursor-pointer shrink-0"
            >
              <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{currentSlide.slideNumber}/{TOTAL_SLIDES}</span>
            </button>
          </div>
        </div>
      </header>

      {fullscreenNotice && (
        <div className="mx-auto mt-3 w-full max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
            <span>{fullscreenNotice}</span>
            <button
              type="button"
              onClick={() => setFullscreenNotice(null)}
              className="font-semibold underline cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Main workspace */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Slide content column */}
        <div className="min-w-0 flex-1 space-y-5">
          {/* Unique slide header motivation */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span className="font-mono text-blue-700">
                Slide {currentSlide.slideNumber}/{TOTAL_SLIDES}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentSlide.label}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-500">
                {currentSlide.stimulusTypeLabel}
              </span>
            </div>
            <p className="text-xs font-medium italic text-cyan-800 sm:text-[13px]">
              “{currentSlide.headerMotivation}”
            </p>
          </div>

          {/* Stimulus card with subtle mechanical wave border */}
          <section className="wave-card-border-subtle">
            <div className="wave-card-inner-subtle p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <span className="text-xs font-bold tracking-wide text-blue-700">
                  {currentSlide.questions.length > 1
                    ? 'Stimulus Bersama (Soal 24 & 25)'
                    : 'Stimulus'}
                </span>
                <NarratorBar
                  compact
                  speechStatus={speechStatus}
                  activeSpeechId={activeSpeechId}
                  targetId={`stim-${currentSlide.slideNumber}`}
                  label="DENGARKAN STIMULUS"
                  onPlay={handleSpeakStimulus}
                  onPause={() => narrator.pause()}
                  onResume={() => narrator.resume()}
                  onStop={() => narrator.stop()}
                />
              </div>

              <div className="question-prose mt-4 space-y-3 text-base leading-[1.75] text-slate-800 sm:text-[17px]">
                {currentSlide.introParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {currentSlide.visual && (
                <StimulusRenderer visual={currentSlide.visual} />
              )}

              {currentSlide.footerNote && (
                <p className="mt-3 text-xs text-slate-500">
                  {currentSlide.footerNote}
                </p>
              )}

              {currentSlide.questions.length > 1 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                  <span className="text-xs font-medium text-slate-600">
                    Loncat cepat dalam kelompok:
                  </span>
                  {currentSlide.questions.map((q) => (
                    <a
                      key={q.id}
                      href={`#soal-${q.id}`}
                      className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800 hover:bg-blue-100 transition-colors"
                    >
                      Soal {q.id}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Question card(s) with animated colorful mechanical wave border */}
          <div className="space-y-6">
            {currentSlide.questions.map((q) => {
              const userChoice = answers[q.id];
              const isFlagged = flagged.includes(q.id);
              const qSpeechText = [
                `Soal nomor ${q.id}.`,
                q.prompt,
                ...q.options.map((o) => `Pilihan ${o.key}: ${o.text}.`),
              ].join(' ');

              return (
                <article
                  key={q.id}
                  id={`soal-${q.id}`}
                  className="wave-card-border"
                >
                  <div className="wave-card-inner p-5 sm:p-7">
                    {/* Question header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                          <span className="font-mono text-sm font-bold text-blue-700">
                            Soal {q.id}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{q.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{q.irt.difficultyLabel}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Kompetensi: {q.subSkill}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <NarratorBar
                          compact
                          speechStatus={speechStatus}
                          activeSpeechId={activeSpeechId}
                          targetId={`q-${q.id}`}
                          label="DENGARKAN SOAL"
                          onPlay={() => narrator.speak(qSpeechText, `q-${q.id}`)}
                          onPause={() => narrator.pause()}
                          onResume={() => narrator.resume()}
                          onStop={() => narrator.stop()}
                        />
                        <button
                          type="button"
                          onClick={() => handleToggleFlag(q.id)}
                          aria-pressed={isFlagged}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isFlagged
                              ? 'border-amber-500 bg-amber-400 text-slate-950'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-amber-400 hover:text-amber-800'
                          }`}
                        >
                          <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                          {isFlagged ? 'DITANDAI RAGU' : 'TANDAI RAGU-RAGU'}
                        </button>
                      </div>
                    </div>

                    {/* Prompt */}
                    <h2 className="question-prose mt-5 text-lg font-bold leading-snug text-slate-900 sm:text-[19px]">
                      {q.prompt}
                    </h2>

                    {/* Options A–E */}
                    <fieldset className="mt-5 space-y-2.5">
                      <legend className="sr-only">
                        Pilihan jawaban untuk soal nomor {q.id}
                      </legend>
                      {q.options.map((opt) => {
                        const selected = userChoice === opt.key;
                        const isKey = opt.key === q.correctOption;

                        let optStyle =
                          'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                        let keyBadgeStyle =
                          'border-slate-300 bg-slate-50 text-slate-700';

                        if (isSubmitted) {
                          if (isKey) {
                            optStyle =
                              'border-emerald-500 bg-emerald-50 text-emerald-950';
                            keyBadgeStyle =
                              'border-emerald-600 bg-emerald-600 text-white';
                          } else if (selected && !isKey) {
                            optStyle =
                              'border-rose-400 bg-rose-50 text-rose-950';
                            keyBadgeStyle =
                              'border-rose-600 bg-rose-600 text-white';
                          }
                        } else if (selected) {
                          optStyle =
                            'border-blue-700 bg-blue-50 text-blue-950 ring-1 ring-blue-700';
                          keyBadgeStyle =
                            'border-blue-700 bg-blue-700 text-white';
                        }

                        return (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => handleSelectOption(q.id, opt.key)}
                            aria-pressed={selected}
                            className={`flex w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer ${optStyle}`}
                          >
                            <span
                              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors ${keyBadgeStyle}`}
                            >
                              {opt.key}
                            </span>
                            <span className="text-[15px] leading-relaxed sm:text-base">
                              {opt.text}
                            </span>
                          </button>
                        );
                      })}
                    </fieldset>

                    {/* Explanation panel (openable in Latihan mode or after Try Out is submitted) */}
                    {canShowExplanation ? (
                      <ExplanationPanel
                        key={`exp-${q.id}-${isSubmitted ? 'sub' : 'lat'}`}
                        question={q}
                        userAnswer={userChoice}
                        speechStatus={speechStatus}
                        activeSpeechId={activeSpeechId}
                        onSpeak={(txt, id) => narrator.speak(txt, id)}
                        onPause={() => narrator.pause()}
                        onResume={() => narrator.resume()}
                        onStop={() => narrator.stop()}
                        defaultOpen={isSubmitted}
                      />
                    ) : (
                      <p className="mt-5 border-t border-slate-100 pt-3 text-xs text-slate-500">
                        Pembahasan dan kunci jawaban dikunci selama Mode Try Out
                        berlangsung. Selesaikan try out untuk melihat skor IRT dan
                        seluruh pembahasan.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Slide Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={currentSlideIndex === 0}
              onClick={() => goToSlide(currentSlideIndex - 1)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              SEBELUMNYA
            </button>

            <button
              type="button"
              onClick={() => setView('cover')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              Halaman Awal
            </button>

            {currentSlideIndex < TOTAL_SLIDES - 1 ? (
              <button
                type="button"
                onClick={() => goToSlide(currentSlideIndex + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-800 cursor-pointer whitespace-nowrap"
              >
                SELANJUTNYA
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishAction}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-cyan-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:from-blue-800 hover:to-cyan-700 cursor-pointer whitespace-nowrap"
              >
                {isSubmitted ? 'LIHAT HASIL IRT' : 'SELESAIKAN TRY OUT'}
              </button>
            )}
          </div>

          {/* Unique slide footer motivation */}
          <footer className="border-t border-slate-200 pt-4 pb-8 text-center">
            <p className="text-xs font-medium italic text-slate-600 sm:text-sm">
              “{currentSlide.footerMotivation}”
            </p>
          </footer>
        </div>

        {/* Right sidebar navigator on desktop + mobile drawer */}
        <QuestionNavigator
          questions={ALL_QUESTIONS}
          answers={answers}
          flagged={flagged}
          activeQuestionIds={activeQuestionIds}
          isSubmitted={isSubmitted}
          onSelectQuestion={handleSelectQuestion}
          onFinishClick={handleFinishAction}
          onResetClick={() => setShowResetModal(true)}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />
      </main>

      {/* Confirmation Modals */}
      <ConfirmModal
        open={showFinishModal}
        tone="primary"
        title="Selesaikan Try Out Sekarang?"
        description="Setelah selesai, jawaban akan dikunci dan sistem akan menghitung estimasi skor IRT 2PL (200–800) beserta analisis kelemahan dan seluruh pembahasan."
        confirmLabel="YA, SELESAIKAN"
        stats={[
          { label: 'Terjawab', value: answeredCount },
          { label: 'Kosong', value: TOTAL_QUESTIONS - answeredCount },
          { label: 'Ragu-ragu', value: flagged.length },
        ]}
        onConfirm={handleConfirmFinish}
        onCancel={() => setShowFinishModal(false)}
      />

      <ConfirmModal
        open={showResetModal}
        tone="danger"
        title="Reset Seluruh Progres?"
        description="Semua jawaban yang sudah dipilih, tanda ragu-ragu, dan timer akan dikembalikan ke kondisi awal. Bank soal tidak akan terhapus."
        confirmLabel="YA, RESET PROGRES"
        onConfirm={performReset}
        onCancel={() => setShowResetModal(false)}
      />
    </div>
  );
}
