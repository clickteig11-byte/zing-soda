import React from 'react';
import { INGREDIENT_PILLARS, getBadgeStyle } from '../data/zingData';

export const IngredientsSection: React.FC = () => {
  const tickerText =
    '100% REAL COLD-PRESSED CITRUS • ZERO ARTIFICIAL SWEETENERS • LOUD FIZZ • 35 CALORIES • SMALL-BATCH BOTANICALS • ';

  return (
    <section
      id="about"
      className="scroll-mt-24 bg-[var(--theme-primary)] border-b-[3px] border-[#111111] transition-colors duration-300"
    >
      {/* Bold Horizontal Marquee Ticker */}
      <div className="bg-[#111111] text-[var(--theme-accent)] py-4 overflow-hidden border-b-[3px] border-[#111111] transition-colors duration-300">
        <div className="marquee-track font-display-anton text-2xl sm:text-3xl tracking-wide uppercase whitespace-nowrap">
          <span>{tickerText.repeat(3)}</span>
          <span aria-hidden="true">{tickerText.repeat(3)}</span>
        </div>
      </div>

      {/* Editorial Botanical Craft Showcase */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          <div className="lg:col-span-6 reveal-on-scroll">
            <h2 className="font-display-anton text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.91] tracking-[-0.015em] text-[#111111] hero-headline-shadow">
              REAL FRUIT. WILD HERBS. ZERO SHORTCUTS.
            </h2>
            <p
              style={{ color: 'var(--theme-on-primary)' }}
              className="mt-4 text-base sm:text-lg font-bold leading-relaxed max-w-[48ch] transition-colors duration-300"
            >
              Every can starts with cold-pressed orchard juice and fresh botanical infusions — steeped at dawn and carbonated crisp so the aroma jumps out when you pop the tab.
            </p>
          </div>
          <div className="lg:col-span-6 reveal-on-scroll reveal-delay-1">
            <div className="group rounded-xl overflow-hidden border-[3px] border-[#111111] ink-shadow-lg bg-[var(--theme-cream)] transition-colors duration-300">
              <img
                src="/assets/botanical-ingredients.jpg"
                alt="Fresh sliced Japanese yuzu, ruby blood oranges, ripe peaches, mint, and rosemary on cream limestone"
                className="w-full aspect-[16/9] object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* 3 Crisp Editorial Botanical Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {INGREDIENT_PILLARS.map((item, idx) => (
            <article
              key={item.title}
              className={`reveal-on-scroll ${
                idx === 0 ? 'reveal-delay-1' : idx === 1 ? 'reveal-delay-2' : 'reveal-delay-3'
              } bg-[var(--theme-cream)] rounded-xl border-[3px] border-[#111111] ink-shadow-lg p-6 sm:p-7 flex flex-col justify-between transition-[transform,background-color] duration-200 ease-out hover:-translate-y-1`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    style={getBadgeStyle(item.badgeRole)}
                    className="text-xs font-extrabold px-3 py-1.5 rounded-none border-[2.5px] border-[#111111] ink-shadow-md tracking-wider tabular-nums transition-colors duration-300"
                  >
                    {item.badge}
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#111111]/80">
                    {item.origin}
                  </span>
                </div>
                <h3 className="font-display-anton text-2xl sm:text-3xl uppercase text-[#111111] leading-tight">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-extrabold text-[var(--theme-primary-ink)] transition-colors duration-300">
                  {item.headline}
                </p>
                <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-[#111111]/85">
                  {item.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
