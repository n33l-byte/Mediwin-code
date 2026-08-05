import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    return (
        <motion.div
            data-testid="scroll-progress"
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 h-[3px] bg-teal-700 origin-left z-[60]"
            style={{ scaleX }}
        />
    );
};

export default ScrollProgress;
