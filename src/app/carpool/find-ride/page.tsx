import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CarpoolSearchExperience } from "@/components/carpool/CarpoolSearchExperience";

export const metadata: Metadata = {
  title: "Find a Shared Ride — Carpooling",
  description:
    "Search for shared carpooling journeys on VahanRide by origin, destination, travel date, and seat count.",
  alternates: { canonical: "/carpool/find-ride" },
};

export default function FindRidePage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-[#142B45] text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Carpooling · Ride Seeker
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">Find a Ride</h1>
          <p className="text-sm sm:text-base text-white/80">
            Enter your route, travel date, and required seats.{" "}
            <Link href="/carpool/offer-ride" className="underline underline-offset-4">
              Offering a ride instead?
            </Link>
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="rounded-xl border border-[#E7E9ED] bg-white p-8 text-sm text-[#626B76]">Loading search...</div>}>
            <CarpoolSearchExperience />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
