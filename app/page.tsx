'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Anchor, DEFAULT_SETTINGS, SessionEvent, UserSettings } from '@/app/lib/types';
import { getAnchors, getRandomCard, getSessionsInRange, getSettings, initDb, upsertAnchor } from '@/app/lib/db';
import { getDayStartEnd } from '@/app/lib/date';
import { buildAnchorPlan } from '@/app/lib/anchorScheduler';
import { buildDailyBellPlan, getNextBell } from '@/app/lib/scheduler';
import { getNotificationState, requestNotificationPermission, startScheduledNotifications } from '@/app/lib/notifications';
import { HomeStats } from '@/app/components/HomeStats';

const randomPick = (items: string[]) => items[Math.floor(Math.random() * items.length)];

export default function HomePage() {
  const router = useRouter();
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [anchors, setAnchors] = useState<Anchor[]>([]);
  const [events, setEvents] = useState<SessionEvent[]>([]);
  const [permission, setPermission] = useState<'granted' | 'denied' | 'default' | 'unsupported'>('default');
  const [nextBell, setNextBell] = useState<Date | null>(null);

  const load = async () => {
    await initDb();
    const loadedSettings = await getSettings();
    setSettings(loadedSettings);
    setAnchors(await getAnchors());
    const { start, end } = getDayStartEnd(new Date());
    setEvents(await getSessionsInRange(start, end));
    setPermission(getNotificationState().status);
  };

  useEffect(() => {
    void load();
  }, []);

  const scheduledEvents = useMemo(() => {
    const now = new Date();
    const bellPlan = settings.bellEnabled
      ? buildDailyBellPlan(settings, now).map((time) => ({ type: 'bell' as const, time }))
      : [];
    const anchorPlan = buildAnchorPlan(anchors, now).map((item) => ({
      type: 'anchor' as const,
      time: item.time,
      anchorId: item.anchorId,
      cardIds: item.cardIds
    }));
    return [...bellPlan, ...anchorPlan];
  }, [settings, anchors]);

  useEffect(() => {
    const next = getNextBell(scheduledEvents.filter((item) => item.type === 'bell').map((item) => item.time), new Date());
    setNextBell(next);
  }, [scheduledEvents]);

  useEffect(() => {
    if (!settings.bellEnabled || permission !== 'granted') return;

    const stop = startScheduledNotifications(scheduledEvents, async (event) => {
      if (event.type === 'anchor') {
        const chosen = event.cardIds.length ? randomPick(event.cardIds) : (await getRandomCard()).id;
        router.push(`/practice?source=anchor&cardId=${chosen}`);
        return;
      }

      const card = await getRandomCard();
      router.push(`/practice?source=bell&cardId=${card.id}`);
    });

    return stop;
  }, [scheduledEvents, permission, settings.bellEnabled, router]);

  const quickStart = async () => {
    const card = await getRandomCard();
    router.push(`/practice?source=manual&cardId=${card.id}`);
  };

  const toggleAnchor = async (anchor: Anchor, enabled: boolean) => {
    await upsertAnchor({ ...anchor, enabled });
    setAnchors((prev) => prev.map((item) => (item.id === anchor.id ? { ...item, enabled } : item)));
  };

  const enableNotifications = async () => {
    const next = await requestNotificationPermission();
    setPermission(next);
  };

  const todayReturnCount = events.length;
  const activeAnchors = anchors.filter((anchor) => anchor.enabled).length;

  return (
    <div className="space-y-4">
      <HomeStats todayReturns={todayReturnCount} nextBell={nextBell} anchorCount={activeAnchors} totalEvents={events.length} />

      <button className="btn btn-primary w-full" onClick={quickStart}>
        지금 30초
      </button>

      <section className="card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">오늘의 앵커</h2>
          <span className="text-xs text-slate-500">토글만 눌러 OFF/ON</span>
        </div>
        {anchors.length ? (
          anchors.map((anchor) => (
            <label key={anchor.id} className="flex items-center justify-between rounded-lg border border-slate-200 p-2">
              <span>
                {anchor.name} · {anchor.time}
              </span>
              <input
                type="checkbox"
                checked={anchor.enabled}
                onChange={(event) => toggleAnchor(anchor, event.target.checked)}
              />
            </label>
          ))
        ) : (
          <p className="text-sm text-slate-500">앵커가 없습니다. 앵커 메뉴에서 추가해 주세요.</p>
        )}
      </section>

      <section className="card p-4 space-y-2">
        <p className="text-sm text-slate-500">알림 상태: {permission}</p>
        <p className="text-sm text-slate-600">
          다음 벨: {nextBell ? nextBell.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false }) : '설정 없음'}
        </p>
        {permission !== 'granted' ? (
          <button className="btn btn-ghost" onClick={enableNotifications}>
            알림 허용하기
          </button>
        ) : null}
      </section>
    </div>
  );
}
