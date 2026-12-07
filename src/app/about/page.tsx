import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "About VahanRide",
  description:
    "Learn about VahanRide — Apne Shehar Ki Apni Ride. An Indian mobility and local transportation platform for everyday rides and goods movement.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#142B45] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            About VahanRide
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            {SITE_CONFIG.tagline}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            VahanRide is an Indian mobility and local transportation platform
            built to simplify everyday city journeys and local goods movement
            through one Customer App.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="border-t border-[#E6E8EB] pt-6 space-y-2.5">
              <h2 className="text-lg font-bold text-[#111827]">Local First</h2>
              <p className="text-sm text-[#606875] leading-relaxed">
                Designed specifically for Indian cities, neighbourhoods, and
                everyday local travel patterns.
              </p>
            </div>
            <div className="border-t border-[#E6E8EB] pt-6 space-y-2.5">
              <h2 className="text-lg font-bold text-[#111827]">
                Four Confirmed Categories
              </h2>
              <p className="text-sm text-[#606875] leading-relaxed">
                Bringing together E-Rickshaw, Auto, Car, and Load Vehicle under
                one unified platform.
              </p>
            </div>
            <div className="border-t border-[#E6E8EB] pt-6 space-y-2.5">
              <h2 className="text-lg font-bold text-[#111827]">
                Built for Everyone
              </h2>
              <p className="text-sm text-[#606875] leading-relaxed">
                Serving daily commuters, students, working professionals,
                families, local travellers, and goods transport needs.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#E6E8EB] bg-[#F6F7F8] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-bold text-[#111827]">
                Explore Our Vehicle Categories
              </h2>
              <p className="text-sm text-[#606875]">
                View E-Rickshaw, Auto, Car, and Load Vehicle in studio and 3D views.
              </p>
            </div>
            <Link
              href="/vehicles"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2457A6] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1b4382] min-h-[48px] shrink-0"
            >
              <span>View Vehicles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
