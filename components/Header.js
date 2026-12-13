'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

const links = [
  { href: '/#about', id: 'about', label: 'About' },
  { href: '/#education', id: 'education', label: 'Education' },
  { href: '/#services', id: 'services', label: 'Services' },
  { href: '/#engine', id: 'engine', label: 'Architecture' },
  { href: '/#projects', id: 'projects', label: 'Projects' },
  { href: '/#skills', id: 'skills', label: 'Skills' },
  { href: '/#contact', id: 'contact', label: 'Contact' },
];

export default function Header() {
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    let observed = 0;
    links.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) {
        observer.observe(element);
        observed += 1;
      }
    });

    if (!observed) setActive('');

    return () => observer.disconnect();
  }, [pathname]);

  function handleNavClick() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="container site-header-inner">
        <a href="/#top" className="logo">
          Rofiqul Islam<span className="logo-dot"> Rimon</span>
        </a>

        <nav id="site-nav" aria-label="Primary" className={`nav${menuOpen ? ' nav-open' : ''}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.id ? 'nav-active' : ''}
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
          <a href="/#contact" className="btn btn-solid nav-cta" onClick={handleNavClick}>
            Let's talk →
          </a>
        </nav>

        <button
          className="nav-hamburger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
