"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { expiryTimeline } from "@/lib/mock-data";

export default function ExpiryChart() {
  return (
    <div className="bg-white rounded-xl border border-slate-200/70 p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-slate-800">Expiry Timeline</h3>
        <p className="text-xs text-slate-500 mt-0.5">Domains renewing per month — next 12 months</p>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={expiryTimeline} barSize={24} margin={{ top: 0, right: 0, left: -24, bottom: 0 }}>
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            cursor={{ fill: "#f1f5f9" }}
            contentStyle={{
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              fontSize: "12px",
              padding: "6px 10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
            }}
            formatter={(value: number) => [`${value} domain${value !== 1 ? "s" : ""}`, "Expiring"]}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {expiryTimeline.map((entry, idx) => (
              <Cell
                key={idx}
                fill={entry.count >= 3 ? "#f97316" : entry.count >= 2 ? "#f59e0b" : "#0d9488"}
                fillOpacity={0.85}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
