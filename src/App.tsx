import { type FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BrainCircuit,
  Building2,
  Check,
  Code2,
  Copy,
  Database,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Languages,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
  Server,
  Sparkles,
  X,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { PortfolioAssistant } from './components/PortfolioAssistant';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import {
  certifications,
  education,
  experiences,
  profileConfig,
  projects,
  skillGroups,
  softSkills,
  spokenLanguages,
  uiLabels,
} from './data/portfolioData';
import type { Language, ProjectItem, Theme, Track } from './types';

function matchesSkillTerm(stack: string[], term: string): boolean {
  const normalized = term.toLowerCase().split('(')[0].trim();
  const tokens = normalized.split('/').map((s) => s.trim()).filter(Boolean);
  return stack.some((tech) => {
    const t = tech.toLowerCase();
    return tokens.some((tok) => t.includes(tok) || tok.includes(t));
  });
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('dark');
  const [track, setTrack] = useState<Track>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const [activeSection, setActiveSection] = useState<string>('about');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const [skillQuery, setSkillQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderRole, setSenderRole] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang);
  }, [theme, lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const sectionIds = ['about', 'experience', 'projects', 'skills', 'credentials', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      showToast(lang === 'en' ? 'Copied to clipboard!' : 'Copié dans le presse-papiers !');
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  };

  const handleSelectSkill = (skill: string) => {
    if (selectedSkill === skill) {
      setSelectedSkill(null);
      return;
    }
    setSelectedSkill(skill);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      lang === 'en'
        ? `Portfolio Contact from ${senderName || 'Visitor'}${senderRole ? ` (${senderRole})` : ''}`
        : `Contact Portfolio — ${senderName || 'Visiteur'}${senderRole ? ` (${senderRole})` : ''}`
    );
    const body = encodeURIComponent(
      `${messageBody}\n\n—\n${senderName}${senderRole ? ` | ${senderRole}` : ''}`
    );
    window.location.href = `mailto:${profileConfig.email}?subject=${subject}&body=${body}`;
    showToast(
      lang === 'en'
        ? 'Opening your email client with the prepared message...'
        : 'Ouverture de votre messagerie avec le message prêt...'
    );
  };

  const visibleProjects = useMemo(() => {
    return projects.filter((project) => {
      const trackOk = track === 'all' || project.track === track;
      const skillOk = !selectedSkill || matchesSkillTerm(project.stack, selectedSkill);
      return trackOk && skillOk;
    });
  }, [track, selectedSkill]);

  const filteredSkillGroups = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    return skillGroups
      .map((group) => ({
        ...group,
        skills: q
          ? group.skills.filter((s) => s.toLowerCase().includes(q))
          : group.skills,
      }))
      .filter((group) => group.skills.length > 0);
  }, [skillQuery]);

  const skillIcon = (id: string) => {
    switch (id) {
      case 'ai-ml':
        return <BrainCircuit size={18} style={{ color: 'var(--accent-cyan)' }} />;
      case 'backend':
        return <Server size={18} style={{ color: 'var(--accent)' }} />;
      case 'frontend':
        return <Code2 size={18} style={{ color: 'var(--accent-violet)' }} />;
      default:
        return <Database size={18} style={{ color: 'var(--accent-emerald)' }} />;
    }
  };

  return (
    <>
      <Navbar
        lang={lang}
        theme={theme}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'fr' : 'en'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <main>
        <Hero
          lang={lang}
          theme={theme}
          track={track}
          onChangeTrack={setTrack}
          onOpenResume={() => setResumeOpen(true)}
          onOpenAssistant={() => setAssistantOpen(true)}
        />

        {/* About Dual-Discipline Section */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">
                  {lang === 'en' ? '01 · Overview' : '01 · Aperçu'}
                </div>
                <h2 className="section-title">{uiLabels.sections.aboutTitle[lang]}</h2>
              </div>
            </div>

            <div className="two-col-grid">
              <div className="panel">
                <h3 className="panel-title">
                  <Code2 size={20} style={{ color: 'var(--accent)' }} />
                  {lang === 'en'
                    ? 'Software Architecture & Reliability'
                    : 'Architecture Logicielle & Fiabilité'}
                </h3>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 14px' }}>
                  {lang === 'en'
                    ? 'I engineer full-stack web platforms built for maintainability and security: stateless JWT authentication, role-based access control, MERISE/relational modeling in PostgreSQL and MySQL, OpenAPI documentation, and automated unit testing with JUnit and Mockito.'
                    : 'Je conçois des plateformes web full-stack orientées maintenabilité et sécurité : authentification JWT stateless, contrôle d’accès par rôles, modélisation relationnelle MERISE (PostgreSQL/MySQL), documentation OpenAPI et tests unitaires JUnit/Mockito.'}
                </p>
                <div className="tag-row">
                  {[
                    'Java 17',
                    'Spring Boot',
                    'Spring Security',
                    'React',
                    'TypeScript',
                    'PostgreSQL',
                    'JUnit / Mockito',
                  ].map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="panel">
                <h3 className="panel-title">
                  <BrainCircuit size={20} style={{ color: 'var(--accent-cyan)' }} />
                  {lang === 'en'
                    ? 'Applied AI & Production Integration'
                    : 'IA Appliquée & Intégration Métier'}
                </h3>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 14px' }}>
                  {lang === 'en'
                    ? 'Beyond standalone notebooks, I integrate Machine Learning, Deep Learning, Computer Vision, and RAG directly into usable applications—combining PyTorch, GraphSAGE, YOLO, and OpenCV with FastAPI or Spring AI backends.'
                    : 'Au-delà des notebooks d’expérimentation, j’intègre le Machine Learning, le Deep Learning, la vision par ordinateur et le RAG dans des applications concrètes en reliant PyTorch, GraphSAGE, YOLO et OpenCV à des backends FastAPI ou Spring AI.'}
                </p>
                <div className="tag-row">
                  {[
                    'PyTorch',
                    'RAG / Spring AI',
                    'pgvector',
                    'GraphSAGE (GNN)',
                    'YOLO / CNN',
                    'OpenCV',
                    'FastAPI',
                  ].map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section section-alt">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">
                  {lang === 'en' ? '02 · Internships' : '02 · Stages'}
                </div>
                <h2 className="section-title">{uiLabels.sections.expTitle[lang]}</h2>
              </div>
            </div>

            <div className="timeline">
              {experiences.map((exp) => (
                <article key={exp.id} className="exp-card">
                  <div className="exp-top">
                    <div>
                      <h3 className="exp-company">
                        <Building2
                          size={18}
                          style={{
                            verticalAlign: '-3px',
                            marginRight: '8px',
                            color: 'var(--accent)',
                          }}
                        />
                        {exp.company}
                      </h3>
                      <div className="exp-role">{exp.role[lang]}</div>
                    </div>

                    <div className="exp-badges">
                      <span className={`badge track-${exp.track}`}>
                        {exp.track === 'both'
                          ? lang === 'en'
                            ? 'Full-Stack + AI (RAG)'
                            : 'Full-Stack + IA (RAG)'
                          : 'Software Engineering'}
                      </span>
                      <span className="badge">{exp.period[lang]}</span>
                    </div>
                  </div>

                  <p className="exp-summary">{exp.summary[lang]}</p>

                  {exp.id === 'holcim' && (
                    <div className="project-diagram-wrap">
                      <ArchitectureDiagram id="holcim" lang={lang} />
                    </div>
                  )}

                  <ul className="bullet-list">
                    {exp.highlights[lang].map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="tag-row">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">
                  {lang === 'en' ? '03 · Portfolio' : '03 · Réalisations'}
                </div>
                <h2 className="section-title">{uiLabels.sections.projTitle[lang]}</h2>
              </div>

              <div className="segmented" role="tablist" aria-label="Filter projects">
                <button
                  type="button"
                  className={`seg-btn ${track === 'all' ? 'active' : ''}`}
                  onClick={() => setTrack('all')}
                >
                  <Layers size={14} />
                  {lang === 'en' ? `All (${projects.length})` : `Tous (${projects.length})`}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${track === 'software' ? 'active' : ''}`}
                  onClick={() => setTrack('software')}
                >
                  <Code2 size={14} />
                  {lang === 'en' ? 'Software (3)' : 'Logiciel (3)'}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${track === 'ai' ? 'active' : ''}`}
                  onClick={() => setTrack('ai')}
                >
                  <BrainCircuit size={14} />
                  {lang === 'en' ? 'AI & ML (3)' : 'IA & ML (3)'}
                </button>
              </div>
            </div>

            {selectedSkill && (
              <div className="active-filter-banner">
                <span>
                  {lang === 'en' ? 'Filtered by skill:' : 'Filtré par compétence :'}{' '}
                  <strong>{selectedSkill}</strong> ({visibleProjects.length})
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setSelectedSkill(null)}
                >
                  <X size={14} />
                  <span>{lang === 'en' ? 'Clear filter' : 'Réinitialiser'}</span>
                </button>
              </div>
            )}

            <div className="projects-grid">
              {visibleProjects.map((project) => (
                <article key={project.id} className="project-card">
                  <div className="project-card-top">
                    <span className={`badge track-${project.track}`}>
                      {project.track === 'ai'
                        ? lang === 'en'
                          ? 'AI & Data'
                          : 'IA & Data'
                        : lang === 'en'
                          ? 'Software Eng'
                          : 'Génie Logiciel'}
                    </span>
                    <span className="badge">{project.year}</span>
                  </div>

                  <div className="project-diagram-wrap">
                    <ArchitectureDiagram id={project.id} lang={lang} compact />
                  </div>

                  <h3 className="project-title">{project.title[lang]}</h3>
                  <div className="project-subtitle">{project.subtitle[lang]}</div>
                  <p className="project-desc">{project.description[lang]}</p>

                  <div className="tag-row">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="tag">+{project.stack.length - 5}</span>
                    )}
                  </div>

                  <div className="project-footer">
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      {uiLabels.actions.viewDetails[lang]}
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {visibleProjects.length === 0 && (
              <div className="panel" style={{ textAlign: 'center', marginTop: '16px' }}>
                <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>
                  {lang === 'en'
                    ? 'No projects match this combination of track and skill.'
                    : 'Aucun projet ne correspond à cette combinaison.'}
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setTrack('all');
                    setSelectedSkill(null);
                  }}
                >
                  {lang === 'en' ? 'Show all projects' : 'Afficher tous les projets'}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Technical Skills Section */}
        <section id="skills" className="section section-alt">
          <div className="container">
            <div className="section-header" style={{ marginBottom: '20px' }}>
              <div>
                <div className="section-eyebrow">
                  {lang === 'en' ? '04 · Capabilities' : '04 · Savoir-faire'}
                </div>
                <h2 className="section-title">{uiLabels.sections.skillsTitle[lang]}</h2>
              </div>
            </div>

            <div className="skills-toolbar">
              <div className="skill-search-wrap">
                <Search size={15} className="skill-search-icon" />
                <input
                  type="text"
                  value={skillQuery}
                  onChange={(e) => setSkillQuery(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Filter skills (e.g. Spring, PyTorch, Docker)...'
                      : 'Filtrer une compétence (ex: Spring, PyTorch, Docker)...'
                  }
                  className="skill-search-input"
                />
              </div>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {lang === 'en'
                  ? 'Tip: Click any skill pill to filter matching projects'
                  : 'Astuce : Cliquez sur une compétence pour filtrer les projets associés'}
              </span>
            </div>

            <div className="skills-grid">
              {filteredSkillGroups.map((group) => {
                const isDimmed =
                  track !== 'all' && group.track !== 'core' && group.track !== track;
                return (
                  <div
                    key={group.id}
                    className="skill-card"
                    style={{
                      opacity: isDimmed ? 0.55 : 1,
                      transition: 'opacity 220ms ease',
                    }}
                  >
                    <h3 className="skill-card-title">
                      {skillIcon(group.id)}
                      <span>{group.title[lang]}</span>
                    </h3>
                    <div className="tag-row">
                      {group.skills.map((skill) => {
                        const isSelected = selectedSkill === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            className={`skill-pill clickable ${isSelected ? 'selected' : ''}`}
                            onClick={() => handleSelectSkill(skill)}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Education, Certifications, Languages & Soft Skills */}
        <section id="credentials" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">
                  {lang === 'en' ? '05 · Credentials' : '05 · Parcours'}
                </div>
                <h2 className="section-title">{uiLabels.sections.eduTitle[lang]}</h2>
              </div>
            </div>

            <div className="two-col-grid" style={{ marginBottom: '24px' }}>
              <div className="panel">
                <h3 className="panel-title">
                  <GraduationCap size={20} style={{ color: 'var(--accent)' }} />
                  {lang === 'en' ? 'Academic Background' : 'Formation Académique'}
                </h3>
                <div className="edu-list">
                  {education.map((edu) => (
                    <div key={edu.id} className="edu-item">
                      <div className="edu-period">{edu.period}</div>
                      <div className="edu-degree">{edu.degree[lang]}</div>
                      <div className="edu-school">
                        <span>{edu.institution}</span>
                        {edu.badge && <span className="badge">{edu.badge[lang]}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel">
                <h3 className="panel-title">
                  <Award size={20} style={{ color: 'var(--accent-cyan)' }} />
                  {lang === 'en' ? 'Certifications' : 'Certifications'}
                </h3>
                <div className="cert-list">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="cert-item">
                      <div>
                        <div className="cert-name">{cert.title}</div>
                        <div className="cert-issuer">{cert.issuer}</div>
                      </div>
                      <span className="badge">{cert.track.toUpperCase()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="two-col-grid">
              <div className="panel">
                <h3 className="panel-title">
                  <Languages size={20} style={{ color: 'var(--accent-emerald)' }} />
                  {lang === 'en' ? 'Languages' : 'Langues'}
                </h3>
                <div className="lang-row">
                  {spokenLanguages.map((item) => (
                    <div key={item.name.en}>
                      <div className="lang-meta">
                        <strong>{item.name[lang]}</strong>
                        <span style={{ color: 'var(--text-secondary)' }}>{item.level[lang]}</span>
                      </div>
                      <div className="lang-bar">
                        <div className="lang-fill" style={{ width: `${item.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel">
                <h3 className="panel-title">
                  <Sparkles size={20} style={{ color: 'var(--accent-violet)' }} />
                  {lang === 'en' ? 'Soft Skills & Working Style' : 'Soft Skills & Savoir-être'}
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>
                  {lang === 'en'
                    ? 'Engineering habits cultivated through academic team projects and industrial internships:'
                    : 'Qualités développées au fil des projets collaboratifs et des expériences en entreprise :'}
                </p>
                <div className="tag-row" style={{ marginBottom: '20px' }}>
                  {softSkills[lang].map((skill) => (
                    <span key={skill} className="skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setResumeOpen(true)}
                >
                  <FileText size={16} />
                  {uiLabels.actions.resumePreview[lang]}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section section-alt">
          <div className="container">
            <div className="contact-card">
              <div>
                <div className="section-eyebrow">
                  {lang === 'en' ? '06 · Contact' : '06 · Contact'}
                </div>
                <h2 className="section-title" style={{ marginBottom: '12px' }}>
                  {uiLabels.sections.contactTitle[lang]}
                </h2>
                <p style={{ color: 'var(--text-secondary)', margin: '0 0 12px' }}>
                  {lang === 'en'
                    ? 'Available for Software Engineering, Full-Stack Development, and AI / Data Science internships or collaborative engineering projects.'
                    : 'Disponible pour des opportunités de stage ou projets en Génie Logiciel, Développement Full-Stack et Intelligence Artificielle.'}
                </p>

                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <div className="form-row-2">
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={lang === 'en' ? 'Your name' : 'Votre nom'}
                      className="form-input"
                    />
                    <input
                      type="text"
                      value={senderRole}
                      onChange={(e) => setSenderRole(e.target.value)}
                      placeholder={
                        lang === 'en' ? 'Company / Role (optional)' : 'Entreprise / Poste (optionnel)'
                      }
                      className="form-input"
                    />
                  </div>
                  <textarea
                    required
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'Write a quick message regarding an internship, role, or project...'
                        : 'Écrivez un message concernant un stage, une opportunité ou un projet...'
                    }
                    className="form-textarea"
                  />
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    <button type="submit" className="btn btn-primary">
                      <Send size={15} />
                      {lang === 'en' ? 'Send Message' : 'Envoyer le message'}
                    </button>
                    {profileConfig.linkedinUrl && (
                      <a
                        href={profileConfig.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary"
                      >
                        <Linkedin size={16} />
                        LinkedIn
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {profileConfig.githubUrl && (
                      <a
                        href={profileConfig.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary"
                      >
                        <Github size={16} />
                        GitHub
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </form>
              </div>

              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-item-left">
                    <Mail size={18} style={{ color: 'var(--accent)' }} />
                    <div>
                      <div className="contact-label">EMAIL</div>
                      <div className="contact-value">{profileConfig.email}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => handleCopy(profileConfig.email, 'email')}
                  >
                    {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                    <span>
                      {copiedField === 'email'
                        ? uiLabels.actions.copied[lang]
                        : uiLabels.actions.copyEmail[lang]}
                    </span>
                  </button>
                </div>

                <div className="contact-item">
                  <div className="contact-item-left">
                    <Phone size={18} style={{ color: 'var(--accent-cyan)' }} />
                    <div>
                      <div className="contact-label">
                        {lang === 'en' ? 'PHONE' : 'TÉLÉPHONE'}
                      </div>
                      <div className="contact-value">{profileConfig.phone}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => handleCopy(profileConfig.phone, 'phone')}
                  >
                    {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>

                <div className="contact-item">
                  <div className="contact-item-left">
                    <MapPin size={18} style={{ color: 'var(--accent-emerald)' }} />
                    <div>
                      <div className="contact-label">
                        {lang === 'en' ? 'LOCATION' : 'LOCALISATION'}
                      </div>
                      <div className="contact-value">
                        {profileConfig.location[lang]} — {profileConfig.school}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {profileConfig.fullName} · {profileConfig.school} ·{' '}
          {lang === 'en'
            ? 'Built with React, TypeScript & Vite'
            : 'Réalisé avec React, TypeScript & Vite'}
        </div>
      </footer>

      <button
        type="button"
        className="floating-ai-btn"
        onClick={() => setAssistantOpen(true)}
        aria-label="Open Portfolio AI Assistant"
      >
        <Sparkles size={16} />
        <span>{lang === 'en' ? 'Ask RAG AI' : 'Assistant RAG'}</span>
      </button>

      {toast && <div className="toast-banner">{toast}</div>}

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        open={resumeOpen}
        lang={lang}
        initialTrack={track}
        onClose={() => setResumeOpen(false)}
      />

      <CommandPalette
        open={commandOpen}
        lang={lang}
        theme={theme}
        onClose={() => setCommandOpen(false)}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'fr' : 'en'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onChangeTrack={setTrack}
        onSelectProject={setSelectedProject}
        onOpenResume={() => setResumeOpen(true)}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <PortfolioAssistant
        open={assistantOpen}
        lang={lang}
        onClose={() => setAssistantOpen(false)}
      />
    </>
  );
}
