"use client";

import { useState } from "react";
import { User, CreditCard, Shield, Trash2, Save } from "lucide-react";

export default function SettingsPage() {
  const [name, setName] = useState("Marcos Albrecht");
  const [email, setEmail] = useState("marcos@verdefin.io");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your account and billing preferences.</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2.5 bg-teal-50 border border-teal-200 text-teal-700 px-4 py-3 rounded-xl mb-6 text-sm font-medium">
          <Save className="w-4 h-4 shrink-0" strokeWidth={2} /> Profile saved.
        </div>
      )}

      {/* Profile */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Profile</h2>
        </div>
        <form onSubmit={handleSave} className="bg-white rounded-xl border border-slate-200/70 shadow-sm p-6 space-y-4">
          <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold shrink-0">
              MA
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">{name}</p>
              <p className="text-xs text-slate-400">{email}</p>
            </div>
          </div>

          {[
            { id: "name", label: "Full name", value: name, setter: setName, type: "text" },
            { id: "email-s", label: "Email", value: email, setter: setEmail, type: "email" },
          ].map(f => (
            <div key={f.id} className="flex flex-col gap-1.5">
              <label htmlFor={f.id} className="text-xs font-semibold text-slate-700 uppercase tracking-wider">{f.label}</label>
              <input
                id={f.id} type={f.type} value={f.value}
                onChange={e => f.setter(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>
          ))}

          <button type="submit" className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 active:scale-[0.98] text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-all duration-150">
            <Save className="w-4 h-4" strokeWidth={2} /> Save profile
          </button>
        </form>
      </section>

      {/* Plan */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <CreditCard className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Plan & Billing</h2>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-semibold text-slate-800">Pro Plan</p>
              <p className="text-xs text-slate-400">$29/month &middot; Renews June 1, 2025</p>
            </div>
            <span className="bg-teal-50 text-teal-700 border border-teal-200 text-xs font-semibold px-2.5 py-1 rounded-full">Active</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="text-sm text-slate-600 hover:text-slate-800 border border-slate-200 px-4 py-2 rounded-lg transition-colors font-medium">
              Manage billing
            </button>
            <button className="text-sm text-slate-400 hover:text-slate-600 px-4 py-2 transition-colors">
              Downgrade plan
            </button>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-4 h-4 text-slate-400" strokeWidth={1.5} />
          <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Security</h2>
        </div>
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm p-6 space-y-3">
          <button className="w-full text-left text-sm font-medium text-slate-700 hover:text-slate-900 py-2 border-b border-slate-100 transition-colors">
            Change password →
          </button>
          <button className="w-full text-left text-sm font-medium text-slate-700 hover:text-slate-900 py-2 transition-colors">
            Enable two-factor authentication →
          </button>
        </div>
      </section>

      {/* Danger */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Trash2 className="w-4 h-4 text-rose-400" strokeWidth={1.5} />
          <h2 className="text-xs font-semibold text-rose-500 uppercase tracking-wider">Danger zone</h2>
        </div>
        <div className="bg-white rounded-xl border border-rose-200 shadow-sm p-6">
          <p className="text-sm text-slate-600 mb-4">Deleting your account is permanent. All domain data and alerts will be removed immediately.</p>
          <button className="flex items-center gap-2 border border-rose-200 text-rose-600 hover:bg-rose-50 font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
            <Trash2 className="w-4 h-4" strokeWidth={2} /> Delete account
          </button>
        </div>
      </section>
    </div>
  );
}
