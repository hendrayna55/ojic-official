import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function useHomepageAnimations(language) {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined;
        }

        gsap.registerPlugin(ScrollTrigger);

        const animationContext = gsap.context(() => {
            gsap.utils.toArray('[data-word-reveal]').forEach((heading) => {
                const words = heading.querySelectorAll('[data-word]');

                gsap.from(words, {
                    autoAlpha: 0,
                    yPercent: 40,
                    duration: 0.7,
                    stagger: 0.045,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: heading,
                        start: 'top 88%',
                        once: true,
                    },
                });
            });
        });
        ScrollTrigger.refresh();

        return () => animationContext.revert();
    }, [language]);
}
