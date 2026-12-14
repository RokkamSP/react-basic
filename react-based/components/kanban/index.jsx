import { useEffect, useReducer, useRef, useState } from 'react'
import './style.css'

const storageKey = 'react-interview-kanban-v1'
const columns = [
  { id: 'todo', label: 'To do' },
  { id: 'doing', label: 'In progress' },
  { id: 'done', label: 'Done' },
]

function readTasks() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(stored) ? stored : []
  } catch {
    return []
  }
}

function createInitialState() {
  return { tasks: readTasks(), past: [], future: [] }
}

function boardReducer(state, action) {
  if (action.type === 'commit') {
    return {
      tasks: action.tasks,
      past: [...state.past, state.tasks].slice(-30),
      future: [],
    }
  }

  if (action.type === 'undo' && state.past.length) {
    return {
      tasks: state.past.at(-1),
      past: state.past.slice(0, -1),
      future: [state.tasks, ...state.future],
    }
  }

  if (action.type === 'redo' && state.future.length) {
    return {
      tasks: state.future[0],
      past: [...state.past, state.tasks],
      future: state.future.slice(1),
    }
  }

  return state
}

function moveTask(tasks, taskId, status, targetId) {
  const task = tasks.find((item) => item.id === taskId)
  if (!task) return tasks

  const moving = { ...task, status }
  const remaining = tasks.filter((item) => item.id !== taskId)

  if (targetId) {
    const targetIndex = remaining.findIndex((item) => item.id === targetId)
    if (targetIndex !== -1) {
      remaining.splice(targetIndex, 0, moving)
      return remaining
    }
  }

  return [...remaining, moving]
}

function Kanban() {
  const [board, dispatch] = useReducer(boardReducer, undefined, createInitialState)
  const [newTask, setNewTask] = useState('')
  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')
  const draggedTaskId = useRef(null)

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(board.tasks))
  }, [board.tasks])

  function commit(tasks) {
    dispatch({ type: 'commit', tasks })
  }

  function addTask(event) {
    event.preventDefault()
    const title = newTask.trim()
    if (!title) return

    commit([
      ...board.tasks,
      { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, title, status: 'todo' },
    ])
    setNewTask('')
  }

  function visible(task) {
    if (filter === 'open') return task.status !== 'done'
    if (filter === 'done') return task.status === 'done'
    return true
  }

  function dropTask(event, status, targetId) {
    event.preventDefault()
    event.stopPropagation()
    const draggedId = draggedTaskId.current || event.dataTransfer.getData('text/plain')
    if (!draggedId || draggedId === targetId) return
    commit(moveTask(board.tasks, draggedId, status, targetId))
    draggedTaskId.current = null
  }

  function saveEdit(event, taskId) {
    event.preventDefault()
    const title = editValue.trim()
    if (title) commit(board.tasks.map((task) => (task.id === taskId ? { ...task, title } : task)))
    setEditingId(null)
  }

  return (
    <div className="kanban-demo">
      <div className="kanban-toolbar">
        <form className="task-form" onSubmit={addTask}>
          <label className="visually-hidden" htmlFor="new-task">New task</label>
          <input id="new-task" value={newTask} onChange={(event) => setNewTask(event.target.value)} placeholder="Add a task" />
          <button type="submit" disabled={!newTask.trim()}>Add task</button>
        </form>
        <div className="board-tools">
          <label className="visually-hidden" htmlFor="task-filter">Filter tasks</label>
          <select id="task-filter" value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="all">All tasks</option>
            <option value="open">Open tasks</option>
            <option value="done">Completed</option>
          </select>
          <button type="button" title="Undo" aria-label="Undo" disabled={!board.past.length} onClick={() => dispatch({ type: 'undo' })}>↶</button>
          <button type="button" title="Redo" aria-label="Redo" disabled={!board.future.length} onClick={() => dispatch({ type: 'redo' })}>↷</button>
        </div>
      </div>

      <div className="kanban-columns">
        {columns.map((column) => {
          const tasks = board.tasks.filter((task) => task.status === column.id && visible(task))

          return (
            <section
              key={column.id}
              className={`kanban-column column-${column.id}`}
              aria-labelledby={`column-${column.id}`}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => dropTask(event, column.id)}
            >
              <header className="kanban-column-header">
                <h3 id={`column-${column.id}`}>{column.label}</h3>
                <span>{tasks.length}</span>
              </header>
              <div className="task-list">
                {tasks.map((task) => (
                  <article
                    className="task-card"
                    key={task.id}
                    draggable={editingId !== task.id}
                    onDragStart={(event) => {
                      draggedTaskId.current = task.id
                      event.dataTransfer.setData('text/plain', task.id)
                      event.dataTransfer.effectAllowed = 'move'
                    }}
                    onDragEnd={() => { draggedTaskId.current = null }}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => dropTask(event, column.id, task.id)}
                  >
                    {editingId === task.id ? (
                      <form className="edit-task-form" onSubmit={(event) => saveEdit(event, task.id)}>
                        <label className="visually-hidden" htmlFor={`edit-${task.id}`}>Edit task</label>
                        <input id={`edit-${task.id}`} autoFocus value={editValue} onChange={(event) => setEditValue(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') setEditingId(null) }} />
                        <button type="submit" aria-label="Save task">Save</button>
                      </form>
                    ) : (
                      <>
                        <p>{task.title}</p>
                        <div className="task-actions">
                          <button type="button" aria-label={`Edit ${task.title}`} onClick={() => { setEditingId(task.id); setEditValue(task.title) }}>Edit</button>
                          <button type="button" aria-label={`Delete ${task.title}`} onClick={() => commit(board.tasks.filter((item) => item.id !== task.id))}>Delete</button>
                        </div>
                      </>
                    )}
                  </article>
                ))}
                {!tasks.length && <p className="empty-column">Drop tasks here</p>}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export default Kanban