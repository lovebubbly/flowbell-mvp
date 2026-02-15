import { describe, expect, it } from 'vitest';
import { buildDailyBellPlan, clampRangeCount, DAILY_BELL_LIMIT } from '@/app/lib/scheduler';
import { DEFAULT_SETTINGS, UserSettings } from '@/app/lib/types';

const baseSettings: UserSettings = {
  ...DEFAULT_SETTINGS,
  bellEnabled: true,
  dailyBellCount: 20,
  dailyBellLimit: 8
};

describe('scheduler', () => {
  it('clamps bell count with hard limit', () => {
    expect(clampRangeCount(baseSettings)).toBe(DAILY_BELL_LIMIT);
  });

  it('builds valid daily plan timestamps and sorted', () => {
    const originalRandom = Math.random;
    Math.random = () => 0.5;

    const now = new Date('2026-02-15T08:00:00.000Z');
    const plan = buildDailyBellPlan(baseSettings, now);
    expect(plan.length).toBe(DAILY_BELL_LIMIT);

    const minutes = plan.map((item) => item.getHours() * 60 + item.getMinutes());
    expect(minutes).toEqual([...minutes].sort((a, b) => a - b));

    Math.random = originalRandom;
  });
});
