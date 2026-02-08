import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import ContactForm from './ContactForm';
import './Contact.scss';

const Contact = () => {
  const email = 'katherineroyalraine@gmail.com';

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(email);
    // You could add a toast notification here
  };

  return (
    <div className="contact">
      <div className="container">
        <motion.h2
          className="section-title gradient-text"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.h2>

        <motion.p
          className="contact-intro"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </motion.p>

        <div className="contact-content">
          <ContactForm />

          <motion.div
            className="contact-info glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3>Connect With Me</h3>

            <div className="social-links">
              <a
                href="https://github.com/BenjaminRaine"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <FontAwesomeIcon icon={faGithub} />
                <span>GitHub</span>
              </a>

              <a
                href="https://ca.linkedin.com/in/ben-raine-a8abb61a2"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <FontAwesomeIcon icon={faLinkedin} />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="direct-contact">
              <h4>Direct Email</h4>
              <button
                className="email-button"
                onClick={copyEmailToClipboard}
                title="Click to copy"
              >
                <FontAwesomeIcon icon={faEnvelope} />
                <span>{email}</span>
              </button>
              <p className="email-hint">Click to copy to clipboard</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="contact-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p>© 2026 Katherine Raine. Built with React & SCSS.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
