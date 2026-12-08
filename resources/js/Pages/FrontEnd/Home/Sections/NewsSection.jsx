import { useLanguage } from '@/Contexts/LanguageContext';
import { storyImages } from '@/Data/media';
import RevealCard from '../../Components/RevealCard';
import SectionHeading from '../../Components/SectionHeading';

export default function NewsSection() {
    const { copy } = useLanguage();

    return (
        <section
            aria-labelledby="news-heading"
            className="section news-section"
            id="news"
        >
            <div className="content-width">
                <SectionHeading
                    description={copy.news.description}
                    eyebrow={copy.news.eyebrow}
                    id="news-heading"
                    title={copy.news.title}
                />
                <div className="news-grid">
                    {copy.news.items.map((item, index) => (
                        <RevealCard className="news-card" key={item.title}>
                            <img alt="" loading="lazy" src={storyImages[index]} />
                            <div className="news-content">
                                <div className="news-meta">
                                    <span>{item.category}</span>
                                    <time dateTime={item.dateTime}>{item.date}</time>
                                </div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <a className="text-link" href="#news">
                                    {copy.news.readMore}
                                    <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        </RevealCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
