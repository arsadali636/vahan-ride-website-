import React from "react";
import { SITE_CONFIG } from "@/config/site";

interface VahanRideLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function VahanRideLogo({
  variant = "dark",
  showTagline = false,
  className = "",
}: VahanRideLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#111827]";
  const accentColor = variant === "light" ? "text-white/80" : "text-[#2457A6]";
  const subTextColor = variant === "light" ? "text-white/65" : "text-[#606875]";

  if (SITE_CONFIG.logoUrl) {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_CONFIG.logoUrl}
          alt="VahanRide Logo"
          className="h-8 w-auto object-contain"
        />
        <span className="flex flex-col leading-none">
          <span className={`font-bold text-lg tracking-tight ${textColor}`}>
            VahanRide
          </span>
          {showTagline && (
            <span className={`text-[11px] font-medium mt-1 ${subTextColor}`}>
              {SITE_CONFIG.tagline}
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="7"
          fill={variant === "light" ? "#2457A6" : "#142B45"}
        />
        <path
          d="M8.5 10L14.8 22.5C15.3 23.5 16.7 23.5 17.2 22.5L23.5 10"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.2 10L16 15.8L18.8 10"
          stroke="#93B4E8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-bold text-[19px] tracking-tight ${textColor}`}>
          Vahan<span className={accentColor}>Ride</span>
        </span>
        {showTagline && (
          <span className={`text-[11px] font-medium mt-1 ${subTextColor}`}>
            {SITE_CONFIG.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
