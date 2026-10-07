import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import '../styles/global.css';

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`glass ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        padding: scrolled ? '1rem 5%' : '1.5rem 10%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'padding 0.3s ease'
      }}
    >
      <a href="#home" style={{ fontSize: '1.8rem', fontWeight: 800 }}>
        Sam.<span className="gradient-text">Dev</span>
      </a>

      <div className="menu-icon" onClick={() => setNavOpen(!navOpen)} style={{ display: 'none', cursor: 'pointer', fontSize: '1.5rem' }}>
        {navOpen ? <FaTimes /> : <FaBars />}
      </div>

      <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <a href="#home" className="nav-link">Home</a>
        <a href="#about" className="nav-link">About</a>
        <a href="#services" className="nav-link">Services</a>
        <a href="#portfolio" className="nav-link">Portfolio</a>
        <a href="#contact" className="nav-link">Contact</a>
      </nav>

      <style>{`
        .nav-link {
          font-weight: 500;
          position: relative;
        }
        .nav-link:hover {
          color: var(--accent-color);
        }
        @media (max-width: 768px) {
          .menu-icon { display: block !important; }
          nav {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: var(--bg-color);
            flex-direction: column;
            padding: 2rem 0;
            gap: 1.5rem;
            display: ${navOpen ? 'flex' : 'none'} !important;
            box-shadow: 0 4px 10px rgba(0,0,0,0.5);
          }
        }
      `}</style>
    </motion.header>
  );
};

export default Navbar;
