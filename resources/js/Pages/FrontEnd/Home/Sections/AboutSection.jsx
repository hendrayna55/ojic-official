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
                            height="720"
                            loading="lazy"
                            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85"
                            width="1000"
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
                    <div className="about-purpose">
                        <article>
                            <h3>{copy.about.missionLabel}</h3>
                            <p>{copy.about.mission}</p>
                        </article>
                        <article>
                            <h3>{copy.about.visionLabel}</h3>
                            <p>{copy.about.vision}</p>
                        </article>
                    </div>
                    <p className="about-note">
                        <span aria-hidden="true">↗</span> {copy.about.note}
                    </p>
                </div>
            </div>
            <div className="content-width about-values">
                <h3 className="about-values-heading">{copy.about.valuesHeading}</h3>
                <ul className="about-values-grid">
                    {copy.about.values.map((value, index) => (
                        <li key={value.title}>
                            <span aria-hidden="true">
                                0{index + 1}
                            </span>
                            <h4>{value.title}</h4>
                            <p>{value.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
