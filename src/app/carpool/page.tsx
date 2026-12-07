import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CarpoolSearchExperience } from "@/components/carpool/CarpoolSearchExperience";

export const metadata: Metadata = {
  title: "Carpooling — Share Your Journey",
  description:
    "Explore VahanRide Carpooling: connect with people travelling in the same direction as a Ride Provider or Ride Seeker.",
  alternates: { canonical: "/carpool" },
};

export default function CarpoolPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Header */}
      <section className="bg-[#142B45] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
              Service 02 · Carpooling / Ride Sharing
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Share Your Journey. Make Every Seat Count.
            </h1>
            <p className="max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
              People travelling to the same destination can connect and share a
              journey in a compatible vehicle.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/carpool/find-ride"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2457A6] px-5 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#171A1F] min-h-[48px]"
              >
                <span>Find a Ride</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/carpool/offer-ride"
                className="inline-flex items-center rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 min-h-[48px]"
              >
                Offer a Ride
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 bg-white">
              <Image
                src="/images/vehicles/car.jpg"
                alt="Indian passenger sedan for shared carpooling journeys"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Search Experience */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <Suspense fallback={<div className="rounded-xl border border-[#E7E9ED] bg-white p-8 text-sm text-[#626B76]">Loading search...</div>}>
            <CarpoolSearchExperience />
          </Suspense>

          {/* Two Roles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="rounded-xl border border-[#E7E9ED] bg-white p-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
                Role A
              </p>
              <h2 className="text-2xl font-bold text-[#171A1F]">Ride Provider</h2>
              <p className="text-sm text-[#626B76] leading-relaxed">
                A person already planning a journey who wants to offer available
                seats in their vehicle.
              </p>
              <Link
                href="/carpool/offer-ride"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A6] hover:text-[#142B45] pt-2"
              >
                <span>Offer a Ride</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-[#E7E9ED] bg-white p-8 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
                Role B
              </p>
              <h2 className="text-2xl font-bold text-[#171A1F]">Ride Seeker</h2>
              <p className="text-sm text-[#626B76] leading-relaxed">
                A person looking for an available shared journey travelling along
                a matching route.
              </p>
              <Link
                href="/carpool/find-ride"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A6] hover:text-[#142B45] pt-2"
              >
                <span>Find a Ride</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
