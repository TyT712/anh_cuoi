import { describe, expect, it } from 'vitest';
import {
  canOpenEnvelope,
  clampSheetIndex,
  getSheetPosition,
  nextSheetIndex,
  nextStageAfterOpen,
  prevSheetIndex,
  toggleCardFace,
} from '../src/modules/envelope';

describe('envelope state transitions', () => {
  it('allows opening only from closed stage', () => {
    expect(canOpenEnvelope('closed')).toBe(true);
    expect(canOpenEnvelope('opening')).toBe(false);
    expect(canOpenEnvelope('opened')).toBe(false);
  });

  it('transitions closed to opening and keeps subsequent stages stable', () => {
    expect(nextStageAfterOpen('closed')).toBe('opening');
    expect(nextStageAfterOpen('opening')).toBe('opening');
    expect(nextStageAfterOpen('opened')).toBe('opened');
  });

  it('toggles card face cleanly between front and back', () => {
    expect(toggleCardFace('front')).toBe('back');
    expect(toggleCardFace('back')).toBe('front');
  });
});

describe('3-sheet stationery stack helpers', () => {
  it('clamps sheet indexes safely within bounds', () => {
    expect(clampSheetIndex(-2, 3)).toBe(0);
    expect(clampSheetIndex(1, 3)).toBe(1);
    expect(clampSheetIndex(10, 3)).toBe(2);
    expect(clampSheetIndex(0, 0)).toBe(0);
  });

  it('steps forward and backward without overflowing', () => {
    expect(nextSheetIndex(0, 3)).toBe(1);
    expect(nextSheetIndex(2, 3)).toBe(2);
    expect(prevSheetIndex(2, 3)).toBe(1);
    expect(prevSheetIndex(0, 3)).toBe(0);
  });

  it('computes visual stack positions for active, previous, next, and behind sheets', () => {
    expect([0, 1, 2].map((i) => getSheetPosition(i, 0))).toEqual([
      'active',
      'next',
      'behind',
    ]);
    expect([0, 1, 2].map((i) => getSheetPosition(i, 1))).toEqual([
      'prev',
      'active',
      'next',
    ]);
    expect([0, 1, 2].map((i) => getSheetPosition(i, 2))).toEqual([
      'prev',
      'prev',
      'active',
    ]);
  });
});
