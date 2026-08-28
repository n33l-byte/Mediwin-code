import { useEffect, lazy, Suspense } from "react";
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
import ErrorBoundary from "@/components/ErrorBoundary";
import ScrollProgress from "@/components/ScrollProgress";
import Home from "@/pages/Home";

const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const Contact = lazy(() => import("@/pages/Contact"));
const Department = lazy(() => import("@/pages/Department"));
const Timings = lazy(() => import("@/pages/Timings"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const AdminLogin = lazy(() => import("@/pages/AdminLogin"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));

const RouteFallback = () => (
    <div className="min-h-[60vh] flex items-center justify-center" role="status" aria-live="polite">
        <span className="sr-only">Loading…</span>
        <div className="w-10 h-10 rounded-full border-2 border-teal-700/20 border-t-teal-700 animate-spin" aria-hidden="true" />
    </div>
);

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
                        <Suspense fallback={<RouteFallback />}>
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
                        </Suspense>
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
