import Marquee from "react-fast-marquee";

const ITEMS = [
    "Cardiology",
    "Preventive Cardiology",
    "Diabetes Care",
    "Hypertension",
    "Heart Failure",
    "Thyroid Care",
    "ECG & Diagnostics",
    "Infectious Diseases",
    "General Medicine",
];

const EditorialMarquee = () => (
    <div className="bg-teal-50 border-y border-teal-900/10 py-5" data-testid="editorial-marquee">
        <Marquee speed={35} gradient={false} pauseOnHover>
            {ITEMS.map((item) => (
                <span key={item} className="flex items-center">
                    <span className="font-display text-sm md:text-base font-bold uppercase tracking-[0.25em] text-[#042F2E]/70 px-8">
                        {item}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-700/50" aria-hidden="true" />
                </span>
            ))}
        </Marquee>
    </div>
);

export default EditorialMarquee;
