import React from 'react';

/**
 * MADIX Studio Logo System
 * Supports:
 * - variant: 'full' | 'symbol'
 * - theme: 'dark' (for dark backgrounds) | 'light' (for light backgrounds)
 * - size: 'sm' | 'md' | 'lg'
 */
export default function BrandLogo({
  variant = 'full',
  theme = 'dark',
  size = 'md',
  className = '',
}) {
  const isDarkBg = theme === 'dark';
  const primaryColor = isDarkBg ? '#F8F8F5' : '#101010';
  const secondaryTextColor = isDarkBg ? '#A8A8A3' : '#4A4A46';
  const accentColor = '#B7F34A';
  const symbolBadgeBg = isDarkBg ? 'transparent' : '#101010';

  const dimensions = {
    sm: { icon: 28, fontSize: '1.15rem', subSize: '0.62rem', gap: '0.6rem' },
    md: { icon: 36, fontSize: '1.4rem', subSize: '0.68rem', gap: '0.75rem' },
    lg: { icon: 46, fontSize: '1.75rem', subSize: '0.75rem', gap: '0.9rem' },
  }[size] || { icon: 36, fontSize: '1.4rem', subSize: '0.68rem', gap: '0.75rem' };

  return (
    <span
      className={`madix-logo ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: dimensions.gap,
        userSelect: 'none',
      }}
      aria-label="MADIX Studio"
    >
      {/* Abstract Geometric M Symbol */}
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        {!isDarkBg && (
          <rect width="64" height="64" rx="10" fill={symbolBadgeBg} />
        )}
        {/* Outer architectural M pillars */}
        <path
          d="M10 50V14L25 29L32 22L19 10H10V50Z"
          fill={isDarkBg ? primaryColor : '#F8F8F5'}
        />
        <path
          d="M54 50V14L39 29L32 22L45 10H54V50Z"
          fill={isDarkBg ? primaryColor : '#F8F8F5'}
        />
        {/* Electric Lime inner geometric vector */}
        <path
          d="M21 50L32 35L43 50H35.5L32 44.8L28.5 50H21Z"
          fill={accentColor}
        />
        <polygon points="32,16 36.5,22.5 32,29 27.5,22.5" fill={accentColor} />
      </svg>

      {/* Wordmark (Rendered when variant === 'full') */}
      {variant === 'full' && (
        <span
          style={{
            display: 'flex',
            flexDirection: 'column',
            lineHeight: 1,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: dimensions.fontSize,
              letterSpacing: '0.06em',
              color: primaryColor,
            }}
          >
            MADIX
          </span>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 600,
              fontSize: dimensions.subSize,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: secondaryTextColor,
              marginTop: '3px',
            }}
          >
            Studio
          </span>
        </span>
      )}
    </span>
  );
}