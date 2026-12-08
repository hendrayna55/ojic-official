import { useLanguage } from '@/Contexts/LanguageContext';
import AnimatedHeading from '../../Components/AnimatedHeading';

export default function FAQSection() {
    const { copy } = useLanguage();

    return (
        <section aria-labelledby="faq-heading" className="section faq-section" id="faq">
            <div className="content-width faq-grid">
                <div className="faq-intro">
                    <p className="eyebrow">{copy.faq.eyebrow}</p>
                    <AnimatedHeading
                        className="section-title"
                        id="faq-heading"
                        text={copy.faq.title}
                    />
                    <p className="section-description">
                        {copy.faq.description}
                    </p>
                </div>
                <div className="faq-list">
                    {copy.faq.items.map((item, index) => (
                        <details className="faq-item" key={item.question}>
                            <summary>
                                <span>{item.question}</span>
                                <span aria-hidden="true" className="faq-number">
                                    0{index + 1}
                                </span>
                            </summary>
                            <p>{item.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
