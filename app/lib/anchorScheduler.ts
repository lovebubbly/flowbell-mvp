import { Anchor } from '@/app/lib/types';

export type AnchorTrigger = {
  anchorId: string;
  time: Date;
  cardIds: string[];
};

const toMinutes = (time: string): number => {
  const [h, m] = time.split(':').map((value) => Number(value));
  return h * 60 + m;
};

const buildSortedDays = (days: number[]): number[] => [...new Set(days)].sort((a, b) => a - b);

export const buildAnchorPlan = (anchors: Anchor[], now = new Date()): AnchorTrigger[] => {
  const todayDow = now.getDay();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  return anchors
    .filter((anchor) => anchor.enabled)
    .map((anchor) => {
      const anchorMinute = toMinutes(anchor.time);
      const offsets = anchor.daysOfWeek.length > 0 ? buildSortedDays(anchor.daysOfWeek) : [0, 1, 2, 3, 4, 5, 6];

      let dayOffset = 7;
      const futureDays = offsets.filter((day) => day > todayDow);
      const hasToday = offsets.includes(todayDow);

      if (hasToday && anchorMinute > nowMinutes) {
        dayOffset = 0;
      } else if (futureDays.length) {
        dayOffset = futureDays[0] - todayDow;
      } else {
        dayOffset = 7 - todayDow + offsets[0];
      }

      const target = new Date(now);
      target.setDate(now.getDate() + dayOffset);
      target.setHours(0, anchorMinute, 0, 0);

      return {
        anchorId: anchor.id,
        time: target,
        cardIds: anchor.cardIds
      } as AnchorTrigger;
    });
};
