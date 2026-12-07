import type { Metadata } from "next";
import { MessageCircle, Mail, Phone, Info } from "lucide-react";
import { getPublicBusinessInfo } from "@/config/site";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact the VahanRide team for customer inquiries, local transportation questions, or Load Vehicle information.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const businessInfo = getPublicBusinessInfo();

  return (
    <div className="bg-[#F6F7F8] min-h-screen">
      <section className="bg-[#142B45] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Contact Us
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Get in Touch with VahanRide
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-white/80">
            Have a question about VahanRide, our vehicle categories, or the
            Customer App? Send us a message below.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#E6E8EB] bg-white p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-bold text-[#111827]">
                Official Support Channels
              </h2>

              <div className="space-y-4 text-sm text-[#606875]">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#2457A6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#111827]">Email Support</p>
                    <p>
                      {businessInfo.supportEmail ??
                        "Official support email pending business confirmation."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#2457A6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#111827]">Phone Support</p>
                    <p>
                      {businessInfo.supportPhone ??
                        "Official support phone number pending business confirmation."}
                    </p>
                  </div>
                </div>
              </div>

              {businessInfo.whatsappUrl ? (
                <a
                  href={businessInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#142B45] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#2457A6] min-h-[48px]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : (
                <div className="rounded-lg border border-[#E6E8EB] bg-[#F6F7F8] p-4 text-xs text-[#606875] flex items-start gap-2.5">
                  <Info className="h-4 w-4 text-[#2457A6] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    WhatsApp support CTA will appear automatically once{" "}
                    <code className="font-mono">NEXT_PUBLIC_WHATSAPP_URL</code> is
                    configured with an official number.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
