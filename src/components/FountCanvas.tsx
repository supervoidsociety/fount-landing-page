import { useRef } from "react";
import { gsap, registerGsapPlugins, ScrollTrigger, type SplitText, useGSAP } from "../lib/gsap";
import { initFaqMotion } from "../lib/motion/faqMotion";
import { initFoundersMotion } from "../lib/motion/foundersMotion";
import { initHeroMotion } from "../lib/motion/heroMotion";
import { initProjectsMotion } from "../lib/motion/projectsMotion";
import { initServicesMotion } from "../lib/motion/servicesMotion";
import type { MotionContext } from "../lib/motion/types";
import { initWhatsAppMotion } from "../lib/motion/whatsappMotion";
import { FaqSection } from "./sections/FaqSection";
import { FoundersSection } from "./sections/FoundersSection";
import { HeroSection } from "./sections/HeroSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { ServicesSection } from "./sections/ServicesSection";
import { WhatsAppSection } from "./sections/WhatsAppSection";

registerGsapPlugins();

export default function FountCanvas() {
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      let cancelled = false;
      let mm: gsap.MatchMedia | null = null;

      const initCanvasMotion = () => {
        if (cancelled || !containerRef.current) return;

        const container = containerRef.current;
        mm = gsap.matchMedia();

        mm.add(
          {
            isDesktopStage: "(min-width: 1024px) and (min-height: 640px)",
            isDesktop: "(min-width: 768px)",
            isMobile: "(max-width: 767px)",
            reduceMotion: "(prefers-reduced-motion: reduce)",
          },
          (context) => {
            const { isDesktop = false, isDesktopStage = false, reduceMotion = false } = context.conditions ?? {};
            const splits: SplitText[] = [];
            const cleanupFns: Array<() => void> = [];

            if (reduceMotion) return;

            const motionCtx: MotionContext = {
              container,
              isDesktop,
              isDesktopStage,
              m: isDesktopStage ? 1 : isDesktop ? 0.75 : 0.55,
              splits,
              cleanupFns,
            };

            // Initialize in exact DOM order so ScrollTrigger pin spacing stays synchronized
            initHeroMotion(motionCtx);
            initServicesMotion(motionCtx);
            initFoundersMotion(motionCtx);
            initProjectsMotion(motionCtx);
            initFaqMotion(motionCtx);
            initWhatsAppMotion(motionCtx);

            let resizeTimer: ReturnType<typeof setTimeout> | undefined;
            const handleResize = () => {
              if (resizeTimer) clearTimeout(resizeTimer);
              resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 160);
            };
            window.addEventListener("resize", handleResize, { passive: true });
            cleanupFns.push(() => {
              if (resizeTimer) clearTimeout(resizeTimer);
              window.removeEventListener("resize", handleResize);
            });

            return () => {
              splits.forEach((s) => s.revert());
              cleanupFns.forEach((fn) => fn());
            };
          },
          containerRef,
        );

        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      };

      if (typeof document !== "undefined" && document.fonts?.ready) {
        document.fonts.ready.then(initCanvasMotion);
      } else {
        initCanvasMotion();
      }

      return () => {
        cancelled = true;
        mm?.revert();
      };
    },
    { scope: containerRef },
  );

  return (
    <main ref={containerRef} className="relative w-full min-h-screen bg-canvas text-ink overflow-x-clip select-text">
      <HeroSection />
      <ServicesSection />
      <FoundersSection />
      <ProjectsSection />
      <FaqSection />
      <WhatsAppSection />
    </main>
  );
}
