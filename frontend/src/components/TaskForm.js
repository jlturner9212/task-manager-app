import { useState, useEffect, useRef } from 'react';

const empty = { title: '', description: '', status: 'not_started', priority: 'medium', due_date: '', project_id: '', parent_task_id: '' };

export default function TaskForm({ task, projects, tasks, defaultProjectId, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const titleInputRef = useRef(null);

  useEffect(() => {
    setForm(task ? { ...empty, ...task } : { ...empty, project_id: defaultProjectId || '' });
  }, [task, defaultProjectId]);

  const hasSubtasks = Boolean(task) && (tasks || []).some((t) => t.parent_task_id === task.id);
  const parentOptions = (tasks || []).filter((t) => (
    String(t.project_id) === String(form.project_id) &&
    !t.parent_task_id &&
    (!task || t.id !== task.id)
  ));

  useEffect(() => {
    titleInputRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onCancel]);

  const handleChange = (e) => {
    setError('');
    const { name, value } = e.target;
    setForm((f) => {
      const next = { ...f, [name]: value };
      if (name === 'project_id' && value !== f.project_id) next.parent_task_id = '';
      return next;
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await onSubmit(form);
    } catch (err) {
      const apiErrors = err.response?.data;
      const message = apiErrors && typeof apiErrors === 'object'
        ? Object.entries(apiErrors).map(([field, messages]) => `${field} ${[].concat(messages).join(', ')}`).join('. ')
        : 'Could not create the task. Check that the API is running and try again.';
      setError(message);
      setSubmitting(false);
    }
  };

  return (
    <div
      className="task-modal-backdrop"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel(); }}
    >
      <section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="task-form-title">
        {/* Modal header */}
        <div className="task-modal__header">
          <div className="task-modal__heading">
            <span className="task-modal__indicator" aria-hidden="true" />
            <h2 id="task-form-title" className="task-modal__title">
              {task ? 'Edit Task' : 'New Task'}
            </h2>
          </div>
          <button type="button" onClick={onCancel} className="task-modal__close" aria-label="Close task form">×</button>
        </div>

        <form onSubmit={handleSubmit} className="task-form">
          <div className="task-form__field">
            <label htmlFor="task-title" className="task-form__label">Title *</label>
            <input ref={titleInputRef} id="task-title" name="title" value={form.title} onChange={handleChange} required className="task-form__control" placeholder="Task title" />
          </div>
          <div className="task-form__field">
            <label htmlFor="task-project" className="task-form__label">Project *</label>
            <select id="task-project" name="project_id" value={form.project_id || ''} onChange={handleChange} required className="task-form__control">
              <option value="" disabled>Select a project</option>
              {(projects || []).map((project) => (
                <option key={project.id} value={project.id}>{project.name}</option>
              ))}
            </select>
          </div>
          <div className="task-form__field">
            <label htmlFor="task-parent" className="task-form__label">Parent Task</label>
            {hasSubtasks ? (
              <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>
                This task already has subtasks, so it can't be nested under another task.
              </p>
            ) : (
              <select id="task-parent" name="parent_task_id" value={form.parent_task_id || ''} onChange={handleChange} className="task-form__control">
                <option value="">None (top-level task)</option>
                {parentOptions.map((t) => (
                  <option key={t.id} value={t.id}>{t.title}</option>
                ))}
              </select>
            )}
          </div>
          <div className="task-form__field">
            <label htmlFor="task-description" className="task-form__label">Description</label>
            <textarea id="task-description" name="description" value={form.description} onChange={handleChange} rows={4} className="task-form__control task-form__textarea" placeholder="Task description" />
          </div>
          <div className="task-form__row">
            <div className="task-form__field">
              <label htmlFor="task-status" className="task-form__label">Status</label>
              <select id="task-status" name="status" value={form.status} onChange={handleChange} className="task-form__control">
                <option value="not_started">Not Started</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="task-form__field">
              <label htmlFor="task-priority" className="task-form__label">Priority</label>
              <select id="task-priority" name="priority" value={form.priority} onChange={handleChange} className="task-form__control">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div className="task-form__field">
            <label htmlFor="task-due-date" className="task-form__label">Due Date</label>
            <input id="task-due-date" type="date" name="due_date" value={form.due_date || ''} onChange={handleChange} className="task-form__control task-form__date" />
          </div>

          {error && <div className="task-form__error" role="alert">{error}</div>}

          <div className="task-form__actions">
            <button type="button" onClick={onCancel} disabled={submitting}
              className="task-form__button task-form__button--secondary">
              Cancel
            </button>
            <button type="submit" disabled={submitting}
              className="task-form__button task-form__button--primary">
              {submitting ? 'Saving…' : task ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
