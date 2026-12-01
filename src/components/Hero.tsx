import { useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  FileText,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import type { Language, Theme, Track } from '../types';
import { heroCopy, profileConfig, uiLabels } from '../data/portfolioData';
import { HeroCanvas } from './HeroCanvas';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface HeroProps {
  lang: Language;
  theme: Theme;
  track: Track;
  onChangeTrack: (track: Track) => void;
  onOpenResume: () => void;
  onOpenAssistant: () => void;
}

export function Hero({
  lang,
  theme,
  track,
  onChangeTrack,
  onOpenResume,
  onOpenAssistant,
}: HeroProps) {
  const [panelTab, setPanelTab] = useState<'overview' | 'rag'>('overview');

  return (
    <section id="top" className="hero">
      <HeroCanvas theme={theme} track={track} />
      <div className="hero-grid-bg" />
      <div className="hero-glow" />

      <div className="container hero-layout">
        <div>
          <div className="availability-pill">
            <span className="pulse-dot" />
            <span>{heroCopy.availability[lang]}</span>
          </div>

          <h1 className="hero-name">{profileConfig.fullName}</h1>
          <p className="hero-role">{heroCopy.headlineRole[track][lang]}</p>
          <p className="hero-bio">{heroCopy.bio[track][lang]}</p>

          <div className="track-bar">
            <span className="track-label">{uiLabels.trackSelector.label[lang]}</span>
            <div className="segmented" role="tablist" aria-label="Portfolio lens">
              <button
                type="button"
                role="tab"
                aria-selected={track === 'all'}
                className={`seg-btn ${track === 'all' ? 'active' : ''}`}
                onClick={() => onChangeTrack('all')}
              >
                <Layers size={14} />
                {uiLabels.trackSelector.all[lang]}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={track === 'software'}
                className={`seg-btn ${track === 'software' ? 'active' : ''}`}
                onClick={() => onChangeTrack('software')}
              >
                <Code2 size={14} />
                {uiLabels.trackSelector.software[lang]}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={track === 'ai'}
                className={`seg-btn ${track === 'ai' ? 'active' : ''}`}
                onClick={() => onChangeTrack('ai')}
              >
                <BrainCircuit size={14} />
                {uiLabels.trackSelector.ai[lang]}
              </button>
            </div>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              {uiLabels.actions.viewProjects[lang]}
              <ArrowRight size={16} />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onOpenAssistant}>
              <Sparkles size={16} style={{ color: 'var(--accent-cyan)' }} />
              {lang === 'en' ? 'Ask Portfolio AI' : 'Assistant RAG'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
              <FileText size={16} />
              {uiLabels.actions.resumePreview[lang]}
            </button>
          </div>
        </div>

        <aside className="hero-card" aria-label="Engineering profile snapshot">
          <div className="hero-card-header">
            <div className="monogram-badge">
              <div className="monogram-circle">{profileConfig.initials}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{profileConfig.school}</div>
                <div
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <MapPin size={12} />
                  {profileConfig.location[lang]}
                </div>
              </div>
            </div>
            <span className="mono-tag">Class of {profileConfig.graduationYear}</span>
          </div>

          <div className="hero-card-tabs">
            <button
              type="button"
              className={`mini-tab ${panelTab === 'overview' ? 'active' : ''}`}
              onClick={() => setPanelTab('overview')}
            >
              {lang === 'en' ? 'Dual-Track Core' : 'Double Compétence'}
            </button>
            <button
              type="button"
              className={`mini-tab ${panelTab === 'rag' ? 'active' : ''}`}
              onClick={() => setPanelTab('rag')}
            >
              {lang === 'en' ? 'Holcim RAG Blueprint' : 'Architecture RAG'}
            </button>
          </div>

          {panelTab === 'overview' ? (
            <div className="pillar-grid">
              <div className="pillar-item">
                <div className="pillar-icon se">
                  <Code2 size={18} />
                </div>
                <div>
                  <div className="pillar-title">
                    {lang === 'en' ? 'Full-Stack Software Engineering' : 'Génie Logiciel Full-Stack'}
                  </div>
                  <div className="pillar-desc">
                    Java 17, Spring Boot, Spring Security, JWT, React, TypeScript, PostgreSQL, JUnit &amp; Mockito.
                  </div>
                </div>
              </div>

              <div className="pillar-item">
                <div className="pillar-icon ai">
                  <BrainCircuit size={18} />
                </div>
                <div>
                  <div className="pillar-title">
                    {lang === 'en' ? 'Applied AI & Deep Learning' : 'IA Appliquée & Deep Learning'}
                  </div>
                  <div className="pillar-desc">
                    RAG (Spring AI, pgvector, Ollama), PyTorch, GraphSAGE (GNN), YOLO, CNN, OpenCV &amp; FastAPI.
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="rag-blueprint-box">
              <div className="rag-blueprint-label">
                {lang === 'en'
                  ? 'Production Knowledge Platform · Holcim Maroc'
                  : 'Plateforme RAG en production · Holcim Maroc'}
              </div>
              <ArchitectureDiagram id="holcim" lang={lang} />
              <div className="rag-blueprint-foot">
                Java 17 · Spring Boot 3.5.4 · Spring AI · pgvector · React MUI
              </div>
            </div>
          )}

          <div className="stat-strip">
            <div className="stat-box">
              <div className="stat-value">2</div>
              <div className="stat-label">{lang === 'en' ? 'Internships' : 'Stages'}</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">6</div>
              <div className="stat-label">{lang === 'en' ? 'SE & AI Projects' : 'Projets GL & IA'}</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">3</div>
              <div className="stat-label">{lang === 'en' ? 'Certifications' : 'Certifications'}</div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
