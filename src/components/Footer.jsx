import React from 'react';
import { SOCIAL_LINKS } from '../data/constants';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaFacebook } from 'react-icons/fa';

const iconMap = {
  github: <FaGithub />,
  linkedin: <FaLinkedin />,
  twitter: <FaTwitter />,
  instagram: <FaInstagram />,
  facebook: <FaFacebook />
};

const Footer = () => {
  return (
    <footer style={{ 
      background: 'rgba(15, 23, 42, 0.9)', 
      padding: '2rem 5%', 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
      borderTop: '1px solid var(--glass-border)'
    }}>
      <p style={{ color: 'var(--text-muted)' }}>
        &copy; {new Date().getFullYear()} Aboi Samson Aboi. All Rights Reserved.
      </p>

      <div style={{ display: 'flex', gap: '1rem' }}>
        {SOCIAL_LINKS.map((link, index) => (
          <a 
            key={index} 
            href={link.url} 
            target="_blank" 
            rel="noreferrer"
            style={{ 
              fontSize: '1.5rem', 
              color: 'var(--text-color)', 
              background: 'rgba(255,255,255,0.05)',
              padding: '0.5rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: '0.3s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-color)'; e.currentTarget.style.background = 'rgba(56, 189, 248, 0.1)' }}
            onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-color)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
          >
            {iconMap[link.icon]}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
