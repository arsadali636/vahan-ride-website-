"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Car,
  Users,
  Package,
  MapPin,
  Calendar,
  ArrowRight,
  CircleDot,
  Square,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

type HeroTab = "ride" | "carpool" | "courier";

export function HeroSection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<HeroTab>("ride");

  // Ride tab state
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [vehicleCategory, setVehicleCategory] = useState("car");

  // Carpool tab state (BlaBlaCar-style)
  const [leavingFrom, setLeavingFrom] = useState("");
  const [goingTo, setGoingTo] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [seats, setSeats] = useState(1);

  // Courier tab state
  const [parcelFrom, setParcelFrom] = useState("");
  const [parcelTo, setParcelTo] = useState("");
  const [parcelType, setParcelType] = useState("local-parcel");

  function handleRideSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/vehicles?category=${encodeURIComponent(vehicleCategory)}`);
  }

  function handleCarpoolSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (leavingFrom.trim()) params.set("from", leavingFrom.trim());
    if (goingTo.trim()) params.set("to", goingTo.trim());
    if (travelDate) params.set("date", travelDate);
    params.set("seats", String(seats));
    router.push(`/carpool/find-ride?${params.toString()}`);
  }

  function handleCourierSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (parcelFrom.trim()) params.set("from", parcelFrom.trim());
    if (parcelTo.trim()) params.set("to", parcelTo.trim());
    params.set("type", parcelType);
    router.push(`/courier/book?${params.toString()}`);
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-[#0E1E33] text-white py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Bold Headline + Uber/BlaBlaCar Interactive Widget */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/65">
                {SITE_CONFIG.tagline}
              </p>
              <h1
                id="hero-heading"
                className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white"
              >
                Go anywhere. Share every seat. Deliver more.
              </h1>
              <p className="text-base text-white/75 leading-relaxed max-w-lg">
                Local rides, shared carpooling, and parcel delivery — unified in
                one Indian mobility platform.
              </p>
            </div>

            {/* Interactive Multi-Service Booking / Search Card */}
            <div className="rounded-xl bg-white text-[#171A1F] p-5 sm:p-6 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.35)]">
              {/* Uber-style Service Tabs */}
              <div
                className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#F7F8FA] p-1 mb-5 border border-[#E7E9ED]"
                role="tablist"
                aria-label="Choose VahanRide service"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "ride"}
                  onClick={() => setActiveTab("ride")}
                  className={`flex items-center justify-center gap-2 rounded-md py-2.5 px-3 text-xs sm:text-sm font-semibold transition-colors min-h-[42px] ${
                    activeTab === "ride"
                      ? "bg-[#142B45] text-white shadow-sm"
                      : "text-[#626B76] hover:text-[#171A1F]"
                  }`}
                >
                  <Car className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ride</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "carpool"}
                  onClick={() => setActiveTab("carpool")}
                  className={`flex items-center justify-center gap-2 rounded-md py-2.5 px-3 text-xs sm:text-sm font-semibold transition-colors min-h-[42px] ${
                    activeTab === "carpool"
                      ? "bg-[#2457A6] text-white shadow-sm"
                      : "text-[#626B76] hover:text-[#171A1F]"
                  }`}
                >
                  <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Carpool</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "courier"}
                  onClick={() => setActiveTab("courier")}
                  className={`flex items-center justify-center gap-2 rounded-md py-2.5 px-3 text-xs sm:text-sm font-semibold transition-colors min-h-[42px] ${
                    activeTab === "courier"
                      ? "bg-[#142B45] text-white shadow-sm"
                      : "text-[#626B76] hover:text-[#171A1F]"
                  }`}
                >
                  <Package className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Courier</span>
                </button>
              </div>

              {/* TAB 1: UBER-STYLE RIDE BOOKING */}
              {activeTab === "ride" && (
                <form onSubmit={handleRideSubmit} className="space-y-3">
                  <div className="relative">
                    <CircleDot
                      className="h-4 w-4 text-[#2457A6] absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder="Enter pickup location"
                      aria-label="Pickup location"
                      className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] pl-10 pr-4 py-3 text-sm text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="relative">
                    <Square
                      className="h-3.5 w-3.5 text-[#142B45] absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={dropoff}
                      onChange={(e) => setDropoff(e.target.value)}
                      placeholder="Enter destination"
                      aria-label="Destination"
                      className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] pl-10 pr-4 py-3 text-sm text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <select
                      value={vehicleCategory}
                      onChange={(e) => setVehicleCategory(e.target.value)}
                      aria-label="Select vehicle category"
                      className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-3.5 py-3 text-sm font-medium text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                    >
                      <option value="car">Car (14 Models)</option>
                      <option value="auto">Auto Rickshaw (3 Options)</option>
                      <option value="erickshaw">E-Rickshaw (3 Options)</option>
                      <option value="load">Load Vehicle (5 Options)</option>
                    </select>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#142B45] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2457A6] min-h-[46px]"
                    >
                      <span>Explore Vehicles</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 2: BLABLACAR-STYLE CARPOOLING SEARCH */}
              {activeTab === "carpool" && (
                <form onSubmit={handleCarpoolSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <MapPin
                        className="h-4 w-4 text-[#2457A6] absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={leavingFrom}
                        onChange={(e) => setLeavingFrom(e.target.value)}
                        placeholder="Leaving from"
                        aria-label="Leaving from"
                        className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] pl-10 pr-3.5 py-3 text-sm text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="relative">
                      <MapPin
                        className="h-4 w-4 text-[#142B45] absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={goingTo}
                        onChange={(e) => setGoingTo(e.target.value)}
                        placeholder="Going to"
                        aria-label="Going to"
                        className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] pl-10 pr-3.5 py-3 text-sm text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="relative">
                      <Calendar
                        className="h-4 w-4 text-[#626B76] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        aria-label="Travel date"
                        className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] pl-9 pr-2.5 py-3 text-sm text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <select
                      value={seats}
                      onChange={(e) => setSeats(Number(e.target.value))}
                      aria-label="Number of seats"
                      className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-3 py-3 text-sm font-medium text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Passenger" : "Passengers"}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2457A6] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1b4382] min-h-[46px]"
                    >
                      <span>Search</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="pt-1 flex items-center justify-between text-xs text-[#626B76]">
                    <span>Travelling with empty seats?</span>
                    <Link
                      href="/carpool/offer-ride"
                      className="font-semibold text-[#2457A6] hover:underline"
                    >
                      Offer a Ride &rarr;
                    </Link>
                  </div>
                </form>
              )}

              {/* TAB 3: COURIER / PARCEL */}
              {activeTab === "courier" && (
                <form onSubmit={handleCourierSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={parcelFrom}
                      onChange={(e) => setParcelFrom(e.target.value)}
                      placeholder="Pickup city or area"
                      aria-label="Parcel pickup location"
                      className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-3.5 py-3 text-sm text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      value={parcelTo}
                      onChange={(e) => setParcelTo(e.target.value)}
                      placeholder="Delivery city or area"
                      aria-label="Parcel delivery location"
                      className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-3.5 py-3 text-sm text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={parcelType}
                      onChange={(e) => setParcelType(e.target.value)}
                      aria-label="Package type"
                      className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-3.5 py-3 text-sm font-medium text-[#171A1F] min-h-[46px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
                    >
                      <option value="local-parcel">Local Parcel Delivery</option>
                      <option value="intercity-parcel">Intercity Parcel</option>
                      <option value="document-delivery">Document Delivery</option>
                      <option value="small-package">Small Package</option>
                      <option value="goods-transportation">Goods Transport</option>
                    </select>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#142B45] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2457A6] min-h-[46px]"
                    >
                      <span>Book Parcel</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Editorial Urban Mobility Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/hero-mobility.jpg"
                alt="Indian passenger car and auto-rickshaw in morning city traffic"
                fill
                priority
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
