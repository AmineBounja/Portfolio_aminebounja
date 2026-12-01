import { useEffect, useMemo, useRef, useState } from 'react';
import { Bot, Database, Send, Sparkles, User, X } from 'lucide-react';
import type { Language } from '../types';
import {
  certifications,
  education,
  experiences,
  profileConfig,
  spokenLanguages,
} from '../data/portfolioData';

interface PortfolioAssistantProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sources?: string[];
}

interface KnowledgeChunk {
  id: string;
  sourceLabel: string;
  keywords: string[];
  answer: { en: string; fr: string };
}

export function PortfolioAssistant({ open, lang, onClose }: PortfolioAssistantProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          text:
            lang === 'en'
              ? `Hi! I'm Amine's Portfolio RAG Assistant—inspired by the RAG knowledge platform built at Holcim Maroc. Ask me about his internships, Software Engineering projects, AI/Deep Learning models, skills, or contact details.`
              : `Bonjour ! Je suis l’Assistant RAG du portfolio d’Amine — inspiré de la plateforme RAG conçue chez Holcim Maroc. Posez-moi vos questions sur ses stages, projets Génie Logiciel, modèles IA/Deep Learning, compétences ou coordonnées.`,
          sources: ['CV · Software Engineering', 'CV · AI & Data Science'],
        },
      ]);
    }
  }, [open, lang, messages.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const knowledgeBase = useMemo<KnowledgeChunk[]>(() => {
    const holcim = experiences[0];
    const abhs = experiences[1];
    return [
      {
        id: 'holcim-rag',
        sourceLabel: 'Internship · Holcim Maroc (RAG)',
        keywords: [
          'holcim',
          'rag',
          'retrieval',
          'pgvector',
          'spring ai',
          'ollama',
          'openai',
          'pdfbox',
          'knowledge',
          'connaissance',
          'semantic',
          'sémantique',
          'stage',
        ],
        answer: {
          en: `At Holcim Maroc (${holcim.type.en}), Amine designed and built an enterprise Knowledge Management Platform powered by Retrieval-Augmented Generation (RAG). Technical documents are parsed with Apache PDFBox, indexed for semantic search in PostgreSQL + pgvector, and queried via Spring AI with OpenAI API / Ollama behind a Java 17 + Spring Boot 3.5.4 backend and React.js + Vite + Material UI frontend.`,
          fr: `Chez Holcim Maroc (${holcim.type.fr}), Amine a conçu et développé une plateforme de gestion des connaissances intégrant un moteur RAG (Retrieval-Augmented Generation). Les PDF techniques sont extraits avec Apache PDFBox, indexés dans PostgreSQL + pgvector pour la recherche sémantique, puis interrogés via Spring AI (OpenAI API / Ollama) avec un backend Java 17 / Spring Boot 3.5.4 et un frontend React.js / Vite / Material UI.`,
        },
      },
      {
        id: 'abhs',
        sourceLabel: 'Internship · ABHS',
        keywords: ['abhs', 'barrage', 'dam', 'water', 'eau', 'php', 'merise', 'mysql', 'hydraulic', 'initiation'],
        answer: {
          en: `During his ${abhs.type.en.toLowerCase()} at ${abhs.company}, Amine built a responsive web application for tracking dam water reserves and hydrological measurements using PHP, HTML, CSS, Bootstrap, JavaScript, and MySQL—modeled from scratch with MERISE (MCD, MLD, MPD).`,
          fr: `Lors de son ${abhs.type.fr.toLowerCase()} à l’${abhs.company}, Amine a développé une application web responsive de suivi des retenues d’eau des barrages avec PHP, HTML, CSS, Bootstrap, JavaScript et MySQL, modélisée selon la méthode MERISE (MCD, MLD, MPD).`,
        },
      },
      {
        id: 'fraud-gnn',
        sourceLabel: 'Project · Financial Fraud Detection (GNN)',
        keywords: ['fraud', 'fraude', 'gnn', 'graphsage', 'graph', 'graphe', 'fastapi', 'pytorch', 'financial'],
        answer: {
          en: `Amine built an Intelligent Financial Fraud Detection system (2026) using Graph Neural Networks (GNN) and the GraphSAGE architecture in PyTorch to analyze relationships between accounts and transactions, paired with Scikit-learn/Pandas preprocessing and an interactive FastAPI + React risk dashboard.`,
          fr: `Amine a réalisé un système de détection des fraudes financières (2026) basé sur les Graph Neural Networks (GNN) et l’architecture GraphSAGE sous PyTorch pour analyser les relations comptes-transactions, accompagné d’un tableau de bord interactif FastAPI + React.`,
        },
      },
      {
        id: 'vision-yolo',
        sourceLabel: 'Project · Product Recognition (YOLO/CNN)',
        keywords: ['yolo', 'cnn', 'opencv', 'vision', 'product', 'produit', 'image', 'detection', 'reconnaissance'],
        answer: {
          en: `For his Intelligent Product Recognition System (2026), Amine combined OpenCV image preprocessing, CNN feature extraction, and YOLO object detection + PyTorch classification models, supported by Pandas, NumPy, and Scikit-learn with reproducible Git/GitHub structure.`,
          fr: `Pour le système intelligent de reconnaissance de produits (2026), Amine a combiné prétraitement OpenCV, extraction visuelle par CNN, détection d’objets YOLO et classification PyTorch, avec une structuration propre sous Git/GitHub.`,
        },
      },
      {
        id: 'software-projects',
        sourceLabel: 'Projects · DevTrack, HelpDesk Pro, E-Commerce',
        keywords: [
          'spring',
          'java',
          'jwt',
          'devtrack',
          'helpdesk',
          'kanban',
          'ecommerce',
          'e-commerce',
          'junit',
          'mockito',
          'swagger',
          'react',
          'typescript',
          'software',
          'logiciel',
          'full-stack',
          'fullstack',
        ],
        answer: {
          en: `On the Software Engineering side (all 2026), Amine built three full-stack/REST platforms: (1) DevTrack — collaborative project & Kanban task manager with Spring Boot, Spring Security/JWT, PostgreSQL, React & TypeScript; (2) HelpDesk Pro — incident ticketing REST API with JUnit/Mockito tests & Swagger/OpenAPI; (3) Full-Stack E-Commerce — React storefront + Spring Boot/MySQL backend with ADMIN & CUSTOMER JWT roles.`,
          fr: `Côté Génie Logiciel (2026), Amine a conçu trois plateformes : (1) DevTrack — gestion de projets avec tableau Kanban interactif (Spring Boot, JWT, PostgreSQL, React, TypeScript) ; (2) HelpDesk Pro — API REST de gestion d’incidents testée avec JUnit/Mockito et documentée via Swagger/OpenAPI ; (3) Plateforme e-commerce Full-Stack (React, Spring Boot, MySQL, rôles JWT ADMIN/CUSTOMER).`,
        },
      },
      {
        id: 'accident-ml',
        sourceLabel: 'Project · Road Accident Severity ML',
        keywords: ['accident', 'road', 'routier', 'matplotlib', 'scikit', 'classification', 'weather', 'météo'],
        answer: {
          en: `In his Road Accident Severity Prediction project (2026), Amine cleaned and encoded weather, time, and traffic features using Pandas & NumPy, benchmarked multiple Scikit-learn classification models, and visualized influential factors with Matplotlib.`,
          fr: `Dans le projet de prédiction de la gravité des accidents routiers (2026), Amine a préparé les variables météo/trafic avec Pandas & NumPy, comparé plusieurs modèles de classification Scikit-learn et visualisé les facteurs clés avec Matplotlib.`,
        },
      },
      {
        id: 'education-certs',
        sourceLabel: 'Education & Certifications',
        keywords: [
          'ensa',
          'school',
          'école',
          'education',
          'formation',
          'degree',
          'diplôme',
          'aws',
          'ibm',
          'certif',
          'bac',
          '2027',
          'language',
          'langue',
          'french',
          'english',
          'arabic',
        ],
        answer: {
          en: `Amine is pursuing his Engineering Degree in Software Engineering & AI at ${profileConfig.school} (${education[0].period}) following the Integrated Preparatory Cycle (2021–2024) and a Baccalaureate in Physical Sciences (Mention Très Bien, 2021). He holds ${certifications.length} certifications (AWS Academy Cloud Foundations, IBM AI Fundamentals, IBM Web Development Fundamentals) and speaks ${spokenLanguages.map((l) => `${l.name.en} (${l.level.en})`).join(', ')}.`,
          fr: `Amine est en Cycle ingénieur Génie Logiciel et Intelligence Artificielle à l’${profileConfig.school} (${education[0].period}) après le cycle préparatoire intégré (2021–2024) et un Bac Sciences Physiques Mention Très Bien (2021). Il possède ${certifications.length} certifications (AWS Academy Cloud Foundations, IBM AI Fundamentals, IBM Web Development Fundamentals) et parle ${spokenLanguages.map((l) => `${l.name.fr} (${l.level.fr})`).join(', ')}.`,
        },
      },
      {
        id: 'contact',
        sourceLabel: 'Contact Information',
        keywords: ['contact', 'email', 'mail', 'phone', 'téléphone', 'hire', 'recruiter', 'fès', 'fes', 'morocco'],
        answer: {
          en: `You can reach Amine directly at ${profileConfig.email} or ${profileConfig.phone} (based in ${profileConfig.location.en}). He is open to Software Engineering, Full-Stack, and AI/Data Science internships and opportunities.`,
          fr: `Vous pouvez joindre Amine par email à ${profileConfig.email} ou par téléphone au ${profileConfig.phone} (basé à ${profileConfig.location.fr}). Il est ouvert aux stages et opportunités en Génie Logiciel, Full-Stack et IA.`,
        },
      },
    ];
  }, []);

  const quickPrompts =
    lang === 'en'
      ? [
          'Explain the Holcim Maroc RAG architecture',
          'What Software Engineering projects has he built?',
          'How did he use GraphSAGE for fraud detection?',
          'Education, certifications & contact info',
        ]
      : [
          'Explique l’architecture RAG chez Holcim Maroc',
          'Quels projets Génie Logiciel a-t-il réalisés ?',
          'Comment fonctionne son projet fraude avec GraphSAGE ?',
          'Formation, certifications & contact',
        ];

  const handleSend = (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isThinking) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsThinking(true);

    const normalized = query.toLowerCase();
    const scored = knowledgeBase
      .map((chunk) => ({
        chunk,
        score: chunk.keywords.reduce(
          (acc, kw) => (normalized.includes(kw) ? acc + 1 : acc),
          0
        ),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    window.setTimeout(() => {
      let replyText: string;
      let sources: string[];

      if (scored.length > 0) {
        const top = scored.slice(0, 2);
        replyText = top.map((t) => t.chunk.answer[lang]).join('\n\n');
        sources = top.map((t) => t.chunk.sourceLabel);
      } else {
        replyText =
          lang === 'en'
            ? `Amine combines Full-Stack Software Engineering (Java 17, Spring Boot, Spring Security/JWT, React, TypeScript, PostgreSQL, JUnit/Mockito) with Applied AI (RAG with Spring AI & pgvector, PyTorch, GraphSAGE, YOLO/CNN, OpenCV, Scikit-learn). Try asking specifically about Holcim Maroc, ABHS, DevTrack, HelpDesk Pro, Fraud Detection, or his certifications!`
            : `Amine réunit deux expertises complémentaires : Génie Logiciel Full-Stack (Java 17, Spring Boot, Spring Security/JWT, React, TypeScript, PostgreSQL, JUnit/Mockito) et IA Appliquée (RAG avec Spring AI & pgvector, PyTorch, GraphSAGE, YOLO/CNN, OpenCV, Scikit-learn). Essayez de demander des détails sur Holcim Maroc, ABHS, DevTrack, HelpDesk Pro ou la détection de fraudes !`;
        sources = ['Profile · Unified Overview'];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: replyText,
          sources,
        },
      ]);
      setIsThinking(false);
    }, 360);
  };

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="assistant-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header" style={{ marginBottom: '12px', paddingBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="assistant-avatar">
              <Sparkles size={17} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>
                {lang === 'en' ? 'Portfolio RAG Explorer' : 'Explorateur RAG du Portfolio'}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {lang === 'en'
                  ? 'Retrieves grounded answers directly from both CVs'
                  : 'Réponses contextualisées extraites des deux CVs'}
              </div>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close assistant">
            <X size={16} />
          </button>
        </div>

        <div className="assistant-prompts">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="prompt-chip"
              onClick={() => handleSend(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="assistant-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-row ${msg.role}`}>
              <div className="chat-icon">
                {msg.role === 'assistant' ? <Bot size={15} /> : <User size={15} />}
              </div>
              <div className="chat-bubble">
                <div style={{ whiteSpace: 'pre-line' }}>{msg.text}</div>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="chat-sources">
                    <Database size={11} />
                    {msg.sources.map((src) => (
                      <span key={src} className="source-chip">
                        {src}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isThinking && (
            <div className="chat-row assistant">
              <div className="chat-icon">
                <Bot size={15} />
              </div>
              <div className="chat-bubble" style={{ color: 'var(--text-muted)' }}>
                {lang === 'en' ? 'Retrieving CV chunks...' : 'Recherche sémantique dans le CV...'}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          className="assistant-input-bar"
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Ask about RAG, Spring Boot, GraphSAGE, YOLO, ENSA Fès...'
                : 'Question sur RAG, Spring Boot, GraphSAGE, YOLO, ENSA Fès...'
            }
            className="assistant-input"
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '9px 15px' }}>
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
