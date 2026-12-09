import { STUDIO } from "../../data/studio";

export function WhatsAppSection() {
  return (
    <section className="wa-stage relative w-full min-h-[70svh] sm:min-h-[85svh] border-t border-black/10 flex flex-col justify-center px-5 sm:px-10 lg:px-[6vw] py-[clamp(4.5rem,12svh,9rem)] overflow-x-clip bg-canvas">
      <div className="relative z-10 max-w-full">
        <p className="wa-prompt font-grotesk font-normal text-[clamp(1rem,1.4vw,1.3rem)] text-ink-quiet mb-4 sm:mb-6">
          Start a conversation on <span className="figma-hl figma-hl-green whitespace-nowrap font-medium">WhatsApp</span>.
        </p>

        <a href={STUDIO.whatsappHref} target="_blank" rel="noopener noreferrer" className="whatsapp-link group inline-block max-w-full py-2">
          <span className="wa-number block whitespace-nowrap font-mono font-semibold tracking-[-0.04em] leading-none text-[clamp(1.2rem,5.4vw,6.2rem)] text-ink transition-colors duration-300 group-hover:text-figma-green">
            {STUDIO.phoneDisplay}
          </span>
        </a>
      </div>
    </section>
  );
}
