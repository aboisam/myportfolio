import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/constants';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  return (
    <section id="portfolio" className="section">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          Latest <span className="gradient-text">Projects</span>
        </motion.h2>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '2.5rem' 
        }}>
          {PROJECTS.map((project, index) => (
            <motion.div 
              key={index}
              className="glass"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden', background: '#2a3b55' }}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none'; // Fallback if image fails to load
                  }}
                />
              </div>
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-color)' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1 }}>{project.description}</p>
                
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                  {project.tags.map((tag, i) => (
                    <span key={i} style={{ 
                      fontSize: '0.8rem', 
                      background: 'rgba(56, 189, 248, 0.1)', 
                      color: 'var(--accent-color)', 
                      padding: '0.3rem 0.8rem', 
                      borderRadius: '50px' 
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  {project.githubUrl !== '#' && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" style={{ fontSize: '1.5rem', color: 'var(--text-color)' }}>
                      <FaGithub />
                    </a>
                  )}
                  {project.liveUrl !== '#' && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" style={{ fontSize: '1.5rem', color: 'var(--text-color)' }}>
                      <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
