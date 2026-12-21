import { motion } from 'framer-motion';
import './About.css';

const differentiators = [
  'Combines software development with hands-on networking and IT systems experience',
  'CAPM & AWS Certified Developer – Associate (DVA-C02) — structured delivery and cloud ready',
  'Design-aware engineer with background in Graphic Design, Figma, and responsive CSS',
  'Trained across multiple stacks: React, ASP.NET Core (.NET 10), Django, and vanilla JS',
  'Strong troubleshooting instincts honed from root-cause analysis and client support',
];

const stats = [
  { number: '3+', label: 'Years in Web & IT' },
  { number: '40+', label: 'Public GitHub Repos' },
  { number: '2', label: 'CAPM & AWS Certs' },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section__label">About</span>
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h3>
              Engineer by training.{' '}
              <span>Problem-solver by habit.</span>
            </h3>

            <div className="about__body">
              <p>
                I'm Aboi Samson Aboi — a Software Engineer and Network Engineer
                based in Kaduna, Nigeria, holding a Higher National Diploma (HND)
                in Computer Engineering from Kaduna Polytechnic.
              </p>
              <p>
                My path started close to the metal: hardware repairs, workstation
                and network troubleshooting, root-cause analysis, and systems
                configuration as an Operational Manager & System Engineer at
                Peterpan IT Solutions. That foundation taught me how to think
                clearly under pressure and document systems so teams can trust them.
              </p>
              <p>
                From there I moved into Graphic Design and Web Development —
                building responsive client sites, WordPress/Elementor builds, and
                e-commerce storefronts — before deepening into full-stack software
                engineering with React 19, ASP.NET Core, and Python/Django, earning the
                AWS Certified Developer – Associate (DVA-C02) certification, and
                preparing for Microsoft Azure (AZ-204 / AI-200).
              </p>
              <p>
                I love collaborating with forward-thinking teams to build software
                that is useful, accessible, and genuinely solves real problems.
                Open to full-time roles, graduate/junior engineering opportunities,
                freelance projects, and remote collaborations.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card about__callout">
              <div className="about__callout-title">What I Bring to a Team</div>
              <div className="about__callout-list">
                {differentiators.map((item, i) => (
                  <div className="about__callout-item" key={i}>
                    <span className="about__callout-arrow">→</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="about__stats">
              {stats.map((stat, i) => (
                <motion.div
                  className="glass-card about__stat"
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                >
                  <div className="about__stat-number">{stat.number}</div>
                  <div className="about__stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
