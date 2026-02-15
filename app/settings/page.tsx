'use client';

import { useEffect, useState } from 'react';
import { DEFAULT_SETTINGS, UserSettings } from '@/app/lib/types';
import { getCards, getSessions, getSettings, initDb, upsertSettings } from '@/app/lib/db';
import { getNextLabel, buildDailyBellPlan } from '@/app/lib/scheduler';
import { PracticeCard } from '@/app/lib/types';
import { getNotificationState, requestNotificationPermission } from '@/app/lib/notifications';
import { downloadCsv } from '@/app/lib/csv';

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [cards, setCards] = useState<PracticeCard[]>([]);
  const [permission, setPermission] = useState<'granted' | 'denied' | 'default' | 'unsupported'>('default');

  const load = async () => {
    await initDb();
    setSettings(await getSettings());
    setCards(await getCards());
    setPermission(getNotificationState().status);
  };

  useEffect(() => {
    void load();
  }, []);

  const addWindow = () => {
    setSettings((prev) => ({
      ...prev,
      bellWindows: [...prev.bellWindows, { id: crypto.randomUUID(), start: '09:00', end: '10:00' }]
    }));
  };

  const removeWindow = (id: string) => {
    setSettings((prev) => ({
      ...prev,
      bellWindows: prev.bellWindows.filter((item) => item.id !== id)
    }));
  };

  const updateWindow = (id: string, key: 'start' | 'end', value: string) => {
    setSettings((prev) => ({
      ...prev,
      bellWindows: prev.bellWindows.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    }));
  };

  const nextBell = getNextLabel(buildDailyBellPlan(settings, new Date()), new Date());

  const save = async () => {
    await initDb();
    await upsertSettings({
      ...settings,
      bellRandomness: Math.min(Math.max(settings.bellRandomness, 1), 10),
      dailyBellCount: Math.min(Math.max(settings.dailyBellCount, 0), settings.dailyBellLimit || 8)
    });
    await load();
  };

  const enableNotification = async () => {
    const next = await requestNotificationPermission();
    setPermission(next);
  };

  const exportCsv = async () => {
    await initDb();
    const sessions = await getSessions();
    await downloadCsv(sessions, cards);
  };

  return (
    <div className="space-y-4">
      <section className="card p-4 space-y-3">
        <h2 className="font-semibold">벨 & 알림</h2>
        <label className="flex items-center justify-between text-sm">
          <span>일일 벨 사용</span>
          <input
            type="checkbox"
            checked={settings.bellEnabled}
            onChange={(event) => setSettings((prev) => ({ ...prev, bellEnabled: event.target.checked }))}
          />
        </label>

        <label className="flex items-center justify-between text-sm">
          <span>하루 벨 횟수</span>
          <input
            type="number"
            className="w-20 rounded-lg border border-slate-200 p-2"
            min={0}
            max={settings.dailyBellLimit}
            value={settings.dailyBellCount}
            onChange={(event) =>
              setSettings((prev) => ({ ...prev, dailyBellCount: Number(event.target.value) || 0 }))
            }
          />
        </label>

        <label className="text-sm">
          랜덤 강도 ({settings.bellRandomness})
          <input
            className="mt-1 w-full"
            type="range"
            min={1}
            max={10}
            value={settings.bellRandomness}
            onChange={(event) =>
              setSettings((prev) => ({ ...prev, bellRandomness: Number(event.target.value) }))
            }
          />
        </label>

        <div className="space-y-2">
          {settings.bellWindows.map((window) => (
            <div className="flex items-center gap-2" key={window.id}>
              <input
                type="time"
                className="rounded-lg border border-slate-200 p-2"
                value={window.start}
                onChange={(event) => updateWindow(window.id, 'start', event.target.value)}
              />
              <span className="text-xs text-slate-500">~</span>
              <input
                type="time"
                className="rounded-lg border border-slate-200 p-2"
                value={window.end}
                onChange={(event) => updateWindow(window.id, 'end', event.target.value)}
              />
              <button className="btn btn-ghost" onClick={() => removeWindow(window.id)}>
                삭제
              </button>
            </div>
          ))}
          <button className="btn btn-ghost" onClick={addWindow}>
            시간대 추가
          </button>
        </div>

        <p className="text-sm text-slate-600">다음 벨 예상: {nextBell}</p>
        <p className="text-sm text-slate-500">알림 권한: {permission}</p>
        <div className="flex gap-2">
          <button className="btn btn-primary" onClick={enableNotification}>
            알림 권한 처리
          </button>
          <button className="btn btn-ghost" onClick={save}>
            설정 저장
          </button>
        </div>
      </section>

      <section className="card p-4 space-y-3">
        <h2 className="font-semibold">데이터</h2>
        <button className="btn btn-ghost" onClick={exportCsv}>
          CSV 내보내기
        </button>
      </section>

      <section className="card p-4">
        <p className="text-sm text-slate-700">지원 메시지 톤은 간결·비비난 문구 중심입니다.</p>
        <p className="text-sm text-slate-700">위기 상황 링크: 1393(자살예방상담), 129(생명 안전)</p>
      </section>
    </div>
  );
}
