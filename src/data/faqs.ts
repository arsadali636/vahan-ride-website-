import type { FaqItem } from "@/types/vahanride";

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-vahanride",
    question: "What is VahanRide?",
    answer:
      "VahanRide is an Indian mobility and local transportation platform built around the vision 'Apne Shehar Ki Apni Ride.' It brings everyday passenger rides and goods transportation together in one Customer App experience.",
  },
  {
    id: "vehicle-categories",
    question: "Which vehicle categories are available?",
    answer:
      "VahanRide's confirmed vehicle categories are E-Rickshaw, Auto, Car, and Load Vehicle. Availability in specific cities or areas is subject to active platform rollout.",
  },
  {
    id: "how-to-use",
    question: "How can I use VahanRide?",
    answer:
      "Customers use the VahanRide Customer App to choose an available vehicle category, enter pickup and destination details, review available booking information, and confirm the ride through the supported app workflow.",
    requiresBusinessConfirmation: true,
    confirmationNote: "Exact step-by-step in-app workflow is subject to final product confirmation.",
  },
  {
    id: "download-app",
    question: "How do I download the Customer App?",
    answer:
      "Official Google Play and Apple App Store links will be active on this website as soon as the store listings are published and configured.",
    requiresBusinessConfirmation: true,
    confirmationNote: "Official store listing URLs pending business configuration.",
  },
  {
    id: "fare-calculation",
    question: "How is the fare calculated?",
    answer:
      "Fare details are displayed within the VahanRide Customer App during booking review. Detailed fare structure and pricing policies are not published on this website until confirmed by the VahanRide operations team.",
    requiresBusinessConfirmation: true,
    confirmationNote: "Fare calculation rules pending business confirmation.",
  },
  {
    id: "book-load-vehicle",
    question: "Can I book a Load Vehicle?",
    answer:
      "Yes, Load Vehicle is one of VahanRide's four confirmed vehicle categories for transportation of goods and cargo. Specific capacity limits and service terms are subject to confirmation inside the Customer App.",
  },
  {
    id: "contact-support",
    question: "How can I contact customer support?",
    answer:
      "You can reach out using the Contact Us page on this website. Official customer support email, phone, and WhatsApp channels will be published once confirmed and connected.",
    requiresBusinessConfirmation: true,
    confirmationNote: "Official support channels pending business confirmation.",
  },
];
