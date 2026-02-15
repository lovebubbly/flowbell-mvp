'use client';

import { PracticeCard } from '@/app/lib/types';
import { useMemo, useState } from 'react';
import { DAYS_KR } from '@/app/lib/time';

type AnchorEditorProps = {
  initial?: {
    id?: string;
    name: string;
    scheduleType: 'time';
    time: string;
    daysOfWeek: number[];
    enabled: boolean;
    cardIds: string[];
  };
  cards: PracticeCard[];
  onSubmit: (payload: {
    id?: string;
    name: string;
    scheduleType: 'time';
    time: string;
    daysOfWeek: number[];
    enabled: boolean;
    cardIds: string[];
  }) => void;
  onCancel: () => void;
};

export const AnchorEditor = ({ initial, cards, onSubmit, onCancel }: AnchorEditorProps) => {
  const [name, setName] = useState(initial?.name ?? '');
  const [time, setTime] = useState(initial?.time ?? '12:00');
  const [daysOfWeek, setDaysOfWeek] = useState<number[]>(initial?.daysOfWeek ?? []);
  const [enabled, setEnabled] = useState(initial?.enabled ?? true);
  const [selectedCards, setSelectedCards] = useState<string[]>(initial?.cardIds ?? []);

  const selectableCards = useMemo(
    () => [...cards].sort((a, b) => a.category.localeCompare(b.category)),
    [cards]
  );

  const toggleDay = (day: number) => {
    setDaysOfWeek((prev) =>
      prev.includes(day) ? prev.filter((item) => item !== day) : [...prev, day].sort((a, b) => a - b)
    );
  };

  const toggleCard = (id: string) => {
    setSelectedCards((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const sortedDays = [...daysOfWeek].sort((a, b) => a - b);

  return (
    <section className="card p-4 space-y-4">
      <div>
        <label className="text-sm">앵커 이름</label>
        <input
          className="mt-1 w-full rounded-lg border border-slate-200 p-2"
          value={name}
          placeholder="예: 수업 시작 전"
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm">기준 시각</label>
        <input
          className="mt-1 w-full rounded-lg border border-slate-200 p-2"
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>

      <div>
        <label className="text-sm">요일</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {DAYS_KR.map((item, index) => (
            <button
              type="button"
              key={item}
              className={`badge ${daysOfWeek.includes(index) ? 'bg-[#0b6cf6] text-white' : ''}`}
              onClick={() => toggleDay(index)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm">이 앵커에서 사용할 카드 (최대 3개)</label>
        <div className="mt-2 max-h-40 space-y-1 overflow-auto pr-1">
          {selectableCards.map((card) => {
            const isActive = selectedCards.includes(card.id);
            return (
              <button
                type="button"
                key={card.id}
                className={`badge block w-full text-left ${
                  isActive ? 'bg-[#0b6cf6] text-white' : 'bg-slate-100 text-slate-800'
                }`}
                onClick={() => toggleCard(card.id)}
              >
                {card.title}
              </button>
            );
          })}
        </div>
        {selectedCards.length === 0 ? (
          <p className="mt-1 text-xs text-slate-500">카드가 선택되지 않으면 랜덤으로 할당됩니다.</p>
        ) : null}
      </div>

      <label className="flex items-center justify-between text-sm">
        <span>앵커 활성화</span>
        <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
      </label>

      <p className="text-xs text-slate-500">선택된 요일: {sortedDays.map((day) => DAYS_KR[day]).join(', ') || '없음'}</p>

      <div className="flex gap-3">
        <button className="btn btn-ghost flex-1" onClick={onCancel}>
          취소
        </button>
        <button
          className="btn btn-primary flex-1"
          onClick={() =>
            onSubmit({
              id: initial?.id,
              name,
              scheduleType: 'time',
              time,
              daysOfWeek,
              enabled,
              cardIds: selectedCards
            })
          }
        >
          저장
        </button>
      </div>
    </section>
  );
};
