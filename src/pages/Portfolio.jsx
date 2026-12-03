import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Code2, Layers, Target, Compass, Wrench } from 'lucide-react';
import { projectsData } from '../data/projectsData';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/Button';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = [
    'All Projects',
    'Business Websites',
    'E-commerce',
    'Portfolio Websites',
    'Website Redesign',
    'Concept Projects',
  ];

  // Filter logic
  const filteredProjects = projectsData.filter((project) => {
    if (activeFilter === 'All Projects') return true;
    if (activeFilter === 'Concept Projects') return project.isConcept === true;
    return project.category === activeFilter;
  });

  // Close modal with Escape key & lock body scroll when open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* HERO SECTION */}
      <section
        className="section bg-tech-grid"
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          paddingBlock: 'clamp(4rem, 8vw, 6.5rem)',
        }}
      >
        <div className="container">
          <span className="eyebrow">Portfolio &amp; Case Studies</span>
          <h1
            style={{
              fontSize: 'var(--text-hero)',
              maxWidth: '16ch',
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
            }}
          >
            Ideas <span className="text-accent">brought to life.</span>
          </h1>
          <p
            className="text-muted"
            style={{
              fontSize: 'var(--text-lg)',
              maxWidth: '62ch',
              lineHeight: 1.75,
            }}
          >
            Explore our architectural concept projects demonstrating how MADIX Studio approaches design direction, user experience, and modern frontend engineering across industries.
          </p>
        </div>
      </section>

      {/* FILTER BAR & GALLERY */}
      <section className="section">
        <div className="container">
          {/* Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio projects by category"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '3rem',
            }}
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  style={{
                    padding: '0.6rem 1.2rem',
                    borderRadius: 'var(--radius-sm)',
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    backgroundColor: isActive
                      ? 'var(--color-accent)'
                      : 'var(--color-bg-secondary)',
                    color: isActive
                      ? 'var(--color-accent-dark)'
                      : 'var(--color-text-primary)',
                    border: isActive
                      ? '1px solid var(--color-accent)'
                      : '1px solid var(--border-subtle)',
                  }}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '2rem',
            }}
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={(proj) => setSelectedProject(proj)}
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div
              style={{
                padding: '4rem 2rem',
                textAlign: 'center',
                backgroundColor: 'var(--color-bg-secondary)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-muted">No projects found in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section
        className="section bg-tech-grid"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '720px' }}>
          <span className="eyebrow">Your Brand Next</span>
          <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.25rem' }}>
            Have a project in mind?
          </h2>
          <p className="text-muted" style={{ fontSize: 'var(--text-lg)', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Let's design and develop a tailored digital platform built specifically for your business goals.
          </p>
          <Button to="/get-quote" variant="primary" size="lg" icon={ArrowRight}>
            Start Your Project
          </Button>
        </div>
      </section>

      {/* CASE STUDY MODAL */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            backgroundColor: 'rgba(10, 10, 10, 0.86)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
            overflowY: 'auto',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-md)',
              width: '100%',
              maxWidth: '860px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: 'clamp(1.75rem, 4vw, 3rem)',
              position: 'relative',
            }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              style={{
                position: 'sticky',
                top: 0,
                float: 'right',
                backgroundColor: 'var(--color-bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--color-text-primary)',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>

            {/* Case Study Header */}
            <div style={{ marginBottom: '2rem', paddingRight: '3rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--color-accent)',
                  }}
                >
                  {selectedProject.category}
                </span>

                {selectedProject.isConcept && (
                  <span
                    style={{
                      backgroundColor: 'rgba(183, 243, 74, 0.14)',
                      border: '1px solid var(--border-accent)',
                      color: 'var(--color-accent)',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '0.25rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    Concept Project
                  </span>
                )}
              </div>

              <h2 id="case-study-title" style={{ fontSize: 'var(--text-2xl)', marginBottom: '1rem' }}>
                {selectedProject.title}
              </h2>

              <p className="text-muted" style={{ fontSize: 'var(--text-base)', lineHeight: 1.7 }}>
                {selectedProject.overview}
              </p>
            </div>

            {/* Architectural Screenshot / Visual Mockup Banner */}
            <div
              className="bg-tech-grid"
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '2rem',
                marginBottom: '2.5rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span className="text-muted" style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  System Architecture &amp; UI Blueprint
                </span>
                <Layers size={18} className="text-accent" />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '1rem',
                }}
              >
                <div style={{ backgroundColor: 'var(--color-bg-secondary)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-accent)', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>01. Interface</p>
                  <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Responsive Grid &amp; Contrast</p>
                </div>
                <div style={{ backgroundColor: 'var(--color-bg-secondary)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-accent)', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>02. Experience</p>
                  <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Frictionless User Flows</p>
                </div>
                <div style={{ backgroundColor: 'var(--color-bg-secondary)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                  <p style={{ fontSize: '0.7rem', color: 'var(--color-accent)', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>03. Engineering</p>
                  <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>Modular React Architecture</p>
                </div>
              </div>
            </div>

            {/* Case Study Breakdown Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                marginBottom: '2.5rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                  <Target size={18} className="text-accent" />
                  <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>The Challenge</h3>
                </div>
                <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.7 }}>
                  {selectedProject.challenge}
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                  <Compass size={18} className="text-accent" />
                  <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Design Direction</h3>
                </div>
                <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.7 }}>
                  {selectedProject.designDirection}
                </p>
              </div>
            </div>

            {/* Objectives List */}
            <div style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
                Key Project Objectives
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {selectedProject.objectives.map((obj, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: 'var(--text-sm)' }} className="text-muted">
                    <CheckCircle2 size={16} className="text-accent" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Development Approach & Tech Stack */}
            <div
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                padding: '1.75rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
                marginBottom: '2.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                <Wrench size={18} className="text-accent" />
                <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Development Approach
                </h3>
              </div>
              <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                {selectedProject.developmentApproach}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <Code2 size={16} className="text-accent" style={{ marginRight: '0.25rem' }} />
                {selectedProject.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: 'var(--text-xs)',
                      fontFamily: 'var(--font-heading)',
                      backgroundColor: 'var(--color-bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      padding: '0.3rem 0.7rem',
                      borderRadius: 'var(--radius-sm)',
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                Want a similar solution built for your business?
              </p>
              <Button
                to="/get-quote"
                variant="primary"
                size="md"
                icon={ArrowRight}
                onClick={() => setSelectedProject(null)}
              >
                Request Similar Project
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}