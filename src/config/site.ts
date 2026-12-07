import type { CustomerAppConfig, PublicBusinessInfo } from "@/types/vahanride";

function cleanEnv(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

export const SITE_CONFIG = {
  brandName: "VahanRide",
  tagline: "Apne Shehar Ki Apni Ride.",
  siteUrl: cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://vahanride.in",
  apiBaseUrl: cleanEnv(process.env.NEXT_PUBLIC_VAHANRIDE_API_BASE_URL),
  logoUrl: cleanEnv(process.env.NEXT_PUBLIC_VAHANRIDE_LOGO_URL),
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Ride Booking", href: "/vehicles" },
    { label: "Carpooling", href: "/carpool" },
    { label: "Courier", href: "/courier" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: {
    services: [
      { label: "Ride Booking", href: "/vehicles" },
      { label: "Carpooling", href: "/carpool" },
      { label: "Courier & Parcel", href: "/courier" },
      { label: "How It Works", href: "/how-it-works" },
    ],
    company: [
      { label: "About", href: "/about" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact", href: "/contact" },
      { label: "Download App", href: "/#download-app" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cancellation Policy", href: "/cancellation-refund-policy#cancellation" },
      { label: "Refund Policy", href: "/cancellation-refund-policy#refund" },
    ],
  },
} as const;

export function getCustomerAppConfig(): CustomerAppConfig {
  const googlePlayUrl = cleanEnv(process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL);
  const appStoreUrl = cleanEnv(process.env.NEXT_PUBLIC_APP_STORE_URL);
  const isListingLive = Boolean(googlePlayUrl || appStoreUrl);

  return {
    googlePlayUrl,
    appStoreUrl,
    isListingLive,
    availabilityMessage: isListingLive
      ? "Available for download on supported mobile devices."
      : "Official store listings will appear here once published.",
  };
}

export function getPublicBusinessInfo(): PublicBusinessInfo {
  return {
    brandName: SITE_CONFIG.brandName,
    tagline: SITE_CONFIG.tagline,
    supportEmail: null,
    supportPhone: null,
    whatsappUrl: cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP_URL),
    officeAddress: null,
    socialLinks: {
      instagram: null,
      facebook: null,
      linkedin: null,
      youtube: null,
    },
  };
}
