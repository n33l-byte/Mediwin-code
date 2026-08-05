import { HeartPulse, Activity, Stethoscope, Monitor, Droplets, Siren } from "lucide-react";
import { Reveal } from "./Reveal";
import { useLang } from "@/context/LanguageContext";

const TIPS = [
    { icon: Siren, n: "01", title: "tip1t", text: "tip1x" },
    { icon: HeartPulse, n: "02", title: "tip2t", text: "tip2x" },
    { icon: Activity, n: "03", title: "tip3t", text: "tip3x" },
    { icon: Monitor, n: "04", title: "tip4t", text: "tip4x" },
    { icon: Droplets, n: "05", title: "tip5t", text: "tip5x" },
    { icon: Stethoscope, n: "06", title: "tip6t", text: "tip6x" },
];

const HealthTips = () => {
    const { t } = useLang();
    return (
    <section className="bg-white border-y border-teal-900/10 py-24 md:py-32" data-testid="health-tips-section">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
            <Reveal className="mb-16">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("tips.overline")}</p>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E] max-w-2xl">
                    {t("tips.heading")}
                </h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {TIPS.map((tip, i) => (
                    <Reveal key={tip.n} delay={(i % 3) * 0.08}>
                        <article
                            className="group bg-[#FAFAFA] border border-teal-900/10 rounded-xl p-8 h-full hover:border-teal-700/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10 transition-all duration-300"
                            data-testid={`health-tip-card-${tip.n}`}
                        >
                            <div className="flex items-start justify-between mb-8">
                                <tip.icon className="w-8 h-8 text-teal-700 transition-transform duration-300 group-hover:scale-110" />
                                <span className="font-display text-3xl font-black text-teal-700/15 group-hover:text-teal-700/40 transition-colors duration-500">{tip.n}</span>
                            </div>
                            <h3 className="font-display text-xl font-bold tracking-tight text-[#042F2E]">{t(tip.title)}</h3>
                            <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">{t(tip.text)}</p>
                        </article>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
    );
};

export default HealthTips;
