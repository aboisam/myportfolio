import { motion } from 'framer-motion';
import { HiServerStack, HiComputerDesktop, HiWrenchScrewdriver, HiCpuChip, HiShieldCheck } from 'react-icons/hi2';
import './Skills.css';

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: <HiComputerDesktop />,
    iconClass: 'skill-group__icon--frontend',
    skills: [
      { name: 'React 19', highlight: true },
      { name: 'Next.js', highlight: true },
      { name: 'JavaScript (ES6+)', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'Vue.js', highlight: false },
      { name: 'HTML5 / CSS3', highlight: true },
      { name: 'SASS', highlight: false },
      { name: 'Tailwind CSS', highlight: false },
      { name: 'Responsive UI & ARIA', highlight: false },
      { name: 'WordPress / Elementor', highlight: false },
    ],
  },
  {
    title: 'Backend & Databases',
    icon: <HiServerStack />,
    iconClass: 'skill-group__icon--backend',
    skills: [
      { name: 'C# / ASP.NET Core (.NET 10)', highlight: true },
      { name: 'Python / Django 5', highlight: true },
      { name: 'Node.js / Express.js', highlight: false },
      { name: 'REST APIs & JWT Auth', highlight: true },
      { name: 'Entity Framework Core', highlight: false },
      { name: 'PostgreSQL', highlight: false },
      { name: 'SQLite', highlight: false },
      { name: 'MongoDB', highlight: false },
    ],
  },
  {
    title: 'QA, Networking & IT Systems',
    icon: <HiShieldCheck />,
    iconClass: 'skill-group__icon--qa',
    skills: [
      { name: 'Functional & Regression Testing', highlight: true },
      { name: 'Defect Tracking & Cross-Browser QA', highlight: true },
      { name: 'Network Troubleshooting', highlight: false },
      { name: 'Root Cause Analysis', highlight: true },
      { name: 'System Config & Deployment Testing', highlight: false },
      { name: 'Hardware & OS Maintenance', highlight: false },
      { name: 'Security Patching', highlight: false },
    ],
  },
  {
    title: 'Tools, Cloud & Delivery',
    icon: <HiWrenchScrewdriver />,
    iconClass: 'skill-group__icon--tools',
    skills: [
      { name: 'Git / GitHub', highlight: true },
      { name: 'Vite & Axios', highlight: false },
      { name: 'Gunicorn / Vercel', highlight: false },
      { name: 'Microsoft Azure (AZ-204 / AI-200 Prep)', highlight: false },
      { name: 'AWS (Certified Developer – Associate)', highlight: true },
      { name: 'Figma / UI-UX & Graphic Design', highlight: false },
    ],
  },
  {
    title: 'Project & Engineering Strengths',
    icon: <HiCpuChip />,
    iconClass: 'skill-group__icon--core',
    skills: [
      { name: 'CAPM Project Management', highlight: true },
      { name: 'Technical Documentation', highlight: true },
      { name: 'Team Collaboration & Agile Sprints', highlight: false },
      { name: 'Client Requirements Gathering', highlight: false },
      { name: 'End-to-End Problem Solving', highlight: false },
      { name: 'Web3 & Modern Full-Stack (Learning)', highlight: false },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section__label">Skills</span>
          <h2 className="section__title">Technical Stack</h2>
          <p className="section__subtitle">
            Technologies and engineering fundamentals across frontend, backend,
            networking, and structured project delivery.
          </p>
        </motion.div>

        <motion.div
          className="skills__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {skillGroups.map((group, index) => (
            <motion.div
              className="glass-card skill-group"
              key={index}
              variants={itemVariants}
            >
              <div className={`skill-group__icon ${group.iconClass}`}>
                {group.icon}
              </div>
              <h3 className="skill-group__title">{group.title}</h3>
              <div className="skill-group__pills">
                {group.skills.map((skill, i) => (
                  <span
                    className={`skill-pill ${skill.highlight ? 'skill-pill--highlight' : ''}`}
                    key={i}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
