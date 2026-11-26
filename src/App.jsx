import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Section from './components/Section';
import PortfolioGrid from './components/PortfolioGrid';
import ExperienceList from './components/ExperienceList';
import ProjectPreviewModal from './components/ProjectPreviewModal';
import TimelineView from './components/TimelineView';
import portfolioData from './data/portfolioData';

const SKILL_GROUPS = [
  {
    label: 'Backend, .NET & Sistemas',
    items: [
      'C#',
      '.NET (Framework, .NET 6+)',
      'ASP.NET MVC',
      'Windows Forms',
      '.NET MAUI',
      'DevExpress',
      'C++20',
      'Node.js / Serverless (Vercel)',
      'APIs REST',
      'Integração com APIs externas',
      'Desenvolvimento de Sistemas Desktop',
    ],
  },
  {
    label: 'Frontend & Web',
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'HTML', 'CSS', 'Desenvolvimento Web Full Stack'],
  },
  {
    label: 'Banco de Dados & Infra',
    items: [
      'SQL Server',
      'PostgreSQL',
      'Supabase (RLS & RPCs)',
      'SQLite (WAL / FTS5)',
      'Firebird',
      'Modelagem de Banco de Dados',
      'Git',
      'CI/CD (GitHub Actions)',
      'Docker (básico/intermediário)',
      'Arquitetura de Software (boas práticas)',
    ],
  },
  {
    label: 'QA, Automação & IA',
    items: [
      'Vitest',
      'Playwright (E2E)',
      'Automação com Selenium',
      'MCP (Model Context Protocol)',
      'Engenharia de Agentes de IA',
      'Copilot',
      'Claude',
      'Antigravity (ferramentas de IA)',
    ],
  },
];

function App() {
  const [previewItem, setPreviewItem] = useState(null);
  const [activeView, setActiveView] = useState('curriculo');
  const [theme, setTheme] = useState(() => localStorage.getItem('curriculo-theme') || 'light');
  const {
    conhecimentos,
    cursos_extras: cursosExtras,
    experiencias_profissionais: experiencias,
    formacao,
    projetos,
    prototipos,
    sobre,
  } = portfolioData;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('curriculo-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!previewItem) {
      document.body.style.removeProperty('overflow');
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreviewItem(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.removeProperty('overflow');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewItem]);

  const handlePrintPdf = () => {
    if (activeView !== 'curriculo') {
      setActiveView('curriculo');
      setTimeout(() => {
        window.print();
      }, 120);
      return;
    }
    window.print();
  };

  return (
    <>
      <main className="page-shell">
        <div className="portfolio-shell container-bg">
        <nav className="top-nav no-print" aria-label="Navegação do currículo">
          <div className="top-nav-tabs" role="tablist" aria-label="Visualizações">
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'curriculo'}
              className={`nav-tab ${activeView === 'curriculo' ? 'is-active' : ''}`}
              onClick={() => setActiveView('curriculo')}
            >
              Currículo Completo
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'trajetoria'}
              className={`nav-tab ${activeView === 'trajetoria' ? 'is-active' : ''}`}
              onClick={() => setActiveView('trajetoria')}
            >
              Trajetória Animada
            </button>
          </div>

          <div className="top-nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
              title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            <button type="button" className="pdf-button" onClick={handlePrintPdf}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Salvar em PDF
            </button>
          </div>
        </nav>

        <Hero data={portfolioData} />

        {activeView === 'trajetoria' ? (
          <TimelineView experiencias={experiencias} formacao={formacao} />
        ) : (
          <>

        {sobre ? (
          <Section title="Sobre Mim" delay={80}>
            <p className="body-copy">{sobre}</p>
          </Section>
        ) : null}

        {conhecimentos.length ? (
          <Section title="Conhecimentos" delay={140}>
            <div className="skill-groups">
              {SKILL_GROUPS.map((group) => {
                const matched = group.items.filter((skill) => conhecimentos.includes(skill));
                if (!matched.length) return null;
                return (
                  <div className="skill-group" key={group.label}>
                    <h3 className="skill-group-title">{group.label}</h3>
                    <div className="tag-list">
                      {matched.map((skill) => (
                        <span className="skill-tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>
        ) : null}

        {projetos.length ? <PortfolioGrid title="Projetos Pessoais" items={projetos} delay={200} onPreview={setPreviewItem} /> : null}

        {prototipos.length ? <PortfolioGrid title="Protótipos" items={prototipos} delay={260} onPreview={setPreviewItem} /> : null}

        {formacao.length ? (
          <Section title="Formação Acadêmica" delay={320}>
            <div className="stack-list">
              {formacao.map((item) => (
                <article className="project-card" key={`${item.titulo}-${item.instituicao}`}>
                  <h3 className="card-title card-title--small">{item.titulo}</h3>
                  <p className="meta-copy">
                    {item.instituicao} | {item.periodo}
                  </p>
                  {item.status ? <span className="skill-tag skill-tag--small">{item.status}</span> : null}
                </article>
              ))}
            </div>
          </Section>
        ) : null}

        {cursosExtras.length ? (
          <Section title="Cursos Extras" delay={380}>
            <ul className="bullet-list">
              {cursosExtras.map((curso) => (
                <li key={curso}>{curso}</li>
              ))}
            </ul>
          </Section>
        ) : null}

        {experiencias.length ? <ExperienceList items={experiencias} delay={440} /> : null}
          </>
        )}
        </div>
      </main>

      <ProjectPreviewModal item={previewItem} onClose={() => setPreviewItem(null)} />
    </>
  );
}

export default App;
