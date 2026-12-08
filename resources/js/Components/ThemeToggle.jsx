import { useTheme } from '@/Contexts/ThemeContext';
import { useLanguage } from '@/Contexts/LanguageContext';

const positionClasses = {
    'top-left': 'left-4 top-4',
    'top-right': 'right-4 top-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
};

export default function ThemeToggle({ position = 'bottom-right' }) {
    const { theme, toggleTheme } = useTheme();
    const { copy } = useLanguage();
    const targetTheme = theme === 'light' ? 'dark' : 'light';
    const positionClassName = positionClasses[position];

    if (!positionClassName) {
        throw new Error(
            'ThemeToggle position must be top-left, top-right, bottom-left, or bottom-right.',
        );
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={
                targetTheme === 'dark'
                    ? copy.themeToggle.toDark
                    : copy.themeToggle.toLight
            }
            className={`fixed z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-100 bg-cream-50/95 text-brand-800 shadow-md backdrop-blur transition hover:bg-blush-200 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2 focus:ring-offset-cream-100 dark:border-stone-700 dark:bg-stone-900/95 dark:text-cream-50 dark:focus:ring-offset-stone-950 ${positionClassName}`}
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
                {theme === 'light' ? (
                    <path d="M20.9 13.1A9 9 0 0 1 10.9 3.1a9 9 0 1 0 10 10Z" />
                ) : (
                    <>
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                    </>
                )}
            </svg>
        </button>
    );
}
