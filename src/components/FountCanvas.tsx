import { useRef } from 'react';
import {
	SERVICES_CONTENT,
	STUDIO,
	type ServiceContentItem,
} from '../data/canvasContent';
import {
	gsap,
	registerGsapPlugins,
	ScrollTrigger,
	SplitText,
	useGSAP,
} from '../lib/gsap';

registerGsapPlugins();

function ArtworkAttribution({
	item,
	dark = false,
	align = 'left',
}: {
	item: ServiceContentItem;
	dark?: boolean;
	align?: 'left' | 'center' | 'right';
}) {
	const alignClass =
		align === 'center'
			? 'text-center'
			: align === 'right'
				? 'md:text-right'
				: 'text-left';

	return (
		<figcaption
			className={`panel-photo-caption mt-2.5 text-[11px] sm:text-xs leading-snug ${alignClass} ${
				dark ? 'text-[#A3A3A3]' : 'text-ink-quiet'
			}`}
		>
			<a
				href={item.sourceUrl}
				target="_blank"
				rel="noopener noreferrer"
				className={`font-serif italic text-[0.84rem] sm:text-[0.88rem] underline-offset-2 hover:underline ${
					dark ? 'text-[#E5E5E5]' : 'text-ink-body'
				}`}
			>
				{item.artworkTitle}
			</a>{' '}
			<span>
				({item.artworkYear}), {item.artworkCredit},{' '}
			</span>
			{item.licenseUrl ? (
				<a
					href={item.licenseUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="underline decoration-current/40 underline-offset-2 hover:decoration-current"
				>
					{item.licenseLabel}
				</a>
			) : (
				<span>{item.licenseLabel}</span>
			)}
		</figcaption>
	);
}

export default function FountCanvas() {
	const containerRef = useRef<HTMLElement | null>(null);

	useGSAP(
		() => {
			let cancelled = false;
			let mm: gsap.MatchMedia | null = null;

			const initCanvasMotion = () => {
				if (cancelled || !containerRef.current) return;

				mm = gsap.matchMedia();

				mm.add(
					{
						isDesktop: '(min-width: 768px)',
						isMobile: '(max-width: 767px)',
						reduceMotion: '(prefers-reduced-motion: reduce)',
					},
					(context) => {
						const { isDesktop, reduceMotion } = context.conditions ?? {};
						const splits: SplitText[] = [];

						if (reduceMotion) return;

						const m = isDesktop ? 1 : 0.55;

						// =========================================================
						// 1. HERO — GSAP.COM-STYLE PER-LETTER MASTER LOADING TIMELINE
						// =========================================================
						const heroFirst = SplitText.create('.hero-first', {
							type: 'chars',
							ignore: '.sr-only',
						});
						const heroSecond = SplitText.create('.hero-second', {
							type: 'chars',
							mask: 'chars',
						});
						const heroOpening = SplitText.create('.hero-opening', {
							type: 'lines',
							mask: 'lines',
						});
						splits.push(heroFirst, heroSecond, heroOpening);

						const [charF, charO, charU, charN, charT] = heroFirst.chars;

						const heroMaster = gsap.timeline({
							defaults: { overwrite: 'auto' },
						});

						// Beat 1: Each letter of F-O-U-N-T enters with its own GSAP physics
						if (charF) {
							heroMaster.fromTo(
								charF,
								{ y: -190 * m, scaleX: 0.58, scaleY: 1.65, autoAlpha: 0 },
								{
									y: 0,
									scaleX: 1,
									scaleY: 1,
									autoAlpha: 1,
									duration: 1.05,
									ease: 'bounce.out',
								},
								0.05
							);
						}

						if (charO) {
							heroMaster.fromTo(
								charO,
								{
									x: -160 * m,
									rotation: -540,
									scale: 0.4,
									autoAlpha: 0,
								},
								{
									x: 0,
									rotation: 0,
									scale: 1,
									autoAlpha: 1,
									duration: 1.15,
									ease: 'back.out(1.4)',
								},
								0.15
							);
						}

						if (charU) {
							heroMaster.fromTo(
								charU,
								{
									y: 160 * m,
									rotationX: 180,
									scale: 0.7,
									autoAlpha: 0,
								},
								{
									y: 0,
									rotationX: 0,
									scale: 1,
									autoAlpha: 1,
									duration: 1.2,
									ease: 'elastic.out(1, 0.55)',
								},
								0.25
							);
						}

						if (charN) {
							heroMaster.fromTo(
								charN,
								{
									scaleX: 2.3,
									scaleY: 0.45,
									skewX: -28,
									autoAlpha: 0,
								},
								{
									scaleX: 1,
									scaleY: 1,
									skewX: 0,
									autoAlpha: 1,
									duration: 0.95,
									ease: 'expo.out',
								},
								0.35
							);
						}

						if (charT) {
							heroMaster.fromTo(
								charT,
								{
									y: -210 * m,
									rotation: 24,
									scaleY: 1.45,
									autoAlpha: 0,
								},
								{
									y: 0,
									rotation: 0,
									scaleY: 1,
									autoAlpha: 1,
									duration: 1.05,
									ease: 'bounce.out',
								},
								0.45
							);
						}

						// Beat 2: "Software" 3D ribbon sweep from clip mask
						heroMaster.from(
							heroSecond.chars,
							{
								yPercent: 130,
								rotationX: -85,
								skewX: -18,
								duration: 0.95,
								ease: 'power4.out',
								stagger: { each: 0.038, from: 'start' },
							},
							0.55
						);

						// Beat 3: Opening lines rise cleanly from baseline mask
						heroMaster.from(
							heroOpening.lines,
							{
								yPercent: 120,
								duration: 0.8,
								ease: 'power3.out',
								stagger: 0.09,
							},
							0.95
						);

						// Beat 4: Figma Purple highlighter paints across key phrase
						heroMaster.fromTo(
							'.hero-stage .figma-hl',
							{ backgroundSize: '0% 100%' },
							{
								backgroundSize: '100% 100%',
								duration: 0.75,
								ease: 'power3.out',
							},
							1.35
						);

						// Beat 5: Continuous GSAP Auto-Showreel Loop (no hover needed)
						const showreel = gsap.timeline({
							repeat: -1,
							repeatDelay: 2.4,
							delay: 2.5,
						});

						if (charO) {
							showreel.to(charO, {
								rotation: '+=360',
								scale: 1.12,
								duration: 0.85,
								ease: 'back.inOut(1.7)',
							});
							showreel.to(charO, {
								scale: 1,
								duration: 0.4,
								ease: 'power2.out',
							});
						}

						if (charU) {
							showreel
								.to(
									charU,
									{
										y: -26 * m,
										scaleX: 0.85,
										scaleY: 1.2,
										duration: 0.3,
										ease: 'power2.out',
									},
									'+=0.8'
								)
								.to(charU, {
									y: 0,
									scaleX: 1,
									scaleY: 1,
									duration: 0.85,
									ease: 'elastic.out(1, 0.4)',
								});
						}

						showreel
							.to(
								heroFirst.chars,
								{
									y: -16 * m,
									duration: 0.32,
									ease: 'power2.out',
									stagger: 0.055,
								},
								'+=0.9'
							)
							.to(
								heroFirst.chars,
								{
									y: 0,
									duration: 0.75,
									ease: 'elastic.out(1, 0.45)',
									stagger: 0.055,
								},
								'-=0.35'
							);

						// Desktop: Pinned Zoom-Through-Typography Transition on Scroll
						if (isDesktop) {
							const heroZoomTl = gsap.timeline({
								scrollTrigger: {
									trigger: '.hero-stage',
									start: 'top top',
									end: '+=110%',
									pin: true,
									scrub: 1,
								},
							});

							heroZoomTl
								.to(
									'.hero-zoom-plane',
									{
										scale: 11,
										transformOrigin: '48% 36%',
										autoAlpha: 0,
										ease: 'power2.in',
									},
									0
								)
								.to(
									'.hero-opening-wrap',
									{
										y: -80,
										autoAlpha: 0,
										duration: 0.35,
										ease: 'none',
									},
									0
								)
								.to(
									'.hero-second-wrap',
									{
										xPercent: 25,
										autoAlpha: 0,
										duration: 0.45,
										ease: 'none',
									},
									0
								);
						}

						// =========================================================
						// 2. SERVICES GALLERY (Horizontal on Desktop, Vertical on Mobile)
						// =========================================================
						const trackEl = containerRef.current?.querySelector(
							'.horizontal-track'
						) as HTMLElement | null;

						let horizontalTween: gsap.core.Tween | undefined;

						if (isDesktop && trackEl) {
							const getScrollAmount = () =>
								Math.max(0, trackEl.scrollWidth - window.innerWidth);

							horizontalTween = gsap.to(trackEl, {
								x: () => -getScrollAmount(),
								ease: 'none', // Required for 1:1 containerAnimation sync
								scrollTrigger: {
									trigger: '.horizontal-pin-wrap',
									pin: true,
									scrub: 1,
									end: () => `+=${getScrollAmount()}`,
									invalidateOnRefresh: true,
								},
							});
						}

						const makeTrigger = (
							selector: string,
							desktopStart = 'left 78%',
							mobileStart = 'top 82%'
						): ScrollTrigger.Vars =>
							horizontalTween
								? {
										trigger: selector,
										containerAnimation: horizontalTween,
										start: desktopStart,
										once: true,
									}
								: {
										trigger: selector,
										start: mobileStart,
										once: true,
									};

						const makeScrubTrigger = (
							selector: string
						): ScrollTrigger.Vars =>
							horizontalTween
								? {
										trigger: selector,
										containerAnimation: horizontalTween,
										start: 'left right',
										end: 'right left',
										scrub: true,
									}
								: {
										trigger: selector,
										start: 'top bottom',
										end: 'bottom top',
										scrub: 1,
									};

						// Helper to bind panel body lines + Figma highlight + landscape photo curtain reveal
						const addPanelExtras = (
							tl: gsap.core.Timeline,
							panelSelector: string,
							at: number | string
						) => {
							const panelEl = containerRef.current?.querySelector(
								panelSelector
							) as HTMLElement | null;
							if (!panelEl) return;

							const photoFrame = panelEl.querySelector(
								'.panel-photo-frame'
							) as HTMLElement | null;
							const photoImg = panelEl.querySelector(
								'.panel-photo-img'
							) as HTMLElement | null;
							const photoCaption = panelEl.querySelector(
								'.panel-photo-caption'
							) as HTMLElement | null;

							if (photoFrame && photoImg) {
								tl.fromTo(
									photoFrame,
									{ y: 36, autoAlpha: 0 },
									{
										y: 0,
										autoAlpha: 1,
										duration: 0.95,
										ease: 'power3.out',
									},
									0.05
								).fromTo(
									photoImg,
									{ scale: 1.15 },
									{
										scale: 1.02,
										duration: 1.25,
										ease: 'power3.out',
									},
									0.05
								);

								if (photoCaption) {
									tl.fromTo(
										photoCaption,
										{ y: 12, autoAlpha: 0 },
										{
											y: 0,
											autoAlpha: 1,
											duration: 0.7,
											ease: 'power3.out',
										},
										0.35
									);
								}
							}

							const bodyEl = panelEl.querySelector(
								'.panel-body'
							) as HTMLElement | null;
							if (!bodyEl) return;

							const lineSplit = SplitText.create(bodyEl, {
								type: 'lines',
								mask: 'lines',
							});
							splits.push(lineSplit);

							tl.from(
								lineSplit.lines,
								{
									yPercent: 120,
									duration: 0.75,
									ease: 'power3.out',
									stagger: 0.08,
								},
								at
							);

							const hl = bodyEl.querySelectorAll('.figma-hl');
							if (hl.length) {
								tl.fromTo(
									hl,
									{ backgroundSize: '0% 100%' },
									{
										backgroundSize: '100% 100%',
										duration: 0.7,
										ease: 'power3.out',
									},
									'>-0.25'
								);
							}
						};

						// --- PANEL 1: WEB DEVELOPMENT ---
						const webSplit = SplitText.create('.svc-web-split', {
							type: 'chars',
							mask: 'chars',
						});
						splits.push(webSplit);

						const webEntrance = gsap.timeline({
							scrollTrigger: makeTrigger('.panel-web', 'left 88%'),
						});
						webEntrance.from(
							webSplit.chars,
							{
								yPercent: 125,
								rotationY: -80,
								scaleY: 1.35,
								duration: 0.95,
								ease: 'power4.out',
								stagger: 0.028,
							},
							0
						);
						addPanelExtras(webEntrance, '.panel-web', 0.4);

						gsap.fromTo(
							'.svc-web-weight',
							{ fontVariationSettings: "'wght' 200" },
							{
								fontVariationSettings: "'wght' 900",
								ease: 'none',
								scrollTrigger: makeScrubTrigger('.panel-web'),
							}
						);

						// --- PANEL 2: ANDROID APP ---
						const androidSplit = SplitText.create('.svc-android-split', {
							type: 'chars',
						});
						splits.push(androidSplit);

						const androidEntrance = gsap.timeline({
							scrollTrigger: makeTrigger('.panel-android'),
						});
						androidEntrance.fromTo(
							androidSplit.chars,
							{
								y: isDesktop ? -150 : -75,
								scaleX: 0.58,
								scaleY: 1.6,
								rotation: () => gsap.utils.random(-32, 32),
								autoAlpha: 0,
							},
							{
								y: 0,
								scaleX: 1,
								scaleY: 1,
								rotation: 0,
								autoAlpha: 1,
								duration: 1.3,
								ease: 'elastic.out(1, 0.42)',
								stagger: { each: 0.048, from: 'start' },
							},
							0
						);
						addPanelExtras(androidEntrance, '.panel-android', 0.45);

						// --- PANEL 3: MANAGED HOSTING ---
						const hostingSplit = SplitText.create('.svc-hosting-split', {
							type: 'chars',
						});
						splits.push(hostingSplit);

						const hostingEntrance = gsap.timeline({
							scrollTrigger: makeTrigger('.panel-hosting'),
						});
						hostingEntrance.from(
							hostingSplit.chars,
							{
								rotationX: -105,
								yPercent: 95,
								scaleY: 1.5,
								transformOrigin: '50% 50% -50px',
								autoAlpha: 0,
								duration: 1.05,
								ease: 'power4.out',
								stagger: { each: 0.032, from: 'center' },
							},
							0
						);
						addPanelExtras(hostingEntrance, '.panel-hosting', 0.45);

						gsap.fromTo(
							'.svc-hosting-weight',
							{ fontVariationSettings: "'wght' 300" },
							{
								fontVariationSettings: "'wght' 900",
								ease: 'none',
								scrollTrigger: makeScrubTrigger('.panel-hosting'),
							}
						);

						// --- PANEL 4: PENETRATION TESTING (Full Black Ink + Cipher Decode) ---
						const pentestEntrance = gsap.timeline({
							scrollTrigger: makeTrigger('.panel-pentest'),
						});

						pentestEntrance
							.fromTo(
								'.svc-pentest-line-1',
								{ autoAlpha: 0.15 },
								{
									autoAlpha: 1,
									duration: 1.25,
									ease: 'power2.out',
									scrambleText: {
										text: SERVICES_CONTENT.pentest.line1,
										chars: '01#$%@/_<>[]',
										revealDelay: 0.12,
										speed: 0.45,
									},
								},
								0
							)
							.fromTo(
								'.svc-pentest-line-2',
								{ autoAlpha: 0.15 },
								{
									autoAlpha: 1,
									duration: 1.1,
									ease: 'power2.out',
									scrambleText: {
										text: SERVICES_CONTENT.pentest.line2,
										chars: '01#$%@/_<>[]',
										revealDelay: 0.18,
										speed: 0.45,
									},
								},
								0.22
							);
						addPanelExtras(pentestEntrance, '.panel-pentest', 0.55);

						// --- PANEL 5: INTERNET OF THINGS ---
						const iotSplit = SplitText.create('.svc-iot-split', {
							type: 'chars',
							mask: 'chars',
						});
						splits.push(iotSplit);

						const iotEntrance = gsap.timeline({
							scrollTrigger: makeTrigger('.panel-iot'),
						});
						iotEntrance.from(
							iotSplit.chars,
							{
								yPercent: 120,
								rotationX: -70,
								duration: 1.0,
								ease: 'power4.out',
								stagger: { each: 0.025, from: 'edges' },
							},
							0
						);
						addPanelExtras(iotEntrance, '.panel-iot', 0.4);

						// =========================================================
						// 3. WHATSAPP FINALE — Multi-Beat Reveal + Scramble Digits
						// =========================================================
						const waPrompt = SplitText.create('.wa-prompt', {
							type: 'lines',
							mask: 'lines',
						});
						splits.push(waPrompt);

						const waTl = gsap.timeline({
							scrollTrigger: {
								trigger: '.wa-stage',
								start: 'top 80%',
								once: true,
							},
						});

						waTl
							.from(waPrompt.lines, {
								yPercent: 115,
								duration: 0.8,
								ease: 'power3.out',
							})
							.fromTo(
								'.wa-stage .figma-hl',
								{ backgroundSize: '0% 100%' },
								{
									backgroundSize: '100% 100%',
									duration: 0.7,
									ease: 'power3.out',
								},
								0.28
							)
							.fromTo(
								'.wa-number',
								{ autoAlpha: 0.2, y: 28 },
								{
									autoAlpha: 1,
									y: 0,
									duration: 1.35,
									ease: 'power3.out',
									scrambleText: {
										text: STUDIO.phoneDisplay,
										chars: '0123456789+- ',
										revealDelay: 0.15,
										speed: 0.5,
									},
								},
								0.18
							);

						return () => {
							splits.forEach((s) => s.revert());
						};
					},
					containerRef
				);

				ScrollTrigger.refresh();
			};

			if (typeof document !== 'undefined' && document.fonts?.ready) {
				document.fonts.ready.then(initCanvasMotion);
			} else {
				initCanvasMotion();
			}

			return () => {
				cancelled = true;
				mm?.revert();
			};
		},
		{ scope: containerRef }
	);

	return (
		<main
			ref={containerRef}
			className="relative w-full min-h-screen bg-canvas text-ink overflow-x-clip select-text"
		>
			{/* =================================================================
			    HERO: PER-LETTER GSAP LOADING CHOREOGRAPHY + SCROLL ZOOM
			   ================================================================= */}
			<section className="hero-stage perspective-stage relative w-full min-h-[92vh] sm:min-h-screen flex flex-col justify-between px-6 sm:px-10 md:px-[6vw] pt-[9vh] pb-[10vh] overflow-hidden">
				<div className="hero-zoom-plane relative z-10 will-change-transform">
					<h1 className="hero-first split-kinetic whitespace-nowrap font-grotesk font-bold uppercase tracking-[-0.06em] leading-[0.84] text-[clamp(3.6rem,17.5vw,19rem)] text-ink">
						{STUDIO.brandFirst}
						<span className="sr-only"> {STUDIO.brandSecond}</span>
					</h1>
				</div>

				<div className="hero-opening-wrap relative z-10 my-8 sm:my-0 md:ml-[34vw] max-w-xl will-change-transform">
					<p className="hero-opening font-grotesk font-normal text-[clamp(1.05rem,1.45vw,1.35rem)] leading-[1.6] text-ink-body">
						An{' '}
						<span className="figma-hl figma-hl-purple font-medium">
							independent engineering studio
						</span>
						. We build websites, Android apps, managed hosting, security audits,
						and connected hardware.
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

			{/* =================================================================
			    HORIZONTAL SCROLL GALLERY (Desktop) / VERTICAL FLOW (Mobile)
			   ================================================================= */}
			<div className="horizontal-pin-wrap relative w-full overflow-hidden">
				<div className="horizontal-track flex flex-col md:flex-row md:flex-nowrap md:w-[500vw] will-change-transform">
					{/* PANEL 1: WEB DEVELOPMENT */}
					<section className="service-panel panel-web perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[14vh] md:py-0 overflow-hidden bg-canvas">
						<div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-10">
							<div className="md:col-span-7">
								<h2
									aria-label="Web Development"
									className="svc-web-weight font-condensed font-black uppercase tracking-[-0.01em] leading-[0.84] text-ink"
								>
									<span className="svc-web-split split-kinetic block text-[clamp(4.4rem,16vw,17rem)]">
										{SERVICES_CONTENT.web.line1}
									</span>
									<span className="svc-web-split split-kinetic block text-[clamp(3.6rem,13vw,14rem)]">
										{SERVICES_CONTENT.web.line2}
									</span>
								</h2>

								<p className="panel-body mt-7 sm:mt-9 max-w-xl font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-ink-body">
									Custom company websites, web applications, and e-commerce
									systems built{' '}
									<span className="figma-hl figma-hl-blue font-medium">
										from scratch for speed
									</span>{' '}
									and long-term maintainability.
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
									<ArtworkAttribution
										item={SERVICES_CONTENT.android}
										align="right"
									/>
								</figure>

								<p className="panel-body max-w-md md:ml-auto font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-ink-body">
									Native Kotlin mobile applications designed for{' '}
									<span className="figma-hl figma-hl-green font-medium">
										everyday reliability
									</span>
									, offline resilience, and smooth performance from build to
									Play Store launch.
								</p>
							</div>
						</div>
					</section>

					{/* PANEL 3: MANAGED HOSTING */}
					<section className="service-panel panel-hosting perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center items-center text-center px-6 sm:px-10 md:px-[7vw] py-[16vh] md:py-0 overflow-hidden bg-canvas">
						<div className="relative z-10 w-full max-w-4xl flex flex-col items-center">
							<h2 className="svc-hosting-weight font-condensed font-black uppercase tracking-[-0.01em] leading-[0.82] text-[clamp(4rem,15vw,15.5rem)] text-ink">
								<span className="svc-hosting-split split-kinetic block">
									{SERVICES_CONTENT.hosting.line1}
								</span>
								<span className="svc-hosting-split split-kinetic block">
									{SERVICES_CONTENT.hosting.line2}
								</span>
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
								<ArtworkAttribution
									item={SERVICES_CONTENT.hosting}
									align="center"
								/>
							</figure>

							<p className="panel-body mx-auto mt-6 sm:mt-8 max-w-xl font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-ink-body">
								Dedicated cloud and bare-metal servers monitored{' '}
								<span className="figma-hl figma-hl-yellow whitespace-nowrap font-medium">
									around the clock
								</span>
								, with automated backups, SSL, deployments, and uptime handled
								for you.
							</p>
						</div>
					</section>

					{/* PANEL 4: PENETRATION TESTING (FULL BLACK INK SPILL) */}
					<section className="service-panel panel-pentest relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] md:py-0 overflow-hidden bg-ink text-canvas">
						<div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-10">
							<div className="md:col-span-7">
								<h2 className="font-mono font-semibold tracking-[-0.045em] leading-[0.96] text-[clamp(2.2rem,7.8vw,8.4rem)] text-canvas">
									<span className="svc-pentest-line-1 block">
										{SERVICES_CONTENT.pentest.line1}
									</span>
									<span className="svc-pentest-line-2 block">
										{SERVICES_CONTENT.pentest.line2}
									</span>
								</h2>

								<p className="panel-body mt-7 sm:mt-9 max-w-xl font-grotesk font-normal text-[clamp(1rem,1.3vw,1.2rem)] leading-[1.65] text-[#D4D4D4]">
									Real-world security audits across your web apps, APIs, and
									servers to find and fix vulnerabilities{' '}
									<span className="figma-hl figma-hl-coral font-medium">
										before anyone else exploits them
									</span>
									.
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
								<ArtworkAttribution
									item={SERVICES_CONTENT.pentest}
									dark
									align="center"
								/>
							</figure>
						</div>
					</section>

					{/* PANEL 5: INTERNET OF THINGS */}
					<section className="service-panel panel-iot perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] md:py-0 overflow-hidden bg-canvas">
						<div className="relative z-10">
							<h2
								aria-label="Internet of Things"
								className="font-serif font-normal tracking-[-0.03em] leading-[0.84] text-[clamp(3.6rem,13vw,14rem)] text-ink"
							>
								<span className="svc-iot-split split-kinetic block">
									{SERVICES_CONTENT.iot.line1}
								</span>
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
										Embedded firmware, industrial sensors, and live cloud
										dashboards that connect{' '}
										<span className="figma-hl figma-hl-purple font-medium">
											physical hardware
										</span>{' '}
										directly to your operations.
									</p>
								</div>
							</div>

							<p
								aria-hidden="true"
								className="font-serif italic font-normal tracking-[-0.03em] leading-[0.84] text-[clamp(3.8rem,13.5vw,14.5rem)] text-ink text-right"
							>
								<span className="svc-iot-split split-kinetic inline-block">
									{SERVICES_CONTENT.iot.line2}
								</span>
							</p>
						</div>
					</section>
				</div>
			</div>

			{/* =================================================================
			    WHATSAPP FINALE: MULTI-BEAT REVEAL + DIGIT SCRAMBLE
			   ================================================================= */}
			<section className="wa-stage relative w-full min-h-[80vh] sm:min-h-screen flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] overflow-hidden bg-canvas">
				<div className="relative z-10">
					<p className="wa-prompt font-grotesk font-normal text-[clamp(1.05rem,1.5vw,1.35rem)] text-ink-quiet mb-4 sm:mb-6">
						Start a conversation on{' '}
						<span className="figma-hl figma-hl-green whitespace-nowrap font-medium">
							WhatsApp
						</span>
						.
					</p>

					<a
						href={STUDIO.whatsappHref}
						target="_blank"
						rel="noopener noreferrer"
						className="whatsapp-link group inline-block py-2"
					>
						<span className="wa-number block font-mono font-semibold tracking-[-0.04em] leading-none text-[clamp(1.55rem,7.2vw,7.8rem)] text-ink transition-colors duration-300 group-hover:text-figma-green">
							{STUDIO.phoneDisplay}
						</span>
					</a>
				</div>
			</section>
		</main>
	);
}
