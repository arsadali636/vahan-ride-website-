import React from "react";
import { Smartphone, Download } from "lucide-react";
import { getCustomerAppConfig } from "@/config/site";

interface AppStoreBadgesProps {
  theme?: "light" | "dark";
  className?: string;
}

export function AppStoreBadges({ theme = "light", className = "" }: AppStoreBadgesProps) {
  const appConfig = getCustomerAppConfig();

  const activeStyle =
    theme === "dark"
      ? "border-white/25 bg-white text-[#111827] hover:bg-[#F6F7F8]"
      : "border-[#E6E8EB] bg-[#111827] text-white hover:bg-[#142B45]";

  const disabledStyle =
    theme === "dark"
      ? "border-white/15 bg-white/5 text-white/70"
      : "border-[#E6E8EB] bg-[#F6F7F8] text-[#606875]";

  return (
    <div className={`space-y-2.5 ${className}`}>
      <div className="flex flex-wrap items-center gap-3">
        {appConfig.googlePlayUrl ? (
          <a
            href={appConfig.googlePlayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-3 rounded-lg border px-4 py-3 min-h-[48px] transition-colors ${activeStyle}`}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col text-left leading-tight">
              <span className="text-[10px] uppercase tracking-wider opacity-75">
                Get it on
              </span>
              <span className="text-sm font-semibold">Google Play</span>
            </span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Official Google Play listing URL is not yet configured"
            className={`inline-flex items-center gap-3 rounded-lg border px-4 py-3 min-h-[48px] cursor-not-allowed ${disabledStyle}`}
          >
            <Download className="h-4 w-4 opacity-60 shrink-0" aria-hidden="true" />
            <span className="flex flex-col text-left leading-tight">
              <span className="text-[10px] uppercase tracking-wider opacity-70">
                Google Play
              </span>
              <span className="text-sm font-semibold">Listing Pending</span>
            </span>
          </button>
        )}

        {appConfig.appStoreUrl ? (
          <a
            href={appConfig.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-3 rounded-lg border px-4 py-3 min-h-[48px] transition-colors ${activeStyle}`}
          >
            <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col text-left leading-tight">
              <span className="text-[10px] uppercase tracking-wider opacity-75">
                Download on the
              </span>
              <span className="text-sm font-semibold">Apple App Store</span>
            </span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Official Apple App Store listing URL is not yet configured"
            className={`inline-flex items-center gap-3 rounded-lg border px-4 py-3 min-h-[48px] cursor-not-allowed ${disabledStyle}`}
          >
            <Smartphone className="h-4 w-4 opacity-60 shrink-0" aria-hidden="true" />
            <span className="flex flex-col text-left leading-tight">
              <span className="text-[10px] uppercase tracking-wider opacity-70">
                Apple App Store
              </span>
              <span className="text-sm font-semibold">Listing Pending</span>
            </span>
          </button>
        )}
      </div>

      {!appConfig.isListingLive && (
        <p
          className={`text-xs ${
            theme === "dark" ? "text-white/60" : "text-[#606875]"
          }`}
        >
          {appConfig.availabilityMessage}
        </p>
      )}
    </div>
  );
}
