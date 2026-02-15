'use client';

import Link from 'next/link';

type NavTab = {
  href: '/' | '/practice' | '/checkin' | '/anchors' | '/insights' | '/settings';
  label: string;
};

const NAVS: NavTab[] = [
  { href: '/', label: 'Home' },
  { href: '/practice', label: 'Practice' },
  { href: '/checkin', label: 'Check-in' },
  { href: '/anchors', label: 'Anchors' },
  { href: '/insights', label: 'Insights' },
  { href: '/settings', label: 'Settings' }
];

export const NavTabs = () => {
  return (
    <nav className="card mb-4 flex flex-wrap gap-2 p-2">
      {NAVS.map((item) => (
        <Link
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          href={item.href}
          key={item.href}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
};
