import { useState, Fragment } from 'react';
import TaskCard from './TaskCard';

const byPosition = (a, b) => (a.position ?? 0) - (b.position ?? 0);

export default function TaskList({ tasks, projects, reorderable, onEdit, onDelete, onReorder }) {
  const [draggedId, setDraggedId] = useState(null);
  const [overId, setOverId] = useState(null);
  const [collapsed, setCollapsed] = useState(() => new Set());

  if (tasks.length === 0) {
    return (
      <div className="text-center py-20 border border-slate-800">
        <p className="text-slate-600 text-xs tracking-widest uppercase">No tasks found</p>
      </div>
    );
  }

  const topLevelTasks = tasks.filter((t) => !t.parent_task_id).sort(byPosition);
  const subtasksByParent = tasks.reduce((acc, t) => {
    if (t.parent_task_id) (acc[t.parent_task_id] ||= []).push(t);
    return acc;
  }, {});
  Object.values(subtasksByParent).forEach((group) => group.sort(byPosition));

  const toggleCollapsed = (taskId) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) next.delete(taskId); else next.add(taskId);
      return next;
    });
  };

  const handleDragStart = (task) => setDraggedId(task.id);
  const handleDragOver = (e, task) => {
    if (!reorderable || draggedId == null) return;
    e.preventDefault();
    if (task.id !== overId) setOverId(task.id);
  };
  const handleDragEnd = () => {
    setDraggedId(null);
    setOverId(null);
  };
  const handleDrop = (e, targetTask) => {
    if (!reorderable || draggedId == null) return;
    e.preventDefault();
    if (draggedId === targetTask.id) { handleDragEnd(); return; }

    const fromIndex = topLevelTasks.findIndex((t) => t.id === draggedId);
    const toIndex = topLevelTasks.findIndex((t) => t.id === targetTask.id);
    const reordered = [...topLevelTasks];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);

    handleDragEnd();
    onReorder(reordered);
  };

  return (
    <div className="border border-slate-800 overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-slate-800 bg-[#0d1117]">
            <th className="w-8" aria-hidden="true" />
            {reorderable && <th className="w-8" aria-hidden="true" />}
            {['Title', 'Project', 'Description', 'Status', 'Priority', 'Due Date', 'Actions'].map((h) => (
              <th key={h} className="px-4 py-3 text-left text-xs font-bold tracking-[0.2em] uppercase text-slate-500">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {topLevelTasks.map((task) => {
            const subtasks = subtasksByParent[task.id] || [];
            const isCollapsed = collapsed.has(task.id);
            return (
              <Fragment key={task.id}>
                <TaskCard
                  task={task}
                  projects={projects}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  reorderable={reorderable}
                  isDragging={draggedId === task.id}
                  isDragOver={reorderable && overId === task.id && draggedId !== task.id}
                  onDragStart={() => handleDragStart(task)}
                  onDragOver={(e) => handleDragOver(e, task)}
                  onDrop={(e) => handleDrop(e, task)}
                  onDragEnd={handleDragEnd}
                  subtaskCount={subtasks.length}
                  isCollapsed={isCollapsed}
                  onToggleCollapse={() => toggleCollapsed(task.id)}
                />
                {!isCollapsed && subtasks.map((subtask) => (
                  <TaskCard
                    key={subtask.id}
                    task={subtask}
                    projects={projects}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    isSubtask
                  />
                ))}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
