// app/components/landing/LandingFooter.tsx
'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';

export default function LandingFooter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleNotify(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || sending) return;
    setSending(true);
    setError(null);

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? 'Signup failed. Please try again.');
        return;
      }
      setSubmitted(true);
      setEmail('');
    } catch {
      setError('Signup failed. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <footer className="bg-cream border-t border-hairline text-charcoal">
      {/* Launch Notification Strip */}
      <div id="notify" className="border-b border-hairline bg-[#422646]/5">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#422646]">
              Hub Updates • No Spam
            </p>
            <h2 className="font-headline text-2xl font-semibold tracking-tight text-charcoal">
              Get notified when new Thai–Swedish &amp; accounting games drop
            </h2>
            <p className="font-body text-sm text-charcoal-soft">
              One short note when Herbal Compress Lab, Thai–Swedish Market Match,
              or Fika &amp; Pad Thai Ledger goes live.
            </p>
          </div>

          {submitted ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-700 text-white px-5 py-3 text-sm font-medium">
              <Check className="w-4 h-4" />
              You&apos;re on the launch list.
            </div>
          ) : (
            <div className="w-full md:w-auto max-w-md space-y-2">
              <form onSubmit={handleNotify} className="flex gap-2">
                <label htmlFor="notify-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="notify-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? 'notify-error' : undefined}
                  className="flex-1 min-w-0 rounded-full border border-hairline bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/70 focus:outline-none focus:border-[#422646]"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#422646] hover:bg-[#422646]/90 disabled:opacity-60 text-white px-5 py-2.5 text-sm font-medium transition-colors shrink-0"
                >
                  {sending ? 'Sending…' : 'Notify Me'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              {error && (
                <p id="notify-error" role="alert" className="px-4 text-xs text-terracotta">
                  {error}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-3">
          <Link href="/" className="inline-flex items-center gap-2">
            <Image
              src="/society_logo.png"
              alt="Somtam Market"
              width={180}
              height={180}
              className="h-9 w-auto"
            />
          </Link>
          <p className="font-body text-sm text-charcoal-soft max-w-sm leading-relaxed">
            A browser-based game hub for Thai food, wellness, Thai–Swedish
            language, Swedish business basics, and accounting.
          </p>
        </div>

        <div className="lg:col-span-3 space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
            Games
          </h3>
          <ul className="space-y-2 text-sm text-charcoal-soft">
            <li>
              <Link href="/#hero-game" className="hover:text-[#422646]">
                Som Tam Rush
              </Link>
            </li>
            <li>
              <Link href="/#explore" className="hover:text-[#422646]">
                Herbal Compress Lab
              </Link>
            </li>
            <li>
              <Link href="/#explore" className="hover:text-[#422646]">
                Thai–Swedish Match
              </Link>
            </li>
            <li>
              <Link href="/#explore" className="hover:text-[#422646]">
                Fika &amp; Pad Thai Ledger
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2 space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
            Hub
          </h3>
          <ul className="space-y-2 text-sm text-charcoal-soft">
            <li>
              <Link href="/" className="hover:text-[#422646]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#422646]">
                About the Pivot
              </Link>
            </li>
            <li>
              <Link href="/#hero-game" className="hover:text-[#422646]">
                Play Now
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2 space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
            Support
          </h3>
          <ul className="space-y-2 text-sm text-charcoal-soft">
            <li>
              <a
                href="#notify"
                className="hover:text-[#422646]"
              >
                Launch Alerts
              </a>
            </li>
            <li>
              <Link href="/login" className="hover:text-[#422646]">
                Account
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-[#422646]">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-hairline">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-charcoal-soft">
          <p>© 2026 Somtam Market — Play &amp; Learn Hub</p>
          <p>Browser-first • Built on Next.js &amp; Railway</p>
        </div>
      </div>
    </footer>
  );
}
