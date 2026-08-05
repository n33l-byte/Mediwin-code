import { Link } from "react-router-dom";
import { ArrowRight, CalendarClock, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import DoctorAvatar from "@/components/DoctorAvatar";
import { DOCTORS, DAYS } from "@/data/doctors";
import { useLang } from "@/context/LanguageContext";
import { useSEO } from "@/hooks/useSEO";

const Timings = () => {
    const { t } = useLang();
    useSEO({
        title: "Doctor OPD Timings — Mediwin Hospital, Raj Nagar, Ghaziabad",
        description: "Weekly OPD schedule for all specialists at Mediwin Hospital, Raj Nagar, Ghaziabad — medicine, cardiology, gynaecology, orthopaedics, radiology, ENT and psychiatry. Open 24×7 for emergencies. Call 089214 93297.",
    });

    return (
        <main id="main-content" tabIndex={-1} className="pt-32 md:pt-40" data-testid="timings-page">
            <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
                <Reveal>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("tm.overline")}</p>
                    <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[0.95] text-[#042F2E]" data-testid="timings-heading">
                        {t("tm.heading")}
                    </h1>
                    <p className="mt-8 max-w-2xl text-base md:text-lg font-medium leading-relaxed text-slate-600">
                        {t("tm.sub")}
                    </p>
                </Reveal>

                <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6" data-testid="timings-grid">
                    {DOCTORS.map((d, i) => (
                        <Reveal key={d.id} delay={(i % 2) * 0.06}>
                            <div
                                className="bg-white border border-teal-900/10 rounded-2xl p-6 md:p-8 h-full hover:border-teal-700/40 hover:shadow-xl hover:shadow-teal-900/10 transition-all duration-300"
                                data-testid={`timings-card-${d.id}`}
                            >
                                <div className="flex flex-wrap items-center gap-4 mb-6">
                                    <div className="w-14 h-14 overflow-hidden rounded-xl shrink-0">
                                        <DoctorAvatar doctor={d} initialsClass="text-xl" />
                                    </div>
                                    <div className="min-w-0 flex-1 basis-40">
                                        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#042F2E]">{d.name}</h2>
                                        <p className="text-sm font-bold text-teal-700">{t(d.spec)}</p>
                                    </div>
                                    <Link
                                        to={d.dept}
                                        data-testid={`timings-dept-${d.id}`}
                                        className="group shrink-0 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-[#042F2E] border-b-2 border-teal-700/30 hover:border-teal-700 pb-0.5 transition-colors"
                                    >
                                        {t("doc.viewDept")}
                                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </div>
                                {d.byAppointment ? (
                                    <p className="flex items-center gap-3 bg-teal-50 border border-teal-900/10 rounded-xl px-5 py-4 text-sm font-bold text-[#042F2E]" data-testid={`timings-${d.id}-appointment`}>
                                        <CalendarClock className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
                                        {t("tm.allDays")} — {t("tm.byAppt")}
                                    </p>
                                ) : (
                                    <div>
                                        {DAYS.map((day, di) => (
                                            <div
                                                key={day}
                                                className={`flex items-baseline justify-between gap-4 py-2.5 ${di > 0 ? "border-t border-teal-900/10" : ""}`}
                                                data-testid={`timings-${d.id}-${day}`}
                                            >
                                                <span className="text-sm font-semibold text-slate-500">{t(`day.${day}`)}</span>
                                                <span className={`text-sm text-right ${d.schedule[day].length ? "font-bold text-[#042F2E]" : "font-semibold text-slate-400"}`}>
                                                    {d.schedule[day].length ? d.schedule[day].join(" & ") : t("tm.closed")}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.1}>
                    <div className="mt-10 bg-[#042F2E] rounded-2xl p-8 md:p-10 flex flex-wrap items-center justify-between gap-6" data-testid="timings-note">
                        <p className="max-w-xl text-sm md:text-base font-medium text-teal-100/80 leading-relaxed">
                            {t("tm.note")}
                        </p>
                        <a
                            href="tel:+918921493297"
                            data-testid="timings-call-button"
                            className="group inline-flex items-center gap-2 bg-white text-[#042F2E] hover:bg-teal-100 font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95"
                        >
                            <Phone className="w-4 h-4" aria-hidden="true" />
                            {t("tm.call")}
                        </a>
                    </div>
                </Reveal>
            </section>
        </main>
    );
};

export default Timings;
