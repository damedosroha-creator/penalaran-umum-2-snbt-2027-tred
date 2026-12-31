import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_QUESTIONS,
  SHARED_LINE_CHART_SLIDE,
  PIE_CHART_SLIDE,
  TABLE_SLIDE_Q30,
  SLIDE_GROUPS,
  TOTAL_QUESTIONS,
} from '../data/questions';
import { HEADER_MOTIVATIONS, FOOTER_MOTIVATIONS } from '../data/motivations';
import { sanitizeTextForSpeech, splitBilingualSegments } from './speech';

test('exact question count matches PDF (30 questions, numbered 1..30, 5 options A-E)', () => {
  assert.equal(TOTAL_QUESTIONS, 30);
  assert.equal(ALL_QUESTIONS.length, 30);

  ALL_QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1);
    assert.deepEqual(
      q.options.map((o) => o.key),
      ['A', 'B', 'C', 'D', 'E']
    );
    assert.ok(['A', 'B', 'C', 'D', 'E'].includes(q.correctOption));
    assert.ok(q.explanation.formal.langkahPenyelesaian.length >= 2);
    assert.ok(q.explanation.kilat.trikMisterJonas.length > 10);
    assert.ok(q.irt.a > 0);
  });
});

test('all 29 slides have unique non-repeating header and footer motivations', () => {
  assert.equal(SLIDE_GROUPS.length, 29);
  assert.equal(HEADER_MOTIVATIONS.length, 29);
  assert.equal(FOOTER_MOTIVATIONS.length, 29);

  assert.equal(new Set(HEADER_MOTIVATIONS).size, 29);
  assert.equal(new Set(FOOTER_MOTIVATIONS).size, 29);
  const combined = new Set([...HEADER_MOTIVATIONS, ...FOOTER_MOTIVATIONS]);
  assert.equal(combined.size, 58);
});

test('Q24 and Q25 share one single Line Chart stimulus slide', () => {
  assert.equal(SHARED_LINE_CHART_SLIDE.visual?.type, 'line_chart');
  assert.deepEqual(
    SHARED_LINE_CHART_SLIDE.questions.map((q) => q.id),
    [24, 25]
  );

  // Verify Q24 cumulative balance peaks uniquely at Week 4
  if (SHARED_LINE_CHART_SLIDE.visual?.type === 'line_chart') {
    let running = 0;
    const balances = SHARED_LINE_CHART_SLIDE.visual.points.map((p) => {
      running += p.income - p.expense;
      return { week: p.week, balance: running };
    });
    const peak = balances.reduce((best, cur) =>
      cur.balance > best.balance ? cur : best
    );
    assert.equal(peak.week, 4);
    assert.equal(peak.balance, 250);
  }
});

test('Q26 pie chart totals 100% and <20% categories equal 160 students', () => {
  assert.equal(PIE_CHART_SLIDE.visual?.type, 'pie_chart');
  if (PIE_CHART_SLIDE.visual?.type === 'pie_chart') {
    const sumPct = PIE_CHART_SLIDE.visual.slices.reduce(
      (acc, s) => acc + s.percentage,
      0
    );
    assert.equal(sumPct, 100);
    const under20 = PIE_CHART_SLIDE.visual.slices
      .filter((s) => s.percentage < 20)
      .reduce((acc, s) => acc + s.percentage, 0);
    assert.equal((under20 / 100) * PIE_CHART_SLIDE.visual.totalValue, 160);
  }
});

test('Q30 table weighted values confirm Tono uniquely highest', () => {
  assert.equal(TABLE_SLIDE_Q30.visual?.type, 'table');
  if (TABLE_SLIDE_Q30.visual?.type === 'table') {
    const totals = TABLE_SLIDE_Q30.visual.rows.map((r) => ({
      name: String(r[0]),
      val: Number(r[1]) * 3 + Number(r[2]) * 4,
    }));
    const best = totals.reduce((a, b) => (b.val > a.val ? b : a));
    assert.equal(best.name, 'Tono');
    assert.equal(best.val, 140);
    assert.equal(totals.filter((t) => t.val === 140).length, 1);
  }
});

test('speech utility sanitizes symbols and detects English segments', () => {
  const sanitized = sanitizeTextForSpeech('P → Q dengan rasio 3/4 dan 12%');
  assert.ok(sanitized.includes('menghasilkan'));
  assert.ok(sanitized.includes('3 per 4'));
  assert.ok(sanitized.includes('persen'));

  const segs = splitBilingualSegments('Menulis newsletter kini menjadi tren.');
  assert.ok(segs.some((s) => s.lang === 'en-US' && s.text.toLowerCase() === 'newsletter'));
  assert.ok(segs.some((s) => s.lang === 'id-ID'));
});
