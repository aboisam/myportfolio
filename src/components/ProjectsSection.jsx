import React from 'react';
import { motion } from 'framer-motion';
import { BLUEPRINT_PROJECTS } from '../data/templateData';
import Badge from './Badge';

const SectionHeader = ({ title }) => (
  <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
    <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--bp-text-dark)', marginBottom: '0.5rem' }}>
      {title}
    </h2>
    <div style={{ width: '60px', height: '6px', background: 'var(--bp-accent)', margin: '0 auto', borderRadius: '10px' }}></div>
  </div>
);

const ProjectsSection = () => {
  return (
    <section id="projects" style={{ padding: '100px 5%', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <SectionHeader title="Featured Projects" />

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '2rem' 
      }}>
        {BLUEPRINT_PROJECTS.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            style={{
              background: 'var(--bp-glass-bg)',
              border: '1px solid var(--bp-glass-border)',
              borderRadius: '24px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 4px 15px rgba(0,0,0,0.02)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.08)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.02)';
            }}
          >
            {/* Project Image */}
            <div style={{ height: '220px', overflow: 'hidden', background: '#e2e8f0' }}>
              <img 
                src={project.image} 
                alt={project.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.style.display = 'none';
                }}
              />
            </div>
            
            {/* Project Details */}
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--bp-text-dark)', marginBottom: '1rem' }}>
                {project.title}
              </h3>
              <p style={{ color: 'var(--bp-text-muted)', marginBottom: '1.5rem', flex: 1 }}>
                {project.description}
              </p>
              
              {/* Tech Stack Pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                {project.techStack.map((tech, i) => (
                  <Badge key={i}>{tech}</Badge>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                {project.githubUrl !== '#' && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    style={{ ...btnStyle, background: 'transparent', color: 'var(--bp-text-dark)', border: '1px solid var(--bp-glass-border)' }}
                  >
                    GitHub
                  </a>
                )}
                {project.liveUrl !== '#' && (
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    style={btnStyle}
                  >
                    Visit Project
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const btnStyle = {
  flex: 1,
  textAlign: 'center',
  padding: '0.8rem 1rem',
  borderRadius: '8px',
  background: 'var(--bp-text-dark)',
  color: '#fff',
  fontWeight: '600',
  fontSize: '0.9rem',
  transition: 'transform 0.2s ease',
  display: 'inline-block'
};

export default ProjectsSection;
