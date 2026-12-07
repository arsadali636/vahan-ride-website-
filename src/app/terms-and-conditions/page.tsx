import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions (Draft)",
  description:
    "Draft Terms & Conditions for VahanRide pending official business and legal review before publication.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <article className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
          <strong>DRAFT DOCUMENT — REQUIRES BUSINESS &amp; LEGAL APPROVAL:</strong>{" "}
          Official Terms &amp; Conditions text has not yet been supplied. This
          draft must be reviewed and approved by VahanRide&apos;s legal team before
          production launch.
        </div>

        <header className="space-y-3 border-b border-[#E6E8EB] pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
            Legal (Draft)
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#111827]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#606875]">Status: Draft pending legal approval</p>
        </header>

        <div className="space-y-6 text-[#111827] leading-relaxed text-sm sm:text-base">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#111827]">1. Scope</h2>
            <p>
              These draft terms govern access to the VahanRide public website and
              describe the intended terms for using the VahanRide Customer App.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#111827]">
              2. Vehicle Categories
            </h2>
            <p>
              VahanRide lists E-Rickshaw, Auto, Car, and Load Vehicle as its
              vehicle categories. Availability, pricing, and service terms are
              governed by the active Customer App workflow and applicable city
              rollouts.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#111827]">
              3. Governing Law &amp; Entity Details
            </h2>
            <p>
              [Pending: Official legal entity name, jurisdiction, and dispute
              resolution clauses to be inserted upon legal review.]
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
