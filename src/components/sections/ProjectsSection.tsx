import { useEffect, useState } from "react";
import { PROJECTS_CONTENT, PROJECTS_SECTION, type ProjectItem } from "../../data/projects";

function GitHubIcon({ className = "w-4 h-4 shrink-0" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function ProjectLinks({ project }: { project: ProjectItem }) {
  if (!project.liveUrl && !project.githubUrl) return null;

  return (
    <div className="project-link-wrap flex flex-wrap items-center gap-3 pt-1">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-action-link inline-flex items-center gap-2 border border-white/25 bg-white/6 px-3.5 py-1.5 font-mono text-xs sm:text-[13px] text-canvas transition-colors duration-200 hover:bg-canvas hover:text-ink"
        >
          <span className="project-link-label" data-label="Visit Live">
            Visit Live
          </span>
          <span aria-hidden="true">↗</span>
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-action-link inline-flex items-center gap-2 border border-white/20 px-3.5 py-1.5 font-mono text-xs sm:text-[13px] text-white/90 transition-colors duration-200 hover:border-white hover:bg-white/10 hover:text-canvas"
        >
          <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
          <span className="project-link-label" data-label="GitHub">
            GitHub
          </span>
          <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

// Asymmetric editorial column spans for items 2..13 (12 items = 6 balanced rows)
const GRID_SPAN_PATTERN: readonly string[] = [
  "md:col-span-7", // 2: BUMDES Hanura
  "md:col-span-5", // 3: PBB Fajar Baru
  "md:col-span-5", // 4: Datang.in
  "md:col-span-7", // 5: Think Twice (portrait mobile feature)
  "md:col-span-6", // 6: Koperasi Kapitalis
  "md:col-span-6", // 7: CTF Platform
  "md:col-span-7", // 8: Infinite Wiki
  "md:col-span-5", // 9: Infinite Quiz
  "md:col-span-5", // 10: Grid Puzzle
  "md:col-span-7", // 11: Calendar
  "md:col-span-6", // 12: File Manager
  "md:col-span-6", // 13: WASS
];

export function ProjectsSection() {
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxProject]);

  const [leadProject, ...restProjects] = PROJECTS_CONTENT;

  return (
    <section
      id="projects"
      className="projects-stage perspective-stage relative w-full px-5 sm:px-10 lg:px-[6vw] pt-[clamp(4.5rem,12svh,9rem)] pb-[clamp(4.5rem,12svh,9rem)] overflow-x-clip bg-ink text-canvas"
    >
      <div className="relative z-10 w-full">
        {/* Section Header */}
        <div className="projects-header grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-10 mb-12 sm:mb-18">
          <div className="lg:col-span-7 min-w-0">
            <h2 aria-label={`${PROJECTS_SECTION.titleFirst} ${PROJECTS_SECTION.titleSecond}`} className="leading-[0.84] text-canvas">
              <span className="projects-title-first split-kinetic block font-grotesk font-bold uppercase tracking-[-0.04em] text-[clamp(1.45rem,3vw,2.85rem)] text-canvas/85 mb-2">
                {PROJECTS_SECTION.titleFirst}
              </span>
              <span className="projects-title-weight projects-title-second split-kinetic block font-condensed font-black uppercase tracking-[-0.01em] text-[clamp(3.6rem,11vw,12.5rem)] will-change-transform">
                {PROJECTS_SECTION.titleSecond}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-3 lg:flex lg:justify-end">
            <p className="projects-intro max-w-md lg:text-right font-grotesk font-normal text-[clamp(1rem,1.3vw,1.22rem)] leading-[1.65] text-[#D4D4D4]">
              {PROJECTS_SECTION.introPrefix} <span className="projects-header-hl figma-hl figma-hl-coral font-medium">{PROJECTS_SECTION.introHighlight}</span>
              {PROJECTS_SECTION.introSuffix}
            </p>
          </div>
        </div>

        {/* Lead Featured Project (Full-Width Horizontal Spread) */}
        {leadProject && (
          <article className="project-card project-lead perspective-stage relative mb-16 sm:mb-24 pt-8 sm:pt-10">
            <div aria-hidden="true" className="project-hairline absolute top-0 left-0 h-px w-full origin-left bg-white/15" />
            <div aria-hidden="true" className={`project-accent-bar absolute top-0 left-0 h-[2px] w-28 sm:w-44 origin-left ${leadProject.accentBgClass}`} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setLightboxProject(leadProject)}
                  aria-label={`Inspect ${leadProject.name} screenshot`}
                  className="project-media-mask project-row-btn block w-full border border-white/15 bg-[#090909] p-2.5 sm:p-3.5 overflow-hidden cursor-zoom-in text-left will-change-transform"
                >
                  <img
                    src={leadProject.image}
                    alt={leadProject.imageAlt}
                    loading="eager"
                    decoding="async"
                    className="project-media-img w-full h-auto aspect-[21/10] object-contain bg-black will-change-transform"
                  />
                </button>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4">
                <h3 className="project-title-split split-kinetic font-grotesk font-bold tracking-[-0.04em] leading-[0.98] text-[clamp(2rem,4vw,3.5rem)] text-canvas">
                  {leadProject.name}
                </h3>

                <p className="project-desc-split font-grotesk font-normal text-[clamp(1rem,1.25vw,1.16rem)] leading-[1.68] text-[#CFCFCF] max-w-lg">{leadProject.description}</p>

                <ProjectLinks project={leadProject} />
              </div>
            </div>
          </article>
        )}

        {/* Asymmetric 12-Column Editorial Monograph Grid (All 12 remaining projects visible) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 lg:gap-x-10 gap-y-16 sm:gap-y-24">
          {restProjects.map((project, idx) => {
            const spanClass = GRID_SPAN_PATTERN[idx] ?? "md:col-span-6";
            const isPortrait = project.orientation === "portrait";
            const isRightCol = idx % 2 === 1;

            return (
              <article
                key={project.id}
                data-col={isRightCol ? "right" : "left"}
                data-orientation={project.orientation}
                className={`project-card perspective-stage relative pt-7 flex flex-col will-change-transform ${spanClass}`}
              >
                <div aria-hidden="true" className={`project-hairline absolute top-0 left-0 h-px w-full bg-white/15 ${isRightCol ? "origin-right" : "origin-left"}`} />
                <div
                  aria-hidden="true"
                  className={`project-accent-bar absolute top-0 h-[2px] w-20 sm:w-28 ${isRightCol ? "right-0 origin-right" : "left-0 origin-left"} ${project.accentBgClass}`}
                />

                {isPortrait ? (
                  /* Dedicated Portrait Showcase (Think Twice — 780x1800) */
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center flex-1">
                    <div className="project-phone-stage perspective-stage sm:col-span-6 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setLightboxProject(project)}
                        aria-label={`Inspect ${project.name} screenshot`}
                        className="project-phone-bezel project-row-btn block w-[170px] sm:w-[195px] aspect-[780/1800] rounded-[1.6rem] border border-white/25 bg-[#070707] p-1.5 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85)] cursor-zoom-in will-change-transform"
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="project-media-img w-full h-full object-contain rounded-[1.2rem] will-change-transform"
                        />
                      </button>
                    </div>

                    <div className="sm:col-span-6 flex flex-col gap-3.5">
                      <h3 className="project-title-split split-kinetic font-grotesk font-bold tracking-[-0.035em] leading-[1.05] text-[clamp(1.6rem,2.7vw,2.45rem)] text-canvas">
                        {project.name}
                      </h3>

                      <p className="project-desc-split font-grotesk font-normal text-sm sm:text-[0.98rem] leading-[1.68] text-[#CCCCCC]">{project.description}</p>

                      <ProjectLinks project={project} />
                    </div>
                  </div>
                ) : (
                  /* Landscape Project Showcase */
                  <div className="flex flex-col flex-1 gap-5">
                    <button
                      type="button"
                      onClick={() => setLightboxProject(project)}
                      aria-label={`Inspect ${project.name} screenshot`}
                      className="project-media-mask project-row-btn block w-full border border-white/15 bg-[#090909] p-2 sm:p-2.5 overflow-hidden cursor-zoom-in text-left will-change-transform"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="project-media-img w-full h-auto aspect-[16/9] object-contain bg-black will-change-transform"
                      />
                    </button>

                    <div className="flex flex-col gap-2.5">
                      <h3 className="project-title-split split-kinetic font-grotesk font-bold tracking-[-0.03em] leading-[1.1] text-[clamp(1.35rem,2.1vw,1.95rem)] text-canvas">
                        {project.name}
                      </h3>

                      <p className="project-desc-split font-grotesk font-normal text-sm sm:text-[0.96rem] leading-[1.65] text-[#C8C8C8] max-w-xl">{project.description}</p>

                      <ProjectLinks project={project} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Click-to-Inspect Lightbox (Triggered only on click, never hover) */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.name}
          onClick={() => setLightboxProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-xs"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-w-6xl w-full max-h-[92svh] overflow-y-auto flex flex-col gap-4 border border-white/20 bg-[#080808] p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3">
              <h3 className="font-grotesk font-semibold text-lg sm:text-xl text-canvas">{lightboxProject.name}</h3>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                className="project-action-link border border-white/25 px-3 py-1 font-mono text-xs text-canvas cursor-pointer hover:bg-canvas hover:text-ink"
              >
                Close ✕
              </button>
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden bg-black p-2">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.imageAlt}
                className={
                  lightboxProject.orientation === "portrait"
                    ? "max-h-[72vh] w-auto object-contain rounded-[1.25rem] border border-white/20"
                    : "max-h-[72vh] max-w-full w-auto object-contain"
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="font-grotesk text-sm text-[#CFCFCF] max-w-2xl">{lightboxProject.description}</p>
              <ProjectLinks project={lightboxProject} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
