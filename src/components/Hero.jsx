import { PERSONAL_INFO } from '../data/personal';

export default function Hero() {
    return (
        <section
            id="home"
            tabIndex={-1}
            className="relative bg-cream pt-28 sm:pt-32 md:pt-32 pb-0 overflow-x-clip"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                {/* Eyebrow Badge */}
                <div className="inline-flex items-center justify-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-cream-border shadow-xs mb-6 md:mb-8 max-w-[92vw] text-center">
                    <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                    <span className="text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted leading-snug">
                        {PERSONAL_INFO.eyebrow}
                    </span>
                </div>

                {/* Editorial Layered Stage */}
                <div className="relative w-full min-h-[430px] sm:min-h-[520px] md:min-h-[600px] lg:min-h-[650px] flex items-end justify-center">
                    {/* Architectural Corner Brackets Framing the Hero Stage */}
                    <span
                        aria-hidden="true"
                        className="absolute top-2 left-0 w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-l-2 border-accent/65 pointer-events-none z-10"
                    />
                    <span
                        aria-hidden="true"
                        className="absolute top-2 right-0 w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-r-2 border-charcoal/20 pointer-events-none z-10"
                    />
                    <span
                        aria-hidden="true"
                        className="absolute bottom-10 left-0 w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-l-2 border-charcoal/20 pointer-events-none z-10"
                    />
                    <span
                        aria-hidden="true"
                        className="absolute bottom-10 right-0 w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-r-2 border-accent/65 pointer-events-none z-10"
                    />

                    {/* Subtle Giant ">_" Terminal Watermark */}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 360 220"
                        className="absolute left-[43%] sm:left-[43%] md:left-[44%] -translate-x-1/2 bottom-[6%] sm:bottom-[6%] md:bottom-[7%] w-[310px] sm:w-[460px] md:w-[560px] lg:w-[640px] h-auto text-accent/35 z-0 pointer-events-none select-none"
                        fill="none"
                    >
                        <path
                            d="M16 74L98 128L16 182"
                            stroke="currentColor"
                            strokeWidth="11"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M236 182H346"
                            stroke="currentColor"
                            strokeWidth="11"
                            strokeLinecap="round"
                        />
                    </svg>

                    {/* Layer 1: Solid Charcoal Display Typography Behind Portrait */}
                    <div className="absolute inset-x-0 top-[44%] sm:top-[35%] md:top-[28%] lg:top-[26%] z-10 pointer-events-none select-none flex flex-col items-center">
                        <h1 className="hero-display text-[clamp(1.85rem,8.2vw,7.8rem)] font-extrabold leading-[0.92] tracking-[-0.03em] uppercase text-charcoal text-center whitespace-nowrap">
                            <span className="block">{PERSONAL_INFO.heroLine1}</span>
                            <span className="block mt-1">{PERSONAL_INFO.heroLine2}</span>
                        </h1>
                    </div>

                    {/* Layer 2: Swapped Studio B&W Cutout Portrait (LCP Image) */}
                    <img
                        src={PERSONAL_INFO.heroPortrait}
                        alt={PERSONAL_INFO.name}
                        width={726}
                        height={1100}
                        fetchPriority="high"
                        decoding="sync"
                        className="relative z-20 h-[390px] sm:h-[485px] md:h-[575px] lg:h-[635px] w-auto object-contain object-bottom select-none drop-shadow-[0_14px_30px_rgba(0,0,0,0.14)]"
                    />

                    {/* Layer 3: White Outline Stroke Overlay Aligned Pixel-for-Pixel */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-[44%] sm:top-[35%] md:top-[28%] lg:top-[26%] z-30 pointer-events-none select-none flex flex-col items-center"
                    >
                        <div className="hero-display text-[clamp(1.85rem,8.2vw,7.8rem)] font-extrabold leading-[0.92] tracking-[-0.03em] uppercase text-center whitespace-nowrap hero-text-stroke">
                            <span className="block">{PERSONAL_INFO.heroLine1}</span>
                            <span className="block mt-1">{PERSONAL_INFO.heroLine2}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Seam-Straddling Circular Scroll Down Badge */}
            <a
                href="#about"
                aria-label="Scroll down to About section"
                className="group absolute left-1/2 -translate-x-1/2 -bottom-12 z-40 w-24 h-24 rounded-full bg-charcoal shadow-[0_12px_28px_rgba(0,0,0,0.3)] flex items-center justify-center transition-transform duration-300 hover:scale-105"
            >
                <svg
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                    className="w-full h-full spin-slow"
                >
                    <defs>
                        <path
                            id="scrollTextPath"
                            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                        />
                    </defs>
                    <text
                        fill="#F5F2EE"
                        fontSize="8.8"
                        fontWeight="700"
                        letterSpacing="2.4"
                    >
                        <textPath href="#scrollTextPath" startOffset="0%">
                            SCROLL DOWN · SCROLL DOWN ·
                        </textPath>
                    </text>
                </svg>

                {/* Inner Orange Circle with Mouse / Arrow Icon */}
                <span
                    aria-hidden="true"
                    className="absolute w-11 h-11 rounded-full bg-accent group-hover:bg-accent-hover flex items-center justify-center transition-colors"
                >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none">
                        <rect
                            x="7"
                            y="3"
                            width="10"
                            height="18"
                            rx="5"
                            stroke="currentColor"
                            strokeWidth="2"
                        />
                        <line
                            x1="12"
                            y1="7.5"
                            x2="12"
                            y2="11.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </span>
            </a>
        </section>
    );
}
