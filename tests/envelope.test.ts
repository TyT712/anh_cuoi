import { describe, expect, it } from 'vitest';
import {
  canOpenEnvelope,
  nextStageAfterOpen,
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
