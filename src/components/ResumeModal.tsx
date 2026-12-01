import { useEffect, useState } from 'react';
import { Printer, X } from 'lucide-react';
import type { Language, Track } from '../types';
import {
  certifications,
  education,
  experiences,
  heroCopy,
  profileConfig,
  projects,
  skillGroups,
  softSkills,
  spokenLanguages,
  uiLabels,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  lang: Language;
  initialTrack: Track;
  onClose: () => void;
}

export function ResumeModal({ open, lang, initialTrack, onClose }: ResumeModalProps) {
  const [cvTrack, setCvTrack] = useState<Track>(initialTrack);

  useEffect(() => {
    setCvTrack(initialTrack);
  }, [initialTrack, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const filteredProjects =
    cvTrack === 'all' ? projects : projects.filter((p) => p.track === cvTrack);

  const orderedSkillGroups =
    cvTrack === 'ai'
      ? [...skillGroups].sort((a, b) => (a.id === 'ai-ml' ? -1 : b.id === 'ai-ml' ? 1 : 0))
      : cvTrack === 'software'
        ? [...skillGroups].sort((a, b) => (a.track === 'software' ? -1 : b.track === 'software' ? 1 : 0))
        : skillGroups;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-panel"
        style={{ maxWidth: '880px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: '1rem' }}>
              {uiLabels.actions.resumePreview[lang]}
            </span>
            <div className="segmented">
              <button
                type="button"
                className={`seg-btn ${cvTrack === 'all' ? 'active' : ''}`}
                onClick={() => setCvTrack('all')}
              >
                {uiLabels.trackSelector.all[lang]}
              </button>
              <button
                type="button"
                className={`seg-btn ${cvTrack === 'software' ? 'active' : ''}`}
                onClick={() => setCvTrack('software')}
              >
                {uiLabels.trackSelector.software[lang]}
              </button>
              <button
                type="button"
                className={`seg-btn ${cvTrack === 'ai' ? 'active' : ''}`}
                onClick={() => setCvTrack('ai')}
              >
                {uiLabels.trackSelector.ai[lang]}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button type="button" className="btn btn-primary" onClick={() => window.print()}>
              <Printer size={15} />
              {uiLabels.actions.printResume[lang]}
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
              <X size={16} />
            </button>
          </div>
        </div>

        <article className="resume-sheet">
          <div className="resume-head">
            <h2>{profileConfig.cvName}</h2>
            <div style={{ fontWeight: 600, color: '#334155', margin: '3px 0' }}>
              {heroCopy.headlineRole[cvTrack][lang]} — {profileConfig.school}
            </div>
            <div style={{ fontSize: '0.82rem', color: '#475569' }}>
              {profileConfig.email} | {profileConfig.phone} | {profileConfig.location[lang]}
            </div>
          </div>

          <div className="resume-sec">
            <div className="resume-sec-title">{lang === 'en' ? 'Profile' : 'Profil'}</div>
            <p style={{ margin: 0 }}>{heroCopy.bio[cvTrack][lang]}</p>
          </div>

          <div className="resume-sec">
            <div className="resume-sec-title">
              {lang === 'en' ? 'Technical Skills' : 'Compétences Techniques'}
            </div>
            {orderedSkillGroups.map((group) => (
              <div key={group.id} style={{ marginBottom: '4px' }}>
                <strong>{group.title[lang]}:</strong> {group.skills.join(', ')}
              </div>
            ))}
          </div>

          <div className="resume-sec">
            <div className="resume-sec-title">
              {lang === 'en' ? 'Professional Experience' : 'Expérience Professionnelle'}
            </div>
            {experiences.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>
                    {exp.type[lang]} — {exp.company}
                  </span>
                  <span>{exp.role[lang]}</span>
                </div>
                <ul style={{ margin: '4px 0', paddingLeft: '18px' }}>
                  {exp.highlights[lang].map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div style={{ fontSize: '0.8rem', color: '#475569' }}>
                  <strong>{lang === 'en' ? 'Tools:' : 'Outils :'}</strong> {exp.stack.join(', ')}
                </div>
              </div>
            ))}
          </div>

          <div className="resume-sec">
            <div className="resume-sec-title">
              {lang === 'en' ? 'Projects' : 'Projets Académiques & Personnels'}
            </div>
            {filteredProjects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>{proj.title[lang]}</span>
                  <span>{proj.year}</span>
                </div>
                <p style={{ margin: '2px 0' }}>{proj.description[lang]}</p>
                <div style={{ fontSize: '0.8rem', color: '#475569' }}>
                  <strong>{lang === 'en' ? 'Stack:' : 'Outils :'}</strong> {proj.stack.join(', ')}
                </div>
              </div>
            ))}
          </div>

          <div className="resume-sec">
            <div className="resume-sec-title">{lang === 'en' ? 'Education' : 'Formation'}</div>
            {education.map((edu) => (
              <div
                key={edu.id}
                style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}
              >
                <span>
                  <strong>{edu.degree[lang]}</strong> — {edu.institution}
                  {edu.badge ? ` (${edu.badge[lang]})` : ''}
                </span>
                <strong>{edu.period}</strong>
              </div>
            ))}
          </div>

          <div className="resume-sec" style={{ marginBottom: 0 }}>
            <div className="resume-sec-title">
              {lang === 'en' ? 'Certifications, Languages & Soft Skills' : 'Certifications, Langues & Soft Skills'}
            </div>
            <div style={{ marginBottom: '3px' }}>
              <strong>Certifications:</strong> {certifications.map((c) => c.title).join(' | ')}
            </div>
            <div style={{ marginBottom: '3px' }}>
              <strong>{lang === 'en' ? 'Languages:' : 'Langues :'}</strong>{' '}
              {spokenLanguages.map((l) => `${l.name[lang]} (${l.level[lang]})`).join(' | ')}
            </div>
            <div>
              <strong>Soft skills:</strong> {softSkills[lang].join(' · ')}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
