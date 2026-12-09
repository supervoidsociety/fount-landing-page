import { gsap, SplitText } from "../gsap";
import type { MotionContext } from "./types";

export function initFoundersMotion({ container, isDesktop, splits, cleanupFns }: MotionContext) {
  const foundersTitleSplit = SplitText.create(".founders-title-split", {
    type: "chars",
  });
  splits.push(foundersTitleSplit);

  const foundersHeaderTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".founders-stage",
      start: "top 84%",
      end: "bottom 12%",
      toggleActions: "restart none restart none",
      fastScrollEnd: true,
    },
  });

  foundersHeaderTl
    .from(
      foundersTitleSplit.chars,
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
      ".founders-intro",
      { y: 24, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        ease: "power3.out",
      },
      0.28,
    )
    .fromTo(
      ".founders-header-hl",
      { backgroundSize: "0% 100%" },
      {
        backgroundSize: "100% 100%",
        duration: 0.7,
        ease: "power3.out",
      },
      0.55,
    );

  const founderRows = Array.from(container.querySelectorAll(".founder-row")) as HTMLElement[];

  founderRows.forEach((row, idx) => {
    const isReversed = idx % 2 === 1;
    const ruleEl = row.querySelector(".founder-rule") as HTMLElement | null;
    const nameEls = row.querySelectorAll(".founder-name-split");
    const photoMask = row.querySelector(".founder-photo-mask") as HTMLElement | null;
    const photoParallax = row.querySelector(".founder-photo-parallax") as HTMLElement | null;
    const roleHl = row.querySelector(".founder-role-hl") as HTMLElement | null;
    const metaItems = row.querySelectorAll(".founder-meta");
    const linkEl = row.querySelector(".founder-github-link") as HTMLElement | null;
    const handleEl = row.querySelector(".founder-github-handle") as HTMLElement | null;
    const handleText = handleEl?.dataset.handle ?? "";

    const nameSplit = SplitText.create(nameEls, {
      type: "chars",
    });
    splits.push(nameSplit);

    const rowTl = gsap.timeline({
      scrollTrigger: {
        trigger: row,
        start: "top 84%",
        end: "bottom 12%",
        toggleActions: "restart none restart none",
        fastScrollEnd: true,
      },
    });

    if (ruleEl) {
      rowTl.fromTo(
        ruleEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.95,
          ease: "power3.out",
        },
        0,
      );
    }

    rowTl.from(
      nameSplit.chars,
      {
        yPercent: 80,
        rotationY: isReversed ? 55 : -55,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power4.out",
        stagger: {
          each: 0.022,
          from: isReversed ? "end" : "start",
        },
      },
      0.12,
    );

    if (photoMask) {
      rowTl.fromTo(
        photoMask,
        {
          clipPath: "inset(100% 0% 0% 0%)",
          y: 34,
          autoAlpha: 0,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          autoAlpha: 1,
          duration: 1.05,
          ease: "power4.out",
        },
        0.15,
      );
    }

    if (photoParallax) {
      rowTl.fromTo(
        photoParallax,
        { scale: 1.16 },
        {
          scale: 1,
          duration: 1.25,
          ease: "power3.out",
        },
        0.15,
      );
    }

    if (metaItems.length) {
      rowTl.fromTo(
        metaItems,
        { y: 18, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
        },
        0.42,
      );
    }

    if (roleHl) {
      rowTl.fromTo(
        roleHl,
        { backgroundSize: "0% 100%" },
        {
          backgroundSize: "100% 100%",
          duration: 0.65,
          ease: "power3.out",
        },
        0.52,
      );
    }

    if (handleEl && handleText) {
      rowTl.fromTo(
        handleEl,
        { autoAlpha: 0.25 },
        {
          autoAlpha: 1,
          duration: 1.0,
          ease: "power2.out",
          scrambleText: {
            text: handleText,
            chars: "01abcdefx@/_",
            revealDelay: 0.12,
            speed: 0.5,
          },
        },
        0.54,
      );
    }

    if (isDesktop && photoParallax) {
      gsap.fromTo(
        photoParallax,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: row,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }

    const tiltStage = row.querySelector(".founder-tilt-stage") as HTMLElement | null;
    const tiltEl = row.querySelector(".founder-card-tilt") as HTMLElement | null;

    if (isDesktop && typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
      if (tiltStage && tiltEl) {
        const quickRotX = gsap.quickTo(tiltEl, "rotationX", {
          duration: 0.45,
          ease: "power3.out",
        });
        const quickRotY = gsap.quickTo(tiltEl, "rotationY", {
          duration: 0.45,
          ease: "power3.out",
        });
        const quickX = gsap.quickTo(tiltEl, "x", {
          duration: 0.45,
          ease: "power3.out",
        });
        const quickY = gsap.quickTo(tiltEl, "y", {
          duration: 0.45,
          ease: "power3.out",
        });

        const onPointerMove = (e: PointerEvent) => {
          const rect = tiltStage.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          quickRotX(-ny * 9);
          quickRotY(nx * 9);
          quickX(nx * 12);
          quickY(ny * 12);
        };

        const onPointerLeave = () => {
          quickRotX(0);
          quickRotY(0);
          quickX(0);
          quickY(0);
        };

        tiltStage.addEventListener("pointermove", onPointerMove);
        tiltStage.addEventListener("pointerleave", onPointerLeave);

        cleanupFns.push(() => {
          tiltStage.removeEventListener("pointermove", onPointerMove);
          tiltStage.removeEventListener("pointerleave", onPointerLeave);
        });
      }

      if (linkEl && handleEl && handleText) {
        const onLinkEnter = () => {
          gsap.to(handleEl, {
            duration: 0.55,
            overwrite: "auto",
            scrambleText: {
              text: handleText,
              chars: "01abcdefx@/_",
              revealDelay: 0.04,
              speed: 0.6,
            },
          });
        };

        linkEl.addEventListener("pointerenter", onLinkEnter);
        cleanupFns.push(() => {
          linkEl.removeEventListener("pointerenter", onLinkEnter);
        });
      }
    }
  });
}
