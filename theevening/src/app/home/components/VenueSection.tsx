"use client";
import React from 'react';
import AppImage from '@/components/ui/AppImage';

const VenueSection: React.FC = () => {
  return (
    <section
      id="venue"
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: 'var(--midnight)' }}>
      
      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="scroll-reveal flex flex-col items-center gap-4 mb-20">
          <span
            className="font-sans text-[9px] uppercase"
            style={{ letterSpacing: '0.4em', color: 'var(--cyan)' }}>
            
            III.
          </span>
          <h2
            className="font-display font-light text-center"
            style={{
              fontSize: 'clamp(36px, 6vw, 72px)',
              color: 'var(--silver)',
              letterSpacing: '-0.01em'
            }}>
            
            The Venue
          </h2>
          <div className="flex items-center gap-4 w-full max-w-md">
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, var(--cyan-border))' }} />
            <div className="diamond-ornament" />
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(270deg, transparent, var(--cyan-border))' }} />
          </div>
        </div>

        {/* Asymmetric layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 mb-16">

          {/* Image — takes 3 columns */}
          <div
            className="scroll-reveal lg:col-span-3 relative overflow-hidden"
            style={{ height: '580px' }}>
            
            <AppImage
              src="https://images.unsplash.com/photo-15172453868074-12cc7b6e3433"
              alt="Modern conference auditorium with stage and professional lighting"
              fill
              className="object-cover"
              style={{ filter: 'grayscale(10%) brightness(0.85)' }} />
            
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(10,11,30,0.3) 0%, transparent 50%, rgba(10,11,30,0.5) 100%)'
              }} />
            
            {/* Cyan frame */}
            <div
              className="absolute inset-4 pointer-events-none"
              style={{ border: '1px solid rgba(0,217,255,0.25)' }} />
            
          </div>

          {/* Text — takes 2 columns */}
          <div
            className="scroll-reveal scroll-reveal-delay-2 lg:col-span-2 flex flex-col justify-center p-10 lg:p-14"
            style={{
              background: 'var(--midnight-surface)',
              border: '1px solid rgba(0,217,255,0.1)',
              borderLeft: 'none'
            }}>
            
            <p
              className="font-sans text-[9px] uppercase mb-6"
              style={{ letterSpacing: '0.35em', color: 'var(--cyan)' }}>
              
              Tech Convention Center, San Francisco
            </p>

            <h3
              className="font-display font-light mb-6"
              style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                color: 'var(--silver)',
                lineHeight: 1.2,
                letterSpacing: '0.01em'
              }}>
              
              Innovation Hall
            </h3>

            <div
              style={{ width: '40px', height: '1px', background: 'var(--cyan)', marginBottom: '24px', opacity: 0.7 }} />
            

            <p
              className="font-sans font-light leading-relaxed mb-8"
              style={{ color: 'var(--silver-dim)', fontSize: '0.9rem', lineHeight: 1.9 }}>
              
              Some venues are designed for the future. The Tech Convention Center's Innovation Hall is one of them. Since 2018, it has hosted groundbreaking tech events beneath its digital displays and modern architecture.
            </p>

            <p
              className="font-sans font-light leading-relaxed mb-10"
              style={{ color: 'var(--silver-dim)', fontSize: '0.9rem', lineHeight: 1.9, opacity: 0.8 }}>
              
              On November 12th, it becomes the nexus of innovation.
            </p>

            {/* Venue stats */}
            <div className="grid grid-cols-2 gap-6">
              {[
              { label: 'Established', value: '2018' },
              { label: 'Capacity', value: '500+' },
              { label: 'District', value: 'SoMa, SF' },
              { label: 'Style', value: 'Modern' }].
              map((stat, i) =>
              <div key={i} className="venue-stat">
                  <p
                  className="font-sans text-[9px] uppercase mb-1"
                  style={{ letterSpacing: '0.25em', color: 'var(--cyan)', opacity: 0.7 }}>
                  
                    {stat.label}
                  </p>
                  <p
                  className="font-display font-light"
                  style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>
                  
                    {stat.value}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Marquee — venue descriptors */}
        <div
          className="scroll-reveal overflow-hidden py-6"
          style={{ borderTop: '1px solid rgba(0,217,255,0.1)', borderBottom: '1px solid rgba(0,217,255,0.1)' }}>
          
          <div className="marquee-track">
            {[
            'Innovation Hall',
            '·',
            'Tech Convention Center',
            '·',
            'SoMa District',
            '·',
            'Business Professional',
            '·',
            'Modern Architecture',
            '·',
            'San Francisco',
            '·',
            'November 2026',
            '·',
            'Innovation Hall',
            '·',
            'Tech Convention Center',
            '·',
            'SoMa District',
            '·',
            'Business Professional',
            '·',
            'Modern Architecture',
            '·',
            'San Francisco',
            '·',
            'November 2026',
            '·'].
            map((word, i) =>
            <span
              key={i}
              className="font-sans text-[10px] uppercase mx-6"
              style={{
                letterSpacing: '0.3em',
                color: word === '·' ? 'var(--cyan)' : 'var(--silver-dim)',
                opacity: word === '·' ? 1 : 0.4,
                whiteSpace: 'nowrap'
              }}>
              
                {word}
              </span>
            )}
          </div>
        </div>

      </div>
    </section>);

};

export default VenueSection;