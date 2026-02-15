'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Checkin } from '@/app/lib/types';
import { getSession, initDb, upsertSessionCheckin } from '@/app/lib/db';
import { CheckinSheet } from '@/app/components/CheckinSheet';

type CheckinClientPageProps = {
  eventId?: string;
};

export function CheckinClientPage({ eventId }: CheckinClientPageProps) {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [initialCheckin, setInitialCheckin] = useState<Checkin | undefined>(undefined);

  useEffect(() => {
    if (!eventId) return;
    void (async () => {
      await initDb();
      const event = await getSession(eventId);
      setInitialCheckin(event?.checkin);
      setLoaded(!!event);
    })();
  }, [eventId]);

  const save = async (checkin: Checkin) => {
    if (!eventId) {
      router.push('/');
      return;
    }

    await initDb();
    await upsertSessionCheckin(eventId, checkin);
    router.push('/insights');
  };

  const skip = () => router.push('/');

  if (!eventId || !loaded) {
    return (
      <div className="card p-4 space-y-2">
        <p>기록이 아직 준비되지 않았습니다.</p>
        <button className="btn btn-primary" onClick={() => router.push('/')}>
          홈으로
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <CheckinSheet initial={initialCheckin} onSave={save} onSkip={skip} />
    </div>
  );
}
