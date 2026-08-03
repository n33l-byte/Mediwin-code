import { Link } from "react-router-dom";
import {
    ArrowRight, HeartPulse, ShieldCheck, Droplets, Gauge, Heart,
    Activity, Monitor, Thermometer, Stethoscope,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import EditorialMarquee from "@/components/EditorialMarquee";

const SERVICES = [
    { icon: HeartPulse, title: "Cardiology", text: "Diagnosis and treatment of heart diseases — from chest pain evaluation to long-term cardiac care.", tall: true },
    { icon: ShieldCheck, title: "Preventive Cardiology", text: "Risk screening, cholesterol management and lifestyle guidance to stop heart disease before it starts." },
    { icon: Monitor, title: "ECG & Cardiac Diagnostics", text: "Simple, important heart checks that reveal how your heart's electrical signals are performing." },
    { icon: Droplets, title: "Diabetes Management", text: "Sugar control, complication screening and day-to-day guidance for living well with diabetes." },
    { icon: Gauge, title: "Hypertension Care", text: "Blood pressure control that quietly protects your heart, brain and kidneys." },
    { icon: Heart, title: "Heart Failure Care", text: "Ongoing management to strengthen daily life with a weakened heart.", tall: true },
    { icon: Activity, title: "Thyroid Disorders", text: "Diagnosis and treatment of hypo- and hyperthyroidism." },
    { icon: Thermometer, title: "Infectious Diseases", text: "Care for fevers and infections, treated at the root." },
    { icon: Stethoscope, title: "General Medicine", text: "Complete primary care for you and your family, under one roof." },
];

const ECG_IMG =
    "https://images.pexels.com/photos/6203473/pexels-photo-6203473.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const Services = () => {
    return (
        <main className="pt-32 md:pt-40" data-testid="services-page">
            <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
                <Reveal>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-8">Services &amp; Treatments</p>
                    <h1 className="font-display font-black tracking-tighter leading-[0.9] text-[#042F2E] text-5xl sm:text-6xl lg:text-7xl max-w-3xl" data-testid="services-heading">
                        Every beat, every number, cared for.
                    </h1>
                    <p className="mt-8 max-w-xl text-base md:text-lg font-medium leading-relaxed text-slate-600">
                        From preventive heart screening to diabetes, thyroid and everyday medicine — comprehensive care at
                        Mediwin Hospital, Raj Nagar, Ghaziabad.
                    </p>
                </Reveal>
            </section>

            <EditorialMarquee />

            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {SERVICES.map((s, i) => (
                        <Reveal key={s.title} delay={(i % 4) * 0.06} className={s.tall ? "md:row-span-2" : ""}>
                            <div
                                className={`group bg-white border border-teal-900/10 rounded-xl p-8 h-full flex flex-col hover:border-teal-700/40 hover:-translate-y-1 transition-all duration-300 ${s.tall ? "justify-between" : ""}`}
                                data-testid={`service-card-${s.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                            >
                                <div>
                                    <s.icon className="w-8 h-8 text-teal-700 mb-6 transition-transform duration-300 group-hover:scale-110" />
                                    <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#042F2E]">{s.title}</h2>
                                    <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">{s.text}</p>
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
            </section>

            <section className="bg-[#042F2E] text-white py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                    <Reveal className="md:col-span-8">
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none">
                            Don’t let your heart skip a beat.
                        </h2>
                        <p className="mt-6 text-teal-100/70 text-base md:text-lg font-medium max-w-xl leading-relaxed">
                            Comprehensive cardiac care is available 24 hours at Mediwin Hospital. Book a consultation or walk in anytime.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1} className="md:col-span-4 md:text-right">
                        <Link
                            to="/contact"
                            data-testid="services-book-button"
                            className="group inline-flex items-center gap-2 bg-white text-[#042F2E] hover:bg-teal-100 font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95"
                        >
                            Book an Appointment
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>
                </div>
            </section>
        </main>
    );
};

export default Services;
