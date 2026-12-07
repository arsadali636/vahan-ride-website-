"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { VehicleBodyStyle, VehicleCatalogueItem } from "@/types/vahanride";

interface VehicleVisualProps {
  vehicle: VehicleCatalogueItem;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

function BodyStyleSilhouette({ bodyStyle }: { bodyStyle: VehicleBodyStyle }) {
  switch (bodyStyle) {
    case "hatchback":
      return (
        <svg viewBox="0 0 320 160" fill="none" className="w-4/5 max-w-[260px] h-auto" aria-hidden="true">
          <ellipse cx="160" cy="132" rx="112" ry="9" fill="#142B45" fillOpacity="0.1" />
          <path d="M68 88L98 52H192L224 84L262 92C270 94 274 100 274 108V116C274 120 270 122 264 122H56C50 122 46 118 46 112V98C46 92 54 88 68 88Z" fill="#142B45" />
          <path d="M104 58H186L212 82H84L104 58Z" fill="#DCE5F2" />
          <circle cx="96" cy="122" r="18" fill="#171A1F" />
          <circle cx="96" cy="122" r="8" fill="#E7E9ED" />
          <circle cx="228" cy="122" r="18" fill="#171A1F" />
          <circle cx="228" cy="122" r="8" fill="#E7E9ED" />
        </svg>
      );
    case "sedan":
      return (
        <svg viewBox="0 0 320 160" fill="none" className="w-4/5 max-w-[260px] h-auto" aria-hidden="true">
          <ellipse cx="160" cy="132" rx="118" ry="9" fill="#142B45" fillOpacity="0.1" />
          <path d="M44 96C44 88 52 84 68 82L98 50H194L228 82H262C272 84 278 92 278 102V116C278 120 274 122 268 122H52C47 122 44 118 44 112V96Z" fill="#2457A6" />
          <path d="M104 56H188L216 80H84L104 56Z" fill="#DCE5F2" />
          <circle cx="94" cy="122" r="18" fill="#171A1F" />
          <circle cx="94" cy="122" r="8" fill="#E7E9ED" />
          <circle cx="228" cy="122" r="18" fill="#171A1F" />
          <circle cx="228" cy="122" r="8" fill="#E7E9ED" />
        </svg>
      );
    case "mpv":
      return (
        <svg viewBox="0 0 320 160" fill="none" className="w-4/5 max-w-[260px] h-auto" aria-hidden="true">
          <ellipse cx="160" cy="132" rx="122" ry="9" fill="#142B45" fillOpacity="0.1" />
          <path d="M44 90L62 48H206L238 82L272 90C278 92 282 98 282 106V116C282 120 278 122 272 122H50C45 122 42 118 42 112V96C42 93 43 91 44 90Z" fill="#142B45" />
          <path d="M70 55H198L226 80H62L70 55Z" fill="#DCE5F2" />
          <circle cx="92" cy="122" r="18" fill="#171A1F" />
          <circle cx="92" cy="122" r="8" fill="#E7E9ED" />
          <circle cx="234" cy="122" r="18" fill="#171A1F" />
          <circle cx="234" cy="122" r="8" fill="#E7E9ED" />
        </svg>
      );
    case "compact-suv":
      return (
        <svg viewBox="0 0 320 160" fill="none" className="w-4/5 max-w-[260px] h-auto" aria-hidden="true">
          <ellipse cx="160" cy="134" rx="116" ry="9" fill="#142B45" fillOpacity="0.1" />
          <path d="M48 86L72 48H196L228 80L268 86C275 88 278 94 278 102V114C278 118 274 120 268 120H54C48 120 46 116 46 110V94C46 90 47 88 48 86Z" fill="#2457A6" />
          <path d="M80 55H190L216 78H70L80 55Z" fill="#DCE5F2" />
          <circle cx="94" cy="120" r="20" fill="#171A1F" />
          <circle cx="94" cy="120" r="9" fill="#E7E9ED" />
          <circle cx="230" cy="120" r="20" fill="#171A1F" />
          <circle cx="230" cy="120" r="9" fill="#E7E9ED" />
        </svg>
      );
    case "auto-standard":
    case "auto-cng":
    case "auto-ev":
      return (
        <svg viewBox="0 0 320 160" fill="none" className="w-4/5 max-w-[240px] h-auto" aria-hidden="true">
          <ellipse cx="160" cy="134" rx="96" ry="9" fill="#142B45" fillOpacity="0.1" />
          <path d="M78 90C78 52 100 38 144 38H194C208 38 216 48 220 64L228 90H78Z" fill="#142B45" />
          <path d="M192 46L218 84H188V46H192Z" fill="#DCE5F2" />
          <path d="M72 88H236C244 88 248 94 248 102V114C248 118 244 120 238 120H78C74 120 72 117 72 112V88Z" fill={bodyStyle === "auto-ev" ? "#2457A6" : "#142B45"} />
          <circle cx="102" cy="120" r="16" fill="#171A1F" />
          <circle cx="102" cy="120" r="7" fill="#E7E9ED" />
          <circle cx="222" cy="120" r="15" fill="#171A1F" />
          <circle cx="222" cy="120" r="6.5" fill="#E7E9ED" />
        </svg>
      );
    case "erickshaw-open":
    case "erickshaw-canopy":
    case "erickshaw-extended":
      return (
        <svg viewBox="0 0 320 160" fill="none" className="w-4/5 max-w-[240px] h-auto" aria-hidden="true">
          <ellipse cx="160" cy="134" rx="98" ry="9" fill="#142B45" fillOpacity="0.1" />
          <path d="M84 36H224C230 36 234 40 234 45V50H76V44C76 39.5 79.5 36 84 36Z" fill="#142B45" />
          <path d="M96 50L86 94M156 50V94M214 50L222 94" stroke="#142B45" strokeWidth="4" />
          <rect x="76" y="90" width="156" height="28" rx="6" fill="#2457A6" />
          <circle cx="100" cy="120" r="16" fill="#171A1F" />
          <circle cx="100" cy="120" r="7" fill="#E7E9ED" />
          <circle cx="220" cy="120" r="15" fill="#171A1F" />
          <circle cx="220" cy="120" r="6.5" fill="#E7E9ED" />
        </svg>
      );
    case "cargo-3w":
      return (
        <svg viewBox="0 0 320 160" fill="none" className="w-4/5 max-w-[250px] h-auto" aria-hidden="true">
          <ellipse cx="160" cy="134" rx="104" ry="9" fill="#142B45" fillOpacity="0.1" />
          <rect x="56" y="68" width="122" height="44" rx="4" fill="#2457A6" />
          <path d="M184 52H224C232 52 238 58 240 68L244 112H184V52Z" fill="#142B45" />
          <path d="M196 60H222L230 82H196V60Z" fill="#DCE5F2" />
          <circle cx="96" cy="120" r="16" fill="#171A1F" />
          <circle cx="96" cy="120" r="7" fill="#E7E9ED" />
          <circle cx="224" cy="120" r="15" fill="#171A1F" />
          <circle cx="224" cy="120" r="6.5" fill="#E7E9ED" />
        </svg>
      );
    default:
      // mini-truck, pickup-cargo, cargo-ev
      return (
        <svg viewBox="0 0 320 160" fill="none" className="w-4/5 max-w-[260px] h-auto" aria-hidden="true">
          <ellipse cx="160" cy="134" rx="112" ry="9" fill="#142B45" fillOpacity="0.1" />
          <rect x="48" y="60" width="138" height="48" rx="4" fill={bodyStyle === "cargo-ev" ? "#2457A6" : "#142B45"} />
          <path d="M192 48H236C244 48 250 54 252 64L256 108H192V48Z" fill="#142B45" />
          <path d="M204 56H234L242 82H204V56Z" fill="#DCE5F2" />
          <rect x="46" y="108" width="214" height="10" rx="3" fill="#171A1F" />
          <circle cx="92" cy="120" r="17" fill="#171A1F" />
          <circle cx="92" cy="120" r="8" fill="#E7E9ED" />
          <circle cx="224" cy="120" r="17" fill="#171A1F" />
          <circle cx="224" cy="120" r="8" fill="#E7E9ED" />
        </svg>
      );
  }
}

export function VehicleVisual({
  vehicle,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  className = "",
}: VehicleVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (vehicle.image && !imgError) {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-[#F7F8FA] ${className}`}
      >
        <Image
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.model}`}
          fill
          priority={priority}
          sizes={sizes}
          onError={() => setImgError(true)}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden bg-[#F7F8FA] flex flex-col items-center justify-center p-4 ${className}`}
    >
      <BodyStyleSilhouette bodyStyle={vehicle.bodyStyle} />
      <span className="mt-2 text-[11px] font-medium text-[#626B76] tracking-wide">
        {vehicle.brand} {vehicle.model} · Catalogue Visual Placeholder
      </span>
    </div>
  );
}
