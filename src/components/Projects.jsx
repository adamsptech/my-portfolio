import { useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';
import { PERSONAL_INFO } from '../data/personal';

function FeaturedProjectCard({ project, index }) {
    const isReversed = index % 2 === 1;

    return (
        <article
            className="bg-white rounded-3xl border border-cream-border p-5 sm:p-6 md:p-8 shadow-[0_6px_28px_rgba(24,24,24,0.04)] hover:shadow-[0_18px_46px_rgba(24,24,24,0.09)] transition-all duration-300 group reveal-on-scroll"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                {/* Preview Mockup */}
                <div
                    className={`lg:col-span-6 overflow-hidden rounded-2xl border border-cream-border bg-cream ${
                        isReversed ? 'lg:order-2' : ''
                    }`}
                >
                    <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        width={960}
                        height={640}
                        loading="lazy"
                        className="w-full aspect-[3/2] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                </div>

                {/* Editorial Details */}
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                        <span className="px-3 py-1 rounded-full bg-accent-soft text-accent-hover text-xs font-bold">
                            {project.category}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-cream text-ink-muted text-xs font-semibold">
                            {project.year}
                        </span>
                        {project.isPrivate && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-charcoal/5 text-charcoal text-xs font-semibold">
                                <Lock className="w-3 h-3" aria-hidden="true" />
                                Enterprise Build
                            </span>
                        )}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-charcoal mb-3 group-hover:text-accent transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-ink-muted text-sm sm:text-base leading-relaxed mb-6">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="px-3 py-1 rounded-md bg-cream text-charcoal text-xs font-semibold border border-cream-border"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    {project.link ? (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-charcoal hover:text-accent transition-colors"
                        >
                            View on GitHub
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                            Private Repository · Internal Showcase
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
}

function ProjectGridCard({ project }) {
    return (
        <article className="bg-white rounded-3xl border border-cream-border overflow-hidden shadow-[0_4px_20px_rgba(24,24,24,0.03)] hover:shadow-[0_16px_40px_rgba(24,24,24,0.09)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group reveal-on-scroll">
            <div className="relative overflow-hidden bg-cream border-b border-cream-border">
                <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    width={960}
                    height={640}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur text-charcoal text-xs font-bold shadow-xs">
                    {project.year}
                </span>
            </div>

            <div className="p-6 sm:p-7 flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-accent-soft text-accent-hover text-xs font-bold">
                        {project.category}
                    </span>
                    {project.isPrivate ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted">
                            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                            Private
                        </span>
                    ) : (
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} on GitHub`}
                            className="w-8 h-8 rounded-full bg-cream text-charcoal flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                        >
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                    )}
                </div>

                <h3 className="text-xl font-extrabold text-charcoal mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-5 flex-grow">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-cream text-charcoal text-[11px] font-semibold border border-cream-border"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
}

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');

    const isAll = activeFilter === 'All';
    const featuredProjects = isAll ? PROJECTS.filter((p) => p.featured) : [];
    const gridProjects = isAll
        ? PROJECTS.filter((p) => !p.featured)
        : PROJECTS.filter((p) => p.category === activeFilter);

    return (
        <section
            id="projects"
            tabIndex={-1}
            className="bg-cream py-24 md:py-28"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Centered Heading */}
                <div className="text-center max-w-2xl mx-auto mb-12 reveal-on-scroll">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
                        Selected Work
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-4">
                        Featured Projects
                    </h2>
                    <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                        Enterprise tools, systems automation, and mobile applications built with real operational workflows in mind.
                    </p>
                </div>

                {/* Filter Pills */}
                <div
                    role="tablist"
                    aria-label="Filter projects by category"
                    className="flex flex-wrap justify-center gap-2.5 mb-12"
                >
                    {PROJECT_CATEGORIES.map((category) => {
                        const isActive = activeFilter === category;
                        return (
                            <button
                                key={category}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveFilter(category)}
                                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                                    isActive
                                        ? 'bg-charcoal text-cream shadow-md'
                                        : 'bg-white text-ink-muted border border-cream-border hover:border-charcoal hover:text-charcoal'
                                }`}
                            >
                                {category}
                            </button>
                        );
                    })}
                </div>

                {/* Featured Horizontal Showcase Cards (All View) */}
                {featuredProjects.length > 0 && (
                    <div className="space-y-8 mb-10">
                        {featuredProjects.map((project, index) => (
                            <FeaturedProjectCard
                                key={project.title}
                                project={project}
                                index={index}
                            />
                        ))}
                    </div>
                )}

                {/* Grid Cards */}
                {gridProjects.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                        {gridProjects.map((project) => (
                            <ProjectGridCard key={project.title} project={project} />
                        ))}
                    </div>
                )}

                {/* Bottom GitHub CTA */}
                <div className="text-center mt-14">
                    <a
                        href={PERSONAL_INFO.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-charcoal text-charcoal text-xs font-bold uppercase tracking-[0.12em] hover:bg-charcoal hover:text-cream transition-colors duration-200"
                    >
                        Explore More on GitHub
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}
