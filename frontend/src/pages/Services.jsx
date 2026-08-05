import { Link } from "react-router-dom";
import {
    ArrowRight, HeartPulse, ShieldCheck, Droplets, Gauge, Heart,
    Activity, Monitor, Thermometer, Stethoscope,
    Baby, HeartHandshake, Scissors, ScanLine, ShieldPlus, Venus,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import EditorialMarquee from "@/components/EditorialMarquee";
import { useLang } from "@/context/LanguageContext";
import { useSEO } from "@/hooks/useSEO";

export const SERVICES = [
    { icon: HeartPulse, title: "sv1t", text: "sv1x", tall: true },
    { icon: ShieldCheck, title: "sv2t", text: "sv2x" },
    { icon: Monitor, title: "sv3t", text: "sv3x" },
    { icon: Droplets, title: "sv4t", text: "sv4x" },
    { icon: Gauge, title: "sv5t", text: "sv5x" },
    { icon: Heart, title: "sv6t", text: "sv6x", tall: true },
    { icon: Activity, title: "sv7t", text: "sv7x" },
    { icon: Thermometer, title: "sv8t", text: "sv8x" },
    { icon: Stethoscope, title: "sv9t", text: "sv9x" },
];

export const GYNAE_SERVICES = [
    { icon: Baby, title: "gs1t", text: "gs1x" },
    { icon: HeartHandshake, title: "gs2t", text: "gs2x" },
    { icon: Scissors, title: "gs3t", text: "gs3x" },
    { icon: ScanLine, title: "gs4t", text: "gs4x" },
    { icon: ShieldPlus, title: "gs5t", text: "gs5x" },
    { icon: Venus, title: "gs6t", text: "gs6x" },
];

const ECG_IMG =
    "https://images.pexels.com/photos/6203473/pexels-photo-6203473.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const Services = () => {
    const { t } = useLang();
    useSEO({
        title: "Treatments & Services | Mediwin Hospital, Ghaziabad",
        description: "Cardiology, diabetes, hypertension, thyroid, ECG, maternity, infertility & IUI, laparoscopic surgery and more at Mediwin Hospital, Raj Nagar, Ghaziabad. Open 24 hours.",
    });
    return (
        <main id="main-content" tabIndex={-1} className="pt-32 md:pt-40" data-testid="services-page">
            <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
                <Reveal>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-8">{t("sp.overline")}</p>
                    <h1 className="font-display font-black tracking-tighter leading-[0.9] text-[#042F2E] text-5xl sm:text-6xl lg:text-7xl max-w-3xl" data-testid="services-heading">
                        {t("sp.heading")}
                    </h1>
                    <p className="mt-8 max-w-xl text-base md:text-lg font-medium leading-relaxed text-slate-600">
                        {t("sp.sub")}
                    </p>
                </Reveal>
            </section>

            <EditorialMarquee />

            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
                <Reveal>
                    <Link to="/departments/medicine-cardiology" data-testid="dept-med"
                        className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-10 hover:text-[#042F2E] transition-colors">
                        {t("dept.med")}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </Reveal>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {SERVICES.map((s, i) => (
                        <Reveal key={s.title} delay={(i % 4) * 0.06} className={s.tall ? "md:row-span-2" : ""}>
                            <div
                                className={`group bg-white border border-teal-900/10 rounded-xl p-8 h-full flex flex-col hover:border-teal-700/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10 transition-all duration-300 ${s.tall ? "justify-between" : ""}`}
                                data-testid={`service-card-${s.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                            >
                                <div>
                                    <s.icon className="w-8 h-8 text-teal-700 mb-6 transition-transform duration-300 group-hover:scale-110" />
                                    <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#042F2E]">{t(s.title)}</h2>
                                    <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">{t(s.text)}</p>
                                </div>
                                {s.tall && (
                                    <div className="mt-8 overflow-hidden rounded-lg aspect-[4/3]">
                                        <img src={ECG_IMG} alt="ECG heart graph" loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                    </div>
                                )}
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="mt-20">
                    <Link to="/departments/gynaecology" data-testid="dept-gyn"
                        className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-10 hover:text-[#042F2E] transition-colors">
                        {t("dept.gyn")}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="gynae-services-grid">
                    {GYNAE_SERVICES.map((s, i) => (
                        <Reveal key={s.title} delay={(i % 3) * 0.06}>
                            <div
                                className="group bg-white border border-teal-900/10 rounded-xl p-8 h-full hover:border-teal-700/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10 transition-all duration-300"
                                data-testid={`service-card-${s.title}`}
                            >
                                <s.icon className="w-8 h-8 text-teal-700 mb-6 transition-transform duration-300 group-hover:scale-110" />
                                <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#042F2E]">{t(s.title)}</h2>
                                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">{t(s.text)}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="bg-[#042F2E] text-white py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                    <Reveal className="md:col-span-8">
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none">
                            {t("sp.ctaHeading")}
                        </h2>
                        <p className="mt-6 text-teal-100/70 text-base md:text-lg font-medium max-w-xl leading-relaxed">
                            {t("sp.ctaText")}
                        </p>
                    </Reveal>
                    <Reveal delay={0.1} className="md:col-span-4 md:text-right">
                        <Link
                            to="/contact"
                            data-testid="services-book-button"
                            className="group inline-flex items-center gap-2 bg-white text-[#042F2E] hover:bg-teal-100 font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95"
                        >
                            {t("sp.ctaBtn")}
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>
            </section>
        </main>
    );
};

export default Services;
