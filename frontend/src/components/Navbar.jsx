import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HeartPulse, Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Doctor" },
    { to: "/services", label: "Treatments" },
    { to: "/contact", label: "Contact" },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed top-0 inset-x-0 z-50 bg-[#FAFAFA]/85 backdrop-blur-xl border-b border-teal-900/10">
            <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
                <Link to="/" data-testid="nav-logo" className="flex items-center gap-3 group">
                    <span className="w-10 h-10 rounded-full bg-[#042F2E] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                        <HeartPulse className="w-5 h-5" />
                    </span>
                    <span className="leading-tight">
                        <span className="block font-display font-bold text-[#042F2E] tracking-tight">Dr. Rohit Bhagat</span>
                        <span className="block text-[11px] uppercase tracking-[0.18em] text-teal-700 font-semibold">Physician · Cardiologist</span>
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-8" data-testid="nav-links">
                    {links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                            className={({ isActive }) =>
                                `text-sm font-semibold tracking-wide transition-colors duration-300 ${
                                    isActive ? "text-teal-700" : "text-slate-500 hover:text-[#042F2E]"
                                }`
                            }
                        >
                            {l.label}
                        </NavLink>
                    ))}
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
                    aria-label="Toggle menu"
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
                    >
                        <div className="px-6 py-6 flex flex-col gap-5">
                            {links.map((l) => (
                                <NavLink
                                    key={l.to}
                                    to={l.to}
                                    onClick={() => setOpen(false)}
                                    data-testid={`nav-mobile-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                                    className="font-display text-2xl font-bold text-[#042F2E]"
                                >
                                    {l.label}
                                </NavLink>
                            ))}
                            <a
                                href="tel:+918921493297"
                                data-testid="nav-mobile-call-button"
                                className="inline-flex items-center gap-2 bg-teal-700 text-white font-bold px-5 py-3 rounded-full w-fit"
                            >
                                <Phone className="w-4 h-4" /> Call Now
                            </a>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
