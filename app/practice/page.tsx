import { SessionSource } from '@/app/lib/types';
import { PracticeClientPage } from './PracticeClientPage';

type PracticePageProps = {
  searchParams: {
    source?: string;
    cardId?: string;
    eventId?: string;
  };
};

export const dynamic = 'force-dynamic';

export default function PracticePage({ searchParams }: PracticePageProps) {
  return (
    <PracticeClientPage
      source={(searchParams.source as SessionSource) || 'manual'}
      cardId={searchParams.cardId}
      preExistingSessionId={searchParams.eventId}
    />
  );
}
