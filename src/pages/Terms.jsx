import React from 'react';
export default function Terms() {
  return (
    <div className="section" style={{ minHeight: '70vh' }}>
      <div className="container">
        <span className="eyebrow">Legal</span>
        <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1rem' }}>Terms and Conditions</h1>
        <p className="text-muted" style={{ maxWidth: '60ch' }}>
          Standard terms governing website design, development, and digital services provided by MADIX Studio.
        </p>
      </div>
    </div>
  );
}