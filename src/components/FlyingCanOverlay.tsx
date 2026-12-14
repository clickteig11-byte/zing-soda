import React, { useEffect, useRef } from 'react';
import { FLAVORS, FlavorId } from '../data/zingData';

interface FlyingCanOverlayProps {
  activeFlavor: FlavorId;
}

export const FlyingCanOverlay: React.FC<FlyingCanOverlayProps> = ({ activeFlavor }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const curProgressRef = useRef<number | null>(null);
  const activeFlavorRef = useRef<FlavorId>(activeFlavor);
  activeFlavorRef.current = activeFlavor;

  const flavor = FLAVORS.find((f) => f.id === activeFlavor) ?? FLAVORS[0];

  // Preload all 3 flavor can images so switching mid-flight is instant
  useEffect(() => {
    FLAVORS.forEach((f) => {
      const img = new Image();
      img.src = f.image;
    });
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const tick = () => {
      const currentFlavor = activeFlavorRef.current;
      const heroEl = document.getElementById('hero-can-anchor');
      const heroImg = document.getElementById('hero-can-img');
      const flavorsEl = document.getElementById('flavors');
      const dockEl = document.querySelector<HTMLElement>(`[data-flavor-dock="${currentFlavor}"]`);
      const dockImg = document.querySelector<HTMLElement>(`[data-flavor-dock-img="${currentFlavor}"]`);
      const wrapper = wrapperRef.current;

      // Ensure non-active dock cans are always visible
      document.querySelectorAll<HTMLElement>('[data-flavor-dock-img]').forEach((el) => {
        if (el.getAttribute('data-flavor-dock-img') !== currentFlavor) {
          el.style.opacity = '1';
        }
      });

      if (heroEl && flavorsEl && dockEl && wrapper) {
        const flavorsTopInDoc = flavorsEl.getBoundingClientRect().top + window.scrollY;
        const endScrollY = Math.max(240, flavorsTopInDoc - window.innerHeight * 0.14);
        const rawProgress = Math.min(1, Math.max(0, window.scrollY / endScrollY));

        if (curProgressRef.current === null) {
          curProgressRef.current = rawProgress;
        } else {
          const diff = rawProgress - curProgressRef.current;
          const lerpFactor = Math.abs(diff) > 0.35 ? 0.32 : 0.22;
          curProgressRef.current =
            Math.abs(diff) < 0.002 ? rawProgress : curProgressRef.current + diff * lerpFactor;
        }

        const curProgress = curProgressRef.current;
        const inFlight = curProgress > 0.01 && curProgress < 0.985;

        if (heroImg) {
          heroImg.style.opacity = curProgress <= 0.01 ? '1' : '0';
        }
        if (dockImg) {
          dockImg.style.opacity = inFlight ? '0' : '1';
        }

        if (inFlight) {
          const heroRect = heroEl.getBoundingClientRect();
          const dockRect = dockEl.getBoundingClientRect();

          const ease = curProgress * curProgress * (3 - 2 * curProgress);
          const startCX = heroRect.left + heroRect.width / 2;
          const startCY = heroRect.top + heroRect.height / 2;
          const endCX = dockRect.left + dockRect.width / 2;
          const endCY = dockRect.top + dockRect.height / 2;

          // Smooth arc into whichever flavor card is active (left, center, or right)
          const arcX = -Math.sin(curProgress * Math.PI) * Math.min(180, window.innerWidth * 0.14);
          const cx = startCX + (endCX - startCX) * ease + arcX;
          const cy = startCY + (endCY - startCY) * ease;

          const startSize = heroRect.width;
          const endSize = dockRect.height * 0.78;
          const width = startSize + (endSize - startSize) * ease;
          const height = heroRect.height + (dockRect.height - heroRect.height) * ease;

          const rotZ = Math.sin(curProgress * Math.PI) * -18;
          const rotY = Math.sin(curProgress * Math.PI) * 26;

          wrapper.style.opacity = '1';
          wrapper.style.width = `${width.toFixed(1)}px`;
          wrapper.style.height = `${height.toFixed(1)}px`;
          wrapper.style.transform = `translate3d(${(cx - width / 2).toFixed(1)}px, ${(cy - height / 2).toFixed(1)}px, 0) perspective(1000px) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        } else {
          wrapper.style.opacity = '0';
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      const heroImg = document.getElementById('hero-can-img');
      if (heroImg) heroImg.style.opacity = '1';
      document.querySelectorAll<HTMLElement>('[data-flavor-dock-img]').forEach((el) => {
        el.style.opacity = '1';
      });
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 flex items-center justify-center will-change-transform opacity-0"
    >
      <img
        src={flavor.image}
        alt=""
        className="w-full h-full object-contain select-none"
        style={{
          filter: 'drop-shadow(0 28px 34px rgba(17, 17, 17, 0.30))',
        }}
      />
    </div>
  );
};
