import AnimatedHeading from './AnimatedHeading';

export default function SectionHeading({
    eyebrow,
    title,
    description,
    centered = false,
    id,
}) {
    return (
        <div
            aria-labelledby={id}
            className={`section-heading${centered ? ' section-heading-centered' : ''}`}
        >
            <p className="eyebrow">{eyebrow}</p>
            <AnimatedHeading className="section-title" id={id} text={title} />
            {description && <p className="section-description">{description}</p>}
        </div>
    );
}
