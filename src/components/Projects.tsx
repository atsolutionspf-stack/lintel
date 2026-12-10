import { site } from '../config/site';
import { SheetLabel } from './SheetLabel';

export function Projects() {
  const t = site.projects;
  return (
    <section id="proyectos" className="section projects">
      <div className="container">
        <header className="section-head" data-reveal>
          <SheetLabel n={5} />
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </header>
        <ul className="projects__list">
          {t.items.map((p) => (
            <li key={p.name} className="project-card" data-reveal>
              <img className="project-card__img" src={p.image} alt={p.imageAlt} width={960} height={600} loading="lazy" decoding="async" />
              <p className="project-card__sector">{p.sector}</p>
              <h3>{p.name}</h3>
              <p className="project-card__text">{p.text}</p>
              <p className="project-card__url">{p.url.replace(/^https?:\/\//, '')}</p>
              <a className="btn btn--ghost" href={p.url} target="_blank" rel="noopener">
                {t.cta} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
