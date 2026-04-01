"use client";
import React from 'react';

const EveningSection: React.FC = () => {
  return (
    <section
      id="the-evening"
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: 'var(--midnight)' }}
    >
      {/* Subtle geometric background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,217,255,0.03) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Section Label */}
        <div className="scroll-reveal flex flex-col items-center gap-6 mb-24">
          <span
            className="font-sans text-[9px] uppercase"
            style={{ letterSpacing: '0.4em', color: 'var(--cyan)' }}
          >
            I.
          </span>
          <h2
            className="font-display font-light text-center"
            style={{
              fontSize: 'clamp(36px, 6vw, 72px)',
              color: 'var(--silver)',
              letterSpacing: '-0.01em',
              lineHeight: 1.1,
            }}
          >
            The Experience
          </h2>
          <div className="flex items-center gap-4 w-full max-w-md">
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, var(--cyan-border))' }} />
            <div className="diamond-ornament" />
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(270deg, transparent, var(--cyan-border))' }} />
          </div>
        </div>

        {/* Main prose — two columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
          <div className="scroll-reveal scroll-reveal-delay-1">
            <p
              className="font-display italic mb-6"
              style={{
                fontSize: 'clamp(20px, 2.5vw, 28px)',
                color: 'var(--cyan)',
                lineHeight: 1.4,
                letterSpacing: '0.01em',
              }}
            >
              "This is not just another conference. It's a convergence."
            </p>
            <p
              className="font-sans font-light leading-relaxed"
              style={{ color: 'var(--silver-dim)', fontSize: '0.95rem', lineHeight: 1.9 }}
            >
              Nexus Summit has been meticulously crafted to bring together the brightest minds in technology, business, and innovation. Every session, every interaction, every moment has been designed to inspire and transform.
            </p>
          </div>

          <div className="scroll-reveal scroll-reveal-delay-2">
            <p
              className="font-sans font-light leading-relaxed mb-6"
              style={{ color: 'var(--silver-dim)', fontSize: '0.95rem', lineHeight: 1.9 }}
            >
              You're here because you're ready to shape the future. The dress code is business excellence. The expectation is that you'll arrive as someone who understands what that means.
            </p>
            <p
              className="font-sans font-light leading-relaxed"
              style={{ color: 'var(--silver-dim)', fontSize: '0.95rem', lineHeight: 1.9 }}
            >
              The summit begins at 9 AM and concludes when the conversations end. Between those hours, everything has been orchestrated for maximum impact.
            </p>
          </div>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 scroll-reveal scroll-reveal-delay-3">
          {[
            {
              number: 'I',
              title: 'Keynote Sessions',
              body: 'Visionary presentations from industry leaders who are shaping the future of technology and innovation.',
            },
            {
              number: 'II',
              title: 'Workshop Labs',
              body: 'Hands-on learning experiences with cutting-edge tools and frameworks led by expert practitioners.',
            },
            {
              number: 'III',
              title: 'Networking Hub',
              body: 'Strategic connections with peers, mentors, and potential partners in curated environments.',
            },
          ].map((pillar, i) => (
            <div
              key={i}
              className="flex flex-col gap-6 p-10"
              style={{
                borderLeft: i > 0 ? '1px solid rgba(0,217,255,0.12)' : 'none',
              }}
            >
              <span
                className="font-display italic"
                style={{ fontSize: '0.9rem', color: 'var(--cyan)', letterSpacing: '0.1em' }}
              >
                {pillar.number}
              </span>
              <h3
                className="font-display font-light"
                style={{ fontSize: '1.3rem', color: 'var(--silver)', letterSpacing: '0.02em' }}
              >
                {pillar.title}
              </h3>
              <div
                style={{
                  width: '32px',
                  height: '1px',
                  background: 'var(--cyan)',
                  opacity: 0.6,
                }}
              />
              <p
                className="font-sans font-light leading-relaxed"
                style={{ color: 'var(--silver-dim)', fontSize: '0.85rem', lineHeight: 1.8 }}
              >
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default EveningSection;