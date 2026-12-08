import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { annotate } from 'rough-notation';

export default function HighlightedText({ children, className = '' }) {
    const textRef = useRef(null);
    const isInView = useInView(textRef, { once: true, amount: 0.7 });
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (!isInView || !textRef.current) {
            return undefined;
        }

        const annotation = annotate(textRef.current, {
            type: 'highlight',
            color: 'rgba(227, 39, 51, 0.22)',
            padding: [1, 5],
            iterations: 1,
            animate: !shouldReduceMotion,
            animationDuration: 700,
        });

        annotation.show();

        return () => annotation.remove();
    }, [isInView, shouldReduceMotion]);

    return (
        <span className={className} ref={textRef}>
            {children}
        </span>
    );
}
