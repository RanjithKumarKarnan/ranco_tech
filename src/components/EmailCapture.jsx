'use client';

import { useState } from 'react';
import { submitLead } from '../lib/submitLead';
import { SITE } from '../data/site';

// Newsletter: pill field 448×48 with an inset button (reference: Home email CTA)
export const EmailCapture = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitLead({ email, source: 'newsletter' }, 'New Newsletter Subscriber — RanCoTech Website');
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return <p className="t-body mt-8" role="status">Thanks for subscribing — we’ll be in touch.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 w-full max-w-[448px]">
      <div className="flex h-12 items-center rounded-full border border-line bg-white pr-1 pl-6 focus-within:border-ink">
        <div className="flex min-w-0 flex-1 flex-col text-left">
          <label htmlFor="newsletter-email" className="font-mono text-[10px] leading-3 tracking-[0.5px] text-muted uppercase">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full bg-transparent text-[15px] leading-5 outline-none placeholder:text-muted"
          />
        </div>
        <button type="submit" disabled={status === 'loading'} className="pill pill-solid w-[143px] flex-shrink-0 disabled:opacity-60">
          {status === 'loading' ? 'Sending…' : 'Subscribe'}
        </button>
      </div>
      <p className="t-small text-dim mt-3" role={status === 'error' ? 'alert' : undefined}>
        {status === 'error' ? `Something went wrong. Please try again or email ${SITE.email}.` : 'No spam. Every email lets you unsubscribe.'}
      </p>
    </form>
  );
};
