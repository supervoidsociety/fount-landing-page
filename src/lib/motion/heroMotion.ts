import { gsap, SplitText } from "../gsap";
import type { MotionContext } from "./types";

export function initHeroMotion({ isDesktopStage, m, splits }: MotionContext) {
  const heroFirst = SplitText.create(".hero-first", {
    type: "chars",
    ignore: ".sr-only",
  });
  const heroSecond = SplitText.create(".hero-second", {
    type: "chars",
  });
  const heroOpening = SplitText.create(".hero-opening", {
    type: "lines",
    autoSplit: true,
  });
  splits.push(heroFirst, heroSecond, heroOpening);

  const [charF, charO, charU, charN, charT] = heroFirst.chars;

  const heroMaster = gsap.timeline({
    defaults: { overwrite: "auto" },
  });

  if (charF) {
    heroMaster.fromTo(
      charF,
      { y: -190 * m, scaleX: 0.58, scaleY: 1.65, autoAlpha: 0 },
      {
        y: 0,
        scaleX: 1,
        scaleY: 1,
        autoAlpha: 1,
        duration: 1.05,
        ease: "bounce.out",
      },
      0.05,
    );
  }

  if (charO) {
    heroMaster.fromTo(
      charO,
      {
        x: -160 * m,
        rotation: -540,
        scale: 0.4,
        autoAlpha: 0,
      },
      {
        x: 0,
        rotation: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 1.15,
        ease: "back.out(1.4)",
      },
      0.15,
    );
  }

  if (charU) {
    heroMaster.fromTo(
      charU,
      {
        y: 160 * m,
        rotationX: 180,
        scale: 0.7,
        autoAlpha: 0,
      },
      {
        y: 0,
        rotationX: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 1.2,
        ease: "elastic.out(1, 0.55)",
      },
      0.25,
    );
  }

  if (charN) {
    heroMaster.fromTo(
      charN,
      {
        scaleX: 2.3,
        scaleY: 0.45,
        skewX: -28,
        autoAlpha: 0,
      },
      {
        scaleX: 1,
        scaleY: 1,
        skewX: 0,
        autoAlpha: 1,
        duration: 0.95,
        ease: "expo.out",
      },
      0.35,
    );
  }

  if (charT) {
    heroMaster.fromTo(
      charT,
      {
        y: -210 * m,
        rotation: 24,
        scaleY: 1.45,
        autoAlpha: 0,
      },
      {
        y: 0,
        rotation: 0,
        scaleY: 1,
        autoAlpha: 1,
        duration: 1.05,
        ease: "bounce.out",
      },
      0.45,
    );
  }

  heroMaster.from(
    heroSecond.chars,
    {
      yPercent: 90,
      rotationX: -75,
      skewX: -14,
      autoAlpha: 0,
      duration: 0.95,
      ease: "power4.out",
      stagger: { each: 0.038, from: "start" },
    },
    0.55,
  );

  heroMaster.from(
    heroOpening.lines,
    {
      y: 28,
      autoAlpha: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.09,
    },
    0.95,
  );

  heroMaster.fromTo(
    ".hero-stage .figma-hl",
    { backgroundSize: "0% 100%" },
    {
      backgroundSize: "100% 100%",
      duration: 0.75,
      ease: "power3.out",
    },
    1.35,
  );

  const showreel = gsap.timeline({
    repeat: -1,
    repeatDelay: 2.4,
    delay: 2.5,
  });

  if (charO) {
    showreel.to(charO, {
      rotation: "+=360",
      scale: 1.12,
      duration: 0.85,
      ease: "back.inOut(1.7)",
    });
    showreel.to(charO, {
      scale: 1,
      duration: 0.4,
      ease: "power2.out",
    });
  }

  if (charU) {
    showreel
      .to(
        charU,
        {
          y: -26 * m,
          scaleX: 0.85,
          scaleY: 1.2,
          duration: 0.3,
          ease: "power2.out",
        },
        "+=0.8",
      )
      .to(charU, {
        y: 0,
        scaleX: 1,
        scaleY: 1,
        duration: 0.85,
        ease: "elastic.out(1, 0.4)",
      });
  }

  showreel
    .to(
      heroFirst.chars,
      {
        y: -16 * m,
        duration: 0.32,
        ease: "power2.out",
        stagger: 0.055,
      },
      "+=0.9",
    )
    .to(
      heroFirst.chars,
      {
        y: 0,
        duration: 0.75,
        ease: "elastic.out(1, 0.45)",
        stagger: 0.055,
      },
      "-=0.35",
    );

  if (isDesktopStage) {
    const heroZoomTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-stage",
        start: "top top",
        end: "+=85%",
        pin: true,
        anticipatePin: 1,
        scrub: 0.4,
        invalidateOnRefresh: true,
      },
    });

    heroZoomTl
      .to(
        ".hero-zoom-plane",
        {
          scale: 11,
          transformOrigin: "48% 36%",
          autoAlpha: 0,
          duration: 0.8,
          ease: "power2.in",
        },
        0,
      )
      .to(
        ".hero-opening-wrap",
        {
          y: -80,
          autoAlpha: 0,
          duration: 0.35,
          ease: "none",
        },
        0,
      )
      .to(
        ".hero-second-wrap",
        {
          xPercent: 25,
          autoAlpha: 0,
          duration: 0.45,
          ease: "none",
        },
        0,
      )
      // Brief settled hold at the end of the pin so Hero exits cleanly before Services arrives
      .to({}, { duration: 0.2 }, 0.8);
  }
}
