import { motion, useReducedMotion } from 'motion/react';

export default function RevealCard({ children, className = '' }) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.18 }}
            whileHover={shouldReduceMotion ? undefined : { y: -5 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    );
}
