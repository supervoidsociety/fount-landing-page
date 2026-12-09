import { useEffect, useRef, useState } from "react";
import { FAQ_CONTENT, FAQ_SECTION } from "../../data/faq";
import { STUDIO } from "../../data/studio";
import { gsap, ScrollTrigger } from "../../lib/gsap";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_CONTENT[0]?.id ?? null);
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      FAQ_CONTENT.forEach((item) => {
        const panel = panelRefs.current[item.id];
        if (!panel) return;
        const isOpen = item.id === openId;
        gsap.set(panel, {
          height: isOpen ? "auto" : 0,
          autoAlpha: isOpen ? 1 : 0,
        });
      });
      return;
    }

    FAQ_CONTENT.forEach((item) => {
      const panel = panelRefs.current[item.id];
      if (!panel) return;
      const isOpen = item.id === openId;

      gsap.killTweensOf(panel);

      if (prefersReducedMotion) {
        gsap.set(panel, {
          height: isOpen ? "auto" : 0,
          autoAlpha: isOpen ? 1 : 0,
        });
        ScrollTrigger.refresh();
        return;
      }

      if (isOpen) {
        gsap.to(panel, {
          height: "auto",
          autoAlpha: 1,
          duration: 0.45,
          ease: "power3.out",
          onComplete: () => ScrollTrigger.refresh(),
        });
      } else {
        gsap.to(panel, {
          height: 0,
          autoAlpha: 0,
          duration: 0.35,
          ease: "power2.inOut",
          onComplete: () => ScrollTrigger.refresh(),
        });
      }
    });
  }, [openId]);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="faq-stage perspective-stage relative w-full px-5 sm:px-10 lg:px-[6vw] pt-[clamp(4.5rem,12svh,9rem)] pb-[clamp(4.5rem,12svh,9rem)] overflow-x-clip bg-canvas text-ink"
    >
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Sticky Editorial Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-[12svh] lg:self-start min-w-0">
          <h2 aria-label={`${FAQ_SECTION.titleFirst} ${FAQ_SECTION.titleSecond}`} className="leading-[0.86] text-ink">
            <span className="faq-title-split split-kinetic block font-grotesk font-bold uppercase tracking-[-0.04em] text-[clamp(1.45rem,2.6vw,2.5rem)]">
              {FAQ_SECTION.titleFirst}
            </span>
            <span className="faq-title-split split-kinetic italic-safe block font-serif italic font-normal tracking-[-0.03em] text-[clamp(3.2rem,7.5vw,8.2rem)]">
              {FAQ_SECTION.titleSecond}
            </span>
          </h2>

          <p className="faq-intro mt-6 sm:mt-8 max-w-md font-grotesk font-normal text-[clamp(1rem,1.25vw,1.18rem)] leading-[1.65] text-ink-body">
            {FAQ_SECTION.introPrefix} <span className="faq-header-hl figma-hl figma-hl-blue font-medium">{FAQ_SECTION.introHighlight}</span>
            {FAQ_SECTION.introSuffix}
          </p>

          <div className="faq-contact-nudge mt-8 sm:mt-10 pt-6 border-t border-black/12 max-w-sm">
            <p className="font-grotesk text-sm text-ink-quiet">{FAQ_SECTION.contactNote}</p>
            <a
              href={STUDIO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="faq-link mt-1.5 inline-flex items-center gap-2 font-mono text-sm sm:text-base font-medium text-ink border-b border-black/25 pb-0.5 transition-colors duration-300 hover:text-figma-green hover:border-current"
            >
              <span>{FAQ_SECTION.contactLinkLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Interactive GSAP Accordion */}
        <div className="lg:col-span-7 flex flex-col border-b border-black/15">
          {FAQ_CONTENT.map((item, idx) => {
            const isOpen = openId === item.id;
            const indexLabel = String(idx + 1).padStart(2, "0");
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="faq-item relative">
                <div aria-hidden="true" className="faq-rule absolute top-0 left-0 h-px w-full origin-left bg-black/15" />

                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="faq-trigger group w-full py-7 sm:py-8 flex items-start justify-between gap-5 text-left cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4 sm:gap-6 pr-2">
                      <span
                        className={`font-mono text-xs sm:text-sm font-medium shrink-0 transition-all duration-300 ${
                          isOpen ? `figma-hl ${item.highlightClass}` : "text-ink-quiet group-hover:text-ink"
                        }`}
                      >
                        {indexLabel}
                      </span>
                      <span className="font-grotesk font-medium tracking-[-0.02em] text-[clamp(1.12rem,1.75vw,1.5rem)] leading-[1.32] text-ink transition-transform duration-300 ease-out group-hover:translate-x-1">
                        {item.question}
                      </span>
                    </span>

                    <span aria-hidden="true" className="mt-1.5 relative w-5 h-5 shrink-0 flex items-center justify-center text-ink">
                      <span className="block w-full h-[1.5px] bg-current transition-transform duration-300 ease-out" />
                      <span
                        className={`absolute block w-[1.5px] h-full bg-current transition-transform duration-300 ease-out ${
                          isOpen ? "scale-y-0 rotate-90" : "scale-y-100 rotate-0"
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  ref={(el) => {
                    panelRefs.current[item.id] = el;
                  }}
                  className="overflow-hidden will-change-[height,opacity]"
                >
                  <div className="pb-8 pl-9 sm:pl-12 pr-4 sm:pr-10">
                    <p className="font-grotesk font-normal text-[clamp(0.98rem,1.15vw,1.1rem)] leading-[1.72] text-ink-body max-w-2xl">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
