import { gsap, SplitText } from "../gsap";
import type { MotionContext } from "./types";

export function initFaqMotion({ container, splits }: MotionContext) {
  const titleSplit = SplitText.create(".faq-title-split", {
    type: "chars",
  });
  splits.push(titleSplit);

  const headerTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".faq-stage",
      start: "top 84%",
      end: "bottom 12%",
      toggleActions: "restart none restart none",
      fastScrollEnd: true,
    },
  });

  headerTl
    .from(
      titleSplit.chars,
      {
        yPercent: 80,
        rotationX: -50,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.024,
      },
      0,
    )
    .fromTo(
      ".faq-intro",
      { y: 22, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        ease: "power3.out",
      },
      0.28,
    )
    .fromTo(
      ".faq-header-hl",
      { backgroundSize: "0% 100%" },
      {
        backgroundSize: "100% 100%",
        duration: 0.7,
        ease: "power3.out",
      },
      0.52,
    )
    .fromTo(
      ".faq-contact-nudge",
      { y: 18, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: "power3.out",
      },
      0.58,
    );

  const faqItems = Array.from(container.querySelectorAll(".faq-item")) as HTMLElement[];

  faqItems.forEach((item, idx) => {
    const ruleEl = item.querySelector(".faq-rule") as HTMLElement | null;
    const triggerEl = item.querySelector(".faq-trigger") as HTMLElement | null;

    const itemTl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: "top 88%",
        end: "bottom 10%",
        toggleActions: "restart none restart none",
        fastScrollEnd: true,
      },
    });

    if (ruleEl) {
      itemTl.fromTo(
        ruleEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: "power3.out",
        },
        idx === 0 ? 0.1 : 0,
      );
    }

    if (triggerEl) {
      itemTl.fromTo(
        triggerEl,
        { y: 20, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power3.out",
        },
        0.1,
      );
    }
  });
}
