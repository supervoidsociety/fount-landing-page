import { gsap, SplitText } from "../gsap";
import type { MotionContext } from "./types";

export function initProjectsMotion({ container, isDesktop, splits }: MotionContext) {
  // =========================================================
  // 1. HEADER — 3D Kinetic Chars + Weight Scrub + Horizontal Drift
  // =========================================================
  const titleFirstSplit = SplitText.create(".projects-title-first", {
    type: "chars",
    mask: "chars",
  });
  const titleSecondSplit = SplitText.create(".projects-title-second", {
    type: "chars",
    mask: "chars",
  });
  const introSplit = SplitText.create(".projects-intro", {
    type: "lines",
    mask: "lines",
  });
  splits.push(titleFirstSplit, titleSecondSplit, introSplit);

  const headerTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".projects-stage",
      start: "top 80%",
      once: true,
    },
  });

  headerTl
    .from(
      titleFirstSplit.chars,
      {
        yPercent: 120,
        skewX: -22,
        rotationX: -75,
        duration: 0.85,
        ease: "power4.out",
        stagger: 0.025,
      },
      0,
    )
    .from(
      titleSecondSplit.chars,
      {
        yPercent: 130,
        rotationX: -95,
        scaleY: 1.4,
        transformOrigin: "50% 50% -40px",
        duration: 1.05,
        ease: "power4.out",
        stagger: { each: 0.035, from: "center" },
      },
      0.12,
    )
    .from(
      introSplit.lines,
      {
        yPercent: 120,
        duration: 0.78,
        ease: "power3.out",
        stagger: 0.08,
      },
      0.35,
    )
    .fromTo(
      ".projects-header-hl",
      { backgroundSize: "0% 100%" },
      {
        backgroundSize: "100% 100%",
        duration: 0.72,
        ease: "power3.out",
      },
      0.58,
    );

  gsap.fromTo(
    ".projects-title-weight",
    { fontVariationSettings: "'wght' 200" },
    {
      fontVariationSettings: "'wght' 900",
      ease: "none",
      scrollTrigger: {
        trigger: ".projects-stage",
        start: "top bottom",
        end: "top 20%",
        scrub: true,
      },
    },
  );

  if (isDesktop) {
    gsap.fromTo(
      ".projects-title-second",
      { xPercent: -2 },
      {
        xPercent: 3,
        ease: "none",
        scrollTrigger: {
          trigger: ".projects-header",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  }

  // =========================================================
  // 2. PROJECT CARDS — Multi-Beat Kinetic Entrances + Scrubbed Depth
  // =========================================================
  const projectCards = Array.from(container.querySelectorAll(".project-card")) as HTMLElement[];

  projectCards.forEach((card, idx) => {
    const isLead = card.classList.contains("project-lead");
    const isRightCol = card.dataset.col === "right";
    const isPortrait = card.dataset.orientation === "portrait";

    const hairline = card.querySelector(".project-hairline") as HTMLElement | null;
    const accentBar = card.querySelector(".project-accent-bar") as HTMLElement | null;
    const mediaMask = card.querySelector(".project-media-mask") as HTMLElement | null;
    const mediaImg = card.querySelector(".project-media-img") as HTMLElement | null;
    const phoneBezel = card.querySelector(".project-phone-bezel") as HTMLElement | null;
    const titleEl = card.querySelector(".project-title-split") as HTMLElement | null;
    const descEl = card.querySelector(".project-desc-split") as HTMLElement | null;
    const linkWrap = card.querySelector(".project-link-wrap") as HTMLElement | null;
    const linkLabels = Array.from(card.querySelectorAll(".project-link-label")) as HTMLElement[];

    const cardTl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: isLead ? "top 82%" : "top 86%",
        once: true,
      },
    });

    // Beat 1: Hairline & Figma color accent shoot across
    if (hairline) {
      cardTl.fromTo(
        hairline,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power3.out",
        },
        0,
      );
    }

    if (accentBar) {
      cardTl.fromTo(
        accentBar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          ease: "expo.out",
        },
        0.08,
      );
    }

    // Beat 2: Media dramatic shutter curtain or 3D phone pop-in
    if (isPortrait && phoneBezel) {
      cardTl.fromTo(
        phoneBezel,
        {
          y: isDesktop ? 80 : 45,
          rotationX: 28,
          rotationY: -22,
          scale: 0.84,
          autoAlpha: 0,
        },
        {
          y: 0,
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 1.15,
          ease: "expo.out",
        },
        0.08,
      );

      if (isDesktop) {
        gsap.fromTo(
          phoneBezel,
          { yPercent: 6, rotationY: -6 },
          {
            yPercent: -6,
            rotationY: 6,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    } else if (mediaMask) {
      // Alternate directional cinema shutters across the grid
      const startClip = isLead ? "inset(100% 0% 0% 0%)" : idx % 3 === 0 ? "inset(0% 100% 0% 0%)" : idx % 3 === 1 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 0% 100%)";

      cardTl.fromTo(
        mediaMask,
        {
          clipPath: startClip,
          y: isDesktop ? 32 : 20,
          autoAlpha: 0,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          autoAlpha: 1,
          duration: isLead ? 1.1 : 0.95,
          ease: "expo.out",
          clearProps: "clipPath",
        },
        0.08,
      );

      if (mediaImg) {
        cardTl.fromTo(
          mediaImg,
          { scale: 1.16 },
          {
            scale: 1,
            duration: isLead ? 1.3 : 1.1,
            ease: "power3.out",
          },
          0.08,
        );
      }
    }

    // Beat 3: Kinetic SplitText project title
    if (titleEl) {
      const titleSplit = SplitText.create(titleEl, {
        type: "chars",
        mask: "chars",
      });
      splits.push(titleSplit);

      cardTl.from(
        titleSplit.chars,
        {
          yPercent: 120,
          rotationY: isRightCol ? 60 : -60,
          duration: 0.85,
          ease: "power4.out",
          stagger: {
            each: isLead ? 0.022 : 0.016,
            from: isRightCol ? "end" : "start",
          },
        },
        0.18,
      );
    }

    // Beat 4: Masked description lines
    if (descEl) {
      const descSplit = SplitText.create(descEl, {
        type: "lines",
        mask: "lines",
      });
      splits.push(descSplit);

      cardTl.from(
        descSplit.lines,
        {
          yPercent: 120,
          duration: 0.72,
          ease: "power3.out",
          stagger: 0.06,
        },
        0.3,
      );
    }

    // Beat 5: Action buttons pop in + ScrambleText cipher decode
    if (linkWrap) {
      cardTl.fromTo(
        linkWrap,
        { y: 16, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          ease: "back.out(1.6)",
        },
        0.4,
      );

      linkLabels.forEach((labelEl) => {
        const finalLabel = labelEl.dataset.label ?? labelEl.textContent ?? "";
        if (!finalLabel) return;
        cardTl.fromTo(
          labelEl,
          { autoAlpha: 0.3 },
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: "power2.out",
            scrambleText: {
              text: finalLabel,
              chars: "01#$%@/_<>",
              revealDelay: 0.06,
              speed: 0.55,
            },
          },
          0.42,
        );
      });
    }

    // Beat 6: Continuous opposing scroll-scrubbed editorial depth on desktop
    if (isDesktop && !isLead && !isPortrait) {
      gsap.fromTo(
        card,
        { y: isRightCol ? 28 : -8 },
        {
          y: isRightCol ? -28 : 8,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }
  });
}
