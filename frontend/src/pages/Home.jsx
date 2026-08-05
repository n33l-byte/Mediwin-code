import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowRight, ArrowUpRight, Star, Quote, HeartPulse, ShieldCheck, Droplets, Gauge } from "lucide-react";
import KineticHero from "@/components/KineticHero";
import EditorialMarquee from "@/components/EditorialMarquee";
import HealthTips from "@/components/HealthTips";
import Specialities from "@/components/Specialities";
import { Reveal } from "@/components/Reveal";
import AppointmentForm from "@/components/AppointmentForm";
import { useLang } from "@/context/LanguageContext";
import { useSEO } from "@/hooks/useSEO";

const CHAPTERS = [
    { n: "01", title: "m1t", text: "m1x" },
    { n: "02", title: "m2t", text: "m2x" },
    { n: "03", title: "m3t", text: "m3x" },
];

const SERVICES_TEASER = [
    { icon: HeartPulse, title: "s1t", text: "s1x" },
    { icon: ShieldCheck, title: "s2t", text: "s2x" },
    { icon: Droplets, title: "s3t", text: "s3x" },
    { icon: Gauge, title: "s4t", text: "s4x" },
];

const REVIEWS = [
    { name: "Rishabh Yadav", text: "rev1" },
    { name: "Amit Mehra", text: "rev2" },
];

const PORTRAIT = "/images/dr-rohit-bhagat-wide.webp";

