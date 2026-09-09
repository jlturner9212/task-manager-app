export default function ProjectTabs({ projects, selectedProjectId, onSelect, onNewProject, onDeleteProject }) {
  const tabStyle = (active) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 14px',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.05em',
    color: active ? '#0a0c10' : '#94a3b8',
    backgroundColor: active ? '#60a5fa' : 'transparent',
    border: `1px solid ${active ? '#60a5fa' : '#334155'}`,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  });

  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
      <button style={tabStyle(selectedProjectId === '')} onClick={() => onSelect('')}>
        All Projects
      </button>
      {projects.map((project) => (
        <div key={project.id} style={{ position: 'relative', display: 'flex' }}>
          <button style={tabStyle(String(selectedProjectId) === String(project.id))} onClick={() => onSelect(project.id)}>
            {project.name}
            <span
              role="button"
              aria-label={`Delete ${project.name}`}
              onClick={(e) => { e.stopPropagation(); onDeleteProject(project); }}
              style={{ color: 'inherit', opacity: 0.6, fontWeight: 900 }}
            >
              ×
            </span>
          </button>
        </div>
      ))}
      <button
        onClick={onNewProject}
        style={{ ...tabStyle(false), borderStyle: 'dashed', color: '#60a5fa', borderColor: '#60a5fa' }}
      >
        + New Project
      </button>
    </div>
  );
}
