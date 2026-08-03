import { HeartPulse, Activity, Stethoscope, Monitor, Droplets, Siren } from "lucide-react";
import { Reveal } from "./Reveal";

const TIPS = [
    {
        icon: Siren,
        n: "01",
        title: "Heart attack warning signs",
        text: "Myth: chest pain is the only sign. Breathlessness, jaw or arm pain, cold sweats and unusual fatigue can all signal a heart attack — act fast.",
    },
    {
        icon: HeartPulse,
        n: "02",
        title: "Cardiac arrest vs heart attack",
        text: "A heart attack is a circulation problem; cardiac arrest is an electrical one. Knowing the difference helps you respond correctly and save a life.",
    },
    {
        icon: Activity,
        n: "03",
        title: "Subtle signs your heart gives",
        text: "Your heart often whispers before it shouts — mild discomfort, poor sleep, swelling in feet. Don’t ignore the small signals.",
    },
    {
        icon: Monitor,
        n: "04",
        title: "Why an ECG matters",
        text: "An ECG is a simple, painless test that reads your heart’s electrical signals — the first step to understanding your heart health.",
    },
    {
        icon: Droplets,
        n: "05",
        title: "Keep cholesterol in check",
        text: "High cholesterol often shows no symptoms until it causes serious damage. Regular screening keeps your arteries — and heart — safe.",
    },
    {
        icon: Stethoscope,
        n: "06",
        title: "Care for your heart daily",
        text: "It beats only for you. A 30-minute walk, less salt, managed stress and timely check-ups are the simplest heart insurance.",
    },
];

const HealthTips = () => (
    <section className="bg-white border-y border-teal-900/10 py-24 md:py-32" data-testid="health-tips-section">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
            <Reveal className="mb-16">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">Health Tips from Dr. Bhagat</p>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E] max-w-2xl">
                    Small knowledge. Big protection.
                </h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {TIPS.map((t, i) => (
                    <Reveal key={t.n} delay={(i % 3) * 0.08}>
                        <article
                            className="group bg-[#FAFAFA] border border-teal-900/10 rounded-xl p-8 h-full hover:border-teal-700/40 hover:-translate-y-1 transition-all duration-300"
                            data-testid={`health-tip-card-${t.n}`}
                        >
                            <div className="flex items-start justify-between mb-8">
                                <t.icon className="w-8 h-8 text-teal-700 transition-transform duration-300 group-hover:scale-110" />
                                <span className="font-display text-3xl font-black text-teal-700/15 group-hover:text-teal-700/40 transition-colors duration-500">{t.n}</span>
                            </div>
                            <h3 className="font-display text-xl font-bold tracking-tight text-[#042F2E]">{t.title}</h3>
                            <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">{t.text}</p>
                        </article>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

export default HealthTips;
