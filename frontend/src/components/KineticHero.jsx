import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Phone } from "lucide-react";
import ECGLine from "./ECGLine";
import { useLang } from "@/context/LanguageContext";

const LINE_KEYS = ["hero.line1", "hero.line2", "hero.line3"];
const PORTRAIT = "/images/mediwin-hospital-hero.webp";

const KineticHero = () => {
    const { t } = useLang();
    const LINES = LINE_KEYS.map((k) => t(k));
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const yPortrait = useTransform(scrollYProgress, [0, 1], [0, 110]);
    const yText = useTransform(scrollYProgress, [0, 1], [0, -70]);

    return (
        <section ref={ref} className="relative overflow-hidden pt-32 md:pt-40 pb-16 md:pb-24" data-testid="hero-section">
            <ECGLine className="absolute top-24 left-0 w-full h-24 opacity-[0.14] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-end relative">
                <motion.div style={{ y: yText }} className="md:col-span-7 relative z-10">
                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.05 }}
                        className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-8"
                        data-testid="hero-overline"
                    >
                        {t("hero.overline")}
                    </motion.p>

                    <h1 className="font-display font-black tracking-tighter leading-[0.9] text-[#042F2E] text-6xl sm:text-7xl lg:text-8xl" data-testid="hero-heading">
                        {LINES.map((line, i) => (
                            <span key={line} className="block overflow-hidden pb-1">
                                <motion.span
                                    className="block"
                                    initial={{ y: "110%" }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.65, delay: 0.12 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    {i === 2 ? <span className="text-teal-700">{line}</span> : line}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.45 }}
                        className="mt-8 max-w-md text-base md:text-lg font-medium leading-relaxed text-slate-600"
                        data-testid="hero-subtext"
                    >
                        {t("hero.sub")}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.58 }}
                        className="mt-10 flex flex-wrap items-center gap-4"
                    >
                        <Link
                            to="/contact"
                            data-testid="hero-book-button"
                            className="btn-primary group inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] text-white font-bold px-7 py-4 rounded-full transition-colors duration-300 active:scale-95"
                        >
                            {t("hero.book")}
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        <a
                            href="tel:+918921493297"
                            data-testid="hero-call-button"
                            className="group inline-flex items-center gap-2 border border-teal-900/20 hover:border-teal-700 text-[#042F2E] font-bold px-7 py-4 rounded-full transition-colors duration-300 active:scale-95"
                        >
                            <Phone className="w-4 h-4 text-teal-700 transition-transform duration-300 group-hover:-rotate-12" />
                            {t("hero.call")}
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.72 }}
                        className="mt-12 flex items-center gap-3"
                        data-testid="hero-rating"
                    >
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-teal-700 text-teal-700" />
                            ))}
                        </div>
                        <span className="text-sm font-semibold text-slate-600">{t("hero.rating")}</span>
                    </motion.div>
                </motion.div>

                <motion.div style={{ y: yPortrait }} className="md:col-span-5 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                    >
                        <div className="absolute -top-4 -left-4 w-full h-full rounded-t-[999px] border border-teal-700/30" aria-hidden="true" />
                        <div className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl aspect-[4/5] bg-teal-50">
                            <img
                                src={PORTRAIT}
                                alt="Mediwin Hospital — Multi-speciality hospital in Raj Nagar, Ghaziabad"
                                className="w-full h-full object-cover"
                                fetchpriority="high"
                                data-testid="hero-portrait"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/40 via-transparent to-transparent" />
                        </div>
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md rounded-full px-5 py-2.5 flex items-center gap-2 border border-teal-900/10">
                            <span className="w-2 h-2 rounded-full bg-teal-600 animate-pulse" />
                            <span className="text-xs font-bold text-[#042F2E] tracking-wide">{t("hero.badge")}</span>
                        </div>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute -left-4 md:-left-10 bottom-16 bg-white/90 backdrop-blur-md rounded-2xl px-4 py-3 flex items-center gap-3 border border-teal-900/10 shadow-lg shadow-teal-900/5"
                            data-testid="hero-gunjan-card"
                        >
                            <span className="flex -space-x-3">
                                <img src="/images/dr-rohit-bhagat-card.webp" alt="Dr. Rohit Bhagat" className="w-11 h-11 rounded-full object-cover border-2 border-white" />
                                <img src="/images/dr-gunjan-gulati-card.webp" alt="Dr. Gunjan Gulati" className="w-11 h-11 rounded-full object-cover border-2 border-white" />
                            </span>
                            <span className="leading-tight">
                                <span className="block text-xs font-bold text-[#042F2E]">{t("hero.doctors")}</span>
                                <span className="block text-[11px] font-semibold text-teal-700">{t("hero.doctorsRole")}</span>
                            </span>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default KineticHero;
