"use client";
import React, { useState, useEffect } from 'react';


const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-700"
      style={{
        background: scrolled
          ? 'rgba(10, 11, 30, 0.95)'
          : 'transparent',
        borderBottom: scrolled
          ? '1px solid rgba(0, 217, 255, 0.15)'
          : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
        {/* Logo Mark */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col gap-[3px]">
            <div className="h-px bg-cyan" style={{ width: '24px' }} />
            <div className="h-px bg-cyan opacity-50" style={{ width: '16px' }} />
            <div className="h-px bg-cyan" style={{ width: '20px' }} />
          </div>
          <span
            className="font-sans text-[10px] tracking-widest uppercase"
            style={{ color: 'var(--cyan)', letterSpacing: '0.3em' }}
          >
            Nexus Summit
          </span>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-10">
          {[
            { label: 'Experience', id: 'the-evening' },
            { label: 'Schedule', id: 'programme' },
            { label: 'Venue', id: 'venue' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="font-sans text-[10px] uppercase tracking-widest transition-colors duration-300"
              style={{ color: 'var(--silver-dim)', letterSpacing: '0.2em' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--cyan)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--silver-dim)')}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('rsvp')}
            className="btn-primary"
            style={{ padding: '10px 28px', fontSize: '0.6rem' }}
          >
            <span>Register</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;