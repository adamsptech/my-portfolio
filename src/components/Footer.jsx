import { PERSONAL_INFO, NAV_ITEMS } from '../data/personal';
import BrandMark from './BrandMark';

export default function Footer() {
    return (
        <footer className="bg-charcoal-deep text-stone-400 border-t border-white/10 pt-12 pb-24 md:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <a href="#home" className="flex items-center gap-2.5 group">
                    <BrandMark size="sm" />
                    <span className="text-lg font-extrabold tracking-tight text-cream">
                        {PERSONAL_INFO.shortName}
                    </span>
                </a>

                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em]">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className="hover:text-accent transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>

                <p className="text-xs text-stone-500">
                    © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
