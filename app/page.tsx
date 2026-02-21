'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function WaitlistPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const n = name.trim();
    const em = email.trim();
    if (!n) { setErr('Name is required.'); return; }
    if (!em) { setErr('Email is required.'); return; }
    if (!EMAIL_RE.test(em)) { setErr('Please enter a valid email.'); return; }
    setLoading(true);
    try {
      if (!supabase) {
        setErr('Signup is temporarily unavailable.');
        setLoading(false);
        return;
      }
      const { error } = await supabase.from('waitlist_signups').insert({ name: n, email: em });
      if (error) {
        setErr(error.message || 'Something went wrong.');
        setLoading(false);
        return;
      }
      setDone(true);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
      <div style={{ maxWidth: '28rem', width: '100%', textAlign: 'center' }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', color: 'rgba(0,227,135,0.9)', marginBottom: '0.5rem' }}>
          EARLY ACCESS
        </p>
        <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Join the waitlist
        </h1>
        <p style={{ color: 'rgba(226,232,240,0.8)', fontSize: '0.9375rem', marginBottom: '1.5rem' }}>
          Enter your name and email. We’ll get in touch and send you the demo link—no instant access here.
        </p>

        {done ? (
          <div className="success">
            You’re on the list. We’ll email you the demo link.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label htmlFor="name" className="label">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                required
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="email" className="label">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
                autoComplete="email"
              />
            </div>
            {err && <p className="error" role="alert">{err}</p>}
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Submitting…' : 'Join the waitlist'}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
