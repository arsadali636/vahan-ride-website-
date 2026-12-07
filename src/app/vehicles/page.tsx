import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getVehicleCatalogue } from "@/services/vahanrideApi";
import { VehiclesExplorer } from "@/components/vehicles/VehiclesExplorer";

export const metadata: Metadata = {
  title: "Vehicle Catalogue — Ride Booking",
  description:
    "Browse VahanRide's vehicle catalogue across Cars, Auto Rickshaw, E-Rickshaw, and Load Vehicles.",
  alternates: { canonical: "/vehicles" },
};

export default async function VehiclesPage() {
  const catalogue = await getVehicleCatalogue();

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-[#142B45] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Service 01 · Ride Booking Catalogue
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            One Platform. Multiple Ways to Move.
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-white/80">
            Explore representative Indian passenger cars, auto-rickshaws,
            e-rickshaws, and commercial load vehicles.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-xl border border-[#E7E9ED] bg-white p-12 text-center text-sm text-[#626B76]">
                Loading vehicle catalogue...
              </div>
            }
          >
            <VehiclesExplorer catalogue={catalogue} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
