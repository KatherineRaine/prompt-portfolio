import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import ContactForm from './ContactForm';
import './Contact.scss';

const email = 'katherineroyalraine@gmail.com';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="container">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-content">
        <ContactForm />
        <div className="contact-info">
          <p>
            I'm always open to discussing new projects, creative ideas, or opportunities to be
            part of your vision.
          </p>
          <a href="https://github.com/KatherineRaine" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGithub} /> GitHub
          </a>
          {/* TODO: replace with the current LinkedIn address */}
          <a href="https://ca.linkedin.com/in/ben-raine-a8abb61a2" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
          </a>
          <button type="button" onClick={copyEmail}>
            <FontAwesomeIcon icon={faEnvelope} /> {email}
          </button>
          <p className="contact-hint" role="status">{copied ? 'Copied' : 'Click the address to copy it'}</p>
        </div>
      </div>
      <footer>© 2026 Katherine Raine</footer>
    </div>
  );
};

export default Contact;
