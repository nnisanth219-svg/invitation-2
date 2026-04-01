"use client";
import React, { useEffect, useRef } from 'react';

const HeroSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      draw();
    };

    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);

      const cyan = 'rgba(0, 217, 255, 0.15)';
      const cyanBright = 'rgba(0, 217, 255, 0.3)';
      const cx = w / 2;
      const cy = h / 2;

      // Outer geometric rings
      const radii = [Math.min(w, h) * 0.42, Math.min(w, h) * 0.36, Math.min(w, h) * 0.30];
      radii.forEach((r, i) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = i === 1 ? cyanBright : cyan;
        ctx.lineWidth = i === 1 ? 0.8 : 0.5;
        ctx.stroke();
      });

      // Geometric octagon
      ctx.beginPath();
      const sides = 8;
      const octR = Math.min(w, h) * 0.32;
      for (let i = 0; i < sides; i++) {
        const angle = i * Math.PI * 2 / sides - Math.PI / 8;
        const x = cx + octR * Math.cos(angle);
        const y = cy + octR * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(0, 217, 255, 0.2)';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // Inner diamond / square rotated 45
      const sqR = Math.min(w, h) * 0.18;
      ctx.beginPath();
      ctx.moveTo(cx, cy - sqR);
      ctx.lineTo(cx + sqR, cy);
      ctx.lineTo(cx, cy + sqR);
      ctx.lineTo(cx - sqR, cy);
      ctx.closePath();
      ctx.strokeStyle = 'rgba(0, 217, 255, 0.35)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Radiating lines (12 spokes)
      for (let i = 0; i < 12; i++) {
        const angle = i * Math.PI * 2 / 12;
        const inner = Math.min(w, h) * 0.20;
        const outer = Math.min(w, h) * 0.28;
        ctx.beginPath();
        ctx.moveTo(cx + inner * Math.cos(angle), cy + inner * Math.sin(angle));
        ctx.lineTo(cx + outer * Math.cos(angle), cy + outer * Math.sin(angle));
        ctx.strokeStyle = 'rgba(0, 217, 255, 0.18)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Corner geometric crosses
      const corners = [
      [w * 0.08, h * 0.08],
      [w * 0.92, h * 0.08],
      [w * 0.08, h * 0.92],
      [w * 0.92, h * 0.92]];

      corners.forEach(([x, y]) => {
        const s = 16;
        ctx.strokeStyle = 'rgba(0, 217, 255, 0.4)';
        ctx.lineWidth = 0.8;
        // Horizontal
        ctx.beginPath();
        ctx.moveTo(x - s, y);
        ctx.lineTo(x + s, y);
        ctx.stroke();
        // Vertical
        ctx.beginPath();
        ctx.moveTo(x, y - s);
        ctx.lineTo(x, y + s);
        ctx.stroke();
        // Diamond
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 217, 255, 0.5)';
        ctx.fill();
      });

      // Horizontal gold lines (Art Deco)
      const lineY1 = cy - Math.min(w, h) * 0.14;
      const lineY2 = cy + Math.min(w, h) * 0.14;
      [lineY1, lineY2].forEach((ly) => {
        const grd = ctx.createLinearGradient(cx - 120, ly, cx + 120, ly);
        grd.addColorStop(0, 'transparent');
        grd.addColorStop(0.3, 'rgba(0, 217, 255, 0.4)');
        grd.addColorStop(0.5, 'rgba(0, 217, 255, 0.6)');
        grd.addColorStop(0.7, 'rgba(0, 217, 255, 0.4)');
        grd.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.moveTo(cx - 120, ly);
        ctx.lineTo(cx + 120, ly);
        ctx.strokeStyle = grd;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'var(--midnight)' }}>
      
      {/* Background photo */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df7f"
          alt="Tech conference stage"
          className="w-full h-full object-cover"
          style={{ opacity: 0.12 }} />
        
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,217,255,0.04) 0%, transparent 70%), linear-gradient(to bottom, rgba(10,11,30,0.4) 0%, rgba(10,11,30,0.2) 40%, rgba(10,11,30,0.8) 100%)'
          }} />
        
      </div>

      {/* Geometric canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10"
        style={{ pointerEvents: 'none' }} />
      

      {/* Border draw lines */}
      <div className="absolute inset-0 z-20 pointer-events-none" style={{ margin: '24px' }}>
        <div className="relative w-full h-full">
          <div className="border-draw-top" />
          <div className="border-draw-bottom" />
          <div className="border-draw-left" />
          <div className="border-draw-right" />
          <div className="corner-ornament corner-tl" />
          <div className="corner-ornament corner-tr" />
          <div className="corner-ornament corner-bl" />
          <div className="corner-ornament corner-br" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-30 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">

        {/* Occasion label */}
        <div
          className="hero-subtitle-reveal flex items-center gap-3 mb-12"
          style={{ animationDelay: '2.0s' }}>
          
          <div className="diamond-ornament" style={{ width: '6px', height: '6px' }} />
          <span
            className="font-sans text-[9px] uppercase"
            style={{ letterSpacing: '0.4em', color: 'var(--cyan)', opacity: 0.9 }}>
            
            Premier Tech Conference
          </span>
          <div className="diamond-ornament" style={{ width: '6px', height: '6px' }} />
        </div>

        {/* Names */}
        <div className="hero-reveal">
          <h1
            className="font-display font-light leading-none text-center"
            style={{
              fontSize: 'clamp(52px, 9vw, 110px)',
              color: 'var(--silver)',
              letterSpacing: '-0.02em',
              lineHeight: 0.95
            }}>
            
            <span
              style={{
                background: 'linear-gradient(135deg, var(--silver) 0%, var(--cyan-light) 40%, var(--silver) 70%, var(--cyan) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                display: 'block'
              }}>
              
              Nexus
            </span>
            <span
              className="font-display italic"
              style={{
                fontSize: 'clamp(20px, 3.5vw, 44px)',
                color: 'var(--cyan)',
                letterSpacing: '0.3em',
                display: 'block',
                margin: '8px 0',
                WebkitTextFillColor: 'var(--cyan)'
              }}>
              
              &
            </span>
            <span
              style={{
                background: 'linear-gradient(135deg, var(--cyan) 0%, var(--silver) 40%, var(--cyan-light) 70%, var(--silver) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                display: 'block'
              }}>
              
              Summit
            </span>
          </h1>
        </div>

        {/* Date & oneliner */}
        <div
          className="hero-subtitle-reveal flex flex-col items-center gap-6 mt-10"
          style={{ animationDelay: '2.6s' }}>
          
          {/* Cyan divider */}
          <div className="flex items-center gap-4 w-full max-w-xs">
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, var(--cyan-border))' }} />
            <div className="diamond-ornament diamond-lg diamond-pulse" />
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(270deg, transparent, var(--cyan-border))' }} />
          </div>

          <p
            className="font-sans font-light"
            style={{
              fontSize: '0.8rem',
              letterSpacing: '0.3em',
              color: 'var(--silver-dim)',
              textTransform: 'uppercase'
            }}>
            
            November 12-14, 2026
          </p>

          <p
            className="font-display italic"
            style={{
              fontSize: 'clamp(14px, 2vw, 20px)',
              color: 'var(--cyan)',
              letterSpacing: '0.05em',
              opacity: 0.85
            }}>
            
            Where innovation shapes tomorrow.
          </p>
        </div>

        {/* CTAs */}
        <div
          className="hero-cta-reveal flex flex-col sm:flex-row items-center gap-4 mt-14"
          style={{ animationDelay: '3.2s' }}>
          
          <button
            className="btn-primary"
            onClick={() => document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' })}>
            
            <span>Register Now</span>
          </button>
          <button
            className="btn-secondary"
            onClick={() => {
              const icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:20261112T090000Z\nDTEND:20261114T180000Z\nSUMMARY:Nexus Summit 2026\nDESCRIPTION:Premier Tech Conference - Where Innovation Meets Excellence\nLOCATION:Tech Convention Center, San Francisco\nEND:VEVENT\nEND:VCALENDAR`;
              const blob = new Blob([icsContent], { type: 'text/calendar' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'NexusSummit.ics';
              a.click();
            }}>
            
            <span>Add to Calendar</span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        style={{ animation: 'revealFade 1s ease-out 3.5s forwards', opacity: 0 }}>
        
        <span
          className="font-sans text-[9px] uppercase"
          style={{ letterSpacing: '0.3em', color: 'var(--cyan)', opacity: 0.5 }}>
          
          Explore
        </span>
        <div
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(180deg, var(--cyan), transparent)',
            animation: 'cyanPulse 2s ease-in-out infinite'
          }} />
        
      </div>
    </section>);

};

export default HeroSection;