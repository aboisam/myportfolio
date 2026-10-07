import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/constants';
import '../styles/global.css';

const Hero = () => {
  return (
    <section id="home" className="section" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '100px'
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1200px',
        width: '100%',
        gap: '4rem',
        flexWrap: 'wrap-reverse'
      }}>
        <div style={{ flex: '1 1 400px' }}>
          <motion.h3 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-muted)' }}
          >
            Hello! It's me,
          </motion.h3>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', marginBottom: '1rem' }}
          >
            {PERSONAL_INFO.name}
          </motion.h1>

          <motion.h3
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ fontSize: '2rem', marginBottom: '1.5rem' }}
          >
            And I'm a <span className="gradient-text">{PERSONAL_INFO.role}</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: '1.8' }}
          >
            {PERSONAL_INFO.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a href="/Document/ABOI CV.pdf" className="btn" target="_blank" rel="noreferrer">
              Download CV
            </a>
          </motion.div>
        </div>

        <motion.div 
          style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center' }}
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: "spring", stiffness: 100 }}
        >
          <img 
            src="/images/ABOI.JPG" 
            alt={PERSONAL_INFO.name} 
            style={{
              width: '100%',
              maxWidth: '450px',
              borderRadius: '30px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
              border: '2px solid var(--glass-border)'
            }} 
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
