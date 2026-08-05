import { Link, Navigate } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import DoctorAvatar from "@/components/DoctorAvatar";
import { useLang } from "@/context/LanguageContext";
import { useSEO } from "@/hooks/useSEO";
import { SERVICES, GYNAE_SERVICES, ORTHO_SERVICES, RADIO_SERVICES, ENT_SERVICES, PSYCH_SERVICES } from "./Services";

const HOSPITAL = {
    "@type": "Hospital",
    "name": "Mediwin Hospital",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "12/73, Block 12, Raj Nagar",
        "addressLocality": "Ghaziabad",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "201002",
        "addressCountry": "IN",
    },
    "telephone": "+918921493297",
};

const CONFIGS = {
    medicine: {
        overline: "dp.med.overline",
        heading: "dp.med.heading",
        intro: "dp.med.intro",
        seo: {
            title: "Medicine & Cardiology in Ghaziabad — Dr. Rohit Bhagat | Mediwin Hospital",
            description: "Department of Medicine & Cardiology at Mediwin Hospital, Raj Nagar, Ghaziabad. Dr. Rohit Bhagat (MBBS, MD, 13+ yrs) — cardiology, diabetes, hypertension, thyroid, ECG, heart failure care. Open 24 hours. Call 089214 93297.",
            schema: {
                "@context": "https://schema.org",
                "@type": "Physician",
                "name": "Dr. Rohit Bhagat",
                "medicalSpecialty": ["Internal Medicine", "Cardiology"],
                "worksFor": HOSPITAL,
            },
        },
        photo: "/images/dr-rohit-bhagat.webp",
        photoAlt: "Dr. Rohit Bhagat — Physician and Cardiologist, Mediwin Hospital",
        name: "Dr. Rohit Bhagat",
        qual: "doc.rohitQual",
        role: "doc.rohitRole",
        exp: "doc.rohitExp",
        spec: "doc.rohitSpec",
        timing: "doc.rohitTime",
        services: SERVICES,
        gallery: [
            { src: "/images/dr-rohit-bhagat-award.webp", alt: "Dr. Rohit Bhagat honoured as faculty at P3C-2024" },
            { src: "/images/dr-rohit-bhagat-wide.webp", alt: "Dr. Rohit Bhagat at Mediwin Hospital" },
            { src: "/images/dr-rohit-bhagat-card.webp", alt: "Dr. Rohit Bhagat portrait" },
        ],
        extraDoctors: [
            { name: "Dr. Vinay Bhagat", initials: "VB", spec: "doc.vinaySpec", role: "doc.vinayRole", timing: "doc.vinayTime" },
        ],
    },
    gynaecology: {
        overline: "dp.gyn.overline",
        heading: "dp.gyn.heading",
        intro: "dp.gyn.intro",
        seo: {
            title: "Gynaecology & Women's Health in Ghaziabad — Dr. Gunjan Gulati | Mediwin Hospital",
            description: "Department of Gynaecology at Mediwin Hospital, Raj Nagar, Ghaziabad. Dr. Gunjan Gulati (MS Obs & Gyn, 14 yrs) — maternity, infertility & IUI, laparoscopic surgery, ultrasound, NICU. Consultation ₹500. Call 089214 93297.",
            schema: {
                "@context": "https://schema.org",
                "@type": "Physician",
                "name": "Dr. Gunjan Gulati",
                "medicalSpecialty": ["Gynecology", "Obstetrics"],
                "worksFor": HOSPITAL,
            },
        },
        photo: "/images/dr-gunjan-gulati.webp",
        photoAlt: "Dr. Gunjan Gulati — Gynecologist and Obstetrician, Mediwin Hospital",
        name: "Dr. Gunjan Gulati",
        qual: "doc.gunjanQual",
        role: "doc.gunjanRole",
        exp: "doc.gunjanExp",
        services: GYNAE_SERVICES,
        gallery: [
            { src: "/images/facility-operation-theatre.webp", alt: "Operation theatre, Mediwin Hospital" },
            { src: "/images/facility-nicu.webp", alt: "NICU, Mediwin Hospital" },
            { src: "/images/facility-nursery.webp", alt: "Newborn nursery, Mediwin Hospital" },
        ],
    },
    orthopaedics: {
        overline: "dp.ortho.overline",
        heading: "dp.ortho.heading",
        intro: "dp.ortho.intro",
        seo: {
            title: "Orthopaedics in Ghaziabad — Dr. Arunabh Arora | Mediwin Hospital",
            description: "Department of Orthopaedics at Mediwin Hospital, Raj Nagar, Ghaziabad. Dr. Arunabh Arora — fractures, joint pain, arthritis, back pain, sports injuries. Evening OPD Mon–Sat 6–8 PM. Call 089214 93297.",
            schema: {
                "@context": "https://schema.org",
                "@type": "Physician",
                "name": "Dr. Arunabh Arora",
                "medicalSpecialty": ["Orthopedic"],
                "worksFor": HOSPITAL,
            },
        },
        photo: null,
        initials: "AA",
        name: "Dr. Arunabh Arora",
        spec: "doc.aroraSpec",
        timing: "doc.aroraTime",
        services: ORTHO_SERVICES,
        gallery: [
            { src: "/images/facility-ward.webp", alt: "Patient ward, Mediwin Hospital" },
            { src: "/images/facility-xray.webp", alt: "X-ray room, Mediwin Hospital" },
            { src: "/images/facility-reception.webp", alt: "Reception, Mediwin Hospital" },
        ],
    },
    radiology: {
        overline: "dp.radio.overline",
        heading: "dp.radio.heading",
        intro: "dp.radio.intro",
        seo: {
            title: "Radiology & Ultrasound in Ghaziabad — Dr. Isha Juneja | Mediwin Hospital",
            description: "Department of Radiology at Mediwin Hospital, Raj Nagar, Ghaziabad. Dr. Isha Juneja — ultrasound, pregnancy scans, digital X-ray, Colour Doppler with same-day reports. Mon–Sat 6–8 PM. Call 089214 93297.",
            schema: {
                "@context": "https://schema.org",
                "@type": "Physician",
                "name": "Dr. Isha Juneja",
                "medicalSpecialty": ["Radiology"],
                "worksFor": HOSPITAL,
            },
        },
        photo: null,
        initials: "IJ",
        name: "Dr. Isha Juneja",
        spec: "doc.junejaSpec",
        timing: "doc.junejaTime",
        services: RADIO_SERVICES,
        gallery: [
            { src: "/images/facility-xray.webp", alt: "X-ray room, Mediwin Hospital" },
            { src: "/images/facility-reception.webp", alt: "Reception, Mediwin Hospital" },
            { src: "/images/facility-ward.webp", alt: "Patient ward, Mediwin Hospital" },
        ],
    },
    ent: {
        overline: "dp.ent.overline",
        heading: "dp.ent.heading",
        intro: "dp.ent.intro",
        seo: {
            title: "ENT Specialist in Ghaziabad — Dr. Raina | Mediwin Hospital",
            description: "ENT department at Mediwin Hospital, Raj Nagar, Ghaziabad. Dr. Raina — ear infections, sinus, tonsils, hearing, vertigo. Consultations by appointment. Call 089214 93297.",
            schema: {
                "@context": "https://schema.org",
                "@type": "Physician",
                "name": "Dr. Raina",
                "medicalSpecialty": ["Otolaryngology"],
                "worksFor": HOSPITAL,
            },
        },
        photo: null,
        initials: "DR",
        name: "Dr. Raina",
        spec: "doc.rainaSpec",
        timing: "doc.rainaTime",
        services: ENT_SERVICES,
        gallery: [
            { src: "/images/facility-reception.webp", alt: "Reception, Mediwin Hospital" },
            { src: "/images/facility-ward.webp", alt: "Patient ward, Mediwin Hospital" },
            { src: "/images/mediwin-hospital-exterior.webp", alt: "Mediwin Hospital building, Raj Nagar" },
        ],
    },
    psychiatry: {
        overline: "dp.psych.overline",
        heading: "dp.psych.heading",
        intro: "dp.psych.intro",
        seo: {
            title: "Psychiatrist in Ghaziabad — Dr. Tarun Yadav | Mediwin Hospital",
            description: "Department of Psychiatry at Mediwin Hospital, Raj Nagar, Ghaziabad. Dr. Tarun Yadav — anxiety, depression, sleep disorders, de-addiction, counselling. Confidential consultations by appointment. Call 089214 93297.",
            schema: {
                "@context": "https://schema.org",
                "@type": "Physician",
                "name": "Dr. Tarun Yadav",
                "medicalSpecialty": ["Psychiatry"],
                "worksFor": HOSPITAL,
            },
        },
        photo: null,
        initials: "TY",
        name: "Dr. Tarun Yadav",
        spec: "doc.yadavSpec",
        timing: "doc.yadavTime",
        services: PSYCH_SERVICES,
        gallery: [
            { src: "/images/facility-reception.webp", alt: "Reception, Mediwin Hospital" },
            { src: "/images/mediwin-hospital-exterior.webp", alt: "Mediwin Hospital building, Raj Nagar" },
            { src: "/images/facility-ward.webp", alt: "Patient ward, Mediwin Hospital" },
        ],
    },
};

