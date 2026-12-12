import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, Sparkles } from 'lucide-react';

export interface CartItem {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  qty: number;
  image: string;
  accentHex: string;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCheckedOut(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = Math.max(0, subtotal - discount);
  const freeShippingThreshold = 50;
  const shippingRemaining = Math.max(0, freeShippingThreshold - total);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promo.trim().toUpperCase() === 'ZING10') {
      setPromoApplied(true);
    }
  };

  const handleCheckout = () => {
    setCheckedOut(true);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#111111]/55 backdrop-blur-sm"
      onClick={() => {
        setCheckedOut(false);
        onClose();
      }}
    >
      <div
        className="w-full max-w-md h-full bg-[var(--theme-cream)] border-l-[3px] border-[#111111] flex flex-col justify-between p-6 overflow-y-auto transition-colors duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between gap-4 pb-4 border-b-[2.5px] border-[#111111]">
            <h2 className="font-display-anton text-3xl uppercase text-[#111111]">
              YOUR COLD CRATE
            </h2>
            <button
              type="button"
              onClick={() => {
                setCheckedOut(false);
                onClose();
              }}
              aria-label="Close bag"
              className="w-10 h-10 rounded-lg bg-[var(--theme-accent)] text-[#111111] border-[2.5px] border-[#111111] ink-shadow-sm flex items-center justify-center hover:bg-[var(--theme-primary)] hover:text-[var(--theme-on-primary)] transition-colors duration-150"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          {/* Free Cold Shipping Bar */}
          <div
            style={{ backgroundColor: 'var(--theme-accent-soft)' }}
            className="mt-4 rounded-lg border-[2.5px] border-[#111111] ink-shadow-sm p-3.5 transition-colors duration-300"
          >
            <div className="text-xs font-extrabold uppercase tracking-wide text-[#111111] mb-2 tabular-nums">
              {shippingRemaining === 0
                ? 'Unlocked: Free Insulated Cold-Pack Shipping!'
                : `Add $${shippingRemaining.toFixed(2)} more for Free Cold-Pack Shipping`}
            </div>
            <div className="w-full h-3 rounded-none bg-[var(--theme-cream)] border-[2px] border-[#111111] overflow-hidden transition-colors duration-300">
              <div
                className="h-full bg-[var(--theme-primary)] transition-[width,background-color] duration-300"
                style={{ width: `${Math.min(100, (total / freeShippingThreshold) * 100)}%` }}
              />
            </div>
          </div>

          {checkedOut ? (
            <div className="mt-8 bg-[var(--theme-accent)] rounded-xl border-[3px] border-[#111111] ink-shadow-md p-6 text-center transition-colors duration-300">
              <CheckCircle2 className="w-12 h-12 mx-auto text-[#111111] stroke-[2.2]" />
              <h3 className="mt-3 font-display-anton text-3xl uppercase text-[#111111]">
                CRATE RESERVED!
              </h3>
              <p className="mt-2 text-sm font-bold text-[#111111] tabular-nums">
                Order #ZG-4091 is queued for cold-pack dispatch from our citrus cannery.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
                className="mt-5 bg-[#111111] text-[var(--theme-cream)] font-extrabold text-sm px-6 py-3 rounded-lg border-[2.5px] border-[#111111] ink-shadow-md hover:opacity-90 transition-opacity duration-150"
              >
                KEEP BROWSING
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="mt-12 text-center py-8">
              <Sparkles className="w-10 h-10 mx-auto text-[var(--theme-primary-ink)] transition-colors duration-300" />
              <p className="mt-3 font-extrabold text-lg text-[#111111]">Your crate is empty.</p>
              <p className="mt-1 text-sm font-medium text-[#111111]/75">
                Build a custom 12-pack or pick a full flavor crate to get started.
              </p>
            </div>
          ) : (
            <ul className="mt-5 space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="bg-[var(--theme-cream)] rounded-xl border-[2.5px] border-[#111111] ink-shadow-md p-4 flex items-center gap-4 transition-colors duration-300"
                >
                  <div
                    className="w-16 h-16 rounded-lg border-[2.5px] border-[#111111] shrink-0 flex items-center justify-center p-1"
                    style={{ backgroundColor: item.accentHex }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-extrabold text-sm text-[#111111] truncate">
                      {item.title}
                    </div>
                    <div className="text-xs font-semibold text-[#111111]/75 truncate">
                      {item.subtitle}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 border-[2px] border-[#111111] rounded-none px-2 py-0.5 bg-[var(--theme-cream)] transition-colors duration-300">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease ${item.title} quantity`}
                          className="p-0.5 text-[#111111] hover:text-[var(--theme-primary-ink)] transition-colors duration-150"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-extrabold px-1 text-[#111111] tabular-nums">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase ${item.title} quantity`}
                          className="p-0.5 text-[#111111] hover:text-[var(--theme-primary-ink)] transition-colors duration-150"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="font-extrabold text-sm text-[#111111] tabular-nums">
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="text-[#111111]/75 hover:text-[var(--theme-primary-ink)] p-1 transition-colors duration-150"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!checkedOut && items.length > 0 && (
          <div className="pt-5 mt-6 border-t-[2.5px] border-[#111111] space-y-4">
            <form onSubmit={handlePromo} className="flex gap-2">
              <label htmlFor="zing-promo" className="sr-only">
                Promo code
              </label>
              <input
                id="zing-promo"
                type="text"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Promo code (try ZING10)"
                className="flex-1 bg-[var(--theme-cream)] border-[2.5px] border-[#111111] rounded-none px-4 py-2 text-xs font-bold text-[#111111] placeholder:text-[#111111]/65 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[var(--theme-accent)] border-[2.5px] border-[#111111] ink-shadow-sm rounded-none px-4 py-2 text-xs font-extrabold text-[#111111] hover:bg-[#111111] hover:text-[var(--theme-cream)] transition-colors duration-150"
              >
                APPLY
              </button>
            </form>

            {promoApplied && (
              <div className="text-xs font-extrabold text-[var(--theme-primary-ink)] flex justify-between tabular-nums">
                <span>Promo ZING10 (10% off)</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-lg font-extrabold text-[#111111]">
              <span>TOTAL</span>
              <span className="tabular-nums">${total.toFixed(2)}</span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full bg-[var(--theme-primary)] hover:bg-[#111111] text-[var(--theme-on-primary)] hover:text-[var(--theme-cream)] font-extrabold text-base py-4 rounded-lg border-[2.5px] border-[#111111] ink-shadow-md transition-colors duration-150"
            >
              CHECKOUT CRATE →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
