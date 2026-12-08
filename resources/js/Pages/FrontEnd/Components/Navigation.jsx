import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';

const languages = [
    { value: 'en', label: 'EN' },
    { value: 'id', label: 'ID' },
    { value: 'ja', label: '日本語' },
];

const navigationItems = [
    { href: '#about', label: 'about', section: 'about' },
    { href: '#benefits', label: 'benefits', section: 'benefits' },
    { href: '#stories', label: 'stories', section: 'stories' },
    { href: '#events', label: 'events', section: 'events' },
    { href: '#team', label: 'community', section: 'team' },
    { href: '#faq', label: 'faq', section: 'faq' },
];

export default function Navigation() {
    const { language, setLanguage, copy } = useLanguage();
    const [activeSection, setActiveSection] = useState('');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuButtonRef = useRef(null);

    useEffect(() => {
        const sections = navigationItems
            .map(({ section }) => document.getElementById(section))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSection = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (first, second) =>
                            first.boundingClientRect.top -
                            second.boundingClientRect.top,
                    )[0];

                if (visibleSection) {
                    setActiveSection(visibleSection.target.id);
                }
            },
            { rootMargin: '-18% 0px -68% 0px' },
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isMenuOpen) {
            return undefined;
        }

        const closeOnEscape = (event) => {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
                menuButtonRef.current?.focus();
            }
        };

        document.addEventListener('keydown', closeOnEscape);

        return () => document.removeEventListener('keydown', closeOnEscape);
    }, [isMenuOpen]);

    return (
        <header className="floating-nav">
            <div className="content-width nav-inner">
                <a
                    aria-label={copy.nav.homeLabel}
                    className="brand"
                    href="#top"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <span aria-hidden="true" className="brand-mark">
                        和
                    </span>
                    <span className="brand-lockup">
                        <span className="brand-name">OJIC</span>
                        <span className="brand-tagline">
                            {copy.nav.brandTagline}
                        </span>
                    </span>
                </a>

                <button
                    aria-controls="primary-navigation"
                    aria-expanded={isMenuOpen}
                    aria-label={
                        isMenuOpen ? copy.nav.closeMenu : copy.nav.menu
                    }
                    className="nav-menu-toggle"
                    onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                    ref={menuButtonRef}
                    type="button"
                >
                    <span aria-hidden="true" className="nav-menu-icon">
                        <span />
                        <span />
                    </span>
                </button>

                <nav
                    aria-label={copy.nav.mainLabel}
                    className={`nav-links${isMenuOpen ? ' is-open' : ''}`}
                    id="primary-navigation"
                >
                    <ul>
                        {navigationItems.map((item) => (
                            <li key={item.section}>
                                <a
                                    aria-current={
                                        activeSection === item.section
                                            ? 'location'
                                            : undefined
                                    }
                                    href={item.href}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {copy.nav[item.label]}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="nav-mobile-auth">
                        <a
                            className="nav-login-link"
                            href={route('login')}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {copy.nav.login}
                        </a>
                        <a
                            className="button button-small button-red"
                            href={route('register')}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {copy.nav.register}
                        </a>
                    </div>
                </nav>

                <div className="nav-actions">
                    <label className="sr-only" htmlFor="language-select">
                        {copy.nav.language}
                    </label>
                    <select
                        aria-label={copy.nav.language}
                        className="language-select"
                        id="language-select"
                        onChange={(event) => setLanguage(event.target.value)}
                        value={language}
                    >
                        {languages.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <div className="nav-desktop-auth">
                        <a className="nav-login-link" href={route('login')}>
                            {copy.nav.login}
                        </a>
                        <a
                            className="button button-small button-red"
                            href={route('register')}
                        >
                            {copy.nav.register}
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
}
