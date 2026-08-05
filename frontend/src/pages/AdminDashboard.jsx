import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CalendarDays, LogOut, Megaphone, Phone, RefreshCw, Users } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const STATUS_STYLES = {
    new: "bg-amber-100 text-amber-800",
    confirmed: "bg-teal-100 text-teal-800",
    done: "bg-slate-200 text-slate-600",
};
const STATUS_LABELS = { new: "New", confirmed: "Confirmed", done: "Done" };

const AdminDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [notice, setNotice] = useState({ enabled: false, message_en: "", message_hi: "" });
    const [noticeSaving, setNoticeSaving] = useState(false);
    const { setUser } = useAuth();
    const navigate = useNavigate();

    const load = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(`${API}/appointments`, { withCredentials: true });
            setAppointments(data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
        } catch {
            setAppointments([]);
        } finally {
            setLoading(false);
        }
    };

    const loadNotice = async () => {
        try {
            const { data } = await axios.get(`${API}/settings/festival-notice`, { withCredentials: true });
            setNotice({ enabled: data.enabled, message_en: data.message_en || "", message_hi: data.message_hi || "" });
        } catch {}
    };

    useEffect(() => {
        load();
        loadNotice();
    }, []);

    const saveNotice = async () => {
        setNoticeSaving(true);
        try {
            await axios.put(`${API}/settings/festival-notice`, notice, { withCredentials: true });
            toast.success(notice.enabled ? "Festival notice is now ON — visible on the website." : "Festival notice turned off.");
        } catch {
            toast.error("Could not save the notice. Please try again.");
        } finally {
            setNoticeSaving(false);
        }
    };

    const markStatus = async (id, status) => {
        try {
            const { data } = await axios.patch(`${API}/appointments/${id}/status`, { status }, { withCredentials: true });
            setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status: data.status } : a)));
        } catch {}
    };

    const logout = async () => {
        await axios.post(`${API}/auth/logout`, {}, { withCredentials: true });
        setUser(false);
        navigate("/admin");
    };

    return (
        <main id="main-content" tabIndex={-1} className="pt-32 md:pt-36 pb-24 min-h-screen" data-testid="admin-dashboard">
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-700 mb-4">Staff Dashboard</p>
                        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-none text-[#042F2E]" data-testid="dashboard-heading">
                            Appointment Requests
                        </h1>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={load} data-testid="dashboard-refresh-button"
                            className="inline-flex items-center gap-2 border border-teal-900/20 hover:border-teal-700 text-[#042F2E] font-bold px-5 py-3 rounded-full transition-colors active:scale-95">
                            <RefreshCw className="w-4 h-4" /> Refresh
                        </button>
                        <button onClick={logout} data-testid="dashboard-logout-button"
                            className="inline-flex items-center gap-2 bg-[#042F2E] hover:bg-teal-700 text-white font-bold px-5 py-3 rounded-full transition-colors active:scale-95">
                            <LogOut className="w-4 h-4" /> Logout
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                    <div className="bg-white border border-teal-900/10 rounded-xl p-8" data-testid="dashboard-stat-total">
                        <Users className="w-6 h-6 text-teal-700 mb-4" />
                        <p className="font-display text-5xl font-black tracking-tighter text-teal-700">{appointments.length}</p>
                        <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Total requests</p>
                    </div>
                    <div className="bg-white border border-teal-900/10 rounded-xl p-8" data-testid="dashboard-stat-latest">
                        <CalendarDays className="w-6 h-6 text-teal-700 mb-4" />
                        <p className="font-display text-2xl font-bold tracking-tight text-[#042F2E]">
                            {appointments[0] ? new Date(appointments[0].created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "—"}
                        </p>
                        <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Latest request</p>
                    </div>
                </div>

                <div className="bg-white border border-teal-900/10 rounded-xl p-8 mb-12" data-testid="festival-notice-card">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3">
                            <Megaphone className="w-6 h-6 text-teal-700" />
                            <div>
                                <h2 className="font-display text-xl font-bold tracking-tight text-[#042F2E]">Festival Hours Notice</h2>
                                <p className="text-sm font-medium text-slate-500">Show a banner on the website when OPD timings change for a festival.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-bold uppercase tracking-[0.15em] ${notice.enabled ? "text-teal-700" : "text-slate-400"}`} data-testid="festival-notice-state">
                                {notice.enabled ? "On" : "Off"}
                            </span>
                            <Switch
                                checked={notice.enabled}
                                onCheckedChange={(v) => setNotice({ ...notice, enabled: v })}
                                data-testid="festival-notice-toggle"
                                aria-label="Toggle festival notice"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <Input
                            value={notice.message_en}
                            onChange={(e) => setNotice({ ...notice, message_en: e.target.value })}
                            placeholder="English message (default: Festival hours: OPD timings may differ today…)"
                            maxLength={300}
                            data-testid="festival-notice-message-en"
                            className="h-12 rounded-lg border-teal-900/15 focus-visible:ring-teal-700 font-medium"
                        />
                        <Input
                            value={notice.message_hi}
                            onChange={(e) => setNotice({ ...notice, message_hi: e.target.value })}
                            placeholder="हिंदी संदेश (खाली छोड़ने पर डिफ़ॉल्ट दिखेगा)"
                            maxLength={300}
                            data-testid="festival-notice-message-hi"
                            className="h-12 rounded-lg border-teal-900/15 focus-visible:ring-teal-700 font-medium"
                        />
                    </div>
                    <button onClick={saveNotice} disabled={noticeSaving} data-testid="festival-notice-save"
                        className="inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] disabled:opacity-60 text-white font-bold px-6 py-3 rounded-full transition-colors active:scale-95">
                        {noticeSaving ? "Saving…" : "Save Notice"}
                    </button>
                </div>

                {loading ? (
                    <p className="text-slate-500 font-medium" data-testid="dashboard-loading">Loading appointments…</p>
                ) : appointments.length === 0 ? (
                    <div className="bg-white border border-teal-900/10 rounded-xl p-16 text-center" data-testid="dashboard-empty">
                        <p className="font-display text-2xl font-bold text-[#042F2E]">No appointment requests yet</p>
                        <p className="mt-2 text-sm text-slate-500 font-medium">New requests from the website will appear here.</p>
                    </div>
                ) : (
                    <div className="space-y-4" data-testid="dashboard-appointments-list">
                        {appointments.map((a) => (
                            <div key={a.id} className="bg-white border border-teal-900/10 rounded-xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:border-teal-700/40 transition-colors"
                                data-testid={`appointment-row-${a.id}`}>
                                <div className="md:col-span-3">
                                    <p className="font-display text-xl font-bold tracking-tight text-[#042F2E]">{a.name}</p>
                                    <a href={`tel:${a.phone}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-[#042F2E]">
                                        <Phone className="w-3.5 h-3.5" /> {a.phone}
                                    </a>
                                    {a.email && <p className="text-sm font-medium text-slate-500 mt-0.5">{a.email}</p>}
                                </div>
                                <div className="md:col-span-2">
                                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">Concern</p>
                                    <p className="font-semibold text-[#042F2E]">{a.concern}</p>
                                </div>
                                <div className="md:col-span-2">
                                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">Preferred date</p>
                                    <p className="font-semibold text-[#042F2E]">{a.date}</p>
                                </div>
                                <div className="md:col-span-2">
                                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">Note</p>
                                    <p className="text-sm font-medium text-slate-600">{a.message || "—"}</p>
                                </div>
                                <div className="md:col-span-3 flex flex-wrap items-center gap-2 md:justify-end">
                                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${STATUS_STYLES[a.status || "new"]}`} data-testid={`appointment-status-${a.id}`}>
                                        {STATUS_LABELS[a.status || "new"]}
                                    </span>
                                    {(a.status || "new") === "new" && (
                                        <button onClick={() => markStatus(a.id, "confirmed")} data-testid={`appointment-confirm-${a.id}`}
                                            className="text-xs font-bold px-3 py-1.5 rounded-full bg-teal-700 text-white hover:bg-[#042F2E] transition-colors active:scale-95">
                                            Confirm
                                        </button>
                                    )}
                                    {a.status === "confirmed" && (
                                        <button onClick={() => markStatus(a.id, "done")} data-testid={`appointment-done-${a.id}`}
                                            className="text-xs font-bold px-3 py-1.5 rounded-full border border-teal-900/20 text-[#042F2E] hover:border-teal-700 transition-colors active:scale-95">
                                            Mark Done
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};

export default AdminDashboard;
