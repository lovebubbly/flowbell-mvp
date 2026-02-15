'use client';

import { useEffect, useMemo, useState } from 'react';
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { PracticeCard, SessionEvent, UserSettings, DEFAULT_SETTINGS } from '@/app/lib/types';
import { getCards, getSessionsInRange, getSettings, initDb } from '@/app/lib/db';
import { getDayStartEnd, addDays } from '@/app/lib/date';
import { buildDailyBellPlan } from '@/app/lib/scheduler';
import { countAnxietyByDow, countByHour, countTopCards } from '@/app/lib/analytics';

const WEEK_DAYS = ['일', '월', '화', '수', '목', '금', '토'];
const PIE_COLORS = ['#0b6cf6', '#22c55e', '#f59e0b', '#ec4899', '#14b8a6', '#8b5cf6', '#06b6d4'];

const buildHourData = (counts: Record<number, number>) =>
  Array.from({ length: 24 }, (_, hour) => ({ hour: `${hour}`.padStart(2, '0'), count: counts[hour] || 0 }));

const buildDowData = (counts: Record<number, number>) =>
  WEEK_DAYS.map((label, index) => ({
    label,
    count: counts[index] || 0
  }));

export default function InsightsPage() {
  const [cards, setCards] = useState<PracticeCard[]>([]);
  const [events, setEvents] = useState<SessionEvent[]>([]);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);

  const load = async () => {
    await initDb();
    setCards(await getCards());
    setSettings(await getSettings());

    const now = new Date();
    const { start } = getDayStartEnd(now);
    const from = addDays(start, -6);
    const all = await getSessionsInRange(from, new Date(now));
    setEvents(all);
  };

  useEffect(() => {
    void load();
  }, []);

  const hourData = useMemo(() => buildHourData(countByHour(events)), [events]);
  const dowData = useMemo(() => buildDowData(countAnxietyByDow(events)), [events]);

  const topCards = useMemo(() => {
    const score = countTopCards(events);
    return Object.entries(score)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([cardId, count]) => ({
        cardId,
        count,
        title: cards.find((card) => card.id === cardId)?.title ?? cardId
      }));
  }, [events, cards]);

  const bellPlanToday = buildDailyBellPlan(settings, new Date());
  const bellPlanned = bellPlanToday.length;
  const bellDone = events.filter((item) => item.source === 'bell').length;
  const executionRate = bellPlanned === 0 ? 0 : Math.round((bellDone / bellPlanned) * 100);

  const mostReturnHour = hourData.reduce(
    (best, current) => (current.count > best.count ? current : best),
    hourData[0] || { hour: '00', count: 0 }
  );

  return (
    <div className="space-y-4">
      <section className="card p-4 space-y-2">
        <h2 className="font-semibold">주간 리포트</h2>
        <p className="text-sm text-slate-600">총 이벤트 수: {events.length}</p>
        <p className="text-sm text-slate-600">가장 많이 돌아온 시간대: {mostReturnHour.hour}시</p>
        <p className="text-sm text-slate-600">알림 실행률: {executionRate}%</p>
      </section>

      <section className="card p-4">
        <h3 className="mb-3 font-semibold">돌아온 시간대(막대)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourData}>
              <XAxis dataKey="hour" />
              <YAxis />
              <Bar dataKey="count" fill="#0b6cf6" />
              <Tooltip />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card p-4">
        <h3 className="mb-3 font-semibold">불안이 몰리는 요일</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={dowData}
                dataKey="count"
                nameKey="label"
                outerRadius={90}
                label
              >
                {dowData.map((entry, index) => (
                  <Cell key={entry.label} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card p-4 space-y-2">
        <h3 className="font-semibold">가장 자주 쓰는 카드 Top 3</h3>
        {topCards.length ? (
          topCards.map((item) => (
            <p key={item.cardId} className="text-sm text-slate-700">
              • {item.title} ({item.count}회)
            </p>
          ))
        ) : (
          <p className="text-sm text-slate-500">아직 충분한 데이터가 없어요.</p>
        )}
      </section>
    </div>
  );
}
