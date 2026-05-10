import { useState } from 'react'

/**
 * TaskForm — handles both CREATE and EDIT modes.
 * Receives an optional `initialData` for edit mode, and callbacks for submit/cancel.
 */
export default function TaskForm({ initialData, onSubmit, onCancel, loading }) {
  const [title, setTitle]       = useState(initialData?.title       ?? '')
  const [description, setDesc]  = useState(initialData?.description ?? '')
  const [completed, setCompleted] = useState(initialData?.completed ?? false)

  const isEdit = Boolean(initialData)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onSubmit({ title: title.trim(), description: description.trim(), completed })
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <p className="form-card__title">
        {isEdit ? '✏️ Edit Task' : '＋ New Task'}
      </p>

      <div className="form-row">
        <input
          id={isEdit ? 'edit-title' : 'new-title'}
          className="input"
          type="text"
          placeholder="Task title *"
          value={title}
          onChange={e => setTitle(e.target.value)}
          maxLength={150}
          required
          autoFocus={!isEdit}
        />

        <textarea
          id={isEdit ? 'edit-description' : 'new-description'}
          className="textarea"
          placeholder="Description (optional)"
          value={description}
          onChange={e => setDesc(e.target.value)}
          maxLength={500}
          rows={2}
        />

        {isEdit && (
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={completed}
              onChange={e => setCompleted(e.target.checked)}
              style={{ width: 16, height: 16, accentColor: 'var(--accent)' }}
            />
            Mark as completed
          </label>
        )}
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn--primary" disabled={loading || !title.trim()}>
          {loading ? '...' : isEdit ? 'Save Changes' : 'Add Task'}
        </button>
      </div>
    </form>
  )
}
