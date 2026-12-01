import { useEffect } from 'react';
import { Layers, X } from 'lucide-react';
import type { Language, ProjectItem } from '../types';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
              <span className={`badge track-${project.track}`}>
                {project.track === 'ai' ? 'AI & ML' : 'Software Engineering'}
              </span>
              <span className="badge">{project.year}</span>
            </div>
            <h3 className="project-title" style={{ fontSize: '1.4rem' }}>
              {project.title[lang]}
            </h3>
            <div className="project-subtitle" style={{ marginBottom: 0 }}>
              {project.subtitle[lang]}
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>{project.description[lang]}</p>

        <div className="arch-box">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 700,
              marginBottom: '10px',
            }}
          >
            <Layers size={16} />
            <span>{lang === 'en' ? 'Architecture & Pipeline' : 'Architecture & Pipeline'}</span>
          </div>
          <ArchitectureDiagram id={project.id} lang={lang} />
          <div style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>
            {project.architectureNote[lang]}
          </div>
        </div>

        <h4 style={{ margin: '0 0 10px', fontSize: '0.95rem' }}>
          {lang === 'en' ? 'Key Contributions' : 'Réalisations clés'}
        </h4>
        <ul className="bullet-list">
          {project.highlights[lang].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h4 style={{ margin: '0 0 10px', fontSize: '0.95rem' }}>
          {lang === 'en' ? 'Tech Stack' : 'Technologies utilisées'}
        </h4>
        <div className="tag-row">
          {project.stack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
