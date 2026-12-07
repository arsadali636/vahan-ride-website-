import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { VEHICLE_CATEGORIES, getCategoryCounts } from "@/data/vehicles";

export function VehicleShowcaseSection() {
  const counts = getCategoryCounts();
  const spotlight =
    VEHICLE_CATEGORIES.find((c) => c.slug === "car") ?? VEHICLE_CATEGORIES[0];
  const others = VEHICLE_CATEGORIES.filter((c) => c.slug !== spotlight.slug);

  return (
    <section
      id="vehicles"
      aria-labelledby="vehicle-showcase-heading"
      className="py-20 lg:py-28 bg-white border-t border-[#E7E9ED]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              Ride Booking Catalogue
            </p>
            <h2
              id="vehicle-showcase-heading"
              className="text-3xl sm:text-4xl font-bold text-[#171A1F] leading-tight"
            >
              One Platform. Multiple Ways to Move.
            </h2>
          </div>
          <Link
            href="/vehicles"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A6] hover:text-[#142B45] transition-colors shrink-0"
          >
            <span>Browse all {counts.all} catalogue vehicles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Featured Cars Category */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-xl border border-[#E7E9ED] bg-[#F7F8FA] overflow-hidden">
          <div className="lg:col-span-7 relative aspect-[16/10] w-full bg-white">
            <Image
              src={spotlight.heroImageUrl}
              alt={`VahanRide ${spotlight.name}`}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-6 sm:p-10 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              {counts[spotlight.slug]} Catalogue Models
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#171A1F]">
              {spotlight.name}
            </h3>
            <p className="text-base text-[#171A1F] leading-relaxed">
              {spotlight.shortDescription}
            </p>
            <p className="text-sm text-[#626B76] leading-relaxed">
              {spotlight.useCase} Includes hatchbacks, compact sedans, MPVs, and
              compact SUVs.
            </p>
            <div className="pt-2">
              <Link
                href={`/vehicles?category=${spotlight.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2457A6] hover:text-[#142B45] transition-colors"
              >
                <span>Explore {spotlight.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>

        {/* Remaining 3 Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {others.map((cat) => (
            <article
              key={cat.slug}
              className="group flex flex-col justify-between rounded-xl border border-[#E7E9ED] bg-white overflow-hidden transition-shadow duration-300 hover:shadow-[0_8px_24px_-4px_rgba(23,26,31,0.08)]"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-[#F7F8FA] overflow-hidden">
                  <Image
                    src={cat.heroImageUrl}
                    alt={`VahanRide ${cat.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2457A6]">
                    {counts[cat.slug]} Catalogue Options
                  </p>
                  <h3 className="text-xl font-bold text-[#171A1F]">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-[#171A1F] leading-relaxed">
                    {cat.shortDescription}
                  </p>
                  <p className="text-xs text-[#626B76] leading-relaxed">
                    {cat.useCase}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#E7E9ED]">
                <Link
                  href={`/vehicles?category=${cat.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A6] group-hover:text-[#142B45] transition-colors"
                >
                  <span>Explore {cat.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
