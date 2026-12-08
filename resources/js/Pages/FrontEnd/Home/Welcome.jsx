import { Head } from '@inertiajs/react';
import { useLanguage } from '@/Contexts/LanguageContext';
import FrontEndLayout from '@/Layouts/FrontEndLayout';
import AboutSection from './Sections/AboutSection';
import BenefitsSection from './Sections/BenefitsSection';
import EventsSection from './Sections/EventsSection';
import FAQSection from './Sections/FAQSection';
import GallerySection from './Sections/GallerySection';
import HeroSection from './Sections/HeroSection';
import JoinSection from './Sections/JoinSection';
import NewsSection from './Sections/NewsSection';
import PartnersSection from './Sections/PartnersSection';
import StatsSection from './Sections/StatsSection';
import TeamSection from './Sections/TeamSection';
import TestimonialsSection from './Sections/TestimonialsSection';
import useHomepageAnimations from '../Hooks/useHomepageAnimations';

export default function Welcome() {
    const { copy, language } = useLanguage();

    useHomepageAnimations(language);

    return (
        <FrontEndLayout>
            <Head title={copy.meta.title}>
                <meta name="description" content={copy.meta.description} />
                <meta property="og:title" content={copy.meta.title} />
                <meta property="og:description" content={copy.meta.description} />
                <meta property="og:type" content="website" />
            </Head>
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
        </FrontEndLayout>
    );
}
