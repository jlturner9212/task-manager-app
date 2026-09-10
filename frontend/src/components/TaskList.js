import { useState } from 'react';
import TaskCard from './TaskCard';

export default function TaskList({ tasks, projects, reorderable, onEdit, onDelete, onReorder }) {
  const [draggedId, setDraggedId] = useState(null);
  const [overId, setOverId] = useState(null);

  if (tasks.length === 0) {
    return (
      <div className="text-center py-20 border border-slate-800">
        <p className="text-slate-600 text-xs tracking-widest uppercase">No tasks found</p>
      </div>
    );
  }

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

    const fromIndex = tasks.findIndex((t) => t.id === draggedId);
    const toIndex = tasks.findIndex((t) => t.id === targetTask.id);
    const reordered = [...tasks];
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
            {reorderable && <th className="w-8" aria-hidden="true" />}
            {['Title', 'Project', 'Description', 'Status', 'Priority', 'Due Date', 'Actions'].map((h) => (
              <th key={h} className="px-4 py-3 text-left text-xs font-bold tracking-[0.2em] uppercase text-slate-500">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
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
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
