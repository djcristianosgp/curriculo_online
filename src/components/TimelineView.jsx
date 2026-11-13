import { useEffect, useRef, useState } from 'react';

const MONTHS_PT = {
  jan: 0,
  fev: 1,
  mar: 2,
  abr: 3,
  mai: 4,
  jun: 5,
  jul: 6,
  ago: 7,
  set: 8,
  out: 9,
  nov: 10,
  dez: 11,
};

function extractStartYear(periodo = '') {
  const match = periodo.match(/\b(19|20)\d{2}\b/);
  return match ? Number(match[0]) : 0;
}

function extractStartSortKey(periodo = '') {
  const year = extractStartYear(periodo);
  const monthMatch = periodo.toLowerCase().match(/\b(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\b/);
  const month = monthMatch ? MONTHS_PT[monthMatch[1]] : 0;
  return year * 12 + month;
}

function buildChronologicalMilestones(experiencias = [], formacao = []) {
  const expItems = experiencias.map((item) => ({
    id: `exp-${item.cargo}-${item.empresa}-${item.periodo}`,
    type: 'experiencia',
    year: extractStartYear(item.periodo),
    sortKey: extractStartSortKey(item.periodo),
    title: item.cargo,
    organization: item.empresa,
    periodo: item.periodo,
    duracao: item.duracao,
    local: item.local,
    competencias: item.competencias,
    descricao: item.descricao,
  }));

  const eduItems = formacao.map((item) => ({
    id: `edu-${item.titulo}-${item.instituicao}`,
    type: 'formacao',
    year: extractStartYear(item.periodo),
    sortKey: extractStartSortKey(item.periodo),
    title: item.titulo,
    organization: item.instituicao,
    periodo: item.periodo,
    status: item.status,
    descricao: 'Formação acadêmica em Análise e Desenvolvimento de Sistemas, consolidando a base em engenharia de software e banco de dados.',
  }));

  return [...expItems, ...eduItems].sort((a, b) => a.sortKey - b.sortKey);
}

function TimelineView({ experiencias, formacao }) {
  const milestones = buildChronologicalMilestones(experiencias, formacao);
  const [visibleIds, setVisibleIds] = useState(() => new Set(milestones.slice(0, 1).map((m) => m.id)));
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef(null);
  const itemRefs = useRef(new Map());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-milestone-id');
            if (id) {
              setVisibleIds((prev) => {
                if (prev.has(id)) return prev;
                const next = new Set(prev);
                next.add(id);
                return next;
              });
            }
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [milestones.length]);

  useEffect(() => {
    const updateProgress = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalScrollable = rect.height - viewportHeight * 0.45;
      if (totalScrollable <= 0) {
        setScrollProgress(100);
        return;
      }
      const scrolled = viewportHeight * 0.55 - rect.top;
      const pct = Math.max(0, Math.min(100, (scrolled / totalScrollable) * 100));
      setScrollProgress(pct);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <section className="trajectory-page" aria-label="Trajetória Profissional Cronológica">
      <div className="trajectory-intro">
        <span className="trajectory-badge">2005 — Atual</span>
        <h2 className="section-header trajectory-title">Trajetória Profissional</h2>
        <p className="body-copy trajectory-subtitle">
          Role a página para acompanhar a evolução cronológica da minha carreira: do primeiro estágio em atendimento e
          operações até a atuação como Desenvolvedor de Software Full Stack &amp; .NET.
        </p>
      </div>

      <div className="trajectory-timeline" ref={containerRef}>
        <div className="trajectory-spine" aria-hidden="true">
          <div className="trajectory-spine-fill" style={{ height: `${scrollProgress}%` }} />
        </div>

        {milestones.map((item, index) => {
          const isVisible = visibleIds.has(item.id);
          const sideClass = index % 2 === 0 ? 'trajectory-item--left' : 'trajectory-item--right';
          const typeClass = item.type === 'formacao' ? 'trajectory-card--edu' : '';

          return (
            <article
              key={item.id}
              data-milestone-id={item.id}
              ref={(el) => {
                if (el) itemRefs.current.set(item.id, el);
                else itemRefs.current.delete(item.id);
              }}
              className={`trajectory-item ${sideClass} ${isVisible ? 'is-visible' : ''}`}
            >
              <div className="trajectory-node" aria-hidden="true">
                <span className="trajectory-year">{item.year}</span>
              </div>

              <div className={`project-card trajectory-card ${typeClass}`}>
                <div className="trajectory-card-header">
                  <span className={`skill-tag skill-tag--small ${item.type === 'formacao' ? 'tag-edu' : ''}`}>
                    {item.type === 'formacao' ? 'Formação Acadêmica' : item.duracao || 'Experiência'}
                  </span>
                  <span className="trajectory-period">{item.periodo}</span>
                </div>

                <h3 className="card-title card-title--small">{item.title}</h3>
                <p className="meta-copy trajectory-org">{item.organization}</p>

                {item.local ? <p className="meta-copy trajectory-local">{item.local}</p> : null}
                {item.descricao ? <p className="body-copy trajectory-desc">{item.descricao}</p> : null}
                {item.competencias ? (
                  <p className="skills-copy trajectory-skills">
                    <strong>Competências:</strong> {item.competencias}
                  </p>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default TimelineView;
