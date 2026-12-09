import { STUDIO } from "../../data/studio";

export function WhatsAppSection() {
  return (
    <section className="wa-stage relative w-full min-h-[80vh] sm:min-h-screen border-t border-black/10 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] overflow-hidden bg-canvas">
      <div className="relative z-10">
        <p className="wa-prompt font-grotesk font-normal text-[clamp(1.05rem,1.5vw,1.35rem)] text-ink-quiet mb-4 sm:mb-6">
          Start a conversation on <span className="figma-hl figma-hl-green whitespace-nowrap font-medium">WhatsApp</span>.
        </p>

        <a href={STUDIO.whatsappHref} target="_blank" rel="noopener noreferrer" className="whatsapp-link group inline-block py-2">
          <span className="wa-number block font-mono font-semibold tracking-[-0.04em] leading-none text-[clamp(1.55rem,7.2vw,7.8rem)] text-ink transition-colors duration-300 group-hover:text-figma-green">
            {STUDIO.phoneDisplay}
          </span>
        </a>
      </div>
    </section>
  );
}
