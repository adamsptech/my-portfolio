import { Check, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

function SocialIcon({ type }) {
    if (type === 'linkedin') {
        return (
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
        );
    }
    if (type === 'github') {
        return (
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                <path d="M12 2A10 10 0 002 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
            </svg>
        );
    }
    if (type === 'instagram') {
        return (
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
        );
    }
    return <Mail className="w-4 h-4" aria-hidden="true" />;
}

export default function About() {
    const socialItems = [
        { key: 'linkedin', label: 'LinkedIn', href: PERSONAL_INFO.links.linkedin, external: true },
        { key: 'github', label: 'GitHub', href: PERSONAL_INFO.links.github, external: true },
        { key: 'instagram', label: 'Instagram', href: PERSONAL_INFO.links.instagram, external: true },
        { key: 'email', label: 'Email', href: `mailto:${PERSONAL_INFO.email}`, external: false },
    ];

    return (
        <section
            id="about"
            tabIndex={-1}
            className="relative bg-charcoal text-cream pt-24 md:pt-28 pb-0 overflow-hidden"
        >
            {/* Subtle Checkerboard Accent on Top Right */}
            <div
                aria-hidden="true"
                className="about-checker absolute top-0 right-0 w-72 h-72 md:w-96 md:h-96 opacity-70 pointer-events-none"
            />
            <div
                aria-hidden="true"
                className="absolute bottom-0 right-10 w-80 h-80 rounded-full bg-white/[0.04] blur-3xl pointer-events-none"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
                    {/* Left Copy + Stacked Vertical Stats */}
                    <div className="lg:col-span-6 pb-8 lg:pb-24 reveal-on-scroll">
                        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-stone-500 mb-3">
                            Hello
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-cream uppercase mb-6">
                            I&apos;m {PERSONAL_INFO.name}
                        </h2>

                        <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed max-w-xl mb-8">
                            {PERSONAL_INFO.bio.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>

                        {/* Vertical Checkmark Stats List (Example2 Rhythm) */}
                        <ul className="divide-y divide-white/10 max-w-md mb-8">
                            {PERSONAL_INFO.stats.map((stat) => (
                                <li
                                    key={stat.label}
                                    className="py-4 flex items-center gap-4 group"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="w-7 h-7 rounded-full bg-cream text-charcoal flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-accent group-hover:text-white"
                                    >
                                        <Check className="w-4 h-4 stroke-[3]" />
                                    </span>
                                    <span className="font-[Space_Grotesk] text-2xl sm:text-3xl font-bold text-cream min-w-[78px]">
                                        {stat.value}
                                    </span>
                                    <span className="text-sm text-stone-400 font-medium">
                                        {stat.label}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        {/* Outlined Social Buttons */}
                        <div className="flex flex-wrap items-center gap-3">
                            {socialItems.map((item) => (
                                <a
                                    key={item.key}
                                    href={item.href}
                                    target={item.external ? '_blank' : undefined}
                                    rel={item.external ? 'noopener noreferrer' : undefined}
                                    aria-label={item.label}
                                    className="w-10 h-10 rounded-full border border-white/20 text-stone-300 flex items-center justify-center hover:border-accent hover:text-accent hover:bg-white/5 transition-all duration-200"
                                >
                                    <SocialIcon type={item.key} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right Second Studio B&W Portrait + Hand-Drawn Accents */}
                    <div className="lg:col-span-6 relative flex justify-center lg:justify-end items-end reveal-on-scroll anim-delay-100">
                        {/* Subtle Hand-Drawn Spark Lines Near Head */}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 64 64"
                            className="hidden sm:block absolute top-6 left-[18%] lg:left-[24%] w-12 h-12 pointer-events-none"
                            fill="none"
                        >
                            <path d="M16 44L8 28" stroke="#F5F2EE" strokeWidth="2.5" strokeLinecap="round" />
                            <path d="M30 34L30 12" stroke="#FF6B00" strokeWidth="2.8" strokeLinecap="round" />
                            <path d="M44 40L54 22" stroke="#F5F2EE" strokeWidth="2.5" strokeLinecap="round" />
                        </svg>

                        {/* Subtle Hand-Drawn Wave Accent Near Arm */}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 120 48"
                            className="hidden sm:block absolute bottom-20 right-2 lg:right-4 w-24 h-10 pointer-events-none"
                            fill="none"
                        >
                            <path
                                d="M4 22C24 6 42 36 62 20C82 4 98 34 116 18"
                                stroke="#FF6B00"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                            />
                            <path
                                d="M10 34C30 18 48 48 68 32C88 16 102 44 116 30"
                                stroke="#F5F2EE"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeOpacity="0.55"
                            />
                        </svg>

                        <img
                            src={PERSONAL_INFO.aboutPortrait}
                            alt={`${PERSONAL_INFO.name} portrait`}
                            width={627}
                            height={1050}
                            loading="lazy"
                            className="relative z-10 h-[360px] sm:h-[440px] md:h-[500px] lg:h-[540px] w-auto object-contain object-bottom select-none"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
