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

const ContactSection = () => {
  return (
    <section id="contact" style={{ padding: '100px 5%', maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <SectionHeader title="Get In Touch" />

      <motion.form 
        action="#" // Placeholder
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        style={{
          background: 'var(--bp-glass-bg)',
          border: '1px solid var(--bp-glass-border)',
          borderRadius: '24px',
          padding: '3rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}
        onSubmit={(e) => { e.preventDefault(); alert('Ready to configure EmailJS or Formspree!'); }}
      >
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <input type="text" placeholder="Your Name" required style={inputStyle} />
          <input type="email" placeholder="Your Email" required style={inputStyle} />
        </div>
        <input type="text" placeholder="Subject" required style={inputStyle} />
        <textarea rows="6" placeholder="Your Message" required style={{...inputStyle, resize: 'none'}}></textarea>
        
        <button 
          type="submit" 
          style={{
            alignSelf: 'flex-end',
            background: 'var(--bp-accent)',
            color: '#fff',
            border: 'none',
            padding: '1rem 3rem',
            borderRadius: '12px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = '#2563EB'}
          onMouseOut={(e) => e.currentTarget.style.background = 'var(--bp-accent)'}
        >
          Send Message
        </button>
      </motion.form>
    </section>
  );
};

const inputStyle = {
  flex: '1 1 300px',
  padding: '1rem 1.5rem',
  borderRadius: '12px',
  border: '1px solid var(--bp-glass-border)',
  background: '#ffffff',
  color: 'var(--bp-text-dark)',
  fontSize: '1rem',
  fontFamily: 'inherit',
  outline: 'none',
  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
};

export default ContactSection;
