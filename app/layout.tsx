import './globals.css';
import type { Metadata } from 'next';
import { NavTabs } from '@/app/components/NavTabs';

export const metadata: Metadata = {
  title: 'FlowBell',
  description: '하루에 몇 번이든, 돌아오는 연습.',
  manifest: '/manifest.webmanifest'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen">
        <div className="mx-auto flex w-full max-w-3xl flex-col p-4 md:p-6">
          <header className="mb-4">
            <p className="text-xs tracking-[0.35em] text-slate-500">FLOWBELL</p>
            <h1 className="text-2xl font-semibold">하루 OS</h1>
            <p className="text-sm text-slate-500">하루에 몇 번이든, 돌아오는 연습.</p>
          </header>
          <NavTabs />
          <main className="flex-1 animate-lift-in">{children}</main>
        </div>
      </body>
    </html>
  );
}
