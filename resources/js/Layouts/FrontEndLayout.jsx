import { useLanguage } from '@/Contexts/LanguageContext';
import BackToTop from '@/Components/BackToTop';
import Footer from '@/Pages/FrontEnd/Components/Footer';
import Navigation from '@/Pages/FrontEnd/Components/Navigation';

export default function FrontEndLayout({ children }) {
    const { copy, language } = useLanguage();

    return (
        <div className="ojic-home" lang={language}>
            <a className="skip-link" href="#main-content">
                {copy.common.skip}
            </a>
            <Navigation />
            {children}
            <Footer />
            <BackToTop />
        </div>
    );
}
