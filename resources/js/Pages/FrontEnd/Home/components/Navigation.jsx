import { useLanguage } from '../../Contexts/LanguageContext';

const languages = [
    { value: 'en', label: 'EN' },
    { value: 'id', label: 'ID' },
    { value: 'ja', label: '日本語' },
];

export default function Navigation() {
    const { language, setLanguage, copy } = useLanguage();

    return (
        <header className="floating-nav">
            <a aria-label={copy.nav.homeLabel} className="brand" href="#top">
                <span aria-hidden="true" className="brand-mark">
                    大
                </span>
                <span className="brand-lockup">
                    <span className="brand-name">OJIC</span>
                    <span className="brand-tagline">{copy.nav.brandTagline}</span>
                </span>
            </a>
            <nav aria-label={copy.nav.mainLabel} className="nav-links">
                <a href="#about">{copy.nav.about}</a>
                <a href="#benefits">{copy.nav.benefits}</a>
                <a href="#stories">{copy.nav.stories}</a>
                <a href="#events">{copy.nav.events}</a>
                <a href="#faq">{copy.nav.faq}</a>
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
                <a className="button button-small button-red nav-join" href="#join">
                    {copy.nav.join}
                </a>
            </div>
            <nav aria-label={copy.nav.moreLabel} className="mobile-nav-links">
                <a href="#about">{copy.nav.about}</a>
                <a href="#benefits">{copy.nav.benefits}</a>
                <a href="#stories">{copy.nav.stories}</a>
                <a href="#events">{copy.nav.events}</a>
                <a href="#faq">{copy.nav.faq}</a>
            </nav>
        </header>
    );
}
