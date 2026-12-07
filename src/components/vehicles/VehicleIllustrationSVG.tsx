import React from "react";
import type { VehicleId } from "@/types/vahanride";

interface VehicleIllustrationSVGProps {
  vehicleId: VehicleId;
  className?: string;
}

/**
 * Clean, lightweight vector fallback for Indian vehicle categories
 * used on reduced-motion/non-WebGL devices and initial SSR paint.
 */
export function VehicleIllustrationSVG({
  vehicleId,
  className = "w-full h-auto",
}: VehicleIllustrationSVGProps) {
  if (vehicleId === "e-rickshaw") {
    return (
      <svg viewBox="0 0 280 160" fill="none" className={className} aria-hidden="true">
        <ellipse cx="140" cy="138" rx="95" ry="10" fill="#153B65" fillOpacity="0.12" />
        {/* Canopy roof */}
        <path d="M72 38H206C212 38 216 42 216 47V52H64V46C64 41.5 67.5 38 72 38Z" fill="#153B65" />
        {/* Pillars */}
        <path d="M84 52L74 96M140 52V96M196 52L204 96" stroke="#153B65" strokeWidth="4" strokeLinecap="round" />
        {/* Windshield */}
        <path d="M196 52L214 90H194L196 52Z" fill="#28B9E8" fillOpacity="0.35" stroke="#2475D5" strokeWidth="2" />
        {/* Lower body */}
        <rect x="64" y="92" width="148" height="26" rx="8" fill="#153B65" />
        <rect x="74" y="98" width="128" height="7" rx="3.5" fill="#28B9E8" />
        {/* Passenger bench */}
        <rect x="78" y="76" width="44" height="16" rx="4" fill="#2475D5" />
        {/* Wheels */}
        <circle cx="88" cy="122" r="15" fill="#0B1728" />
        <circle cx="88" cy="122" r="7" fill="#DCE5F0" />
        <circle cx="200" cy="122" r="14" fill="#0B1728" />
        <circle cx="200" cy="122" r="6.5" fill="#DCE5F0" />
      </svg>
    );
  }

  if (vehicleId === "auto") {
    return (
      <svg viewBox="0 0 280 160" fill="none" className={className} aria-hidden="true">
        <ellipse cx="140" cy="138" rx="92" ry="10" fill="#153B65" fillOpacity="0.12" />
        {/* Curved Canopy */}
        <path d="M68 92C68 56 88 40 130 40H174C186 40 194 48 198 62L206 92H68Z" fill="#0B1728" />
        {/* Windshield */}
        <path d="M174 48L198 86H170V48H174Z" fill="#28B9E8" fillOpacity="0.45" />
        {/* Body */}
        <path d="M62 90H214C220 90 224 95 224 102V114C224 118 220 120 216 120H68C64 120 62 117 62 112V90Z" fill="#2475D5" />
        <rect x="74" y="98" width="124" height="7" rx="3.5" fill="#28B9E8" />
        {/* Wheels */}
        <circle cx="90" cy="122" r="15" fill="#0B1728" />
        <circle cx="90" cy="122" r="7" fill="#DCE5F0" />
        <circle cx="202" cy="122" r="14" fill="#0B1728" />
        <circle cx="202" cy="122" r="6.5" fill="#DCE5F0" />
      </svg>
    );
  }

  if (vehicleId === "car") {
    return (
      <svg viewBox="0 0 280 160" fill="none" className={className} aria-hidden="true">
        <ellipse cx="140" cy="138" rx="106" ry="10" fill="#153B65" fillOpacity="0.12" />
        {/* Cabin */}
        <path d="M84 82L108 50H176L204 82H84Z" fill="#153B65" />
        <path d="M112 56H172L194 80H94L112 56Z" fill="#28B9E8" fillOpacity="0.38" />
        {/* Body */}
        <path d="M44 96C44 86 52 80 64 80H216C230 80 238 88 238 98V114C238 118 234 120 228 120H52C47 120 44 117 44 112V96Z" fill="#153B65" />
        <rect x="54" y="98" width="172" height="5" rx="2.5" fill="#2475D5" />
        {/* Headlight */}
        <rect x="224" y="92" width="12" height="8" rx="3" fill="#28B9E8" />
        {/* Wheels */}
        <circle cx="86" cy="121" r="16" fill="#0B1728" />
        <circle cx="86" cy="121" r="8" fill="#DCE5F0" />
        <circle cx="196" cy="121" r="16" fill="#0B1728" />
        <circle cx="196" cy="121" r="8" fill="#DCE5F0" />
      </svg>
    );
  }

  // load-vehicle
  return (
    <svg viewBox="0 0 280 160" fill="none" className={className} aria-hidden="true">
      <ellipse cx="140" cy="138" rx="108" ry="10" fill="#153B65" fillOpacity="0.12" />
      {/* Cargo flatbed */}
      <rect x="42" y="64" width="126" height="44" rx="4" fill="#2475D5" />
      <rect x="48" y="70" width="114" height="32" rx="2" fill="#153B65" fillOpacity="0.35" />
      {/* Cab */}
      <path d="M174 52H214C222 52 228 58 230 68L234 108H174V52Z" fill="#153B65" />
      <path d="M186 60H212C216 60 220 64 222 72L224 84H186V60Z" fill="#28B9E8" fillOpacity="0.48" />
      {/* Chassis */}
      <rect x="40" y="108" width="198" height="11" rx="4" fill="#0B1728" />
      {/* Wheels */}
      <circle cx="84" cy="122" r="16" fill="#0B1728" />
      <circle cx="84" cy="122" r="8" fill="#DCE5F0" />
      <circle cx="204" cy="122" r="16" fill="#0B1728" />
      <circle cx="204" cy="122" r="8" fill="#DCE5F0" />
    </svg>
  );
}
