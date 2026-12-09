import { SERVICES_CONTENT } from "../../data/services";
import { ArtworkAttribution } from "./ArtworkAttribution";

export function ServicesSection() {
  return (
    <div className="horizontal-pin-wrap relative w-full overflow-hidden">
      <div className="horizontal-track flex flex-col md:flex-row md:flex-nowrap md:w-[600vw] will-change-transform">
        {/* PANEL 1: WEB DEVELOPMENT */}
        <section className="service-panel panel-web perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[14vh] md:py-0 overflow-hidden bg-canvas">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-10">
            <div className="md:col-span-7">
              <h2 aria-label="Web Development" className="svc-web-weight font-condensed font-black uppercase tracking-[-0.01em] leading-[0.84] text-ink">
                <span className="svc-web-split split-kinetic block text-[clamp(4.4rem,16vw,17rem)]">{SERVICES_CONTENT.web.line1}</span>
                <span className="svc-web-split split-kinetic block text-[clamp(3.6rem,13vw,14rem)]">{SERVICES_CONTENT.web.line2}</span>
              </h2>

              <p className="panel-body mt-7 sm:mt-9 max-w-xl font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-ink-body">
                Custom company websites, web applications, and e-commerce systems built <span className="figma-hl figma-hl-blue font-medium">from scratch for speed</span> and
                long-term maintainability.
              </p>
            </div>

            <figure className="md:col-span-5 m-0">
              <div className="panel-photo-frame frame-arch w-full aspect-[4/3] overflow-hidden bg-[#F3F3F3]">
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
        <section className="service-panel panel-android relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[14vh] md:py-0 overflow-hidden bg-canvas">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-end gap-8 md:gap-10">
            <div className="md:col-span-7">
              <h2 className="leading-[0.84] text-ink">
                <span className="svc-android-split split-kinetic block font-grotesk font-bold tracking-[-0.055em] text-[clamp(3.6rem,13vw,14rem)]">
                  {SERVICES_CONTENT.android.line1}
                </span>
                <span className="svc-android-split split-kinetic block pl-8 sm:pl-14 md:pl-[10vw] font-serif italic font-normal tracking-[-0.03em] text-[clamp(4.2rem,15vw,16rem)]">
                  {SERVICES_CONTENT.android.line2}
                </span>
              </h2>
            </div>

            <div className="md:col-span-5 flex flex-col gap-6">
              <figure className="w-full md:w-[82%] md:ml-auto m-0">
                <div className="panel-photo-frame frame-stele w-full aspect-[4/3] overflow-hidden bg-[#F3F3F3]">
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

              <p className="panel-body max-w-md md:ml-auto font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-ink-body">
                Native Kotlin mobile applications designed for <span className="figma-hl figma-hl-green font-medium">everyday reliability</span>, offline resilience, and smooth
                performance from build to Play Store launch.
              </p>
            </div>
          </div>
        </section>

        {/* PANEL 3: MANAGED HOSTING */}
        <section className="service-panel panel-hosting perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center items-center text-center px-6 sm:px-10 md:px-[7vw] py-[16vh] md:py-0 overflow-hidden bg-canvas">
          <div className="relative z-10 w-full max-w-4xl flex flex-col items-center">
            <h2 className="svc-hosting-weight font-condensed font-black uppercase tracking-[-0.01em] leading-[0.82] text-[clamp(4rem,15vw,15.5rem)] text-ink">
              <span className="svc-hosting-split split-kinetic block">{SERVICES_CONTENT.hosting.line1}</span>
              <span className="svc-hosting-split split-kinetic block">{SERVICES_CONTENT.hosting.line2}</span>
            </h2>

            <figure className="mt-6 sm:mt-8 w-full max-w-2xl m-0">
              <div className="panel-photo-frame frame-frieze w-full aspect-[21/9] overflow-hidden bg-[#F3F3F3]">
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

            <p className="panel-body mx-auto mt-6 sm:mt-8 max-w-xl font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-ink-body">
              Dedicated cloud and bare-metal servers monitored <span className="figma-hl figma-hl-yellow whitespace-nowrap font-medium">around the clock</span>, with automated
              backups, SSL, deployments, and uptime handled for you.
            </p>
          </div>
        </section>

        {/* PANEL 4: PENETRATION TESTING (FULL BLACK INK SPILL) */}
        <section className="service-panel panel-pentest relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] md:py-0 overflow-hidden bg-ink text-canvas">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-10">
            <div className="md:col-span-7">
              <h2 className="font-mono font-semibold tracking-[-0.045em] leading-[0.96] text-[clamp(2.2rem,7.8vw,8.4rem)] text-canvas">
                <span className="svc-pentest-line-1 block">{SERVICES_CONTENT.pentest.line1}</span>
                <span className="svc-pentest-line-2 block">{SERVICES_CONTENT.pentest.line2}</span>
              </h2>

              <p className="panel-body mt-7 sm:mt-9 max-w-xl font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-[#D4D4D4]">
                Real-world security audits across your web apps, APIs, and servers to find and fix vulnerabilities{" "}
                <span className="figma-hl figma-hl-coral font-medium">before anyone else exploits them</span>.
              </p>
            </div>

            <figure className="md:col-span-5 flex flex-col items-center m-0">
              <div className="panel-photo-frame frame-oculus w-full max-w-[340px] sm:max-w-[380px] aspect-square overflow-hidden bg-[#141414]">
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
        <section className="service-panel panel-iot perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] md:py-0 overflow-hidden bg-canvas">
          <div className="relative z-10">
            <h2 aria-label="Internet of Things" className="font-serif font-normal tracking-[-0.03em] leading-[0.84] text-[clamp(3.6rem,13vw,14rem)] text-ink">
              <span className="svc-iot-split split-kinetic block">{SERVICES_CONTENT.iot.line1}</span>
              <span className="sr-only"> {SERVICES_CONTENT.iot.line2}</span>
            </h2>

            <div className="my-6 sm:my-8 grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-10">
              <figure className="md:col-span-5 m-0">
                <div className="panel-photo-frame frame-plate w-full aspect-[16/9] overflow-hidden bg-[#F3F3F3]">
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

              <div className="md:col-span-7">
                <p className="panel-body max-w-xl font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-ink-body">
                  Embedded firmware, industrial sensors, and live cloud dashboards that connect <span className="figma-hl figma-hl-purple font-medium">physical hardware</span>{" "}
                  directly to your operations.
                </p>
              </div>
            </div>

            <p aria-hidden="true" className="font-serif italic font-normal tracking-[-0.03em] leading-[0.84] text-[clamp(3.8rem,13.5vw,14.5rem)] text-ink text-right">
              <span className="svc-iot-split split-kinetic inline-block">{SERVICES_CONTENT.iot.line2}</span>
            </p>
          </div>
        </section>

        {/* PANEL 6: MACHINE LEARNING */}
        <section className="service-panel panel-ml perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] md:py-0 overflow-hidden bg-canvas">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-12">
            <figure className="md:col-span-5 order-2 md:order-1 flex flex-col items-center md:items-start m-0">
              <div className="panel-photo-frame frame-pediment w-full max-w-[300px] sm:max-w-[340px] md:max-w-[360px] aspect-[3/4] overflow-hidden bg-[#F3F3F3]">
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

            <div className="md:col-span-7 order-1 md:order-2 md:text-right flex flex-col md:items-end">
              <h2 aria-label="Machine Learning" className="leading-[0.84] text-ink">
                <span className="svc-ml-line-1 split-kinetic block font-mono font-semibold uppercase tracking-[-0.04em] text-[clamp(2.8rem,9.5vw,10.2rem)]">
                  {SERVICES_CONTENT.ml.line1}
                </span>
                <span className="svc-ml-line-2 split-kinetic block font-serif italic font-normal tracking-[-0.03em] text-[clamp(4.4rem,15vw,16rem)]">
                  {SERVICES_CONTENT.ml.line2}
                </span>
              </h2>

              <p className="panel-body mt-7 sm:mt-9 max-w-xl font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-ink-body">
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
