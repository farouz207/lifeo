'use client'
// components/tasks/TaskCard.tsx
import { useStore, Task, CATEGORY_EMOJI, PRIORITY_LABEL, PRIORITY_COLOR, ALERT_LABEL } from '@/store/useStore'
import { format } from 'date-fns'
import { clsx } from 'clsx'

export function TaskCard({ task }: { task: Task }) {
  const toggleTask = useStore((s) => s.toggleTask)
  const deleteTask = useStore((s) => s.deleteTask)

  const pColor = PRIORITY_COLOR[task.priority]

  return (
    <div
      className={clsx('card p-3.5 flex gap-3 transition-all duration-300 active:scale-[0.98]', task.isDone && 'opacity-50')}
      style={{ borderColor: task.isDone ? 'var(--border)' : `${pColor}28` }}
    >
      {/* Checkbox */}
      <button
        onClick={() => toggleTask(task.id)}
        className="flex-shrink-0 w-[22px] h-[22px] rounded-full border-[1.5px] flex items-center justify-center mt-0.5 transition-all duration-200"
        style={{
          borderColor: task.isDone ? pColor : `${pColor}80`,
          background: task.isDone ? pColor : 'transparent',
        }}
      >
        {task.isDone && (
          <svg width="11" height="9" viewBox="0 0 12 9" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="1 4 4.5 8 11 1"/>
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-[13px]">{CATEGORY_EMOJI[task.category]}</span>
          <span
            className={clsx('text-sm font-medium truncate', task.isDone && 'line-through')}
            style={{ color: task.isDone ? 'var(--muted)' : 'var(--text)' }}
          >
            {task.title}
          </span>
          {task.recurrence !== 'none' && (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--accent)', opacity: 0.7, flexShrink: 0 }}>
              <path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/>
            </svg>
          )}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {task.scheduledTime && (
            <span className="text-[10px] flex items-center gap-1" style={{ color: 'var(--muted)' }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {format(new Date(task.scheduledTime), 'HH:mm')}
            </span>
          )}
          <span
            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: `${pColor}22`, color: pColor }}
          >
            {PRIORITY_LABEL[task.priority]}
          </span>
          <span className="text-[10px]" style={{ color: 'var(--muted)' }}>
            {ALERT_LABEL[task.alertType]}
          </span>
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={() => deleteTask(task.id)}
        className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 active:opacity-100 transition-opacity duration-200"
        style={{ background: 'rgba(240,112,112,0.12)', color: '#F07070' }}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
        </svg>
      </button>
    </div>
  )
}
