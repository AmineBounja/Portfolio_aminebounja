import { useState } from 'react';
import { Command, FileText, Globe, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import type { Language, Theme } from '../types';
import { profileConfig, uiLabels } from '../data/portfolioData';

interface NavbarProps {
  lang: Language;
  theme: Theme;
  activeSection: string;
  scrollProgress: number;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenCommand: () => void;
  onOpenAssistant: () => void;
}

export function Navbar({
  lang,
  theme,
  activeSection,
  scrollProgress,
  onToggleLang,
  onToggleTheme,
  onOpenResume,
  onOpenCommand,
  onOpenAssistant,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'about', href: '#about', label: uiLabels.nav.about[lang] },
    { id: 'experience', href: '#experience', label: uiLabels.nav.experience[lang] },
    { id: 'projects', href: '#projects', label: uiLabels.nav.projects[lang] },
    { id: 'skills', href: '#skills', label: uiLabels.nav.skills[lang] },
    { id: 'credentials', href: '#credentials', label: uiLabels.nav.credentials[lang] },
    { id: 'contact', href: '#contact', label: uiLabels.nav.contact[lang] },
  ];

  return (
    <header className="navbar">
      <div
        className="scroll-progress-bar"
        style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
      />
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">{profileConfig.initials}</span>
          <span>Mohamed Amine Bounja</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-controls">
          <button
            type="button"
            className="icon-btn hide-sm"
            onClick={onOpenCommand}
            title="Command Palette (Ctrl+K)"
          >
            <Command size={14} />
            <span className="kbd-hint">Ctrl K</span>
          </button>

          <button
            type="button"
            className="icon-btn icon-btn-accent"
            onClick={onOpenAssistant}
            title={lang === 'en' ? 'Ask Portfolio AI (RAG)' : 'Assistant IA du Portfolio'}
          >
            <Sparkles size={14} />
            <span>{lang === 'en' ? 'Ask AI' : 'IA RAG'}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onOpenResume}
            title={uiLabels.actions.resumePreview[lang]}
          >
            <FileText size={15} />
            <span>CV</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleLang}
            aria-label="Toggle language"
          >
            <Globe size={15} />
            <span>{lang === 'en' ? 'FR' : 'EN'}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              setMobileOpen(false);
              onOpenCommand();
            }}
          >
            <Command size={14} />
            <span>{lang === 'en' ? 'Quick Search (Ctrl+K)' : 'Recherche rapide (Ctrl+K)'}</span>
          </button>
        </div>
      )}
    </header>
  );
}
