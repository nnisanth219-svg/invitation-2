import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer
      className="py-16 flex flex-col items-center gap-4"
      style={{ borderTop: '1px solid rgba(0, 217, 255, 0.1)' }}
    >
      {/* Diamond ornament */}
      <div className="flex items-center gap-3">
        <div className="diamond-ornament diamond-pulse" />
        <div
          className="font-display italic text-sm"
          style={{ color: 'var(--cyan-dim)', letterSpacing: '0.1em' }}
        >
          Nexus Summit
        </div>
        <div className="diamond-ornament diamond-pulse" />
      </div>
      <p
        className="font-sans text-[10px] uppercase tracking-widest"
        style={{ color: 'var(--silver-dim)', opacity: 0.4, letterSpacing: '0.25em' }}
      >
        © 2026 · Where innovation connects
      </p>
    </footer>
  );
};

export default Footer;