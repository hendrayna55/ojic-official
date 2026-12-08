import { useLanguage } from '../../Contexts/LanguageContext';

export default function Footer() {
    const { copy } = useLanguage();

    return (
        <footer className="site-footer">
            <div className="content-width footer-main">
                <div className="footer-brand">
                    <a
                        aria-label={copy.nav.footerHomeLabel}
                        className="brand"
                        href="#top"
                    >
                        <span aria-hidden="true" className="brand-mark">
                            大
                        </span>
                        <span className="brand-name">OJIC</span>
                    </a>
                    <p>{copy.footer.summary}</p>
                </div>
                <div className="footer-links">
                    <a href="#about">{copy.nav.about}</a>
                    <a href="#events">{copy.nav.events}</a>
                    <a href="#faq">{copy.nav.faq}</a>
                    <a href="#top">{copy.footer.top} ↑</a>
                </div>
            </div>
            <div className="content-width footer-bottom">
                <p>{copy.footer.copyright}</p>
                <span>{copy.footer.places}</span>
            </div>
        </footer>
    );
}
