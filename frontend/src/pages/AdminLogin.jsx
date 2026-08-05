import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { HeartPulse, Loader2, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const formatError = (detail) => {
    if (detail == null) return "Something went wrong. Please try again.";
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) return detail.map((e) => e?.msg || "").filter(Boolean).join(" ");
    return String(detail);
};

const AdminLogin = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [otp, setOtp] = useState("");
    const [otpStep, setOtpStep] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { setUser } = useAuth();
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const { data } = await axios.post(`${API}/auth/login`, form, { withCredentials: true });
            if (data.otp_required) {
                setOtpStep(true);
            } else {
                setUser(data);
                navigate("/admin/dashboard");
            }
        } catch (err) {
            setError(formatError(err.response?.data?.detail));
        } finally {
            setLoading(false);
        }
    };

    const submitOtp = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const { data } = await axios.post(`${API}/auth/verify-otp`, { email: form.email, code: otp }, { withCredentials: true });
            setUser(data);
            navigate("/admin/dashboard");
        } catch (err) {
            setError(formatError(err.response?.data?.detail));
        } finally {
            setLoading(false);
        }
    };

    return (
        <main id="main-content" tabIndex={-1} className="min-h-screen flex items-center justify-center px-6 pt-20" data-testid="admin-login-page">
            <div className="w-full max-w-md">
                <div className="flex items-center gap-3 mb-10">
                    <span className="w-12 h-12 rounded-full bg-[#042F2E] text-white flex items-center justify-center">
                        <HeartPulse className="w-6 h-6" />
                    </span>
                    <div>
                        <p className="font-display text-2xl font-bold tracking-tight text-[#042F2E]">Staff Login</p>
                        <p className="text-xs uppercase tracking-[0.18em] text-teal-700 font-semibold">Mediwin Hospital</p>
                    </div>
                </div>

                {otpStep ? (
                    <form onSubmit={submitOtp} className="bg-white border border-teal-900/10 rounded-2xl p-8 space-y-5" data-testid="admin-otp-form">
                        <div className="space-y-2">
                            <Label htmlFor="admin-otp" className="text-xs font-bold uppercase tracking-[0.15em] text-[#042F2E]">Verification Code</Label>
                            <Input id="admin-otp" data-testid="admin-otp-input" type="text" required
                                inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="\d{6}"
                                placeholder="6-digit code" value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                                className="h-12 rounded-lg border-teal-900/15 focus-visible:ring-teal-700 font-medium text-center text-xl tracking-[0.5em]" />
                            <p className="text-sm font-medium text-slate-600">
                                We emailed a 6-digit code to the clinic inbox (mediwinhospital@gmail.com). It expires in 10 minutes.
                            </p>
                        </div>
                        {error && (
                            <p role="alert" className="text-sm font-semibold text-red-600" data-testid="admin-otp-error">{error}</p>
                        )}
                        <button type="submit" disabled={loading || otp.length !== 6} data-testid="admin-otp-submit"
                            className="group w-full inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-[#042F2E] disabled:opacity-60 text-white font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95">
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                            Verify &amp; Sign In
                            {!loading && <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
                        </button>
                        <button type="button" onClick={() => { setOtpStep(false); setOtp(""); setError(""); }} data-testid="admin-otp-back"
                            className="w-full text-sm font-bold text-teal-700 hover:text-[#042F2E] transition-colors">
                            Back to password
                        </button>
                    </form>
                ) : (
                <form onSubmit={submit} className="bg-white border border-teal-900/10 rounded-2xl p-8 space-y-5" data-testid="admin-login-form">
                    <div className="space-y-2">
                        <Label htmlFor="admin-email" className="text-xs font-bold uppercase tracking-[0.15em] text-[#042F2E]">Email</Label>
                        <Input id="admin-email" data-testid="admin-email-input" type="email" required
                            autoComplete="username"
                            placeholder="staff@mediwinhospital.in" value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="h-12 rounded-lg border-teal-900/15 focus-visible:ring-teal-700 font-medium" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="admin-password" className="text-xs font-bold uppercase tracking-[0.15em] text-[#042F2E]">Password</Label>
                        <Input id="admin-password" data-testid="admin-password-input" type="password" required
                            autoComplete="current-password"
                            placeholder="••••••••" value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            className="h-12 rounded-lg border-teal-900/15 focus-visible:ring-teal-700 font-medium" />
                    </div>
                    {error && (
                        <p role="alert" className="text-sm font-semibold text-red-600" data-testid="admin-login-error">{error}</p>
                    )}
                    <button type="submit" disabled={loading} data-testid="admin-login-submit"
                        className="group w-full inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-[#042F2E] disabled:opacity-60 text-white font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95">
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                        Sign In
                        {!loading && <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
                    </button>
                </form>
                )}
            </div>
        </main>
    );
};

export default AdminLogin;
