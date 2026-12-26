import { Code2, Layers, Server, ShieldCheck } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const ICON_MAP = {
    code: Code2,
    layers: Layers,
    server: Server,
    shield: ShieldCheck,
};

export default function Skills() {
    return (
        <section id="skills" tabIndex={-1} className="bg-cream py-24 md:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-14 reveal-on-scroll">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
                        Capabilities
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-4">
                        Technical Stack &amp; Expertise
                    </h2>
                    <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                        Tools and engineering practices across full-stack software development, mobile apps, and enterprise IT infrastructure.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
                    {SKILL_CATEGORIES.map((category, index) => {
                        const Icon = ICON_MAP[category.icon] || Code2;
                        const delayClass = index % 2 === 1 ? 'anim-delay-100' : '';
                        return (
                            <article
                                key={category.title}
                                className={`bg-white rounded-3xl border border-cream-border p-7 sm:p-8 shadow-[0_4px_20px_rgba(24,24,24,0.03)] hover:shadow-[0_14px_34px_rgba(24,24,24,0.07)] transition-all duration-300 reveal-on-scroll ${delayClass} group`}
                            >
                                <div className="flex items-start gap-4 mb-5">
                                    <div className="w-12 h-12 rounded-2xl bg-accent-soft text-accent flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                                        <Icon className="w-6 h-6" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-extrabold text-charcoal">
                                            {category.title}
                                        </h3>
                                        <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                                            {category.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 pt-2">
                                    {category.items.map((item) => (
                                        <span
                                            key={item}
                                            className="px-3 py-1.5 rounded-lg bg-cream text-charcoal text-xs font-semibold border border-cream-border hover:border-accent hover:text-accent-hover transition-colors cursor-default"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
