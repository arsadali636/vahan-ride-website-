import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-[#142B45] py-20 lg:py-24 text-white border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Apne Shehar Ki Apni Ride.
          </p>
          <h2
            id="final-cta-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            Your City Is Waiting. Let&apos;s Move.
          </h2>
          <p className="text-base text-white/75 leading-relaxed">
            Discover a new way to experience local transportation with VahanRide.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <Link
            href="/vehicles"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2457A6] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#111827] min-h-[48px]"
          >
            <span>Explore Vehicles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/#download-app"
            className="inline-flex items-center rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 min-h-[48px]"
          >
            Download App
          </Link>
        </div>
      </div>
    </section>
  );
}
