import React, { useEffect, useState } from 'react';
import { MapPin, ArrowUpRight, ArrowRight, X, Check } from 'lucide-react';
import { STOCKISTS, JOURNAL_ENTRIES, JournalEntry, getBadgeStyle } from '../data/zingData';
import { ZingLogo } from './Navbar';

export const FindUsAndJournal: React.FC<{ onExplorePack: () => void }> = ({ onExplorePack }) => {
  const [activeCity, setActiveCity] = useState(STOCKISTS[0].city);
  const [selectedArticle, setSelectedArticle] = useState<JournalEntry | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const cityData = STOCKISTS.find((c) => c.city === activeCity) ?? STOCKISTS[0];

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Stockists Section */}
      <section
        id="find-us"
        className="scroll-mt-24 bg-[var(--theme-accent)] py-16 sm:py-24 px-5 sm:px-8 lg:px-10 border-b-[3px] border-[#111111] transition-colors duration-300"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="reveal-on-scroll flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-display-anton text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.91] tracking-[-0.015em] text-[#111111]">
                FIND COLD CANS NEAR YOU
              </h2>
              <p className="mt-3.5 text-base sm:text-lg font-semibold leading-relaxed text-[#111111]/85 max-w-[46ch]">
                Stocked chilled in independent grocers, corner bodegas, and neighborhood bottle shops.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Select city stockists">
              {STOCKISTS.map((c) => {
                const active = c.city === activeCity;
                return (
                  <button
                    key={c.city}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCity(c.city)}
                    className={`px-4 py-2 rounded-none text-xs sm:text-sm font-extrabold border-[2.5px] border-[#111111] ink-shadow-md transition-[transform,background-color,color] duration-150 active:translate-y-0 ${
                      active
                        ? 'bg-[#111111] text-[var(--theme-cream)] -translate-y-0.5'
                        : 'bg-[var(--theme-cream)] text-[#111111] hover:-translate-y-0.5'
                    }`}
                  >
                    {c.city}, {c.state}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="reveal-on-scroll reveal-delay-1 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {cityData.spots.map((spot, idx) => (
              <div
                key={`${activeCity}-${spot.name}`}
                style={{ animationDelay: `${idx * 65}ms` }}
                className="city-card-enter bg-[var(--theme-cream)] rounded-xl border-[3px] border-[#111111] ink-shadow-md p-6 flex flex-col justify-between gap-4 transition-[transform,background-color] duration-200 ease-out hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide bg-[var(--theme-accent)] text-[#111111] px-3 py-1.5 rounded-none border-[2.5px] border-[#111111] ink-shadow-md transition-colors duration-300">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {spot.neighborhood}
                    </span>
                  </div>
                  <h3 className="font-display-anton text-2xl sm:text-3xl uppercase tracking-[-0.01em] text-[#111111]">
                    {spot.name}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#111111]/75 tabular-nums">{spot.address}</p>
                </div>
                <div className="pt-3 border-t-[2.5px] border-[#111111]/20 flex items-center justify-between gap-2 text-xs sm:text-sm font-extrabold text-[var(--theme-primary-ink)] tabular-nums transition-colors duration-300">
                  <span>{spot.aisle}</span>
                  <span className="inline-flex items-center gap-1 shrink-0" title="Yuzu, Blood Orange & Wild Peach stocked">
                    <span className="w-3 h-3 rounded-none border-[1.5px] border-[#111111] bg-[#FFD43B]" />
                    <span className="w-3 h-3 rounded-none border-[1.5px] border-[#111111] bg-[#FF785A]" />
                    <span className="w-3 h-3 rounded-none border-[1.5px] border-[#111111] bg-[#FFBE6B]" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Fizz Journal */}
      <section
        id="journal"
        className="scroll-mt-24 bg-[var(--theme-cream)] py-16 sm:py-24 px-5 sm:px-8 lg:px-10 border-b-[3px] border-[#111111] transition-colors duration-300"
      >
        <div className="max-w-[1360px] mx-auto">
          <div className="reveal-on-scroll flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display-anton text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.91] tracking-[-0.015em] text-[#111111]">
                THE ZING! JOURNAL
              </h2>
              <p className="mt-3.5 text-base sm:text-lg font-semibold leading-relaxed text-[#111111]/85">
                Field notes from citrus orchards, botanical trials, and packaging press runs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNAL_ENTRIES.map((entry, idx) => (
              <article
                key={entry.id}
                className={`reveal-on-scroll ${
                  idx === 0 ? 'reveal-delay-1' : idx === 1 ? 'reveal-delay-2' : 'reveal-delay-3'
                } group bg-[var(--theme-cream)] rounded-xl border-[3px] border-[#111111] ink-shadow-md overflow-hidden flex flex-col justify-between transition-[transform,background-color] duration-200 ease-out hover:-translate-y-1.5`}
              >
                <div>
                  {/* Editorial Visual Header */}
                  <div className="h-44 sm:h-48 border-b-[3px] border-[#111111] overflow-hidden relative bg-[var(--theme-accent-soft)]">
                    {entry.id === 'cold-press' && (
                      <img
                        src="/assets/botanical-ingredients.jpg"
                        alt="Cold-pressed citrus and fresh botanicals"
                        className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    )}
                    {entry.id === 'loud-fizz' && (
                      <div className="w-full h-full halftone-cream flex items-center justify-center gap-1 px-4 pt-3 transition-transform duration-500 ease-out group-hover:scale-105">
                        <img
                          src="/assets/can-yuzu.png"
                          alt="ZING! Yuzu can"
                          className="h-[88%] w-auto object-contain -rotate-6 -mr-3"
                          style={{ filter: 'drop-shadow(0 8px 12px rgba(17,17,17,0.22))' }}
                        />
                        <img
                          src="/assets/can-blood-orange.png"
                          alt="ZING! Blood Orange can"
                          className="h-[96%] w-auto object-contain z-10"
                          style={{ filter: 'drop-shadow(0 10px 14px rgba(17,17,17,0.26))' }}
                        />
                        <img
                          src="/assets/can-peach.png"
                          alt="ZING! Wild Peach can"
                          className="h-[88%] w-auto object-contain rotate-6 -ml-3"
                          style={{ filter: 'drop-shadow(0 8px 12px rgba(17,17,17,0.22))' }}
                        />
                      </div>
                    )}
                    {entry.id === 'loud-stripes' && (
                      <div className="w-full h-full bg-[var(--theme-primary)] relative flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 halftone-cream opacity-35" aria-hidden="true" />
                        <img
                          src="/assets/citrus-splash-layer.png"
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover scale-125 opacity-90 transition-transform duration-500 ease-out group-hover:scale-[1.32]"
                        />
                        <img
                          src="/assets/can-yuzu.png"
                          alt="ZING! Yuzu can packaging design"
                          className="relative z-10 h-[108%] w-auto object-contain rotate-12 translate-y-2 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-[15deg]"
                          style={{ filter: 'drop-shadow(0 12px 16px rgba(17,17,17,0.32))' }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 pb-0">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        style={getBadgeStyle(entry.badgeRole)}
                        className="text-xs font-extrabold px-3 py-1.5 rounded-none border-[2.5px] border-[#111111] ink-shadow-md transition-colors duration-300"
                      >
                        {entry.tag}
                      </span>
                      <span className="text-xs font-extrabold text-[#111111]/80 tabular-nums">
                        {entry.readTime}
                      </span>
                    </div>
                    <h3 className="font-display-anton text-2xl sm:text-3xl uppercase leading-[1.02] text-[#111111]">
                      {entry.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base font-medium text-[#111111]/85 leading-relaxed">
                      {entry.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-7 pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(entry)}
                    className="group/btn inline-flex items-center gap-1.5 bg-[var(--theme-accent)] hover:bg-[#111111] hover:text-[var(--theme-cream)] text-[#111111] font-extrabold text-xs sm:text-sm px-4 py-2 rounded-lg border-[2.5px] border-[#111111] ink-shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-[transform,background-color,color] duration-150 self-start"
                  >
                    <span>READ DISPATCH</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--theme-primary)] py-14 sm:py-20 px-5 sm:px-8 lg:px-10 transition-colors duration-300">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="inline-block bg-[var(--theme-cream)] px-5 py-2.5 rounded-none border-[2.5px] border-[#111111] ink-shadow-md mb-5 transition-colors duration-300">
              <ZingLogo />
            </div>
            <h2 className="font-display-anton text-4xl sm:text-5xl lg:text-6xl uppercase text-[#111111] hero-headline-shadow leading-[0.94] tracking-[-0.015em]">
              GET FIRST CRACK AT SEASONAL DROPS.
            </h2>
            <p
              style={{ color: 'var(--theme-on-primary)' }}
              className="mt-3 text-sm sm:text-base font-bold transition-colors duration-300"
            >
              Small-batch citrus drops sell out fast. Join the cold-press list for early access.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col items-start lg:items-end gap-5">
            {subscribed ? (
              <div className="w-full max-w-md bg-[var(--theme-accent)] text-[#111111] border-[2.5px] border-[#111111] ink-shadow-md rounded-lg px-6 py-4 flex items-center gap-3 font-extrabold text-sm sm:text-base transition-colors duration-300">
                <Check className="w-5 h-5 stroke-[3] shrink-0" />
                <span>You are on the list! Watch your inbox for our next press run.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="w-full max-w-md bg-[var(--theme-cream)] border-[2.5px] border-[#111111] ink-shadow-md rounded-lg p-1.5 flex items-center gap-2 transition-colors duration-300"
              >
                <label htmlFor="zing-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="zing-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@citrusclub.com"
                  className="flex-1 bg-transparent px-4 py-2 text-sm font-bold text-[#111111] placeholder:text-[#111111]/65 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="bg-[var(--theme-accent)] hover:bg-[#111111] hover:text-[var(--theme-cream)] text-[#111111] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-none border-[2.5px] border-[#111111] transition-colors duration-150 shrink-0"
                >
                  JOIN CLUB
                </button>
              </form>
            )}

            <div
              style={{ color: 'var(--theme-on-primary)' }}
              className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-extrabold tabular-nums transition-colors duration-300"
            >
              <button type="button" onClick={onExplorePack} className="hover:underline">
                Build a 12-Pack
              </button>
              <span aria-hidden="true">•</span>
              <span>35 Calories Per Can</span>
              <span aria-hidden="true">•</span>
              <span>© 2026 ZING! Botanical Soda Co.</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Journal Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
          className="fixed inset-0 z-50 bg-[#111111]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-[var(--theme-cream)] rounded-xl border-[3px] border-[#111111] ink-shadow-lg max-w-xl w-full overflow-hidden relative transition-colors duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Theme Accent Header Strip */}
            <div className="h-3 w-full bg-[var(--theme-accent)] border-b-[2.5px] border-[#111111] transition-colors duration-300" />

            <div className="p-6 sm:p-8 relative">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close dispatch modal"
                className="absolute top-6 right-6 w-10 h-10 rounded-lg bg-[var(--theme-accent)] text-[#111111] border-[2.5px] border-[#111111] ink-shadow-sm flex items-center justify-center hover:bg-[var(--theme-primary)] hover:text-[var(--theme-on-primary)] transition-colors duration-150"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>

              <span
                style={getBadgeStyle(selectedArticle.badgeRole)}
                className="inline-block text-xs font-extrabold px-3 py-1.5 rounded-none border-[2.5px] border-[#111111] ink-shadow-md mb-4 tabular-nums transition-colors duration-300"
              >
                {selectedArticle.tag} • {selectedArticle.readTime}
              </span>

              <h3
                id="journal-modal-title"
                className="font-display-anton text-3xl sm:text-4xl uppercase leading-[1.0] text-[#111111] pr-12"
              >
                {selectedArticle.title}
              </h3>

              <div className="mt-5 space-y-4 text-sm sm:text-base font-medium leading-relaxed text-[#111111]/90">
                {selectedArticle.fullText.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t-[2.5px] border-[#111111]/20 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedArticle(null);
                    onExplorePack();
                  }}
                  className="inline-flex items-center gap-2 bg-[var(--theme-primary)] text-[var(--theme-on-primary)] hover:bg-[#111111] hover:text-[var(--theme-cream)] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-lg border-[2.5px] border-[#111111] ink-shadow-md transition-colors duration-150"
                >
                  <span>BUILD YOUR 12-PACK</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[#111111] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-lg border-[2.5px] border-[#111111] ink-shadow-md transition-colors duration-150"
                >
                  DONE READING
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
