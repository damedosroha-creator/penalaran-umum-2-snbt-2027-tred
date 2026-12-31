import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeIRTResult,
  estimateThetaEAP,
  probability2PL,
  thetaToScore,
} from './irt';
import { ALL_QUESTIONS } from '../data/questions';
import { OptionKey } from '../types/quiz';

test('probability2PL follows logistic monotonicity', () => {
  const pLow = probability2PL(-2, 1.2, 0);
  const pMid = probability2PL(0, 1.2, 0);
  const pHigh = probability2PL(2, 1.2, 0);
  assert.ok(pLow < pMid && pMid < pHigh);
  assert.equal(Number(pMid.toFixed(4)), 0.5);
});

test('thetaToScore strictly clamps scores to 200-800', () => {
  assert.equal(thetaToScore(-10), 200);
  assert.equal(thetaToScore(0), 500);
  assert.equal(thetaToScore(10), 800);
});

test('all-wrong and all-correct scores stay inside 200-800 and increase monotonically', () => {
  const allWrong: Record<number, OptionKey> = {};
  const allCorrect: Record<number, OptionKey> = {};
  const halfCorrect: Record<number, OptionKey> = {};

  ALL_QUESTIONS.forEach((q, idx) => {
    const wrongOpt = q.options.find((o) => o.key !== q.correctOption)!.key;
    allWrong[q.id] = wrongOpt;
    allCorrect[q.id] = q.correctOption;
    halfCorrect[q.id] = idx % 2 === 0 ? q.correctOption : wrongOpt;
  });

  const rEmpty = computeIRTResult(ALL_QUESTIONS, {});
  const rWrong = computeIRTResult(ALL_QUESTIONS, allWrong);
  const rHalf = computeIRTResult(ALL_QUESTIONS, halfCorrect);
  const rFull = computeIRTResult(ALL_QUESTIONS, allCorrect);

  for (const r of [rEmpty, rWrong, rHalf, rFull]) {
    assert.ok(r.score >= 200 && r.score <= 800, `score out of bounds: ${r.score}`);
    assert.ok(r.percentileEstimate >= 1 && r.percentileEstimate <= 99);
  }

  assert.equal(rEmpty.unansweredCount, 30);
  assert.equal(rFull.correctCount, 30);
  assert.equal(rFull.wrongCount, 0);
  assert.ok(rWrong.score < rHalf.score);
  assert.ok(rHalf.score < rFull.score);
});

test('IRT 2PL rewards answering harder items over equally many easier items', () => {
  const sortedByDiff = [...ALL_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easiest10 = sortedByDiff.slice(0, 10);
  const hardest10 = sortedByDiff.slice(-10);

  const ansEasyOnly: Record<number, OptionKey> = {};
  const ansHardOnly: Record<number, OptionKey> = {};

  for (const q of easiest10) ansEasyOnly[q.id] = q.correctOption;
  for (const q of hardest10) ansHardOnly[q.id] = q.correctOption;

  const tEasy = estimateThetaEAP(ALL_QUESTIONS, ansEasyOnly).theta;
  const tHard = estimateThetaEAP(ALL_QUESTIONS, ansHardOnly).theta;

  assert.ok(
    tHard > tEasy,
    `expected hardest 10 (${tHard}) > easiest 10 (${tEasy})`
  );
});

test('computeIRTResult computes exact category breakdowns and recommendations', () => {
  const partial: Record<number, OptionKey> = {
    1: ALL_QUESTIONS[0].correctOption,
    2: ALL_QUESTIONS[1].correctOption,
  };
  const res = computeIRTResult(ALL_QUESTIONS, partial);
  assert.equal(res.correctCount, 2);
  assert.equal(res.unansweredCount, 28);
  const catSum = res.categoryBreakdown.reduce((acc, c) => acc + c.total, 0);
  assert.equal(catSum, 30);
  assert.ok(res.recommendations.length > 0);
});
