import { Plus, CheckCircle, XCircle, Globe } from "lucide-react";
import { registrars } from "@/lib/mock-data";

const available = [
  { name: "Route 53", color: "bg-orange-500" },
  { name: "Porkbun", color: "bg-pink-500" },
  { name: "Dynadot", color: "bg-indigo-500" },
  { name: "Name.com", color: "bg-blue-600" },
];

export default function RegistrarsPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Registrars</h1>
        <p className="text-sm text-slate-500 mt-1">Connect your registrar accounts to sync domain data automatically.</p>
      </div>

      {/* Connected */}
      <section className="mb-10">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Connected</h2>
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm divide-y divide-slate-100 overflow-hidden">
          {registrars.filter(r => r.status === "connected").map(r => (
            <div key={r.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
              <div className={`w-10 h-10 rounded-xl ${r.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                {r.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800">{r.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5 text-teal-500" strokeWidth={2} />
                  <span className="text-xs text-slate-400">Connected</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span className="font-medium text-slate-700">{r.domains}</span>
                <span>domains</span>
              </div>
              <button className="text-xs text-rose-500 hover:text-rose-600 font-medium transition-colors">
                Disconnect
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Disconnected */}
      <section className="mb-10">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Not connected</h2>
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-sm divide-y divide-slate-100 overflow-hidden">
          {registrars.filter(r => r.status === "disconnected").map(r => (
            <div key={r.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
              <div className={`w-10 h-10 rounded-xl ${r.color} opacity-40 flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                {r.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-700">{r.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <XCircle className="w-3.5 h-3.5 text-slate-300" strokeWidth={2} />
                  <span className="text-xs text-slate-400">Not connected</span>
                </div>
              </div>
              <button className="inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors">
                <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                Connect
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* More registrars */}
      <section>
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">More registrars</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {available.map(r => (
            <div key={r.name} className="bg-white rounded-xl border border-slate-200/70 p-4 flex items-center gap-3 hover:border-teal-300 transition-colors cursor-pointer group">
              <div className={`w-9 h-9 rounded-lg ${r.color} opacity-70 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                {r.name.charAt(0)}
              </div>
              <p className="text-sm font-semibold text-slate-700 flex-1">{r.name}</p>
              <Plus className="w-4 h-4 text-slate-400 group-hover:text-teal-600 transition-colors" strokeWidth={2} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
