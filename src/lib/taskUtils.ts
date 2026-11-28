import type { Priority, Task, TaskStatus } from '../types'

export function todayISO(reference: Date = new Date()): string {
  const y = reference.getFullYear()
  const m = String(reference.getMonth() + 1).padStart(2, '0')
  const d = String(reference.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function daysUntil(dueDate: string, reference: Date = new Date()): number {
  const today = new Date(todayISO(reference))
  const due = new Date(dueDate)
  const diffMs = due.getTime() - today.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

export function isDueToday(task: Task, reference: Date = new Date()): boolean {
  return task.dueDate === todayISO(reference)
}

// Preset views behind the Dashboard's four summary cards. The Dashboard counts and the Tasks page
// list both go through matchesTaskView, so a card's number always equals the rows it opens.
export type TaskView = 'today' | 'done' | 'pending' | 'soon'

export const SOON_WINDOW_DAYS = 3

export const taskViewLabels: Record<TaskView, string> = {
  today: 'งานทั้งหมดวันนี้',
  done: 'งานวันนี้ที่เสร็จแล้ว',
  pending: 'งานวันนี้ที่ยังไม่เสร็จ',
  soon: `งานที่ใกล้ครบกำหนด (ภายใน ${SOON_WINDOW_DAYS} วัน)`,
}

export function isTaskView(value: string | null): value is TaskView {
  return value === 'today' || value === 'done' || value === 'pending' || value === 'soon'
}

export function matchesTaskView(task: Task, view: TaskView, reference: Date = new Date()): boolean {
  if (task.inInbox) return false
  switch (view) {
    case 'today':
      return isDueToday(task, reference)
    case 'done':
      return isDueToday(task, reference) && task.status === 'Done'
    case 'pending':
      return isDueToday(task, reference) && task.status !== 'Done'
    case 'soon': {
      const diff = daysUntil(task.dueDate, reference)
      return diff > 0 && diff <= SOON_WINDOW_DAYS && task.status !== 'Done'
    }
  }
}

export function dueLabel(task: Task, reference: Date = new Date()): string {
  const diff = daysUntil(task.dueDate, reference)
  if (diff < 0) return `เลยกำหนด ${task.dueTime}`
  if (diff === 0) return `วันนี้ ${task.dueTime}`
  if (diff === 1) return `พรุ่งนี้ ${task.dueTime}`
  return `อีก ${diff} วัน`
}

// Sprint 10: ตัวเลือก custom reminder lead time (นาที) ให้ผู้ใช้เลือกแทนค่า default ของ Sprint 5
export const reminderLeadTimeOptions: Array<{ value: number; label: string }> = [
  { value: 15, label: 'ก่อน 15 นาที' },
  { value: 30, label: 'ก่อน 30 นาที' },
  { value: 60, label: 'ก่อน 1 ชั่วโมง' },
  { value: 180, label: 'ก่อน 3 ชั่วโมง' },
  { value: 1440, label: 'ก่อน 1 วัน' },
  { value: 2880, label: 'ก่อน 2 วัน' },
]

export function formatLeadTime(minutes: number): string {
  if (minutes % 1440 === 0) return `ก่อน ${minutes / 1440} วัน`
  if (minutes % 60 === 0) return `ก่อน ${minutes / 60} ชั่วโมง`
  return `ก่อน ${minutes} นาที`
}

export function sortByDeadline(tasks: Task[], direction: 'asc' | 'desc' = 'asc'): Task[] {
  const sorted = [...tasks].sort((a, b) => {
    const aKey = `${a.dueDate}T${a.dueTime}`
    const bKey = `${b.dueDate}T${b.dueTime}`
    return aKey.localeCompare(bKey)
  })
  return direction === 'asc' ? sorted : sorted.reverse()
}

export interface TaskFilters {
  status: TaskStatus | 'All'
  priority: Priority | 'All'
  lifeAreaId: string | 'All'
  search: string
}

export function filterTasks(tasks: Task[], filters: TaskFilters): Task[] {
  const search = filters.search.trim().toLowerCase()
  return tasks.filter((task) => {
    if (filters.status !== 'All' && task.status !== filters.status) return false
    if (filters.priority !== 'All' && task.priority !== filters.priority) return false
    if (filters.lifeAreaId !== 'All' && task.lifeAreaId !== filters.lifeAreaId) return false
    if (search) {
      const haystack = `${task.title} ${task.description}`.toLowerCase()
      if (!haystack.includes(search)) return false
    }
    return true
  })
}

export const priorityBadge: Record<Priority, string> = {
  High: 'bg-rose-100 text-rose-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-slate-100 text-slate-600',
}

export const statusBadge: Record<TaskStatus, string> = {
  'To Do': 'bg-slate-100 text-slate-600',
  Doing: 'bg-blue-100 text-blue-700',
  Done: 'bg-emerald-100 text-emerald-700',
}
