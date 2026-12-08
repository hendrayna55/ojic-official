import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="auth-page" lang="id">
            <img
                alt=""
                className="auth-background-image"
                decoding="async"
                fetchpriority="high"
                src="/images/osaka-castle-martin-falbisoner-cc-by-sa-4.0.jpg"
            />
            <div aria-hidden="true" className="auth-background-wash" />

            <header className="auth-header">
                <Link
                    aria-label="Beranda OJIC Osaka"
                    className="auth-brand"
                    href="/"
                >
                    <span aria-hidden="true" className="auth-brand-mark">
                        和
                    </span>
                    <span className="auth-brand-lockup">
                        <span className="auth-brand-name">OJIC</span>
                        <span className="auth-brand-tagline" lang="en">
                            OSAKA · JAPAN · INDONESIA
                        </span>
                    </span>
                </Link>
                <Link className="auth-home-link" href="/">
                    Kembali ke beranda
                    <span aria-hidden="true">↗</span>
                </Link>
            </header>

            <main className="auth-main">
                <div className="auth-card">{children}</div>
            </main>

            <footer className="auth-footer">
                <span className="auth-footer-message" lang="en">
                    Connecting people, cultures, and Osaka.
                </span>
                <p className="auth-photo-credit">
                    Foto Osaka Castle:{' '}
                    <a
                        href="https://commons.wikimedia.org/wiki/File:Osaka_Castle_Outer_Moat_and_Osaka_Business_Park,_November_2016.jpg"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        Martin Falbisoner
                    </a>
                    {' · '}
                    <a
                        href="https://creativecommons.org/licenses/by-sa/4.0/"
                        lang="en"
                        rel="noopener noreferrer"
                        target="_blank"
                    >
                        CC BY-SA 4.0
                    </a>
                </p>
            </footer>
        </div>
    );
}
