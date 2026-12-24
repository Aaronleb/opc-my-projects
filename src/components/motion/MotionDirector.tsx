"use client";

import { useEffect, useRef } from "react";

export function MotionDirector() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduceMql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerMql = window.matchMedia("(hover: hover) and (pointer: fine)");

    let rafId = 0;
    let ticking = false;

    const updateScrollProgress = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(updateScrollProgress);
      }
    };
    updateScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const findSpotCard = (target: EventTarget | null): HTMLElement | null => {
      return target instanceof Element ? target.closest<HTMLElement>("[data-spotlight]") : null;
    };
    const findMagnetic = (target: EventTarget | null): HTMLElement | null => {
      return target instanceof Element ? target.closest<HTMLElement>("[data-magnetic]") : null;
    };
    const findStage = (target: EventTarget | null): HTMLElement | null => {
      return target instanceof Element ? target.closest<HTMLElement>("[data-stage-spot]") : null;
    };

    let activeStage: HTMLElement | null = null;

    const onPointerMove = (e: PointerEvent) => {
      if (reduceMql.matches) return;
      const spot = findSpotCard(e.target);
      if (spot) {
        const rect = spot.getBoundingClientRect();
        spot.style.setProperty("--spot-x", `${(e.clientX - rect.left).toFixed(1)}px`);
        spot.style.setProperty("--spot-y", `${(e.clientY - rect.top).toFixed(1)}px`);
      }

      const stage = findStage(e.target);
      if (stage !== activeStage) {
        if (activeStage) {
          activeStage.style.removeProperty("--stage-x");
          activeStage.style.removeProperty("--stage-y");
        }
        activeStage = stage;
      }
      if (stage) {
        const rect = stage.getBoundingClientRect();
        stage.style.setProperty("--stage-x", `${(e.clientX - rect.left).toFixed(1)}px`);
        stage.style.setProperty("--stage-y", `${(e.clientY - rect.top).toFixed(1)}px`);
      }

      if (finePointerMql.matches) {
        const mag = findMagnetic(e.target);
        if (mag) {
          const rect = mag.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          const cx = Math.max(-5, Math.min(5, dx));
          const cy = Math.max(-4, Math.min(4, dy));
          mag.style.transitionDuration = "0.14s";
          mag.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
          mag.dataset.magActive = "1";
        }
      }
    };

    const onPointerOut = (e: PointerEvent) => {
      const next = e.relatedTarget as Node | null;
      const mag = findMagnetic(e.target);
      if (mag && mag.dataset.magActive === "1") {
        if (!next || !mag.contains(next)) {
          mag.style.transitionDuration = "";
          mag.style.transform = "";
          delete mag.dataset.magActive;
        }
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[71px] z-50 h-[2px]"
    >
      <div
        ref={barRef}
        data-testid="scroll-progress"
        className="h-full w-full origin-left bg-accent"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
