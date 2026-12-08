import { useLanguage } from '../../Contexts/LanguageContext';
import { memberImages } from '../data/media';
import RevealCard from './RevealCard';
import SectionHeading from './SectionHeading';

export default function TestimonialsSection() {
    const { copy } = useLanguage();

    return (
        <section
            aria-labelledby="testimonials-heading"
            className="section testimonials-section"
        >
            <div className="content-width">
                <SectionHeading
                    description={copy.testimonials.description}
                    eyebrow={copy.testimonials.eyebrow}
                    id="testimonials-heading"
                    title={copy.testimonials.title}
                />
                <div className="testimonial-grid">
                    {copy.testimonials.items.map((item, index) => (
                        <RevealCard className="testimonial-card" key={item.name}>
                            <span aria-hidden="true" className="quote-mark">
                                “
                            </span>
                            <blockquote>{item.quote}</blockquote>
                            <div className="testimonial-person">
                                <img alt="" loading="lazy" src={memberImages[index]} />
                                <div>
                                    <p>{item.name}</p>
                                    <span>{item.detail}</span>
                                </div>
                            </div>
                        </RevealCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
