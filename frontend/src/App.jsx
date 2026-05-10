import { useState, useEffect, useCallback } from 'react'
import { taskApi } from './api/taskApi'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

// ── Toast component ───────────────────────────────────────────────────────────
function Toast({ toast }) {
  if (!toast) return null
  return (
    <div className={`toast toast--${toast.type}`}>
      <span>{toast.type === 'success' ? '✅' : '❌'}</span>
      {toast.message}
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [tasks,   setTasks]   = useState([])
  const [filter,  setFilter]  = useState('all')
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)
  const [toast,   setToast]   = useState(null)

  // ── Toast helper ────────────────────────────────────────────────────────────
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }, [])

  // ── Fetch all tasks ─────────────────────────────────────────────────────────
  const loadTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await taskApi.getAll()
      setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadTasks() }, [loadTasks])

  // ── Create task ─────────────────────────────────────────────────────────────
  const handleCreate = async (data) => {
    setLoading(true)
    try {
      const created = await taskApi.create(data)
      setTasks(prev => [created, ...prev])
      showToast('Task created!')
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  // ── Update task ─────────────────────────────────────────────────────────────
  const handleUpdate = async (id, data) => {
    setLoading(true)
    try {
      const updated = await taskApi.update(id, data)
      setTasks(prev => prev.map(t => t.id === id ? updated : t))
      showToast('Task updated!')
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  // ── Delete task ─────────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return
    setLoading(true)
    try {
      await taskApi.remove(id)
      setTasks(prev => prev.filter(t => t.id !== id))
      showToast('Task deleted.')
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  // ── Stats ───────────────────────────────────────────────────────────────────
  const total     = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const pending   = total - completed

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <div className="header__badge">⚡ Spring Boot + React</div>
        <h1 className="header__title">Task Manager</h1>
        <p className="header__subtitle">
          Clean REST API demo — layered architecture, SOLID principles
        </p>
      </header>

      {/* Stats */}
      <div className="stats">
        <div className="stat-chip">📋 Total <span>{total}</span></div>
        <div className="stat-chip">⏳ Pending <span>{pending}</span></div>
        <div className="stat-chip">✅ Completed <span>{completed}</span></div>
      </div>

      {/* Create form */}
      <TaskForm onSubmit={handleCreate} loading={loading} />

      {/* Error state */}
      {error && (
        <div className="state-message state-message--error">
          <p>❌ {error}</p>
          <button
            id="retry-btn"
            className="btn btn--ghost"
            style={{ marginTop: '1rem' }}
            onClick={loadTasks}
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading state */}
      {loading && tasks.length === 0 && (
        <div className="state-message">
          <div className="spinner" />
          <p>Loading tasks…</p>
        </div>
      )}

      {/* Task list */}
      {!error && (
        <TaskList
          tasks={tasks}
          filter={filter}
          onFilterChange={setFilter}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          loading={loading}
        />
      )}

      {/* Toast */}
      <Toast toast={toast} />
    </div>
  )
}
