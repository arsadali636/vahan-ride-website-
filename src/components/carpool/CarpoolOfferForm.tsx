"use client";

import React, { useState } from "react";
import { Info, CheckCircle2, AlertCircle } from "lucide-react";
import { publishCarpoolOffer } from "@/services/vahanrideApi";
import type { CarpoolOfferPayload, CarpoolOfferResult } from "@/types/vahanride";

export function CarpoolOfferForm() {
  const [form, setForm] = useState<CarpoolOfferPayload>({
    startingLocation: "",
    destination: "",
    travelDate: "",
    departureTime: "",
    availableSeats: 2,
    suggestedContribution: "",
    vehicleInfo: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CarpoolOfferResult | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (
      !form.startingLocation.trim() ||
      !form.destination.trim() ||
      !form.travelDate ||
      !form.departureTime ||
      !form.vehicleInfo.trim()
    ) {
      setError("Please fill in all required journey and vehicle fields.");
      return;
    }

    setSubmitting(true);
    const res = await publishCarpoolOffer(form);
    setSubmitting(false);
    setResult(res);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E7E9ED] bg-white p-6 sm:p-8 space-y-6"
    >
      <div className="rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] p-4 text-xs text-[#626B76] flex items-start gap-2.5">
        <Info className="h-4 w-4 text-[#2457A6] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Proposed Ride Provider interface. Publishing live shared journeys
          requires backend integration with the VahanRide Carpooling API.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="offer-from" className="block text-sm font-semibold text-[#171A1F]">
            Starting Location *
          </label>
          <input
            id="offer-from"
            type="text"
            required
            value={form.startingLocation}
            onChange={(e) => setForm({ ...form, startingLocation: e.target.value })}
            placeholder="e.g., Pickup city or locality"
            className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="offer-to" className="block text-sm font-semibold text-[#171A1F]">
            Destination *
          </label>
          <input
            id="offer-to"
            type="text"
            required
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
            placeholder="e.g., Destination city or locality"
            className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="offer-date" className="block text-sm font-semibold text-[#171A1F]">
            Travel Date *
          </label>
          <input
            id="offer-date"
            type="date"
            required
            value={form.travelDate}
            onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
            className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="offer-time" className="block text-sm font-semibold text-[#171A1F]">
            Departure Time *
          </label>
          <input
            id="offer-time"
            type="time"
            required
            value={form.departureTime}
            onChange={(e) => setForm({ ...form, departureTime: e.target.value })}
            className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="offer-seats" className="block text-sm font-semibold text-[#171A1F]">
            Available Seats *
          </label>
          <select
            id="offer-seats"
            value={form.availableSeats}
            onChange={(e) =>
              setForm({ ...form, availableSeats: Number(e.target.value) })
            }
            className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Seat" : "Seats"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="offer-contribution"
            className="block text-sm font-semibold text-[#171A1F]"
          >
            Suggested Contribution per Seat{" "}
            <span className="text-xs font-normal text-[#626B76]">(Optional)</span>
          </label>
          <input
            id="offer-contribution"
            type="text"
            value={form.suggestedContribution}
            onChange={(e) =>
              setForm({ ...form, suggestedContribution: e.target.value })
            }
            placeholder="e.g., INR"
            className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="offer-vehicle" className="block text-sm font-semibold text-[#171A1F]">
          Vehicle Information *
        </label>
        <input
          id="offer-vehicle"
          type="text"
          required
          value={form.vehicleInfo}
          onChange={(e) => setForm({ ...form, vehicleInfo: e.target.value })}
          placeholder="e.g., Compact Sedan"
          className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-sm font-medium text-red-700 flex items-center gap-1.5" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}

      {result && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-lg border p-4 text-sm flex items-start gap-3 ${
            result.status === "published"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-amber-200 bg-amber-50 text-amber-950"
          }`}
        >
          {result.status === "published" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" aria-hidden="true" />
          ) : (
            <Info className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
          )}
          <div className="space-y-1">
            <p className="font-semibold">
              {result.status === "published"
                ? "Ride Offer Published"
                : "Backend Integration Required"}
            </p>
            <p>{result.message}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center rounded-lg bg-[#2457A6] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1b4382] disabled:opacity-60 min-h-[48px]"
      >
        {submitting ? "Submitting..." : "Publish Ride Offer"}
      </button>
    </form>
  );
}
