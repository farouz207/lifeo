// store/useStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuid } from 'uuid'

// ── Types ────────────────────────────────────────────────────────────────────

export type Priority   = 0 | 1 | 2
export type Category   = 'personal' | 'work' | 'health' | 'study' | 'project'
export type AlertType  = 'alarm' | 'soft' | 'vibration' | 'silent'
export type Recurrence = 'none' | 'daily' | 'weekly' | 'weekdays' | 'weekend' | 'monthly'
export type ThemeId    = 'gold' | 'ocean' | 'forest' | 'rose' | 'light'
export type NoteCategory = 'idea' | 'goal' | 'course' | 'project' | 'journal'

export interface Task {
  id: string
  title: string
  description?: string
  scheduledTime?: string   // ISO string
  isDone: boolean
  priority: Priority
  category: Category
  alertType: AlertType
  recurrence: Recurrence
  recurrenceEndDate?: string
  linkedNoteId?: string
  createdAt: string
}

export interface Note {
  id: string
  title: string
  content: string
  category: NoteCategory
  linkedTaskIds: string[]
  createdAt: string
  updatedAt: string
}

export interface Settings {
  focusMode: boolean
  silentMode: boolean
  vibration: boolean
  alertSound: AlertType
  themeId: ThemeId
}

// ── Helpers ──────────────────────────────────────────────────────────────────

export function isTaskForDay(task: Task, day: Date): boolean {
  const d = new Date(day); d.setHours(0,0,0,0)
  if (!task.scheduledTime) {
    const c = new Date(task.createdAt); c.setHours(0,0,0,0)
    return c.getTime() === d.getTime()
  }
  const t = new Date(task.scheduledTime); t.setHours(0,0,0,0)
  if (t.getTime() === d.getTime()) return true
  if (task.recurrence === 'none') return false
  if (t > d) return false
  if (task.recurrenceEndDate && new Date(task.recurrenceEndDate) < d) return false
  switch (task.recurrence) {
    case 'daily':    return true
    case 'weekly':   return d.getDay() === t.getDay()
    case 'weekdays': return d.getDay() >= 1 && d.getDay() <= 5
    case 'weekend':  return d.getDay() === 0 || d.getDay() === 6
    case 'monthly':  return d.getDate() === t.getDate()
    default:         return false
  }
}

export const CATEGORIES: Category[] = ['personal','work','health','study','project']
export const CATEGORY_EMOJI: Record<Category, string> = {
  personal: '✦', work: '💼', health: '🌿', study: '📖', project: '🚀'
}
export const PRIORITY_LABEL: Record<Priority, string> = { 0: 'Calme', 1: 'Moyen', 2: 'Urgent' }
export const PRIORITY_COLOR: Record<Priority, string> = { 0: '#6FCF97', 1: '#C9A96E', 2: '#F07070' }
export const ALERT_LABEL: Record<AlertType, string> = {
  alarm: '🔔 Alarme', soft: '🎵 Discret', vibration: '📳 Vibration', silent: '🔕 Silencieux'
}
export const RECURRENCE_LABEL: Record<Recurrence, string> = {
  none: '— Aucune', daily: '🔁 Quotidienne', weekly: '📅 Hebdomadaire',
  weekdays: '💼 Jours ouvrés', weekend: '🌴 Week-end', monthly: '📆 Mensuelle'
}
export const THEMES = [
  { id: 'gold',   name: 'Minuit Doré',   emoji: '✦' },
  { id: 'ocean',  name: 'Océan Profond', emoji: '🌊' },
  { id: 'forest', name: 'Forêt Sombre',  emoji: '🌿' },
  { id: 'rose',   name: 'Rose Velours',  emoji: '🌸' },
  { id: 'light',  name: 'Lumière Pure',  emoji: '☀️' },
] as const

// ── Store ─────────────────────────────────────────────────────────────────────

interface StoreState {
  tasks: Task[]
  notes: Note[]
  settings: Settings

  // Task actions
  addTask:    (task: Omit<Task, 'id' | 'createdAt'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void

  // Note actions
  addNote:    (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateNote: (id: string, updates: Partial<Note>) => void
  deleteNote: (id: string) => void

  // Settings actions
  setTheme:       (id: ThemeId) => void
  toggleFocus:    () => void
  toggleSilent:   () => void
  toggleVibration:() => void
  setAlertSound:  (sound: AlertType) => void

  // Computed helpers
  getTasksForDay: (day: Date) => Task[]
  getTodayTasks:  () => Task[]
  getStats:       () => {
    completionRate: number
    last7Days: Array<{ date: Date; done: number; total: number }>
    categoryDist: Partial<Record<Category, number>>
    streak: number
    bestDay: string
  }
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      tasks: [],
      notes: [],
      settings: {
        focusMode: false,
        silentMode: false,
        vibration: true,
        alertSound: 'soft',
        themeId: 'gold',
      },

      addTask: (task) => set((s) => ({
        tasks: [...s.tasks, { ...task, id: uuid(), createdAt: new Date().toISOString() }]
      })),

      updateTask: (id, updates) => set((s) => ({
        tasks: s.tasks.map((t) => t.id === id ? { ...t, ...updates } : t)
      })),

      toggleTask: (id) => set((s) => ({
        tasks: s.tasks.map((t) => t.id === id ? { ...t, isDone: !t.isDone } : t)
      })),

      deleteTask: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

      addNote: (note) => set((s) => ({
        notes: [...s.notes, {
          ...note,
          id: uuid(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }]
      })),

      updateNote: (id, updates) => set((s) => ({
        notes: s.notes.map((n) => n.id === id
          ? { ...n, ...updates, updatedAt: new Date().toISOString() }
          : n)
      })),

      deleteNote: (id) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),

      setTheme:        (id) => set((s) => ({ settings: { ...s.settings, themeId: id } })),
      toggleFocus:     ()   => set((s) => ({ settings: { ...s.settings, focusMode:   !s.settings.focusMode } })),
      toggleSilent:    ()   => set((s) => ({ settings: { ...s.settings, silentMode:  !s.settings.silentMode } })),
      toggleVibration: ()   => set((s) => ({ settings: { ...s.settings, vibration:   !s.settings.vibration } })),
      setAlertSound:   (sound) => set((s) => ({ settings: { ...s.settings, alertSound: sound } })),

      getTasksForDay: (day) => get().tasks.filter((t) => isTaskForDay(t, day)),

      getTodayTasks: () => get().getTasksForDay(new Date()),

      getStats: () => {
        const tasks  = get().tasks
        const last7  = Array.from({ length: 7 }, (_, i) => {
          const d = new Date(); d.setDate(d.getDate() - (6 - i)); d.setHours(0,0,0,0)
          const day = get().getTasksForDay(d)
          return { date: d, done: day.filter((t) => t.isDone).length, total: day.length }
        })
        const catDist = tasks.reduce((acc, t) => {
          acc[t.category] = (acc[t.category] ?? 0) + 1; return acc
        }, {} as Partial<Record<Category, number>>)
        const all = tasks.length
        const completionRate = all ? tasks.filter((t) => t.isDone).length / all : 0
        let streak = 0
        for (let i = last7.length - 1; i >= 0; i--) {
          const d = last7[i]
          if (d.total > 0 && d.done === d.total) streak++
          else break
        }
        const best = [...last7].sort((a, b) => b.done - a.done)[0]
        const days = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam']
        return { completionRate, last7, categoryDist: catDist, streak, bestDay: days[best?.date.getDay() ?? 0] }
      },
    }),
    {
      name: 'lifeos-storage',
      version: 2,
    }
  )
)
