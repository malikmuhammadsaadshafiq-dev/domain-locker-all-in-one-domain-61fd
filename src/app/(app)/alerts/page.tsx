"use client";

import { useState } from "react";
import { Bell, ShieldCheck, GitBranch, Mail, Webhook, Save } from "lucide-react";

interface Rule {
  id: string;
  label: string;
  description: string;
  icon: typeof Bell;
  enabled: boolean;
  threshold: number;
  unit: string;
}

const defaultRules: Rule[] = [
  { id: "expiry", label: "Domain expiry", description: "Alert before a domain expires", icon: Bell, enabled: true, threshold: 30, unit: "days" },
  { id: "ssl", label: "SSL certificate expiry", description: "Alert before SSL cert lapses", icon: ShieldCheck, enabled: true, threshold: 14, unit: "days" },
  { id: "dns", label: "DNS change detected", description: "Alert when DNS records change", icon: GitBranch, enabled: false, threshold: 0, unit: "" },
];

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      role="switch"
      aria-checked={enabled}
      onClick={onChange}
      className={`w-10 h-5.5 rounded-full relative transition-colors duration-200 shrink-0 ${enabled ? "bg-teal-600" : "bg-slate-200"}`}
      style={{ height: "22px" }}
    >
      <span className={`absolute top-0.5 left-0.5 w-[18px] h-[18px] bg-white rounded-full shadow transition-transform duration-200 ${enabled ? "translate-x-[18px]" : "translate-x-0"}`} />
    </button>
  );
}

export default function AlertsPage() {
  const [rules, setRules] = useState<Rule[]>(defaultRules);
  const [email, setEmail] = useState("marcos@verdefin.io");
  const [webhook, setWebhook] = useState("");
  const [saved, setSaved] = useState(false);

  const toggle = (id: string) => setRules(r => r.map(rule => rule.id === id ? { ...rule, enabled: !rule.enabled } : rule));
  const setThreshold = (id: string, val: number) => setRules(r => r.map(rule => rule.id === id ? { ...rule, threshold: val } : rule));

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Alert Rules</h1>
        <p className="text-sm text-slate-500 mt-1">Configure when and how you get notified about your domains.</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2.5 bg-teal-50 border border-teal-200 text-teal-700 px-4 py-3 rounded-xl mb-6 text-sm font-medium">
          <Save className="w-4 h-4 shrink-0" strokeWidth={2} /> Preferences saved.
        </div>
      )}

      {/* Alert rules */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Alert triggers</h2>
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm divide-y divide-slate-100 overflow-hidden">
          {rules.map(rule => {
            const Icon = rule.icon;
            return (
              <div key={rule.id} className="px-6 py-5">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-slate-600" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{rule.label}</p>
                      <p className="text-xs text-slate-400">{rule.description}</p>
                    </div>
                  </div>
                  <Toggle enabled={rule.enabled} onChange={() => toggle(rule.id)} />
                </div>
                {rule.enabled && rule.unit && (
                  <div className="ml-11 flex items-center gap-3">
                    <label className="text-xs text-slate-500">Notify me</label>
                    <input
                      type="number"
                      min={1}
                      max={365}
                      value={rule.threshold}
                      onChange={e => setThreshold(rule.id, parseInt(e.target.value, 10) || 0)}
                      className="w-16 px-2 py-1.5 border border-slate-200 rounded-lg text-sm text-center font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                    />
                    <span className="text-xs text-slate-500">{rule.unit} before</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Notification channels */}
      <section className="mb-8">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Notification channels</h2>
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm divide-y divide-slate-100 overflow-hidden">
          <div className="px-6 py-5 flex flex-col gap-1.5">
            <label htmlFor="email" className="flex items-center gap-2 text-xs font-semibold text-slate-700 uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5" strokeWidth={2} /> Email
            </label>
            <input
              id="email" type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>
          <div className="px-6 py-5 flex flex-col gap-1.5">
            <label htmlFor="webhook" className="flex items-center gap-2 text-xs font-semibold text-slate-700 uppercase tracking-wider">
              <Webhook className="w-3.5 h-3.5" strokeWidth={2} /> Webhook URL
            </label>
            <input
              id="webhook" type="url" value={webhook} onChange={e => setWebhook(e.target.value)}
              placeholder="https://hooks.slack.com/services/..."
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 placeholder-slate-300"
            />
            <p className="text-xs text-slate-400">Sends a POST with domain name, event type, and days remaining.</p>
          </div>
        </div>
      </section>

      <button
        onClick={handleSave}
        className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 active:scale-[0.98] text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-all duration-150"
      >
        <Save className="w-4 h-4" strokeWidth={2} /> Save preferences
      </button>
    </div>
  );
}
