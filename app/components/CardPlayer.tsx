'use client';

import { useEffect, useMemo, useState } from 'react';
import { PracticeCard } from '@/app/lib/types';

type CardPlayerProps = {
  card: PracticeCard;
  onComplete: (durationSec: number) => void;
};

export const CardPlayer = ({ card, onComplete }: CardPlayerProps) => {
  const [seconds, setSeconds] = useState(card.durationSec);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    setSeconds(card.durationSec);
    setIsRunning(true);
  }, [card.id, card.durationSec]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          const elapsed = Math.max(0, card.durationSec - prev);
          onComplete(elapsed + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, card.durationSec, card.id, onComplete]);

  const formatted = useMemo(() => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  }, [seconds]);

  const finishNow = () => {
    const elapsed = card.durationSec - seconds;
    onComplete(elapsed > 0 ? elapsed : card.durationSec);
  };

  return (
    <div className="card p-5 space-y-4">
      <div className="rounded-xl bg-slate-100 p-3">
        <p className="text-sm text-slate-500">{card.category}</p>
        <h2 className="text-2xl font-semibold">{card.title}</h2>
      </div>
      <p className="text-slate-700">{card.body}</p>
      <p className="text-sm text-slate-500">추천 시간: {card.durationSec}초</p>
      <div className="text-3xl font-bold">{formatted}</div>
      <div className="flex gap-3">
        <button className="btn btn-ghost flex-1" onClick={() => setIsRunning((prev) => !prev)}>
          {isRunning ? '일시정지' : '재개'}
        </button>
        <button className="btn btn-primary flex-1" onClick={finishNow}>
          완료
        </button>
      </div>
    </div>
  );
};
