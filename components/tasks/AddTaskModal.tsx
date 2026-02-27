'use client'
// components/tasks/AddTaskModal.tsx
import { useState, useEffect } from 'react'
import { useStore, CATEGORIES, CATEGORY_EMOJI, ALERT_LABEL, RECURRENCE_LABEL, Priority, Category, AlertType, Recurrence } from '@/store/useStore'
import { clsx } from 'clsx'

interface Props { onClose: () => void }

export function AddTaskModal({ onClose }: Props) {
  const addTask = useStore((s) => s.addTask)
  const [title,        setTitle]        = useState('')
  const [desc,         setDesc]         = useState('')
  const [time,         setTime]         = useState('')
  const [priority,     setPriority]     = useState<Priority>(1)
  const [category,     setCategory]     = useState<Category>('personal')
  const [alertType,    setAlertType]    = useState<AlertType>('soft')
  const [recurrence,   setRecurrence]   = useState<Recurrence>('none')
  const [recEndDate,   setRecEndDate]   = useState('')
  const [visible,      setVisible]      = useState(false)

  useEffect(() => { requestAnimationFrame(() => setVisible(true)) }, [])

  const close = () => {
    setVisible(false)
    setTimeout(onClose, 320)
  }

  const save = () => {
    if (!title.trim()) return
    const now   = new Date()
    let scheduled: string | undefined
    if (time) {
      const [h, m] = time.split(':').map(Number)
      const d = new Date(); d.setHours(h, m, 0, 0)
      scheduled = d.toISOString()
    }
    addTask({
      title: title.trim(),
      description: desc.trim() || undefined,
      scheduledTime: scheduled,
      isDone: false,
      priority,
      category,
      alertType,
      recurrence,
      recurrenceEndDate: recurrence !== 'none' && recEndDate ? new Date(recEndDate).toISOString() : undefined,
    })
    close()
  }

  const PRIORITIES: { value: Priority; label: string; color: string }[] = [
    { value: 0, label: 'Calme',  color: '#6FCF97' },
    { value: 1, label: 'Moyen',  color: '#C9A96E' },
    { value: 2, label: 'Urgent', color: '#F07070' },
  ]
  const ALERTS: AlertType[] = ['alarm', 'soft', 'vibration', 'silent']
  const RECURRENCES: Recurrence[] = ['none','daily','weekly','weekdays','weekend','monthly']

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end"
      style={{ background: visible ? 'rgba(5,5,10,0.75)' : 'rgba(5,5,10,0)', transition: 'background 0.3s' }}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div
        className="rounded-t-[26px] overflow-y-auto"
        style={{
          background: 'var(--s1)',
          borderTop: '1px solid var(--border)',
          maxHeight: '85vh',
          transform: visible ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 0.38s cubic-bezier(.4,0,.2,1)',
        }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-9 h-1 rounded-full" style={{ background: 'var(--s3)' }} />
        </div>

        <div className="px-5 pb-10">
          {/* Header */}
          <div className="flex justify-between items-center mb-5">
            <h2 className="font-display text-xl font-semibold" style={{ color: 'var(--text)' }}>Nouvelle tâche</h2>
            <button onClick={close} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--s2)', color: 'var(--muted)' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>

          {/* Title */}
          <input
            autoFocus
            value={title} onChange={(e) => setTitle(e.target.value)}
            placeholder="Titre de la tâche..."
            className="w-full px-3.5 py-3 rounded-2xl text-sm outline-none mb-3"
            style={{ background: 'var(--s2)', border: '1px solid var(--border)', color: 'var(--text)' }}
          />
          <textarea
            value={desc} onChange={(e) => setDesc(e.target.value)}
            placeholder="Description (optionnel)..."
            rows={2}
            className="w-full px-3.5 py-3 rounded-2xl text-sm outline-none resize-none mb-4"
            style={{ background: 'var(--s2)', border: '1px solid var(--border)', color: 'var(--text)' }}
          />

          {/* Time */}
          <Label text="Heure" />
          <input
            type="time" value={time} onChange={(e) => setTime(e.target.value)}
            className="w-full px-3.5 py-3 rounded-2xl text-sm outline-none mb-4"
            style={{ background: 'var(--s2)', border: `1px solid ${time ? 'var(--accent)' : 'var(--border)'}`, color: 'var(--text)' }}
          />

          {/* Recurrence */}
          <Label text="Récurrence" />
          <ChipGroup>
            {RECURRENCES.map((r) => (
              <Chip key={r} label={RECURRENCE_LABEL[r]} selected={recurrence === r} onClick={() => setRecurrence(r)} />
            ))}
          </ChipGroup>
          {recurrence !== 'none' && (
            <input
              type="date" value={recEndDate} onChange={(e) => setRecEndDate(e.target.value)}
              className="w-full px-3.5 py-3 rounded-2xl text-sm outline-none mb-4 mt-2"
              style={{ background: 'var(--s2)', border: '1px solid var(--border)', color: 'var(--text)' }}
              placeholder="Date de fin (optionnel)"
            />
          )}

          {/* Priority */}
          <Label text="Priorité" />
          <div className="grid grid-cols-3 gap-2 mb-4">
            {PRIORITIES.map(({ value, label, color }) => (
              <button
                key={value}
                onClick={() => setPriority(value)}
                className="py-2.5 rounded-xl text-xs font-medium transition-all duration-200"
                style={{
                  background: priority === value ? `${color}22` : 'var(--s2)',
                  border: `1px solid ${priority === value ? `${color}66` : 'var(--border)'}`,
                  color: priority === value ? color : 'var(--muted)',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Category */}
          <Label text="Catégorie" />
          <ChipGroup>
            {CATEGORIES.map((cat) => (
              <Chip key={cat} label={`${CATEGORY_EMOJI[cat]} ${cat}`} selected={category === cat} onClick={() => setCategory(cat)} />
            ))}
          </ChipGroup>

          {/* Alert */}
          <Label text="Type d'alerte" />
          <ChipGroup>
            {ALERTS.map((a) => (
              <Chip key={a} label={ALERT_LABEL[a]} selected={alertType === a} onClick={() => setAlertType(a)} />
            ))}
          </ChipGroup>

          {/* Save */}
          <button
            onClick={save}
            disabled={!title.trim()}
            className="w-full py-3.5 rounded-2xl text-sm font-semibold mt-2 transition-all duration-200 disabled:opacity-40"
            style={{
              background: 'linear-gradient(135deg, var(--accent-l), var(--accent))',
              color: 'var(--bg)',
              boxShadow: '0 6px 20px var(--accent-glow)',
            }}
          >
            Ajouter la tâche
          </button>
        </div>
      </div>
    </div>
  )
}

function Label({ text }: { text: string }) {
  return (
    <p className="text-[11px] uppercase tracking-widest mb-2 font-medium" style={{ color: 'var(--muted)' }}>{text}</p>
  )
}

function ChipGroup({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap gap-2 mb-4">{children}</div>
}

function Chip({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="chip text-[11px] transition-all duration-200 outline-none"
      style={{
        background: selected ? 'var(--accent-d)' : 'var(--s2)',
        borderColor: selected ? 'color-mix(in srgb, var(--accent) 50%, transparent)' : 'var(--border)',
        color: selected ? 'var(--accent)' : 'var(--muted)',
        fontWeight: selected ? '600' : '400',
      }}
    >
      {label}
    </button>
  )
}
