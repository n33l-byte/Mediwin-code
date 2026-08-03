import { motion } from "framer-motion";

const ECG_PATH =
    "M0 50 H110 L128 50 144 18 166 84 182 50 H250 L266 50 282 8 306 92 322 50 H410 L426 50 442 24 462 78 476 50 H600";

const ECGLine = ({ className = "", stroke = "#0F766E", delay = 0.6, animate = true }) => (
    <svg viewBox="0 0 600 100" fill="none" className={className} preserveAspectRatio="none" aria-hidden="true">
        <motion.path
            d={ECG_PATH}
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            {...(animate
                ? { animate: { pathLength: 1, opacity: 1 } }
                : { whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true } })}
            transition={{ duration: 2.4, delay, ease: "easeInOut" }}
        />
    </svg>
);

export default ECGLine;
