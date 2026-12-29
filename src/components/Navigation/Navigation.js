import React, { useEffect, useState } from 'react';
import './Navigation.scss';

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

const Navigation = () => {
  const [active, setActive] = useState('home');

  // Marks the section crossing a line a third of the way down the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      }),
      { rootMargin: '-33% 0px -66% 0px' }
    );
    document.querySelectorAll('main > section').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="site-nav" aria-label="Main">
      <a className="nav-home" href="#home" aria-label="Katherine Raine, back to top">KR</a>
      <ul>
        {links.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
