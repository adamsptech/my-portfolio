import { Award, ArrowUpRight } from 'lucide-react';
import { CERTIFICATES } from '../data/certificates';

export default function Certificates() {
    return (
        <section
            id="certificates"
            tabIndex={-1}
            className="bg-cream-muted/70 border-y border-cream-border py-20 md:py-24"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-on-scroll">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
                            Credentials
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-charcoal">
                            Certifications
                        </h2>
                    </div>
                    <p className="text-sm text-ink-muted max-w-md">
                        Verified technical training across Android engineering, machine learning, software design principles, and business communication.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    {CERTIFICATES.map((cert) => {
                        const hasLink = Boolean(cert.link);
                        const Wrapper = hasLink ? 'a' : 'div';
                        return (
                            <Wrapper
                                key={cert.title}
                                href={hasLink ? cert.link : undefined}
                                target={hasLink ? '_blank' : undefined}
                                rel={hasLink ? 'noopener noreferrer' : undefined}
                                className="bg-white rounded-2xl border border-cream-border p-5 sm:p-6 flex items-center justify-between gap-4 hover:border-accent/60 hover:shadow-[0_10px_28px_rgba(24,24,24,0.06)] transition-all duration-200 group reveal-on-scroll"
                            >
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className="w-11 h-11 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                                        <Award className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-sm sm:text-base font-bold text-charcoal group-hover:text-accent transition-colors leading-snug">
                                            {cert.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                                            {cert.issuer} · {cert.date}
                                        </p>
                                    </div>
                                </div>

                                {hasLink && (
                                    <span className="w-9 h-9 rounded-full bg-cream text-charcoal flex items-center justify-center shrink-0 group-hover:bg-charcoal group-hover:text-cream transition-colors">
                                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                    </span>
                                )}
                            </Wrapper>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
