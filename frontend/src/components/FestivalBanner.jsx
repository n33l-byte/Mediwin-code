import { useEffect, useState } from "react";
import axios from "axios";
import { Megaphone, X } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const DEFAULTS = {
    en: "Festival hours: OPD timings may differ today — please call 089214 93297 before visiting.",
    hi: "त्योहार के समय: आज ओपीडी का समय बदल सकता है — कृपया आने से पहले 089214 93297 पर कॉल करें।",
};

const FestivalBanner = () => {
    const { lang } = useLang();
    const [notice, setNotice] = useState(null);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        axios.get(`${API}/settings/festival-notice`)
            .then(({ data }) => {
                if (data.enabled) {
                    const key = `festival-dismissed:${data.message_en}|${data.message_hi}`;
                    if (!sessionStorage.getItem(key)) setNotice(data);
                }
            })
            .catch(() => {});
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("festival-banner-on", Boolean(notice) && !dismissed);
        return () => document.documentElement.classList.remove("festival-banner-on");
    }, [notice, dismissed]);

    if (!notice || dismissed) return null;

    const message = (lang === "hi" ? notice.message_hi : notice.message_en) || DEFAULTS[lang] || DEFAULTS.en;

    return (
        <div
            className="fixed top-0 left-0 right-0 z-[70] bg-amber-400 text-amber-950"
            data-testid="festival-banner"
            role="status"
        >
            <div className="max-w-7xl mx-auto px-4 md:px-10 h-11 flex items-center justify-center gap-3">
                <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <p className="text-xs md:text-sm font-bold truncate" data-testid="festival-banner-text">{message}</p>
                <button
                    onClick={() => {
                        sessionStorage.setItem(`festival-dismissed:${notice.message_en}|${notice.message_hi}`, "1");
                        setDismissed(true);
                    }}
                    className="ml-auto shrink-0 w-7 h-7 flex items-center justify-center rounded-full hover:bg-amber-500/60 transition-colors"
                    aria-label="Dismiss notice"
                    data-testid="festival-banner-dismiss"
                >
                    <X className="w-4 h-4" aria-hidden="true" />
                </button>
            </div>
        </div>
    );
};

export default FestivalBanner;
