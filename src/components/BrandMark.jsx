export default function BrandMark({ size = 'md' }) {
    const sizeClasses = size === 'sm' ? 'w-8 h-8 rounded-[10px]' : 'w-9 h-9 rounded-xl';
    const iconClasses = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

    return (
        <span
            aria-hidden="true"
            className={`${sizeClasses} bg-accent flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
        >
            <svg viewBox="0 0 24 24" className={`${iconClasses} text-white`} fill="none">
                <path
                    d="M6.5 8L11.5 12L6.5 16"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M12.5 16H17.5"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                />
            </svg>
        </span>
    );
}
