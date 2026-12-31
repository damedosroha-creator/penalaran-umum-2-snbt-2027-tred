/**
 * Smart bilingual Text-to-Speech narrator utility using the browser Web Speech API.
 * Sanitizes technical/math symbols into natural spoken Indonesian and switches voice
 * language for embedded English segments when available.
 */

export interface SpeechSegment {
  text: string;
  lang: 'id-ID' | 'en-US';
}

export type SpeechStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

const ENGLISH_TERM_PATTERNS = [
  'newsletter',
  'multilayer sachet',
  'cloud storage',
  'data science',
  'startup edutech',
  'a day in my life',
  'hoaks',
];

export function sanitizeTextForSpeech(raw: string): string {
  return raw
    .replace(/\*/g, '')
    .replace(/•/g, ', ')
    .replace(/·/g, ', ')
    .replace(/→|⟹/g, ' menghasilkan ')
    .replace(/≥/g, ' lebih besar atau sama dengan ')
    .replace(/≤/g, ' kurang dari atau sama dengan ')
    .replace(/≠/g, ' tidak sama dengan ')
    .replace(/∀x/g, ' untuk setiap ')
    .replace(/∃x/g, ' terdapat sebagian ')
    .replace(/∧/g, ' dan ')
    .replace(/∨/g, ' atau ')
    .replace(/~P|~Q/g, ' negasi ')
    .replace(/−/g, ' dikurangi ')
    .replace(/÷/g, ' dibagi ')
    .replace(/×/g, ' dikali ')
    .replace(/\|/g, ' ')
    .replace(/\b(\d+)\s*\/\s*(\d+)\b/g, '$1 per $2')
    .replace(/%/g, ' persen ')
    .replace(/\s*\.\.\.\.\s*/g, ' titik-titik ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function splitBilingualSegments(input: string): SpeechSegment[] {
  const cleaned = sanitizeTextForSpeech(input);
  if (!cleaned) return [];

  // Only split genuine English loan phrases so Indonesian stays smooth and natural
  const engTerms = ENGLISH_TERM_PATTERNS.filter((t) => t !== 'hoaks');
  const escaped = engTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');

  const segments: SpeechSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(cleaned)) !== null) {
    if (match.index > lastIndex) {
      const idChunk = cleaned.slice(lastIndex, match.index).trim();
      if (idChunk) segments.push({ text: idChunk, lang: 'id-ID' });
    }
    segments.push({ text: match[0], lang: 'en-US' });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < cleaned.length) {
    const tail = cleaned.slice(lastIndex).trim();
    if (tail) segments.push({ text: tail, lang: 'id-ID' });
  }

  return segments;
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

function pickBestVoice(lang: 'id-ID' | 'en-US'): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  const prefix = lang.slice(0, 2).toLowerCase();
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ?? null;
}

class NarratorController {
  private queue: SpeechSegment[] = [];
  private activeId: string | null = null;
  private status: SpeechStatus = 'idle';
  private listeners = new Set<(status: SpeechStatus, activeId: string | null) => void>();

  subscribe(fn: (status: SpeechStatus, activeId: string | null) => void): () => void {
    this.listeners.add(fn);
    fn(isSpeechSupported() ? this.status : 'unsupported', this.activeId);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    for (const fn of this.listeners) {
      fn(isSpeechSupported() ? this.status : 'unsupported', this.activeId);
    }
  }

  speak(rawText: string, sourceId: string) {
    if (!isSpeechSupported()) {
      this.status = 'unsupported';
      this.activeId = null;
      this.emit();
      return;
    }

    this.stop();
    const segments = splitBilingualSegments(rawText);
    if (segments.length === 0) return;

    this.queue = segments;
    this.activeId = sourceId;
    this.status = 'playing';
    this.emit();
    this.speakNext();
  }

  private speakNext() {
    if (!isSpeechSupported()) return;
    if (this.queue.length === 0) {
      this.status = 'idle';
      this.activeId = null;
      this.emit();
      return;
    }

    const segment = this.queue.shift()!;
    const utterance = new SpeechSynthesisUtterance(segment.text);
    utterance.lang = segment.lang;
    utterance.rate = segment.lang === 'id-ID' ? 0.96 : 0.95;
    utterance.pitch = 1.0;

    const voice = pickBestVoice(segment.lang);
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (this.status === 'playing') {
        this.speakNext();
      }
    };

    utterance.onerror = () => {
      this.status = 'idle';
      this.activeId = null;
      this.queue = [];
      this.emit();
    };

    window.speechSynthesis.speak(utterance);
  }

  pause() {
    if (!isSpeechSupported() || this.status !== 'playing') return;
    window.speechSynthesis.pause();
    this.status = 'paused';
    this.emit();
  }

  resume() {
    if (!isSpeechSupported() || this.status !== 'paused') return;
    window.speechSynthesis.resume();
    this.status = 'playing';
    this.emit();
  }

  stop() {
    if (!isSpeechSupported()) return;
    this.queue = [];
    this.activeId = null;
    this.status = 'idle';
    window.speechSynthesis.cancel();
    this.emit();
  }
}

export const narrator = new NarratorController();
