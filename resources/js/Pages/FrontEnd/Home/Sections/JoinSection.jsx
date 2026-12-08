import { useLanguage } from '@/Contexts/LanguageContext';
import AnimatedHeading from '../../Components/AnimatedHeading';

export default function JoinSection() {
    const { copy } = useLanguage();

    return (
        <section aria-labelledby="join-heading" className="join-section" id="join">
            <div className="join-shape join-shape-one" aria-hidden="true" />
            <div className="join-shape join-shape-two" aria-hidden="true" />
            <div className="content-width join-content">
                <p className="eyebrow">{copy.join.eyebrow}</p>
                <AnimatedHeading
                    className="section-title"
                    id="join-heading"
                    text={copy.join.title}
                />
                <p>{copy.join.description}</p>
                <a className="button button-light" href="#events">
                    {copy.join.button}
                    <span aria-hidden="true">↗</span>
                </a>
                <small>{copy.join.note}</small>
            </div>
        </section>
    );
}
