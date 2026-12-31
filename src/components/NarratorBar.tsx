import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { SpeechStatus } from '../utils/speech';

interface NarratorBarProps {
  speechStatus: SpeechStatus;
  activeSpeechId: string | null;
  targetId: string;
  label: string;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  compact?: boolean;
}

export function NarratorBar({
  speechStatus,
  activeSpeechId,
  targetId,
  label,
  onPlay,
  onPause,
  onResume,
  onStop,
  compact = false,
}: NarratorBarProps) {
  const isCurrent = activeSpeechId === targetId;
  const isUnsupported = speechStatus === 'unsupported';

  if (isUnsupported) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        Narator suara tidak didukung browser ini
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onPlay}
        className={`inline-flex items-center gap-1.5 rounded-lg border font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-1.5 text-xs sm:text-[13px]'
        } ${
          isCurrent && speechStatus !== 'idle'
            ? 'border-cyan-600 bg-cyan-50 text-cyan-800'
            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700'
        }`}
      >
        <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {label}
      </button>

      {isCurrent && speechStatus === 'playing' && (
        <button
          type="button"
          onClick={onPause}
          aria-label="Jeda narator"
          className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-blue-800 hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          JEDA
        </button>
      )}

      {isCurrent && speechStatus === 'paused' && (
        <button
          type="button"
          onClick={onResume}
          aria-label="Lanjutkan narator"
          className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-800 hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          LANJUTKAN
        </button>
      )}

      {isCurrent && (speechStatus === 'playing' || speechStatus === 'paused') && (
        <button
          type="button"
          onClick={onStop}
          aria-label="Hentikan narator"
          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Square className="h-3 w-3 fill-current" aria-hidden="true" />
          HENTIKAN
        </button>
      )}
    </div>
  );
}
