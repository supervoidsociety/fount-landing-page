import { FOUNDERS_CONTENT, FOUNDERS_SECTION } from "../../data/founders";

export function FoundersSection() {
  return (
    <section className="founders-stage perspective-stage relative w-full border-t border-black/10 px-5 sm:px-10 lg:px-[6vw] pt-[clamp(4.5rem,12svh,9rem)] pb-[clamp(4rem,10svh,7rem)] overflow-x-clip bg-canvas">
      <div className="relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-10 mb-12 sm:mb-18">
          <div className="lg:col-span-7 min-w-0">
            <h2 aria-label={`${FOUNDERS_SECTION.titleFirst} ${FOUNDERS_SECTION.titleSecond}`} className="leading-[0.86] text-ink">
              <span className="founders-title-split split-kinetic block font-grotesk font-bold uppercase tracking-[-0.04em] text-[clamp(1.5rem,3.2vw,3.1rem)]">
                {FOUNDERS_SECTION.titleFirst}
              </span>
              <span className="founders-title-split split-kinetic italic-safe block font-serif italic font-normal tracking-[-0.03em] text-[clamp(3.2rem,9.5vw,10rem)]">
                {FOUNDERS_SECTION.titleSecond}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-3 lg:flex lg:justify-end">
            <p className="founders-intro max-w-md lg:text-right font-grotesk font-normal text-[clamp(1rem,1.3vw,1.22rem)] leading-[1.65] text-ink-body">
              Two engineers behind the craft, <span className="founders-header-hl figma-hl figma-hl-yellow font-medium">building software that lasts</span>.
            </p>
          </div>
        </div>

        <div className="flex flex-col">
          {FOUNDERS_CONTENT.map((founder, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article key={founder.id} className="founder-row group relative py-12 sm:py-18 lg:py-22">
                <div aria-hidden="true" className={`founder-rule absolute top-0 left-0 h-px w-full bg-black/15 ${isReversed ? "origin-right" : "origin-left"}`} />

                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
                  <div className={`lg:col-span-8 min-w-0 flex flex-col ${isReversed ? "lg:order-2 lg:items-end lg:text-right" : "lg:order-1 lg:items-start lg:text-left"}`}>
                    <h3 aria-label={founder.name} className="leading-[0.88] text-ink max-w-full">
                      <span className="founder-name-split split-kinetic block font-grotesk font-bold tracking-[-0.05em] text-[clamp(2rem,5.2vw,5.5rem)]">
                        {founder.firstName}
                      </span>
                      <span
                        className={`founder-name-split split-kinetic italic-safe block font-serif italic font-normal tracking-[-0.03em] text-[clamp(2.15rem,5.8vw,6.4rem)] transition-transform duration-500 ease-out ${
                          isReversed ? "lg:pr-8 lg:group-hover:-translate-x-2" : "sm:pl-6 lg:pl-10 group-hover:translate-x-2"
                        }`}
                      >
                        {founder.lastName}
                      </span>
                    </h3>

                    <div className={`mt-7 sm:mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 ${isReversed ? "lg:justify-end" : "justify-start"}`}>
                      <span className={`founder-meta founder-role-hl figma-hl ${founder.highlightClass} font-grotesk font-medium text-sm sm:text-base`}>{founder.role}</span>

                      <a
                        href={founder.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`founder-meta founder-github-link group/link inline-flex items-center gap-2.5 border-b border-black/25 pb-1 font-mono text-base sm:text-xl font-medium text-ink transition-colors duration-300 hover:border-current ${founder.accentHoverClass}`}
                      >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
                          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                        </svg>
                        <span className="founder-github-handle" data-handle={founder.githubHandle}>
                          {founder.githubHandle}
                        </span>
                        <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">
                          ↗
                        </span>
                      </a>
                    </div>
                  </div>

                  <figure
                    className={`founder-tilt-stage m-0 lg:col-span-4 w-full max-w-[340px] sm:max-w-[360px] ${
                      isReversed ? "lg:order-1 lg:justify-self-start" : "lg:order-2 lg:justify-self-end"
                    }`}
                  >
                    <div className={`founder-card-tilt will-change-transform ${founder.frameClass === "frame-stele" ? "founder-stele-ring" : ""}`}>
                      <div className="founder-photo-mask w-full will-change-transform">
                        <div className={`${founder.frameClass} w-full aspect-square overflow-hidden bg-[#F3F3F3]`}>
                          <div className="founder-photo-parallax w-full h-full will-change-transform">
                            <img
                              src={founder.avatarUrl}
                              alt={`${founder.name}, ${founder.role} at Fount Software`}
                              loading="lazy"
                              decoding="async"
                              className="founder-avatar-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </figure>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
