import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Hospital, Award, Star, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import ECGLine from "@/components/ECGLine";
import Facilities from "@/components/Facilities";
import { useLang } from "@/context/LanguageContext";
import { useSEO } from "@/hooks/useSEO";

const PORTRAIT = "/images/dr-rohit-bhagat-hospital.webp";

const CREDENTIALS = [
    { icon: GraduationCap, title: "cr1t", text: "cr1x" },
    { icon: Hospital, title: "cr2t", text: "cr2x" },
    { icon: Award, title: "cr3t", text: "cr3x" },
    { icon: BadgeCheck, title: "cr4t", text: "cr4x" },
];

const EXP_START_YEAR = 2013;

const STATS = [
    { value: `${new Date().getFullYear() - EXP_START_YEAR}+`, label: "st1" },
    { value: "5.0", label: "st2" },
    { value: "202", label: "st3" },
    { value: "24×7", label: "st4" },
];

const About = () => {
    const { t } = useLang();
    useSEO({
        title: "About Us — Doctors & Facilities | Mediwin Hospital, Ghaziabad",
        description: "Meet the doctors of Mediwin Hospital, Raj Nagar, Ghaziabad — Dr. Rohit Bhagat (Medicine & Cardiology) and Dr. Gunjan Gulati (Gynaecology). See our facilities, NICU and operation theatre.",
    });
    return (
        <main id="main-content" tabIndex={-1} className="pt-32 md:pt-40" data-testid="about-page">
            <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24 md:pb-32 relative">
                <ECGLine className="absolute top-0 left-0 w-full h-20 opacity-[0.12] pointer-events-none" animate={false} />
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
                    <div className="md:col-span-7">
                        <Reveal>
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-8">{t("ab.overline")}</p>
                            <h1 className="font-display font-black tracking-tighter leading-[0.9] text-[#042F2E] text-5xl sm:text-6xl lg:text-7xl" data-testid="about-heading">
                                Dr. Rohit<br />Bhagat
                            </h1>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="mt-8 max-w-lg text-base md:text-lg font-medium leading-relaxed text-slate-600" data-testid="about-intro">
                                {t("ab.intro")}
                            </p>
                        </Reveal>
                    </div>
                    <Reveal delay={0.15} className="md:col-span-5">
                        <div className="relative">
                            <div className="absolute -top-4 -right-4 w-full h-full rounded-t-[999px] border border-teal-700/30" aria-hidden="true" />
                            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl aspect-[4/5]">
                                <img src={PORTRAIT} alt="Portrait of Dr. Rohit Bhagat" className="w-full h-full object-cover" data-testid="about-portrait" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/40 via-transparent to-transparent" />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Hospital + Our Doctors */}
            <section className="bg-white border-y border-teal-900/10 py-24 md:py-32" data-testid="our-doctors-section">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("hosp.overline")}</p>
                        <p className="max-w-3xl text-base md:text-lg font-medium leading-relaxed text-slate-600" data-testid="hospital-intro">
                            {t("hosp.text")}
                        </p>
                    </Reveal>
                    <Reveal delay={0.05}>
                        <p className="mt-16 text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("doc.overline")}</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                            {t("doc.heading")}
                        </h2>
                    </Reveal>
                    <div className="mt-14 space-y-6">
                        <Reveal>
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-[#FAFAFA] border border-teal-900/10 rounded-2xl p-8 md:p-10 items-center" data-testid="doctor-card-rohit">
                                <div className="md:col-span-3">
                                    <div className="overflow-hidden rounded-xl aspect-square">
                                        <img src="/images/dr-rohit-bhagat-card.webp" alt="Dr. Rohit Bhagat — Physician and Cardiologist, Mediwin Hospital" className="w-full h-full object-cover" loading="lazy" />
                                    </div>
                                </div>
                                <div className="md:col-span-6">
                                    <span className="inline-block text-[11px] font-bold uppercase tracking-[0.15em] bg-teal-700 text-white px-3 py-1 rounded-full mb-4">{t("doc.featured")}</span>
                                    <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#042F2E]">Dr. Rohit Bhagat</h3>
                                    <p className="mt-1 text-sm font-bold text-teal-700">MBBS, MD — General Medicine</p>
                                    <p className="mt-3 text-sm font-medium text-slate-600 leading-relaxed">{t("doc.rohitRole")}</p>
                                    <p className="mt-2 text-sm font-semibold text-slate-500">{t("doc.rohitExp")}</p>
                                </div>
                                <div className="md:col-span-3 md:text-right">
                                    <Link to="/contact" data-testid="doctor-book-rohit"
                                        className="group inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] text-white font-bold px-6 py-3.5 rounded-full transition-colors duration-300 active:scale-95">
                                        {t("doc.book")}
                                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-[#FAFAFA] border border-teal-900/10 rounded-2xl p-8 md:p-10 items-center" data-testid="doctor-card-gunjan">
                                <div className="md:col-span-3">
                                    <div className="overflow-hidden rounded-xl aspect-square">
                                        <img src="/images/dr-gunjan-gulati-card.webp" alt="Dr. Gunjan Gulati — Gynecologist and Obstetrician, Mediwin Hospital" className="w-full h-full object-cover" loading="lazy" data-testid="gunjan-photo" />
                                    </div>
                                </div>
                                <div className="md:col-span-6">
                                    <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#042F2E]">Dr. Gunjan Gulati</h3>
                                    <p className="mt-1 text-sm font-bold text-teal-700">{t("doc.gunjanQual")}</p>
                                    <p className="mt-3 text-sm font-medium text-slate-600 leading-relaxed">{t("doc.gunjanRole")}</p>
                                    <p className="mt-2 text-sm font-semibold text-slate-500">{t("doc.gunjanExp")}</p>
                                    <p className="mt-1 text-sm font-semibold text-slate-500">{t("doc.gunjanFee")}</p>
                                </div>
                                <div className="md:col-span-3 md:text-right">
                                    <Link to="/contact" data-testid="doctor-book-gunjan"
                                        className="group inline-flex items-center gap-2 border border-teal-900/20 hover:border-teal-700 text-[#042F2E] font-bold px-6 py-3.5 rounded-full transition-colors duration-300 active:scale-95">
                                        {t("doc.book")}
                                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <Facilities />

            <section className="py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("ab.credOverline")}</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                            {t("ab.credHeading")}
                        </h2>
                    </Reveal>
                    <div className="mt-16 space-y-0">
                        {CREDENTIALS.map((c, i) => (
                            <Reveal key={c.title} delay={i * 0.08}>
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start py-10 border-t border-teal-900/10 group">
                                    <span className="md:col-span-1">
                                        <c.icon className="w-8 h-8 text-teal-700 transition-transform duration-300 group-hover:scale-110" />
                                    </span>
                                    <div className="md:col-span-9">
                                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#042F2E]">{t(c.title)}</h3>
                                        <p className="mt-3 text-base md:text-lg font-medium leading-relaxed text-slate-600 max-w-2xl">{t(c.text)}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                    <Reveal delay={0.1}>
                        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-center border-t border-teal-900/10 pt-16" data-testid="about-award-highlight">
                            <div className="md:col-span-7 relative">
                                <div className="absolute -bottom-4 -right-4 w-full h-full border border-teal-700/30 rounded-2xl" aria-hidden="true" />
                                <div className="relative overflow-hidden rounded-2xl aspect-[3/2]">
                                    <img src="/images/dr-rohit-bhagat-award.webp" alt="Dr. Rohit Bhagat honoured as faculty at P3C-2024" className="w-full h-full object-cover" loading="lazy" data-testid="about-award-image" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/40 via-transparent to-transparent" />
                                </div>
                            </div>
                            <div className="md:col-span-5">
                                <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-4">{t("ab.awardOverline")}</p>
                                <p className="font-display text-xl md:text-2xl font-bold tracking-tight leading-snug text-[#042F2E]">{t("ab.awardCaption")}</p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
                <Reveal>
                    <blockquote className="max-w-3xl" data-testid="about-quote">
                        <p className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-[#042F2E]">
                            {t("ab.quote")}
                        </p>
                        <footer className="mt-8 flex items-center gap-3">
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-teal-700 text-teal-700" />
                                ))}
                            </div>
                            <span className="text-sm font-semibold text-slate-500">{t("ab.quoteAuthor")}</span>
                        </footer>
                    </blockquote>
                </Reveal>

                <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {STATS.map((s, i) => (
                        <Reveal key={s.label} delay={i * 0.08}>
                            <div className="bg-white border border-teal-900/10 rounded-xl p-8" data-testid={`about-stat-${i}`}>
                                <p className="font-display text-5xl font-black tracking-tighter text-teal-700">{s.value}</p>
                                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{t(s.label)}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.1} className="mt-20">
                    <Link
                        to="/contact"
                        data-testid="about-book-button"
                        className="btn-primary group inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] text-white font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95"
                    >
                        {t("ab.book")}
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </Reveal>
            </section>
        </main>
    );
};

export default About;
