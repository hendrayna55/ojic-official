import { useLanguage } from '@/Contexts/LanguageContext';
import AnimatedHeading from '../../Components/AnimatedHeading';
import RevealCard from '../../Components/RevealCard';

export default function AboutSection() {
    const { copy } = useLanguage();

    return (
        <section aria-labelledby="about-title" className="section about-section" id="about">
            <div className="content-width about-grid">
                <div className="about-visual">
                    <RevealCard className="about-photo-card">
                        <img
                            alt={copy.about.imageAlt}
                            loading="lazy"
                            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85"
                        />
                        <div className="about-photo-caption">
                            <span>OJIC</span>
                            <span>{copy.about.imageCaption}</span>
                        </div>
                    </RevealCard>
                    <div className="about-stamp" aria-hidden="true">
                        <span>{copy.about.stamp}</span>
                        <span>{copy.about.stampSub}</span>
                    </div>
                </div>
                <div className="about-copy">
                    <p className="eyebrow">{copy.about.eyebrow}</p>
                    <AnimatedHeading
                        className="section-title"
                        id="about-title"
                        text={copy.about.title}
                    />
                    <p className="section-description">{copy.about.description}</p>
                    <p className="about-secondary">{copy.about.secondary}</p>
                    <p className="about-note">
                        <span aria-hidden="true">↗</span> {copy.about.note}
                    </p>
                </div>
            </div>
        </section>
    );
}
