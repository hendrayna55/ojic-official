import { useLanguage } from '@/Contexts/LanguageContext';
import RevealCard from '../../Components/RevealCard';
import SectionHeading from '../../Components/SectionHeading';

export default function EventsSection() {
    const { copy } = useLanguage();

    return (
        <section
            aria-labelledby="events-heading"
            className="section events-section"
            id="events"
        >
            <div className="content-width">
                <SectionHeading
                    description={copy.events.description}
                    eyebrow={copy.events.eyebrow}
                    id="events-heading"
                    title={copy.events.title}
                />
                <div className="event-list">
                    {copy.events.items.map((item) => (
                        <RevealCard className="event-card" key={item.title}>
                            <time className="event-date" dateTime={item.dateTime}>
                                <span>{item.month}</span>
                                <strong>{item.day}</strong>
                            </time>
                            <div className="event-details">
                                <p className="event-type">{item.type}</p>
                                <h3>{item.title}</h3>
                                <p className="event-place">
                                    <span aria-hidden="true">⌖</span> {item.place}
                                    <span aria-hidden="true">·</span> {item.time}
                                </p>
                            </div>
                            <a className="button button-outline" href="#join">
                                {copy.events.details}
                                <span aria-hidden="true">↗</span>
                            </a>
                        </RevealCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