const Home = () => {
    const { t } = useLang();
    useSEO({
        title: "Mediwin Hospital — Multi-Speciality Hospital in Raj Nagar, Ghaziabad",
        description: "Mediwin Hospital, Raj Nagar, Ghaziabad — Dr. Rohit Bhagat (Physician & Cardiologist) and Dr. Gunjan Gulati (Gynecologist & Infertility Specialist). Open 24 hours. Call 089214 93297.",
    });
    const [live, setLive] = useState(null);

    useEffect(() => {
        axios
            .get(`${process.env.REACT_APP_BACKEND_URL}/api/reviews`)
            .then((r) => {
                if (r.data?.configured && r.data.reviews?.length) setLive(r.data);
            })
            .catch(() => {});
    }, []);

    return (
        <main id="main-content" tabIndex={-1} data-testid="home-page">
            <KineticHero />
            <EditorialMarquee />

            {/* About teaser */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                <Reveal className="md:col-span-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative mt-8">
                            <div className="absolute -bottom-3 -right-3 w-full h-full border border-teal-700/30 rounded-2xl" aria-hidden="true" />
                            <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                                <img src="/images/dr-rohit-bhagat-card.webp" alt="Dr. Rohit Bhagat — Physician and Cardiologist" className="w-full h-full object-cover" loading="lazy" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/50 via-transparent to-transparent" />
                                <p className="absolute bottom-3 left-3 text-white text-xs font-bold leading-tight">Dr. Rohit Bhagat</p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -bottom-3 -right-3 w-full h-full border border-teal-700/30 rounded-2xl" aria-hidden="true" />
                            <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                                <img src="/images/dr-gunjan-gulati-card.webp" alt="Dr. Gunjan Gulati — Gynecologist and Obstetrician" className="w-full h-full object-cover" loading="lazy" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/50 via-transparent to-transparent" />
                                <p className="absolute bottom-3 left-3 text-white text-xs font-bold leading-tight">Dr. Gunjan Gulati</p>
                            </div>
                        </div>
                    </div>
                </Reveal>
                <div className="md:col-span-6 md:col-start-7">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("home.doctorOverline")}</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                            {t("home.doctorHeading")}
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="mt-8 text-base md:text-lg font-medium leading-relaxed text-slate-600">
                            {t("home.doctorText")}
                        </p>
                        <Link
                            to="/about"
                            data-testid="home-about-link"
                            className="group mt-8 inline-flex items-center gap-2 text-teal-700 font-bold border-b-2 border-teal-700/30 hover:border-teal-700 pb-1 transition-colors"
                        >
                            {t("home.doctorLink")}
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                    </Reveal>
                </div>
            </section>

            <Specialities />

            {/* Manifesto chapters */}
            <section className="bg-white border-y border-teal-900/10 py-24 md:py-32" data-testid="manifesto-section">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("manifesto.overline")}</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E] max-w-xl">
                            {t("manifesto.heading")}
                        </h2>
                    </Reveal>
                    <div className="mt-16 md:mt-20 space-y-0">
                        {CHAPTERS.map((c, i) => (
                            <Reveal key={c.n} delay={i * 0.08}>
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start py-10 md:py-14 border-t border-teal-900/10 group">
                                    <span className="md:col-span-2 font-display text-5xl md:text-6xl font-black text-teal-700/20 group-hover:text-teal-700/50 transition-colors duration-500">
                                        {c.n}
                                    </span>
                                    <div className="md:col-span-8">
                                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#042F2E]">{t(c.title)}</h3>
                                        <p className="mt-4 text-base md:text-lg font-medium leading-relaxed text-slate-600 max-w-2xl">{t(c.text)}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services teaser */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
                <Reveal className="flex flex-wrap items-end justify-between gap-6 mb-14">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("serv.overline")}</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                            {t("serv.heading")}
                        </h2>
                    </div>
                    <Link
                        to="/services"
                        data-testid="home-services-link"
                        className="group inline-flex items-center gap-2 text-teal-700 font-bold border-b-2 border-teal-700/30 hover:border-teal-700 pb-1 transition-colors"
                    >
                        {t("serv.link")}
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {SERVICES_TEASER.map((s, i) => (
                        <Reveal key={s.title} delay={i * 0.08}>
                            <Link
                                to="/services"
                                data-testid={`home-service-card-${s.title.toLowerCase().replace(/\s+/g, "-")}`}
                                className="group block bg-white border border-teal-900/10 rounded-xl p-8 h-full hover:border-teal-700/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10 transition-all duration-300"
                            >
                                <s.icon className="w-8 h-8 text-teal-700 mb-6 transition-transform duration-300 group-hover:scale-110" />
                                <h3 className="font-display text-xl font-bold tracking-tight text-[#042F2E]">{t(s.title)}</h3>
                                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">{t(s.text)}</p>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* Reviews */}
            <section className="bg-[#042F2E] text-white py-24 md:py-32" data-testid="reviews-section">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <Reveal className="flex flex-wrap items-end justify-between gap-8 mb-16">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-300 mb-6">{t("rev.overline")}</p>
                            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none">
                                {t("rev.heading")}
                            </h2>
                        </div>
                        <div className="flex items-center gap-4" data-testid="reviews-rating-badge">
                            <span className="font-display text-6xl font-black text-teal-300">{live ? live.rating : "5.0"}</span>
                            <div>
                                <div className="flex gap-0.5 mb-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-teal-300 text-teal-300" />
                                    ))}
                                </div>
                                <p className="text-sm text-teal-100/70 font-medium">{live ? `${live.userRatingCount} Google reviews` : t("rev.count")}</p>
                            </div>
                        </div>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {live
                            ? live.reviews.map((r, i) => (
                                <Reveal key={r.uri || i} delay={(i % 2) * 0.1}>
                                    <figure className="bg-white/5 border border-white/10 rounded-xl p-10 h-full" data-testid={`review-card-live-${i}`}>
                                        <div className="flex gap-0.5 mb-5">
                                            {[...Array(5)].map((_, s) => (
                                                <Star key={s} className={`w-4 h-4 ${s < Math.round(r.rating || 0) ? "fill-teal-300 text-teal-300" : "text-white/20"}`} />
                                            ))}
                                        </div>
                                        <blockquote className="font-display text-lg md:text-xl font-bold leading-snug tracking-tight">
                                            “{r.text}”
                                        </blockquote>
                                        <figcaption className="mt-6 text-sm font-semibold text-teal-100/70">
                                            {r.author}{r.relativeTime ? ` · ${r.relativeTime}` : ""}
                                        </figcaption>
                                        {r.uri && (
                                            <a href={r.uri} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-bold text-teal-300 hover:text-white transition-colors">
                                                View on Google Maps
                                            </a>
                                        )}
                                    </figure>
                                </Reveal>
                            ))
                            : REVIEWS.map((r, i) => (
                                <Reveal key={r.name} delay={i * 0.1}>
                                    <figure className="bg-white/5 border border-white/10 rounded-xl p-10 h-full" data-testid={`review-card-${i}`}>
                                        <Quote className="w-7 h-7 text-teal-300 mb-6" />
                                        <blockquote className="font-display text-xl md:text-2xl font-bold leading-snug tracking-tight">
                                            “{t(r.text)}”
                                        </blockquote>
                                        <figcaption className="mt-6 text-sm font-semibold text-teal-100/70">
                                            {r.name} · {t("rev.google")}
                                        </figcaption>
                                    </figure>
                                </Reveal>
                            ))}
                    </div>
                    <Reveal delay={0.2} className="mt-12 text-center">
                        <a
                            href={live?.googleMapsUri || "https://www.google.com/maps/search/?api=1&query=Dr+Rohit+Bhagat+cardiologist+Mediwin+Hospital+Raj+Nagar+Ghaziabad"}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="reviews-read-all-link"
                            className="group inline-flex items-center gap-3 bg-white text-[#042F2E] hover:bg-teal-100 font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95"
                        >
                            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                                <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"/>
                            </svg>
                            {t("rev.all")}
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    </Reveal>
                </div>
            </section>

            <HealthTips />

            {/* Appointment */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32" data-testid="home-appointment-section">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("appt.overline")}</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                            {t("appt.heading")}
                        </h2>
                        <p className="mt-8 text-base md:text-lg font-medium leading-relaxed text-slate-600 max-w-md">
                            {t("appt.text")}
                        </p>
                        <a
                            href="tel:+918921493297"
                            data-testid="home-appointment-call"
                            className="mt-8 inline-flex items-center gap-3 text-[#042F2E] font-display text-2xl font-bold tracking-tight hover:text-teal-700 transition-colors"
                        >
                            +91 89214 93297
                        </a>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <div className="bg-white border border-teal-900/10 rounded-2xl p-8 md:p-10">
                            <AppointmentForm compact />
                        </div>
                    </Reveal>
                </div>
            </section>
        </main>
    );
};

export default Home;
