import { useRef } from 'react';
import { SERVICES_CONTENT, STUDIO } from '../data/canvasContent';
import {
	gsap,
	registerGsapPlugins,
	ScrollTrigger,
	SplitText,
	useGSAP,
} from '../lib/gsap';

registerGsapPlugins();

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
						const cleanups: Array<() => void> = [];

						if (reduceMotion) return;

						// =========================================================
						// 1. HERO — Page-Load Entrance + Mouse Physics + Zoom-Through
						// =========================================================
						const heroFirst = SplitText.create('.hero-first', {
							type: 'chars',
							ignore: '.sr-only',
						});
						const heroSecond = SplitText.create('.hero-second', {
							type: 'chars',
						});
						const heroOpening = SplitText.create('.hero-opening', {
							type: 'lines',
							mask: 'lines',
						});
						splits.push(heroFirst, heroSecond, heroOpening);

						const heroIntro = gsap.timeline();
						heroIntro
							.from(heroFirst.chars, {
								y: isDesktop ? -120 : -60,
								rotationX: -85,
								scale: 1.25,
								autoAlpha: 0,
								duration: 1.1,
								ease: 'elastic.out(1, 0.58)',
								stagger: { each: 0.05, from: 'random' },
							})
							.from(
								heroSecond.chars,
								{
									y: 90,
									skewX: -14,
									autoAlpha: 0,
									duration: 0.95,
									ease: 'power4.out',
									stagger: { each: 0.03, from: 'start' },
								},
								0.22
							)
							.from(
								heroOpening.lines,
								{
									yPercent: 115,
									duration: 0.85,
									ease: 'power3.out',
									stagger: 0.08,
								},
								0.5
							)
							.fromTo(
								'.hero-stage .figma-hl',
								{ backgroundSize: '0% 100%' },
								{
									backgroundSize: '100% 100%',
									duration: 0.75,
									ease: 'power3.out',
								},
								0.85
							);

						// Desktop: Real-time Mouse-Reactive Kinetic Letters
						const heroStageEl = containerRef.current?.querySelector(
							'.hero-stage'
						) as HTMLElement | null;

						if (isDesktop && heroStageEl) {
							const interactiveChars = [
								...heroFirst.chars,
								...heroSecond.chars,
							] as HTMLElement[];

							const handleHeroMove = (e: MouseEvent) => {
								const radius = 260;
								interactiveChars.forEach((char) => {
									const rect = char.getBoundingClientRect();
									const cx = rect.left + rect.width / 2;
									const cy = rect.top + rect.height / 2;
									const dx = cx - e.clientX;
									const dy = cy - e.clientY;
									const dist = Math.hypot(dx, dy);

									if (dist < radius) {
										const force = (1 - dist / radius) * 46;
										const angle = Math.atan2(dy, dx);
										gsap.to(char, {
											x: Math.cos(angle) * force,
											y: Math.sin(angle) * force,
											rotation: (dx / radius) * 22,
											scale: 1 + (1 - dist / radius) * 0.16,
											duration: 0.45,
											ease: 'power3.out',
											overwrite: 'auto',
										});
									} else {
										gsap.to(char, {
											x: 0,
											y: 0,
											rotation: 0,
											scale: 1,
											duration: 0.8,
											ease: 'elastic.out(1, 0.45)',
											overwrite: 'auto',
										});
									}
								});
							};

							const handleHeroLeave = () => {
								gsap.to(interactiveChars, {
									x: 0,
									y: 0,
									rotation: 0,
									scale: 1,
									duration: 0.9,
									ease: 'elastic.out(1, 0.45)',
									overwrite: 'auto',
								});
							};

							heroStageEl.addEventListener('mousemove', handleHeroMove);
							heroStageEl.addEventListener('mouseleave', handleHeroLeave);
							cleanups.push(() => {
								heroStageEl.removeEventListener('mousemove', handleHeroMove);
								heroStageEl.removeEventListener('mouseleave', handleHeroLeave);
							});

							// Desktop: Pinned Zoom-Through-Typography Transition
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
						// 2. SERVICES GALLERY — HORIZONTAL SCROLL (Desktop) / VERTICAL (Mobile)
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

						// --- PANEL 1: WEB DEVELOPMENT (Big Shoulders Variable Weight Wave) ---
						const webSplit = SplitText.create('.svc-web-split', {
							type: 'chars',
							mask: 'chars',
						});
						splits.push(webSplit);

						gsap.from(webSplit.chars, {
							yPercent: 120,
							rotationY: -75,
							duration: 0.95,
							ease: 'power4.out',
							stagger: 0.025,
							scrollTrigger: makeTrigger('.panel-web', 'left 88%'),
						});

						gsap.fromTo(
							'.svc-web-weight',
							{ fontVariationSettings: "'wght' 200" },
							{
								fontVariationSettings: "'wght' 900",
								ease: 'none',
								scrollTrigger: makeScrubTrigger('.panel-web'),
							}
						);

						gsap.fromTo(
							'.web-ghost',
							{ xPercent: -12 },
							{
								xPercent: 14,
								ease: 'none',
								scrollTrigger: makeScrubTrigger('.panel-web'),
							}
						);

						// --- PANEL 2: ANDROID APP (Elastic Squash-and-Stretch Drop) ---
						const androidSplit = SplitText.create('.svc-android-split', {
							type: 'chars',
						});
						splits.push(androidSplit);

						gsap.fromTo(
							androidSplit.chars,
							{
								y: isDesktop ? -130 : -65,
								scaleX: 0.62,
								scaleY: 1.55,
								rotation: () => gsap.utils.random(-28, 28),
								autoAlpha: 0,
							},
							{
								y: 0,
								scaleX: 1,
								scaleY: 1,
								rotation: 0,
								autoAlpha: 1,
								duration: 1.25,
								ease: 'elastic.out(1, 0.44)',
								stagger: { each: 0.045, from: 'start' },
								scrollTrigger: makeTrigger('.panel-android'),
							}
						);

						gsap.fromTo(
							'.android-ghost',
							{ yPercent: 14, rotation: 6 },
							{
								yPercent: -16,
								rotation: -6,
								ease: 'none',
								scrollTrigger: makeScrubTrigger('.panel-android'),
							}
						);

						// --- PANEL 3: MANAGED HOSTING (3D Odometer Flip + Opposing Streams) ---
						gsap.to('.hosting-stream', {
							xPercent: -50,
							repeat: -1,
							duration: 20,
							ease: 'none',
						});

						const hostingSplit = SplitText.create('.svc-hosting-split', {
							type: 'chars',
						});
						splits.push(hostingSplit);

						gsap.from(hostingSplit.chars, {
							rotationX: -100,
							yPercent: 85,
							scaleY: 1.4,
							transformOrigin: '50% 50% -45px',
							autoAlpha: 0,
							duration: 1.05,
							ease: 'power4.out',
							stagger: { each: 0.03, from: 'center' },
							scrollTrigger: makeTrigger('.panel-hosting'),
						});

						gsap.fromTo(
							'.svc-hosting-weight',
							{ fontVariationSettings: "'wght' 300" },
							{
								fontVariationSettings: "'wght' 900",
								ease: 'none',
								scrollTrigger: makeScrubTrigger('.panel-hosting'),
							}
						);

						// --- PANEL 4: PENETRATION TESTING (Full Black Ink + Scramble Decode) ---
						const pentestTl = gsap.timeline({
							scrollTrigger: makeTrigger('.panel-pentest'),
						});

						pentestTl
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

						gsap.fromTo(
							'.pentest-ghost',
							{ xPercent: 14 },
							{
								xPercent: -14,
								ease: 'none',
								scrollTrigger: makeScrubTrigger('.panel-pentest'),
							}
						);

						// --- PANEL 5: INTERNET OF THINGS (3D Zoom Convergence) ---
						const iotSplit = SplitText.create('.svc-iot-split', {
							type: 'chars',
							mask: 'chars',
						});
						splits.push(iotSplit);

						gsap.from(iotSplit.chars, {
							yPercent: 115,
							rotationX: -65,
							duration: 1.0,
							ease: 'power4.out',
							stagger: { each: 0.025, from: 'edges' },
							scrollTrigger: makeTrigger('.panel-iot'),
						});

						gsap.fromTo(
							'.iot-ghost',
							{ scale: 0.65, rotation: -6 },
							{
								scale: 1.25,
								rotation: 5,
								ease: 'none',
								scrollTrigger: makeScrubTrigger('.panel-iot'),
							}
						);

						// --- EDITORIAL BODY PROSE (Masked Line Reveals) ---
						gsap.utils.toArray<HTMLElement>('.panel-body').forEach((el) => {
							const parentPanel = el.closest('.service-panel') as HTMLElement | null;
							const lineSplit = SplitText.create(el, {
								type: 'lines',
								mask: 'lines',
							});
							splits.push(lineSplit);

							gsap.from(lineSplit.lines, {
								yPercent: 115,
								duration: 0.85,
								ease: 'power3.out',
								stagger: 0.08,
								scrollTrigger:
									horizontalTween && parentPanel
										? {
												trigger: parentPanel,
												containerAnimation: horizontalTween,
												start: 'left 72%',
												once: true,
											}
										: {
												trigger: el,
												start: 'top 88%',
												once: true,
											},
							});

							const highlights = el.querySelectorAll('.figma-hl');
							if (highlights.length) {
								gsap.fromTo(
									highlights,
									{ backgroundSize: '0% 100%' },
									{
										backgroundSize: '100% 100%',
										duration: 0.75,
										delay: 0.25,
										ease: 'power3.out',
										scrollTrigger:
											horizontalTween && parentPanel
												? {
														trigger: parentPanel,
														containerAnimation: horizontalTween,
														start: 'left 72%',
														once: true,
													}
												: {
														trigger: el,
														start: 'top 88%',
														once: true,
													},
									}
								);
							}
						});

						// =========================================================
						// 3. WHATSAPP FINALE — Scramble Digits + Magnetic Cursor Pull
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
								0.3
							)
							.fromTo(
								'.wa-number',
								{ autoAlpha: 0.2 },
								{
									autoAlpha: 1,
									duration: 1.35,
									ease: 'power3.out',
									scrambleText: {
										text: STUDIO.phoneDisplay,
										chars: '0123456789+- ',
										revealDelay: 0.15,
										speed: 0.5,
									},
								},
								0.15
							);

						// Desktop: Magnetic pull toward mouse on WhatsApp number
						const waStageEl = containerRef.current?.querySelector(
							'.wa-stage'
						) as HTMLElement | null;
						const waMagneticEl = containerRef.current?.querySelector(
							'.wa-magnetic'
						) as HTMLElement | null;

						if (isDesktop && waStageEl && waMagneticEl) {
							const xTo = gsap.quickTo(waMagneticEl, 'x', {
								duration: 0.6,
								ease: 'power3.out',
							});
							const yTo = gsap.quickTo(waMagneticEl, 'y', {
								duration: 0.6,
								ease: 'power3.out',
							});

							const handleWaMove = (e: MouseEvent) => {
								const rect = waStageEl.getBoundingClientRect();
								const relX = (e.clientX - rect.left) / rect.width - 0.5;
								const relY = (e.clientY - rect.top) / rect.height - 0.5;
								xTo(relX * 56);
								yTo(relY * 36);
							};

							const handleWaLeave = () => {
								xTo(0);
								yTo(0);
							};

							waStageEl.addEventListener('mousemove', handleWaMove);
							waStageEl.addEventListener('mouseleave', handleWaLeave);
							cleanups.push(() => {
								waStageEl.removeEventListener('mousemove', handleWaMove);
								waStageEl.removeEventListener('mouseleave', handleWaLeave);
							});
						}

						return () => {
							cleanups.forEach((fn) => fn());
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
			    HERO — MOUSE-REACTIVE KINETIC TYPE + SCROLL ZOOM-THROUGH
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
					<section className="service-panel panel-web perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] md:py-0 overflow-hidden bg-canvas">
						<div
							aria-hidden="true"
							className="web-ghost pointer-events-none select-none absolute inset-0 flex items-center justify-center will-change-transform"
						>
							<span className="font-condensed font-black uppercase text-[clamp(14rem,42vw,44rem)] leading-none text-[#F3F3F3] tracking-[-0.02em]">
								WEB
							</span>
						</div>

						<div className="relative z-10">
							<h2
								aria-label="Web Development"
								className="svc-web-weight font-condensed font-black uppercase tracking-[-0.01em] leading-[0.84] text-ink"
							>
								<span className="svc-web-split split-kinetic block text-[clamp(4.4rem,18vw,19rem)]">
									{SERVICES_CONTENT.web.line1}
								</span>
								<span className="svc-web-split split-kinetic block md:pl-[12vw] text-[clamp(3.6rem,15vw,16rem)]">
									{SERVICES_CONTENT.web.line2}
								</span>
							</h2>

							<p className="panel-body mt-8 sm:mt-10 md:ml-[12vw] max-w-xl font-grotesk font-normal text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.65] text-ink-body">
								Custom company websites, web applications, and e-commerce
								systems built{' '}
								<span className="figma-hl figma-hl-blue font-medium">
									from scratch for speed
								</span>{' '}
								and long-term maintainability.
							</p>
						</div>
					</section>

					{/* PANEL 2: ANDROID APP */}
					<section className="service-panel panel-android relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] md:py-0 overflow-hidden bg-canvas">
						<div
							aria-hidden="true"
							className="android-ghost pointer-events-none select-none absolute inset-0 flex items-center justify-end pr-[5vw] will-change-transform"
						>
							<span className="font-grotesk font-bold uppercase text-[clamp(12rem,34vw,36rem)] leading-none text-[#F3F3F3] tracking-[-0.06em]">
								APP
							</span>
						</div>

						<div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-end gap-y-8 md:gap-x-10">
							<div className="md:col-span-7">
								<h2 className="leading-[0.84] text-ink">
									<span className="svc-android-split split-kinetic block font-grotesk font-bold tracking-[-0.055em] text-[clamp(3.6rem,13.5vw,14.5rem)]">
										{SERVICES_CONTENT.android.line1}
									</span>
									<span className="svc-android-split split-kinetic block pl-8 sm:pl-14 md:pl-[12vw] font-serif italic font-normal tracking-[-0.03em] text-[clamp(4.2rem,16vw,17rem)]">
										{SERVICES_CONTENT.android.line2}
									</span>
								</h2>
							</div>

							<div className="md:col-span-5 md:pb-4">
								<p className="panel-body max-w-md md:ml-auto font-grotesk font-normal text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.65] text-ink-body">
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
					<section className="service-panel panel-hosting perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center items-center text-center px-6 sm:px-10 md:px-[7vw] py-[18vh] md:py-0 overflow-hidden bg-canvas">
						<div
							aria-hidden="true"
							className="pointer-events-none select-none absolute inset-0 flex items-center"
						>
							<div className="hosting-stream flex w-max whitespace-nowrap will-change-transform">
								<span className="font-condensed font-extrabold uppercase text-[clamp(7rem,22vw,22rem)] leading-none text-[#F3F3F3] pr-16">
									UPTIME CLOUD SERVERS BACKUPS UPTIME CLOUD SERVERS BACKUPS
								</span>
								<span className="font-condensed font-extrabold uppercase text-[clamp(7rem,22vw,22rem)] leading-none text-[#F3F3F3] pr-16">
									UPTIME CLOUD SERVERS BACKUPS UPTIME CLOUD SERVERS BACKUPS
								</span>
							</div>
						</div>

						<div className="relative z-10">
							<h2 className="svc-hosting-weight font-condensed font-black uppercase tracking-[-0.01em] leading-[0.82] text-[clamp(4.4rem,19vw,20rem)] text-ink">
								<span className="svc-hosting-split split-kinetic block">
									{SERVICES_CONTENT.hosting.line1}
								</span>
								<span className="svc-hosting-split split-kinetic block">
									{SERVICES_CONTENT.hosting.line2}
								</span>
							</h2>

							<p className="panel-body mx-auto mt-8 sm:mt-10 max-w-xl font-grotesk font-normal text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.65] text-ink-body">
								Dedicated cloud and bare-metal servers monitored{' '}
								<span className="figma-hl figma-hl-yellow whitespace-nowrap font-medium">
									around the clock
								</span>
								, with automated backups, SSL, deployments, and uptime handled for
								you.
							</p>
						</div>
					</section>

					{/* PANEL 4: PENETRATION TESTING — FULL BLACK INK SPILL */}
					<section className="service-panel panel-pentest relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[18vh] md:py-0 overflow-hidden bg-ink text-canvas">
						<div
							aria-hidden="true"
							className="pentest-ghost pointer-events-none select-none absolute inset-0 flex items-center justify-center will-change-transform"
						>
							<span className="font-mono font-semibold text-[clamp(10rem,34vw,36rem)] leading-none text-[#121212] tracking-[-0.06em]">
								SEC
							</span>
						</div>

						<div className="relative z-10 md:ml-[14vw] max-w-4xl">
							<h2 className="font-mono font-semibold tracking-[-0.045em] leading-[0.96] text-[clamp(2.2rem,9.2vw,10rem)] text-canvas">
								<span className="svc-pentest-line-1 block">
									{SERVICES_CONTENT.pentest.line1}
								</span>
								<span className="svc-pentest-line-2 block">
									{SERVICES_CONTENT.pentest.line2}
								</span>
							</h2>

							<p className="panel-body mt-8 sm:mt-10 max-w-xl font-grotesk font-normal text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.65] text-[#D4D4D4]">
								Real-world security audits across your web apps, APIs, and
								servers to find and fix vulnerabilities{' '}
								<span className="figma-hl figma-hl-coral font-medium">
									before anyone else exploits them
								</span>
								.
							</p>
						</div>
					</section>

					{/* PANEL 5: INTERNET OF THINGS */}
					<section className="service-panel panel-iot perspective-stage relative w-full md:w-screen md:h-screen shrink-0 flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[18vh] md:py-0 overflow-hidden bg-canvas">
						<div
							aria-hidden="true"
							className="iot-ghost pointer-events-none select-none absolute inset-0 flex items-center justify-center will-change-transform"
						>
							<span className="font-condensed font-black uppercase text-[clamp(14rem,44vw,46rem)] leading-none text-[#F3F3F3] tracking-[-0.03em]">
								IOT
							</span>
						</div>

						<div className="relative z-10">
							<h2
								aria-label="Internet of Things"
								className="font-serif font-normal tracking-[-0.03em] leading-[0.84] text-[clamp(3.8rem,15.5vw,16.5rem)] text-ink"
							>
								<span className="svc-iot-split split-kinetic block">
									{SERVICES_CONTENT.iot.line1}
								</span>
								<span className="sr-only"> {SERVICES_CONTENT.iot.line2}</span>
							</h2>

							<p className="panel-body my-8 sm:my-10 md:my-[5vh] md:mx-auto max-w-xl font-grotesk font-normal text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.65] text-ink-body">
								Embedded firmware, industrial sensors, and live cloud dashboards
								that connect{' '}
								<span className="figma-hl figma-hl-purple font-medium">
									physical hardware
								</span>{' '}
								directly to your operations.
							</p>

							<p
								aria-hidden="true"
								className="font-serif italic font-normal tracking-[-0.03em] leading-[0.84] text-[clamp(4rem,16vw,17rem)] text-ink text-right"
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
			    WHATSAPP FINALE — MAGNETIC CURSOR PULL + DIGIT SCRAMBLE
			   ================================================================= */}
			<section className="wa-stage relative w-full min-h-[80vh] sm:min-h-screen flex flex-col justify-center px-6 sm:px-10 md:px-[7vw] py-[16vh] overflow-hidden bg-canvas">
				<div className="wa-magnetic relative z-10 will-change-transform">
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
						<span className="wa-number block font-mono font-semibold tracking-[-0.04em] leading-none text-[clamp(1.55rem,7.2vw,7.8rem)] text-ink transition-all duration-500 ease-out group-hover:translate-x-2 group-hover:text-figma-green">
							{STUDIO.phoneDisplay}
						</span>
					</a>
				</div>
			</section>
		</main>
	);
}
