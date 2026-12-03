import React from 'react';
import { ArrowUpRight, Layers, ShoppingBag, Briefcase, User, RefreshCw } from 'lucide-react';

export default function ProjectCard({ project, onOpenCaseStudy }) {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'E-commerce':
        return ShoppingBag;
      case 'Portfolio Websites':
        return User;
      case 'Website Redesign':
        return RefreshCw;
      default:
        return Briefcase;
    }
  };

  const CategoryIcon = getCategoryIcon(project.category);

  return (
    <article
      style={{
        backgroundColor: 'var(--color-bg-secondary)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform var(--transition-fast), border-color var(--transition-fast)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.borderColor = 'var(--border-accent)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'var(--border-subtle)';
      }}
    >
      {/* Architectural Wireframe / Concept Visual Header */}
      <div
        className="bg-tech-grid"
        style={{
          height: '230px',
          backgroundColor: '#161616',
          borderBottom: '1px solid var(--border-subtle)',
          position: 'relative',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}
      >
        {/* Top Row: Category Icon & Concept Badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2 }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-bg-secondary)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-accent)',
            }}
          >
            <CategoryIcon size={18} />
          </div>

          {project.isConcept && (
            <span
              style={{
                backgroundColor: 'rgba(183, 243, 74, 0.14)',
                border: '1px solid var(--border-accent)',
                color: 'var(--color-accent)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.7rem',
                fontWeight: 700,
                padding: '0.3rem 0.7rem',
                borderRadius: 'var(--radius-sm)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              Concept Project
            </span>
          )}
        </div>

        {/* Stylized UI Wireframe Preview Graphic */}
        <div
          aria-hidden="true"
          style={{
            marginTop: 'auto',
            backgroundColor: 'var(--color-bg-secondary)',
            border: '1px solid var(--border-subtle)',
            borderBottom: 'none',
            borderRadius: '6px 6px 0 0',
            padding: '0.9rem 1rem',
            transform: 'translateY(6px)',
          }}
        >
          <div style={{ display: 'flex', gap: '5px', marginBottom: '0.75rem' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'var(--color-accent)' }} />
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'rgba(248,248,245,0.2)' }} />
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'rgba(248,248,245,0.2)' }} />
          </div>
          <div style={{ width: '55%', height: '8px', backgroundColor: 'rgba(248,248,245,0.25)', borderRadius: '2px', marginBottom: '0.5rem' }} />
          <div style={{ width: '80%', height: '6px', backgroundColor: 'rgba(248,248,245,0.1)', borderRadius: '2px', marginBottom: '0.75rem' }} />
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <div style={{ width: '64px', height: '16px', backgroundColor: 'var(--color-accent)', borderRadius: '2px', opacity: 0.85 }} />
            <div style={{ width: '64px', height: '16px', border: '1px solid var(--border-strong)', borderRadius: '2px' }} />
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-heading)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--color-accent)',
              marginBottom: '0.5rem',
            }}
          >
            {project.category}
          </span>

          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
            {project.title}
          </h3>

          <p
            className="text-muted"
            style={{
              fontSize: 'var(--text-sm)',
              lineHeight: 1.65,
              marginBottom: '1.75rem',
            }}
          >
            {project.shortDescription}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            width: '100%',
            padding: '0.75rem 1.25rem',
            backgroundColor: 'transparent',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--color-text-primary)',
            fontFamily: 'var(--font-heading)',
            fontSize: 'var(--text-xs)',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            cursor: 'pointer',
            transition: 'all var(--transition-fast)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-accent)';
            e.currentTarget.style.color = 'var(--color-accent)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-strong)';
            e.currentTarget.style.color = 'var(--color-text-primary)';
          }}
        >
          View Case Study
          <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}