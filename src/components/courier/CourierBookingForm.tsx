"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Info, ArrowRight } from "lucide-react";
import { COURIER_SERVICE_CATEGORIES } from "@/data/services";
import { createCourierBooking } from "@/services/vahanrideApi";
import type {
  CourierBookingPayload,
  CourierBookingResult,
  CourierCategoryId,
} from "@/types/vahanride";

export function CourierBookingForm() {
  const [form, setForm] = useState<CourierBookingPayload>({
    senderName: "",
    senderPhone: "",
    pickupAddress: "",
    pickupLocation: "",
    receiverName: "",
    receiverPhone: "",
    destinationAddress: "",
    destinationLocation: "",
    packageType: "local-parcel",
    packageWeight: "",
    packageDimensions: "",
    packageDescription: "",
    pickupDate: "",
    specialInstructions: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CourierBookingResult | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (
      !form.senderName.trim() ||
      !form.senderPhone.trim() ||
      !form.pickupAddress.trim() ||
      !form.pickupLocation.trim() ||
      !form.receiverName.trim() ||
      !form.receiverPhone.trim() ||
      !form.destinationAddress.trim() ||
      !form.destinationLocation.trim() ||
      !form.packageWeight.trim() ||
      !form.packageDescription.trim() ||
      !form.pickupDate
    ) {
      setError("Please complete all required sender, receiver, address, and parcel fields.");
      return;
    }

    setSubmitting(true);
    const res = await createCourierBooking(form);
    setSubmitting(false);
    setResult(res);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E7E9ED] bg-white p-6 sm:p-8 space-y-8"
    >
      <div className="rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] p-4 text-xs text-[#626B76] flex items-start gap-2.5">
        <Info className="h-4 w-4 text-[#2457A6] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Frontend prototype for VahanRide Courier &amp; Parcel Delivery.
          Live booking submission requires backend API integration
          (<code className="font-mono">NEXT_PUBLIC_VAHANRIDE_API_BASE_URL</code>).
        </p>
      </div>

      {/* Sender & Pickup */}
      <fieldset className="space-y-4">
        <legend className="text-base font-bold text-[#171A1F] border-b border-[#E7E9ED] pb-2 w-full">
          Sender &amp; Pickup Information
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="space-y-1.5">
            <label htmlFor="cb-sender-name" className="block text-sm font-semibold text-[#171A1F]">
              Sender Name *
            </label>
            <input
              id="cb-sender-name"
              type="text"
              required
              autoComplete="name"
              value={form.senderName}
              onChange={(e) => setForm({ ...form, senderName: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cb-sender-phone" className="block text-sm font-semibold text-[#171A1F]">
              Phone Number *
            </label>
            <input
              id="cb-sender-phone"
              type="tel"
              inputMode="tel"
              required
              value={form.senderPhone}
              onChange={(e) => setForm({ ...form, senderPhone: e.target.value })}
              placeholder="+91"
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <label htmlFor="cb-pickup-addr" className="block text-sm font-semibold text-[#171A1F]">
              Pickup Address *
            </label>
            <input
              id="cb-pickup-addr"
              type="text"
              required
              value={form.pickupAddress}
              onChange={(e) => setForm({ ...form, pickupAddress: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <label htmlFor="cb-pickup-loc" className="block text-sm font-semibold text-[#171A1F]">
              Pickup Location (City / Area) *
            </label>
            <input
              id="cb-pickup-loc"
              type="text"
              required
              value={form.pickupLocation}
              onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </fieldset>

      {/* Receiver & Delivery */}
      <fieldset className="space-y-4">
        <legend className="text-base font-bold text-[#171A1F] border-b border-[#E7E9ED] pb-2 w-full">
          Receiver &amp; Delivery Information
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="space-y-1.5">
            <label htmlFor="cb-recv-name" className="block text-sm font-semibold text-[#171A1F]">
              Receiver Name *
            </label>
            <input
              id="cb-recv-name"
              type="text"
              required
              value={form.receiverName}
              onChange={(e) => setForm({ ...form, receiverName: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cb-recv-phone" className="block text-sm font-semibold text-[#171A1F]">
              Receiver Phone *
            </label>
            <input
              id="cb-recv-phone"
              type="tel"
              inputMode="tel"
              required
              value={form.receiverPhone}
              onChange={(e) => setForm({ ...form, receiverPhone: e.target.value })}
              placeholder="+91"
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <label htmlFor="cb-dest-addr" className="block text-sm font-semibold text-[#171A1F]">
              Destination Address *
            </label>
            <input
              id="cb-dest-addr"
              type="text"
              required
              value={form.destinationAddress}
              onChange={(e) => setForm({ ...form, destinationAddress: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <label htmlFor="cb-dest-loc" className="block text-sm font-semibold text-[#171A1F]">
              Destination Location (City / Area) *
            </label>
            <input
              id="cb-dest-loc"
              type="text"
              required
              value={form.destinationLocation}
              onChange={(e) => setForm({ ...form, destinationLocation: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </fieldset>

      {/* Parcel & Additional */}
      <fieldset className="space-y-4">
        <legend className="text-base font-bold text-[#171A1F] border-b border-[#E7E9ED] pb-2 w-full">
          Parcel &amp; Schedule Details
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="space-y-1.5">
            <label htmlFor="cb-type" className="block text-sm font-semibold text-[#171A1F]">
              Package Type *
            </label>
            <select
              id="cb-type"
              value={form.packageType}
              onChange={(e) =>
                setForm({
                  ...form,
                  packageType: e.target.value as CourierCategoryId,
                })
              }
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            >
              {COURIER_SERVICE_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cb-date" className="block text-sm font-semibold text-[#171A1F]">
              Pickup Date *
            </label>
            <input
              id="cb-date"
              type="date"
              required
              value={form.pickupDate}
              onChange={(e) => setForm({ ...form, pickupDate: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cb-weight" className="block text-sm font-semibold text-[#171A1F]">
              Package Weight *
            </label>
            <input
              id="cb-weight"
              type="text"
              required
              placeholder="e.g., 2.5 kg"
              value={form.packageWeight}
              onChange={(e) => setForm({ ...form, packageWeight: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cb-dims" className="block text-sm font-semibold text-[#171A1F]">
              Package Dimensions{" "}
              <span className="text-xs font-normal text-[#626B76]">(Optional)</span>
            </label>
            <input
              id="cb-dims"
              type="text"
              placeholder="e.g., 30 x 20 x 15 cm"
              value={form.packageDimensions}
              onChange={(e) => setForm({ ...form, packageDimensions: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <label htmlFor="cb-desc" className="block text-sm font-semibold text-[#171A1F]">
              Package Description *
            </label>
            <input
              id="cb-desc"
              type="text"
              required
              placeholder="Brief description of parcel contents"
              value={form.packageDescription}
              onChange={(e) => setForm({ ...form, packageDescription: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] min-h-[48px] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <label htmlFor="cb-notes" className="block text-sm font-semibold text-[#171A1F]">
              Special Instructions{" "}
              <span className="text-xs font-normal text-[#626B76]">(Optional)</span>
            </label>
            <textarea
              id="cb-notes"
              rows={3}
              value={form.specialInstructions}
              onChange={(e) => setForm({ ...form, specialInstructions: e.target.value })}
              className="w-full rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] px-4 py-3 text-base text-[#171A1F] focus:border-[#2457A6] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </fieldset>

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
            result.status === "created"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-amber-200 bg-amber-50 text-amber-950"
          }`}
        >
          {result.status === "created" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" aria-hidden="true" />
          ) : (
            <Info className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
          )}
          <div className="space-y-1">
            <p className="font-semibold">
              {result.status === "created"
                ? "Parcel Booking Created"
                : "Backend Integration Required"}
            </p>
            <p>{result.message}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2457A6] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1b4382] disabled:opacity-60 min-h-[48px]"
      >
        <span>{submitting ? "Validating..." : "Continue to Delivery Options"}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
