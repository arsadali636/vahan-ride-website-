import type { CourierServiceCategory } from "@/types/vahanride";

export const CORE_PLATFORM_SERVICES = [
  {
    id: "ride-booking",
    number: "01",
    label: "Ride Booking",
    title: "Book a Ride",
    description: "Choose from multiple vehicle options for your everyday journeys.",
    ctaLabel: "Explore Rides",
    href: "/vehicles",
    imageUrl: "/images/vehicles/auto.jpg",
    imageAlt: "Indian Auto Rickshaw and passenger ride options",
  },
  {
    id: "carpooling",
    number: "02",
    label: "Carpooling",
    title: "Share a Ride",
    description:
      "Connect with people travelling in the same direction and explore shared journeys.",
    ctaLabel: "Explore Carpooling",
    href: "/carpool",
    imageUrl: "/images/vehicles/car.jpg",
    imageAlt: "Indian passenger sedan for shared carpooling journeys",
  },
  {
    id: "courier",
    number: "03",
    label: "Courier",
    title: "Send a Parcel",
    description:
      "Explore convenient transportation options for your packages and goods.",
    ctaLabel: "Explore Courier",
    href: "/courier",
    imageUrl: "/images/vehicles/load-vehicle.jpg",
    imageAlt: "Indian commercial vehicle for parcel and goods transportation",
  },
] as const;

export const COURIER_SERVICE_CATEGORIES: CourierServiceCategory[] = [
  {
    id: "local-parcel",
    name: "Local Parcel Delivery",
    description: "Same-city pickup and drop-off for everyday packages and parcels.",
    statusLabel: "Planned Service",
  },
  {
    id: "intercity-parcel",
    name: "Intercity Parcel Delivery",
    description: "Longer-distance parcel transportation across connected routes.",
    statusLabel: "Planned Service",
  },
  {
    id: "document-delivery",
    name: "Document Delivery",
    description: "Dedicated handling for important papers and business documents.",
    statusLabel: "Planned Service",
  },
  {
    id: "small-package",
    name: "Small Package Delivery",
    description: "Convenient point-to-point transport for compact boxes and items.",
    statusLabel: "Configurable Offering",
  },
  {
    id: "goods-transportation",
    name: "Goods Transportation",
    description: "Commercial cargo movement supported via our Load Vehicle category.",
    statusLabel: "Configurable Offering",
  },
];
