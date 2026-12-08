import { useEffect, useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';

export default function BackToTop() {
    const { copy } = useLanguage();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => {
            setIsVisible(window.scrollY > window.innerHeight * 0.6);
        };

        updateVisibility();
        window.addEventListener('scroll', updateVisibility, { passive: true });

        return () => window.removeEventListener('scroll', updateVisibility);
    }, []);

    if (!isVisible) {
        return null;
    }

    return (
        <button
            aria-label={copy.footer.top}
            className="fixed bottom-20 right-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-100 bg-cream-50/95 text-brand-800 shadow-md backdrop-blur transition hover:bg-blush-200 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2 focus:ring-offset-cream-100 dark:border-stone-700 dark:bg-stone-900/95 dark:text-cream-50 dark:focus:ring-offset-stone-950"
            onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })}
            type="button"
        >
            <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M12 19V5m-7 7 7-7 7 7" />
            </svg>
        </button>
    );
}
