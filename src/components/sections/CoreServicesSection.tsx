import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const SUGGESTION_TILES = [
  {
    id: "ride-booking",
    title: "Ride Booking",
    description: "Choose from Cars, Auto Rickshaws, and E-Rickshaws for city trips.",
    cta: "Explore Rides",
    href: "/vehicles?category=car",
    image: "/images/vehicles/auto.jpg",
    alt: "Indian Auto Rickshaw",
  },
  {
    id: "carpooling",
    title: "Carpooling",
    description: "Share empty seats with travellers heading along the same route.",
    cta: "Find a Ride",
    href: "/carpool/find-ride",
    image: "/images/vehicles/car.jpg",
    alt: "Indian passenger sedan for carpooling",
  },
  {
    id: "courier",
    title: "Courier & Parcel",
    description: "Send documents, packages, and local parcels across the city.",
    cta: "Book Parcel",
    href: "/courier/book",
    image: "/images/vehicles/load-vehicle.jpg",
    alt: "Indian commercial parcel delivery vehicle",
  },
  {
    id: "load-vehicle",
    title: "Load Vehicles",
    description: "Move commercial goods and cargo with compact Indian loaders.",
    cta: "View Loaders",
    href: "/vehicles?category=load",
    image: "/images/vehicles/e-rickshaw.jpg",
    alt: "Indian local transport vehicle",
  },
];

export function CoreServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="core-services-heading"
      className="py-16 lg:py-20 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              Services
            </p>
            <h2
              id="core-services-heading"
              className="text-2xl sm:text-3xl font-bold text-[#171A1F]"
            >
              Choose how you want to move
            </h2>
          </div>
          <p className="text-sm text-[#626B76] max-w-md">
            Three connected services built for Indian cities—everyday rides,
            shared journeys, and parcel delivery.
          </p>
        </div>

        {/* Uber-inspired compact tactile suggestion tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SUGGESTION_TILES.map((tile) => (
            <Link
              key={tile.id}
              href={tile.href}
              className="group flex items-center justify-between gap-4 rounded-xl border border-[#E7E9ED] bg-[#F7F8FA] p-5 sm:p-6 transition-all hover:border-[#2457A6]/40 hover:bg-white hover:shadow-[0_8px_24px_-4px_rgba(23,26,31,0.06)]"
            >
              <div className="space-y-2.5 min-w-0">
                <h3 className="text-lg font-bold text-[#171A1F] group-hover:text-[#2457A6] transition-colors">
                  {tile.title}
                </h3>
                <p className="text-sm text-[#626B76] leading-relaxed line-clamp-2">
                  {tile.description}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#E7E9ED] px-3.5 py-1.5 text-xs font-semibold text-[#171A1F] group-hover:bg-[#142B45] group-hover:text-white group-hover:border-[#142B45] transition-colors">
                  <span>{tile.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="relative h-24 w-32 sm:h-28 sm:w-40 shrink-0 overflow-hidden rounded-lg bg-white border border-[#E7E9ED]">
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  fill
                  sizes="160px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
