import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BLUEPRINT_NAV } from '../data/templateData';

const FloatingDock = () => {
  const [activeId, setActiveId] = useState('home');

  // Simple scroll listener to change active nav state
  useEffect(() => {
    const handleScroll = () => {
      const sections = BLUEPRINT_NAV.map(nav => document.getElementById(nav.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveId(section.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // offset for the dock
        behavior: 'smooth'
      });
      setActiveId(id);
    }
  };

  return (
    <motion.div 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        padding: '0.5rem',
        borderRadius: '50px',
        background: 'var(--bp-glass-bg)',
        backdropFilter: 'blur(10px)',
        border: '1px solid var(--bp-glass-border)',
        boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
        gap: '0.5rem'
      }}
    >
      {BLUEPRINT_NAV.map((item) => {
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleClick(e, item.id)}
            title={item.name}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              color: isActive ? 'var(--bp-accent)' : 'var(--bp-text-muted)',
              background: isActive ? 'var(--bp-accent-light)' : 'transparent',
              fontSize: '1.2rem',
              transition: 'all 0.2s ease-in-out',
            }}
            onMouseOver={(e) => {
              if(!isActive) {
                e.currentTarget.style.color = 'var(--bp-text-dark)';
                e.currentTarget.style.transform = 'scale(1.1)';
              }
            }}
            onMouseOut={(e) => {
              if(!isActive) {
                e.currentTarget.style.color = 'var(--bp-text-muted)';
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
            onMouseUp={(e) => e.currentTarget.style.transform = isActive ? 'scale(1)' : 'scale(1.1)'}
          >
            {item.icon}
            {isActive && (
              <motion.div 
                layoutId="activeBorder"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  border: '2px solid var(--bp-accent)'
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </a>
        );
      })}
    </motion.div>
  );
};

export default FloatingDock;
