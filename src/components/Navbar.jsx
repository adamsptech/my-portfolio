import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO, NAV_ITEMS } from '../data/personal';
import BrandMark from './BrandMark';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setIsMenuOpen(false);
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, []);

    useEffect(() => {
        const navLinks = Array.from(
            document.querySelectorAll('nav .nav-scrollspy a[href^="#"]')
        );
        if (navLinks.length === 0) return;

        const sections = NAV_ITEMS.map((item) =>
            document.getElementById(item.id)
        ).filter(Boolean);

        const updateActive = () => {
            const probeY = window.scrollY + Math.min(window.innerHeight * 0.35, 280);
            let activeId = sections[0]?.id || 'home';

            for (const section of sections) {
                if (section.offsetTop <= probeY) {
                    activeId = section.id;
                }
            }

            // Ensure Contact activates cleanly near the very bottom of the page
            const atBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 40;
            if (atBottom && sections.length > 0) {
                activeId = sections[sections.length - 1].id;
            }

            navLinks.forEach((link) => {
                const isActive = link.getAttribute('href') === `#${activeId}`;
                link.setAttribute('aria-current', isActive ? 'true' : 'false');
            });
        };

        updateActive();
        window.addEventListener('scroll', updateActive, { passive: true });
        window.addEventListener('resize', updateActive, { passive: true });
        return () => {
            window.removeEventListener('scroll', updateActive);
            window.removeEventListener('resize', updateActive);
        };
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? 'bg-cream/95 backdrop-blur-md border-b border-cream-border shadow-[0_1px_12px_rgba(24,24,24,0.05)]'
                    : 'bg-cream/85 backdrop-blur-sm border-b border-transparent'
            }`}
        >
            <nav
                aria-label="Primary navigation"
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4"
            >
                {/* Brand Mark */}
                <a
                    href="#home"
                    className="flex items-center gap-2.5 group shrink-0"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <BrandMark />
                    <span className="text-xl font-extrabold tracking-tight text-charcoal">
                        {PERSONAL_INFO.shortName}
                    </span>
                </a>

                {/* Desktop Nav Links */}
                <div className="nav-scrollspy hidden md:flex items-center gap-7 lg:gap-8">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted hover:text-charcoal transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:flex items-center shrink-0">
                    <a
                        href="#contact"
                        className="px-5 py-2.5 rounded-sm bg-charcoal text-cream text-xs font-bold uppercase tracking-[0.12em] hover:bg-accent transition-colors duration-200"
                    >
                        Let&apos;s Talk
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button
                    type="button"
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-nav"
                    onClick={() => setIsMenuOpen((v) => !v)}
                    className="md:hidden p-2 rounded-lg text-charcoal hover:bg-cream-muted transition-colors"
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </nav>

            {/* Mobile Drawer */}
            {isMenuOpen && (
                <div
                    id="mobile-nav"
                    className="md:hidden bg-cream border-t border-cream-border px-4 py-4 shadow-lg"
                >
                    <div className="flex flex-col space-y-1">
                        {NAV_ITEMS.map((item) => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                onClick={() => setIsMenuOpen(false)}
                                className="px-3 py-3 rounded-lg text-xs font-bold uppercase tracking-[0.12em] text-charcoal hover:bg-cream-muted hover:text-accent transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={() => setIsMenuOpen(false)}
                            className="mt-2 px-4 py-3 rounded-sm bg-charcoal text-cream text-xs font-bold uppercase tracking-[0.12em] text-center hover:bg-accent transition-colors"
                        >
                            Let&apos;s Talk
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
