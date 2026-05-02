export interface DnsRecord {
  type: string;
  name: string;
  value: string;
  ttl: number;
}

export interface Domain {
  id: string;
  name: string;
  registrar: string;
  expiresAt: string;
  registeredAt: string;
  healthScore: number;
  ssl: { valid: boolean; expiresAt: string; issuer: string };
  status: "active" | "expiring" | "expired";
  autoRenew: boolean;
  ip: string;
  nameservers: string[];
  dnsRecords: DnsRecord[];
}

export const domains: Domain[] = [
  {
    id: "1", name: "meridianventures.com", registrar: "Namecheap",
    expiresAt: "2026-04-12", registeredAt: "2021-04-12", healthScore: 94,
    ssl: { valid: true, expiresAt: "2026-01-15", issuer: "Let's Encrypt" },
    status: "active", autoRenew: true, ip: "104.21.47.83",
    nameservers: ["ns1.cloudflare.com", "ns2.cloudflare.com"],
    dnsRecords: [
      { type: "A", name: "@", value: "104.21.47.83", ttl: 3600 },
      { type: "CNAME", name: "www", value: "meridianventures.com", ttl: 3600 },
      { type: "MX", name: "@", value: "aspmx.l.google.com", ttl: 3600 },
      { type: "TXT", name: "@", value: "v=spf1 include:_spf.google.com ~all", ttl: 3600 },
    ],
  },
  {
    id: "2", name: "fluxboard.io", registrar: "Cloudflare",
    expiresAt: "2025-06-03", registeredAt: "2023-06-03", healthScore: 71,
    ssl: { valid: true, expiresAt: "2025-05-20", issuer: "DigiCert" },
    status: "expiring", autoRenew: false, ip: "172.67.182.44",
    nameservers: ["ns1.cloudflare.com", "ns2.cloudflare.com"],
    dnsRecords: [
      { type: "A", name: "@", value: "172.67.182.44", ttl: 1800 },
      { type: "CNAME", name: "www", value: "fluxboard.io", ttl: 1800 },
    ],
  },
  {
    id: "3", name: "harborcrest.co", registrar: "GoDaddy",
    expiresAt: "2025-05-14", registeredAt: "2022-05-14", healthScore: 38,
    ssl: { valid: false, expiresAt: "2025-04-30", issuer: "Let's Encrypt" },
    status: "expiring", autoRenew: false, ip: "198.54.120.11",
    nameservers: ["ns63.domaincontrol.com", "ns64.domaincontrol.com"],
    dnsRecords: [{ type: "A", name: "@", value: "198.54.120.11", ttl: 600 }],
  },
  {
    id: "4", name: "veldt-analytics.com", registrar: "Namecheap",
    expiresAt: "2027-01-22", registeredAt: "2020-01-22", healthScore: 98,
    ssl: { valid: true, expiresAt: "2026-12-10", issuer: "Sectigo" },
    status: "active", autoRenew: true, ip: "76.76.21.21",
    nameservers: ["ns1.vercel-dns.com", "ns2.vercel-dns.com"],
    dnsRecords: [
      { type: "A", name: "@", value: "76.76.21.21", ttl: 300 },
      { type: "CNAME", name: "www", value: "cname.vercel-dns.com", ttl: 300 },
      { type: "TXT", name: "@", value: "v=spf1 include:sendgrid.net ~all", ttl: 300 },
    ],
  },
  {
    id: "5", name: "stonepath.dev", registrar: "Google Domains",
    expiresAt: "2024-11-08", registeredAt: "2022-11-08", healthScore: 12,
    ssl: { valid: false, expiresAt: "2024-10-01", issuer: "" },
    status: "expired", autoRenew: false, ip: "", nameservers: [], dnsRecords: [],
  },
  {
    id: "6", name: "luminos.app", registrar: "Cloudflare",
    expiresAt: "2026-08-19", registeredAt: "2023-08-19", healthScore: 87,
    ssl: { valid: true, expiresAt: "2026-07-15", issuer: "Let's Encrypt" },
    status: "active", autoRenew: true, ip: "104.21.92.173",
    nameservers: ["ns1.cloudflare.com", "ns2.cloudflare.com"],
    dnsRecords: [
      { type: "A", name: "@", value: "104.21.92.173", ttl: 3600 },
      { type: "CNAME", name: "api", value: "luminos-api.railway.app", ttl: 3600 },
    ],
  },
  {
    id: "7", name: "axon-digital.com", registrar: "Hover",
    expiresAt: "2025-07-31", registeredAt: "2021-07-31", healthScore: 62,
    ssl: { valid: true, expiresAt: "2025-06-28", issuer: "Let's Encrypt" },
    status: "expiring", autoRenew: true, ip: "23.185.0.4",
    nameservers: ["ns1.hover.com", "ns2.hover.com"],
    dnsRecords: [
      { type: "A", name: "@", value: "23.185.0.4", ttl: 3600 },
      { type: "CNAME", name: "www", value: "axon-digital.com", ttl: 3600 },
      { type: "MX", name: "@", value: "aspmx.l.google.com", ttl: 3600 },
    ],
  },
  {
    id: "8", name: "boldworks.io", registrar: "Namecheap",
    expiresAt: "2026-03-05", registeredAt: "2022-03-05", healthScore: 91,
    ssl: { valid: true, expiresAt: "2026-02-01", issuer: "Let's Encrypt" },
    status: "active", autoRenew: true, ip: "104.21.62.204",
    nameservers: ["ns1.cloudflare.com", "ns2.cloudflare.com"],
    dnsRecords: [
      { type: "A", name: "@", value: "104.21.62.204", ttl: 3600 },
      { type: "CNAME", name: "www", value: "boldworks.io", ttl: 3600 },
    ],
  },
];

export const registrars = [
  { id: "1", name: "Namecheap", domains: 3, status: "connected" as const, color: "bg-orange-500" },
  { id: "2", name: "Cloudflare", domains: 2, status: "connected" as const, color: "bg-orange-600" },
  { id: "3", name: "GoDaddy", domains: 1, status: "connected" as const, color: "bg-green-600" },
  { id: "4", name: "Google Domains", domains: 1, status: "connected" as const, color: "bg-blue-600" },
  { id: "5", name: "Hover", domains: 1, status: "connected" as const, color: "bg-teal-600" },
  { id: "6", name: "Porkbun", domains: 0, status: "disconnected" as const, color: "bg-pink-600" },
];

export const expiryTimeline = [
  { month: "May", count: 2 }, { month: "Jun", count: 1 }, { month: "Jul", count: 2 },
  { month: "Aug", count: 0 }, { month: "Sep", count: 1 }, { month: "Oct", count: 0 },
  { month: "Nov", count: 3 }, { month: "Dec", count: 1 }, { month: "Jan", count: 2 },
  { month: "Feb", count: 1 }, { month: "Mar", count: 2 }, { month: "Apr", count: 1 },
];
