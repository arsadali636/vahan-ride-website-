export type VehicleId = "e-rickshaw" | "auto" | "car" | "load-vehicle";

export type VehicleCategorySlug = "erickshaw" | "auto" | "car" | "load";

export type VehicleBodyStyle =
  | "hatchback"
  | "sedan"
  | "mpv"
  | "compact-suv"
  | "auto-standard"
  | "auto-cng"
  | "auto-ev"
  | "erickshaw-open"
  | "erickshaw-canopy"
  | "erickshaw-extended"
  | "mini-truck"
  | "pickup-cargo"
  | "cargo-3w"
  | "cargo-ev";

export interface VehicleCategoryMeta {
  slug: VehicleCategorySlug;
  name: string;
  singularName: string;
  shortDescription: string;
  useCase: string;
  heroImageUrl: string;
}

export interface VehicleSpecification {
  label: string;
  value: string;
}

export interface VehicleCatalogueItem {
  id: string;
  brand: string;
  model: string;
  /** Display name e.g. "Maruti Suzuki Swift" or "CNG Auto Rickshaw" */
  displayName: string;
  category: VehicleCategorySlug;
  bodyStyle: VehicleBodyStyle;
  /** Real studio photo URL if available; null renders body-style placeholder */
  image: string | null;
  galleryImages: string[];
  passengerCapacity: string;
  luggageCapacity?: string | null;
  fuelType: string;
  transmission: string;
  description: string;
  useCase: string;
  specifications: VehicleSpecification[];
  /** True when this is a representative catalogue example rather than live fleet inventory */
  isCatalogueExample: boolean;
  availabilityStatus: "catalogue_example" | "available" | "unavailable";
  fareDisplay?: string | null;
}

export interface FareInfo {
  category: VehicleCategorySlug;
  currency: "INR";
  estimatedDisplay: string | null;
  status: "unconfigured" | "confirmed";
  note: string;
}

export interface PublicBusinessInfo {
  brandName: string;
  tagline: string;
  supportEmail: string | null;
  supportPhone: string | null;
  whatsappUrl: string | null;
  officeAddress: string | null;
  socialLinks: {
    instagram: string | null;
    facebook: string | null;
    linkedin: string | null;
    youtube: string | null;
  };
}

export interface CustomerAppConfig {
  googlePlayUrl: string | null;
  appStoreUrl: string | null;
  isListingLive: boolean;
  availabilityMessage: string;
}

export interface AppScreenSlot {
  id:
    | "home"
    | "vehicle-selection"
    | "pickup-destination"
    | "booking-details"
    | "fare-details"
    | "booking-confirmation";
  label: string;
  shortLabel: string;
  description: string;
  screenshotUrl: string | null;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  requiresBusinessConfirmation?: boolean;
  confirmationNote?: string;
}

export interface ContactFormPayload {
  fullName: string;
  email: string;
  phone?: string;
  topic: "general" | "ride-support" | "carpool" | "courier" | "load-vehicle" | "partnership" | "other";
  message: string;
  website?: string;
}

export interface ContactSubmissionResult {
  status: "submitted" | "requires_integration" | "error";
  message: string;
  referenceId?: string;
}

/* ============================================================================
 * SERVICE 02: CARPOOLING / RIDE SHARING
 * ============================================================================ */

export interface CarpoolSearchQuery {
  leavingFrom: string;
  goingTo: string;
  travelDate: string;
  seats: number;
}

export interface CarpoolRideListing {
  id: string;
  departureTime: string;
  startingLocation: string;
  destination: string;
  availableSeats: number;
  vehicleInfo: string;
  rideProviderName: string;
  contributionPerSeat?: string | null;
  isDemoData?: boolean;
}

export interface CarpoolSearchResult {
  status: "success" | "requires_integration" | "error";
  message: string;
  rides: CarpoolRideListing[];
}

export interface CarpoolOfferPayload {
  startingLocation: string;
  destination: string;
  travelDate: string;
  departureTime: string;
  availableSeats: number;
  suggestedContribution?: string;
  vehicleInfo: string;
}

export interface CarpoolOfferResult {
  status: "published" | "requires_integration" | "error";
  message: string;
  offerId?: string;
}

/* ============================================================================
 * SERVICE 03: COURIER / PARCEL DELIVERY
 * ============================================================================ */

export type CourierCategoryId =
  | "local-parcel"
  | "intercity-parcel"
  | "document-delivery"
  | "small-package"
  | "goods-transportation";

export interface CourierServiceCategory {
  id: CourierCategoryId;
  name: string;
  description: string;
  statusLabel: "Planned Service" | "Configurable Offering";
}

export interface CourierBookingPayload {
  senderName: string;
  senderPhone: string;
  pickupAddress: string;
  pickupLocation: string;
  receiverName: string;
  receiverPhone: string;
  destinationAddress: string;
  destinationLocation: string;
  packageType: CourierCategoryId;
  packageWeight: string;
  packageDimensions?: string;
  packageDescription: string;
  pickupDate: string;
  specialInstructions?: string;
}

export interface CourierBookingResult {
  status: "created" | "requires_integration" | "error";
  message: string;
  trackingReference?: string;
}

export interface ParcelTrackingSummary {
  trackingReference: string;
  status: "demo" | "confirmed" | "requires_integration";
  deliveryStatusLabel: string;
  estimatedDelivery: string;
  senderName: string;
  receiverName: string;
  pickupLocation: string;
  destinationLocation: string;
  parcelSummary: string;
  isDemonstration: boolean;
}
