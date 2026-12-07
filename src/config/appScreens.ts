import type { AppScreenSlot } from "@/types/vahanride";

/**
 * Customer App screenshot slots.
 * All slots are marked as placeholders until official VahanRide Customer App
 * screenshots are supplied and placed under `public/images/app/`.
 */
export const CUSTOMER_APP_SCREEN_SLOTS: AppScreenSlot[] = [
  {
    id: "home",
    label: "Customer Home Screen",
    shortLabel: "Home",
    description: "Entry view for starting a local ride or goods transportation request.",
    screenshotUrl: null,
    isPlaceholder: true,
  },
  {
    id: "vehicle-selection",
    label: "Vehicle Selection Screen",
    shortLabel: "Vehicles",
    description: "Choose between E-Rickshaw, Auto, Car, and Load Vehicle categories.",
    screenshotUrl: null,
    isPlaceholder: true,
  },
  {
    id: "pickup-destination",
    label: "Pickup & Destination Screen",
    shortLabel: "Route",
    description: "Enter pickup and drop-off locations for your local journey.",
    screenshotUrl: null,
    isPlaceholder: true,
  },
  {
    id: "booking-details",
    label: "Booking Details",
    shortLabel: "Details",
    description: "Review trip and vehicle category details before confirming.",
    screenshotUrl: null,
    isPlaceholder: true,
  },
  {
    id: "fare-details",
    label: "Fare Details",
    shortLabel: "Fare",
    description: "View fare information presented within the Customer App.",
    screenshotUrl: null,
    isPlaceholder: true,
  },
  {
    id: "booking-confirmation",
    label: "Booking Confirmation",
    shortLabel: "Confirm",
    description: "Confirm the ride using the supported Customer App workflow.",
    screenshotUrl: null,
    isPlaceholder: true,
  },
];
