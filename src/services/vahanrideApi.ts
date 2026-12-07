import { SITE_CONFIG, getCustomerAppConfig, getPublicBusinessInfo } from "@/config/site";
import { VEHICLE_CATALOGUE } from "@/data/vehicles";
import type {
  CarpoolOfferPayload,
  CarpoolOfferResult,
  CarpoolSearchQuery,
  CarpoolSearchResult,
  ContactFormPayload,
  ContactSubmissionResult,
  CourierBookingPayload,
  CourierBookingResult,
  CustomerAppConfig,
  FareInfo,
  ParcelTrackingSummary,
  PublicBusinessInfo,
  VehicleCatalogueItem,
  VehicleCategorySlug,
} from "@/types/vahanride";

/**
 * Future-ready API integration layer for VahanRide.
 * All methods read from NEXT_PUBLIC_VAHANRIDE_API_BASE_URL when configured,
 * and never fabricate live rides, bookings, or tracking data when unconfigured.
 */

async function fetchFromApi<T>(path: string, init?: RequestInit): Promise<T | null> {
  if (!SITE_CONFIG.apiBaseUrl) {
    return null;
  }

  const base = SITE_CONFIG.apiBaseUrl.replace(/\/+$/, "");
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;

  try {
    const response = await fetch(url, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

/* ============================================================================
 * RIDE BOOKING & VEHICLE CATALOGUE
 * ============================================================================ */

export async function getVehicleCatalogue(): Promise<VehicleCatalogueItem[]> {
  const remote = await fetchFromApi<VehicleCatalogueItem[]>("/public/vehicles");
  if (remote && Array.isArray(remote) && remote.length > 0) {
    return remote.map((item) => ({ ...item, isCatalogueExample: false }));
  }
  return VEHICLE_CATALOGUE;
}

export async function getVehicleById(id: string): Promise<VehicleCatalogueItem | null> {
  const catalogue = await getVehicleCatalogue();
  return catalogue.find((v) => v.id === id) ?? null;
}

export async function getFareInformation(category: VehicleCategorySlug): Promise<FareInfo> {
  const remote = await fetchFromApi<FareInfo>(`/public/fares/${encodeURIComponent(category)}`);
  if (remote) {
    return remote;
  }

  return {
    category,
    currency: "INR",
    estimatedDisplay: null,
    status: "unconfigured",
    note: "Live fare information will appear once connected to the VahanRide pricing API.",
  };
}

/* ============================================================================
 * CARPOOLING / RIDE SHARING
 * ============================================================================ */

export async function searchCarpoolRides(
  query: CarpoolSearchQuery
): Promise<CarpoolSearchResult> {
  if (!SITE_CONFIG.apiBaseUrl) {
    return {
      status: "requires_integration",
      message:
        "Carpooling search is a frontend prototype. Connect NEXT_PUBLIC_VAHANRIDE_API_BASE_URL to fetch live shared journeys.",
      rides: [],
    };
  }

  const params = new URLSearchParams({
    from: query.leavingFrom.trim(),
    to: query.goingTo.trim(),
    date: query.travelDate,
    seats: String(query.seats),
  });

  const remote = await fetchFromApi<CarpoolSearchResult>(
    `/public/carpool/search?${params.toString()}`
  );
  if (remote) {
    return remote;
  }

  return {
    status: "error",
    message: "Unable to query carpool rides from the configured API.",
    rides: [],
  };
}

export async function publishCarpoolOffer(
  payload: CarpoolOfferPayload
): Promise<CarpoolOfferResult> {
  if (!SITE_CONFIG.apiBaseUrl) {
    return {
      status: "requires_integration",
      message:
        "Ride publishing is a frontend prototype requiring backend integration (NEXT_PUBLIC_VAHANRIDE_API_BASE_URL) before rides can be published.",
    };
  }

  const remote = await fetchFromApi<CarpoolOfferResult>("/public/carpool/offers", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (remote) {
    return remote;
  }

  return {
    status: "error",
    message: "Unable to publish carpool offer right now. Please try again later.",
  };
}

/* ============================================================================
 * COURIER / PARCEL DELIVERY
 * ============================================================================ */

export async function createCourierBooking(
  payload: CourierBookingPayload
): Promise<CourierBookingResult> {
  if (!SITE_CONFIG.apiBaseUrl) {
    return {
      status: "requires_integration",
      message:
        "Parcel booking is a frontend prototype requiring backend integration (NEXT_PUBLIC_VAHANRIDE_API_BASE_URL) before bookings can be submitted.",
    };
  }

  const remote = await fetchFromApi<CourierBookingResult>("/public/courier/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (remote) {
    return remote;
  }

  return {
    status: "error",
    message: "Unable to submit parcel booking right now. Please try again later.",
  };
}

export async function getParcelTracking(
  trackingReference: string
): Promise<ParcelTrackingSummary | null> {
  const remote = await fetchFromApi<ParcelTrackingSummary>(
    `/public/courier/track/${encodeURIComponent(trackingReference.trim())}`
  );
  return remote;
}

/* ============================================================================
 * BUSINESS INFO, APP CONFIG & CONTACT
 * ============================================================================ */

export async function fetchPublicBusinessInfo(): Promise<PublicBusinessInfo> {
  const remote = await fetchFromApi<PublicBusinessInfo>("/public/business-info");
  if (remote) {
    return remote;
  }
  return getPublicBusinessInfo();
}

export async function fetchCustomerAppConfig(): Promise<CustomerAppConfig> {
  const remote = await fetchFromApi<CustomerAppConfig>("/public/app-config");
  if (remote) {
    return remote;
  }
  return getCustomerAppConfig();
}

export async function submitContactForm(
  payload: ContactFormPayload
): Promise<ContactSubmissionResult> {
  if (payload.website && payload.website.trim().length > 0) {
    return {
      status: "error",
      message: "Unable to process this request.",
    };
  }

  if (!SITE_CONFIG.apiBaseUrl) {
    return {
      status: "requires_integration",
      message:
        "This contact form is validated and ready, but no VahanRide backend endpoint is configured yet (NEXT_PUBLIC_VAHANRIDE_API_BASE_URL).",
    };
  }

  const base = SITE_CONFIG.apiBaseUrl.replace(/\/+$/, "");
  try {
    const response = await fetch(`${base}/public/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: payload.fullName.trim(),
        email: payload.email.trim(),
        phone: payload.phone?.trim() || undefined,
        topic: payload.topic,
        message: payload.message.trim(),
      }),
    });

    if (!response.ok) {
      return {
        status: "error",
        message: "We could not submit your message right now. Please try again later.",
      };
    }

    const data = (await response.json()) as { referenceId?: string; message?: string };
    return {
      status: "submitted",
      message: data.message ?? "Your message has been received by the VahanRide team.",
      referenceId: data.referenceId,
    };
  } catch {
    return {
      status: "error",
      message: "Network error while contacting the VahanRide API. Please try again.",
    };
  }
}
