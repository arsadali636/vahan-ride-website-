import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy (Draft)",
  description:
    "Draft Cancellation & Refund Policy for VahanRide pending official business and legal review before publication.",
  alternates: { canonical: "/cancellation-refund-policy" },
};

export default function CancellationRefundPolicyPage() {
  return (
    <article className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
          <strong>DRAFT DOCUMENT — REQUIRES BUSINESS &amp; LEGAL APPROVAL:</strong>{" "}
          Official cancellation windows, fee rules, and refund timelines have not
          yet been supplied. This draft must be completed and approved by
          VahanRide&apos;s business and legal teams before production launch.
        </div>

        <header className="space-y-3 border-b border-[#E6E8EB] pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
            Legal (Draft)
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#111827]">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="text-sm text-[#606875]">Status: Draft pending legal approval</p>
        </header>

        <div className="space-y-8 text-[#111827] leading-relaxed text-sm sm:text-base">
          <section id="cancellation" className="space-y-2 scroll-mt-24">
            <h2 className="text-xl font-bold text-[#111827]">
              1. Cancellation Policy
            </h2>
            <p>
              [Pending: Official rules governing ride and Load Vehicle booking
              cancellations, grace periods, and any applicable cancellation fees
              inside the VahanRide Customer App.]
            </p>
          </section>

          <section id="refund" className="space-y-2 scroll-mt-24">
            <h2 className="text-xl font-bold text-[#111827]">
              2. Refund Policy
            </h2>
            <p>
              [Pending: Official refund eligibility criteria, supported payment
              modes, and processing timelines once payment workflows are confirmed
              and enabled.]
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
