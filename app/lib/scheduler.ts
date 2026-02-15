import { UserSettings } from '@/app/lib/types';
import { addDays, toMinutes } from '@/app/lib/date';

export const DAILY_BELL_LIMIT = 8;

const clamp = (value: number, min: number, max: number) => {
  if (Number.isNaN(value)) return min;
  return Math.max(min, Math.min(max, value));
};

const parseWindow = (start: string, end: string): [number, number] => {
  const startMinutes = toMinutes(start);
  const endMinutes = toMinutes(end);
  if (startMinutes >= endMinutes) {
    return [startMinutes, -1];
  }
  return [startMinutes, endMinutes];
};

export const clampRangeCount = (settings: UserSettings): number => {
  return clamp(settings.dailyBellCount, 0, settings.dailyBellLimit || DAILY_BELL_LIMIT);
};

const pickWeightedWindow = (weights: number[]) => {
  const total = weights.reduce((sum, weight) => sum + Math.max(0, weight), 0);
  if (!total) return 0;

  let marker = Math.random() * total;
  for (let i = 0; i < weights.length; i += 1) {
    marker -= Math.max(0, weights[i]);
    if (marker <= 0) return i;
  }

  return Math.max(0, weights.length - 1);
};

export const buildDailyBellPlan = (settings: UserSettings, now = new Date()): Date[] => {
  if (!settings.bellEnabled) return [];

  const count = clampRangeCount(settings);
  if (!count) return [];

  const windows = settings.bellWindows
    .map((item) => {
      const [start, end] = parseWindow(item.start, item.end);
      if (end <= start) return undefined;
      const span = end - start;
      return {
        start,
        end,
        weight: span * (0.3 + settings.bellRandomness / 10)
      };
    })
    .filter((item): item is { start: number; end: number; weight: number } => !!item && item.weight > 0);

  if (!windows.length) return [];

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);

  const used = new Set<string>();
  const times: Date[] = [];
  const maxTry = 2000;
  let attempts = 0;

  while (times.length < count && attempts < maxTry) {
    attempts += 1;

    const weights = windows.map((item) => item.weight);
    const targetIndex = pickWeightedWindow(weights);
    const window = windows[targetIndex];
    const minuteInWindow = Math.floor(Math.random() * (window.end - window.start)) + window.start;

    const candidate = new Date(todayStart);
    candidate.setMinutes(minuteInWindow);
    if (candidate.getTime() <= now.getTime()) {
      candidate.setDate(candidate.getDate() + 1);
    }

    const uniqueKey = `${candidate.toISOString().slice(0, 10)}-${minuteInWindow}`;
    if (used.has(uniqueKey)) {
      continue;
    }

    used.add(uniqueKey);
    times.push(candidate);
  }

  // Safety fallback if all slots collide.
  while (times.length < count) {
    const fallbackMinute = nowMinutes + (times.length + 1) * 10;
    const fallback = new Date(now);
    fallback.setMinutes(fallbackMinute);
    times.push(fallback);
  }

  return times.sort((a, b) => a.getTime() - b.getTime());
};

export const getNextBell = (plan: Date[], now = new Date()): Date | null => {
  const next = plan.find((item) => item.getTime() > now.getTime());
  if (next) return next;
  if (!plan.length) return null;
  return addDays(plan[0], 1);
};

export const getNextLabel = (plan: Date[], now = new Date()): string => {
  const target = getNextBell(plan, now);
  if (!target) return '설정 없음';
  return target.toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
};
