import type { ServiceContentItem } from "../../data/services";

interface ArtworkAttributionProps {
  item: ServiceContentItem;
  dark?: boolean;
  align?: "left" | "center" | "right";
}

export function ArtworkAttribution({ item, dark = false, align = "left" }: ArtworkAttributionProps) {
  const alignClass = align === "center" ? "text-center" : align === "right" ? "md:text-right" : "text-left";

  return (
    <figcaption className={`panel-photo-caption mt-2.5 text-[11px] sm:text-xs leading-snug ${alignClass} ${dark ? "text-[#A3A3A3]" : "text-ink-quiet"}`}>
      <a
        href={item.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`font-serif italic text-[0.84rem] sm:text-[0.88rem] underline-offset-2 hover:underline ${dark ? "text-[#E5E5E5]" : "text-ink-body"}`}
      >
        {item.artworkTitle}
      </a>{" "}
      <span>
        ({item.artworkYear}), {item.artworkCredit},{" "}
      </span>
      {item.licenseUrl ? (
        <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-current/40 underline-offset-2 hover:decoration-current">
          {item.licenseLabel}
        </a>
      ) : (
        <span>{item.licenseLabel}</span>
      )}
    </figcaption>
  );
}
