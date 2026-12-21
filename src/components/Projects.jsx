import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus } from 'react-icons/hi2';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import devshelfImg from '../../assets/images/devshelf-preview.svg';
import novatechImg from '../../assets/images/novatech-preview.svg';
import oldfImg from '../../assets/images/oldf-preview.svg';
import emsImg from '../../assets/images/ems-preview.svg';
import peterpanImg from '../../assets/images/peterpan-preview.svg';
import petrotrackImg from '../../assets/images/petrotrack-preview.svg';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'DevShelf — Full-Stack Developer Dashboard',
    company: 'HCDI Programme (Seplat Energy & NCDMB) · React 19 + ASP.NET Core',
    year: '2026',
    oneliner: 'Full-stack productivity workspace for code snippets, bookmarks, and dev tasks with JWT authentication.',
    image: devshelfImg,
    problem: 'Developers juggle snippets, technical bookmarks, and daily tasks across scattered tabs and notes. DevShelf unifies them into one authenticated dashboard backed by a real REST API.',
    built: [
      'React 19 + Vite 8 frontend with React Router v7 client-side navigation across Login, Register, Dashboard, Snippets, Resources, Tasks, and Profile',
      'Axios API service layer with centralized Auth Context, JWT token handling, validation, loading/error states, and React Hot Toast feedback',
      'Full CRUD workflows consuming ASP.NET Core (.NET 10) endpoints for snippets, bookmarked resources, tasks with status toggles, and dashboard stats',
      'Companion C# backend structured with Controllers, DTOs, Services, Entity Framework Core migrations, BCrypt password hashing, and SQLite',
    ],
    tech: ['React 19', 'Vite 8', 'React Router v7', 'Axios', 'Tailwind CSS v4', 'ASP.NET Core', 'EF Core', 'JWT'],
    impact: [
      { highlight: 'Live frontend deployed on Vercel', text: ' with full client–server separation' },
      { highlight: 'End-to-end authenticated CRUD', text: ' across 4 resource controllers (auth, snippets, resources, tasks)' },
      { highlight: 'Clean architecture', text: ' separating UI state, HTTP interceptors, DTOs, and database persistence' },
    ],
    liveUrl: 'https://devshelf-phi.vercel.app/',
    repoUrl: 'https://github.com/aboisam/3LOGY-BOOTCAMP-QUATERLY-FRAMEWORK-REACT-ASSESSMENT-DevHub',
    backendUrl: 'https://github.com/aboisam/DevShelf-Backend',
  },
  {
    id: 2,
    title: 'NovaTech Solutions — Multi-Page Corporate Site',
    company: 'HCDI Programme (Seplat Energy & NCDMB)',
    year: '2026',
    oneliner: 'Five-page responsive IT services website built from scratch with zero frameworks or CSS libraries.',
    image: novatechImg,
    problem: 'Demonstrated strong core web fundamentals by designing and shipping a complete multi-page company website covering identity, services, portfolio filtering, and validated contact — using only vanilla HTML5, CSS3, and ES6+ JavaScript.',
    built: [
      'Semantic five-page layout (Home, About, Services, Portfolio, Contact) powered by CSS Custom Properties, Grid, and Flexbox',
      'Accessible mobile hamburger menu syncing aria-expanded with Escape-key and click-outside dismissal, plus active link highlighting',
      'Event-delegated Services accordion and data-attribute Portfolio category filter with smooth transitions',
      'IntersectionObserver count-up stats section, scroll-aware navbar shadow, and back-to-top button',
      'Six-field contact form with regex validation, real-time error clearing, and element existence guards preventing cross-page JS crashes',
    ],
    tech: ['HTML5', 'CSS3 Grid & Flexbox', 'CSS Variables', 'JavaScript (ES6+)', 'IntersectionObserver', 'ARIA'],
    impact: [
      { highlight: 'Zero frameworks or UI kits', text: ' — every layout token and interactive widget written by hand' },
      { highlight: '5 responsive breakpoints', text: ' from mobile (576px) through desktop (1024px+)' },
      { highlight: 'Live on Vercel', text: ' with modular, crash-guarded DOM scripts' },
    ],
    liveUrl: 'https://novatech-nine.vercel.app/',
    repoUrl: 'https://github.com/aboisam/novatech',
  },
  {
    id: 3,
    title: 'OLDF Catholic Church — Community Web Platform',
    company: 'Client Web App · React 19 + Leaflet',
    year: '2025',
    oneliner: 'Eight-page React web platform featuring an interactive Leaflet parish locator map and Paystack/PayPal donation flows.',
    image: oldfImg,
    problem: 'Our Lady of Fatima Catholic Church needed an accessible central web hub for parish announcements, events, societies, mass schedules, location discovery, and online giving.',
    built: [
      'Multi-page React 19 + Vite SPA with React Router v7 across Home, About, Services, Events, News, Societies, Donation, and Contact routes',
      'Interactive Leaflet map (react-leaflet + leaflet-control-geocoder) with Normal/Satellite/Terrain layer switching, search geocoding, parish markers, and a Locate Me control',
      'Online Donation page supporting local Naira giving via Paystack and international diaspora contributions via PayPal',
      'Responsive Tailwind CSS v4 layouts enhanced with Framer Motion animations, counters, and parish announcement feeds',
    ],
    tech: ['React 19', 'Vite', 'React Router v7', 'Tailwind CSS v4', 'Leaflet', 'Framer Motion', 'Paystack'],
    impact: [
      { highlight: '8-route community portal', text: ' centralizing parish news, mass times, societies, and events' },
      { highlight: 'Interactive geospatial UX', text: ' with live map layer switching, search geocoder, and nearby parish pins' },
      { highlight: 'Dual-currency giving links', text: ' connecting local Paystack and international PayPal support' },
    ],
    repoUrl: 'https://github.com/aboisam/oldf-catholic',
  },
  {
    id: 4,
    title: 'Employee Management System',
    company: 'Personal Project · Python & Django',
    year: '2024',
    oneliner: 'Server-rendered Django 5.1 web application for managing employee records with full CRUD workflows.',
    image: emsImg,
    problem: 'Small teams often track employee records in fragmented spreadsheets. This web app centralizes staff records into a structured relational database with straightforward web forms.',
    built: [
      'Django Employee model capturing employee ID, name, email, address, and phone via Django ORM',
      'Complete CRUD routing and views: list all employees, single detail view, add, edit form, update handler, and delete',
      'Server-rendered HTML templates for fast page loads and clean form handling',
      'Production-ready dependency setup with Gunicorn, psycopg2-binary, dj-database-url, and python-decouple for PostgreSQL deployment',
    ],
    tech: ['Python', 'Django 5.1', 'PostgreSQL', 'SQLite', 'Gunicorn', 'HTML Templates'],
    impact: [
      { highlight: 'Full create, read, update, and delete flows', text: ' wired cleanly across Django URLs, views, and templates' },
      { highlight: 'Environment-driven configuration', text: ' prepared for seamless switch from SQLite to PostgreSQL in production' },
      { highlight: 'Extensible foundation', text: ' ready to add role-based auth, search, and Django REST Framework endpoints' },
    ],
    repoUrl: 'https://github.com/aboisam/employee-management-system',
  },
  {
    id: 5,
    title: 'Client Web & E-Commerce Delivery',
    company: 'Peterpan IT Solutions',
    year: '2022 – Present',
    oneliner: 'End-to-end client websites, responsive WordPress builds, and e-commerce storefronts tested across major browsers.',
    image: peterpanImg,
    problem: 'Businesses needed reliable, visually appealing websites and online stores that matched their brand identity and performed consistently across desktop and mobile browsers.',
    built: [
      'Developed custom responsive websites using HTML5, CSS3, SASS, and JavaScript from designer prototypes',
      'Built client websites and e-commerce storefronts using WordPress and Elementor',
      'Conducted cross-browser verification across Microsoft Edge, Google Chrome, and Mozilla Firefox',
      'Collaborated on client requirements, independent mini-projects, and larger team deliveries — informed by prior Graphic Design and System Engineering roles at the same company',
    ],
    tech: ['HTML5', 'CSS3', 'SASS', 'JavaScript', 'WordPress', 'Elementor', 'E-Commerce'],
    impact: [
      { highlight: 'End-to-end ownership', text: ' spanning requirement gathering, prototyping, coding, and validation' },
      { highlight: 'Cross-browser reliability', text: ' across Chrome, Edge, and Firefox before client handoff' },
      { highlight: 'Design-to-engineering continuity', text: ' grounded in 2+ prior years as Graphic Designer & Systems Engineer' },
    ],
  },
  {
    id: 6,
    title: 'PetroTrack — Full-Stack Architecture Blueprint',
    company: 'Personal System Design · In Progress',
    year: '2026',
    oneliner: 'In-progress architecture blueprint and sprint roadmap for an Oil & Gas well monitoring platform (Vue + Django REST).',
    image: petrotrackImg,
    problem: 'Before writing production code for a multi-layer monitoring app, complex domains benefit from clear data modeling, API contracts, and incremental milestones.',
    built: [
      'Documented the decoupled request lifecycle: Vue.js client → DRF URLs → SimpleJWT auth → Views → Serializers → Django ORM → Database',
      'Modeled Oil Well domain entities covering active status, daily barrel output, and underperformance alerting rules',
      'Structured phased sprint documentation covering Python OOP fundamentals, REST API setup, CORS, and JWT integration',
    ],
    tech: ['Django REST Framework', 'SimpleJWT', 'Vue.js', 'Python', 'System Design', 'CORS'],
    impact: [
      { highlight: 'Clearly scoped blueprint', text: ' published openly on GitHub ahead of full implementation' },
      { highlight: 'API-first design thinking', text: ' translating real operational domain logic into clean REST boundaries' },
    ],
    repoUrl: 'https://github.com/aboisam/petrotrack',
  },
];

