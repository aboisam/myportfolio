import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiEnvelope, HiPhone } from 'react-icons/hi2';
import { FiGithub, FiSend, FiLinkedin } from 'react-icons/fi';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:aboisam53@gmail.com?subject=${subject}&body=${body}`, '_self');
    setStatus('success');
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section__label">Contact</span>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h3>
              Let's build something{' '}
              <span>impactful.</span>
            </h3>
            <p className="contact__info-subtext">
              Open to software engineering roles, network & systems opportunities,
              freelance web builds, and technical collaborations. Based in Kaduna,
              Nigeria — available for remote teams worldwide.
            </p>

            <div className="contact__channels">
              <a href="mailto:aboisam53@gmail.com" className="glass-card contact__channel">
                <div className="contact__channel-icon">
                  <HiEnvelope />
                </div>
                <div>
                  <div className="contact__channel-label">Email</div>
                  <div className="contact__channel-value">aboisam53@gmail.com</div>
                </div>
              </a>

              <a href="tel:+2347039257854" className="glass-card contact__channel">
                <div className="contact__channel-icon">
                  <HiPhone />
                </div>
                <div>
                  <div className="contact__channel-label">Phone</div>
                  <div className="contact__channel-value">+(234) 703 925 7854</div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/sam-aboi"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card contact__channel"
              >
                <div className="contact__channel-icon">
                  <FiLinkedin />
                </div>
                <div>
                  <div className="contact__channel-label">LinkedIn</div>
                  <div className="contact__channel-value">linkedin.com/in/sam-aboi</div>
                </div>
              </a>

              <a
                href="https://github.com/aboisam"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card contact__channel"
              >
                <div className="contact__channel-icon">
                  <FiGithub />
                </div>
                <div>
                  <div className="contact__channel-label">GitHub</div>
                  <div className="contact__channel-value">github.com/aboisam</div>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="contact__form-group">
              <label className="contact__form-label" htmlFor="contact-name">Name</label>
              <input
                className="contact__form-input"
                type="text"
                id="contact-name"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__form-group">
              <label className="contact__form-label" htmlFor="contact-email">Email</label>
              <input
                className="contact__form-input"
                type="email"
                id="contact-email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__form-group">
              <label className="contact__form-label" htmlFor="contact-message">Message</label>
              <textarea
                className="contact__form-textarea"
                id="contact-message"
                name="message"
                placeholder="Tell me about the role or project..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button className="contact__form-submit" type="submit">
              <FiSend /> Send Message
            </button>

            {status === 'success' && (
              <div className="contact__form-status contact__form-status--success">
                ✓ Your email client has been opened with the message!
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
