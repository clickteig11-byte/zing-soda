import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { FLAVORS, FlavorId } from '../data/zingData';

interface HeroStageProps {
  activeFlavor: FlavorId;
  onSelectFlavor: (id: FlavorId) => void;
  onExplorePack: () => void;
}

const SparkleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={`${className} transition-[fill] duration-300`}
    fill="var(--theme-accent)"
    stroke="#111111"
    strokeWidth="1.8"
  >
    <path d="M12 1.5L14.6 9.4L22.5 12L14.6 14.6L12 22.5L9.4 14.6L1.5 12L9.4 9.4L12 1.5Z" />
  </svg>
);

export const HeroStage: React.FC<HeroStageProps> = ({
  activeFlavor,
  onSelectFlavor,
  onExplorePack,
}) => {
  const stageRef = useRef<HTMLElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLDivElement>(null);
  const badgeLayerRef = useRef<HTMLDivElement>(null);
  const [animKey, setAnimKey] = useState(0);
  const isFirstRender = useRef(true);

  const flavor = FLAVORS.find((f) => f.id === activeFlavor) ?? FLAVORS[0];

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setAnimKey((k) => k + 1);
  }, [activeFlavor]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let targetMX = 0;
    let targetMY = 0;
    let curMX = 0;
    let curMY = 0;
    let curScroll = window.scrollY;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'coarse') return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      targetMX = (e.clientX / vw - 0.5) * 2;
      targetMY = (e.clientY / vh - 0.5) * 2;
    };

    const tick = () => {
      curMX += (targetMX - curMX) * 0.08;
      curMY += (targetMY - curMY) * 0.08;
      curScroll += (window.scrollY - curScroll) * 0.14;

      const clampedScroll = Math.min(curScroll, window.innerHeight * 1.1);
      const splashY = -clampedScroll * 0.18 + curMY * 14;
      const splashX = curMX * 18;
      const canY = -clampedScroll * 0.36 + curMY * 28;
      const canX = curMX * 30;
      const rotY = curMX * 9;
      const rotX = -curMY * 7;
      const badgeY = -clampedScroll * 0.25 - curMY * 12;
      const badgeX = -curMX * 14;

      if (splashRef.current) {
        splashRef.current.style.transform = `translate3d(${splashX.toFixed(2)}px, ${splashY.toFixed(2)}px, 0) scale(${1 + clampedScroll * 0.00018})`;
      }
      if (canRef.current) {
        canRef.current.style.transform = `perspective(1000px) translate3d(${canX.toFixed(2)}px, ${canY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
      if (badgeLayerRef.current) {
        badgeLayerRef.current.style.transform = `translate3d(${badgeX.toFixed(2)}px, ${badgeY.toFixed(2)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollCue = () => {
    const el = document.getElementById('flavors');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      ref={stageRef}
      style={{ backgroundColor: 'var(--theme-primary)' }}
      className="relative min-h-[100svh] w-full overflow-hidden transition-[background-color] duration-300 flex items-center pt-20 pb-16 sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-14 border-b-[3px] border-[#111111]"
    >
      {/* Sweeping Cream Wave Right 45% Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="hidden lg:block absolute inset-0 w-full h-full"
        >
          <path
            d="M 1030 0 C 1090 180, 1070 360, 880 570 C 750 715, 620 820, 490 900 L 1440 900 L 1440 0 Z"
            fill="var(--theme-cream)"
            className="transition-[fill] duration-300"
          />
        </svg>
        <div
          className="lg:hidden absolute inset-x-0 bottom-0 h-[37%] sm:h-[44%] bg-[var(--theme-cream)] transition-[background-color] duration-300"
          style={{ clipPath: 'ellipse(95% 88% at 62% 100%)' }}
        />
        <div className="hidden lg:block absolute top-0 right-0 w-[26%] h-[42%] halftone-cream opacity-80" />
      </div>

      <div className="relative z-20 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-3 sm:gap-8 lg:gap-4">
        {/* Left 55%: Stacked Display Copy (z-10) + Interactive Flavor Switcher & CTA (z-30) */}
        <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start relative">
          <h1 className="relative z-10 font-display-anton uppercase text-[#111111] hero-headline-shadow text-[clamp(4.4rem,13.5vw,6.5rem)] lg:text-[clamp(5.2rem,12.2vw,13.5rem)] leading-[0.86] tracking-[-0.02em] select-none lg:whitespace-nowrap">
            <span className="block overflow-hidden pr-4 pb-2 -mr-4 -mb-2">
              <span className="hero-line-inner block" style={{ animationDelay: '60ms' }}>
                CRISP.
              </span>
            </span>
            <span className="block overflow-hidden pr-4 pb-2 -mr-4 -mb-2">
              <span className="hero-line-inner block" style={{ animationDelay: '140ms' }}>
                LOUD.
              </span>
            </span>
            <span className="block overflow-hidden pr-4 pb-2 -mr-4 -mb-2">
              <span className="hero-line-inner block" style={{ animationDelay: '220ms' }}>
                CITRUS.
              </span>
            </span>
          </h1>

          <p
            style={{ color: 'var(--theme-on-primary)', animationDelay: '300ms' }}
            className="hero-fade-up relative z-30 mt-3 sm:mt-6 font-bold text-sm sm:text-xl leading-snug max-w-[36ch] transition-colors duration-300"
          >
            Botanical sparkling soda made with real cold-pressed citrus, wild herbs &amp; loud fizz. Zero junk.
          </p>

          {/* Interactive Flavor Switcher Pills */}
          <div
            role="radiogroup"
            aria-label="Choose active soda flavor"
            className="relative z-30 mt-4 sm:mt-6 flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {FLAVORS.map((item, idx) => {
              const isSelected = item.id === activeFlavor;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectFlavor(item.id)}
                  style={{
                    backgroundColor: isSelected ? item.accentHex : item.cardBgHex,
                    animationDelay: `${360 + idx * 60}ms`,
                  }}
                  className={`hero-fade-up relative font-extrabold text-xs sm:text-sm tracking-wide px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full ink-border transition-[transform,background-color,box-shadow] duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] text-[#111111] active:translate-y-0 ${
                    isSelected
                      ? 'ink-shadow-md -translate-y-1'
                      : 'ink-shadow-sm hover:-translate-y-0.5'
                  }`}
                >
                  {isSelected && (
                    <>
                      <SparkleIcon className="w-4 h-4 absolute -top-2 -right-2 pointer-events-none" />
                      <SparkleIcon className="w-3.5 h-3.5 absolute -bottom-1.5 -left-1.5 pointer-events-none" />
                    </>
                  )}
                  {item.pillLabel}
                </button>
              );
            })}
          </div>

          {/* CTA + Calorie Stamp */}
          <div className="relative z-30 mt-4 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={onExplorePack}
              style={{ animationDelay: '540ms' }}
              className="hero-fade-up group inline-flex items-center gap-2 bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[#111111] font-extrabold text-xs sm:text-base tracking-wide px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-lg border-[2.5px] border-[#111111] ink-shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-[transform,background-color] duration-150"
            >
              <span>EXPLORE THE PACK</span>
              <ArrowRight className="w-4 h-4 stroke-[2.75] transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <div
              style={{ animationDelay: '610ms' }}
              className="hero-fade-up bg-[var(--theme-cream)] text-[#111111] font-extrabold text-xs sm:text-[13px] tracking-wider px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-none border-[2.5px] border-[#111111] ink-shadow-md tabular-nums transition-colors duration-300"
            >
              {flavor.calories} CALORIES • NO ADDED SUGAR
            </div>
          </div>
        </div>

        {/* Right 45%: Layered 2.5D Product Parallax Stage */}
        <div className="lg:col-span-6 xl:col-span-6 relative h-[300px] sm:h-[500px] lg:h-[660px] flex items-center justify-center">
          {/* Layer 1: Comic Sparkles & Pop Stickers */}
          <div
            ref={badgeLayerRef}
            className="pointer-events-none absolute inset-0 z-30 will-change-transform"
            aria-hidden="true"
          >
            <div className="hero-sticker-pop absolute top-[6%] sm:top-[10%] left-[12%] sm:left-[16%]" style={{ animationDelay: '460ms' }}>
              <SparkleIcon className="w-6 h-6 sm:w-8 sm:h-8 rotate-12" />
            </div>
            <div className="hero-sticker-pop absolute bottom-[16%] sm:bottom-[20%] left-[4%]" style={{ animationDelay: '520ms' }}>
              <SparkleIcon className="w-4 h-4 sm:w-5 sm:h-5 -rotate-12" />
            </div>
            <div className="hero-sticker-pop absolute bottom-[12%] sm:bottom-[16%] right-[4%]" style={{ animationDelay: '580ms' }}>
              <SparkleIcon className="w-5 h-5 sm:w-6 sm:h-6 rotate-6" />
            </div>

            <div
              style={{ animationDelay: '540ms' }}
              className="hero-sticker-pop hidden sm:flex items-center gap-1.5 absolute bottom-[10%] left-[2%] bg-[var(--theme-cream)] border-[2.5px] border-[#111111] rounded-none px-3.5 py-2 ink-shadow-md -rotate-3 transition-colors duration-300"
            >
              <span className="text-[11px] font-black leading-tight uppercase tracking-tight text-[#111111]">
                100% REAL
                <br />
                CITRUS
              </span>
            </div>

            <div
              style={{ animationDelay: '620ms' }}
              className="hero-sticker-pop absolute top-[40%] sm:top-[50%] right-[0%] sm:right-[2%] bg-[var(--theme-cream)] border-[2.5px] border-[#111111] rounded-none px-3 sm:px-3.5 py-1 sm:py-1.5 ink-shadow-md -rotate-6 transition-colors duration-300"
            >
              <span className="font-display-anton text-base sm:text-xl tracking-wide text-[#111111]">
                FIZZY!
              </span>
            </div>
          </div>

          {/* Layer 2: Transparent Citrus Liquid Splash (z-20 in front of z-10 headline) */}
          <div
            ref={splashRef}
            className="pointer-events-none absolute -top-[18%] sm:-top-[22%] -bottom-[24%] sm:-bottom-[32%] -left-[16%] sm:-left-[20%] -right-[28%] sm:-right-[45%] z-20 flex items-center justify-center will-change-transform"
          >
            <div
              className="hero-stage-enter w-full h-full flex items-center justify-center"
              style={{ animationDelay: '140ms' }}
            >
              <img
                src="/assets/citrus-splash-layer.png"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-contain select-none scale-[1.35]"
                style={{
                  filter: 'drop-shadow(0 12px 24px rgba(var(--theme-halftone-rgb), 0.22))',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 84% 84% at 50% 50%, black 52%, transparent 96%)',
                  maskImage:
                    'radial-gradient(ellipse 84% 84% at 50% 50%, black 52%, transparent 96%)',
                }}
              />
            </div>
          </div>

          {/* Layer 3: Active Frosted ZING! Soda Can (z-20 in front of splash & headline) */}
          <div
            id="hero-can-anchor"
            ref={canRef}
            className="relative z-20 w-[84%] sm:w-[82%] max-w-[310px] sm:max-w-[490px] lg:max-w-[580px] aspect-[3/4] flex items-center justify-center will-change-transform"
          >
            <div
              className="hero-stage-enter w-full h-full flex items-center justify-center"
              style={{ animationDelay: '200ms' }}
            >
              <img
                id="hero-can-img"
                key={`${flavor.id}-${animKey}`}
                src={flavor.image}
                alt={`Frosted ZING! ${flavor.name} 12oz soda can`}
                className={`${animKey > 0 ? 'can-enter ' : ''}w-full h-full object-contain select-none`}
                style={{
                  filter: 'drop-shadow(0 28px 34px rgba(17, 17, 17, 0.28))',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Choreographed Scroll Cue */}
      <div className="absolute bottom-4 sm:bottom-5 inset-x-0 z-30 flex justify-center pointer-events-none">
        <button
          type="button"
          onClick={handleScrollCue}
          style={{ animationDelay: '680ms' }}
          aria-label="Scroll down to flavors"
          className="hero-fade-up pointer-events-auto group inline-flex items-center gap-2 bg-[var(--theme-cream)] hover:bg-[var(--theme-accent)] text-[#111111] font-extrabold text-[11px] sm:text-xs tracking-[0.14em] uppercase px-4 py-1.5 rounded-full border-[2px] border-[#111111] ink-shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-[transform,background-color] duration-150"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3.5 h-3.5 stroke-[2.75] scroll-cue-float" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
