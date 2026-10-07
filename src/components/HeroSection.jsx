import React from 'react';
import { motion } from 'framer-motion';
import { BLUEPRINT_INFO, BLUEPRINT_SOCIALS } from '../data/templateData';
import AnimatedTitle from './AnimatedTitle';

const HeroSection = () => {
  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 5% 50px',
      position: 'relative',
      zIndex: 1
    }}>
      <div style={{
        maxWidth: '1200px',
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '4rem',
        flexWrap: 'wrap-reverse'
      }}>
        
        {/* Left Column: Text & Call to Actions */}
        <div style={{ flex: '1 1 500px' }}>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ fontSize: '1.2rem', color: 'var(--bp-text-muted)', marginBottom: '0.5rem' }}
          >
            My Name is
          </motion.h3>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ 
              fontSize: 'clamp(3.5rem, 8vw, 6rem)', 
              fontWeight: '800', 
              color: 'var(--bp-text-dark)',
              lineHeight: '1.1',
              marginBottom: '1.5rem',
              letterSpacing: '-0.03em'
            }}
          >
            {BLUEPRINT_INFO.name}.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ marginBottom: '2.5rem' }}
          >
            <AnimatedTitle roles={BLUEPRINT_INFO.roles} />
          </motion.div>

          {/* Social Links Row */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}
          >
            {BLUEPRINT_SOCIALS.map((social, index) => (
              <a 
                key={index} 
                href={social.url} 
                target="_blank" 
                rel="noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '45px',
                  height: '45px',
                  borderRadius: '12px',
                  border: '1px solid var(--bp-text-dark)',
                  color: 'var(--bp-text-dark)',
                  fontSize: '1.2rem',
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {social.icon}
              </a>
            ))}
          </motion.div>

          {/* Download Resume Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a 
              href="/Document/ABOI CV.pdf" 
              target="_blank" 
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                background: 'var(--bp-text-dark)',
                color: '#fff',
                padding: '1rem 2rem',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '1rem',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(15, 23, 42, 0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right Column: Avatar Graphic */}
        <motion.div 
          style={{ flex: '1 1 350px', display: 'flex', justifyContent: 'center' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          <img 
            src="/images/ABOI.JPG" 
            alt={BLUEPRINT_INFO.name} 
            style={{
              width: '100%',
              maxWidth: '400px',
              borderRadius: '20px',
              border: '4px solid var(--bp-text-dark)',
              boxShadow: '10px 10px 0px var(--bp-accent)',
              transition: 'transform 0.3s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translate(-5px, -5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translate(0, 0)'}
          />
        </motion.div>
        
      </div>
    </section>
  );
};

export default HeroSection;
