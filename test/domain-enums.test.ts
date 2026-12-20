import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import {
  SCORE_THRESHOLDS,
  VERDICT_TIER,
  VERDICT_TIER_VALUES,
  WORK_MODALITY,
  WORK_MODALITY_VALUES,
} from '../src/domain/enums.js';

describe('Domain enums & architecture guardrails (santiago-jv-mcp)', () => {
  it('keeps WORK_MODALITY and VERDICT_TIER tuples in sync with enum objects', () => {
    assert.deepEqual(Object.values(WORK_MODALITY), [...WORK_MODALITY_VALUES]);
    assert.deepEqual(Object.values(VERDICT_TIER), [...VERDICT_TIER_VALUES]);
  });

  it('orders vacancy scoring thresholds monotonically', () => {
    assert.ok(SCORE_THRESHOLDS.STRONG_FIT > SCORE_THRESHOLDS.GOOD_FIT);
    assert.ok(SCORE_THRESHOLDS.GOOD_FIT > SCORE_THRESHOLDS.INTERVIEW_RECOMMENDED);
    assert.ok(SCORE_THRESHOLDS.INTERVIEW_RECOMMENDED > SCORE_THRESHOLDS.PARTIAL_FIT);
  });

  it('forbids raw modality/verdict string comparisons inside vacancy-matcher.ts', () => {
    const matcherSource = fs.readFileSync(
      path.resolve('src/domain/vacancy-matcher.ts'),
      'utf8',
    );
    const forbidden =
      /(?:===|!==)\s*['"](?:remote|hybrid|onsite|unspecified|STRONG_FIT|GOOD_FIT|PARTIAL_FIT|LOW_OVERLAP)['"]/;
    assert.equal(forbidden.test(matcherSource), false);
  });
});