const Department = ({ dept }) => {
    const { t } = useLang();
    const cfg = CONFIGS[dept];
    useSEO(cfg ? cfg.seo : {});
    if (!cfg) return <Navigate to="/services" replace />;

    return (
        <main id="main-content" tabIndex={-1} className="pt-32 md:pt-40" data-testid={`department-${dept}`}>
            <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
                    <div className="md:col-span-7">
                        <Reveal>
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-8">{t(cfg.overline)}</p>
                            <h1 className="font-display font-black tracking-tighter leading-[0.9] text-[#042F2E] text-5xl sm:text-6xl lg:text-7xl" data-testid="department-heading">
                                {t(cfg.heading)}
                            </h1>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="mt-8 max-w-lg text-base md:text-lg font-medium leading-relaxed text-slate-600">
                                {t(cfg.intro)}
                            </p>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <Link
                                to="/contact"
                                data-testid="department-book-button"
                                className="btn-primary group mt-10 inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] text-white font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95"
                            >
                                {t("dp.bookDept")}
                                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </Reveal>
                    </div>
                    <Reveal delay={0.15} className="md:col-span-5">
                        <div className="relative">
                            <div className="absolute -top-4 -right-4 w-full h-full rounded-t-[999px] border border-teal-700/30" aria-hidden="true" />
                            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl aspect-[4/5]">
                                {cfg.photo ? (
                                    <img src={cfg.photo} alt={cfg.photoAlt} className="w-full h-full object-cover" data-testid="department-doctor-photo" />
                                ) : (
                                    <div data-testid="department-doctor-photo" className="w-full h-full">
                                        <DoctorAvatar doctor={{ photo: null, name: cfg.name, initials: cfg.initials }} initialsClass="text-8xl" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#042F2E]/40 via-transparent to-transparent" />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="bg-white border-y border-teal-900/10 py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-6 md:px-10" data-testid="department-doctor-strip">
                    <div className="flex flex-wrap items-center justify-between gap-8">
                        <div>
                            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#042F2E]">{cfg.name}</h2>
                            {cfg.spec && <p className="mt-1 text-sm font-bold text-teal-700">{t(cfg.spec)}</p>}
                            {cfg.qual && <p className="mt-1 text-sm font-semibold text-slate-500">{t(cfg.qual)}</p>}
                            {cfg.role && <p className="mt-2 text-sm font-medium text-slate-600 max-w-xl leading-relaxed">{t(cfg.role)}</p>}
                            {cfg.exp && <p className="mt-1 text-sm font-semibold text-slate-500">{t(cfg.exp)}</p>}
                            {cfg.timing && (
                                <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-slate-600" data-testid="department-doctor-timing">
                                    <Clock className="w-4 h-4 mt-0.5 shrink-0 text-teal-700" aria-hidden="true" />
                                    <span>{t(cfg.timing)}</span>
                                </p>
                            )}
                        </div>
                        <Link to="/about" data-testid="department-about-link"
                            className="group inline-flex items-center gap-2 text-teal-700 font-bold border-b-2 border-teal-700/30 hover:border-teal-700 pb-1 transition-colors">
                            {t("home.doctorLink")}
                            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                    {cfg.extraDoctors && cfg.extraDoctors.map((d) => (
                        <div key={d.name} className="mt-10 pt-10 border-t border-teal-900/10 flex flex-wrap items-center gap-6" data-testid="department-extra-doctor">
                            <div className="w-16 h-16 overflow-hidden rounded-xl shrink-0">
                                <DoctorAvatar doctor={{ photo: null, name: d.name, initials: d.initials }} initialsClass="text-2xl" />
                            </div>
                            <div>
                                <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#042F2E]">{d.name}</h3>
                                <p className="mt-1 text-sm font-bold text-teal-700">{t(d.spec)}</p>
                                {d.role && <p className="mt-1 text-sm font-medium text-slate-600 max-w-xl leading-relaxed">{t(d.role)}</p>}
                                {d.timing && (
                                    <p className="mt-2 flex items-start gap-2 text-sm font-semibold text-slate-600">
                                        <Clock className="w-4 h-4 mt-0.5 shrink-0 text-teal-700" aria-hidden="true" />
                                        <span>{t(d.timing)}</span>
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32">
                <Reveal>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-10">{t("dp.services")}</p>
                </Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="department-services-grid">
                    {cfg.services.map((s, i) => (
                        <Reveal key={s.title} delay={(i % 3) * 0.06}>
                            <div className="group bg-white border border-teal-900/10 rounded-xl p-8 h-full hover:border-teal-700/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10 transition-all duration-300">
                                <s.icon className="w-8 h-8 text-teal-700 mb-6 transition-transform duration-300 group-hover:scale-110" />
                                <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#042F2E]">{t(s.title)}</h3>
                                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">{t(s.text)}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24 md:pb-32">
                <Reveal>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-10">{t("dp.gallery")}</p>
                </Reveal>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" data-testid="department-gallery">
                    {cfg.gallery.map((g, i) => (
                        <Reveal key={g.src} delay={i * 0.08}>
                            <div className="group overflow-hidden rounded-xl aspect-[4/3]">
                                <img src={g.src} alt={g.alt} loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default Department;
