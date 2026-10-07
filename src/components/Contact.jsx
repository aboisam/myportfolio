import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="section glass" style={{ margin: '0 5% 5rem', borderRadius: '30px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Contact <span className="gradient-text">Me!</span>
        </motion.h2>

        <motion.form 
          action="https://formspree.io/f/your_formspree_endpoint" // Placeholder for Formspree
          method="POST"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          onSubmit={(e) => { e.preventDefault(); alert("Please replace formspree endpoint to receive emails."); }}
        >
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <input type="text" placeholder="Full Name" required style={inputStyle} />
            <input type="email" placeholder="Email Address" required style={inputStyle} />
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <input type="number" placeholder="Mobile Number" style={inputStyle} />
            <input type="text" placeholder="Email Subject" required style={inputStyle} />
          </div>
          <textarea cols="30" rows="10" placeholder="Your Message" required style={{...inputStyle, resize: 'none'}}></textarea>
          
          <button type="submit" className="btn" style={{ alignSelf: 'center', marginTop: '1rem' }}>
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

const inputStyle = {
  flex: '1 1 300px',
  padding: '1rem',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid var(--glass-border)',
  borderRadius: '10px',
  color: 'var(--text-color)',
  fontSize: '1rem',
  outline: 'none',
  fontFamily: 'inherit'
};

export default Contact;
