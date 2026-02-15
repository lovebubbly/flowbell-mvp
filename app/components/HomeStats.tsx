import { formatClock } from '@/app/lib/date';

type HomeStatsProps = {
  todayReturns: number;
  nextBell: Date | null;
  anchorCount: number;
  totalEvents: number;
};

export const HomeStats = ({ todayReturns, nextBell, anchorCount, totalEvents }: HomeStatsProps) => {
  return (
    <section className="grid gap-3">
      <div className="card p-4">
        <p className="text-sm text-slate-500">오늘 Mindful Return</p>
        <p className="text-5xl font-bold text-[#0b6cf6]">{todayReturns}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="card p-3">
          <p className="text-xs text-slate-500">다음 벨</p>
          <p className="text-lg font-semibold">{nextBell ? formatClock(nextBell) : '끔'}</p>
        </div>
        <div className="card p-3">
          <p className="text-xs text-slate-500">활성 앵커</p>
          <p className="text-lg font-semibold">{anchorCount}</p>
        </div>
        <div className="card p-3 col-span-2">
          <p className="text-xs text-slate-500">누적 기록</p>
          <p className="text-lg font-semibold">{totalEvents}</p>
        </div>
      </div>
    </section>
  );
};
