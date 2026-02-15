'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SessionSource, PracticeCard } from '@/app/lib/types';
import { addSession, getCardById, getRandomCard, initDb, updateSession, updateSessionDuration } from '@/app/lib/db';
import { CardPlayer } from '@/app/components/CardPlayer';

type PracticeClientPageProps = {
  source: SessionSource;
  cardId?: string;
  preExistingSessionId?: string;
};

const normalizeDuration = (durationSec: number, defaultDuration: number) => {
  if (!durationSec || durationSec <= 1) return defaultDuration;
  return durationSec;
};

export function PracticeClientPage({
  source,
  cardId,
  preExistingSessionId
}: PracticeClientPageProps) {
  const router = useRouter();
  const [card, setCard] = useState<PracticeCard | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(preExistingSessionId ?? null);

  const createSession = async (nextCard: PracticeCard) => {
    const event = await addSession({
      timestamp: new Date().toISOString(),
      source,
      cardId: nextCard.id,
      durationSec: 0
    });
    setSessionId(event.id);
  };

  const init = async () => {
    await initDb();
    const selected = cardId ? await getCardById(cardId) : await getRandomCard();
    setCard(selected ?? null);

    if (!preExistingSessionId && selected) {
      await createSession(selected);
    }
  };

  useEffect(() => {
    void init();
  }, [cardId, source, preExistingSessionId]);

  const switchCard = async () => {
    const nextCard = await getRandomCard();
    setCard(nextCard);

    if (sessionId && nextCard) {
      await updateSession(sessionId, {
        cardId: nextCard.id,
        timestamp: new Date().toISOString()
      });
    }
  };

  const complete = async (durationSec: number) => {
    if (!sessionId || !card) return;
    await updateSessionDuration(sessionId, normalizeDuration(durationSec, card.durationSec));
    router.push(`/checkin?eventId=${sessionId}`);
  };

  if (!card) {
    return <p className="card p-4">카드를 불러오는 중입니다.</p>;
  }

  return (
    <div className="space-y-4">
      <CardPlayer card={card} onComplete={complete} />
      <div className="flex gap-3">
        <button className="btn btn-ghost flex-1" onClick={switchCard}>
          다른 카드로 바꾸기
        </button>
        <button className="btn btn-primary flex-1" onClick={() => router.push('/')}>
          건너뛰고 홈
        </button>
      </div>
    </div>
  );
}
