'use client'
// app/tasks/page.tsx
import { useState } from 'react'
import { useStore, CATEGORIES, CATEGORY_EMOJI, Category } from '@/store/useStore'
import { TaskCard } from '@/components/tasks/TaskCard'
import { AddTaskModal } from '@/components/tasks/AddTaskModal'
import { PageHeader } from '@/components/ui/PageHeader'

export default function TasksPage() {
  const [filter,  setFilter]  = useState<'all' | Category>('all')
  const [showAdd, setShowAdd] = useState(false)

  const tasks   = useStore((s) => s.tasks)
  const pending = tasks.filter((t) => !t.isDone)
  const done    = tasks.filter((t) => t.isDone)

  const filtered = filter === 'all' ? tasks : tasks.filter((t) => t.category === filter)
  const sortedFiltered = [...filtered].sort((a, b) => {
    if (a.isDone !== b.isDone) return a.isDone ? 1 : -1
    return b.priority - a.priority
  })

  return (
    <>
      <div className="page-enter">
        <PageHeader
          title="Mes Tâches"
          subtitle={`${pending.length} en cours · ${done.length} terminées`}
        />

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto px-5 pb-4 scrollbar-none" style={{ scrollbarWidth: 'none' }}>
          {(['all', ...CATEGORIES] as const).map((cat) => {
            const active = filter === cat
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="chip flex-shrink-0 text-[11px]"
                style={{
                  background: active ? 'var(--accent-d)' : 'var(--s1)',
                  borderColor: active ? 'color-mix(in srgb, var(--accent) 50%, transparent)' : 'var(--border)',
                  color: active ? 'var(--accent)' : 'var(--muted)',
                  fontWeight: active ? '600' : '400',
                }}
              >
                {cat === 'all' ? 'Tout' : `${CATEGORY_EMOJI[cat]} ${cat}`}
              </button>
            )
          })}
        </div>

        {/* Task list */}
        <div className="px-5">
          {sortedFiltered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
              <span className="text-4xl mb-3">✦</span>
              <p className="font-display text-lg italic mb-1" style={{ color: 'var(--soft)' }}>Aucune tâche ici</p>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>Ajoute ta première tâche</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {sortedFiltered.map((t, i) => (
                <div key={t.id} className="animate-slide-in" style={{ animationDelay: `${i * 0.04}s` }}>
                  <TaskCard task={t} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setShowAdd(true)}
        className="fixed bottom-24 right-5 w-14 h-14 rounded-full btn-accent flex items-center justify-center z-40"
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
