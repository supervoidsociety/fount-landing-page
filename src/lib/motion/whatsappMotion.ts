import { STUDIO } from "../../data/studio";
import { gsap } from "../gsap";
import type { MotionContext } from "./types";

export function initWhatsAppMotion(_ctx: MotionContext) {
  const waTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".wa-stage",
      start: "top 84%",
      end: "bottom 10%",
      toggleActions: "restart none restart none",
      fastScrollEnd: true,
    },
  });

  waTl
    .fromTo(
      ".wa-prompt",
      { y: 24, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.78,
        ease: "power3.out",
      },
    )
    .fromTo(
      ".wa-stage .figma-hl",
      { backgroundSize: "0% 100%" },
      {
        backgroundSize: "100% 100%",
        duration: 0.7,
        ease: "power3.out",
      },
      0.28,
    )
    .fromTo(
      ".wa-number",
      { autoAlpha: 0.2, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.35,
        ease: "power3.out",
        scrambleText: {
          text: STUDIO.phoneDisplay,
          chars: "0123456789+- ",
          revealDelay: 0.15,
          speed: 0.5,
        },
      },
      0.18,
    );
}
