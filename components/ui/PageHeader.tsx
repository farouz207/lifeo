'use client'
// components/ui/PageHeader.tsx
import { ReactNode } from 'react'

interface Props {
  title: string
  subtitle?: string
  action?: ReactNode
}

export function PageHeader({ title, subtitle, action }: Props) {
  return (
    <div className="flex items-start justify-between px-5 pt-safe-top pt-6 pb-5">
      <div>
        <h1 className="font-display text-[26px] font-semibold leading-tight mb-1" style={{ color: 'var(--text)' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-[13px]" style={{ color: 'var(--muted)' }}>{subtitle}</p>
        )}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  )
}
