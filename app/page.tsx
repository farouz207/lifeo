'use client'
// app/page.tsx  (Dashboard)
import { useStore } from '@/store/useStore'
import { TaskCard } from '@/components/tasks/TaskCard'
import { AddTaskModal } from '@/components/tasks/AddTaskModal'
import { useState } from 'react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export default function DashboardPage() {
  const [showAdd, setShowAdd] = useState(false)
  const getTodayTasks  = useStore((s) => s.getTodayTasks)
  const settings       = useStore((s) => s.settings)
  const toggleFocus    = useStore((s) => s.toggleFocus)
  const toggleSilent   = useStore((s) => s.toggleSilent)

  const today   = getTodayTasks()
  const pending = today.filter((t) => !t.isDone)
  const done    = today.filter((t) => t.isDone)
  const pct     = today.length ? Math.round((done.length / today.length) * 100) : 0

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Bonjour ☀️' : hour < 18 ? 'Bon après-midi 🌤️' : 'Bonsoir 🌙'
  const dateStr  = format(new Date(), 'EEEE d MMMM', { locale: fr })

  const motivation =
    today.length === 0 ? 'Journée libre — prends soin de toi 🌿' :
    pct === 100        ? 'Toutes tes tâches sont faites ! 🎉' :
    pct >= 75          ? 'Presque là, continue ! ✦' :
    pct >= 50          ? 'Belle progression, tu avances bien.' :
    pct > 0            ? 'C\'est parti, garde le rythme !' :
                         'Ta journée t\'attend — commence ! 🚀'

  return (
    <>
      <div className="px-5 pt-safe-top pt-6 pb-2 page-enter">

        {/* ── Header ── */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-sm mb-1" style={{ color: 'var(--soft)' }}>{greeting}</p>
            <h1 className="font-display text-2xl font-semibold capitalize leading-tight" style={{ color: 'var(--text)' }}>
              {dateStr}
            </h1>
          </div>
          <div className="flex flex-col gap-1.5 mt-0.5">
            <ModeChip
              label={settings.focusMode ? 'Focus ON' : 'Focus'}
              emoji="🔮"
              active={settings.focusMode}
              accentColor="rgba(184,168,240,0.9)"
              dimColor="rgba(184,168,240,0.14)"
              borderColor="rgba(184,168,240,0.3)"
              onTap={toggleFocus}
            />
            <ModeChip
              label={settings.silentMode ? 'Silencieux' : 'Son'}
              emoji={settings.silentMode ? '🔇' : '🎵'}
              active={settings.silentMode}
              accentColor="rgba(126,184,247,0.9)"
              dimColor="rgba(126,184,247,0.14)"
              borderColor="rgba(126,184,247,0.3)"
              onTap={toggleSilent}
            />
          </div>
        </div>

        {/* ── Progress Card ── */}
        <div className="card p-4 mb-6 animate-fade-up" style={{ animationDelay: '0.1s', background: 'linear-gradient(135deg, var(--s1), color-mix(in srgb, var(--accent-d) 50%, transparent))' }}>
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs tracking-wide" style={{ color: 'var(--muted)' }}>Progression du jour</span>
            <span className="font-display text-lg font-semibold" style={{ color: 'var(--accent)' }}>
              {done.length}/{today.length}
            </span>
          </div>
          <div className="h-1.5 rounded-full mb-2.5 overflow-hidden" style={{ background: 'var(--s3)' }}>
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                width: `${pct}%`,
                background: pct === 100
                  ? 'linear-gradient(90deg, #6FCF97, #5BC98A)'
                  : 'linear-gradient(90deg, var(--accent-l), var(--accent))',
              }}
            />
          </div>
          <p className="text-xs italic" style={{ color: 'var(--muted)' }}>{motivation}</p>
        </div>

        {/* ── Pending tasks ── */}
        {pending.length > 0 && (
          <>
            <SectionLabel text="À faire aujourd'hui" delay={0.2} />
            <div className="flex flex-col gap-2.5 mb-4">
              {pending.map((t, i) => (
                <div key={t.id} className="animate-slide-in" style={{ animationDelay: `${0.2 + i * 0.06}s` }}>
                  <TaskCard task={t} />
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Done tasks ── */}
        {done.length > 0 && (
          <>
            <SectionLabel text="Complétées ✓" delay={0.4} />
            <div className="flex flex-col gap-2 mb-4">
              {done.map((t) => (
                <div key={t.id} className="opacity-40">
                  <TaskCard task={t} />
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Empty state ── */}
        {today.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <span className="text-5xl mb-4">🌿</span>
            <p className="font-display text-lg italic mb-1" style={{ color: 'var(--soft)' }}>Aucune tâche aujourd'hui</p>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Appuie sur + pour commencer</p>
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => setShowAdd(true)}
        className="fixed bottom-24 right-5 w-14 h-14 rounded-full btn-accent flex items-center justify-center shadow-2xl z-40"
        style={{ boxShadow: '0 4px 24px var(--accent-glow)' }}
        aria-label="Ajouter une tâche"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>

      {showAdd && <AddTaskModal onClose={() => setShowAdd(false)} />}
    </>
  )
}

function ModeChip({ label, emoji, active, accentColor, dimColor, borderColor, onTap }: {
  label: string; emoji: string; active: boolean
  accentColor: string; dimColor: string; borderColor: string
  onTap: () => void
}) {
  return (
    <button
      onClick={onTap}
      className="chip text-[10px] transition-all duration-200 outline-none"
      style={{
        background: active ? dimColor : 'var(--s2)',
        borderColor: active ? borderColor : 'var(--border)',
        color: active ? accentColor : 'var(--muted)',
      }}
    >
      <span>{emoji}</span>
      <span>{label}</span>
    </button>
  )
}

function SectionLabel({ text, delay }: { text: string; delay: number }) {
  return (
    <p className="text-[11px] uppercase tracking-widest mb-2.5 font-medium animate-fade-in" style={{ color: 'var(--muted)', animationDelay: `${delay}s` }}>
      {text}
    </p>
  )
}
