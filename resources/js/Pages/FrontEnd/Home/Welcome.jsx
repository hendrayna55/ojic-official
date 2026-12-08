import { Head } from '@inertiajs/react';
import { useLanguage } from '../Contexts/LanguageContext';
import AboutSection from './components/AboutSection';
import BenefitsSection from './components/BenefitsSection';
import EventsSection from './components/EventsSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import HeroSection from './components/HeroSection';
import JoinSection from './components/JoinSection';
import Navigation from './components/Navigation';
import NewsSection from './components/NewsSection';
import PartnersSection from './components/PartnersSection';
import StatsSection from './components/StatsSection';
import TeamSection from './components/TeamSection';
import TestimonialsSection from './components/TestimonialsSection';
import useHomepageAnimations from './hooks/useHomepageAnimations';

export default function Welcome() {
    const { copy, language } = useLanguage();

    useHomepageAnimations(language);

    return (
        <>
            <Head title={copy.meta.title}>
                <meta name="description" content={copy.meta.description} />
            </Head>
            <div className="ojic-home" lang={language}>
                <a className="skip-link" href="#main-content">
                    {copy.common.skip}
                </a>
                <Navigation />
                <main id="main-content">
                    <HeroSection />
                    <AboutSection />
                    <StatsSection />
                    <BenefitsSection />
                    <GallerySection />
                    <NewsSection />
                    <EventsSection />
                    <TeamSection />
                    <PartnersSection />
                    <TestimonialsSection />
                    <FAQSection />
                    <JoinSection />
                </main>
                <Footer />
            </div>
        </>
    );
}
