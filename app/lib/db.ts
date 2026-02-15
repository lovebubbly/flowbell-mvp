import Dexie, { type Table } from 'dexie';
import { Anchor, DEFAULT_SETTINGS, type SessionEvent, type PracticeCard, type UserSettings } from '@/app/lib/types';
import { PRACTICE_CARDS } from '@/app/lib/seedCards';

class MindfulnessDB extends Dexie {
  settings!: Table<UserSettings, string>;
  cards!: Table<PracticeCard, string>;
  anchors!: Table<Anchor, string>;
  sessions!: Table<SessionEvent, string>;

  constructor() {
    super('flowbell-mvp-v2');
    this.version(1).stores({
      settings: 'id',
      cards: 'id, category',
      anchors: 'id, enabled, scheduleType',
      sessions: 'id, timestamp, source, cardId'
    });
  }
}

let db: MindfulnessDB | null = null;

const makeId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const getDb = () => {
  if (typeof window === 'undefined') {
    throw new Error('DB operation is only available in browser context.');
  }
  if (!db) {
    db = new MindfulnessDB();
  }
  return db;
};

export const initDb = async (): Promise<void> => {
  const local = getDb();
  await local.open();

  const existing = await local.settings.get('singleton');
  if (!existing) {
    await local.settings.put(DEFAULT_SETTINGS);
  }

  const cardCount = await local.cards.count();
  if (cardCount === 0) {
    await local.cards.bulkAdd(PRACTICE_CARDS);
  }

  const anchorCount = await local.anchors.count();
  if (anchorCount === 0) {
    await local.anchors.add({
      id: makeId(),
      name: '수업 시작 전 20초',
      scheduleType: 'time',
      time: '09:10',
      daysOfWeek: [1, 2, 3, 4, 5],
      enabled: true,
      cardIds: [PRACTICE_CARDS[0].id, PRACTICE_CARDS[1].id]
    });
  }
};

export const getSettings = async (): Promise<UserSettings> => {
  const local = getDb();
  await initDb();
  const settings = await local.settings.get('singleton');
  return settings ?? DEFAULT_SETTINGS;
};

export const upsertSettings = async (next: UserSettings): Promise<UserSettings> => {
  const local = getDb();
  await local.settings.put(next);
  return next;
};

export const getCards = async (): Promise<PracticeCard[]> => {
  const local = getDb();
  await initDb();
  return local.cards.toArray();
};

export const getCardById = async (id: string): Promise<PracticeCard | undefined> => {
  const local = getDb();
  return local.cards.get(id);
};

export const getRandomCard = async (): Promise<PracticeCard> => {
  const local = getDb();
  await initDb();
  const cards = await local.cards.toArray();
  if (!cards.length) {
    throw new Error('No practice cards available.');
  }
  return cards[Math.floor(Math.random() * cards.length)];
};

export const getAnchors = async (): Promise<Anchor[]> => {
  const local = getDb();
  await initDb();
  return local.anchors.toArray();
};

export const upsertAnchor = async (payload: Anchor): Promise<Anchor> => {
  const local = getDb();
  await local.anchors.put(payload);
  return payload;
};

export const removeAnchor = async (id: string): Promise<void> => {
  const local = getDb();
  await local.anchors.delete(id);
};

export const getSessions = async (): Promise<SessionEvent[]> => {
  const local = getDb();
  return local.sessions.orderBy('timestamp').reverse().toArray();
};

export const getSession = async (id: string): Promise<SessionEvent | undefined> => {
  const local = getDb();
  return local.sessions.get(id);
};

export const getSessionsInRange = async (start: Date, end: Date): Promise<SessionEvent[]> => {
  const local = getDb();
  const startISO = start.toISOString();
  const endISO = end.toISOString();
  const sessions = await local.sessions.toArray();
  return sessions.filter((session) => session.timestamp >= startISO && session.timestamp <= endISO);
};

export const addSession = async (session: Omit<SessionEvent, 'id'>): Promise<SessionEvent> => {
  const local = getDb();
  const next: SessionEvent = {
    id: makeId(),
    ...session
  };
  await local.sessions.add(next);
  return next;
};

export const updateSession = async (id: string, patch: Partial<SessionEvent>): Promise<void> => {
  const local = getDb();
  await local.sessions.update(id, patch);
};

export const updateSessionDuration = async (id: string, durationSec: number): Promise<void> => {
  const local = getDb();
  await local.sessions.update(id, { durationSec: Math.max(5, durationSec) });
};

export const upsertSessionCheckin = async (id: string, checkin: SessionEvent['checkin']): Promise<void> => {
  const local = getDb();
  await local.sessions.update(id, { checkin });
};
