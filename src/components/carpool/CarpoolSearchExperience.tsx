"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Info, Users, MapPin, Calendar } from "lucide-react";
import { searchCarpoolRides } from "@/services/vahanrideApi";
import type { CarpoolRideListing, CarpoolSearchResult } from "@/types/vahanride";

const SAMPLE_CARD_LAYOUT: CarpoolRideListing = {
  id: "sample-layout",
  departureTime: "08:30 AM (Sample)",
  startingLocation: "Sample Origin City",
  destination: "Sample Destination City",
  availableSeats: 2,
  vehicleInfo: "Compact Passenger Sedan (Sample)",
  rideProviderName: "Ride Provider (Sample)",
  contributionPerSeat: "Configured by backend when live",
  isDemoData: true,
};

export function CarpoolSearchExperience() {
  const searchParams = useSearchParams();
  const [leavingFrom, setLeavingFrom] = useState("");
  const [goingTo, setGoingTo] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [seats, setSeats] = useState(1);

  useEffect(() => {
    const qFrom = searchParams.get("from");
    const qTo = searchParams.get("to");
    const qDate = searchParams.get("date");
    const qSeats = searchParams.get("seats");
    if (qFrom) setLeavingFrom(qFrom);
    if (qTo) setGoingTo(qTo);
    if (qDate) setTravelDate(qDate);
    if (qSeats && !Number.isNaN(Number(qSeats))) {
      setSeats(Math.min(4, Math.max(1, Number(qSeats))));
    }
  }, [searchParams]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CarpoolSearchResult | null>(null);
  const [showSampleCard, setShowSampleCard] = useState(false);

  async function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!leavingFrom.trim() || !goingTo.trim() || !travelDate) {
      setError("Please enter Leaving From, Going To, and Travel Date.");
      return;
    }

    setLoading(true);
    const res = await searchCarpoolRides({
      leavingFrom,
      goingTo,
      travelDate,
      seats,
    });
    setLoading(false);
    setResult(res);
  }

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        noValidate
        className="rounded-xl border border-[#E7E9ED] bg-white p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="cp-from"
              className="block text-xs font-semibold uppercase tracking-wider text-[#626B76]"
            >
              Leaving From
            </label>
            <div className="relative">
              <MapPin
                className="h-4 w-4 text-[#626B76] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="cp-from"
                name="leavingFrom"
                type="text"
                required
                value={leavingFrom}
                onChange={(e) => setLeavingFrom(e.target.value)}
                placeholder="City or pickup area"
                className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] pl-10 pr-3.5 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cp-to"
              className="block text-xs font-semibold uppercase tracking-wider text-[#626B76]"
            >
              Going To
            </label>
            <div className="relative">
              <MapPin
                className="h-4 w-4 text-[#626B76] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="cp-to"
                name="goingTo"
                type="text"
                required
                value={goingTo}
                onChange={(e) => setGoingTo(e.target.value)}
                placeholder="Destination city or area"
                className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] pl-10 pr-3.5 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cp-date"
              className="block text-xs font-semibold uppercase tracking-wider text-[#626B76]"
            >
              Travel Date
            </label>
            <div className="relative">
              <Calendar
                className="h-4 w-4 text-[#626B76] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="cp-date"
                name="travelDate"
                type="date"
                required
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] pl-10 pr-3.5 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cp-seats"
              className="block text-xs font-semibold uppercase tracking-wider text-[#626B76]"
            >
              Number of Seats
            </label>
            <div className="relative">
              <Users
                className="h-4 w-4 text-[#626B76] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="cp-seats"
                name="seats"
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
                className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] pl-10 pr-3.5 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Seat" : "Seats"}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {error && (
          <p className="text-sm font-medium text-red-700" role="alert">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2457A6] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1b4382] disabled:opacity-60 min-h-[48px]"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>{loading ? "Searching..." : "Find a Ride"}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSampleCard((prev) => !prev)}
            className="text-xs font-semibold text-[#2457A6] hover:underline"
          >
            {showSampleCard
              ? "Hide sample result card layout"
              : "Preview result card layout (Sample UI)"}
          </button>
        </div>
      </form>

      {/* Honest Backend Integration Status */}
      {result && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950 flex items-start gap-3"
        >
          <Info className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold">
              {result.status === "requires_integration"
                ? "Carpooling Backend Integration Pending"
                : result.status === "success"
                ? "Search Results"
                : "Search Error"}
            </p>
            <p>{result.message}</p>
          </div>
        </div>
      )}

      {/* Optional Sample Result Card Layout (Explicitly Labeled) */}
      {(showSampleCard || (result && result.rides.length > 0)) && (
        <div className="space-y-3">
          {showSampleCard && (
            <p className="text-xs font-semibold uppercase tracking-wider text-[#626B76]">
              Sample Result Card Layout — Demonstration Only (No Live Rides)
            </p>
          )}
          {(result?.rides.length ? result.rides : [SAMPLE_CARD_LAYOUT]).map(
            (ride) => (
              <article
                key={ride.id}
                className="rounded-xl border border-[#E7E9ED] bg-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#2457A6]">
                    <span>{ride.departureTime}</span>
                    <span className="text-[#626B76]">·</span>
                    <span>
                      {ride.availableSeats}{" "}
                      {ride.availableSeats === 1 ? "seat" : "seats"} available
                    </span>
                    {ride.isDemoData && (
                      <span className="rounded-md bg-[#F7F8FA] border border-[#E7E9ED] px-2 py-0.5 text-[11px] text-[#626B76]">
                        Sample UI
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-[#171A1F]">
                    {ride.startingLocation} &rarr; {ride.destination}
                  </h3>

                  <p className="text-sm text-[#626B76]">
                    Provider: <strong className="text-[#171A1F]">{ride.rideProviderName}</strong>{" "}
                    · Vehicle: {ride.vehicleInfo}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-3 shrink-0">
                  {ride.contributionPerSeat && (
                    <p className="text-sm font-semibold text-[#171A1F]">
                      {ride.contributionPerSeat}
                    </p>
                  )}
                  <button
                    type="button"
                    disabled={Boolean(ride.isDemoData)}
                    className="rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-2.5 text-sm font-semibold text-[#171A1F] disabled:opacity-60 min-h-[44px]"
                  >
                    View Details
                  </button>
                </div>
              </article>
            )
          )}
        </div>
      )}
    </div>
  );
}
