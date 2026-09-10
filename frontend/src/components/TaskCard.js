const statusConfig = {
  not_started: { label: 'Not Started', color: '#cbd5e1', border: '#475569', background: 'rgba(51, 65, 85, 0.45)' },
  pending:     { label: 'Pending',     color: '#facc15', border: '#854d0e', background: 'rgba(113, 63, 18, 0.3)' },
  in_progress: { label: 'In Progress', color: '#60a5fa', border: '#1e40af', background: 'rgba(30, 58, 138, 0.3)' },
  completed:   { label: 'Completed',   color: '#4ade80', border: '#166534', background: 'rgba(20, 83, 45, 0.3)' },
};

const priorityConfig = {
  low:    { label: 'Low',    color: '#4ade80', count: 1 },
  medium: { label: 'Medium', color: '#facc15', count: 2 },
  high:   { label: 'High',   color: '#f87171', count: 3 },
};

export default function TaskCard({
  task, projects, onEdit, onDelete,
  reorderable, isDragging, isDragOver, onDragStart, onDragOver, onDrop, onDragEnd,
  isSubtask, subtaskCount, isCollapsed, onToggleCollapse,
}) {
  const status = statusConfig[task.status] || statusConfig.pending;
  const priority = priorityConfig[task.priority] || priorityConfig.low;
  const project = (projects || []).find((p) => String(p.id) === String(task.project_id));

  return (
    <tr
      className={`border-b border-slate-800 hover:bg-slate-800/40 transition-colors group ${isSubtask ? 'bg-black/20' : ''}`}
      draggable={reorderable && !isSubtask}
      onDragStart={!isSubtask ? onDragStart : undefined}
      onDragOver={!isSubtask ? onDragOver : undefined}
      onDrop={!isSubtask ? onDrop : undefined}
      onDragEnd={!isSubtask ? onDragEnd : undefined}
      style={{
        opacity: isDragging ? 0.4 : 1,
        boxShadow: isDragOver ? 'inset 0 2px 0 0 #60a5fa' : 'none',
      }}
    >
      <td className="px-2 py-3 text-center" style={{ width: '32px' }}>
        {!isSubtask && subtaskCount > 0 && (
          <button
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'Expand subtasks' : 'Collapse subtasks'}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#60a5fa',
              cursor: 'pointer',
              fontSize: '11px',
              padding: 0,
            }}
          >
            {isCollapsed ? '▸' : '▾'}
          </button>
        )}
      </td>
      {reorderable && (
        <td className="px-2 py-3 text-slate-600" style={{ cursor: isSubtask ? 'default' : 'grab', textAlign: 'center' }} title={isSubtask ? undefined : 'Drag to reorder'}>
          {isSubtask ? '' : '⠿'}
        </td>
      )}
      <td className="px-4 py-3 font-medium text-slate-100" style={isSubtask ? { paddingLeft: '32px', fontWeight: 400, color: '#94a3b8' } : undefined}>
        {isSubtask && <span style={{ color: '#475569', marginRight: '6px' }}>↳</span>}
        {task.title}
        {!isSubtask && subtaskCount > 0 && (
          <span style={{ marginLeft: '8px', fontSize: '11px', color: '#475569' }}>
            ({subtaskCount} subtask{subtaskCount === 1 ? '' : 's'})
          </span>
        )}
      </td>
      <td className="px-4 py-3 text-sm text-slate-400">{project?.name || '—'}</td>
      <td className="px-4 py-3 text-sm text-slate-400 max-w-xs truncate">{task.description}</td>
      <td className="px-4 py-3">
        <span style={{
          display: 'inline-block',
          padding: '4px 8px',
          color: status.color,
          backgroundColor: status.background,
          border: `1px solid ${status.border}`,
          fontSize: '12px',
          fontWeight: 600,
        }}>
          {status.label}
        </span>
      </td>
      <td style={{ padding: '12px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: i <= priority.count ? priority.color : 'rgba(255,255,255,0.1)',
              border: `1px solid ${i <= priority.count ? priority.color : 'rgba(255,255,255,0.15)'}`,
              boxShadow: i <= priority.count ? `0 0 6px ${priority.color}` : 'none',
            }} />
          ))}
        </div>
      </td>
      <td className="px-4 py-3 text-sm text-slate-500 font-mono">{task.due_date || '—'}</td>
      <td style={{ padding: '12px 16px' }}>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={() => onEdit(task)}
          style={{
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#60a5fa',
            background: 'transparent',
            border: '1px solid rgba(96,165,250,0.3)',
            cursor: 'pointer',
            padding: '4px 10px',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.target.style.backgroundColor = 'rgba(96,165,250,0.1)'; e.target.style.borderColor = '#60a5fa'; }}
          onMouseLeave={e => { e.target.style.backgroundColor = 'transparent'; e.target.style.borderColor = 'rgba(96,165,250,0.3)'; }}
          >
          Edit
        </button>
        <button onClick={() => onDelete(task.id)}
          style={{
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#f87171',
            background: 'transparent',
            border: '1px solid rgba(248,113,113,0.3)',
            cursor: 'pointer',
            padding: '4px 10px',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.target.style.backgroundColor = 'rgba(248,113,113,0.1)'; e.target.style.borderColor = '#f87171'; }}
          onMouseLeave={e => { e.target.style.backgroundColor = 'transparent'; e.target.style.borderColor = 'rgba(248,113,113,0.3)'; }}
          >
          Delete
        </button>
      </div>
      </td>
    </tr>
  );
}
