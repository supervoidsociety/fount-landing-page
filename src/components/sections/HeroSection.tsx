import { STUDIO } from "../../data/studio";

export function HeroSection() {
  return (
    <section className="hero-stage perspective-stage relative w-full min-h-[100svh] flex flex-col justify-between gap-8 px-5 sm:px-10 lg:px-[6vw] py-[clamp(2.5rem,7svh,5.5rem)] overflow-x-clip">
      <div className="hero-zoom-plane relative z-10 will-change-transform">
        <h1 className="hero-first split-kinetic whitespace-nowrap font-grotesk font-bold uppercase tracking-[-0.06em] leading-[0.86] text-[clamp(3.1rem,min(15.5vw,21svh),16rem)] text-ink">
          {STUDIO.brandFirst}
          <span className="sr-only"> {STUDIO.brandSecond}</span>
        </h1>
      </div>

      <div className="hero-opening-wrap relative z-10 my-2 sm:my-0 lg:ml-[30vw] max-w-xl will-change-transform">
        <p className="hero-opening font-grotesk font-normal text-[clamp(1rem,1.4vw,1.3rem)] leading-[1.6] text-ink-body">
          An <span className="figma-hl figma-hl-purple font-medium">independent engineering studio</span>. We build websites, Android apps, managed hosting, security audits,
          connected hardware, and machine learning systems.
        </p>
      </div>

      <div className="hero-second-wrap relative z-10 self-end text-right will-change-transform">
        <p
          aria-label="Software"
          className="hero-second split-kinetic italic-safe whitespace-nowrap font-serif italic font-normal tracking-[-0.03em] leading-[0.88] text-[clamp(3.3rem,min(14.5vw,19svh),15rem)] text-ink"
        >
          {STUDIO.brandSecond}
        </p>
      </div>
    </section>
  );
}
