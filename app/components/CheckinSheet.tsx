'use client';

import { useState } from 'react';
import { 
  BODY_SIGNAL_OPTIONS,
  type BodySignal,
  type Checkin,
  EMOTION_OPTIONS,
  RETURN_STATE_LABELS,
  THOUGHT_OPTIONS,
  type Emotion,
  type ThoughtType,
  type ReturnState
} from '@/app/lib/types';

type CheckinSheetProps = {
  initial?: Checkin;
  onSave: (checkin: Checkin) => void;
  onSkip: () => void;
};

export const CheckinSheet = ({ initial, onSave, onSkip }: CheckinSheetProps) => {
  const [state, setState] = useState<ReturnState>(initial?.state ?? '자동조종');
  const [emotions, setEmotions] = useState<Emotion[]>(initial?.emotions ?? []);
  const [thoughtType, setThoughtType] = useState<ThoughtType[]>(initial?.thoughtType ?? []);
  const [bodySignals, setBodySignals] = useState<BodySignal[]>(initial?.bodySignals ?? []);

  const toggle = <T extends string>(
    value: T,
    list: T[],
    setList: (next: T[]) => void,
    lockSecondOnly = false
  ) => {
    const exists = list.includes(value);
    if (exists) {
      setList(list.filter((item) => item !== value));
      return;
    }

    if (lockSecondOnly && list.length >= 2) return;
    setList([...list, value]);
  };

  return (
    <section className="card p-4 space-y-4">
      <div>
        <h3 className="font-semibold">지금 상태</h3>
        <select
          className="mt-2 w-full rounded-lg border border-slate-200 p-2"
          value={state}
          onChange={(event) => setState(event.target.value as Checkin['state'])}
        >
          {RETURN_STATE_LABELS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="font-semibold">감정 (최대 2개)</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {EMOTION_OPTIONS.map((emotion) => (
            <button
              type="button"
              className={`badge ${emotions.includes(emotion) ? 'bg-[#0b6cf6] text-white' : ''}`}
              key={emotion}
              onClick={() => toggle(emotion, emotions, setEmotions, true)}
            >
              {emotion}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold">생각 유형</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {THOUGHT_OPTIONS.map((item) => (
            <button
              type="button"
              className={`badge ${thoughtType.includes(item) ? 'bg-[#0b6cf6] text-white' : ''}`}
              key={item}
              onClick={() => toggle(item, thoughtType, setThoughtType)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold">몸 신호</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {BODY_SIGNAL_OPTIONS.map((item) => (
            <button
              type="button"
              className={`badge ${bodySignals.includes(item) ? 'bg-[#0b6cf6] text-white' : ''}`}
              key={item}
              onClick={() => toggle(item, bodySignals, setBodySignals)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button className="btn btn-ghost flex-1" onClick={onSkip}>
          건너뛰기
        </button>
        <button
          className="btn btn-primary flex-1"
          onClick={() =>
            onSave({
              state,
              emotions,
              thoughtType,
              bodySignals
            })
          }
        >
          저장
        </button>
      </div>
    </section>
  );
};
