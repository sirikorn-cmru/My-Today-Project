import { useState } from 'react'
import { Header } from '../components/Header'
import { SummaryCards } from '../components/SummaryCards'
import { TaskFormModal } from '../components/TaskFormModal'
import { matchesTaskView } from '../lib/taskUtils'
import { fabButtonClass } from '../lib/uiClasses'
import type { LifeArea, Task, TaskInput } from '../types'

interface DashboardPageProps {
  tasks: Task[]
  addTask: (input: TaskInput) => void
  unreadCount: number
  lifeAreas: LifeArea[]
}

export function DashboardPage({ tasks, addTask, unreadCount, lifeAreas }: DashboardPageProps) {
  const [quickAddOpen, setQuickAddOpen] = useState(false)

  const count = (view: Parameters<typeof matchesTaskView>[1]) => tasks.filter((t) => matchesTaskView(t, view)).length

  return (
    <main className="min-h-screen bg-slate-50 pb-24">
      <Header today={new Date()} unreadCount={unreadCount} />
      <SummaryCards total={count('today')} completed={count('done')} pending={count('pending')} dueSoon={count('soon')} />

      <button type="button" onClick={() => setQuickAddOpen(true)} className={fabButtonClass}>
        + เพิ่มงาน
      </button>

      <TaskFormModal
        open={quickAddOpen}
        lifeAreas={lifeAreas}
        onClose={() => setQuickAddOpen(false)}
        onSubmit={(input) => {
          addTask(input)
          setQuickAddOpen(false)
        }}
      />
    </main>
  )
}
