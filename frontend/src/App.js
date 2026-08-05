import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FestivalBanner from "@/components/FestivalBanner";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProtectedRoute from "@/components/ProtectedRoute";
import { AuthProvider } from "@/context/AuthContext";
import { LangProvider, useLang } from "@/context/LanguageContext";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import Department from "@/pages/Department";
import Timings from "@/pages/Timings";
import NotFound from "@/pages/NotFound";
import ErrorBoundary from "@/components/ErrorBoundary";
import ScrollProgress from "@/components/ScrollProgress";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname]);
    return null;
};

const SkipLink = () => {
    const { t } = useLang();
    return (
        <a href="#main-content" data-testid="skip-link" className="skip-link">
            {t("a11y.skip")}
        </a>
    );
};

function App() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ lerp: 0.14, smoothWheel: true });
        let rafId;
        const raf = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return (
        <div className="App bg-[#FAFAFA] text-[#0B1515] font-body antialiased">
            <BrowserRouter>
                <LangProvider>
                <AuthProvider>
                <MotionConfig reducedMotion="user">
                    <SkipLink />
                    <ScrollToTop />
                    <ScrollProgress />
                    <FestivalBanner />
                    <Navbar />
                    <ErrorBoundary>
                        <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/departments/medicine-cardiology" element={<Department dept="medicine" />} />
                        <Route path="/departments/gynaecology" element={<Department dept="gynaecology" />} />
                        <Route path="/departments/orthopaedics" element={<Department dept="orthopaedics" />} />
                        <Route path="/departments/radiology" element={<Department dept="radiology" />} />
                        <Route path="/departments/ent" element={<Department dept="ent" />} />
                        <Route path="/departments/psychiatry" element={<Department dept="psychiatry" />} />
                        <Route path="/timings" element={<Timings />} />
                        <Route path="*" element={<NotFound />} />
                        <Route path="/admin" element={<AdminLogin />} />
                        <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
                        </Routes>
                    </ErrorBoundary>
                    <Footer />
                    <WhatsAppButton />
                    <Toaster position="top-center" richColors />
                </MotionConfig>
                </AuthProvider>
                </LangProvider>
            </BrowserRouter>
        </div>
    );
}

export default App;
