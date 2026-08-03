import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Star, Quote, HeartPulse, ShieldCheck, Droplets, Gauge } from "lucide-react";
import KineticHero from "@/components/KineticHero";
import EditorialMarquee from "@/components/EditorialMarquee";
import HealthTips from "@/components/HealthTips";
import { Reveal } from "@/components/Reveal";
import AppointmentForm from "@/components/AppointmentForm";

const CHAPTERS = [
    {
        n: "01",
        title: "Listen first",
        text: "Every consultation begins with your story — symptoms, history, lifestyle. Diagnosis follows listening, never the other way around.",
    },
    {
        n: "02",
        title: "Never hurry",
        text: "“It’s an art not to hurry, and Dr. Rohit is blessed with that quality.” Unhurried consultations mean nothing about your health gets missed.",
    },
    {
        n: "03",
        title: "Prevent, not just treat",
        text: "From cholesterol checks to ECG screening, the focus is preventive cardiology — catching risk years before it becomes disease.",
    },
];

const SERVICES_TEASER = [
    { icon: HeartPulse, title: "Cardiology", text: "Heart disease, heart failure and complete cardiac care." },
    { icon: ShieldCheck, title: "Preventive Cardiology", text: "ECG, cholesterol and risk screening before problems begin." },
    { icon: Droplets, title: "Diabetes Care", text: "Long-term sugar control and complication prevention." },
    { icon: Gauge, title: "Hypertension", text: "Blood pressure management that protects your heart." },
];

const REVIEWS = [
    { name: "Rishabh Yadav", text: "Very nice behaviour of doctor and all staff." },
    { name: "Amit Mehra", text: "It’s an art not to hurry and Dr. Rohit is blessed with that quality." },
];

const PORTRAIT =
    "https://images.unsplash.com/photo-1637059824899-a441006a6875?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBkb2N0b3IlMjBwb3J0cmFpdCUyMGhvc3BpdGFsfGVufDB8fHx8MTc4NTcxOTI0NHww&ixlib=rb-4.1.0&q=85";

const Home = () => {
    return (
        <main data-testid="home-page">
            <KineticHero />
            <EditorialMarquee />

            {/* About teaser */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                <Reveal className="md:col-span-5">
                    <div className="relative">
                        <div className="absolute -bottom-4 -right-4 w-full h-full border border-teal-700/30 rounded-2xl" aria-hidden="true" />
                        <div className="relative overflow-hidden rounded-2xl aspect-[4/5]">
                            <img src={PORTRAIT} alt="Dr. Rohit Bhagat at Mediwin Hospital" className="w-full h-full object-cover" loading="lazy" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/50 via-transparent to-transparent" />
                            <div className="absolute bottom-5 left-5 text-white">
                                <p className="font-display font-bold text-lg leading-tight">Dr. Rohit Bhagat</p>
                                <p className="text-xs uppercase tracking-[0.18em] text-teal-200">MBBS, MD — Medicine</p>
                            </div>
                        </div>
                    </div>
                </Reveal>
                <div className="md:col-span-6 md:col-start-7">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">The Doctor</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                            Medicine practised patiently.
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="mt-8 text-base md:text-lg font-medium leading-relaxed text-slate-600">
                            Dr. Rohit Bhagat is a physician and cardiologist specialising in the treatment of diabetes,
                            hypertension, heart diseases, heart failure, thyroid and infectious diseases. At Mediwin Hospital,
                            Raj Nagar, he leads medicine and cardiology with one belief — good care takes time.
                        </p>
                        <Link
                            to="/about"
                            data-testid="home-about-link"
                            className="group mt-8 inline-flex items-center gap-2 text-teal-700 font-bold border-b-2 border-teal-700/30 hover:border-teal-700 pb-1 transition-colors"
                        >
                            Know the doctor
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                    </Reveal>
                </div>
            </section>

            {/* Manifesto chapters */}
            <section className="bg-white border-y border-teal-900/10 py-24 md:py-32" data-testid="manifesto-section">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">The Practice</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E] max-w-xl">
                            Three principles. One standard of care.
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
                                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#042F2E]">{c.title}</h3>
                                        <p className="mt-4 text-base md:text-lg font-medium leading-relaxed text-slate-600 max-w-2xl">{c.text}</p>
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
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">Treatments</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                            Care for the whole you.
                        </h2>
                    </div>
                    <Link
                        to="/services"
                        data-testid="home-services-link"
                        className="group inline-flex items-center gap-2 text-teal-700 font-bold border-b-2 border-teal-700/30 hover:border-teal-700 pb-1 transition-colors"
                    >
                        All treatments
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {SERVICES_TEASER.map((s, i) => (
                        <Reveal key={s.title} delay={i * 0.08}>
                            <Link
                                to="/services"
                                data-testid={`home-service-card-${s.title.toLowerCase().replace(/\s+/g, "-")}`}
                                className="group block bg-white border border-teal-900/10 rounded-xl p-8 h-full hover:border-teal-700/40 hover:-translate-y-1 transition-all duration-300"
                            >
                                <s.icon className="w-8 h-8 text-teal-700 mb-6 transition-transform duration-300 group-hover:scale-110" />
                                <h3 className="font-display text-xl font-bold tracking-tight text-[#042F2E]">{s.title}</h3>
                                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">{s.text}</p>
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
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-300 mb-6">Patient Voices</p>
                            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none">
                                Trusted across Ghaziabad.
                            </h2>
                        </div>
                        <div className="flex items-center gap-4" data-testid="reviews-rating-badge">
                            <span className="font-display text-6xl font-black text-teal-300">5.0</span>
                            <div>
                                <div className="flex gap-0.5 mb-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-teal-300 text-teal-300" />
                                    ))}
                                </div>
                                <p className="text-sm text-teal-100/70 font-medium">202 Google reviews</p>
                            </div>
                        </div>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {REVIEWS.map((r, i) => (
                            <Reveal key={r.name} delay={i * 0.1}>
                                <figure className="bg-white/5 border border-white/10 rounded-xl p-10 h-full" data-testid={`review-card-${i}`}>
                                    <Quote className="w-7 h-7 text-teal-300 mb-6" />
                                    <blockquote className="font-display text-xl md:text-2xl font-bold leading-snug tracking-tight">
                                        “{r.text}”
                                    </blockquote>
                                    <figcaption className="mt-6 text-sm font-semibold text-teal-100/70">
                                        {r.name} · Google review
                                    </figcaption>
                                </figure>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <HealthTips />

            {/* Appointment */}
            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32" data-testid="home-appointment-section">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">Book a Visit</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                            Your heart beats only for you. Care for it today.
                        </h2>
                        <p className="mt-8 text-base md:text-lg font-medium leading-relaxed text-slate-600 max-w-md">
                            Request an appointment and the Mediwin Hospital team will call you back to confirm. For urgent
                            concerns, we are open 24 hours — just walk in or call.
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
