// app/about/page.tsx
import LandingNav from '@/app/components/landing/LandingNav';
import LandingFooter from '@/app/components/landing/LandingFooter';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      <LandingNav />

      <main className="flex-1 max-w-4xl mx-auto px-4 md:px-8 py-14 space-y-10">
        <header className="space-y-3 border-b border-hairline pb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#422646]">
            About STM • Browser Game Hub &amp; Creative Lab
          </p>
          <h1 className="font-headline text-4xl sm:text-5xl font-semibold tracking-tight">
            From Thai Food Marketplace to a Playable World of Culture, Craft &amp; Code
          </h1>
          <p className="font-body text-base sm:text-lg text-charcoal-soft leading-relaxed">
            Play short browser games for Thai food, wellness, Thai–Swedish
            language, Swedish business, and accounting—backed by architectural
            illustration and spatial design.
          </p>
        </header>


   
      </main>

      <LandingFooter />
    </div>
  );
}
