import { MapPin, GraduationCap } from 'lucide-react';
import {
    LEADERSHIP_HIGHLIGHT,
    EXPERIENCE,
    EDUCATION,
} from '../data/experience';

export default function Experience() {
    return (
        <section
            id="experience"
            tabIndex={-1}
            className="bg-charcoal text-cream py-24 md:py-28"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-on-scroll">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
                            Career Journey
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-cream">
                            Experience &amp; Leadership
                        </h2>
                    </div>
                    <p className="text-sm text-stone-400 max-w-md">
                        Hands-on enterprise IT operations, internal software automation, mobile engineering, and technical training.
                    </p>
                </div>

                {/* Leadership Spotlight Card (Trainer Lead Photo) */}
                <article className="bg-charcoal-surface border border-charcoal-border rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-14 reveal-on-scroll">
                    <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[320px] bg-charcoal-deep">
                        <img
                            src={LEADERSHIP_HIGHLIGHT.image}
                            alt={LEADERSHIP_HIGHLIGHT.imageAlt}
                            width={1280}
                            height={960}
                            loading="lazy"
                            className="w-full h-full object-cover object-center"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal-deep/90 to-transparent"
                        />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-xs font-semibold text-cream/95">
                            <span className="inline-flex items-center gap-1.5 bg-charcoal-deep/75 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                                <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                                {LEADERSHIP_HIGHLIGHT.location}
                            </span>
                            <span className="bg-charcoal-deep/75 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                                {LEADERSHIP_HIGHLIGHT.period}
                            </span>
                        </div>
                    </div>

                    <div className="lg:col-span-6 p-7 sm:p-9 lg:p-11 flex flex-col justify-center">
                        <span className="inline-block w-fit px-3 py-1 rounded-full bg-accent text-white text-[11px] font-bold uppercase tracking-[0.12em] mb-4">
                            {LEADERSHIP_HIGHLIGHT.badge}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-cream mb-1">
                            {LEADERSHIP_HIGHLIGHT.role}
                        </h3>
                        <p className="text-sm font-semibold text-accent mb-4">
                            {LEADERSHIP_HIGHLIGHT.company}
                        </p>
                        <p className="text-sm sm:text-base text-stone-300 leading-relaxed mb-7">
                            {LEADERSHIP_HIGHLIGHT.summary}
                        </p>

                        <div className="grid grid-cols-3 gap-3">
                            {LEADERSHIP_HIGHLIGHT.metrics.map((metric) => (
                                <div
                                    key={metric.label}
                                    className="bg-charcoal rounded-2xl border border-white/10 p-3.5 sm:p-4"
                                >
                                    <div className="font-[Space_Grotesk] text-lg sm:text-xl font-bold text-cream">
                                        {metric.value}
                                    </div>
                                    <div className="text-[11px] text-stone-400 mt-0.5 leading-snug">
                                        {metric.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </article>

                {/* Architectural Experience Rows */}
                <div className="divide-y divide-white/10 border-y border-white/10">
                    {EXPERIENCE.map((item) => (
                        <div
                            key={`${item.role}-${item.period}`}
                            className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start group hover:bg-white/[0.02] transition-colors px-2 -mx-2 rounded-xl reveal-on-scroll"
                        >
                            {/* Period */}
                            <div className="md:col-span-3 flex items-center gap-2.5 pt-0.5">
                                <span
                                    aria-hidden="true"
                                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                        item.isCurrent ? 'bg-accent' : 'bg-stone-600'
                                    }`}
                                />
                                <div>
                                    <div className="font-[Space_Grotesk] text-sm font-bold text-cream">
                                        {item.period}
                                    </div>
                                    <div className="text-xs text-stone-500 mt-0.5">
                                        {item.location}
                                    </div>
                                </div>
                            </div>

                            {/* Role & Company */}
                            <div className="md:col-span-4">
                                <h3 className="text-lg font-extrabold text-cream group-hover:text-accent transition-colors">
                                    {item.role}
                                </h3>
                                <p className="text-sm font-medium text-stone-400 mt-0.5">
                                    {item.company}
                                </p>
                            </div>

                            {/* Summary */}
                            <div className="md:col-span-5">
                                <p className="text-sm text-stone-300 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Education Bar */}
                <div className="mt-12 bg-charcoal-surface border border-charcoal-border rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 reveal-on-scroll">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                            <GraduationCap className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-500">
                                Education
                            </p>
                            <h3 className="text-lg font-extrabold text-cream">
                                {EDUCATION.degree}
                            </h3>
                            <p className="text-sm text-stone-400">
                                {EDUCATION.institution} · {EDUCATION.location}
                            </p>
                        </div>
                    </div>
                    <span className="font-[Space_Grotesk] text-sm font-bold text-accent bg-charcoal px-4 py-2 rounded-full border border-white/10 w-fit">
                        {EDUCATION.period}
                    </span>
                </div>
            </div>
        </section>
    );
}
