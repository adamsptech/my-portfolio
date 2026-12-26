import { useEffect, useRef } from 'react';

export function useScrollReveal() {
    const ref = useRef(null);

    useEffect(() => {
        const root = ref.current;
        if (!root) return;

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const revealAll = () => {
            root.querySelectorAll('.reveal-on-scroll').forEach((el) =>
                el.classList.add('is-visible')
            );
        };

        if (prefersReduced || typeof IntersectionObserver === 'undefined') {
            revealAll();
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
        );

        const observeElement = (el) => {
            if (!el.classList.contains('is-visible')) {
                observer.observe(el);
            }
        };

        root.querySelectorAll('.reveal-on-scroll').forEach(observeElement);

        const mutationObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (!(node instanceof Element)) return;
                    if (node.classList.contains('reveal-on-scroll')) {
                        observeElement(node);
                    }
                    node.querySelectorAll?.('.reveal-on-scroll').forEach(observeElement);
                });
            });
        });

        mutationObserver.observe(root, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();
        };
    }, []);

    return ref;
}
