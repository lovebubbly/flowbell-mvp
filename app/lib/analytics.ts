import { SessionEvent } from '@/app/lib/types';

export const countByHour = (events: SessionEvent[]): Record<number, number> => {
  const map: Record<number, number> = {};
  events.forEach((event) => {
    const hour = new Date(event.timestamp).getHours();
    map[hour] = (map[hour] || 0) + 1;
  });
  return map;
};

export const countAnxietyByDow = (events: SessionEvent[]): Record<number, number> => {
  const map: Record<number, number> = {};
  events
    .filter((event) => event.checkin?.emotions.includes('불안'))
    .forEach((event) => {
      const dow = new Date(event.timestamp).getDay();
      map[dow] = (map[dow] || 0) + 1;
    });
  return map;
};

export const countTopCards = (events: SessionEvent[]): Record<string, number> => {
  const map: Record<string, number> = {};
  events.forEach((event) => {
    map[event.cardId] = (map[event.cardId] || 0) + 1;
  });
  return map;
};
