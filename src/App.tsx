import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Task } from './types/task'
import './App.css'

interface TaskFormProps {
  task?: Task
  onSave: (title: string) => void
  onCancel?: () => void
}

function TaskForm({ task, onSave, onCancel }: TaskFormProps) {
  const inputId = useId()
  const errorId = useId()
  const [title, setTitle] = useState(task?.title ?? '')
  const [hasError, setHasError] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      setHasError(true)
      return
    }

    onSave(trimmedTitle)
    setTitle('')
    setHasError(false)
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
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
      <button type="submit">{task ? 'Salvar' : 'Adicionar tarefa'}</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancelar</button>}
    </form>
  )
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const nextTaskId = useRef(1)
  const [editingId, setEditingId] = useState<string | null>(null)

  function addTask(title: string) {
    const task: Task = {
      id: String(nextTaskId.current++),
      title,
      status: 'pending',
      priority: 'medium',
    }
    setTasks((current) => [...current, task])
  }

  function editTask(id: string, title: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, title } : task))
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
      <h1>Lista de tarefas</h1>
      <TaskForm onSave={addTask} />
      {tasks.length === 0 ? (
        <p>Nenhuma tarefa cadastrada.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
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
                  onSave={(title) => editTask(task.id, title)}
                  onCancel={() => setEditingId(null)}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
