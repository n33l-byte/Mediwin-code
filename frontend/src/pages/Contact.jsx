import { Phone, MapPin, Clock, Navigation } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import AppointmentForm from "@/components/AppointmentForm";
import { useLang } from "@/context/LanguageContext";
import { useSEO } from "@/hooks/useSEO";

const HOSPITAL_IMG = "/images/mediwin-hospital-exterior.webp";

const Contact = () => {
    const { t } = useLang();
    useSEO({
        title: "Contact & Appointments | Mediwin Hospital, Ghaziabad",
        description: "Book an appointment at Mediwin Hospital, 12/73 Block 12, Raj Nagar, Ghaziabad. Open 24 hours. Call 089214 93297. OPD: Mon–Fri 10 AM–1 PM & 5–7 PM, Sun 10 AM–1 PM.",
    });
    return (
        <main id="main-content" tabIndex={-1} className="pt-32 md:pt-40" data-testid="contact-page">
            <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
                <Reveal>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-8">{t("ct.overline")}</p>
                    <h1 className="font-display font-black tracking-tighter leading-[0.9] text-[#042F2E] text-5xl sm:text-6xl lg:text-7xl max-w-3xl" data-testid="contact-heading">
                        {t("ct.heading")}
                    </h1>
                </Reveal>

                <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    <div className="space-y-10">
                        <Reveal>
                            <div className="relative overflow-hidden rounded-2xl aspect-[16/9]">
                                <img src={HOSPITAL_IMG} alt="Mediwin Hospital, Raj Nagar, Ghaziabad" className="w-full h-full object-cover" data-testid="contact-hospital-image" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/60 via-transparent to-transparent" />
                                <p className="absolute bottom-4 left-5 text-white font-display font-bold text-lg">Mediwin Hospital</p>
                            </div>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <ul className="space-y-8">
                                <li className="flex gap-5 items-start">
                                    <span className="w-12 h-12 rounded-full bg-teal-50 border border-teal-900/10 flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5 text-teal-700" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 mb-1">{t("ct.address")}</p>
                                        <p className="font-semibold text-[#042F2E] leading-relaxed" data-testid="contact-address">
                                            Mediwin Hospital, 12/73, Block 12, Raj Nagar,<br />Ghaziabad, Uttar Pradesh 201002
                                        </p>
                                        <a
                                            href="https://www.google.com/maps/search/?api=1&query=Mediwin+Hospital+Raj+Nagar+Ghaziabad"
                                            target="_blank" rel="noopener noreferrer"
                                            data-testid="contact-directions-link"
                                            className="group mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-[#042F2E] transition-colors"
                                        >
                                            <Navigation className="w-3.5 h-3.5" /> {t("ct.directions")}
                                        </a>
                                    </div>
                                </li>
                                <li className="flex gap-5 items-start">
                                    <span className="w-12 h-12 rounded-full bg-teal-50 border border-teal-900/10 flex items-center justify-center shrink-0">
                                        <Phone className="w-5 h-5 text-teal-700" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 mb-1">{t("ct.phone")}</p>
                                        <a href="tel:+918921493297" data-testid="contact-phone"
                                            className="font-display text-2xl font-bold tracking-tight text-[#042F2E] hover:text-teal-700 transition-colors">
                                            +91 89214 93297
                                        </a>
                                    </div>
                                </li>
                                <li className="flex gap-5 items-start">
                                    <span className="w-12 h-12 rounded-full bg-teal-50 border border-teal-900/10 flex items-center justify-center shrink-0">
                                        <Clock className="w-5 h-5 text-teal-700" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 mb-1">{t("ct.hours")}</p>
                                        <p className="font-semibold text-[#042F2E]" data-testid="contact-hours">{t("ct.hoursValue")}</p>
                                        <p className="mt-1 text-sm font-medium text-slate-600" data-testid="contact-opd-hours">
                                            {t("ct.opd")}
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        </Reveal>
                    </div>

                    <Reveal delay={0.15}>
                        <div className="bg-white border border-teal-900/10 rounded-2xl p-8 md:p-10">
                            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#042F2E] mb-2">{t("ct.formTitle")}</h2>
                            <p className="text-sm font-medium text-slate-600 mb-8">{t("ct.formSub")}</p>
                            <AppointmentForm compact />
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="border-t border-teal-900/10" data-testid="contact-map-section">
                <iframe
                    title="Mediwin Hospital location map"
                    src="https://www.google.com/maps?q=Mediwin%20Hospital%2C%20Raj%20Nagar%2C%20Ghaziabad%2C%20Uttar%20Pradesh%20201002&output=embed"
                    className="w-full h-[420px] border-0 grayscale-[30%]"
                    loading="lazy"
                    data-testid="contact-map"
                />
            </section>
        </main>
    );
};

export default Contact;
