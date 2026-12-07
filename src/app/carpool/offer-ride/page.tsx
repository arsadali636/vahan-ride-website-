import type { Metadata } from "next";
import Link from "next/link";
import { CarpoolOfferForm } from "@/components/carpool/CarpoolOfferForm";

export const metadata: Metadata = {
  title: "Offer a Ride — Carpooling",
  description:
    "Propose a shared carpooling journey with available seats on VahanRide.",
  alternates: { canonical: "/carpool/offer-ride" },
};

export default function OfferRidePage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-[#142B45] text-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Carpooling · Ride Provider
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">Offer a Ride</h1>
          <p className="text-sm sm:text-base text-white/80">
            Share available seats on your upcoming journey.{" "}
            <Link href="/carpool/find-ride" className="underline underline-offset-4">
              Looking for a ride instead?
            </Link>
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <CarpoolOfferForm />
        </div>
      </section>
    </div>
  );
}
