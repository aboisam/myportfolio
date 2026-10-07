import React from 'react';
import './styles/blueprint-theme.css';
import FloatingDock from './components/FloatingDock';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

const DotGridBackground = () => <div className="dot-bg"></div>;

const TemplateApp = () => {
  return (
    <div className="blueprint-theme">
      <DotGridBackground />
      <FloatingDock />
      
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <EducationSection />
      <ProjectsSection />
      <ContactSection />
      
      <footer style={{ padding: '3rem 5%', textAlign: 'center', color: 'var(--bp-text-muted)', borderTop: '1px solid var(--bp-glass-border)' }}>
        <p>&copy; {new Date().getFullYear()} Aboi Samson Aboi. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default TemplateApp;
