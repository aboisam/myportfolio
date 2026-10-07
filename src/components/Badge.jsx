import React from 'react';

const Badge = ({ children, style }) => {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '0.4rem 1rem',
      borderRadius: '50px',
      fontSize: '0.85rem',
      fontWeight: '600',
      background: 'var(--bp-accent-light)',
      color: 'var(--bp-accent)',
      border: '1px solid rgba(59, 130, 246, 0.1)',
      ...style
    }}>
      {children}
    </span>
  );
};

export default Badge;
