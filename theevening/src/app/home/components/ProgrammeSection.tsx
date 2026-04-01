"use client";
import React from 'react';

interface ProgrammeItem {
  time: string;
  title: string;
  description: string;
  isHighlight?: boolean;
}

const programme: ProgrammeItem[] = [
  {
    time: '09:00',
    title: 'Registration & Welcome Coffee',
    description: 'Attendees check in and network over coffee. The summit begins with casual connections.',
  },
  {
    time: '09:45',
    title: 'Opening Keynote',
    description: 'Visionary insights on the future of technology and its impact on business and society.',
    isHighlight: true,
  },
  {
    time: '11:00',
    title: 'Tech Innovation Panel',
    description: 'Industry leaders discuss emerging technologies and their practical applications.',
    isHighlight: true,
  },
  {
    time: '12:30',
    title: 'Networking Lunch',
    description: 'Curated lunch sessions designed to foster meaningful connections and collaborations.',
  },
  {
    time: '14:00',
    title: 'Workshop Sessions',
    description: 'Hands-on learning experiences with cutting-edge tools and frameworks.',
    isHighlight: true,
  },
  {
    time: '16:30',
    title: 'Closing Keynote & Reception',
    description: 'Final insights followed by evening reception to continue conversations.',
  },
];

const ProgrammeSection: React.FC = () => {
  return (
    <section
      id="programme"
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: 'var(--midnight-mid)' }}
    >
      {/* Geometric side ornament */}
      <div
        className="absolute left-0 top-0 bottom-0 w-px pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(0,217,255,0.2), transparent)' }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-px pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(0,217,255,0.2), transparent)' }}
      />

      <div className="max-w-4xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="scroll-reveal flex flex-col items-center gap-4 mb-20">
          <span
            className="font-sans text-[9px] uppercase"
            style={{ letterSpacing: '0.4em', color: 'var(--cyan)' }}
          >
            II.
          </span>
          <h2
            className="font-display font-light text-center"
            style={{
              fontSize: 'clamp(36px, 6vw, 72px)',
              color: 'var(--silver)',
              letterSpacing: '-0.01em',
            }}
          >
            The Schedule
          </h2>
          <div className="flex items-center gap-4 w-full max-w-md">
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, var(--cyan-border))' }} />
            <div className="diamond-ornament" />
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(270deg, transparent, var(--cyan-border))' }} />
          </div>
          <p
            className="font-sans font-light text-center"
            style={{
              color: 'var(--silver-dim)',
              fontSize: '0.8rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              opacity: 0.7,
            }}
          >
            November 12, 2026 · Tech Convention Center, San Francisco
          </p>
        </div>

        {/* Programme list */}
        <div className="flex flex-col gap-0">
          {programme.map((item, index) => (
            <div
              key={index}
              className={`scroll-reveal scroll-reveal-delay-${Math.min(index + 1, 5)} programme-item`}
              style={{
                padding: '28px 0 28px 32px',
                marginLeft: '20px',
                borderBottom: index < programme.length - 1
                  ? '1px solid rgba(225,232,240,0.04)'
                  : 'none',
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12">
                {/* Time */}
                <div className="flex-shrink-0 w-20">
                  <span
                    className="font-sans font-light"
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.2em',
                      color: item.isHighlight ? 'var(--cyan)' : 'var(--silver-dim)',
                      opacity: item.isHighlight ? 1 : 0.6,
                    }}
                  >
                    {item.time}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3
                    className="font-display font-light mb-2"
                    style={{
                      fontSize: item.isHighlight ? '1.2rem' : '1rem',
                      color: item.isHighlight ? 'var(--silver)' : 'var(--silver-dim)',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-sans font-light leading-relaxed"
                    style={{
                      color: 'var(--silver-dim)',
                      fontSize: '0.85rem',
                      lineHeight: 1.8,
                      opacity: 0.7,
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Highlight badge */}
                {item.isHighlight && (
                  <div className="flex-shrink-0">
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        background: 'var(--cyan)',
                        transform: 'rotate(45deg)',
                        opacity: 0.8,
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Dress code note */}
        <div
          className="scroll-reveal scroll-reveal-delay-4 mt-16 p-8 text-center"
          style={{
            border: '1px solid rgba(0,217,255,0.2)',
            background: 'rgba(0,217,255,0.03)',
          }}
        >
          <p
            className="font-sans text-[9px] uppercase mb-3"
            style={{ letterSpacing: '0.35em', color: 'var(--cyan)' }}
          >
            Dress Code
          </p>
          <p
            className="font-display italic"
            style={{ fontSize: '1.1rem', color: 'var(--silver)', letterSpacing: '0.05em' }}
          >
            Business Professional
          </p>
          <p
            className="font-sans font-light mt-3"
            style={{ color: 'var(--silver-dim)', fontSize: '0.8rem', letterSpacing: '0.08em', opacity: 0.6 }}
          >
            Business attire recommended. Smart casual acceptable for evening events.
          </p>
        </div>

      </div>
    </section>
  );
};

export default ProgrammeSection;