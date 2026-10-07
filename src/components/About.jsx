import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO, CERTIFICATIONS } from '../data/constants';

const About = () => {
  return (
    <section id="about" className="section glass" style={{ margin: '0 5%', borderRadius: '30px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: '1.8' }}
        >
          {PERSONAL_INFO.description}
        </motion.p>

        <motion.h3 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ fontSize: '1.8rem', marginBottom: '2rem' }}
        >
          Certifications
        </motion.h3>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '1.5rem 2.5rem',
                borderRadius: '15px',
                border: '1px solid var(--glass-border)',
                minWidth: '250px'
              }}
            >
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--accent-color)' }}>{cert.title}</h4>
              <p style={{ color: 'var(--text-muted)' }}>{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
