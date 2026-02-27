'use client'
// app/calendar/page.tsx
import { useState } from 'react'
import { useStore, isTaskForDay } from '@/store/useStore'
import { TaskCard } from '@/components/tasks/TaskCard'
import { PageHeader } from '@/components/ui/PageHeader'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'
import { fr } from 'date-fns/locale'

export default function CalendarPage() {
  const [focusedMonth, setFocusedMonth] = useState(new Date())
  const [selectedDay,  setSelectedDay]  = useState(new Date())
  const tasks = useStore((s) => s.tasks)

  const monthStart = startOfMonth(focusedMonth)
  const monthEnd   = endOfMonth(focusedMonth)
  const days       = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Fill leading days with empty slots
  const startWeekDay = (monthStart.getDay() + 6) % 7 // Mon=0
  const leadingEmpties = Array(startWeekDay).fill(null)

  const dayTasks   = tasks.filter((t) => isTaskForDay(t, selectedDay))
  const pendingDay = dayTasks.filter((t) => !t.isDone)
  const doneDay    = dayTasks.filter((t) => t.isDone)

  return (
    <div className="page-enter">
      <PageHeader
        title="Calendrier"
        subtitle={format(focusedMonth, 'MMMM yyyy', { locale: fr })}
        action={
          <div className="flex gap-2">
            <NavBtn onClick={() => setFocusedMonth(subMonths(focusedMonth, 1))}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
            </NavBtn>
            <NavBtn onClick={() => setFocusedMonth(addMonths(focusedMonth, 1))}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
            </NavBtn>
          </div>
        }
      />

      {/* ── Calendar grid ── */}
      <div className="px-4 mb-4">
        {/* Day labels */}
        <div className="grid grid-cols-7 mb-2">
          {['L','M','M','J','V','S','D'].map((d, i) => (
            <div key={i} className="text-center text-[10px] font-semibold py-1 uppercase tracking-wider" style={{ color: 'var(--muted)' }}>{d}</div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-y-1">
          {leadingEmpties.map((_, i) => <div key={`e-${i}`} />)}
          {days.map((day) => {
            const isToday    = isSameDay(day, new Date())
            const isSelected = isSameDay(day, selectedDay)
            const dayT       = tasks.filter((t) => isTaskForDay(t, day))
            const hasTasks   = dayT.length > 0
            const allDone    = hasTasks && dayT.every((t) => t.isDone)

            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDay(day)}
                className="relative flex flex-col items-center py-1.5 rounded-xl transition-all duration-200"
                style={{
                  background: isSelected ? 'var(--accent)' : isToday ? 'var(--accent-d)' : 'transparent',
                }}
              >
                <span
                  className="text-[13px] font-medium leading-none mb-1"
                  style={{
                    color: isSelected ? 'var(--bg)' : isToday ? 'var(--accent)' : 'var(--soft)',
                    fontWeight: isToday || isSelected ? '700' : '400',
                  }}
                >
                  {day.getDate()}
                </span>
                {hasTasks && (
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: isSelected ? 'var(--bg)' : allDone ? '#6FCF97' : 'var(--accent)' }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Day detail ── */}
      <div className="px-5">
        <div className="flex items-center gap-2 mb-3">
          <p className="text-[11px] uppercase tracking-widest font-medium capitalize" style={{ color: 'var(--muted)' }}>
            {format(selectedDay, 'EEEE d MMMM', { locale: fr })}
          </p>
          <span className="text-[11px]" style={{ color: 'var(--muted)' }}>· {dayTasks.length} tâche{dayTasks.length !== 1 ? 's' : ''}</span>
        </div>

        {dayTasks.length === 0 ? (
          <div className="flex flex-col items-center py-10 animate-fade-in">
            <span className="text-3xl mb-2">📅</span>
            <p className="font-display italic" style={{ color: 'var(--soft)', fontSize: '15px' }}>Journée libre</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {pendingDay.map((t) => <TaskCard key={t.id} task={t} />)}
            {doneDay.length > 0 && (
              <>
                <p className="text-[11px] mt-1 uppercase tracking-wide" style={{ color: 'var(--muted)' }}>Complétées ✓</p>
                {doneDay.map((t) => <div key={t.id} className="opacity-40"><TaskCard task={t} /></div>)}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function NavBtn({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95"
      style={{ background: 'var(--s2)', border: '1px solid var(--border)', color: 'var(--soft)' }}
    >
      {children}
    </button>
  )
}
