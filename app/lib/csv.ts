import { SessionEvent, Checkin, PracticeCard } from '@/app/lib/types';

export const toCsv = (sessions: SessionEvent[], cards: PracticeCard[]) => {
  const cardMap = new Map(cards.map((card) => [card.id, card.title]));
  const header = [
    'id',
    'timestamp',
    'source',
    'cardId',
    'cardTitle',
    'durationSec',
    'state',
    'emotions',
    'thoughts',
    'bodySignals'
  ];

  const rows = sessions.map((session) => {
    const checkin = session.checkin as Checkin | undefined;
    return [
      session.id,
      session.timestamp,
      session.source,
      session.cardId,
      cardMap.get(session.cardId) || '',
      session.durationSec.toString(),
      checkin?.state || '',
      (checkin?.emotions || []).join('|'),
      (checkin?.thoughtType || []).join('|'),
      (checkin?.bodySignals || []).join('|')
    ];
  });

  const csvRows = [header, ...rows].map((row) =>
    row
      .map((value) => {
        const escaped = String(value ?? '').replaceAll('"', '""');
        return `"${escaped}"`;
      })
      .join(',')
  );

  return csvRows.join('\n');
};

export const downloadCsv = (sessions: SessionEvent[], cards: PracticeCard[]) => {
  const blob = new Blob([toCsv(sessions, cards)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `flowbell-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
