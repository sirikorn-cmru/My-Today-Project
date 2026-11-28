import { inputClass } from '../lib/uiClasses'

interface TimeInput24Props {
  id: string
  value: string
  onChange: (value: string) => void
}

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'))

// Native <input type="time"> shows AM/PM or 24h depending on the OS locale and can't be forced,
// so the time is picked with two selects and stored as "HH:MM" (same format the app already uses).
export function TimeInput24({ id, value, onChange }: TimeInput24Props) {
  const [hh = '', mm = ''] = value ? value.split(':') : []

  function update(nextHour: string, nextMinute: string) {
    if (!nextHour && !nextMinute) return onChange('')
    onChange(`${nextHour || '00'}:${nextMinute || '00'}`)
  }

  return (
    <div className="flex items-center gap-1">
      <select
        id={id}
        aria-label="ชั่วโมง"
        value={hh}
        onChange={(e) => update(e.target.value, mm)}
        className={inputClass}
      >
        <option value="">--</option>
        {hours.map((h) => (
          <option key={h} value={h}>
            {h}
          </option>
        ))}
      </select>
      <span aria-hidden className="text-slate-500">
        :
      </span>
      <select aria-label="นาที" value={mm} onChange={(e) => update(hh, e.target.value)} className={inputClass}>
        <option value="">--</option>
        {minutes.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
    </div>
  )
}
