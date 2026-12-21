import { motion } from 'framer-motion';
import './WorkProcess.css';

const steps = [
  {
    number: '01',
    title: 'Discover',
    desc: 'Gather clear requirements and understand the real user or business need',
  },
  {
    number: '02',
    title: 'Plan & Scope',
    desc: 'Break work into milestones, data models, and API contracts before coding',
  },
  {
    number: '03',
    title: 'Design UI',
    desc: 'Prototype clean, responsive, accessible interfaces focused on usability',
  },
  {
    number: '04',
    title: 'Build Modular',
    desc: 'Write clean, maintainable frontend components and structured backend routes',
  },
  {
    number: '05',
    title: 'Test & Validate',
    desc: 'Check cross-browser rendering, edge cases, form rules, and root causes',
  },
  {
    number: '06',
    title: 'Deploy & Document',
    desc: 'Ship reliably and leave clear READMEs and technical documentation behind',
  },
];

export default function WorkProcess() {
  return (
    <section className="section" id="process">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section__label">Process</span>
          <h2 className="section__title">How I Work</h2>
          <p className="section__subtitle">
            Combining systems engineering habits with CAPM project discipline to
            deliver dependable software from concept to launch.
          </p>
        </motion.div>

        <div className="process__timeline">
          {steps.map((step, index) => (
            <motion.div
              className="process__step"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="process__step-number">{step.number}</div>
              <div className="process__step-title">{step.title}</div>
              <div className="process__step-desc">{step.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
