import { useMemo, useState } from 'react';
import { projects } from '../data';
import TiltCard from '../TiltCard';

const filters = ['all', 'web', 'java', 'react'];

export default function Projects() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return projects.filter((p) => {
      const matchFilter = filter === 'all' || p.category === filter;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchFilter && matchQuery;
    });
  }, [query, filter]);

  return (
    <section className="section projects" id="projects">
      <div className="container section-header reveal">
        <span className="section-tag">Projects</span>
        <h2>Featured Work</h2>
        <p>High-quality project showcases built with strong architecture and modern UI design.</p>
      </div>
      <div className="container projects-controls reveal">
        <div className="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
          />
        </div>
        <div className="filter-buttons">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="container project-grid">
        {filtered.map((project) => (
          <TiltCard
            key={project.id}
            className="glass-card project-card reveal"
            maxTilt={7}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="project-image-wrap">
              <img src={project.image} alt={project.title} loading="lazy" />
              <span className="project-category-badge">{project.category}</span>
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-actions">
                <a href={project.github} className="btn btn-tertiary">GitHub</a>
                <a
                  href={project.live}
                  target={project.live.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </TiltCard>
        ))}
        {filtered.length === 0 && (
          <p className="reveal visible" style={{ color: 'var(--muted)', gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
            No projects match your search.
          </p>
        )}
      </div>
    </section>
  );
}
