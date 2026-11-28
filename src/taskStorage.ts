import type { Task } from './types/task'

const storageKey = 'todo-list.tasks'

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false

  const task = value as Partial<Task>
  return (
    typeof task.id === 'string' && task.id.trim().length > 0 &&
    typeof task.title === 'string' && task.title.trim().length > 0 &&
    (task.status === 'pending' || task.status === 'completed') &&
    (task.priority === 'low' || task.priority === 'medium' || task.priority === 'high')
  )
}

export function loadTasks(): Task[] {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === null) return []

    const tasks: unknown = JSON.parse(saved)
    if (!Array.isArray(tasks)) return []

    const seenIds = new Set<string>()
    return tasks.filter((task): task is Task => {
      if (!isTask(task) || seenIds.has(task.id)) return false
      seenIds.add(task.id)
      return true
    })
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks))
  } catch {
    // Keep the current session usable if browser storage is unavailable.
  }
}
