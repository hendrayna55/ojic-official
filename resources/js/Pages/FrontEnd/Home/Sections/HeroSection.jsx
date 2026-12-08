import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/Contexts/LanguageContext';
import AnimatedHeading from '../../Components/AnimatedHeading';
import { galleryImages } from '@/Data/media';

export default function HeroSection() {
    const { copy, language } = useLanguage();
    const [activeExperienceIndex, setActiveExperienceIndex] = useState(0);
    const [hasChangedExperience, setHasChangedExperience] = useState(false);
    const shouldReduceMotion = useReducedMotion();
    const wordSpace = language === 'ja' ? '' : ' ';
    const activeExperience = copy.hero.experiences[activeExperienceIndex];
    const activeImage = galleryImages[activeExperienceIndex];

    const chooseExperience = (index) => {
        if (index === activeExperienceIndex) {
            return;
        }

        setActiveExperienceIndex(index);
        setHasChangedExperience(true);
    };

    return (
        <section aria-labelledby="hero-title" className="hero-section" id="top">
            <div className="hero-grid content-width">
                <div className="hero-copy">
                    <p className="eyebrow hero-eyebrow">
                        <span className="eyebrow-dot" />
                        {copy.hero.eyebrow}
                    </p>
                    <AnimatedHeading
                        as="h1"
                        className="hero-title"
                        id="hero-title"
                        parts={[
                            { text: `${copy.hero.before}${wordSpace}` },
                            { text: copy.hero.highlight, highlight: true },
                            ...(copy.hero.after
                                ? [
                                      {
                                          text: `${wordSpace}${copy.hero.after}`,
                                      },
                                  ]
                                : []),
                        ]}
                    />
                    <p className="hero-description">{copy.hero.description}</p>
                    <div className="hero-actions">
                        <a className="button button-red" href="#events">
                            {copy.hero.eventsCta}
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>

                <div className="hero-visual">
                    <figure className="hero-story-card">
                        <AnimatePresence initial={false} mode="wait">
                            <motion.img
                                key={activeImage}
                                alt={activeExperience.imageAlt}
                                animate={{ opacity: 1, scale: 1 }}
                                className="hero-photo"
                                exit={
                                    shouldReduceMotion
                                        ? undefined
                                        : { opacity: 0 }
                                }
                                fetchpriority={
                                    activeExperienceIndex === 0
                                        ? 'high'
                                        : undefined
                                }
                                height="1000"
                                initial={
                                    shouldReduceMotion ||
                                    activeExperienceIndex === 0
                                        ? false
                                        : { opacity: 0, scale: 1.025 }
                                }
                                src={activeImage}
                                transition={{
                                    duration: shouldReduceMotion ? 0 : 0.3,
                                    ease: 'easeOut',
                                }}
                                width="1000"
                            />
                        </AnimatePresence>
                    </figure>
                </div>

                <div className="hero-interaction">
                    <fieldset className="hero-experience-fieldset">
                        <legend className="hero-prompt">
                            {copy.hero.prompt}
                        </legend>
                        <div className="hero-experience-list">
                            {copy.hero.experiences.map(
                                (experience, index) => {
                                    const isActive =
                                        index === activeExperienceIndex;

                                    return (
                                        <label
                                            className={`hero-experience${isActive ? ' is-selected' : ''}`}
                                            htmlFor={`hero-experience-${index}`}
                                            key={experience.label}
                                        >
                                            <input
                                                checked={isActive}
                                                className="hero-experience-input"
                                                id={`hero-experience-${index}`}
                                                name="hero-experience"
                                                onChange={() =>
                                                    chooseExperience(index)
                                                }
                                                type="radio"
                                                value={index}
                                            />
                                            <span className="hero-experience-number">
                                                {String(index + 1).padStart(
                                                    2,
                                                    '0',
                                                )}
                                            </span>
                                            <strong>{experience.label}</strong>
                                            <span
                                                aria-hidden="true"
                                                className="hero-experience-mark"
                                            >
                                                {isActive ? '✓' : '↗'}
                                            </span>
                                        </label>
                                    );
                                },
                            )}
                        </div>
                    </fieldset>
                    <span
                        aria-atomic="true"
                        aria-live="polite"
                        className="sr-only"
                    >
                        {hasChangedExperience &&
                            `${copy.hero.experienceAnnouncement}: ${activeExperience.label}. ${activeExperience.description}`}
                    </span>
                </div>
            </div>
            <div
                aria-hidden="true"
                className="hero-decoration hero-decoration-one"
            />
            <div
                aria-hidden="true"
                className="hero-decoration hero-decoration-two"
            />
        </section>
    );
}
