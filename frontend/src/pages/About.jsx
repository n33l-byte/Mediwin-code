import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Hospital, Award, Star, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import ECGLine from "@/components/ECGLine";

const PORTRAIT =
    "https://images.unsplash.com/photo-1637059824899-a441006a6875?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBkb2N0b3IlMjBwb3J0cmFpdCUyMGhvc3BpdGFsfGVufDB8fHx8MTc4NTcxOTI0NHww&ixlib=rb-4.1.0&q=85";

const CREDENTIALS = [
    { icon: GraduationCap, title: "MBBS, MD", text: "Doctor of Medicine in General / Internal Medicine." },
    { icon: Hospital, title: "Mediwin Hospital", text: "Director & Head — Department of Medicine and Cardiology, Raj Nagar, Ghaziabad." },
    { icon: Award, title: "Preventive Cardiology", text: "Special expertise in cardiology and preventive heart care." },
    { icon: BadgeCheck, title: "DMC Registered", text: "Registered medical practitioner — Delhi Medical Council, Reg. No. DMCR/6776." },
];

const STATS = [
    { value: "9+", label: "Years of experience" },
    { value: "5.0", label: "Google rating" },
    { value: "202", label: "Patient reviews" },
    { value: "24×7", label: "Hospital hours" },
];

const About = () => {
    return (
        <main className="pt-32 md:pt-40" data-testid="about-page">
            <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24 md:pb-32 relative">
                <ECGLine className="absolute top-0 left-0 w-full h-20 opacity-[0.12] pointer-events-none" animate={false} />
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
                    <div className="md:col-span-7">
                        <Reveal>
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-8">About the Doctor</p>
                            <h1 className="font-display font-black tracking-tighter leading-[0.9] text-[#042F2E] text-5xl sm:text-6xl lg:text-7xl" data-testid="about-heading">
                                Dr. Rohit<br />Bhagat
                            </h1>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="mt-8 max-w-lg text-base md:text-lg font-medium leading-relaxed text-slate-600" data-testid="about-intro">
                                Physician and cardiologist specialising in the treatment of diabetes, hypertension, heart
                                diseases, heart failure, thyroid and infectious diseases — and general medicine for the whole
                                family. His expertise spans cardiology and preventive cardiology, helping patients stay ahead
                                of heart disease, not just recover from it.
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

            <section className="bg-white border-y border-teal-900/10 py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-10">
                    <Reveal>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">Credentials</p>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                            Trained to treat. Driven to prevent.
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
                                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#042F2E]">{c.title}</h3>
                                        <p className="mt-3 text-base md:text-lg font-medium leading-relaxed text-slate-600 max-w-2xl">{c.text}</p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
                <Reveal>
                    <blockquote className="max-w-3xl" data-testid="about-quote">
                        <p className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-[#042F2E]">
                            “It’s an art not to hurry — and Dr. Rohit is blessed with that quality.”
                        </p>
                        <footer className="mt-8 flex items-center gap-3">
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-teal-700 text-teal-700" />
                                ))}
                            </div>
                            <span className="text-sm font-semibold text-slate-500">Amit Mehra · Google review</span>
                        </footer>
                    </blockquote>
                </Reveal>

                <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {STATS.map((s, i) => (
                        <Reveal key={s.label} delay={i * 0.08}>
                            <div className="bg-white border border-teal-900/10 rounded-xl p-8" data-testid={`about-stat-${i}`}>
                                <p className="font-display text-5xl font-black tracking-tighter text-teal-700">{s.value}</p>
                                <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{s.label}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.1} className="mt-20">
                    <Link
                        to="/contact"
                        data-testid="about-book-button"
                        className="group inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] text-white font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95"
                    >
                        Book a consultation
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </Reveal>
            </section>
        </main>
    );
};

export default About;
