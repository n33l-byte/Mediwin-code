import { Link } from "react-router-dom";
import { ArrowRight, Clock, ShieldPlus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import DoctorAvatar from "@/components/DoctorAvatar";
import { DOCTORS } from "@/data/doctors";
import { useLang } from "@/context/LanguageContext";

const Doctors = () => {
    const { t } = useLang();
    return (
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="doctors-grid">
            {DOCTORS.map((d, i) => (
                <Reveal key={d.id} delay={(i % 3) * 0.06}>
                    <div
                        className="group bg-white border border-teal-900/10 rounded-2xl p-6 h-full flex flex-col hover:border-teal-700/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10 transition-all duration-300"
                        data-testid={`doctor-card-${d.id}`}
                    >
                        <div className="overflow-hidden rounded-xl aspect-square mb-6">
                            <DoctorAvatar doctor={d} />
                        </div>
                        {d.featured && (
                            <span className="inline-block self-start text-[11px] font-bold uppercase tracking-[0.15em] bg-teal-700 text-white px-3 py-1 rounded-full mb-3">
                                {t("doc.featured")}
                            </span>
                        )}
                        <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#042F2E]">{d.name}</h3>
                        <p className="mt-1 text-sm font-bold text-teal-700">{t(d.spec)}</p>
                        {d.qual && <p className="mt-1 text-xs font-semibold text-slate-500">{t(d.qual)}</p>}
                        {d.role && <p className="mt-2 text-sm font-medium text-slate-600 leading-relaxed">{t(d.role)}</p>}
                        <p className="mt-3 flex items-start gap-2 text-sm font-semibold text-slate-600">
                            <Clock className="w-4 h-4 mt-0.5 shrink-0 text-teal-700" aria-hidden="true" />
                            <span>
                                <span className="text-slate-400">{t("doc.hours")}: </span>
                                {t(d.time)}
                            </span>
                        </p>
                        <div className="mt-auto pt-6 flex flex-wrap items-center gap-4">
                            <Link
                                to="/contact"
                                data-testid={`doctor-book-${d.id}`}
                                className="group/btn inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors duration-300 active:scale-95"
                            >
                                {t("doc.book")}
                                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                            </Link>
                            <Link
                                to={d.dept}
                                data-testid={`doctor-dept-${d.id}`}
                                className="text-sm font-bold text-teal-700 hover:text-[#042F2E] border-b-2 border-teal-700/30 hover:border-teal-700 pb-0.5 transition-colors"
                            >
                                {t("doc.viewDept")}
                            </Link>
                        </div>
                    </div>
                </Reveal>
            ))}
            <Reveal delay={0.12}>
                <div className="bg-[#042F2E] rounded-2xl p-8 h-full flex flex-col justify-center" data-testid="doctors-coverage-note">
                    <ShieldPlus className="w-8 h-8 text-teal-300 mb-5" aria-hidden="true" />
                    <p className="font-display text-xl md:text-2xl font-bold tracking-tight text-white leading-snug">
                        {t("doc.coverage")}
                    </p>
                    <p className="mt-3 text-sm font-medium text-teal-100/70 leading-relaxed">{t("doc.coverageSub")}</p>
                </div>
            </Reveal>
        </div>
    );
};

export default Doctors;
