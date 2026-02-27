'use client'
// components/layout/BottomNav.tsx
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { clsx } from 'clsx'

const NAV_ITEMS = [
  { href: '/',          label: "Accueil",    icon: <GridIcon /> },
  { href: '/tasks',     label: 'Tâches',     icon: <CheckIcon /> },
  { href: '/calendar',  label: 'Calendrier', icon: <CalIcon /> },
  { href: '/stats',     label: 'Stats',      icon: <ChartIcon /> },
  { href: '/notes',     label: 'Notes',      icon: <NoteIcon /> },
  { href: '/settings',  label: 'Réglages',   icon: <TuneIcon /> },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      className="flex items-center justify-around px-1"
      style={{
        height: '76px',
        background: 'var(--s1)',
        borderTop: '1px solid var(--border)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {NAV_ITEMS.map(({ href, label, icon }) => {
        const active = pathname === href
        return (
          <Link key={href} href={href} className="flex flex-col items-center gap-1 w-12 py-1 outline-none select-none">
            <div
              className={clsx(
                'flex items-center justify-center w-10 h-7 rounded-full transition-all duration-200',
                active ? 'bg-[var(--accent-d)]' : 'bg-transparent'
              )}
              style={{ color: active ? 'var(--accent)' : 'var(--muted)' }}
            >
              {icon}
            </div>
            <span
              className="text-[9px] font-medium leading-none transition-colors duration-200"
              style={{ color: active ? 'var(--accent)' : 'var(--muted)', fontFamily: 'var(--font-body)' }}
            >
              {label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}

// ── SVG Icons ─────────────────────────────────────────────────────────────────
function GridIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
}
function CheckIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
}
function CalIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
}
function ChartIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>
}
function NoteIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
}
function TuneIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 6h16M4 12h10M4 18h7"/><circle cx="18" cy="12" r="2"/><circle cx="14" cy="18" r="2"/><circle cx="10" cy="6" r="2"/></svg>
}
