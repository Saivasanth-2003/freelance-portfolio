
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiArrowUp,
} from 'react-icons/fi';
import './Footer.scss';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="brand-name">Digital Solutions</h3>
            <p className="brand-description">
              Transforming traditional businesses into digital powerhouses with
              AI-powered web solutions and automation.
            </p>
            <div className="social-icons">
              {[
                { icon: <FiGithub />, link: 'https://github.com' },
                { icon: <FiLinkedin />, link: 'https://linkedin.com' },
                { icon: <FiTwitter />, link: 'https://twitter.com' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.95 }}
                  className="social-link"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services">Full-Stack Development</Link></li>
              <li><Link to="/services">AI Automation</Link></li>
              <li><Link to="/services">Digital Transformation</Link></li>
              <li><Link to="/services">Low-Code Solutions</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </div>

          <div className="footer-section contact-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item"><FiMail /><span>hello@digitalsolutions.com</span></div>
              <div className="contact-item"><FiPhone /><span>+1 (555) 123-4567</span></div>
              <div className="contact-item"><FiMapPin /><span>San Francisco, CA</span></div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Digital Solutions. All rights reserved.</p>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>

      <motion.button
        className="scroll-to-top"
        onClick={scrollToTop}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        title="Scroll to top"
      >
        <FiArrowUp />
      </motion.button>
    </footer>
  );
};

export default Footer;
