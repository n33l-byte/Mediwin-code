import { Reveal } from "./Reveal";
import { useLang } from "@/context/LanguageContext";

const PHOTOS = [
    { src: "/images/facility-operation-theatre.webp", label: "fac1", wide: true },
    { src: "/images/facility-nicu.webp", label: "fac2" },
    { src: "/images/facility-nursery.webp", label: "fac3" },
    { src: "/images/facility-critical-care.webp", label: "fac4" },
    { src: "/images/facility-consultation.webp", label: "fac5" },
    { src: "/images/facility-events.webp", label: "fac6" },
    { src: "/images/facility-nursing-team.webp", label: "fac7" },
    { src: "/images/facility-celebrations.webp", label: "fac8" },
    { src: "/images/facility-patient-stories.webp", label: "fac9" },
];

const Facilities = () => {
    const { t } = useLang();
    return (
        <section className="py-24 md:py-32" data-testid="facilities-section">
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <Reveal>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-6">{t("fac.overline")}</p>
                    <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]">
                        {t("fac.heading")}
                    </h2>
                </Reveal>
                <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {PHOTOS.map((p, i) => (
                        <Reveal key={p.src} delay={(i % 4) * 0.06} className={p.wide ? "col-span-2 row-span-2" : ""}>
                            <figure className="group relative overflow-hidden rounded-xl h-full">
                                <img
                                    src={p.src}
                                    alt={t(p.label)}
                                    loading="lazy"
                                    className="w-full h-full object-cover aspect-[4/5] transition-transform duration-700 group-hover:scale-105"
                                    data-testid={`facility-img-${p.label}`}
                                />
                                <figcaption className="absolute bottom-3 left-3 bg-[#042F2E]/80 backdrop-blur-sm text-white text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full">
                                    {t(p.label)}
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Facilities;
