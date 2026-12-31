// app/components/landing/Hero.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sparkles, RotateCcw, ArrowRight, Globe } from 'lucide-react';

type PillarId = 'food' | 'wellness' | 'language' | 'business';

const PILLARS: {
  id: PillarId;
  label: string;
  tag: string;
  prompt: string;
  options: { label: string; sub: string; correct: boolean; feedback: string }[];
}[] = [
  {
    id: 'food',
    label: 'Som Tam Rush',
    tag: 'Food & Culture',
    prompt: 'Order: Classic Thai Som Tam — pick the core crunch base.',
    options: [
      {
        label: 'Green Papaya (มะละกอดิบ)',
        sub: 'Grön papaya • Shredded crisp',
        correct: true,
        feedback: 'Spot on! Crisp green papaya + lime + chili + palm sugar.',
      },
      {
        label: 'Ripe Mango',
        sub: 'Moget mango • Sweet dessert vibe',
        correct: false,
        feedback: 'Close, but Som Tam uses unripe green papaya for that snap.',
      },
    ],
  },
  {
    id: 'wellness',
    label: 'Herbal Lab',
    tag: 'Wellness',
    prompt: 'Luk Prakob compress: which aromatic root warms sore shoulders?',
    options: [
      {
        label: 'Plai (ไพล)',
        sub: 'Thai ginger • Traditional compress',
        correct: true,
        feedback: 'Yes! Plai is a signature botanical in Thai herbal compresses.',
      },
      {
        label: 'Vanilla Bean',
        sub: 'Vaniljstång • Baking spice',
        correct: false,
        feedback: 'Better for fika than a steaming Thai herbal compress.',
      },
    ],
  },
  {
    id: 'language',
    label: 'TH ↔ SV Match',
    tag: 'Language',
    prompt: 'Market greeting: how do you say "Thank you" politely in Thai?',
    options: [
      {
        label: 'ขอบคุณครับ / ค่ะ',
        sub: 'Tack • Khop khun',
        correct: true,
        feedback: 'Exact match — pairs naturally with "Tack" in Swedish.',
      },
      {
        label: 'สวัสดี',
        sub: 'Hej • Hello / Greeting',
        correct: false,
        feedback: 'That’s hello/greeting — try the polite thank-you phrase.',
      },
    ],
  },
  {
    id: 'business',
    label: 'Fika Ledger',
    tag: 'SV Business & Accounting',
    prompt: 'Bookkeeping check: where does customer VAT/moms collected belong?',
    options: [
      {
        label: 'Utgående moms (Liability)',
        sub: 'Skuld till Skatteverket',
        correct: true,
        feedback: 'Clean ledger! Output VAT is tracked separately from revenue.',
      },
      {
        label: 'Nettoomsättning',
        sub: 'Sales excl. VAT',
        correct: false,
        feedback: 'Net sales excludes VAT — track utgående moms on its own line.',
      },
    ],
  },
];

export default function Hero() {
  const [activeId, setActiveId] = useState<PillarId>('food');
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);

  const current = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];
  const selected = pickedIndex !== null ? current.options[pickedIndex] : null;

  function selectPillar(id: PillarId) {
    setActiveId(id);
    setPickedIndex(null);
  }

  function handlePick(idx: number) {
    setPickedIndex(idx);
    if (current.options[idx].correct) {
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  }

  function resetRound() {
    setPickedIndex(null);
    setStreak(0);
  }

  return (
    <section
      id="hero-game"
      className="relative overflow-hidden bg-cream border-b border-hairline"
    >
      {/* Subtle editorial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#422646]/10 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Editorial Hub Pitch */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#422646]/20 bg-white/80 px-3.5 py-1 text-xs font-medium text-[#422646]">
            <Sparkles className="w-3.5 h-3.5" />
            Browser Game Hub • No Sign-Up Required
          </div>

          <h1 className="font-headline text-4xl sm:text-5xl font-semibold tracking-tight text-charcoal leading-[1.08]">
            Play Thai culture.{' '}
            <span className="text-[#422646]">Learn language &amp; business.</span>
          </h1>

          <p className="font-body text-base sm:text-lg text-charcoal-soft max-w-xl leading-relaxed">
            Bite-sized browser games blending Thai food and herbal wellness with
            Thai–Swedish vocabulary, Swedish business basics, and accounting.
          </p>

          {/* Learning Track Pills */}
          <div className="flex flex-wrap gap-2">
            {PILLARS.map((pillar) => {
              const isActive = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => selectPillar(pillar.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                    isActive
                      ? 'bg-[#422646] text-white border-[#422646]'
                      : 'bg-white/70 text-charcoal-soft border-hairline hover:border-[#422646]/40 hover:text-charcoal'
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#stage-play"
              onClick={(e) => {
                e.preventDefault();
                handlePick(0);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#422646] hover:bg-[#422646]/90 text-white px-6 py-3 text-sm font-medium transition-colors"
            >
              Quick-Test Round
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/#explore"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white/80 hover:bg-white text-charcoal px-5 py-3 text-sm font-medium transition-colors"
            >
              <Globe className="w-4 h-4 text-[#422646]" />
              All Games &amp; Coming Soon
            </Link>
          </div>
        </div>

        {/* Right: Playable Hero Game Stage */}
        <div id="stage-play" className="lg:col-span-6">
          <div className="rounded-3xl border border-[#422646]/15 bg-white shadow-sm overflow-hidden">
            {/* Stage Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#422646] text-white">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                <span className="text-xs uppercase tracking-wider font-medium opacity-90">
                  {current.tag}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-medium">
                  Streak: {streak}
                </span>
                <button
                  type="button"
                  onClick={resetRound}
                  aria-label="Reset round"
                  className="p-1 rounded-full hover:bg-white/15 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Stage Body */}
            <div className="p-6 sm:p-7 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#422646]">
                  LIVE DEMO • {current.label.toUpperCase()}
                </p>
                <h2 className="font-headline text-xl sm:text-2xl font-semibold text-charcoal">
                  {current.prompt}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {current.options.map((opt, idx) => {
                  const isPicked = pickedIndex === idx;
                  const stateStyle = !isPicked
                    ? 'border-hairline bg-cream/60 hover:border-[#422646]/50 hover:bg-cream'
                    : opt.correct
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                      : 'border-amber-600 bg-amber-50 text-amber-950';

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handlePick(idx)}
                      className={`text-left rounded-2xl border p-4 transition-all ${stateStyle}`}
                    >
                      <div className="font-medium text-sm text-charcoal">
                        {opt.label}
                      </div>
                      <div className="text-xs text-charcoal-soft mt-1">
                        {opt.sub}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Feedback Footer */}
              <div className="min-h-[52px] rounded-2xl bg-cream/80 border border-hairline px-4 py-3 flex items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-charcoal-soft">
                  {selected
                    ? selected.feedback
                    : 'Pick an answer above to test the hub loop—no account needed.'}
                </p>
                {selected && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx =
                        (PILLARS.findIndex((p) => p.id === activeId) + 1) %
                        PILLARS.length;
                      selectPillar(PILLARS[nextIdx].id);
                    }}
                    className="shrink-0 text-xs font-semibold text-[#422646] hover:underline"
                  >
                    Next →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
