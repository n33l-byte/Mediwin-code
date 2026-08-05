import { Link } from "react-router-dom";
import { ArrowLeft, HeartPulse } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const NotFound = () => {
    useSEO({
        title: "Page Not Found | Mediwin Hospital",
        description: "The page you are looking for does not exist. Visit Mediwin Hospital, Raj Nagar, Ghaziabad — open 24 hours.",
    });

    return (
        <main id="main-content" tabIndex={-1} className="min-h-screen flex items-center justify-center px-6 pt-20" data-testid="not-found-page">
            <div className="text-center max-w-md">
                <span className="inline-flex w-16 h-16 rounded-full bg-teal-50 border border-teal-900/10 items-center justify-center mb-8">
                    <HeartPulse className="w-8 h-8 text-teal-700" />
                </span>
                <p className="font-display text-7xl font-black tracking-tighter text-teal-700/20">404</p>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#042F2E] mt-2" data-testid="not-found-heading">
                    This page took a day off.
                </h1>
                <p className="mt-4 text-base font-medium text-slate-600 leading-relaxed">
                    The link may be mistyped or the page may have moved. The hospital, however, is open 24 hours.
                </p>
                <Link
                    to="/"
                    data-testid="not-found-home-link"
                    className="group mt-8 inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] text-white font-bold px-7 py-4 rounded-full transition-colors duration-300 active:scale-95"
                >
                    <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    Back to Home
                </Link>
            </div>
        </main>
    );
};

export default NotFound;
