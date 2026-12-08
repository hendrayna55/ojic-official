import { useLanguage } from '@/Contexts/LanguageContext';
import AnimatedHeading from '../../Components/AnimatedHeading';
import RevealCard from '../../Components/RevealCard';

export default function StatsSection() {
    const { copy } = useLanguage();

    return (
        <section aria-labelledby="stats-title" className="stats-section">
            <div className="content-width">
                <div className="stats-intro">
                    <p className="eyebrow">{copy.stats.eyebrow}</p>
                    <AnimatedHeading
                        className="stats-title"
                        id="stats-title"
                        text={copy.stats.title}
                    />
                    <p className="stats-description">{copy.stats.description}</p>
                </div>
                <div className="stats-grid">
                    {copy.stats.items.map((item, index) => (
                        <RevealCard className="stat-card" key={item.label}>
                            <p className="stat-value">{item.value}</p>
                            <p className="stat-label">{item.label}</p>
                            <span aria-hidden="true" className="stat-index">
                                0{index + 1}
                            </span>
                        </RevealCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
