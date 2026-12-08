import { useLanguage } from '../../Contexts/LanguageContext';

function getSegments(text, language) {
    if (typeof Intl.Segmenter === 'function') {
        const segmenter = new Intl.Segmenter(language, {
            granularity: 'word',
        });

        return Array.from(
            segmenter.segment(text),
            ({ segment }) => segment,
        ).reduce((segments, segment) => {
            if (
                /^[,.;:!?%)\]、。！？）」』】…’”]+$/u.test(segment) &&
                segments.length
            ) {
                segments[segments.length - 1] += segment;
            } else {
                segments.push(segment);
            }

            return segments;
        }, []);
    }

    return text.split(/(\s+)/).filter(Boolean);
}

export default function AnimatedHeading({
    as: Heading = 'h2',
    className = '',
    id,
    text,
    parts,
}) {
    const { language } = useLanguage();
    const headingParts = parts || [{ text }];
    const accessibleText = text || headingParts.map((part) => part.text).join('');

    return (
        <Heading
            aria-label={accessibleText}
            className={className}
            data-word-reveal
            id={id}
        >
            {headingParts.map((part, partIndex) => {
                const words = getSegments(part.text, language).map(
                    (segment, index) => (
                        <span
                            aria-hidden="true"
                            className="word-mask"
                            key={`${partIndex}-${segment}-${index}`}
                        >
                            <span data-word>{segment}</span>
                        </span>
                    ),
                );

                return part.highlight ? (
                    <span
                        className="hero-highlight"
                        key={`highlight-${partIndex}`}
                    >
                        {words}
                    </span>
                ) : (
                    <span key={`part-${partIndex}`}>{words}</span>
                );
            })}
        </Heading>
    );
}
