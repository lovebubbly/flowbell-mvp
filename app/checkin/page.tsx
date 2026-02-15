import { CheckinClientPage } from './CheckinClientPage';

type CheckinPageProps = {
  searchParams: {
    eventId?: string;
  };
};

export const dynamic = 'force-dynamic';

export default function CheckinPage({ searchParams }: CheckinPageProps) {
  return <CheckinClientPage eventId={searchParams.eventId} />;
}
