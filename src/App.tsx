import { useEffect, useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { loadTasks, saveTasks } from './taskStorage'
import type { Task, TaskPriority, TaskStatus } from './types/task'
import './App.css'

const priorityLabels: Record<TaskPriority, string> = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
}

type StatusFilter = 'all' | TaskStatus

interface TaskFormProps {
  task?: Task
  onSave: (title: string, priority: TaskPriority) => void
  onCancel?: () => void
}

function TaskForm({ task, onSave, onCancel }: TaskFormProps) {
  const inputId = useId()
  const errorId = useId()
  const priorityId = useId()
  const [title, setTitle] = useState(task?.title ?? '')
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'medium')
  const [hasError, setHasError] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      setHasError(true)
      return
    }

    onSave(trimmedTitle, priority)
    setTitle('')
    setPriority('medium')
    setHasError(false)
  }

  return (
    <form className={task ? 'task-form task-form-edit' : 'task-form'} onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor={inputId}>{task ? 'Editar título' : 'Título da nova tarefa'}</label>
        <input
          id={inputId}
          value={title}
          onChange={(event) => {
            setTitle(event.target.value)
            if (event.target.value.trim()) setHasError(false)
          }}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
        />
        {hasError && <p id={errorId} className="error" role="alert">Informe um título para a tarefa.</p>}
      </div>
      <div className="field">
        <label htmlFor={priorityId}>Prioridade</label>
        <select
          id={priorityId}
          value={priority}
          onChange={(event) => setPriority(event.target.value as TaskPriority)}
        >
          {Object.entries(priorityLabels).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>
      <button type="submit">{task ? 'Salvar' : 'Adicionar tarefa'}</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancelar</button>}
    </form>
  )
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const nextTaskId = useRef(1)
  const [editingId, setEditingId] = useState<string | null>(null)

  const [filter, setFilter] = useState<StatusFilter>('all')
  const filterId = useId()
  const visibleTasks = filter === 'all' ? tasks : tasks.filter((task) => task.status === filter)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  function addTask(title: string, priority: TaskPriority) {
    let id = String(nextTaskId.current++)
    const existingIds = new Set(tasks.map((task) => task.id))
    while (existingIds.has(id)) {
      id = String(nextTaskId.current++)
    }

    const task: Task = {
      id,
      title,
      status: 'pending',
      priority,
    }
    setTasks((current) => [...current, task])
  }

  function editTask(id: string, title: string, priority: TaskPriority) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, title, priority } : task))
    setEditingId(null)
  }

  function toggleTask(id: string) {
    setTasks((current) => current.map((task) => {
      if (task.id !== id) return task
      return { ...task, status: task.status === 'completed' ? 'pending' : 'completed' }
    }))
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id))
    if (editingId === id) setEditingId(null)
  }

  return (
    <main>
      <header className="page-header">
        <h1>Lista de tarefas</h1>
      </header>
      <section className="create-panel" aria-labelledby="create-heading">
        <h2 id="create-heading">Nova tarefa</h2>
        <TaskForm onSave={addTask} />
      </section>
      <section className="tasks-panel" aria-labelledby="tasks-heading">
        <div className="tasks-header">
          <h2 id="tasks-heading">Minhas tarefas</h2>
          <div className="task-filter">
            <label htmlFor={filterId}>Filtrar por status</label>
            <select
              id={filterId}
              value={filter}
              onChange={(event) => setFilter(event.target.value as StatusFilter)}
            >
              <option value="all">Todas</option>
              <option value="pending">Pendentes</option>
              <option value="completed">Concluídas</option>
            </select>
          </div>
        </div>
        {visibleTasks.length === 0 ? (
          <p className="empty-state" role="status">
            {tasks.length === 0 ? 'Nenhuma tarefa cadastrada.' : 'Nenhuma tarefa para este filtro.'}
          </p>
        ) : (
          <ul className="task-list">
            {visibleTasks.map((task) => (
              <li key={task.id}>
                <div className="task-row">
                  <label className="task-label">
                    <input
                      type="checkbox"
                      checked={task.status === 'completed'}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span>{task.title}</span>
                  </label>
                  <div className="task-details">
                    <span className={`badge status-${task.status}`}>
                      {task.status === 'completed' ? 'Concluída' : 'Pendente'}
                    </span>
                    <span className={`badge priority-${task.priority}`}>
                      Prioridade {priorityLabels[task.priority].toLowerCase()}
                    </span>
                  </div>
                  <div className="task-actions">
                    <button
                      type="button"
                      aria-label={`Editar tarefa: ${task.title}`}
                      onClick={() => setEditingId(task.id)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="delete-button"
                      aria-label={`Excluir tarefa: ${task.title}`}
                      onClick={() => deleteTask(task.id)}
                    >
                      Excluir
                    </button>
                  </div>
                </div>
                {editingId === task.id && (
                  <TaskForm
                    task={task}
                    onSave={(title, priority) => editTask(task.id, title, priority)}
                    onCancel={() => setEditingId(null)}
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
