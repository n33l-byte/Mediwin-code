import { Link } from "react-router-dom";
import { ArrowUpRight, HeartPulse, Venus, Bone, ScanLine, Ear, Brain, ShieldPlus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useLang } from "@/context/LanguageContext";

const SPECIALITIES = [
    { icon: HeartPulse, name: "spec.med", to: "/departments/medicine-cardiology", testid: "med" },
    { icon: Venus, name: "spec.gyn", to: "/departments/gynaecology", testid: "gyn" },
    { icon: Bone, name: "spec.ortho", to: "/departments/orthopaedics", testid: "ortho" },
    { icon: ScanLine, name: "spec.radio", to: "/departments/radiology", testid: "radio" },
    { icon: Ear, name: "spec.ent", to: "/departments/ent", testid: "ent" },
    { icon: Brain, name: "spec.psych", to: "/departments/psychiatry", testid: "psych" },
];

const Specialities = () => {
    const { t } = useLang();
    return (
        <section className="bg-white border-y border-teal-900/10 py-24 md:py-32" data-testid="specialities-section">
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <Reveal>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("spec.overline")}</p>
                    <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                        {t("spec.heading")}
                    </h2>
                    <p className="mt-6 max-w-xl text-base md:text-lg font-medium leading-relaxed text-slate-600">
                        {t("spec.sub")}
                    </p>
                </Reveal>
                <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SPECIALITIES.map((s, i) => (
                        <Reveal key={s.testid} delay={(i % 3) * 0.06}>
                            <Link
                                to={s.to}
                                data-testid={`speciality-link-${s.testid}`}
                                className="group flex items-center justify-between gap-4 bg-[#FAFAFA] border border-teal-900/10 rounded-xl p-6 h-full hover:border-teal-700/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10 transition-all duration-300"
                            >
                                <span className="flex items-center gap-4">
                                    <s.icon className="w-7 h-7 text-teal-700 shrink-0 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                                    <span className="font-display text-lg md:text-xl font-bold tracking-tight text-[#042F2E]">{t(s.name)}</span>
                                </span>
                                <ArrowUpRight className="w-5 h-5 text-teal-700 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                            </Link>
                        </Reveal>
                    ))}
                    <Reveal delay={0.12}>
                        <div className="flex items-center gap-4 bg-[#042F2E] rounded-xl p-6 h-full" data-testid="speciality-inpatient-note">
                            <ShieldPlus className="w-7 h-7 text-teal-300 shrink-0" aria-hidden="true" />
                            <p className="font-display text-lg md:text-xl font-bold tracking-tight text-white leading-snug">
                                {t("spec.inpatient")}
                            </p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};

export default Specialities;
