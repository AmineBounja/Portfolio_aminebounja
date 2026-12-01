# Mohamed Amine Bounja — Dual-Track Portfolio (Software Engineering & AI)

A modern, bilingual (`EN` / `FR`), dark/light-themed portfolio built with **React**, **TypeScript**, and **Vite** unifying your Software Engineering and Artificial Intelligence CVs.

## Key Features
- **Portfolio Lens Switcher:** Switch between **Unified (SE + AI)**, **Software Engineering**, and **AI & Data Science** views.
- **Bilingual (EN / FR):** Instant English and French toggle across all sections.
- **Interactive Project Case Studies:** Click any project to inspect its architecture notes, contributions, and full tech stack.
- **Tailored CV / Resume Preview & PDF Export:** Open the **CV** modal to preview and print/save a PDF of your Unified, Software-focused, or AI-focused resume.
- **Dark & Light Themes:** Persisted cleanly via CSS variables.

## Quick Start
```bash
npm install
npm run dev
```

## Customization
Update `src/data/portfolioData.ts` to add your exact **LinkedIn** and **GitHub** URLs inside `profileConfig`:
```ts
export const profileConfig = {
  ...
  linkedinUrl: 'https://www.linkedin.com/in/your-handle',
  githubUrl: 'https://github.com/your-handle',
};
```
Once `linkedinUrl` and `githubUrl` are filled in, the LinkedIn and GitHub buttons appear automatically in the Contact section.
