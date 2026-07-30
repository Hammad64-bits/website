import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

const root = document.documentElement;

if (!root.dataset.scrollReady) {
  root.dataset.scrollReady = "true";

  const media = gsap.matchMedia();

  media.add(
    "(min-width: 1200px) and (prefers-reduced-motion: no-preference)",
    () => {
      if (navigator.maxTouchPoints > 0) return;

      const lenis = new Lenis({
        anchors: true,
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
      });

      const updateScrollTrigger = () => ScrollTrigger.update();
      const tick = (time: number) => lenis.raf(time * 1000);

      lenis.on("scroll", updateScrollTrigger);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();

      return () => {
        lenis.off("scroll", updateScrollTrigger);
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    },
  );

  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener("load", refresh, { once: true });
  window.addEventListener("pagehide", () => media.revert(), { once: true });
}
