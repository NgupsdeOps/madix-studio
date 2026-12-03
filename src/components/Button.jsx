import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable MADIX Studio Button Component
 * Supports variants: 'primary' | 'secondary' | 'outline'
 * Can render as a router <Link>, standard <a href>, or <button>
 */
export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  ...props
}) {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.6rem',
    fontFamily: 'var(--font-heading)',
    fontWeight: 600,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    borderRadius: 'var(--radius-sm)',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
    border: '1px solid transparent',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  };

  const sizes = {
    sm: { padding: '0.5rem 1rem', fontSize: 'var(--text-xs)' },
    md: { padding: '0.75rem 1.5rem', fontSize: 'var(--text-sm)' },
    lg: { padding: '1rem 2rem', fontSize: 'var(--text-base)' },
  }[size] || sizes.md;

  const variants = {
    primary: {
      backgroundColor: 'var(--color-accent)',
      color: 'var(--color-accent-dark)',
      borderColor: 'var(--color-accent)',
    },
    secondary: {
      backgroundColor: 'var(--color-bg-secondary)',
      color: 'var(--color-text-primary)',
      borderColor: 'var(--border-subtle)',
    },
    outline: {
      backgroundColor: 'transparent',
      color: 'var(--color-text-primary)',
      borderColor: 'var(--border-strong)',
    },
  }[variant] || variants.primary;

  const combinedStyle = { ...baseStyles, ...sizes, ...variants };

  // Hover handlers for smooth interactivity
  const handleMouseEnter = (e) => {
    if (variant === 'primary') {
      e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    } else if (variant === 'secondary') {
      e.currentTarget.style.borderColor = 'var(--border-accent)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    } else if (variant === 'outline') {
      e.currentTarget.style.borderColor = 'var(--color-accent)';
      e.currentTarget.style.color = 'var(--color-accent)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    }
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.backgroundColor = variants.backgroundColor;
    e.currentTarget.style.borderColor = variants.borderColor;
    e.currentTarget.style.color = variants.color;
    e.currentTarget.style.transform = 'translateY(0)';
  };

  const content = (
    <>
      {children}
      {Icon && <Icon size={16} />}
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        style={combinedStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={className}
        {...props}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        style={combinedStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={className}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      style={combinedStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={className}
      {...props}
    >
      {content}
    </button>
  );
}