import type { DayItem } from '../types'
import { formatDayHeader } from '../lib/calendarUtils'
import { cardClass, emptyStateClass } from '../lib/uiClasses'

interface DayAgendaProps {
  date: string
  items: DayItem[]
  showDateHeader?: boolean
  onSelectDate?: (date: string) => void
  onViewEventDetail?: (id: string) => void
  onEditEvent?: (id: string) => void
  onDeleteEvent?: (id: string) => void
}

const actionClass =
  'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'

export function DayAgenda({
  date,
  items,
  showDateHeader,
  onSelectDate,
  onViewEventDetail,
  onEditEvent,
  onDeleteEvent,
}: DayAgendaProps) {
  const header = formatDayHeader(date)
  return (
    <div>
      {showDateHeader &&
        (onSelectDate ? (
          <button
            type="button"
            onClick={() => onSelectDate(date)}
            className="rounded text-sm font-semibold text-slate-700 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {header} <span aria-hidden>›</span>
          </button>
        ) : (
          <h3 className="text-sm font-semibold text-slate-700">{header}</h3>
        ))}
      <ul className={`space-y-2 ${showDateHeader ? 'mt-2' : ''}`}>
        {items.map((item) => {
          const editable = item.kind === 'event' && Boolean(onEditEvent)
          return (
            <li
              key={`${item.kind}-${item.id}`}
              className={`${cardClass} flex flex-wrap items-center gap-x-3 gap-y-1 p-3 transition-shadow hover:shadow-md`}
            >
              {/* The whole row opens the editor for events — the old 12px "แก้ไข" text link was easy to miss and hard to hit. */}
              {editable ? (
                <button
                  type="button"
                  onClick={() => onEditEvent?.(item.id)}
                  aria-label={`แก้ไขกิจกรรม ${item.title}`}
                  className="flex min-w-0 flex-1 basis-48 items-center gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <span className="w-20 shrink-0 text-sm font-semibold text-blue-600">{item.timeLabel}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-slate-900">{item.title}</span>
                    <span className="block text-xs text-slate-500">{item.subLabel}</span>
                  </span>
                </button>
              ) : (
                <div className="flex min-w-0 flex-1 basis-48 items-center gap-3">
                  <span className="w-20 shrink-0 text-sm font-semibold text-blue-600">{item.timeLabel}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500">{item.subLabel}</p>
                  </div>
                </div>
              )}
              {item.kind === 'task' ? (
                <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                  Task
                </span>
              ) : (
                (onViewEventDetail || onEditEvent || onDeleteEvent) && (
                  <div className="flex shrink-0 gap-1">
                    {onEditEvent && (
                      <button
                        type="button"
                        onClick={() => onEditEvent(item.id)}
                        className={`${actionClass} bg-blue-50 text-blue-700 hover:bg-blue-100`}
                      >
                        แก้ไข
                      </button>
                    )}
                    {onViewEventDetail && (
                      <button
                        type="button"
                        onClick={() => onViewEventDetail(item.id)}
                        className={`${actionClass} text-slate-600 hover:bg-slate-100`}
                      >
                        รายละเอียด
                      </button>
                    )}
                    {onDeleteEvent && (
                      <button
                        type="button"
                        onClick={() => onDeleteEvent(item.id)}
                        className={`${actionClass} text-rose-600 hover:bg-rose-50`}
                      >
                        ลบ
                      </button>
                    )}
                  </div>
                )
              )}
            </li>
          )
        })}
        {items.length === 0 && <li className={emptyStateClass}>ไม่มีรายการในวันนี้</li>}
      </ul>
    </div>
  )
}
