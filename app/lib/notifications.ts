
export type ScheduledNotificationEvent =
  | { type: 'bell'; time: Date }
  | { type: 'anchor'; anchorId: string; cardIds: string[]; time: Date };

export const DEFAULT_MESSAGES = [
  '잠깐. 숨 3번.',
  '지금 몸은 어때?',
  '마음이 바삐 돌고 있나요? 20초만 멈춤',
  '현재로 돌아올 시간',
  '30초만 지금으로',
  '생각보다 당신의 몸이 먼저 반응하고 있어요',
  '짧게. 조용히. 돌아오기',
  '벨이 울렸습니다. 괜찮아요, 잠깐만',
  '마음이 흔들릴 때의 재진입 버튼',
  '한 번 숨 쉬고 상황 확인'
];

export type BellNotificationResult = {
  supported: boolean;
  status: NotificationPermission | 'unsupported';
};

export const getNotificationState = (): BellNotificationResult => {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return { supported: false, status: 'unsupported' };
  }
  return { supported: true, status: Notification.permission };
};

export const requestNotificationPermission = async (): Promise<NotificationPermission> => {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'denied';
  }
  const state = await Notification.requestPermission();
  return state;
};

export const startScheduledNotifications = (
  events: ScheduledNotificationEvent[],
  onFire: (payload: ScheduledNotificationEvent) => void
): (() => void) | undefined => {
  const state = getNotificationState();
  if (!state.supported || state.status !== 'granted') return undefined;

  const timers: number[] = [];
  const sorted = [...events].sort((a, b) => a.time.getTime() - b.time.getTime());
  const now = Date.now();

  sorted.forEach((event) => {
    const delay = event.time.getTime() - now;
    if (delay <= 0) return;
    const id = window.setTimeout(() => {
      const message = DEFAULT_MESSAGES[Math.floor(Math.random() * DEFAULT_MESSAGES.length)];
      const notification = new Notification('FlowBell', {
        body: message,
        tag: `flowbell-${event.type}-${event.time.getTime()}`
      });
      notification.onclick = () => {
        window.focus();
        notification.close();
        onFire(event);
      };
      onFire(event);
    }, delay);
    timers.push(id);
  });

  return () => {
    timers.forEach((id) => window.clearTimeout(id));
  };
};

export const startBellNotifications = (
  plan: Date[],
  onFire: () => void
): (() => void) | undefined => {
  return startScheduledNotifications(plan.map((time) => ({ type: 'bell', time })), () => onFire());
};

export const showManualNotification = async (message: string) => {
  const state = getNotificationState();
  if (!state.supported || state.status !== 'granted') return false;
  new Notification('FlowBell', { body: message, tag: `flowbell-manual-${Date.now()}` });
  return true;
};
