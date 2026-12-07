import type { Metadata } from "next";
import Link from "next/link";
import { FAQ_ITEMS } from "@/data/faqs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about VahanRide, confirmed vehicle categories, the Customer App, and support.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-[#142B45] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Help &amp; Answers
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-white/80">
            Answers based on confirmed VahanRide platform details. Items marked
            for review will be updated once finalized by the business team.
          </p>
        </div>
      </section>

      <FaqAccordion items={FAQ_ITEMS} heading="All Questions" />

      <section className="pb-16 text-center px-4">
        <p className="text-sm text-[#606875]">
          Need more help?{" "}
          <Link href="/contact" className="font-semibold text-[#2457A6] hover:underline">
            Contact our team
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
