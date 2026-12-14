import React, { useEffect, useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onScrollTo: (id: string) => void;
}

export const ZingLogo: React.FC<{ className?: string; textColor?: string }> = ({
  className = '',
  textColor = '#111111',
}) => (
  <span className={`inline-flex items-center gap-0.5 select-none ${className}`}>
    <span
      style={{ color: textColor }}
      className="relative font-display-anton italic text-2xl sm:text-3xl tracking-tight leading-none transition-colors duration-300"
    >
      ZING!
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5 absolute -top-1 left-[20%] text-[var(--theme-accent)] stroke-[#111111] transition-colors duration-300"
        strokeWidth="2.2"
        fill="currentColor"
      >
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      </svg>
    </span>
  </span>
);

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onScrollTo }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroThreshold = Math.max(360, window.innerHeight * 0.72);
      setScrolledPastHero(window.scrollY > heroThreshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const navItems = [
    { label: 'FLAVORS', id: 'flavors' },
    { label: 'FIND US', id: 'find-us' },
    { label: 'ABOUT', id: 'about' },
    { label: 'JOURNAL', id: 'journal' },
  ];

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onScrollTo(id);
  };

  return (
    <header
      className={`nav-glide-in fixed top-0 inset-x-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolledPastHero
          ? 'bg-[var(--theme-cream)]/85 backdrop-blur-md border-b-[2px] border-[#111111]/15'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-3.5 sm:py-4 flex items-center justify-between gap-3"
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] rounded-md px-1 transition-transform duration-200 hover:scale-[1.03] active:scale-95"
          aria-label="ZING! Home"
        >
          <ZingLogo textColor={scrolledPastHero ? '#111111' : 'var(--theme-on-primary)'} />
        </a>

        <ul className="hidden md:flex items-center gap-7 lg:gap-10">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleNav(item.id)}
                style={{
                  color: scrolledPastHero ? '#111111' : 'var(--theme-on-primary)',
                }}
                className="group relative text-[13px] lg:text-sm font-extrabold tracking-[0.09em] hover:opacity-85 transition-[opacity,color] duration-150 py-1 px-1"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor: scrolledPastHero ? '#111111' : 'var(--theme-on-primary)',
                  }}
                  className="pointer-events-none absolute left-1 right-1 bottom-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          {cartCount > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-[var(--theme-cream)] ink-border ink-shadow-sm hover:-translate-y-0.5 transition-[transform,background-color] duration-150"
            >
              <ShoppingBag className="w-4 h-4 text-[#111111]" strokeWidth={2.5} />
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[var(--theme-primary)] text-[var(--theme-on-primary)] text-[11px] font-extrabold border-2 border-[#111111] flex items-center justify-center tabular-nums transition-colors duration-300">
                {cartCount}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleNav('pack-builder')}
            className="bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[#111111] font-extrabold text-xs sm:text-sm tracking-wide px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg ink-border ink-shadow-sm hover:-translate-y-0.5 active:translate-y-0 transition-[transform,background-color] duration-150 whitespace-nowrap"
          >
            ORDER A 12-PACK
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--theme-cream)] ink-border ink-shadow-sm transition-colors duration-300"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden mx-4 mb-3 max-w-[1360px] bg-[var(--theme-cream)] ink-border ink-shadow-md rounded-2xl p-4 flex flex-col gap-2 transition-colors duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="w-full text-left px-4 py-2.5 rounded-xl font-extrabold text-sm tracking-wider text-[#111111] hover:bg-[var(--theme-accent)] transition-colors duration-150"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
