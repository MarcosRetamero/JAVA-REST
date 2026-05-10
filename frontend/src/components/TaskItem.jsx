import { useState } from 'react'
import TaskForm from './TaskForm'

/**
 * TaskItem — renders a single task card.
 * Supports inline editing, toggle complete, and delete.
 */
export default function TaskItem({ task, onUpdate, onDelete, loading }) {
  const [editing, setEditing] = useState(false)

  const handleToggle = () => {
    onUpdate(task.id, {
      title: task.title,
      description: task.description,
      completed: !task.completed,
    })
  }

  const handleEdit = (data) => {
    onUpdate(task.id, data)
    setEditing(false)
  }

  const formatDate = (iso) => {
    if (!iso) return ''
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  if (editing) {
    return (
      <div className="task-item task-item--editing">
        <TaskForm
          initialData={task}
          onSubmit={handleEdit}
          onCancel={() => setEditing(false)}
          loading={loading}
        />
      </div>
    )
  }

  return (
    <div className={`task-item${task.completed ? ' task-item--completed' : ''}`}>
      {/* Checkbox toggle */}
      <button
        id={`toggle-${task.id}`}
        className={`task-item__checkbox${task.completed ? ' task-item__checkbox--checked' : ''}`}
        onClick={handleToggle}
        title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {task.completed && '✓'}
      </button>

      {/* Content */}
      <div className="task-item__body">
        <p className="task-item__title">{task.title}</p>
        {task.description && (
          <p className="task-item__desc">{task.description}</p>
        )}
        <p className="task-item__meta">Created {formatDate(task.createdAt)}</p>
      </div>

      {/* Actions */}
      <div className="task-item__actions">
        <button
          id={`edit-${task.id}`}
          className="btn--icon"
          onClick={() => setEditing(true)}
          title="Edit task"
          aria-label="Edit task"
        >✏️</button>
        <button
          id={`delete-${task.id}`}
          className="btn--icon"
          onClick={() => onDelete(task.id)}
          title="Delete task"
          aria-label="Delete task"
          style={{ color: 'var(--danger)' }}
        >🗑️</button>
      </div>
    </div>
  )
}
