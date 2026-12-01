import type { Language } from '../types';

interface ArchitectureDiagramProps {
  id: string;
  lang: Language;
  compact?: boolean;
}

export function ArchitectureDiagram({ id, lang, compact = false }: ArchitectureDiagramProps) {
  const height = compact ? 98 : 136;

  switch (id) {
    case 'holcim':
      return (
        <svg viewBox="0 0 520 110" className="arch-svg" style={{ height }} aria-hidden="true">
          <defs>
            <linearGradient id="holcimGrad" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <rect x="8" y="24" width="96" height="58" rx="10" className="svg-box" />
          <text x="56" y="48" textAnchor="middle" className="svg-title">PDF Docs</text>
          <text x="56" y="65" textAnchor="middle" className="svg-sub">PDFBox</text>

          <line x1="104" y1="53" x2="132" y2="53" stroke="url(#holcimGrad)" strokeWidth="2" />
          <rect x="132" y="24" width="112" height="58" rx="10" className="svg-box" />
          <text x="188" y="48" textAnchor="middle" className="svg-title">Embeddings</text>
          <text x="188" y="65" textAnchor="middle" className="svg-sub">pgvector</text>

          <line x1="244" y1="53" x2="272" y2="53" stroke="url(#holcimGrad)" strokeWidth="2" />
          <rect x="272" y="24" width="114" height="58" rx="10" className="svg-box-accent" />
          <text x="329" y="48" textAnchor="middle" className="svg-title">Spring AI RAG</text>
          <text x="329" y="65" textAnchor="middle" className="svg-sub">OpenAI / Ollama</text>

          <line x1="386" y1="53" x2="414" y2="53" stroke="url(#holcimGrad)" strokeWidth="2" />
          <rect x="414" y="24" width="98" height="58" rx="10" className="svg-box" />
          <text x="463" y="48" textAnchor="middle" className="svg-title">React MUI</text>
          <text x="463" y="65" textAnchor="middle" className="svg-sub">
            {lang === 'en' ? 'Grounded UI' : 'Réponses RAG'}
          </text>
        </svg>
      );

    case 'fraud-detection':
      return (
        <svg viewBox="0 0 420 110" className="arch-svg" style={{ height }} aria-hidden="true">
          <line x1="56" y1="30" x2="112" y2="55" className="svg-edge" />
          <line x1="56" y1="82" x2="112" y2="55" className="svg-edge" />
          <line x1="112" y1="55" x2="165" y2="30" className="svg-edge-alert" />
          <line x1="112" y1="55" x2="165" y2="82" className="svg-edge" />

          <circle cx="56" cy="30" r="11" className="svg-node" />
          <circle cx="56" cy="82" r="11" className="svg-node" />
          <circle cx="112" cy="55" r="14" className="svg-node-alert" />
          <circle cx="165" cy="30" r="11" className="svg-node-alert" />
          <circle cx="165" cy="82" r="11" className="svg-node" />

          <line x1="184" y1="55" x2="216" y2="55" className="svg-edge-cyan" />
          <rect x="216" y="25" width="92" height="60" rx="10" className="svg-box-accent" />
          <text x="262" y="49" textAnchor="middle" className="svg-title">GraphSAGE</text>
          <text x="262" y="66" textAnchor="middle" className="svg-sub">PyTorch GNN</text>

          <line x1="308" y1="55" x2="328" y2="55" className="svg-edge-cyan" />
          <rect x="328" y="25" width="84" height="60" rx="10" className="svg-box" />
          <text x="370" y="49" textAnchor="middle" className="svg-title">FastAPI</text>
          <text x="370" y="66" textAnchor="middle" className="svg-sub">React UI</text>
        </svg>
      );

    case 'devtrack':
      return (
        <svg viewBox="0 0 420 110" className="arch-svg" style={{ height }} aria-hidden="true">
          <rect x="12" y="14" width="122" height="82" rx="9" className="svg-box" />
          <text x="24" y="32" className="svg-sub">TO DO</text>
          <rect x="22" y="40" width="102" height="20" rx="5" className="svg-pill" />
          <rect x="22" y="66" width="102" height="20" rx="5" className="svg-pill" />

          <rect x="148" y="14" width="122" height="82" rx="9" className="svg-box-accent" />
          <text x="160" y="32" className="svg-sub">IN PROGRESS</text>
          <rect x="158" y="40" width="102" height="22" rx="5" className="svg-pill-accent" />
          <rect x="158" y="68" width="84" height="18" rx="5" className="svg-pill" />

          <rect x="284" y="14" width="124" height="82" rx="9" className="svg-box" />
          <text x="296" y="32" className="svg-sub">DONE · JWT RBAC</text>
          <rect x="294" y="40" width="104" height="20" rx="5" className="svg-pill-green" />
          <text x="346" y="78" textAnchor="middle" className="svg-sub">Spring + Postgres</text>
        </svg>
      );

    case 'product-recognition':
      return (
        <svg viewBox="0 0 420 110" className="arch-svg" style={{ height }} aria-hidden="true">
          <rect x="16" y="16" width="134" height="78" rx="10" className="svg-box" />
          <rect x="34" y="28" width="60" height="52" rx="4" className="svg-bbox" />
          <rect x="34" y="20" width="52" height="13" rx="3" className="svg-bbox-tag" />
          <text x="60" y="30" textAnchor="middle" className="svg-bbox-text">YOLO</text>
          <rect x="102" y="42" width="36" height="38" rx="4" className="svg-bbox-sec" />

          <line x1="150" y1="55" x2="180" y2="55" className="svg-edge-cyan" />
          <rect x="180" y="24" width="106" height="62" rx="10" className="svg-box-accent" />
          <text x="233" y="49" textAnchor="middle" className="svg-title">CNN + PyTorch</text>
          <text x="233" y="66" textAnchor="middle" className="svg-sub">OpenCV Prep</text>

          <line x1="286" y1="55" x2="314" y2="55" className="svg-edge-cyan" />
          <rect x="314" y="24" width="90" height="62" rx="10" className="svg-box" />
          <text x="359" y="49" textAnchor="middle" className="svg-title">Class ID</text>
          <text x="359" y="66" textAnchor="middle" className="svg-sub">Scikit-learn</text>
        </svg>
      );

    case 'helpdesk-pro':
      return (
        <svg viewBox="0 0 420 110" className="arch-svg" style={{ height }} aria-hidden="true">
          <rect x="14" y="26" width="96" height="58" rx="10" className="svg-box" />
          <text x="62" y="50" textAnchor="middle" className="svg-title">REST API</text>
          <text x="62" y="67" textAnchor="middle" className="svg-sub">Swagger UI</text>

          <line x1="110" y1="55" x2="146" y2="55" className="svg-edge-cyan" />
          <rect x="146" y="26" width="118" height="58" rx="10" className="svg-box-accent" />
          <text x="205" y="50" textAnchor="middle" className="svg-title">JWT Security</text>
          <text x="205" y="67" textAnchor="middle" className="svg-sub">Priority Routing</text>

          <line x1="264" y1="55" x2="298" y2="55" className="svg-edge-cyan" />
          <rect x="298" y="26" width="108" height="58" rx="10" className="svg-box" />
          <text x="352" y="50" textAnchor="middle" className="svg-title">PostgreSQL</text>
          <text x="352" y="67" textAnchor="middle" className="svg-sub">JUnit + Mockito</text>
        </svg>
      );

    case 'ecommerce':
      return (
        <svg viewBox="0 0 420 110" className="arch-svg" style={{ height }} aria-hidden="true">
          <rect x="14" y="24" width="110" height="62" rx="10" className="svg-box" />
          <text x="69" y="49" textAnchor="middle" className="svg-title">React Store</text>
          <text x="69" y="66" textAnchor="middle" className="svg-sub">Catalog &amp; Cart</text>

          <line x1="124" y1="55" x2="156" y2="55" className="svg-edge-cyan" />
          <rect x="156" y="24" width="118" height="62" rx="10" className="svg-box-accent" />
          <text x="215" y="49" textAnchor="middle" className="svg-title">JWT Auth</text>
          <text x="215" y="66" textAnchor="middle" className="svg-sub">ADMIN / USER</text>

          <line x1="274" y1="55" x2="306" y2="55" className="svg-edge-cyan" />
          <rect x="306" y="24" width="100" height="62" rx="10" className="svg-box" />
          <text x="356" y="49" textAnchor="middle" className="svg-title">Spring JPA</text>
          <text x="356" y="66" textAnchor="middle" className="svg-sub">MySQL Orders</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 420 110" className="arch-svg" style={{ height }} aria-hidden="true">
          <rect x="14" y="26" width="112" height="58" rx="10" className="svg-box" />
          <text x="70" y="50" textAnchor="middle" className="svg-title">Pandas / EDA</text>
          <text x="70" y="67" textAnchor="middle" className="svg-sub">Encoding</text>

          <line x1="126" y1="55" x2="158" y2="55" className="svg-edge-cyan" />
          <rect x="158" y="26" width="112" height="58" rx="10" className="svg-box-accent" />
          <text x="214" y="50" textAnchor="middle" className="svg-title">Scikit-learn</text>
          <text x="214" y="67" textAnchor="middle" className="svg-sub">Classifiers</text>

          <line x1="270" y1="55" x2="302" y2="55" className="svg-edge-cyan" />
          <rect x="302" y="26" width="104" height="58" rx="10" className="svg-box" />
          <text x="354" y="50" textAnchor="middle" className="svg-title">Matplotlib</text>
          <text x="354" y="67" textAnchor="middle" className="svg-sub">Feature Impact</text>
        </svg>
      );
  }
}
