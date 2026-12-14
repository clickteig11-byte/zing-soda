import React from 'react';
import { Plus, Minus, Sparkles, Check } from 'lucide-react';
import { FLAVORS, FlavorId, PACK_PRESETS } from '../data/zingData';

interface PackBuilderProps {
  activeFlavor: FlavorId;
  onSelectFlavor: (flavor: FlavorId) => void;
  counts: Record<FlavorId, number>;
  onChangeCount: (flavor: FlavorId, delta: number) => void;
  onApplyPreset: (counts: Record<FlavorId, number>, themeFlavor: FlavorId) => void;
  onAddCustomPack: () => void;
  onQuickAddFlavorPack: (flavorId: FlavorId) => void;
}

export const PackBuilder: React.FC<PackBuilderProps> = ({
  activeFlavor,
  onSelectFlavor,
  counts,
  onChangeCount,
  onApplyPreset,
  onAddCustomPack,
  onQuickAddFlavorPack,
}) => {
  const totalCans = counts.yuzu + counts['blood-orange'] + counts.peach;
  const remaining = Math.max(0, 12 - totalCans);

  const slots: (FlavorId | null)[] = [];
  (['yuzu', 'blood-orange', 'peach'] as FlavorId[]).forEach((fid) => {
    for (let i = 0; i < counts[fid]; i++) {
      if (slots.length < 12) slots.push(fid);
    }
  });
  while (slots.length < 12) slots.push(null);

  return (
    <section
      id="flavors"
      className="scroll-mt-24 bg-[var(--theme-cream)] py-16 sm:py-24 px-5 sm:px-8 lg:px-10 border-b-[3px] border-[#111111] transition-colors duration-300"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="reveal-on-scroll flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-display-anton text-5xl sm:text-7xl lg:text-[5.25rem] uppercase leading-[0.91] tracking-[-0.015em] text-[#111111]">
              COLD-PRESSED FLAVOR LINEUP
            </h2>
            <p className="mt-3.5 text-base sm:text-lg font-semibold leading-relaxed text-[#111111]/85 max-w-[54ch]">
              Three sharp citrus blends pressed whole with botanical herbs. Click any flavor card to preview its world, or mix a custom 12-pack below.
            </p>
          </div>
          <div className="bg-[var(--theme-accent)] border-[2.5px] border-[#111111] ink-shadow-md rounded-none px-4 py-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#111111] tabular-nums self-start md:self-auto transition-colors duration-300">
            12-PACK BUNDLE • $34 (SAVE $5)
          </div>
        </div>

        {/* 3 Pop-Art Flavor Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16 sm:mb-20">
          {FLAVORS.map((flavor, idx) => {
            const isActive = flavor.id === activeFlavor;
            const delayClass = idx === 0 ? 'reveal-delay-1' : idx === 1 ? 'reveal-delay-2' : 'reveal-delay-3';
            return (
              <article
                key={flavor.id}
                onClick={() => onSelectFlavor(flavor.id)}
                style={{ backgroundColor: flavor.cardBgHex }}
                className={`reveal-on-scroll ${delayClass} group rounded-xl border-[3px] border-[#111111] p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1.5 ${
                  isActive ? 'ink-shadow-lg -translate-y-1' : 'ink-shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectFlavor(flavor.id);
                      }}
                      aria-pressed={isActive}
                      style={{
                        backgroundColor: isActive ? flavor.accentHex : 'var(--theme-cream)',
                      }}
                      className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-none border-[2.5px] border-[#111111] ink-shadow-md text-[#111111] transition-[background-color,transform] duration-150 hover:-translate-y-0.5 active:translate-y-0"
                    >
                      {isActive && <Sparkles className="w-3 h-3 stroke-[2.5]" aria-hidden="true" />}
                      <span>{isActive ? `${flavor.pillLabel} ACTIVE` : flavor.pillLabel}</span>
                    </button>

                    <span
                      style={{ backgroundColor: flavor.accentHex }}
                      className="shrink-0 font-extrabold text-xs px-3 py-1.5 rounded-none border-[2.5px] border-[#111111] ink-shadow-md text-[#111111] tabular-nums"
                    >
                      {flavor.calories} CAL
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display-anton text-3xl sm:text-4xl uppercase tracking-[-0.01em] text-[#111111] leading-none">
                      {flavor.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-bold text-[#111111]/85">{flavor.tagline}</p>
                  </div>

                  <div
                    data-flavor-dock={flavor.id}
                    className="my-6 h-56 sm:h-64 flex items-center justify-center relative"
                  >
                    <div
                      className="absolute w-44 h-44 rounded-lg border-2 border-dashed border-[#111111]/30 rotate-6 transition-transform duration-300 group-hover:rotate-12"
                      aria-hidden="true"
                    />
                    <img
                      data-flavor-dock-img={flavor.id}
                      src={flavor.image}
                      alt={`ZING! ${flavor.name} can`}
                      className="relative z-10 h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-rotate-2"
                      style={{ filter: 'drop-shadow(0 16px 20px rgba(17,17,17,0.22))' }}
                    />
                  </div>

                  <p className="text-sm sm:text-base font-medium leading-relaxed text-[#111111]">
                    {flavor.description}
                  </p>

                  <div className="mt-4 pt-3 border-t-[2.5px] border-[#111111]/25 flex flex-wrap gap-x-4 gap-y-1 text-xs font-extrabold uppercase tracking-wide text-[#111111]/90 tabular-nums">
                    <span>{flavor.juicePct}</span>
                    <span>•</span>
                    <span>{flavor.sugar}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectFlavor(flavor.id);
                      onChangeCount(flavor.id, 1);
                    }}
                    disabled={totalCans >= 12}
                    className="flex-1 bg-[var(--theme-cream)] hover:bg-[var(--theme-accent)] disabled:opacity-60 disabled:hover:bg-[var(--theme-cream)] text-[#111111] font-extrabold text-xs sm:text-sm py-3 px-4 rounded-lg border-[2.5px] border-[#111111] ink-shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-[transform,background-color] duration-150"
                  >
                    + ADD TO MIXER
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickAddFlavorPack(flavor.id);
                    }}
                    className="bg-[#111111] hover:bg-[var(--theme-primary)] text-[var(--theme-cream)] hover:text-[var(--theme-on-primary)] font-extrabold text-xs sm:text-sm py-3 px-4 rounded-lg border-[2.5px] border-[#111111] ink-shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-[transform,background-color,color] duration-150 whitespace-nowrap tabular-nums"
                  >
                    12-PACK ${flavor.packPrice}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Build Your 12-Pack Crate Studio */}
        <div
          id="pack-builder"
          className="reveal-on-scroll scroll-mt-28 bg-[var(--theme-accent)] rounded-xl border-[3px] border-[#111111] ink-shadow-lg p-6 sm:p-10 lg:p-12 transition-colors duration-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Visual 12-Slot Soda Crate */}
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display-anton text-3xl sm:text-4xl uppercase text-[#111111]">
                  YOUR CUSTOM CRATE
                </h3>
                <span className="bg-[var(--theme-cream)] text-[#111111] border-[2.5px] border-[#111111] ink-shadow-md px-3.5 py-1.5 rounded-none font-extrabold text-sm tabular-nums transition-colors duration-300">
                  {totalCans} / 12 CANS
                </span>
              </div>

              <div className="bg-[var(--theme-cream)] rounded-lg border-[2.5px] border-[#111111] ink-shadow-md p-4 sm:p-6 transition-colors duration-300">
                <div className="grid grid-cols-4 gap-3 sm:gap-4">
                  {slots.map((slotFlavor, idx) => {
                    const info = slotFlavor ? FLAVORS.find((f) => f.id === slotFlavor) : null;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={!info}
                        onClick={() => info && onChangeCount(info.id, -1)}
                        aria-label={
                          info
                            ? `Slot ${idx + 1}: ${info.name}. Click to remove one can.`
                            : `Empty crate slot ${idx + 1}`
                        }
                        className={`reveal-on-scroll aspect-square rounded-lg flex flex-col items-center justify-center p-1.5 relative overflow-hidden transition-[transform,background-color] duration-150 ${
                          info
                            ? 'border-[2.5px] border-[#111111] ink-shadow-sm hover:scale-95 cursor-pointer'
                            : 'border-2 border-dashed border-[#111111]/40 bg-[var(--theme-cream)] cursor-default'
                        }`}
                        style={{
                          backgroundColor: info ? info.cardBgHex : undefined,
                          transitionDelay: `${(idx % 4) * 45}ms`,
                        }}
                      >
                        {info ? (
                          <>
                            <img
                              src={info.image}
                              alt=""
                              aria-hidden="true"
                              className={`h-[70%] w-auto object-contain select-none pointer-events-none ${
                                idx % 2 === 0 ? '-rotate-6' : 'rotate-6'
                              }`}
                              style={{ filter: 'drop-shadow(0 4px 5px rgba(17,17,17,0.22))' }}
                            />
                            <span
                              style={{ backgroundColor: info.accentHex }}
                              className="mt-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-tight text-[#111111] px-1.5 py-0.5 border border-[#111111] leading-none truncate max-w-full"
                            >
                              {info.id === 'blood-orange' ? 'BLOOD O.' : info.id.toUpperCase()}
                            </span>
                          </>
                        ) : (
                          <span className="text-[11px] font-bold text-[#111111]/65 tabular-nums">
                            {idx + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-4 text-xs sm:text-sm font-bold text-[#111111]/85 text-center tabular-nums">
                  {remaining === 0
                    ? 'Crate locked and full! Click any can slot above to swap flavors.'
                    : `Pick ${remaining} more ${remaining === 1 ? 'can' : 'cans'} to complete your 12-pack.`}
                </p>
              </div>
            </div>

            {/* Right: Presets, Steppers & Add CTA */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#111111] mb-2.5">
                  QUICK MIX PRESETS
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PACK_PRESETS.map((preset) => {
                    const isPresetActive =
                      counts.yuzu === preset.counts.yuzu &&
                      counts['blood-orange'] === preset.counts['blood-orange'] &&
                      counts.peach === preset.counts.peach;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-pressed={isPresetActive}
                        onClick={() => onApplyPreset(preset.counts, preset.themeFlavor)}
                        className={`text-xs font-extrabold px-3.5 py-2.5 rounded-none border-[2.5px] border-[#111111] ink-shadow-md transition-colors duration-150 tabular-nums ${
                          isPresetActive
                            ? 'bg-[#111111] text-[var(--theme-cream)]'
                            : 'bg-[var(--theme-cream)] text-[#111111] hover:bg-[#111111] hover:text-[var(--theme-cream)]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {FLAVORS.map((flavor) => (
                  <div
                    key={flavor.id}
                    className="bg-[var(--theme-cream)] rounded-lg border-[2.5px] border-[#111111] ink-shadow-md px-4 py-3 flex items-center justify-between gap-3 transition-colors duration-300"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectFlavor(flavor.id)}
                      className="flex items-center gap-3 min-w-0 text-left focus:outline-none focus-visible:underline"
                    >
                      <span
                        className="w-5 h-5 rounded-none border-2 border-[#111111] shrink-0"
                        style={{ backgroundColor: flavor.accentHex }}
                      />
                      <div className="truncate">
                        <div className="font-extrabold text-sm sm:text-base text-[#111111]">
                          {flavor.name}
                        </div>
                        <div className="text-xs font-semibold text-[#111111]/75 truncate">
                          {flavor.botanicals.join(' • ')}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onChangeCount(flavor.id, -1)}
                        disabled={counts[flavor.id] === 0}
                        aria-label={`Remove one ${flavor.name} can`}
                        className="w-9 h-9 rounded-lg bg-[var(--theme-cream)] hover:bg-[var(--theme-accent)] disabled:opacity-45 border-[2.5px] border-[#111111] flex items-center justify-center transition-colors duration-150 text-[#111111]"
                      >
                        <Minus className="w-4 h-4 stroke-[2.5]" />
                      </button>
                      <span className="w-7 text-center font-extrabold text-base text-[#111111] tabular-nums">
                        {counts[flavor.id]}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectFlavor(flavor.id);
                          onChangeCount(flavor.id, 1);
                        }}
                        disabled={totalCans >= 12}
                        aria-label={`Add one ${flavor.name} can`}
                        className="w-9 h-9 rounded-lg bg-[var(--theme-accent)] hover:bg-[var(--theme-primary)] hover:text-[var(--theme-on-primary)] disabled:opacity-45 border-[2.5px] border-[#111111] flex items-center justify-center transition-colors duration-150 text-[#111111]"
                      >
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress + Add Button */}
              <div className="pt-1">
                <div className="w-full h-4 rounded-none bg-[var(--theme-cream)] border-[2.5px] border-[#111111] overflow-hidden mb-4 transition-colors duration-300">
                  <div
                    className="h-full bg-[var(--theme-primary)] transition-[width,background-color] duration-300"
                    style={{ width: `${(totalCans / 12) * 100}%` }}
                  />
                </div>

                <button
                  type="button"
                  disabled={totalCans < 12}
                  onClick={onAddCustomPack}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[var(--theme-primary)] hover:bg-[#111111] disabled:bg-[#111111] disabled:opacity-55 text-[var(--theme-on-primary)] hover:text-[var(--theme-cream)] disabled:text-[var(--theme-cream)] font-extrabold text-base sm:text-lg py-4 px-6 rounded-lg border-[2.5px] border-[#111111] ink-shadow-md transition-[background-color,color,opacity] duration-200 disabled:cursor-not-allowed tabular-nums"
                >
                  {totalCans === 12 ? (
                    <>
                      <Check className="w-5 h-5 stroke-[3]" />
                      <span>ADD CUSTOM 12-PACK TO BAG — $34</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>ADD {remaining} MORE CANS TO UNLOCK 12-PACK</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
