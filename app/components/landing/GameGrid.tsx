// app/components/landing/ExploreGrid.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, Play, Sparkles } from 'lucide-react';

type TrackFilter = 'all' | 'food' | 'wellness' | 'language' | 'business';

export interface GameHubItem {
  id: string;
  slug: string;
  title: string;
  pillar: Exclude<TrackFilter, 'all'>;
  categoryLabel: string;
  hook: string;
  learningTakeaway: string;
  duration: string;
  status: 'playable' | 'coming-soon';
  accentBg: string;
  accentBadge: string;
}

const GAME_HUB_ITEMS: GameHubItem[] = [
  {
    id: 'som-tam-rush',
    slug: '/#hero-game',
    title: 'Som Tam Rush',
    pillar: 'food',
    categoryLabel: 'Food & Culture',
    hook: 'Pound and balance regional papaya salad orders under a friendly timer.',
    learningTakeaway: 'Spice scales, Isan vs. Central staples & ingredient names',
    duration: '3 min',
    status: 'playable',
    accentBg: 'from-[#422646]/12 via-amber-100/60 to-cream',
    accentBadge: 'bg-emerald-700 text-white',
  },
  {
    id: 'herbal-compress-lab',
    slug: '/games/herbal-compress-lab',
    title: 'Herbal Compress Lab',
    pillar: 'wellness',
    categoryLabel: 'Wellness',
    hook: 'Blend traditional Luk Prakob botanicals for recovery and calm.',
    learningTakeaway: 'Plai, lemongrass, camphor & mindful breathing cues',
    duration: '2–4 min',
    status: 'coming-soon',
    accentBg: 'from-emerald-900/10 via-teal-50/70 to-cream',
    accentBadge: 'bg-white/90 text-charcoal border border-hairline',
  },
  {
    id: 'thai-swedish-match',
    slug: '/games/thai-swedish-match',
    title: 'Thai–Swedish Market Match',
    pillar: 'language',
    categoryLabel: 'Language',
    hook: 'Pair everyday stall phrases, numbers, and polite cues across both languages.',
    learningTakeaway: 'Practical TH ↔ SV vocabulary & pronunciation context',
    duration: '3 min',
    status: 'coming-soon',
    accentBg: 'from-sky-900/10 via-indigo-50/60 to-cream',
    accentBadge: 'bg-white/90 text-charcoal border border-hairline',
  },
  {
    id: 'fika-pad-thai-ledger',
    slug: '/games/fika-pad-thai-ledger',
    title: 'Fika & Pad Thai Ledger',
    pillar: 'business',
    categoryLabel: 'SV Business & Accounting',
    hook: 'Run a bite-sized Thai–Swedish stall and close out the daily books.',
    learningTakeaway: 'Moms (VAT), revenue vs. liabilities & basic bookkeeping',
    duration: '4–5 min',
    status: 'coming-soon',
    accentBg: 'from-amber-900/10 via-orange-50/70 to-cream',
    accentBadge: 'bg-white/90 text-charcoal border border-hairline',
  },
];

const FILTERS: { id: TrackFilter; label: string }[] = [
  { id: 'all', label: 'All Tracks' },
  { id: 'food', label: 'Food' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'language', label: 'TH ↔ SV' },
  { id: 'business', label: 'SV Business' },
];

export default function GameGrid() {
  const [filter, setFilter] = useState<TrackFilter>('all');

  const visibleGames =
    filter === 'all'
      ? GAME_HUB_ITEMS
      : GAME_HUB_ITEMS.filter((item) => item.pillar === filter);

  return (
    <section
      id="explore"
      className="bg-cream/60 py-14 md:py-20 border-b border-hairline"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8 space-y-8">
        {/* Section Header + Track Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#422646]">
              <Sparkles className="w-3.5 h-3.5" />
              Game Hub Catalog
            </div>
            <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-tight text-charcoal">
              Explore the learning arcade
            </h2>
            <p className="font-body text-sm sm:text-base text-charcoal-soft max-w-xl">
              Start with our live Som Tam game today, then unlock upcoming
              wellness, bilingual, and Swedish accounting rounds.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#422646] text-white border-[#422646]'
                      : 'bg-white text-charcoal-soft border-hairline hover:border-[#422646]/40 hover:text-charcoal'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Card Game Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleGames.map((game) => {
            const isPlayable = game.status === 'playable';

            return (
              <article
                key={game.id}
                className="group rounded-3xl border border-hairline bg-white overflow-hidden flex flex-col justify-between transition-all hover:border-[#422646]/40 hover:shadow-sm"
              >
                <div>
                  {/* Card Visual Header */}
                  <div
                    className={`h-36 p-4 bg-gradient-to-br ${game.accentBg} border-b border-hairline flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-charcoal/80 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full border border-hairline">
                        {game.categoryLabel}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1 ${game.accentBadge}`}
                      >
                        {isPlayable ? (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            Play Now
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3" />
                            Coming Soon
                          </>
                        )}
                      </span>
                    </div>

                    <div className="text-xs text-charcoal-soft font-medium">
                      ~{game.duration} per round
                    </div>
                  </div>

                  {/* Card Copy */}
                  <div className="p-5 space-y-2.5">
                    <h3 className="font-headline text-lg font-semibold text-charcoal group-hover:text-[#422646] transition-colors">
                      {game.title}
                    </h3>
                    <p className="font-body text-sm text-charcoal-soft leading-relaxed">
                      {game.hook}
                    </p>
                  </div>
                </div>

                {/* Takeaway + Action */}
                <div className="px-5 pb-5 pt-2 space-y-4">
                  <div className="rounded-2xl bg-cream/70 border border-hairline px-3.5 py-2.5 text-xs text-charcoal-soft">
                    <span className="font-semibold text-charcoal">
                      You learn:{' '}
                    </span>
                    {game.learningTakeaway}
                  </div>

                  {isPlayable ? (
                    <Link
                      href={game.slug}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#422646] hover:bg-[#422646]/90 text-white text-sm font-medium py-2.5 px-4 transition-colors"
                    >
                      Launch Game
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <a
                      href="#notify"
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-hairline bg-cream/60 hover:bg-cream text-charcoal text-sm font-medium py-2.5 px-4 transition-colors"
                    >
                      Notify Me at Launch
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}