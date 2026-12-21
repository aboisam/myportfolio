import { motion } from 'framer-motion';
import './Background.css';

const experience = [
  {
    type: '2026 – Present',
    title: 'Software Developer — Quality Assurance · Kolabx',
    detail: 'Contributing to software development and quality assurance — validating features, identifying and documenting defects, and supporting reliable releases.',
  },
  {
    type: '2022 – Present',
    title: 'Web Developer — Peterpan IT Solutions',
    detail: 'Built responsive cross-browser websites (HTML, CSS, SASS, JS), WordPress/Elementor sites, and client e-commerce storefronts independently and within teams.',
  },
  {
    type: '2020 – 2021',
    title: 'Graphic Designer — Peterpan IT Solutions',
    detail: 'Delivered brand-consistent marketing creatives, led client requirement meetings, and iterated on visual concepts for campaigns and presentations.',
  },
  {
    type: '2017 – 2019',
    title: 'Operational Manager & System Engineer — Peterpan IT Solutions',
    detail: 'Performed root-cause analysis, configured and tested systems prior to client deployment, authored field-test technical documentation, and recommended CI/update improvements.',
  },
  {
    type: '2014 – 2017',
    title: 'IT Support & Computer Instructor — Mindroyal, Eaglenet & Solag Café',
    detail: 'Administered network accounts and workstations, handled hardware/OS maintenance and security patching, resolved support tickets promptly, and assisted patrons.',
  },
];

const education = [
  {
    type: 'HND · 2022',
    title: 'Higher National Diploma — Computer Engineering',
    detail: 'Kaduna Polytechnic, Kaduna · Graduated Oct 2022 · GPA 3.12',
  },
  {
    type: 'ND · 2019',
    title: 'National Diploma — Computer Engineering',
    detail: 'Kaduna Polytechnic, Kaduna · Graduated Apr 2019 · GPA 2.91',
  },
  {
    type: 'Programme · 2026',
    title: 'Human Capital Digitalization Initiative Programme',
    detail: 'Sponsored by Seplat Energy and the Nigerian Content Development and Monitoring Board (NCDMB) (delivered via 3LOGY). Full-stack sprint assessments covering vanilla web architecture, Git collaboration, React 19, and ASP.NET Core integration.',
  },
];

export default function Background() {
  return (
    <section className="section background" id="background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section__label">Background</span>
          <h2 className="section__title">Experience & Education</h2>
        </motion.div>

        <h3 className="background__group-heading">Experience</h3>
        <div className="background__grid">
          {experience.map((item, index) => (
            <motion.div
              className="glass-card background__item"
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <div className="background__item-type">{item.type}</div>
              <div className="background__item-content">
                <div className="background__item-title">{item.title}</div>
                <div className="background__item-detail">{item.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <h3 className="background__group-heading">Education & Training</h3>
        <div className="background__grid">
          {education.map((item, index) => (
            <motion.div
              className="glass-card background__item"
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <div className="background__item-type">{item.type}</div>
              <div className="background__item-content">
                <div className="background__item-title">{item.title}</div>
                <div className="background__item-detail">{item.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <h3 className="background__group-heading">Certifications</h3>
        <div className="background__certs-grid">
          <motion.div
            className="glass-card background__publication"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="background__publication-label">Certification 01</div>
            <div className="background__publication-title">
              Certified Associate in Project Management (CAPM)
            </div>
            <div className="background__publication-journal">
              Project Management & Agile Delivery
            </div>
          </motion.div>

          <motion.div
            className="glass-card background__publication"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="background__publication-label">Certification 02</div>
            <div className="background__publication-title">
              AWS Certified Developer – Associate (DVA-C02)
            </div>
            <div className="background__publication-journal">
              Amazon Web Services · Cloud Application Development
            </div>
          </motion.div>
        </div>

        <motion.div
          className="glass-card background__item background__item--prep"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          <div className="background__item-type">In Progress</div>
          <div className="background__item-content">
            <div className="background__item-title">Microsoft Azure (AZ-204 / AI-200)</div>
            <div className="background__item-detail">Currently preparing for Azure Developer & Azure AI certification exams</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
