import { SERVICES_CONTENT } from "../../data/services";
import { gsap, type ScrollTrigger, SplitText } from "../gsap";
import type { MotionContext } from "./types";

export function initServicesMotion({ container, isDesktopStage, splits }: MotionContext) {
  const trackEl = container.querySelector(".horizontal-track") as HTMLElement | null;

  let horizontalTween: gsap.core.Tween | undefined;

  if (isDesktopStage && trackEl) {
    const getScrollAmount = () => Math.max(0, trackEl.scrollWidth - container.clientWidth);

    horizontalTween = gsap.to(trackEl, {
      x: () => -getScrollAmount(),
      ease: "none",
      scrollTrigger: {
        trigger: ".horizontal-pin-wrap",
        start: "top top",
        pin: true,
        anticipatePin: 1,
        scrub: 0.5,
        end: () => `+=${getScrollAmount()}`,
        invalidateOnRefresh: true,
      },
    });
  }

  const makeTrigger = (selector: string, desktopStart = "left 80%", mobileStart = "top 84%"): ScrollTrigger.Vars =>
    horizontalTween
      ? {
          trigger: selector,
          containerAnimation: horizontalTween,
          start: desktopStart,
          end: "right 20%",
          toggleActions: "restart none restart none",
          fastScrollEnd: true,
        }
      : {
          trigger: selector,
          start: mobileStart,
          end: "bottom 14%",
          toggleActions: "restart none restart none",
          fastScrollEnd: true,
        };

  const makeScrubTrigger = (selector: string): ScrollTrigger.Vars =>
    horizontalTween
      ? {
          trigger: selector,
          containerAnimation: horizontalTween,
          start: "left right",
          end: "right left",
          scrub: true,
        }
      : {
          trigger: selector,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        };

  const addPanelExtras = (tl: gsap.core.Timeline, panelSelector: string, at: number | string) => {
    const panelEl = container.querySelector(panelSelector) as HTMLElement | null;
    if (!panelEl) return;

    const photoFrame = panelEl.querySelector(".panel-photo-frame") as HTMLElement | null;
    const photoImg = panelEl.querySelector(".panel-photo-img") as HTMLElement | null;
    const photoCaption = panelEl.querySelector(".panel-photo-caption") as HTMLElement | null;

    if (photoFrame && photoImg) {
      tl.fromTo(
        photoFrame,
        { y: 36, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.95,
          ease: "power3.out",
        },
        0.05,
      ).fromTo(
        photoImg,
        { scale: 1.15 },
        {
          scale: 1.02,
          duration: 1.25,
          ease: "power3.out",
        },
        0.05,
      );

      if (photoCaption) {
        tl.fromTo(
          photoCaption,
          { y: 12, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: "power3.out",
          },
          0.35,
        );
      }
    }

    const bodyEl = panelEl.querySelector(".panel-body") as HTMLElement | null;
    if (!bodyEl) return;

    tl.fromTo(
      bodyEl,
      { y: 24, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        ease: "power3.out",
      },
      at,
    );

    const hl = bodyEl.querySelectorAll(".figma-hl");
    if (hl.length) {
      tl.fromTo(
        hl,
        { backgroundSize: "0% 100%" },
        {
          backgroundSize: "100% 100%",
          duration: 0.7,
          ease: "power3.out",
        },
        ">-0.25",
      );
    }
  };

  // PANEL 1: WEB DEVELOPMENT
  // Panel 1 arrives vertically after Hero unpins (before horizontal scroll begins),
  // so it must trigger vertically rather than via containerAnimation to avoid clipping/jumping.
  const webSplit = SplitText.create(".svc-web-split", {
    type: "chars",
  });
  splits.push(webSplit);

  const webEntrance = gsap.timeline({
    scrollTrigger: {
      trigger: ".horizontal-pin-wrap",
      start: "top 75%",
      end: "bottom 15%",
      toggleActions: "restart none restart none",
      fastScrollEnd: true,
    },
  });
  webEntrance.from(
    webSplit.chars,
    {
      yPercent: 85,
      rotationY: -75,
      scaleY: 1.25,
      autoAlpha: 0,
      duration: 0.9,
      ease: "power4.out",
      stagger: 0.026,
    },
    0,
  );
  addPanelExtras(webEntrance, ".panel-web", 0.35);

  gsap.fromTo(
    ".svc-web-weight",
    { fontVariationSettings: "'wght' 200" },
    {
      fontVariationSettings: "'wght' 900",
      ease: "none",
      scrollTrigger: {
        trigger: ".horizontal-pin-wrap",
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    },
  );

  // PANEL 2: ANDROID APP
  const androidSplit = SplitText.create(".svc-android-split", {
    type: "chars",
  });
  splits.push(androidSplit);

  const androidEntrance = gsap.timeline({
    scrollTrigger: makeTrigger(".panel-android"),
  });
  androidEntrance.fromTo(
    androidSplit.chars,
    {
      y: isDesktopStage ? -120 : -65,
      scaleX: 0.58,
      scaleY: 1.5,
      rotation: () => gsap.utils.random(-32, 32),
      autoAlpha: 0,
    },
    {
      y: 0,
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
      autoAlpha: 1,
      duration: 1.3,
      ease: "elastic.out(1, 0.42)",
      stagger: { each: 0.048, from: "start" },
    },
    0,
  );
  addPanelExtras(androidEntrance, ".panel-android", 0.45);

  // PANEL 3: MANAGED HOSTING
  const hostingSplit = SplitText.create(".svc-hosting-split", {
    type: "chars",
  });
  splits.push(hostingSplit);

  const hostingEntrance = gsap.timeline({
    scrollTrigger: makeTrigger(".panel-hosting"),
  });
  hostingEntrance.from(
    hostingSplit.chars,
    {
      rotationX: -105,
      yPercent: 95,
      scaleY: 1.5,
      transformOrigin: "50% 50% -50px",
      autoAlpha: 0,
      duration: 1.05,
      ease: "power4.out",
      stagger: { each: 0.032, from: "center" },
    },
    0,
  );
  addPanelExtras(hostingEntrance, ".panel-hosting", 0.45);

  gsap.fromTo(
    ".svc-hosting-weight",
    { fontVariationSettings: "'wght' 300" },
    {
      fontVariationSettings: "'wght' 900",
      ease: "none",
      scrollTrigger: makeScrubTrigger(".panel-hosting"),
    },
  );

  // PANEL 4: PENETRATION TESTING
  const pentestEntrance = gsap.timeline({
    scrollTrigger: makeTrigger(".panel-pentest"),
  });

  pentestEntrance
    .fromTo(
      ".svc-pentest-line-1",
      { autoAlpha: 0.15 },
      {
        autoAlpha: 1,
        duration: 1.25,
        ease: "power2.out",
        scrambleText: {
          text: SERVICES_CONTENT.pentest.line1,
          chars: "01#$%@/_<>[]",
          revealDelay: 0.12,
          speed: 0.45,
        },
      },
      0,
    )
    .fromTo(
      ".svc-pentest-line-2",
      { autoAlpha: 0.15 },
      {
        autoAlpha: 1,
        duration: 1.1,
        ease: "power2.out",
        scrambleText: {
          text: SERVICES_CONTENT.pentest.line2,
          chars: "01#$%@/_<>[]",
          revealDelay: 0.18,
          speed: 0.45,
        },
      },
      0.22,
    );
  addPanelExtras(pentestEntrance, ".panel-pentest", 0.55);

  // PANEL 5: INTERNET OF THINGS
  const iotSplit = SplitText.create(".svc-iot-split", {
    type: "chars",
  });
  splits.push(iotSplit);

  const iotEntrance = gsap.timeline({
    scrollTrigger: makeTrigger(".panel-iot"),
  });
  iotEntrance.from(
    iotSplit.chars,
    {
      yPercent: 85,
      rotationX: -65,
      autoAlpha: 0,
      duration: 1.0,
      ease: "power4.out",
      stagger: { each: 0.025, from: "edges" },
    },
    0,
  );
  addPanelExtras(iotEntrance, ".panel-iot", 0.4);

  // PANEL 6: MACHINE LEARNING (Neural-Node 3D Scatter + Ribbon Sweep)
  const mlLine1Split = SplitText.create(".svc-ml-line-1", {
    type: "chars",
  });
  const mlLine2Split = SplitText.create(".svc-ml-line-2", {
    type: "chars",
  });
  splits.push(mlLine1Split, mlLine2Split);

  const mlEntrance = gsap.timeline({
    scrollTrigger: makeTrigger(".panel-ml"),
  });

  mlEntrance
    .fromTo(
      mlLine1Split.chars,
      {
        y: isDesktopStage ? 80 : 40,
        scale: 0.65,
        rotationX: -85,
        autoAlpha: 0,
      },
      {
        y: 0,
        scale: 1,
        rotationX: 0,
        autoAlpha: 1,
        duration: 1.0,
        ease: "back.out(1.6)",
        stagger: { each: 0.042, from: "random" },
      },
      0,
    )
    .from(
      mlLine2Split.chars,
      {
        yPercent: 90,
        skewX: -14,
        rotationY: 60,
        autoAlpha: 0,
        duration: 0.95,
        ease: "power4.out",
        stagger: { each: 0.03, from: "end" },
      },
      0.18,
    );
  addPanelExtras(mlEntrance, ".panel-ml", 0.45);
}
