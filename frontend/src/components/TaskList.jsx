import TaskItem from './TaskItem'

const FILTERS = [
  { label: 'All',       value: 'all' },
  { label: 'Pending',   value: 'pending' },
  { label: 'Completed', value: 'completed' },
]

export default function TaskList({ tasks, filter, onFilterChange, onUpdate, onDelete, loading }) {
  const filtered = tasks.filter(t => {
    if (filter === 'pending')   return !t.completed
    if (filter === 'completed') return  t.completed
    return true
  })

  return (
    <div>
      {/* Filter pills */}
      <div className="filters">
        {FILTERS.map(f => (
          <button
            key={f.value}
            id={`filter-${f.value}`}
            className={`filter-btn${filter === f.value ? ' filter-btn--active' : ''}`}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
            <span style={{ marginLeft: 4, opacity: 0.6, fontSize: '0.72rem' }}>
              ({f.value === 'all' ? tasks.length
                : f.value === 'pending'   ? tasks.filter(t => !t.completed).length
                : tasks.filter(t =>  t.completed).length})
            </span>
          </button>
        ))}
      </div>

      {/* Task cards */}
      <div className="task-list">
        {filtered.length === 0 ? (
          <div className="task-list__empty">
            <div className="empty-icon">
              {filter === 'completed' ? '🎉' : filter === 'pending' ? '✅' : '📝'}
            </div>
            <p>
              {filter === 'completed' ? 'No completed tasks yet.'
               : filter === 'pending' ? 'No pending tasks. All done!'
               : 'No tasks yet. Add one above!'}
            </p>
          </div>
        ) : (
          filtered.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onUpdate={onUpdate}
              onDelete={onDelete}
              loading={loading}
            />
          ))
        )}
      </div>
    </div>
  )
}
