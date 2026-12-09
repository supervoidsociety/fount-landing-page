import { SERVICES_CONTENT } from "../../data/services";
import { ArtworkAttribution } from "./ArtworkAttribution";

export function ServicesSection() {
  return (
    <div className="horizontal-pin-wrap relative w-full overflow-x-clip">
      <div className="horizontal-track services-track will-change-transform">
        {/* PANEL 1: WEB DEVELOPMENT */}
        <section className="service-panel panel-web perspective-stage relative shrink-0 flex flex-col justify-center px-5 sm:px-10 lg:px-[6vw] overflow-x-clip bg-canvas">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
            <div className="lg:col-span-7 min-w-0">
              <h2 aria-label="Web Development" className="svc-web-weight font-condensed font-black uppercase tracking-[-0.01em] leading-[0.86] text-ink">
                <span className="svc-web-split split-kinetic block text-[clamp(3.2rem,min(11vw,15svh),12rem)]">{SERVICES_CONTENT.web.line1}</span>
                <span className="svc-web-split split-kinetic block text-[clamp(2.6rem,min(8.8vw,12svh),9.5rem)]">{SERVICES_CONTENT.web.line2}</span>
              </h2>

              <p className="panel-body mt-5 sm:mt-7 max-w-xl font-grotesk font-normal text-[clamp(0.98rem,1.25vw,1.18rem)] leading-[1.65] text-ink-body">
                Custom company websites, web applications, and e-commerce systems built <span className="figma-hl figma-hl-blue font-medium">from scratch for speed</span> and
                long-term maintainability.
              </p>
            </div>

            <figure className="lg:col-span-5 m-0">
              <div className="panel-photo-frame frame-arch w-full max-h-[48svh] aspect-[4/3] overflow-hidden bg-[#F3F3F3]">
                <img
                  src={SERVICES_CONTENT.web.image}
                  alt={SERVICES_CONTENT.web.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="panel-photo-img classical-img w-full h-full object-cover object-[50%_26%] will-change-transform"
                />
              </div>
              <ArtworkAttribution item={SERVICES_CONTENT.web} />
            </figure>
          </div>
        </section>

        {/* PANEL 2: ANDROID APP */}
        <section className="service-panel panel-android relative shrink-0 flex flex-col justify-center px-5 sm:px-10 lg:px-[6vw] overflow-x-clip bg-canvas">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center lg:items-end gap-8 lg:gap-10">
            <div className="lg:col-span-7 min-w-0">
              <h2 className="leading-[0.86] text-ink">
                <span className="svc-android-split split-kinetic block font-grotesk font-bold tracking-[-0.055em] text-[clamp(3rem,min(9.5vw,13.5svh),10.5rem)]">
                  {SERVICES_CONTENT.android.line1}
                </span>
                <span className="svc-android-split split-kinetic italic-safe block pl-6 sm:pl-12 lg:pl-[6vw] font-serif italic font-normal tracking-[-0.03em] text-[clamp(3.4rem,min(11vw,15svh),12rem)]">
                  {SERVICES_CONTENT.android.line2}
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <figure className="w-full lg:w-[85%] lg:ml-auto m-0">
                <div className="panel-photo-frame frame-stele w-full max-h-[42svh] aspect-[4/3] overflow-hidden bg-[#F3F3F3]">
                  <img
                    src={SERVICES_CONTENT.android.image}
                    alt={SERVICES_CONTENT.android.imageAlt}
                    loading="eager"
                    decoding="async"
                    className="panel-photo-img classical-img w-full h-full object-cover object-[50%_18%] will-change-transform"
                  />
                </div>
                <ArtworkAttribution item={SERVICES_CONTENT.android} align="right" />
              </figure>

              <p className="panel-body max-w-md lg:ml-auto font-grotesk font-normal text-[clamp(0.98rem,1.25vw,1.18rem)] leading-[1.65] text-ink-body">
                Native Kotlin mobile applications designed for <span className="figma-hl figma-hl-green font-medium">everyday reliability</span>, offline resilience, and smooth
                performance from build to Play Store launch.
              </p>
            </div>
          </div>
        </section>

        {/* PANEL 3: MANAGED HOSTING */}
        <section className="service-panel panel-hosting perspective-stage relative shrink-0 flex flex-col justify-center items-center text-center px-5 sm:px-10 lg:px-[6vw] overflow-x-clip bg-canvas">
          <div className="relative z-10 w-full max-w-4xl flex flex-col items-center">
            <h2 className="svc-hosting-weight font-condensed font-black uppercase tracking-[-0.01em] leading-[0.84] text-[clamp(3rem,min(10vw,12.5svh),11rem)] text-ink">
              <span className="svc-hosting-split split-kinetic block">{SERVICES_CONTENT.hosting.line1}</span>
              <span className="svc-hosting-split split-kinetic block">{SERVICES_CONTENT.hosting.line2}</span>
            </h2>

            <figure className="mt-4 sm:mt-6 w-full max-w-xl m-0">
              <div className="panel-photo-frame frame-frieze w-full max-h-[24svh] aspect-[21/9] overflow-hidden bg-[#F3F3F3]">
                <img
                  src={SERVICES_CONTENT.hosting.image}
                  alt={SERVICES_CONTENT.hosting.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="panel-photo-img classical-img w-full h-full object-cover object-[50%_34%] will-change-transform"
                />
              </div>
              <ArtworkAttribution item={SERVICES_CONTENT.hosting} align="center" />
            </figure>

            <p className="panel-body mx-auto mt-4 sm:mt-6 max-w-xl font-grotesk font-normal text-[clamp(0.98rem,1.25vw,1.18rem)] leading-[1.65] text-ink-body">
              Dedicated cloud and bare-metal servers monitored <span className="figma-hl figma-hl-yellow whitespace-nowrap font-medium">around the clock</span>, with automated
              backups, SSL, deployments, and uptime handled for you.
            </p>
          </div>
        </section>

        {/* PANEL 4: PENETRATION TESTING (FULL BLACK INK SPILL) */}
        <section className="service-panel panel-pentest relative shrink-0 flex flex-col justify-center px-5 sm:px-10 lg:px-[6vw] overflow-x-clip bg-ink text-canvas">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
            <div className="lg:col-span-7 min-w-0">
              <h2 className="font-mono font-semibold tracking-[-0.045em] leading-[0.98] text-[clamp(1.85rem,min(5.2vw,8.5svh),5.8rem)] text-canvas">
                <span className="svc-pentest-line-1 block">{SERVICES_CONTENT.pentest.line1}</span>
                <span className="svc-pentest-line-2 block">{SERVICES_CONTENT.pentest.line2}</span>
              </h2>

              <p className="panel-body mt-5 sm:mt-7 max-w-xl font-grotesk font-normal text-[clamp(0.98rem,1.25vw,1.18rem)] leading-[1.65] text-[#D4D4D4]">
                Real-world security audits across your web apps, APIs, and servers to find and fix vulnerabilities{" "}
                <span className="figma-hl figma-hl-coral font-medium">before anyone else exploits them</span>.
              </p>
            </div>

            <figure className="lg:col-span-5 flex flex-col items-center m-0">
              <div className="panel-photo-frame frame-oculus w-full max-w-[min(320px,38svh)] aspect-square overflow-hidden bg-[#141414]">
                <img
                  src={SERVICES_CONTENT.pentest.image}
                  alt={SERVICES_CONTENT.pentest.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="panel-photo-img classical-img-dark w-full h-full object-cover object-[50%_30%] will-change-transform"
                />
              </div>
              <ArtworkAttribution item={SERVICES_CONTENT.pentest} dark align="center" />
            </figure>
          </div>
        </section>

        {/* PANEL 5: INTERNET OF THINGS */}
        <section className="service-panel panel-iot perspective-stage relative shrink-0 flex flex-col justify-center px-5 sm:px-10 lg:px-[6vw] overflow-x-clip bg-canvas">
          <div className="relative z-10">
            <h2 aria-label="Internet of Things" className="font-serif font-normal tracking-[-0.03em] leading-[0.88] text-[clamp(2.7rem,min(8.8vw,11.5svh),10rem)] text-ink">
              <span className="svc-iot-split split-kinetic block">{SERVICES_CONTENT.iot.line1}</span>
              <span className="sr-only"> {SERVICES_CONTENT.iot.line2}</span>
            </h2>

            <div className="my-4 lg:my-5 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
              <figure className="lg:col-span-5 m-0">
                <div className="panel-photo-frame frame-plate w-full max-h-[28svh] aspect-[16/9] overflow-hidden bg-[#F3F3F3]">
                  <img
                    src={SERVICES_CONTENT.iot.image}
                    alt={SERVICES_CONTENT.iot.imageAlt}
                    loading="eager"
                    decoding="async"
                    className="panel-photo-img classical-img w-full h-full object-cover object-[50%_48%] will-change-transform"
                  />
                </div>
                <ArtworkAttribution item={SERVICES_CONTENT.iot} />
              </figure>

              <div className="lg:col-span-7">
                <p className="panel-body max-w-xl font-grotesk font-normal text-[clamp(0.98rem,1.25vw,1.18rem)] leading-[1.65] text-ink-body">
                  Embedded firmware, industrial sensors, and live cloud dashboards that connect <span className="figma-hl figma-hl-purple font-medium">physical hardware</span>{" "}
                  directly to your operations.
                </p>
              </div>
            </div>

            <p aria-hidden="true" className="italic-safe font-serif italic font-normal tracking-[-0.03em] leading-[0.88] text-[clamp(2.8rem,min(9vw,11.5svh),10.2rem)] text-ink text-right">
              <span className="svc-iot-split split-kinetic inline-block">{SERVICES_CONTENT.iot.line2}</span>
            </p>
          </div>
        </section>

        {/* PANEL 6: MACHINE LEARNING */}
        <section className="service-panel panel-ml perspective-stage relative shrink-0 flex flex-col justify-center px-5 sm:px-10 lg:px-[6vw] overflow-x-clip bg-canvas">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
            <figure className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-center lg:items-start m-0">
              <div className="panel-photo-frame frame-pediment w-full max-w-[min(300px,36svh)] aspect-[3/4] overflow-hidden bg-[#F3F3F3]">
                <img
                  src={SERVICES_CONTENT.ml.image}
                  alt={SERVICES_CONTENT.ml.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="panel-photo-img classical-img w-full h-full object-cover object-[50%_18%] will-change-transform"
                />
              </div>
              <ArtworkAttribution item={SERVICES_CONTENT.ml} />
            </figure>

            <div className="lg:col-span-7 order-1 lg:order-2 lg:text-right flex flex-col lg:items-end min-w-0">
              <h2 aria-label="Machine Learning" className="leading-[0.88] text-ink">
                <span className="svc-ml-line-1 split-kinetic block font-mono font-semibold uppercase tracking-[-0.04em] text-[clamp(2.1rem,min(6.2vw,9svh),6.8rem)]">
                  {SERVICES_CONTENT.ml.line1}
                </span>
                <span className="svc-ml-line-2 split-kinetic italic-safe block font-serif italic font-normal tracking-[-0.03em] text-[clamp(3.2rem,min(10.5vw,14svh),11.5rem)]">
                  {SERVICES_CONTENT.ml.line2}
                </span>
              </h2>

              <p className="panel-body mt-5 sm:mt-7 max-w-xl font-grotesk font-normal text-[clamp(0.98rem,1.25vw,1.18rem)] leading-[1.65] text-ink-body">
                Custom predictive models, computer vision, and practical AI pipelines <span className="figma-hl figma-hl-blue font-medium">trained on your data</span> and deployed
                cleanly into production.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
