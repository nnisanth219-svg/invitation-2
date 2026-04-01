"use client";
import React, { useState } from 'react';

interface RegistrationFormData {
  fullName: string;
  attendance: 'attend' | 'unable' | '';
  company: string;
  jobTitle: string;
  email: string;
  dietaryRequirements: string;
  sessionPreference: string;
  additionalNote: string;
}

const sessionOptions = [
  { value: '', label: 'Select a track' },
  { value: 'keynote', label: 'Keynote Sessions Only' },
  { value: 'workshop', label: 'Workshop Track' },
  { value: 'full', label: 'Full Conference Access' },
  { value: 'streaming', label: 'Streaming Pass' },
];

const RsvpSection: React.FC = () => {
  const [form, setForm] = useState<RegistrationFormData>({
    fullName: '',
    attendance: '',
    company: '',
    jobTitle: '',
    email: '',
    dietaryRequirements: '',
    sessionPreference: '',
    additionalNote: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.attendance || !form.email) return;
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: 'var(--midnight-mid)' }}
    >
      {/* Background geometric pattern */}
      <div
        className="absolute inset-0 pointer-events-none geo-pattern opacity-30"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(0,217,255,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="scroll-reveal flex flex-col items-center gap-4 mb-16">
          <span
            className="font-sans text-[9px] uppercase"
            style={{ letterSpacing: '0.4em', color: 'var(--cyan)' }}
          >
            IV.
          </span>
          <h2
            className="font-display font-light text-center"
            style={{
              fontSize: 'clamp(36px, 6vw, 72px)',
              color: 'var(--silver)',
              letterSpacing: '-0.01em',
            }}
          >
            Register Now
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
              letterSpacing: '0.12em',
              opacity: 0.7,
            }}
          >
            Please register by October 15, 2026
          </p>
        </div>

        {/* Form Container */}
        <div
          className="scroll-reveal scroll-reveal-delay-1 relative"
          style={{
            border: '1px solid rgba(0,217,255,0.2)',
            background: 'rgba(20,20,30,0.8)',
            padding: 'clamp(32px, 5vw, 64px)',
          }}
        >
          {/* Corner ornaments on form */}
          <div
            className="absolute top-0 left-0 pointer-events-none"
            style={{ width: '20px', height: '20px' }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '1px', background: 'var(--cyan)' }} />
            <div style={{ position: 'absolute', top: 0, left: 0, width: '1px', height: '100%', background: 'var(--cyan)' }} />
          </div>
          <div
            className="absolute top-0 right-0 pointer-events-none"
            style={{ width: '20px', height: '20px' }}
          >
            <div style={{ position: 'absolute', top: 0, right: 0, width: '100%', height: '1px', background: 'var(--cyan)' }} />
            <div style={{ position: 'absolute', top: 0, right: 0, width: '1px', height: '100%', background: 'var(--cyan)' }} />
          </div>
          <div
            className="absolute bottom-0 left-0 pointer-events-none"
            style={{ width: '20px', height: '20px' }}
          >
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '1px', background: 'var(--cyan)' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '1px', height: '100%', background: 'var(--cyan)' }} />
          </div>
          <div
            className="absolute bottom-0 right-0 pointer-events-none"
            style={{ width: '20px', height: '20px' }}
          >
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '100%', height: '1px', background: 'var(--cyan)' }} />
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '1px', height: '100%', background: 'var(--cyan)' }} />
          </div>

          {submitted ? (
            /* Success State */
            <div className="rsvp-success flex flex-col items-center gap-6 py-10 text-center">
              <div className="flex items-center gap-3">
                <div style={{ width: '40px', height: '1px', background: 'var(--cyan)' }} />
                <div className="diamond-ornament diamond-lg diamond-pulse" />
                <div style={{ width: '40px', height: '1px', background: 'var(--cyan)' }} />
              </div>
              <h3
                className="font-display font-light"
                style={{ fontSize: '2rem', color: 'var(--silver)', letterSpacing: '0.02em' }}
              >
                {form.attendance === 'attend' ?'Your registration is confirmed.' :'Your response is received.'}
              </h3>
              <p
                className="font-sans font-light"
                style={{ color: 'var(--silver-dim)', fontSize: '0.9rem', lineHeight: 1.8, maxWidth: '400px' }}
              >
                {form.attendance === 'attend'
                  ? `We look forward to seeing you on November 12th. Further details will be sent to your email.`
                  : `Your regrets are noted with understanding. We hope to see you at future events.`}
              </p>
              <div
                className="font-sans text-[9px] uppercase mt-4"
                style={{ letterSpacing: '0.3em', color: 'var(--cyan)', opacity: 0.6 }}
              >
                Nexus Summit Team
              </div>
            </div>
          ) : (
            /* Form */
            <form onSubmit={handleSubmit} className="flex flex-col gap-10">

              {/* Full Name */}
              <div>
                <label className="formal-label">Your Full Name</label>
                <input
                  type="text"
                  className="formal-input"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={e => setForm({ ...form, fullName: e.target.value })}
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="formal-label">Email Address</label>
                <input
                  type="email"
                  className="formal-input"
                  placeholder="your.email@company.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              {/* Company */}
              <div>
                <label className="formal-label">Company</label>
                <input
                  type="text"
                  className="formal-input"
                  placeholder="Your company name"
                  value={form.company}
                  onChange={e => setForm({ ...form, company: e.target.value })}
                />
              </div>

              {/* Job Title */}
              <div>
                <label className="formal-label">Job Title</label>
                <input
                  type="text"
                  className="formal-input"
                  placeholder="Your current role"
                  value={form.jobTitle}
                  onChange={e => setForm({ ...form, jobTitle: e.target.value })}
                />
              </div>

              {/* Attendance */}
              <div>
                <label className="formal-label" style={{ marginBottom: '12px', display: 'block' }}>
                  Will you attend?
                </label>
                <div className="formal-radio-group">
                  <label className="formal-radio-option">
                    <input
                      type="radio"
                      name="attendance"
                      value="attend"
                      checked={form.attendance === 'attend'}
                      onChange={() => setForm({ ...form, attendance: 'attend' })}
                    />
                    <div className="formal-radio-label">Yes, I'll Attend</div>
                  </label>
                  <label className="formal-radio-option">
                    <input
                      type="radio"
                      name="attendance"
                      value="unable"
                      checked={form.attendance === 'unable'}
                      onChange={() => setForm({ ...form, attendance: 'unable' })}
                    />
                    <div className="formal-radio-label">Unable to Attend</div>
                  </label>
                </div>
              </div>

              {/* Conditional fields for attendees */}
              {form.attendance === 'attend' && (
                <>
                  {/* Session preference */}
                  <div>
                    <label className="formal-label">Session Track</label>
                    <div className="relative">
                      <select
                        className="formal-select"
                        value={form.sessionPreference}
                        onChange={e => setForm({ ...form, sessionPreference: e.target.value })}
                      >
                        {sessionOptions.map((opt: any) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <div
                        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none"
                        style={{ color: 'var(--cyan)' }}
                      >
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Dietary requirements */}
                  <div>
                    <label className="formal-label">Dietary Requirements or Allergies</label>
                    <input
                      type="text"
                      className="formal-input"
                      placeholder="If none, please leave blank"
                      value={form.dietaryRequirements}
                      onChange={e => setForm({ ...form, dietaryRequirements: e.target.value })}
                    />
                  </div>
                </>
              )}

              {/* Additional note */}
              <div>
                <label className="formal-label">Additional Notes</label>
                <textarea
                  className="formal-textarea"
                  rows={3}
                  placeholder="Any special requirements or questions"
                  value={form.additionalNote}
                  onChange={e => setForm({ ...form, additionalNote: e.target.value })}
                />
              </div>

              {/* Submit */}
              <div className="flex flex-col items-center gap-4 pt-4">
                <button
                  type="submit"
                  className="btn-primary w-full justify-center"
                  disabled={isLoading || !form.fullName || !form.attendance || !form.email}
                  style={{
                    opacity: (!form.fullName || !form.attendance || !form.email) ? 0.4 : 1,
                    cursor: (!form.fullName || !form.attendance || !form.email) ? 'default' : 'pointer',
                  }}
                >
                  <span>
                    {isLoading
                      ? 'Processing...'
                      : form.attendance === 'unable' ?'Send Response' :'Complete Registration'}
                  </span>
                </button>
                <p
                  className="font-sans text-[9px] text-center uppercase"
                  style={{ letterSpacing: '0.2em', color: 'var(--silver-dim)', opacity: 0.4 }}
                >
                  Your registration will be confirmed by the Nexus Summit team
                </p>
              </div>

            </form>
          )}
        </div>

      </div>
    </section>
  );
};

export default RsvpSection;