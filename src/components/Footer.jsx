import { HiArrowUp } from 'react-icons/hi2';
import { FiGithub, FiMail, FiLinkedin } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__copy">
            © {new Date().getFullYear()} Aboi Samson Aboi. <span>Built with precision.</span>
          </div>

          <div className="footer__links">
            <a
              href="https://github.com/aboisam"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              <FiGithub /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/samaboi/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              <FiLinkedin /> LinkedIn
            </a>
            <a href="mailto:aboisam53@gmail.com" className="footer__link">
              <FiMail /> Email
            </a>
          </div>

          <button className="footer__back-top" onClick={scrollToTop}>
            Back to top <HiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
