import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { HeartPulse, Phone, Menu, X, Languages, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/context/LanguageContext";

const links = [
    { to: "/", label: "nav.home", testid: "home" },
    { to: "/about", label: "nav.about", testid: "about-doctor" },
    { to: "/services", label: "nav.services", testid: "treatments" },
    { to: "/timings", label: "nav.timings", testid: "timings" },
    { to: "/contact", label: "nav.contact", testid: "contact" },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [deptOpen, setDeptOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { lang, setLang, t } = useLang();
    const toggleLang = () => setLang(lang === "en" ? "hi" : "en");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <header id="site-header" className={`fixed top-0 inset-x-0 z-50 bg-[#FAFAFA]/85 backdrop-blur-xl border-b border-teal-900/10 transition-shadow duration-300 ${scrolled ? "shadow-lg shadow-teal-900/10" : ""}`}>
            <div className={`max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
                <Link to="/" data-testid="nav-logo" className="flex items-center gap-3 group">
                    <span className="w-10 h-10 rounded-full bg-[#042F2E] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                        <HeartPulse className="w-5 h-5" />
                    </span>
                    <span className="leading-tight">
                        <span className="block font-display font-bold text-[#042F2E] tracking-tight">Mediwin Hospital</span>
                        <span className="block text-[11px] uppercase tracking-[0.18em] text-teal-700 font-semibold">Multi-Speciality · Raj Nagar</span>
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-8" data-testid="nav-links" aria-label={t("a11y.primaryNav")}>
                    {links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            data-testid={`nav-link-${l.testid}`}
                            className={({ isActive }) =>
                                `text-sm font-semibold tracking-wide transition-colors duration-300 ${
                                    isActive ? "text-teal-700" : "text-slate-500 hover:text-[#042F2E]"
                                }`
                            }
                        >
                            {t(l.label)}
                        </NavLink>
                    ))}
                    <div
                        className="relative"
                        onMouseEnter={() => setDeptOpen(true)}
                        onMouseLeave={() => setDeptOpen(false)}
                        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDeptOpen(false); }}
                        onKeyDown={(e) => { if (e.key === "Escape") setDeptOpen(false); }}
                    >
                        <button
                            data-testid="nav-departments-toggle"
                            onClick={() => setDeptOpen(!deptOpen)}
                            aria-expanded={deptOpen}
                            aria-haspopup="true"
                            aria-controls="nav-departments-menu"
                            className="inline-flex items-center gap-1 text-sm font-semibold tracking-wide text-slate-500 hover:text-[#042F2E] transition-colors duration-300"
                        >
                            {t("nav.departments")}
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${deptOpen ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                            {deptOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 8 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute top-full left-0 mt-2 w-64 bg-white border border-teal-900/10 rounded-xl shadow-lg shadow-teal-900/5 p-2"
                                    data-testid="nav-departments-menu"
                                    id="nav-departments-menu"
                                >
                                    <NavLink to="/departments/medicine-cardiology" data-testid="nav-link-medicine"
                                        className="block px-4 py-3 rounded-lg text-sm font-semibold text-[#042F2E] hover:bg-teal-50 transition-colors">
                                        {t("nav.deptMed")}
                                    </NavLink>
                                    <NavLink to="/departments/gynaecology" data-testid="nav-link-gynaecology"
                                        className="block px-4 py-3 rounded-lg text-sm font-semibold text-[#042F2E] hover:bg-teal-50 transition-colors">
                                        {t("nav.deptGyn")}
                                    </NavLink>
                                    <NavLink to="/departments/orthopaedics" data-testid="nav-link-orthopaedics"
                                        className="block px-4 py-3 rounded-lg text-sm font-semibold text-[#042F2E] hover:bg-teal-50 transition-colors">
                                        {t("nav.deptOrtho")}
                                    </NavLink>
                                    <NavLink to="/departments/radiology" data-testid="nav-link-radiology"
                                        className="block px-4 py-3 rounded-lg text-sm font-semibold text-[#042F2E] hover:bg-teal-50 transition-colors">
                                        {t("nav.deptRadio")}
                                    </NavLink>
                                    <NavLink to="/departments/ent" data-testid="nav-link-ent"
                                        className="block px-4 py-3 rounded-lg text-sm font-semibold text-[#042F2E] hover:bg-teal-50 transition-colors">
                                        {t("nav.deptEnt")}
                                    </NavLink>
                                    <NavLink to="/departments/psychiatry" data-testid="nav-link-psychiatry"
                                        className="block px-4 py-3 rounded-lg text-sm font-semibold text-[#042F2E] hover:bg-teal-50 transition-colors">
                                        {t("nav.deptPsych")}
                                    </NavLink>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                    <button
                        onClick={toggleLang}
                        data-testid="lang-toggle-button"
                        className="inline-flex items-center gap-1.5 border border-teal-900/20 hover:border-teal-700 text-[#042F2E] text-sm font-bold px-4 py-2.5 rounded-full transition-colors duration-300 active:scale-95"
                        aria-label="Switch language"
                    >
                        <Languages className="w-4 h-4 text-teal-700" />
                        {lang === "en" ? "हिंदी" : "EN"}
                    </button>
                    <a
                        href="tel:+918921493297"
                        data-testid="nav-call-button"
                        className="group inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] text-white text-sm font-bold px-5 py-2.5 rounded-full transition-colors duration-300 active:scale-95"
                    >
                        <Phone className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12" />
                        089214 93297
                    </a>
                </nav>

                <button
                    data-testid="nav-mobile-toggle"
                    onClick={() => setOpen(!open)}
                    className="md:hidden w-10 h-10 flex items-center justify-center text-[#042F2E]"
                    aria-label={open ? t("a11y.menuClose") : t("a11y.menuOpen")}
                    aria-expanded={open}
                    aria-controls="nav-mobile-menu"
                >
                    {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="md:hidden overflow-hidden border-t border-teal-900/10 bg-[#FAFAFA]"
                        data-testid="nav-mobile-menu"
                        id="nav-mobile-menu"
                        aria-label={t("a11y.mobileNav")}
                    >
                        <div className="px-6 py-6 flex flex-col gap-5">
                            {links.map((l) => (
                                <NavLink
                                    key={l.to}
                                    to={l.to}
                                    onClick={() => setOpen(false)}
                                    data-testid={`nav-mobile-link-${l.testid}`}
                                    className="font-display text-2xl font-bold text-[#042F2E] py-1.5"
                                >
                                    {t(l.label)}
                                </NavLink>
                            ))}
                            <NavLink to="/departments/medicine-cardiology" onClick={() => setOpen(false)}
                                data-testid="nav-mobile-link-medicine" className="font-display text-2xl font-bold text-[#042F2E] py-1.5">
                                {t("nav.deptMed")}
                            </NavLink>
                            <NavLink to="/departments/gynaecology" onClick={() => setOpen(false)}
                                data-testid="nav-mobile-link-gynaecology" className="font-display text-2xl font-bold text-[#042F2E] py-1.5">
                                {t("nav.deptGyn")}
                            </NavLink>
                            <NavLink to="/departments/orthopaedics" onClick={() => setOpen(false)}
                                data-testid="nav-mobile-link-orthopaedics" className="font-display text-2xl font-bold text-[#042F2E] py-1.5">
                                {t("nav.deptOrtho")}
                            </NavLink>
                            <NavLink to="/departments/radiology" onClick={() => setOpen(false)}
                                data-testid="nav-mobile-link-radiology" className="font-display text-2xl font-bold text-[#042F2E] py-1.5">
                                {t("nav.deptRadio")}
                            </NavLink>
                            <NavLink to="/departments/ent" onClick={() => setOpen(false)}
                                data-testid="nav-mobile-link-ent" className="font-display text-2xl font-bold text-[#042F2E] py-1.5">
                                {t("nav.deptEnt")}
                            </NavLink>
                            <NavLink to="/departments/psychiatry" onClick={() => setOpen(false)}
                                data-testid="nav-mobile-link-psychiatry" className="font-display text-2xl font-bold text-[#042F2E] py-1.5">
                                {t("nav.deptPsych")}
                            </NavLink>
                            <div className="flex items-center gap-3">
                                <a
                                    href="tel:+918921493297"
                                    data-testid="nav-mobile-call-button"
                                    className="inline-flex items-center gap-2 bg-teal-700 text-white font-bold px-5 py-3 rounded-full w-fit"
                                >
                                    <Phone className="w-4 h-4" /> {t("nav.call")}
                                </a>
                                <button
                                    onClick={toggleLang}
                                    data-testid="lang-toggle-button-mobile"
                                    className="inline-flex items-center gap-1.5 border border-teal-900/20 text-[#042F2E] text-sm font-bold px-4 py-3 rounded-full"
                                >
                                    <Languages className="w-4 h-4 text-teal-700" />
                                    {lang === "en" ? "हिंदी" : "EN"}
                                </button>
                            </div>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
