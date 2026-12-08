import { useLanguage } from '@/Contexts/LanguageContext';
import SectionHeading from '../../Components/SectionHeading';

export default function PartnersSection() {
    const { copy } = useLanguage();

    return (
        <section
            aria-labelledby="partners-heading"
            className="partners-section"
        >
            <div className="content-width">
                <SectionHeading
                    centered
                    description={copy.partners.description}
                    eyebrow={copy.partners.eyebrow}
                    id="partners-heading"
                    title={copy.partners.title}
                />
                <ul className="partner-list">
                    {copy.partners.names.map((name, index) => (
                        <li key={name}>
                            <span aria-hidden="true" className="partner-symbol">
                                {['◉', '◇', '✳', '△'][index]}
                            </span>
                            {name}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
