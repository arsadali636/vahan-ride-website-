import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function CourierHomepageSection() {
  return (
    <section
      aria-labelledby="courier-home-heading"
      className="py-20 lg:py-28 bg-[#F7F8FA] border-t border-[#E7E9ED]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              Service 03 · Courier &amp; Parcel Delivery
            </p>

            <h2
              id="courier-home-heading"
              className="text-3xl sm:text-4xl font-bold text-[#171A1F] leading-tight"
            >
              Send Anything. Anywhere We Serve.
            </h2>

            <p className="text-base text-[#626B76] leading-relaxed">
              Discover convenient parcel transportation for local and
              longer-distance delivery needs—covering documents, small packages,
              and commercial goods movement.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/courier/book"
                className="inline-flex items-center gap-2 rounded-lg bg-[#142B45] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2457A6] min-h-[48px]"
              >
                <span>Book a Parcel</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/courier"
                className="inline-flex items-center justify-center rounded-lg border border-[#E7E9ED] bg-white px-5 py-3 text-sm font-semibold text-[#171A1F] transition-colors hover:bg-[#F7F8FA] min-h-[48px]"
              >
                Explore Courier
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E7E9ED] bg-white">
              <Image
                src="/images/vehicles/load-vehicle.jpg"
                alt="Indian commercial delivery vehicle for parcel and goods transportation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
