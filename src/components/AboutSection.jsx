import React from 'react';
import { motion } from 'framer-motion';
import { BLUEPRINT_INFO } from '../data/templateData';

const SectionHeader = ({ title }) => (
  <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
    <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--bp-text-dark)', marginBottom: '0.5rem' }}>
      {title}
    </h2>
    <div style={{ width: '60px', height: '6px', background: 'var(--bp-accent)', margin: '0 auto', borderRadius: '10px' }}></div>
  </div>
);

const AboutSection = () => {
  return (
    <section id="about" style={{ padding: '100px 5%', maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <SectionHeader title="About Me" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        style={{
          background: 'var(--bp-glass-bg)',
          border: '1px solid var(--bp-glass-border)',
          borderRadius: '24px',
          padding: '3rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.02)'
        }}
      >
        <p style={{ fontSize: '1.2rem', color: 'var(--bp-text-muted)', lineHeight: '1.8', marginBottom: '3rem', textAlign: 'center' }}>
          {BLUEPRINT_INFO.bio}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
          <div style={detailBlockStyle}>
            <span style={labelStyle}>Nationality</span>
            <span style={valueStyle}>{BLUEPRINT_INFO.nationality}</span>
          </div>
          <div style={detailBlockStyle}>
            <span style={labelStyle}>Languages</span>
            <span style={valueStyle}>{BLUEPRINT_INFO.languages}</span>
          </div>
          <div style={detailBlockStyle}>
            <span style={labelStyle}>Gender</span>
            <span style={valueStyle}>{BLUEPRINT_INFO.gender}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const detailBlockStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  background: 'rgba(255, 255, 255, 0.5)',
  padding: '1.5rem 2.5rem',
  borderRadius: '16px',
  minWidth: '200px'
};

const labelStyle = {
  fontSize: '0.9rem',
  color: 'var(--bp-text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '1px',
  marginBottom: '0.5rem',
  fontWeight: '600'
};

const valueStyle = {
  fontSize: '1.2rem',
  color: 'var(--bp-text-dark)',
  fontWeight: '700'
};

export default AboutSection;
