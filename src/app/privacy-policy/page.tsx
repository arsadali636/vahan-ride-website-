import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
  description:
    "Draft Privacy Policy for VahanRide pending official business and legal review before publication.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
          <strong>DRAFT DOCUMENT — REQUIRES BUSINESS &amp; LEGAL APPROVAL:</strong>{" "}
          Official VahanRide legal policy text has not yet been supplied. This
          draft structure must be reviewed, completed with official entity and
          grievance officer details, and approved by legal counsel prior to
          production launch.
        </div>

        <header className="space-y-3 border-b border-[#E6E8EB] pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
            Legal (Draft)
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#111827]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#606875]">Status: Draft pending legal approval</p>
        </header>

        <div className="space-y-6 text-[#111827] leading-relaxed text-sm sm:text-base">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#111827]">1. Overview</h2>
            <p>
              This draft outlines how VahanRide intends to handle information
              collected through its public website and Customer App, subject to
              applicable Indian data protection laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#111827]">
              2. Information Collected
            </h2>
            <p>
              When you submit an inquiry on this website (such as your name,
              email address, optional phone number, and message), that
              information is used solely to respond to your request once the
              backend contact endpoint is connected.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#111827]">
              3. Customer App Data Practices
            </h2>
            <p>
              Data practices specific to the VahanRide Customer App (including
              location permissions, booking history, and account details) will be
              documented here upon legal sign-off.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#111827]">
              4. Grievance &amp; Contact Details
            </h2>
            <p>
              [Pending: Official registered company name, address, and Grievance
              Officer contact email to be inserted prior to publication.]
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
