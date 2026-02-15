'use client';

import { useEffect, useMemo, useState } from 'react';
import { Anchor, PracticeCard } from '@/app/lib/types';
import { getAnchors, getCards, initDb, upsertAnchor, removeAnchor } from '@/app/lib/db';
import { AnchorEditor } from '@/app/components/AnchorEditor';

export default function AnchorsPage() {
  const [anchors, setAnchors] = useState<Anchor[]>([]);
  const [cards, setCards] = useState<PracticeCard[]>([]);
  const [editing, setEditing] = useState<Anchor | null>(null);

  const load = async () => {
    await initDb();
    setAnchors(await getAnchors());
    setCards(await getCards());
  };

  useEffect(() => {
    void load();
  }, []);

  const startAdd = () => setEditing({
    id: '',
    name: '',
    scheduleType: 'time',
    time: '09:00',
    daysOfWeek: [1, 2, 3, 4, 5],
    enabled: true,
    cardIds: []
  });

  const saveAnchor = async (payload: Anchor) => {
    const next = {
      ...payload,
      id: payload.id || crypto.randomUUID()
    } as Anchor;
    await upsertAnchor(next);
    setEditing(null);
    await load();
  };

  const remove = async (id: string) => {
    await removeAnchor(id);
    await load();
  };

  const byCategory = useMemo(
    () => Object.fromEntries(cards.map((card) => [card.id, card.title])),
    [cards]
  );

  return (
    <div className="space-y-4">
      <section className="card p-4 flex items-center justify-between">
        <h2 className="font-semibold">앵커 루틴</h2>
        <button className="btn btn-primary" onClick={startAdd}>
          앵커 추가
        </button>
      </section>

      {editing ? (
        <AnchorEditor
          initial={editing}
          cards={cards}
          onCancel={() => setEditing(null)}
          onSubmit={(payload) =>
            saveAnchor({
              id: editing.id,
              name: payload.name,
              scheduleType: payload.scheduleType,
              time: payload.time,
              daysOfWeek: payload.daysOfWeek,
              enabled: payload.enabled,
              cardIds: payload.cardIds
            })
          }
        />
      ) : null}

      <section className="space-y-2">
        {anchors.map((anchor) => (
          <div className="card p-3" key={anchor.id}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{anchor.name}</h3>
              <div className="space-x-2">
                <button className="btn btn-ghost" onClick={() => setEditing(anchor)}>
                  수정
                </button>
                <button className="btn btn-ghost" onClick={() => remove(anchor.id)}>
                  삭제
                </button>
              </div>
            </div>
            <p className="text-sm text-slate-500">{anchor.time} · {anchor.cardIds.length}개 카드</p>
            <p className="text-sm text-slate-500">상태: {anchor.enabled ? '활성' : '비활성'}</p>
            {anchor.cardIds.length ? (
              <p className="text-xs text-slate-500">카드: {anchor.cardIds.map((id) => byCategory[id]).join(', ')}</p>
            ) : null}
          </div>
        ))}
      </section>
    </div>
  );
}
