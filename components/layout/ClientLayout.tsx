'use client'
// components/layout/ClientLayout.tsx
import { useEffect } from 'react'
import { useStore } from '@/store/useStore'
import { BottomNav } from './BottomNav'

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const themeId   = useStore((s) => s.settings.themeId)
  const focusMode = useStore((s) => s.settings.focusMode)

  // Apply theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId)
  }, [themeId])

  return (
    <div className="ambient relative flex flex-col h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
      {/* Focus mode overlay */}
      {focusMode && (
        <div className="fixed inset-0 bg-black/40 z-10 pointer-events-none" />
      )}

      {/* Main content */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin z-20 pb-nav">
        {children}
      </main>

      {/* Bottom navigation */}
      <div className="z-30 flex-shrink-0">
        <BottomNav />
      </div>
    </div>
  )
}
