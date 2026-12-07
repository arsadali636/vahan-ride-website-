"use client";

import React, { useState } from "react";
import { Smartphone, Layers, MapPin, FileText, IndianRupee, CheckCircle2 } from "lucide-react";
import { CUSTOMER_APP_SCREEN_SLOTS } from "@/config/appScreens";
import { AppStoreBadges } from "@/components/ui/AppStoreBadges";

const SLOT_ICONS = {
  home: Smartphone,
  "vehicle-selection": Layers,
  "pickup-destination": MapPin,
  "booking-details": FileText,
  "fare-details": IndianRupee,
  "booking-confirmation": CheckCircle2,
} as const;

export function SmartphoneShowcase3D() {
  const [activeSlotId, setActiveSlotId] = useState(CUSTOMER_APP_SCREEN_SLOTS[0].id);
  const activeSlot =
    CUSTOMER_APP_SCREEN_SLOTS.find((s) => s.id === activeSlotId) ??
    CUSTOMER_APP_SCREEN_SLOTS[0];
  const ActiveIcon = SLOT_ICONS[activeSlot.id];

  return (
    <section
      id="download-app"
      aria-labelledby="app-showcase-heading"
      className="py-20 lg:py-28 bg-[#F6F7F8] border-t border-[#E6E8EB]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content & Clean Screen Slot Switcher */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              VahanRide Customer App
            </p>
            <h2
              id="app-showcase-heading"
              className="text-3xl sm:text-4xl font-bold text-[#111827] leading-tight"
            >
              Your Everyday Travel Companion.
            </h2>
            <p className="text-base text-[#606875] leading-relaxed max-w-xl">
              Designed for quick local ride selection and goods transportation—from
              choosing a vehicle category to reviewing booking and fare details in
              one clean Customer App.
            </p>

            {/* 6 Required Screen Slots Selector */}
            <div className="space-y-3 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#606875]">
                Customer App Screen Slots
              </p>
              <div
                className="grid grid-cols-2 sm:grid-cols-3 gap-2"
                role="tablist"
                aria-label="Customer App screen previews"
              >
                {CUSTOMER_APP_SCREEN_SLOTS.map((slot) => {
                  const selected = slot.id === activeSlot.id;
                  const Icon = SLOT_ICONS[slot.id];
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSlotId(slot.id)}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors min-h-[44px] ${
                        selected
                          ? "border-[#2457A6] bg-[#2457A6] text-white"
                          : "border-[#E6E8EB] bg-white text-[#111827] hover:bg-[#F6F7F8]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          selected ? "text-white" : "text-[#606875]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{slot.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <AppStoreBadges theme="light" />
            </div>
          </div>

          {/* Right Clean Smartphone Device Frame (Zero floating cards or neon glow) */}
          <div className="lg:col-span-6 flex justify-center">
            <div
              className="relative w-[280px] sm:w-[300px] rounded-[38px] border-[8px] border-[#111827] bg-[#111827] p-2 shadow-[0_24px_48px_-12px_rgba(17,24,39,0.22)]"
              style={{
                transform: "perspective(1200px) rotateY(-6deg) rotateX(2deg)",
              }}
            >
              {/* Minimal speaker notch */}
              <div className="mx-auto mb-2 h-4 w-20 rounded-full bg-[#1F2937]" />

              {/* Screen Viewport */}
              <div
                data-placeholder-slot={activeSlot.isPlaceholder ? "true" : "false"}
                data-slot-id={activeSlot.id}
                className="relative h-[470px] w-full overflow-hidden rounded-[28px] bg-white flex flex-col justify-between p-6"
              >
                {activeSlot.screenshotUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeSlot.screenshotUrl}
                    alt={`VahanRide Customer App — ${activeSlot.label}`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <div className="flex items-center justify-between border-b border-[#E6E8EB] pb-3">
                      <span className="text-xs font-bold text-[#142B45]">
                        VahanRide
                      </span>
                      <span className="text-[10px] font-medium text-[#606875]">
                        Placeholder Slot
                      </span>
                    </div>

                    <div className="my-auto flex flex-col items-center text-center space-y-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F6F7F8] border border-[#E6E8EB] text-[#2457A6]">
                        <ActiveIcon className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2457A6]">
                          Slot{" "}
                          {CUSTOMER_APP_SCREEN_SLOTS.findIndex(
                            (s) => s.id === activeSlot.id
                          ) + 1}{" "}
                          of 6
                        </p>
                        <h3 className="text-lg font-bold text-[#111827]">
                          {activeSlot.label}
                        </h3>
                        <p className="text-xs text-[#606875] leading-relaxed">
                          {activeSlot.description}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-dashed border-[#E6E8EB] bg-[#F6F7F8] px-3 py-2 text-center">
                      <p className="text-[10px] font-medium text-[#606875]">
                        Awaiting official Customer App screenshot
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
