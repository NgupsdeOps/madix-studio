import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS_DATA } from '../data/projectsData';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(PROJECTS_DATA.map((project) => project.category))];

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === selectedCategory);

  return (
    <main className="portfolio-page">
      <section className="blog-hero">
        <div className="container">
          <p className="eyebrow">PORTFOLIO · LIVE WORK</p>
          <h1>Whole stories, not just screenshots.</h1>
          <p className="blog-hero-subtitle">
            Real websites and booking platforms designed, built, and deployed by
            MADIX Studio for businesses in Johannesburg South and beyond.
          </p>

          <div className="blog-filter-bar" role="group" aria-label="Filter projects by industry">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`blog-filter-btn ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container portfolio-stories-list">
          {visibleProjects.map((project, index) => (
            <article key={project.id} className="portfolio-story-card">
              <div className="portfolio-story-header">
                <div>
                  <div className="blog-card-top">
                    <span className="blog-pill">{project.category}</span>
                    <span className="blog-meta">
                      Case Study 0{index + 1} · {project.location}
                    </span>
                  </div>
                  <h2>{project.title}</h2>
                  <p className="portfolio-story-summary">{project.summary}</p>
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Visit Live Site ↗
                  </a>
                )}
              </div>

              <div className="story-steps">
                <div>
                  <span>01 · The Challenge</span>
                  <h3>What needed solving</h3>
                  <p>{project.challenge}</p>
                </div>

                <div>
                  <span>02 · What We Built</span>
                  <h3>The solution delivered</h3>
                  <p>{project.solution}</p>
                </div>

                <div>
                  <span>03 · Key Deliverables</span>
                  <h3>Built for real-world use</h3>
                  <ul className="portfolio-highlights-list">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="portfolio-story-footer">
                <div className="portfolio-tech-tags">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="portfolio-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <Link to="/get-quote" className="blog-read-link">
                  Build something similar →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}