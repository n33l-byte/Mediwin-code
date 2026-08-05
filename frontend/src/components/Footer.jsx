import { Link } from "react-router-dom";
import { HeartPulse, Phone, MapPin, Clock } from "lucide-react";
import ECGLine from "./ECGLine";
import { useLang } from "@/context/LanguageContext";

const Footer = () => {
    const { t } = useLang();
    return (
        <footer className="bg-[#042F2E] text-white" data-testid="site-footer">
            <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-10">
                <ECGLine className="w-full h-16 opacity-30 mb-16" stroke="#5EEAD4" animate={false} />
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                <HeartPulse className="w-5 h-5 text-teal-300" />
                            </span>
                            <span className="font-display text-2xl font-bold tracking-tight">Mediwin Hospital</span>
                        </div>
                        <p className="text-teal-100/70 text-sm leading-relaxed max-w-sm">
                            {t("ft.tagline")}
                        </p>
                    </div>
                    <div className="md:col-span-3">
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300 mb-6">{t("ft.explore")}</h2>
                        <ul className="space-y-3 text-sm">
                            <li><Link data-testid="footer-link-home" to="/" className="text-teal-100/80 hover:text-white transition-colors">{t("nav.home")}</Link></li>
                            <li><Link data-testid="footer-link-about" to="/about" className="text-teal-100/80 hover:text-white transition-colors">{t("nav.about")}</Link></li>
                            <li><Link data-testid="footer-link-services" to="/services" className="text-teal-100/80 hover:text-white transition-colors">{t("nav.services")}</Link></li>
                            <li><Link data-testid="footer-link-timings" to="/timings" className="text-teal-100/80 hover:text-white transition-colors">{t("nav.timings")}</Link></li>
                            <li><Link data-testid="footer-link-contact" to="/contact" className="text-teal-100/80 hover:text-white transition-colors">{t("nav.contact")}</Link></li>
                        </ul>
                    </div>
                    <div className="md:col-span-4">
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300 mb-6">{t("ft.visit")}</h2>
                        <ul className="space-y-4 text-sm text-teal-100/80">
                            <li className="flex gap-3">
                                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-teal-300" />
                                <span>Mediwin Hospital, 12/73, Block 12, Raj Nagar, Ghaziabad, Uttar Pradesh 201002</span>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Phone className="w-4 h-4 shrink-0 text-teal-300" />
                                <a href="tel:+918921493297" data-testid="footer-phone" className="hover:text-white transition-colors">+91 89214 93297</a>
                            </li>
                            <li className="flex gap-3 items-center">
                                <Clock className="w-4 h-4 shrink-0 text-teal-300" />
                                <span>{t("ft.hours")}</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-teal-100/50">
                    <span>© {new Date().getFullYear()} Mediwin Hospital · Raj Nagar, Ghaziabad</span>
                    <span>{t("ft.rated")}</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
