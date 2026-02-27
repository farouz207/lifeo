'use client'
// app/stats/page.tsx
import { useStore, CATEGORY_EMOJI, Category } from '@/store/useStore'
import { PageHeader } from '@/components/ui/PageHeader'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip,
  PieChart, Pie, Cell, Legend
} from 'recharts'

const PIE_COLORS = ['#C9A96E','#7EB8F7','#6FCF97','#B8A8F0','#F07070','#E87AAE']

export default function StatsPage() {
  const getStats = useStore((s) => s.getStats)
  const tasks    = useStore((s) => s.tasks)
  const { completionRate, last7Days, categoryDist, streak, bestDay } = getStats()

  const barData = last7Days.map((d) => ({
    day: format(d.date, 'EEE', { locale: fr }).slice(0, 3),
    total: d.total,
    done:  d.done,
  }))

  const pieData = Object.entries(categoryDist).map(([cat, count]) => ({
    name: `${CATEGORY_EMOJI[cat as Category]} ${cat}`,
    value: count ?? 0,
  }))

  const todayDone    = useStore((s) => s.getTodayTasks)().filter((t) => t.isDone).length
  const totalAllTime = tasks.filter((t) => t.isDone).length

  return (
    <div className="page-enter">
      <PageHeader title="Statistiques" subtitle="Tes performances au fil du temps" />

      {/* ── KPI row ── */}
      <div className="grid grid-cols-3 gap-3 px-5 mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
        <KpiCard emoji="🎯" value={`${Math.round(completionRate * 100)}%`} label="Taux global" color="var(--accent)" />
        <KpiCard emoji="⭐" value={bestDay} label="Meilleur jour" color="#6FCF97" />
        <KpiCard emoji="✅" value={String(todayDone)} label="Aujourd'hui" color="#7EB8F7" />
      </div>

      {/* ── Bar chart ── */}
      <SectionLabel text="Activité — 7 derniers jours" delay={0.2} />
      <div className="mx-5 card p-4 mb-5 animate-fade-up" style={{ animationDelay: '0.25s' }}>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={barData} barSize={18} barGap={2}>
            <XAxis dataKey="day" tick={{ fill: 'var(--muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip
              contentStyle={{ background: 'var(--s2)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '12px', color: 'var(--text)' }}
              labelStyle={{ color: 'var(--accent)', fontWeight: '600' }}
              formatter={(v: number, name: string) => [v, name === 'done' ? '✅ Faites' : '📋 Total']}
            />
            <Bar dataKey="total" fill="var(--s3)" radius={[6,6,0,0]} />
            <Bar dataKey="done"  fill="var(--accent)" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Pie chart ── */}
      {pieData.length > 0 && (
        <>
          <SectionLabel text="Répartition par catégorie" delay={0.35} />
          <div className="mx-5 card p-4 mb-5 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={40} outerRadius={68} paddingAngle={3}>
                  {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'var(--s2)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '11px', color: 'var(--text)' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', color: 'var(--soft)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* ── Streak card ── */}
      <div className="mx-5 mb-5 animate-fade-up" style={{ animationDelay: '0.45s' }}>
        <div
          className="card p-4 flex items-center gap-4"
          style={{ background: 'linear-gradient(135deg, var(--accent-d), var(--s1))', borderColor: 'color-mix(in srgb, var(--accent) 20%, transparent)' }}
        >
          <span className="text-4xl">{streak > 0 ? '🔥' : '💤'}</span>
          <div>
            <p className="font-display text-base font-semibold" style={{ color: 'var(--text)' }}>
              {streak > 0 ? `Streak de ${streak} jour${streak > 1 ? 's' : ''} !` : 'Pas encore de streak'}
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
              {streak > 0 ? 'Continue comme ça, tu es en feu !' : 'Complète toutes tes tâches pour démarrer'}
            </p>
          </div>
        </div>
      </div>

      {/* ── Total counter ── */}
      <div className="mx-5 mb-5">
        <div className="card p-4 flex justify-between items-center">
          <div>
            <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color: 'var(--muted)' }}>Tâches complétées</p>
            <p className="font-display text-2xl font-bold" style={{ color: 'var(--accent)' }}>{totalAllTime}</p>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>depuis le début</p>
          </div>
          <span className="text-4xl">🏆</span>
        </div>
      </div>
    </div>
  )
}

function KpiCard({ emoji, value, label, color }: { emoji: string; value: string; label: string; color: string }) {
  return (
    <div className="card p-3" style={{ borderColor: `${color}30` }}>
      <span className="text-lg block mb-2">{emoji}</span>
      <p className="font-display text-xl font-bold mb-0.5" style={{ color }}>{value}</p>
      <p className="text-[10px] leading-tight" style={{ color: 'var(--muted)' }}>{label}</p>
    </div>
  )
}

function SectionLabel({ text, delay }: { text: string; delay: number }) {
  return (
    <p className="px-5 mb-2 text-[11px] uppercase tracking-widest font-medium animate-fade-in" style={{ color: 'var(--muted)', animationDelay: `${delay}s` }}>
      {text}
    </p>
  )
}
