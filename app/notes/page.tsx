'use client'
// app/notes/page.tsx
import { useState } from 'react'
import { useStore, Note, NoteCategory } from '@/store/useStore'
import { PageHeader } from '@/components/ui/PageHeader'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

const NOTE_META: Record<NoteCategory, { emoji: string; color: string }> = {
  idea:    { emoji: '💡', color: '#C9A96E' },
  goal:    { emoji: '🎯', color: '#C9A96E' },
  course:  { emoji: '📖', color: '#B8A8F0' },
  project: { emoji: '🚀', color: '#7EB8F7' },
  journal: { emoji: '📔', color: '#6FCF97' },
}
const NOTE_CATEGORIES: NoteCategory[] = ['idea','goal','course','project','journal']

export default function NotesPage() {
  const notes      = useStore((s) => s.notes)
  const [editing, setEditing] = useState<Note | null | 'new'>(null)

  const sorted = [...notes].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))

  return (
    <>
      <div className="page-enter">
        <PageHeader
          title="Bloc-notes"
          subtitle={`${notes.length} note${notes.length !== 1 ? 's' : ''}`}
        />

        {notes.length === 0 ? (
          <div className="flex flex-col items-center py-20 animate-fade-in">
            <span className="text-5xl mb-4">📝</span>
            <p className="font-display text-lg italic mb-1" style={{ color: 'var(--soft)' }}>Ton bloc-notes est vide</p>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Capture tes idées, objectifs, cours...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 px-5">
            {sorted.map((note, i) => {
              const meta = NOTE_META[note.category]
              return (
                <button
                  key={note.id}
                  onClick={() => setEditing(note)}
                  className="card p-4 flex flex-col text-left animate-scale-in active:scale-[0.97] transition-transform"
                  style={{ animationDelay: `${i * 0.05}s`, minHeight: '150px', borderColor: `${meta.color}25` }}
                >
                  <div className="flex justify-between items-start mb-2.5">
                    <span className="text-lg">{meta.emoji}</span>
                    <span className="text-[10px]" style={{ color: 'var(--muted)' }}>
                      {format(new Date(note.updatedAt), 'd MMM', { locale: fr })}
                    </span>
                  </div>
                  <p className="font-display text-[13px] font-semibold mb-2 line-clamp-2 leading-snug" style={{ color: 'var(--text)' }}>
                    {note.title || 'Sans titre'}
                  </p>
                  <p className="text-[11px] flex-1 overflow-hidden leading-relaxed" style={{ color: 'var(--muted)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {note.content}
                  </p>
                  <span
                    className="mt-2 text-[10px] font-medium px-2 py-0.5 rounded-full self-start"
                    style={{ background: `${meta.color}18`, color: meta.color }}
                  >
                    {note.category}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => setEditing('new')}
        className="fixed bottom-24 right-5 w-14 h-14 rounded-full btn-accent flex items-center justify-center z-40"
        aria-label="Nouvelle note"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
        </svg>
      </button>

      {editing !== null && (
        <NoteEditorModal note={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />
      )}
    </>
  )
}

// ── Note Editor Modal ─────────────────────────────────────────────────────────
function NoteEditorModal({ note, onClose }: { note: Note | null; onClose: () => void }) {
  const addNote    = useStore((s) => s.addNote)
  const updateNote = useStore((s) => s.updateNote)
  const deleteNote = useStore((s) => s.deleteNote)

  const [title,    setTitle]    = useState(note?.title ?? '')
  const [content,  setContent]  = useState(note?.content ?? '')
  const [category, setCategory] = useState<NoteCategory>(note?.category ?? 'idea')
  const [visible,  setVisible]  = useState(false)

  useState(() => { requestAnimationFrame(() => setVisible(true)) })

  const close = () => {
    setVisible(false)
    setTimeout(onClose, 320)
  }

  const save = () => {
    const payload = { title: title || 'Sans titre', content, category, linkedTaskIds: note?.linkedTaskIds ?? [] }
    if (note) updateNote(note.id, payload)
    else addNote(payload)
    close()
  }

  const handleDelete = () => {
    if (note) deleteNote(note.id)
    close()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ background: 'var(--bg)', transform: visible ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 0.35s cubic-bezier(.4,0,.2,1)' }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
        <button
          onClick={save}
          className="chip text-xs"
          style={{ background: 'var(--accent-d)', borderColor: 'color-mix(in srgb, var(--accent) 40%, transparent)', color: 'var(--accent)', fontWeight: '600' }}
        >
          Enregistrer
        </button>
        <div className="flex gap-2">
          {note && (
            <button onClick={handleDelete} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(240,112,112,0.12)', color: '#F07070' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
            </button>
          )}
          <button onClick={close} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--s2)', color: 'var(--muted)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>

      {/* Category chips */}
      <div className="flex gap-2 px-5 py-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {NOTE_CATEGORIES.map((cat) => {
          const meta = NOTE_META[cat]
          const active = category === cat
          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className="chip flex-shrink-0 text-[11px]"
              style={{
                background: active ? `${meta.color}18` : 'var(--s2)',
                borderColor: active ? `${meta.color}55` : 'var(--border)',
                color: active ? meta.color : 'var(--muted)',
                fontWeight: active ? '600' : '400',
              }}
            >
              {meta.emoji} {cat}
            </button>
          )
        })}
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col px-5 overflow-y-auto">
        <input
          value={title} onChange={(e) => setTitle(e.target.value)}
          placeholder="Titre..."
          className="w-full py-3 text-2xl font-display font-semibold outline-none bg-transparent italic"
          style={{ color: 'var(--text)', caretColor: 'var(--accent)', borderBottom: '1px solid var(--border)' }}
        />
        <textarea
          value={content} onChange={(e) => setContent(e.target.value)}
          placeholder="Commence à écrire tes idées, objectifs, notes de cours..."
          className="flex-1 w-full py-4 text-sm leading-relaxed outline-none bg-transparent resize-none"
          style={{ color: 'var(--soft)', caretColor: 'var(--accent)', minHeight: '300px' }}
        />
      </div>
    </div>
  )
}