export default function Projects() {
  const [expandedId, setExpandedId] = useState(1);

  const toggle = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section__label">Projects</span>
          <h2 className="section__title">Selected Engineering Work</h2>
          <p className="section__subtitle">
            Deployed web applications, client deliveries, and architecture work — click
            any project to inspect the problem, technical choices, and source code.
          </p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`glass-card project-card ${expandedId === project.id ? 'project-card--expanded' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              onClick={() => toggle(project.id)}
            >
              {project.image && (
                <div className="project-card__image">
                  <img src={project.image} alt={`${project.title} preview`} />
                </div>
              )}

              <div className="project-card__header">
                <div className="project-card__header-left">
                  <div className="project-card__number">
                    PROJECT 0{project.id}
                  </div>
                  <h3 className="project-card__title">{project.title}</h3>
                  <div className="project-card__meta">
                    {project.company} — <span>{project.year}</span>
                  </div>
                  <p className="project-card__oneliner">{project.oneliner}</p>
                </div>
                <button
                  className="project-card__toggle"
                  aria-label={expandedId === project.id ? 'Collapse project' : 'Expand project'}
                  aria-expanded={expandedId === project.id}
                >
                  <HiPlus />
                </button>
              </div>

              <AnimatePresence>
                {expandedId === project.id && (
                  <motion.div
                    className="project-card__details"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="project-card__detail-block">
                      <h4>The Problem</h4>
                      <p>{project.problem}</p>

                      <h4 style={{ marginTop: 'var(--space-xl)' }}>What Was Built</h4>
                      <ul>
                        {project.built.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>

                      <div className="project-card__tech" style={{ marginTop: 'var(--space-lg)' }}>
                        {project.tech.map((t, i) => (
                          <span className="tech-pill" key={i}>{t}</span>
                        ))}
                      </div>

                      {(project.liveUrl || project.repoUrl || project.backendUrl) && (
                        <div className="project-card__links">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card__live-link"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <FiExternalLink /> Live Demo
                            </a>
                          )}
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card__live-link project-card__live-link--secondary"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <FiGithub /> {project.backendUrl ? 'Frontend Repo' : 'GitHub Repo'}
                            </a>
                          )}
                          {project.backendUrl && (
                            <a
                              href={project.backendUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="project-card__live-link project-card__live-link--secondary"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <FiGithub /> Backend Repo
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="project-card__detail-block">
                      <h4>Key Highlights</h4>
                      <div className="project-card__impacts">
                        {project.impact.map((item, i) => (
                          <div className="project-card__impact" key={i}>
                            <strong>{item.highlight}</strong>
                            {item.text}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
