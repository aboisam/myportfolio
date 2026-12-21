import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiArrowDown } from 'react-icons/hi2';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import portrait from '../../assets/images/aboi-portrait.jpg';
import './Hero.css';

const badges = [
  'CAPM Certified',
  'AWS Certified Developer – Associate',
  'HND Computer Engineering',
  '3+ Years Web & IT Experience',
];

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'I engineer reliable web systems that solve real problems.';

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayText(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero__grid">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="hero__greeting">Aboi Samson Aboi · Software & Network Engineer</span>

            <h1 className="hero__title">
              {displayText}
              <span className="hero__cursor" />
            </h1>

            <p className="hero__subtitle">
              AWS Certified Developer and network engineer building clean, maintainable
              web applications with React, ASP.NET Core, Django, and modern JavaScript —
              backed by hands-on IT systems experience and CAPM project discipline.
            </p>

            <div className="hero__cta-group">
              <a href="#projects" className="btn btn--primary">
                <FiExternalLink /> View My Projects
              </a>
              <a
                href="https://github.com/aboisam"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <FiGithub /> GitHub Profile
              </a>
              <a href="#contact" className="btn btn--ghost">
                Get In Touch →
              </a>
            </div>

            <div className="hero__badges">
              {badges.map((badge, i) => (
                <motion.div
                  className="hero__badge"
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + i * 0.15, duration: 0.5 }}
                >
                  <span className="hero__badge-icon">✦</span>
                  {badge}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="hero__portrait-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
          >
            <div className="hero__portrait-glow" />
            <div className="hero__portrait-frame">
              <img src={portrait} alt="Aboi Samson Aboi — Software and Network Engineer" />
            </div>
            <div className="hero__portrait-dot-grid" />
          </motion.div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <span>Scroll</span>
        <HiArrowDown />
      </div>
    </section>
  );
}
