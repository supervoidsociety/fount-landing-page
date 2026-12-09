import { STUDIO } from "../../data/studio";

export function HeroSection() {
  return (
    <section className="hero-stage perspective-stage relative w-full min-h-[92vh] sm:min-h-screen flex flex-col justify-between px-6 sm:px-10 md:px-[6vw] pt-[9vh] pb-[10vh] overflow-hidden">
      <div className="hero-zoom-plane relative z-10 will-change-transform">
        <h1 className="hero-first split-kinetic whitespace-nowrap font-grotesk font-bold uppercase tracking-[-0.06em] leading-[0.84] text-[clamp(3.6rem,17.5vw,19rem)] text-ink">
          {STUDIO.brandFirst}
          <span className="sr-only"> {STUDIO.brandSecond}</span>
        </h1>
      </div>

      <div className="hero-opening-wrap relative z-10 my-8 sm:my-0 md:ml-[34vw] max-w-xl will-change-transform">
        <p className="hero-opening font-grotesk font-normal text-[clamp(1.05rem,1.45vw,1.35rem)] leading-[1.6] text-ink-body">
          An <span className="figma-hl figma-hl-purple font-medium">independent engineering studio</span>. We build websites, Android apps, managed hosting, security audits,
          connected hardware, and machine learning systems.
        </p>
      </div>

      <div className="hero-second-wrap relative z-10 self-end text-right will-change-transform">
        <p
          aria-label="Software"
          className="hero-second split-kinetic whitespace-nowrap font-serif italic font-normal tracking-[-0.03em] leading-[0.84] text-[clamp(4rem,16.5vw,18rem)] text-ink"
        >
          {STUDIO.brandSecond}
        </p>
      </div>
    </section>
  );
}
