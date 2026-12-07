import React from "react";

const PLATFORM_THEMES = [
  {
    title: "Multiple vehicle choices",
    description:
      "Access E-Rickshaw, Auto, Car, and Load Vehicle categories from one unified platform.",
  },
  {
    title: "Convenient digital experience",
    description:
      "Request local transportation through a clean, mobile-first Customer App interface.",
  },
  {
    title: "Built for local routes",
    description:
      "Designed around everyday Indian city commutes—from neighbourhood lanes to main corridors.",
  },
  {
    title: "Simple booking experience",
    description:
      "Clear steps to pick a vehicle category, set your route, and review available booking details.",
  },
  {
    title: "Customer-focused design",
    description:
      "Crafted for daily commuters, students, working professionals, families, and local travellers.",
  },
  {
    title: "Accessible mobility options",
    description:
      "Supports both short-distance personal commutes and local goods transportation.",
  },
];

export function WhyVahanRideSection() {
  return (
    <section
      aria-labelledby="why-vahanride-heading"
      className="py-20 lg:py-28 bg-[#142B45] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Statement */}
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
              Why VahanRide
            </p>
            <h2
              id="why-vahanride-heading"
              className="text-3xl sm:text-4xl font-bold text-white leading-tight"
            >
              Mobility Designed Around Your City.
            </h2>
            <p className="text-base text-white/75 leading-relaxed max-w-md">
              Practical, familiar Indian transport categories brought together
              with a modern digital booking experience.
            </p>
          </div>

          {/* Right Typographic List with Hairline Dividers */}
          <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
            {PLATFORM_THEMES.map((item) => (
              <div
                key={item.title}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <h3 className="sm:col-span-5 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="sm:col-span-7 text-sm text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
