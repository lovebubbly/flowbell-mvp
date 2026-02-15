export type SessionSource = 'bell' | 'anchor' | 'manual';

export type ReturnState = '자동조종' | '산만' | '불안' | '평온' | '피곤';

export type Emotion = '기쁨' | '불안' | '짜증' | '허무' | '슬픔' | '신남' | '압박' | '무감각';

export type ThoughtType = '걱정' | '반추' | '비교' | '해야할 일' | '공상' | '자기비판';

export type BodySignal = '턱' | '가슴' | '배' | '어깨' | '두통' | '목' | '손' | '다리';

export type PracticeCategory = '호흡' | '바디' | '감정 라벨링' | '생각 디퓨전' | '감각 리셋' | '가치/의도';

export type BellWindow = {
  id: string;
  start: string; // HH:mm
  end: string; // HH:mm
};

export type UserSettings = {
  id: 'singleton';
  bellEnabled: boolean;
  bellWindows: BellWindow[];
  bellRandomness: number; // 1..10
  dailyBellCount: number;
  dailyBellLimit: number; // hard cap, 기본 8
};

export type PracticeCard = {
  id: string;
  category: PracticeCategory;
  title: string;
  body: string;
  durationSec: number; // recommended duration
};

export type Anchor = {
  id: string;
  name: string;
  scheduleType: 'time';
  time: string; // HH:mm
  daysOfWeek: number[]; // 0:일 ... 6:토
  enabled: boolean;
  cardIds: string[];
};

export type Checkin = {
  state: ReturnState;
  emotions: Emotion[];
  thoughtType: ThoughtType[];
  bodySignals: BodySignal[];
};

export type SessionEvent = {
  id: string;
  timestamp: string;
  source: SessionSource;
  cardId: string;
  durationSec: number;
  checkin?: Checkin;
  reminderMessage?: string;
};

export const DEFAULT_SETTINGS: UserSettings = {
  id: 'singleton',
  bellEnabled: true,
  bellWindows: [
    { id: 'w1', start: '09:00', end: '12:00' },
    { id: 'w2', start: '13:00', end: '18:00' },
    { id: 'w3', start: '20:00', end: '23:00' }
  ],
  bellRandomness: 6,
  dailyBellCount: 6,
  dailyBellLimit: 8
};

export const RETURN_STATE_LABELS: ReturnState[] = ['자동조종', '산만', '불안', '평온', '피곤'];
export const EMOTION_OPTIONS: Emotion[] = ['기쁨', '불안', '짜증', '허무', '슬픔', '신남', '압박', '무감각'];
export const THOUGHT_OPTIONS: ThoughtType[] = ['걱정', '반추', '비교', '해야할 일', '공상', '자기비판'];
export const BODY_SIGNAL_OPTIONS: BodySignal[] = ['턱', '가슴', '배', '어깨', '두통', '목', '손', '다리'];
