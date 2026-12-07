import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function LoadVehicleSection() {
  return (
    <section
      aria-labelledby="load-vehicle-heading"
      className="py-20 lg:py-28 bg-white border-t border-[#E6E8EB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              Goods &amp; Cargo
            </p>

            <h2
              id="load-vehicle-heading"
              className="text-3xl sm:text-4xl font-bold text-[#111827] leading-tight"
            >
              More Than Everyday Rides.
            </h2>

            <p className="text-base text-[#111827] leading-relaxed">
              VahanRide includes a dedicated <strong>Load Vehicle</strong>{" "}
              category for transportation of goods and cargo—helping local
              businesses, shopkeepers, and individuals move items within their
              city.
            </p>

            <p className="text-sm text-[#606875] leading-relaxed">
              Select Load Vehicle directly inside the VahanRide Customer App
              when you need goods transportation rather than a passenger ride.
            </p>

            <div className="pt-2">
              <Link
                href="/vehicles?category=load-vehicle"
                className="inline-flex items-center gap-2 rounded-lg bg-[#142B45] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2457A6] min-h-[48px]"
              >
                <span>Explore Load Vehicles</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Realistic Indian Load Vehicle Studio Render */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E6E8EB] bg-[#F6F7F8]">
              <Image
                src="/images/vehicles/load-vehicle.jpg"
                alt="Realistic Indian commercial Load Vehicle mini-truck"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
