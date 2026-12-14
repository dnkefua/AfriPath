import React from "react";
import { ExternalLink, Sparkles } from "lucide-react";

export interface ToolkitResource {
  id: string;
  title: string;
  badge: string;
  description: string;
  cta: string;
  href: string;
}

export const APPLICANT_TOOLKIT_RESOURCES: ToolkitResource[] = [
  {
    id: "coursera",
    title: "Coursera Certificates",
    badge: "CV Boost",
    description:
      "Strengthen scholarship and international job profiles with university and Google/IBM certificates.",
    cta: "Browse Courses",
    href: "https://www.ndnanalytics.com/go/coursera?campaign=afripath",
  },
  {
    id: "wise",
    title: "Wise Multi-Currency",
    badge: "Low-Fee Transfers",
    description:
      "Pay international application fees and receive stipends across currencies at mid-market rates.",
    cta: "Check Rates",
    href: "https://www.ndnanalytics.com/go/wise?campaign=afripath",
  },
  {
    id: "airalo",
    title: "Airalo Travel eSIM",
    badge: "200+ Countries",
    description:
      "Install an instant travel data eSIM before relocating or attending international interviews.",
    cta: "Get Travel eSIM",
    href: "https://www.ndnanalytics.com/go/airalo?campaign=afripath",
  },
  {
    id: "nordvpn",
    title: "NordVPN Privacy",
    badge: "Safe Wi-Fi",
    description:
      "Protect visa applications, banking, and university portals on public airport and campus Wi-Fi.",
    cta: "Protect Connection",
    href: "https://www.ndnanalytics.com/go/nordvpn?campaign=afripath",
  },
];

export const ALL_DEALS_URL = "https://www.ndnanalytics.com/deals?utm_source=afripath";

export function ApplicantToolkit() {
  return (
    <section
      aria-label="Applicant Readiness Partner Toolkit"
      className="mt-8 rounded-2xl border border-[#d7e2dd] bg-white/85 p-5 shadow-sm"
    >
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between mb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-[#9d4300]">
            <Sparkles className="w-3.5 h-3.5 text-[#fd761a]" />
            <span>Applicant Readiness Toolkit</span>
          </div>
          <h3 className="text-base font-extrabold text-[#0b1c30] mt-0.5">
            Trusted Study, Relocation &amp; Travel Essentials
          </h3>
        </div>
        <a
          href={ALL_DEALS_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#0b1c30] hover:text-[#fd761a] transition-colors"
        >
          <span>All Partner Deals</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {APPLICANT_TOOLKIT_RESOURCES.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="group flex flex-col justify-between rounded-xl border border-[#d7e2dd] bg-[#f8fbfa] p-3.5 hover:border-[#fd761a]/60 hover:bg-white transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-extrabold text-[#0b1c30] group-hover:text-[#9d4300] transition-colors">
                  {item.title}
                </span>
                <span className="rounded-full bg-[#ffdbca]/60 px-2 py-0.5 text-[9px] font-mono font-bold text-[#9d4300] whitespace-nowrap">
                  {item.badge}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#45464d]">
                {item.description}
              </p>
            </div>
            <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#fd761a] group-hover:text-[#9d4300]">
              <span>{item.cta}</span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </a>
        ))}
      </div>

      <p className="mt-3 text-[10px] leading-relaxed text-[#6b7280]">
        Partner disclosure: Some toolkit links above are affiliate links. If you use them, NDN
        ANALYTICS INC. may earn a referral commission at no extra cost to you. External links open
        in your browser; AfriPath continues to collect zero personal data.
      </p>
    </section>
  );
}
