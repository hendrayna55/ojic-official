import { useLanguage } from '@/Contexts/LanguageContext';
import RevealCard from '../../Components/RevealCard';
import SectionHeading from '../../Components/SectionHeading';

export default function BenefitsSection() {
    const { copy } = useLanguage();

    return (
        <section
            aria-labelledby="benefits-heading"
            className="section benefits-section"
            id="benefits"
        >
            <div className="content-width">
                <SectionHeading
                    description={copy.benefits.description}
                    eyebrow={copy.benefits.eyebrow}
                    id="benefits-heading"
                    title={copy.benefits.title}
                />
                <div className="benefit-grid">
                    {copy.benefits.items.map((item) => (
                        <RevealCard className="benefit-card" key={item.number}>
                            <span className="benefit-number">{item.number}</span>
                            <span aria-hidden="true" className="benefit-mark">
                                ↗
                            </span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </RevealCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
