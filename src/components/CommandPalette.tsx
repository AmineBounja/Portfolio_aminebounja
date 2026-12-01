import { useEffect, useMemo, useState } from 'react';
import {
  BrainCircuit,
  Code2,
  FileText,
  Globe,
  Hash,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import type { Language, ProjectItem, Theme, Track } from '../types';
import { projects } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  lang: Language;
  theme: Theme;
  onClose: () => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onChangeTrack: (track: Track) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
  onOpenAssistant: () => void;
}

interface ActionEntry {
  id: string;
  group: string;
  label: string;
  keywords: string;
  icon: JSX.Element;
  run: () => void;
}

export function CommandPalette({
  open,
  lang,
  theme,
  onClose,
  onToggleLang,
  onToggleTheme,
  onChangeTrack,
  onSelectProject,
  onOpenResume,
  onOpenAssistant,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<ActionEntry[]>(() => {
    const jump = (hash: string) => {
      onClose();
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    };

    const navGroup = lang === 'en' ? 'Navigation' : 'Navigation';
    const lensGroup = lang === 'en' ? 'Portfolio Lens & Tools' : 'Vue du profil & Outils';
    const projGroup = lang === 'en' ? 'Projects' : 'Projets';

    return [
      {
        id: 'assistant',
        group: lensGroup,
        label:
          lang === 'en'
            ? 'Ask Portfolio AI Assistant (RAG Demo)'
            : 'Ouvrir l’Assistant IA du Portfolio (Démo RAG)',
        keywords: 'ai rag assistant chat ask',
        icon: <Sparkles size={15} />,
        run: () => {
          onClose();
          onOpenAssistant();
        },
      },
      {
        id: 'cv',
        group: lensGroup,
        label: lang === 'en' ? 'Open CV / Printable Resume' : 'Ouvrir le CV / Export PDF',
        keywords: 'cv resume pdf print download',
        icon: <FileText size={15} />,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'lens-all',
        group: lensGroup,
        label: lang === 'en' ? 'Switch Lens: Unified (SE + AI)' : 'Vue : Unifié (GL + IA)',
        keywords: 'lens unified all software ai',
        icon: <Layers size={15} />,
        run: () => {
          onChangeTrack('all');
          onClose();
        },
      },
      {
        id: 'lens-se',
        group: lensGroup,
        label: lang === 'en' ? 'Switch Lens: Software Engineering' : 'Vue : Génie Logiciel',
        keywords: 'lens software engineering java spring react',
        icon: <Code2 size={15} />,
        run: () => {
          onChangeTrack('software');
          onClose();
        },
      },
      {
        id: 'lens-ai',
        group: lensGroup,
        label: lang === 'en' ? 'Switch Lens: AI & Data Science' : 'Vue : IA & Data Science',
        keywords: 'lens ai ml deep learning pytorch yolo rag',
        icon: <BrainCircuit size={15} />,
        run: () => {
          onChangeTrack('ai');
          onClose();
        },
      },
      {
        id: 'lang',
        group: lensGroup,
        label: lang === 'en' ? 'Passer en Français (FR)' : 'Switch to English (EN)',
        keywords: 'language french english fr en',
        icon: <Globe size={15} />,
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'theme',
        group: lensGroup,
        label:
          theme === 'dark'
            ? lang === 'en'
              ? 'Switch to Light Theme'
              : 'Passer en thème clair'
            : lang === 'en'
              ? 'Switch to Dark Theme'
              : 'Passer en thème sombre',
        keywords: 'theme dark light mode',
        icon: theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'nav-exp',
        group: navGroup,
        label: lang === 'en' ? 'Go to Experience (Holcim Maroc, ABHS)' : 'Aller à Expériences (Holcim, ABHS)',
        keywords: 'experience internship holcim abhs',
        icon: <Hash size={15} />,
        run: () => jump('#experience'),
      },
      {
        id: 'nav-skills',
        group: navGroup,
        label: lang === 'en' ? 'Go to Technical Skills Matrix' : 'Aller aux Compétences Techniques',
        keywords: 'skills stack matrix tools',
        icon: <Hash size={15} />,
        run: () => jump('#skills'),
      },
      {
        id: 'nav-contact',
        group: navGroup,
        label: lang === 'en' ? 'Go to Contact & Quick Message' : 'Aller à Contact & Message rapide',
        keywords: 'contact email phone message',
        icon: <Hash size={15} />,
        run: () => jump('#contact'),
      },
      ...projects.map((proj) => ({
        id: `proj-${proj.id}`,
        group: projGroup,
        label: proj.title[lang],
        keywords: `${proj.title.en} ${proj.title.fr} ${proj.stack.join(' ')}`,
        icon: proj.track === 'ai' ? <BrainCircuit size={15} /> : <Code2 size={15} />,
        run: () => {
          onClose();
          onSelectProject(proj);
        },
      })),
    ];
  }, [
    lang,
    theme,
    onClose,
    onToggleLang,
    onToggleTheme,
    onChangeTrack,
    onSelectProject,
    onOpenResume,
    onOpenAssistant,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="cmd-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cmd-search-row">
          <Search size={17} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search projects, skills, CV, or switch theme/language...'
                : 'Rechercher un projet, compétence, CV ou changer de vue...'
            }
            className="cmd-input"
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={14} />
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div className="cmd-empty">
              {lang === 'en' ? 'No matching commands found.' : 'Aucune commande correspondante.'}
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className="cmd-item"
                onClick={item.run}
              >
                <span className="cmd-item-left">
                  <span className="cmd-item-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                <span className="cmd-item-group">{item.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
