import React from 'react';
import { motion } from 'framer-motion';

const SectionHeader = ({ title }) => (
  <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
    <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--bp-text-dark)', marginBottom: '0.5rem' }}>
      {title}
    </h2>
    <div style={{ width: '60px', height: '6px', background: 'var(--bp-accent)', margin: '0 auto', borderRadius: '10px' }}></div>
  </div>
);

// We will use certifications as the Education/Timeline data
const EDUCATION_DATA = [
  {
    title: "AWS Certified Developer Associate",
    issuer: "Amazon Web Services",
    date: "2023 - Present"
  },
  {
    title: "CAPM",
    issuer: "Project Management Institute",
    date: "2022 - Present"
  },
  {
    title: "B.Sc. Computer Science",
    issuer: "University",
    date: "Graduated"
  }
];

const EducationSection = () => {
  return (
    <section id="education" style={{ padding: '100px 5%', maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <SectionHeader title="Education & Certs" />

      <div style={{ position: 'relative', paddingLeft: '2rem' }}>
        {/* Vertical Line */}
        <div style={{
          position: 'absolute',
          left: '0',
          top: '0',
          bottom: '0',
          width: '2px',
          background: 'var(--bp-glass-border)'
        }}></div>

        {EDUCATION_DATA.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            style={{ position: 'relative', marginBottom: '3rem' }}
          >
            {/* Timeline Dot */}
            <div style={{
              position: 'absolute',
              left: '-37px', // 2rem (32px) + 5px
              top: '5px',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: 'var(--bp-accent)',
              border: '4px solid var(--bp-bg)'
            }}></div>
            
            <div style={{ 
              background: 'var(--bp-glass-bg)',
              border: '1px solid var(--bp-glass-border)',
              padding: '2rem',
              borderRadius: '16px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
            }}>
              <span style={{ 
                display: 'inline-block',
                background: 'var(--bp-accent-light)',
                color: 'var(--bp-accent)',
                padding: '0.3rem 0.8rem',
                borderRadius: '50px',
                fontSize: '0.85rem',
                fontWeight: '600',
                marginBottom: '1rem'
              }}>
                {item.date}
              </span>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--bp-text-dark)', marginBottom: '0.5rem' }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--bp-text-muted)' }}>{item.issuer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
