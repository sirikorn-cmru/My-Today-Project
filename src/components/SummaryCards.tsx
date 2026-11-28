import { Link } from 'react-router-dom'
import type { TaskView } from '../lib/taskUtils'
import { cardClass } from '../lib/uiClasses'

interface SummaryCardsProps {
  total: number
  completed: number
  pending: number
  dueSoon: number
}

const cards = (props: SummaryCardsProps): Array<{ label: string; value: number; accent: string; view: TaskView }> => [
  { label: 'งานทั้งหมดวันนี้', value: props.total, accent: 'text-slate-900', view: 'today' },
  { label: 'เสร็จแล้ว', value: props.completed, accent: 'text-emerald-600', view: 'done' },
  { label: 'ยังไม่เสร็จ', value: props.pending, accent: 'text-amber-600', view: 'pending' },
  { label: 'ใกล้ครบกำหนด', value: props.dueSoon, accent: 'text-rose-600', view: 'soon' },
]

export function SummaryCards(props: SummaryCardsProps) {
  return (
    <section className="grid grid-cols-2 gap-3 px-4 py-4 sm:grid-cols-4 sm:px-6">
      {cards(props).map((card) => (
        <Link
          key={card.label}
          to={`/tasks?view=${card.view}`}
          aria-label={`${card.label} ${card.value} รายการ — ดูรายการ`}
          className={`${cardClass} block transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
        >
          <p className={`text-2xl font-bold ${card.accent}`}>{card.value}</p>
          <p className="mt-1 flex items-center justify-between text-xs text-slate-500">
            {card.label}
            <span aria-hidden className="text-slate-400">
              ›
            </span>
          </p>
        </Link>
      ))}
    </section>
  )
}
