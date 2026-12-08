import { useLanguage } from '@/Contexts/LanguageContext';
import { galleryImages } from '@/Data/media';
import RevealCard from '../../Components/RevealCard';
import SectionHeading from '../../Components/SectionHeading';

export default function GallerySection() {
    const { copy } = useLanguage();

    return (
        <section
            aria-labelledby="gallery-heading"
            className="section gallery-section"
            id="stories"
        >
            <div className="content-width">
                <SectionHeading
                    description={copy.gallery.description}
                    eyebrow={copy.gallery.eyebrow}
                    id="gallery-heading"
                    title={copy.gallery.title}
                />
                <div className="gallery-grid">
                    {copy.gallery.items.map((item, index) => (
                        <RevealCard
                            className={`gallery-card gallery-card-${index + 1}`}
                            key={item.label}
                        >
                            <img
                                alt={item.alt}
                                height="900"
                                loading="lazy"
                                sizes="(max-width: 700px) 100vw, 50vw"
                                src={galleryImages[index]}
                                width="1000"
                            />
                            <div className="gallery-caption">
                                <span>{item.label}</span>
                                <span aria-hidden="true">↗</span>
                            </div>
                        </RevealCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
