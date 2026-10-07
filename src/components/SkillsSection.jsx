import React from 'react';
import { motion } from 'framer-motion';
import { BLUEPRINT_SKILLS } from '../data/templateData';

const SectionHeader = ({ title }) => (
  <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
    <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--bp-text-dark)', marginBottom: '0.5rem' }}>
      {title}
    </h2>
    <div style={{ width: '60px', height: '6px', background: 'var(--bp-accent)', margin: '0 auto', borderRadius: '10px' }}></div>
  </div>
);

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
};

const SkillsSection = () => {
  return (
    <section id="skills" style={{ padding: '100px 5%', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <SectionHeader title="Skills & Tools" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        {/* Languages */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--bp-text-dark)' }}>Languages</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {BLUEPRINT_SKILLS.languages.map((skill, index) => (
              <motion.div key={index} variants={itemVariants} style={skillBoxStyle}>
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Frameworks */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--bp-text-dark)' }}>Frameworks</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {BLUEPRINT_SKILLS.frameworks.map((skill, index) => (
              <motion.div key={index} variants={itemVariants} style={skillBoxStyle}>
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tools */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--bp-text-dark)' }}>Tools</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {BLUEPRINT_SKILLS.tools.map((skill, index) => (
              <motion.div key={index} variants={itemVariants} style={skillBoxStyle}>
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

const skillBoxStyle = {
  background: 'var(--bp-glass-bg)',
  border: '1px solid var(--bp-glass-border)',
  padding: '1rem 2rem',
  borderRadius: '12px',
  fontSize: '1.1rem',
  fontWeight: '600',
  color: 'var(--bp-text-dark)',
  boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  cursor: 'default'
};

export default SkillsSection;
