'use client'
// app/settings/page.tsx
import { useStore, THEMES, ThemeId, AlertType } from '@/store/useStore'
import { PageHeader } from '@/components/ui/PageHeader'

export default function SettingsPage() {
  const settings        = useStore((s) => s.settings)
  const setTheme        = useStore((s) => s.setTheme)
  const toggleFocus     = useStore((s) => s.toggleFocus)
  const toggleSilent    = useStore((s) => s.toggleSilent)
  const toggleVibration = useStore((s) => s.toggleVibration)
  const setAlertSound   = useStore((s) => s.setAlertSound)

  const ALERTS: { value: AlertType; label: string; emoji: string; sub: string }[] = [
    { value: 'alarm',     label: 'Alarme',     emoji: '🔔', sub: 'Son fort pour les tâches importantes' },
    { value: 'soft',      label: 'Discret',    emoji: '🎵', sub: 'Son doux pour rester concentré' },
    { value: 'vibration', label: 'Vibration',  emoji: '📳', sub: 'Vibration sans son' },
    { value: 'silent',    label: 'Silencieux', emoji: '🔕', sub: 'Notification visuelle uniquement' },
  ]

  return (
    <div className="page-enter">
      <PageHeader title="Réglages" subtitle="Personnalise ton expérience" />

      {/* ── Thèmes ── */}
      <Section title="Apparence">
        <div className="px-4 pb-4">
          <p className="text-xs mb-3" style={{ color: 'var(--soft)' }}>Thème de l'application</p>
          <div className="flex gap-2.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {THEMES.map((t) => {
              const active = settings.themeId === t.id
              return (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id as ThemeId)}
                  className="flex-shrink-0 flex flex-col items-center gap-1.5 p-2.5 rounded-2xl transition-all duration-200"
                  style={{
                    width: '78px',
                    background: 'var(--s2)',
                    border: `2px solid ${active ? 'var(--accent)' : 'transparent'}`,
                    boxShadow: active ? '0 0 14px var(--accent-glow)' : 'none',
                  }}
                >
                  <div
                    className="w-10 h-6 rounded-lg flex items-center justify-center"
                    style={{ background: 'var(--s3)' }}
                  >
                    <span className="text-sm">{t.emoji}</span>
                  </div>
                  <span
                    className="text-[10px] font-medium text-center leading-tight"
                    style={{ color: active ? 'var(--accent)' : 'var(--muted)' }}
                  >
                    {t.name.split(' ')[0]}
                    <br />{t.name.split(' ')[1] ?? ''}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </Section>

      {/* ── Modes ── */}
      <Section title="Modes">
        <ToggleRow icon="🔮" color="#B8A8F0" title="Mode Focus" sub="Overlay sombre, moins de distractions" value={settings.focusMode} onToggle={toggleFocus} />
        <Divider />
        <ToggleRow icon="🔇" color="#7EB8F7" title="Mode Silencieux" sub="Désactive tous les sons d'alerte" value={settings.silentMode} onToggle={toggleSilent} />
        <Divider />
        <ToggleRow icon="📳" color="#6FCF97" title="Vibrations" sub="Retour haptique pour les alertes" value={settings.vibration} onToggle={toggleVibration} />
      </Section>

      {/* ── Son d'alerte ── */}
      <Section title="Son d'alerte par défaut">
        {ALERTS.map((a, i) => (
          <div key={a.value}>
            <button
              onClick={() => setAlertSound(a.value)}
              className="w-full flex items-center gap-3 px-4 py-3.5 transition-all duration-150 active:bg-[var(--s2)]"
            >
              <span className="text-xl">{a.emoji}</span>
              <div className="flex-1 text-left">
                <p className="text-sm font-medium" style={{ color: settings.alertSound === a.value ? 'var(--accent)' : 'var(--text)' }}>{a.label}</p>
                <p className="text-xs" style={{ color: 'var(--muted)' }}>{a.sub}</p>
              </div>
              <RadioDot selected={settings.alertSound === a.value} />
            </button>
            {i < ALERTS.length - 1 && <Divider />}
          </div>
        ))}
      </Section>

      {/* ── À propos ── */}
      <Section title="À propos">
        <div className="flex items-center gap-3 px-4 py-3.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background: 'var(--accent-d)' }}>✨</div>
          <div>
            <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>LifeOS v2.0 PWA</p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>React · Next.js · Zustand</p>
          </div>
        </div>
      </Section>
    </div>
  )
}

// ── Sub-components ────────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="px-5 mb-5 animate-fade-up">
      <p className="text-[11px] uppercase tracking-widest font-medium mb-2.5" style={{ color: 'var(--muted)' }}>{title}</p>
      <div className="card overflow-hidden" style={{ padding: 0 }}>{children}</div>
    </div>
  )
}

function ToggleRow({ icon, color, title, sub, value, onToggle }: {
  icon: string; color: string; title: string; sub: string; value: boolean; onToggle: () => void
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0" style={{ background: `${color}18` }}>
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>{title}</p>
        <p className="text-xs" style={{ color: 'var(--muted)' }}>{sub}</p>
      </div>
      <button
        onClick={onToggle}
        className="w-11 h-6 rounded-full transition-all duration-250 flex-shrink-0 relative"
        style={{ background: value ? 'var(--accent)' : 'var(--s3)' }}
      >
        <span
          className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-250"
          style={{ left: value ? 'calc(100% - 22px)' : '2px' }}
        />
      </button>
    </div>
  )
}

function RadioDot({ selected }: { selected: boolean }) {
  return (
    <div
      className="w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0"
      style={{
        border: `1.5px solid ${selected ? 'var(--accent)' : 'var(--muted)'}`,
        background: selected ? 'var(--accent)' : 'transparent',
      }}
    >
      {selected && (
        <svg width="10" height="8" viewBox="0 0 12 9" fill="none" stroke="var(--bg)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="1 4 4.5 8 11 1"/>
        </svg>
      )}
    </div>
  )
}

function Divider() {
  return <div style={{ height: '1px', background: 'var(--border)', marginLeft: '56px' }} />
}
