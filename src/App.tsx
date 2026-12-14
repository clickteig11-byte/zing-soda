import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { PackBuilder } from './components/PackBuilder';
import { IngredientsSection } from './components/IngredientsSection';
import { FindUsAndJournal } from './components/FindUsAndJournal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { FlyingCanOverlay } from './components/FlyingCanOverlay';
import { useScrollReveal } from './utils/useScrollReveal';
import { FLAVOR_THEMES, FLAVORS, FlavorId } from './data/zingData';

export function App() {
  useScrollReveal();
  const [activeFlavor, setActiveFlavor] = useState<FlavorId>('yuzu');
  const [packCounts, setPackCounts] = useState<Record<FlavorId, number>>({
    yuzu: 4,
    'blood-orange': 4,
    peach: 4,
  });
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const theme = FLAVOR_THEMES[activeFlavor];

  const themeVars = {
    '--theme-primary': theme.primaryHex,
    '--theme-cream': theme.creamHex,
    '--theme-accent': theme.accentHex,
    '--theme-accent-hover': theme.accentHoverHex,
    '--theme-accent-soft': theme.accentSoftHex,
    '--theme-pill-soft': theme.pillSoftHex,
    '--theme-ink': theme.inkHex,
    '--theme-primary-ink': theme.primaryInkHex,
    '--theme-on-primary': theme.onPrimaryHex,
    '--theme-halftone-rgb': theme.halftoneRgb,
  } as React.CSSProperties;

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', activeFlavor);
    root.style.setProperty('--theme-primary', theme.primaryHex);
    root.style.setProperty('--theme-cream', theme.creamHex);
    root.style.setProperty('--theme-accent', theme.accentHex);
    root.style.setProperty('--theme-accent-hover', theme.accentHoverHex);
    root.style.setProperty('--theme-accent-soft', theme.accentSoftHex);
    root.style.setProperty('--theme-pill-soft', theme.pillSoftHex);
    root.style.setProperty('--theme-ink', theme.inkHex);
    root.style.setProperty('--theme-primary-ink', theme.primaryInkHex);
    root.style.setProperty('--theme-on-primary', theme.onPrimaryHex);
    root.style.setProperty('--theme-halftone-rgb', theme.halftoneRgb);
  }, [activeFlavor, theme]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePackCountChange = (flavor: FlavorId, delta: number) => {
    setPackCounts((prev) => {
      const currentTotal = prev.yuzu + prev['blood-orange'] + prev.peach;
      if (delta > 0 && currentTotal >= 12) return prev;
      const nextVal = Math.max(0, Math.min(12, prev[flavor] + delta));
      return { ...prev, [flavor]: nextVal };
    });
  };

  const handleApplyPreset = (counts: Record<FlavorId, number>, themeFlavor: FlavorId) => {
    setPackCounts({ ...counts });
    setActiveFlavor(themeFlavor);
  };

  const addItemToCart = (newItem: Omit<CartItem, 'qty'>) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) => (i.id === newItem.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...newItem, qty: 1 }];
    });
    setCartOpen(true);
  };

  const handleAddCustomPack = () => {
    const total = packCounts.yuzu + packCounts['blood-orange'] + packCounts.peach;
    if (total !== 12) return;
    const summary = `${packCounts.yuzu} Yuzu • ${packCounts['blood-orange']} Blood Orange • ${packCounts.peach} Peach`;
    const dominantFlavorId = (['yuzu', 'blood-orange', 'peach'] as FlavorId[]).reduce(
      (best, candidate) => (packCounts[candidate] > packCounts[best] ? candidate : best),
      activeFlavor
    );
    const dominantFlavor = FLAVORS.find((f) => f.id === dominantFlavorId) ?? FLAVORS[0];

    addItemToCart({
      id: `custom-${packCounts.yuzu}-${packCounts['blood-orange']}-${packCounts.peach}`,
      title: 'Custom 12-Pack Crate',
      subtitle: summary,
      price: 34,
      image: dominantFlavor.image,
      accentHex: dominantFlavor.accentHex,
    });
  };

  const handleQuickAddFlavorPack = (flavorId: FlavorId) => {
    const flavor = FLAVORS.find((f) => f.id === flavorId) ?? FLAVORS[0];
    setActiveFlavor(flavorId);
    addItemToCart({
      id: `crate-${flavor.id}`,
      title: `${flavor.name} 12-Pack`,
      subtitle: '12 × 12oz Frosted Cans',
      price: flavor.packPrice,
      image: flavor.image,
      accentHex: flavor.accentHex,
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const totalBagCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div
      data-theme={activeFlavor}
      style={themeVars}
      className="min-h-screen bg-[var(--theme-cream)] text-[var(--theme-ink)] transition-colors duration-300"
    >
      <Navbar
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        onScrollTo={scrollTo}
      />

      <FlyingCanOverlay activeFlavor={activeFlavor} />

      <main>
        <HeroStage
          activeFlavor={activeFlavor}
          onSelectFlavor={setActiveFlavor}
          onExplorePack={() => scrollTo('pack-builder')}
        />

        <PackBuilder
          activeFlavor={activeFlavor}
          onSelectFlavor={setActiveFlavor}
          counts={packCounts}
          onChangeCount={handlePackCountChange}
          onApplyPreset={handleApplyPreset}
          onAddCustomPack={handleAddCustomPack}
          onQuickAddFlavorPack={handleQuickAddFlavorPack}
        />

        <IngredientsSection />

        <FindUsAndJournal onExplorePack={() => scrollTo('pack-builder')} />
      </main>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={(id) => setCartItems((prev) => prev.filter((i) => i.id !== id))}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}

export default App;
