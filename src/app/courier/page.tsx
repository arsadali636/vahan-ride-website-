import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Package } from "lucide-react";
import { COURIER_SERVICE_CATEGORIES } from "@/data/services";

export const metadata: Metadata = {
  title: "Courier & Parcel Delivery",
  description:
    "Explore VahanRide Courier & Parcel Delivery: local parcel, intercity parcel, document delivery, small packages, and goods transportation.",
  alternates: { canonical: "/courier" },
};

export default function CourierPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      {/* Hero */}
      <section className="bg-[#142B45] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
              Service 03 · Courier &amp; Parcel Delivery
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Your Parcels Deserve a Smarter Journey.
            </h1>
            <p className="max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
              Discover convenient parcel transportation for local and
              longer-distance delivery needs. Send Anything. Anywhere We Serve.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/courier/book"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2457A6] px-6 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-[#171A1F] min-h-[48px]"
              >
                <span>Book a Parcel</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/vehicles?category=load"
                className="inline-flex items-center rounded-lg border border-white/25 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 min-h-[48px]"
              >
                View Load Vehicles
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 bg-white">
              <Image
                src="/images/vehicles/load-vehicle.jpg"
                alt="Indian commercial delivery vehicle for parcel and goods transportation"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Proposed Categories */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              Planned &amp; Configurable Offerings
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#171A1F]">
              Courier Service Categories
            </h2>
            <p className="text-sm text-[#626B76]">
              These categories represent planned and configurable offerings
              pending operational and backend confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COURIER_SERVICE_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-xl border border-[#E7E9ED] bg-white p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Package className="h-5 w-5 text-[#2457A6]" aria-hidden="true" />
                  <span className="rounded-md bg-[#F7F8FA] border border-[#E7E9ED] px-2.5 py-0.5 text-[11px] font-medium text-[#626B76]">
                    {cat.statusLabel}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#171A1F]">{cat.name}</h3>
                <p className="text-sm text-[#626B76] leading-relaxed">
                  {cat.description}
                </p>
              </div>
            ))}
          </div>

          {/* Future-Ready Tracking & Summary Demonstration Block */}
          <div className="rounded-xl border border-[#E7E9ED] bg-white p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E7E9ED] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
                  Future-Ready Tracking Interface
                </p>
                <h2 className="text-xl font-bold text-[#171A1F]">
                  Delivery Summary &amp; Tracking Preview (Demonstration Mode)
                </h2>
              </div>
              <span className="rounded-md bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-medium text-amber-900 self-start">
                Demo Layout · No Live Tracking
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-xs text-[#626B76]">Tracking Reference</p>
                <p className="font-semibold text-[#171A1F]">VR-DEMO-REF (Sample)</p>
              </div>
              <div>
                <p className="text-xs text-[#626B76]">Delivery Status</p>
                <p className="font-semibold text-[#171A1F]">
                  Awaiting Backend Integration
                </p>
              </div>
              <div>
                <p className="text-xs text-[#626B76]">Estimated Delivery</p>
                <p className="font-semibold text-[#171A1F]">
                  Configured by Courier API
                </p>
              </div>
              <div>
                <p className="text-xs text-[#626B76]">Sender &amp; Receiver</p>
                <p className="font-medium text-[#626B76]">
                  Displayed from authorized booking record
                </p>
              </div>
              <div>
                <p className="text-xs text-[#626B76]">Parcel Details</p>
                <p className="font-medium text-[#626B76]">
                  Type, weight &amp; dimensions summary
                </p>
              </div>
              <div className="flex items-end">
                <Link
                  href="/courier/book"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2457A6] hover:text-[#142B45]"
                >
                  <span>Open Parcel Booking Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
