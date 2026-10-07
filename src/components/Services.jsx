import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../data/constants';

const Services = () => {
  return (
    <section id="services" className="section">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          Our <span className="gradient-text">Services</span>
        </motion.h2>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '2rem' 
        }}>
          {SERVICES.map((service, index) => (
            <motion.div 
              key={index}
              className="glass"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(56, 189, 248, 0.2)' }}
              style={{
                padding: '2.5rem 2rem',
                borderRadius: '20px',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ 
                fontSize: '3rem', 
                color: 'var(--accent-color)', 
                marginBottom: '1.5rem',
                display: 'inline-block'
              }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
