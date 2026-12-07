import type { Metadata } from "next";
import { CourierBookingForm } from "@/components/courier/CourierBookingForm";

export const metadata: Metadata = {
  title: "Book a Parcel — Courier",
  description:
    "Create a parcel delivery request on VahanRide with sender, pickup, receiver, delivery, and package details.",
  alternates: { canonical: "/courier/book" },
};

export default function CourierBookPage() {
  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-[#142B45] text-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Courier &amp; Parcel Delivery
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">Book a Parcel</h1>
          <p className="text-sm sm:text-base text-white/80">
            Enter sender, pickup, receiver, destination, and parcel details
            below.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <CourierBookingForm />
        </div>
      </section>
    </div>
  );
}
