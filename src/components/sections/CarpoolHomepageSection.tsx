"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, Calendar, Users, ArrowRight } from "lucide-react";

export function CarpoolHomepageSection() {
  const router = useRouter();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [seats, setSeats] = useState(1);

  function handleQuickSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (from.trim()) params.set("from", from.trim());
    if (to.trim()) params.set("to", to.trim());
    if (date) params.set("date", date);
    params.set("seats", String(seats));
    router.push(`/carpool/find-ride?${params.toString()}`);
  }

  return (
    <section
      aria-labelledby="carpool-home-heading"
      className="py-16 lg:py-24 bg-[#142B45] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
              Carpooling · Ride Sharing
            </p>
            <h2
              id="carpool-home-heading"
              className="text-3xl sm:text-4xl font-bold text-white leading-tight"
            >
              Share Your Journey. Make Every Seat Count.
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Travelling along the same route? Connect as a{" "}
              <strong className="text-white">Ride Provider</strong> offering
              empty seats or a{" "}
              <strong className="text-white">Ride Seeker</strong> looking for a
              shared journey.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/carpool/offer-ride"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 min-h-[46px]"
            >
              <span>Offer a Ride</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* BlaBlaCar-inspired Horizontal Search Bar */}
        <form
          onSubmit={handleQuickSearch}
          className="rounded-xl bg-white p-2 sm:p-2.5 text-[#171A1F] shadow-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2"
        >
          <div className="lg:col-span-3 relative flex items-center">
            <MapPin
              className="h-4 w-4 text-[#2457A6] absolute left-3.5"
              aria-hidden="true"
            />
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Leaving from"
              aria-label="Leaving from"
              className="w-full rounded-lg bg-[#F7F8FA] pl-10 pr-3 py-3 text-sm text-[#171A1F] min-h-[48px] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="lg:col-span-3 relative flex items-center">
            <MapPin
              className="h-4 w-4 text-[#142B45] absolute left-3.5"
              aria-hidden="true"
            />
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Going to"
              aria-label="Going to"
              className="w-full rounded-lg bg-[#F7F8FA] pl-10 pr-3 py-3 text-sm text-[#171A1F] min-h-[48px] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="lg:col-span-2 relative flex items-center">
            <Calendar
              className="h-4 w-4 text-[#626B76] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Travel date"
              className="w-full rounded-lg bg-[#F7F8FA] pl-10 pr-3 py-3 text-sm text-[#171A1F] min-h-[48px] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="lg:col-span-2 relative flex items-center">
            <Users
              className="h-4 w-4 text-[#626B76] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <select
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              aria-label="Passengers"
              className="w-full rounded-lg bg-[#F7F8FA] pl-10 pr-3 py-3 text-sm font-medium text-[#171A1F] min-h-[48px] focus:bg-white focus:outline-none"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Passenger" : "Passengers"}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="lg:col-span-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2457A6] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1b4382] min-h-[48px]"
          >
            <span>Find a Ride</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
