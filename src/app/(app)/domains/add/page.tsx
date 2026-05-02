"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, Plus, Globe, CheckCircle } from "lucide-react";

type Tab = "manual" | "bulk";

export default function AddDomainPage() {
  const [tab, setTab] = useState<Tab>("manual");
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith(".csv")) setFileName(file.name);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const tabCls = (t: Tab) =>
    `px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 ${
      tab === t ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-700"
    }`;

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/domains" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} /> Back to domains
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Add Domain</h1>
        <p className="text-sm text-slate-500 mt-1">Add manually or import a CSV export from any registrar.</p>
      </div>

      {/* Tab switcher */}
      <div className="inline-flex items-center gap-1 bg-slate-100 rounded-xl p-1 mb-7">
        <button className={tabCls("manual")} onClick={() => setTab("manual")}>
          <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" strokeWidth={2} /> Single domain</span>
        </button>
        <button className={tabCls("bulk")} onClick={() => setTab("bulk")}>
          <span className="flex items-center gap-1.5"><Upload className="w-3.5 h-3.5" strokeWidth={2} /> Bulk CSV</span>
        </button>
      </div>

      {success && (
        <div className="flex items-center gap-2.5 bg-teal-50 border border-teal-200 text-teal-700 px-4 py-3 rounded-xl mb-6 text-sm font-medium">
          <CheckCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
          Domain added successfully.
        </div>
      )}

      {tab === "manual" ? (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm space-y-5">
          {[
            { id: "domain", label: "Domain name", placeholder: "example.com", type: "text", helper: "Without https:// or www." },
            { id: "registrar", label: "Registrar", placeholder: "Namecheap", type: "text", helper: "Where this domain is registered." },
            { id: "expires", label: "Expiry date", placeholder: "", type: "date", helper: "The renewal date from your registrar." },
          ].map(f => (
            <div key={f.id} className="flex flex-col gap-1.5">
              <label htmlFor={f.id} className="text-xs font-semibold text-slate-700 uppercase tracking-wider">{f.label}</label>
              <input
                id={f.id} type={f.type} placeholder={f.placeholder} required
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 placeholder-slate-300"
              />
              <p className="text-xs text-slate-400">{f.helper}</p>
            </div>
          ))}

          <div className="flex items-center gap-3 pt-2">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" className="w-4 h-4 accent-teal-600 rounded" />
              <span className="text-sm text-slate-600">Enable auto-renew alerts</span>
            </label>
          </div>

          <button type="submit" className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 active:scale-[0.98] text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-all duration-150">
            <Plus className="w-4 h-4" strokeWidth={2.5} /> Add domain
          </button>
        </form>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm space-y-5">
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors duration-150 ${
              dragging ? "border-teal-400 bg-teal-50" : "border-slate-200 hover:border-slate-300 bg-slate-50"
            }`}
          >
            <Upload className="w-8 h-8 text-slate-400 mx-auto mb-3" strokeWidth={1.5} />
            {fileName ? (
              <p className="text-sm font-semibold text-teal-700">{fileName} ready to import</p>
            ) : (
              <>
                <p className="text-sm font-semibold text-slate-700 mb-1">Drop your CSV here</p>
                <p className="text-xs text-slate-400 mb-4">Supports exports from Namecheap, GoDaddy, Cloudflare, and Hover</p>
                <label className="cursor-pointer bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-semibold px-4 py-2 rounded-lg transition-colors">
                  Browse files
                  <input type="file" accept=".csv" className="hidden" onChange={handleFileInput} />
                </label>
              </>
            )}
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <p className="text-xs font-semibold text-slate-600 mb-2">Expected CSV columns</p>
            <p className="text-xs text-slate-400 font-mono">domain, registrar, expiry_date, auto_renew</p>
          </div>

          {fileName && (
            <button
              onClick={() => setSuccess(true)}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors duration-150"
            >
              <Upload className="w-4 h-4" strokeWidth={2} /> Import {fileName}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
