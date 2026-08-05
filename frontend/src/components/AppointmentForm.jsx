import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLang } from "@/context/LanguageContext";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CONCERNS = [
    { k: "c1", v: "Heart / Cardiology" },
    { k: "c2", v: "Diabetes" },
    { k: "c3", v: "Hypertension (BP)" },
    { k: "c4", v: "Thyroid" },
    { k: "c5", v: "Heart Failure" },
    { k: "c6", v: "Fever / Infection" },
    { k: "c7", v: "General Medicine" },
    { k: "c8", v: "Preventive Check-up" },
];

const inputCls =
    "h-12 rounded-lg border-teal-900/15 bg-white focus-visible:ring-teal-700 font-medium";

const AppointmentForm = ({ compact = false }) => {
    const { t } = useLang();
    const [form, setForm] = useState({ name: "", phone: "", date: "", concern: "", message: "", email: "" });
    const [loading, setLoading] = useState(false);

    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        if (!form.concern) {
            toast.error(t("form.concernRequired"));
            return;
        }
        setLoading(true);
        try {
            const payload = { ...form };
            if (!payload.email) delete payload.email;
            await axios.post(`${API}/appointments`, payload);
            toast.success(t("form.success"));
            setForm({ name: "", phone: "", date: "", concern: "", message: "", email: "" });
        } catch (err) {
            if (err.response?.status === 429) {
                toast.error(t("form.rateLimited"));
            } else {
                toast.error(t("form.error"));
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={submit} className="space-y-5" data-testid="appointment-form">
            <div className={compact ? "space-y-5" : "grid grid-cols-1 sm:grid-cols-2 gap-5"}>
                <div className="space-y-2">
                    <Label htmlFor="appt-name" className="text-xs font-bold uppercase tracking-[0.15em] text-[#042F2E]">{t("form.name")}</Label>
                    <Input id="appt-name" data-testid="appointment-name-input" required placeholder={t("form.namePh")}
                        autoComplete="name"
                        value={form.name} onChange={set("name")} className={inputCls} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="appt-phone" className="text-xs font-bold uppercase tracking-[0.15em] text-[#042F2E]">{t("form.phone")}</Label>
                    <Input id="appt-phone" data-testid="appointment-phone-input" required type="tel" placeholder={t("form.phonePh")}
                        autoComplete="tel" inputMode="tel"
                        value={form.phone} onChange={set("phone")} className={inputCls} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="appt-email" className="text-xs font-bold uppercase tracking-[0.15em] text-[#042F2E]">
                        {t("form.email")} <span className="text-slate-500 normal-case tracking-normal">{t("form.optional")}</span>
                    </Label>
                    <Input id="appt-email" data-testid="appointment-email-input" type="email" placeholder={t("form.emailPh")}
                        autoComplete="email"
                        value={form.email} onChange={set("email")} className={inputCls} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="appt-date" className="text-xs font-bold uppercase tracking-[0.15em] text-[#042F2E]">{t("form.date")}</Label>
                    <Input id="appt-date" data-testid="appointment-date-input" required type="date"
                        value={form.date} onChange={set("date")} className={inputCls} />
                </div>
                <div className="space-y-2">
                    <Label id="appt-concern-label" className="text-xs font-bold uppercase tracking-[0.15em] text-[#042F2E]">{t("form.concern")}</Label>
                    <Select value={form.concern} onValueChange={(v) => setForm({ ...form, concern: v })}>
                        <SelectTrigger data-testid="appointment-concern-select" aria-labelledby="appt-concern-label" className={inputCls}>
                            <SelectValue placeholder={t("form.concernPh")} />
                        </SelectTrigger>
                        <SelectContent>
                            {CONCERNS.map((c) => (
                                <SelectItem key={c.k} value={c.v} data-testid={`concern-option-${c.v.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
                                    {t(c.k)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="appt-message" className="text-xs font-bold uppercase tracking-[0.15em] text-[#042F2E]">
                    {t("form.message")} <span className="text-slate-500 normal-case tracking-normal">{t("form.optional")}</span>
                </Label>
                <Textarea id="appt-message" data-testid="appointment-message-input" rows={3}
                    placeholder={t("form.messagePh")}
                    value={form.message} onChange={set("message")}
                    className="rounded-lg border-teal-900/15 bg-white focus-visible:ring-teal-700 font-medium" />
            </div>
            <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                data-testid="appointment-submit-button"
                className="btn-primary group inline-flex items-center gap-2 bg-teal-700 hover:bg-[#042F2E] disabled:opacity-60 text-white font-bold px-8 py-4 rounded-full transition-colors duration-300 active:scale-95"
            >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {t("form.submit")}
                {!loading && <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
            </button>
        </form>
    );
};

export default AppointmentForm;
