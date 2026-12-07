import React from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import type { FaqItem } from "@/types/vahanride";

interface FaqAccordionProps {
  items: FaqItem[];
  showViewAllLink?: boolean;
  heading?: string;
}

export function FaqAccordion({
  items,
  showViewAllLink = false,
  heading = "Frequently Asked Questions",
}: FaqAccordionProps) {
  return (
    <section
      aria-labelledby="faq-section-heading"
      className="py-20 lg:py-24 bg-white border-t border-[#E6E8EB]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
              FAQs
            </p>
            <h2
              id="faq-section-heading"
              className="text-3xl sm:text-4xl font-bold text-[#111827]"
            >
              {heading}
            </h2>
          </div>
          {showViewAllLink && (
            <Link
              href="/faqs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A6] hover:text-[#142B45]"
            >
              <span>View all FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="vr-accordion divide-y divide-[#E6E8EB] border-t border-b border-[#E6E8EB]">
          {items.map((item) => (
            <details key={item.id} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#111827] hover:text-[#2457A6] transition-colors min-h-[56px]">
                <span className="flex items-center gap-3.5">
                  <ChevronDown
                    className="vr-chevron h-4 w-4 shrink-0 text-[#606875]"
                    aria-hidden="true"
                  />
                  <span>{item.question}</span>
                </span>
                {item.requiresBusinessConfirmation && (
                  <span className="hidden sm:inline-flex shrink-0 rounded-md bg-[#F6F7F8] border border-[#E6E8EB] px-2.5 py-0.5 text-[11px] font-medium text-[#606875]">
                    Pending Confirmation
                  </span>
                )}
              </summary>
              <div className="pb-5 pl-7.5 text-sm sm:text-base text-[#606875] leading-relaxed space-y-2">
                <p>{item.answer}</p>
                {item.requiresBusinessConfirmation && item.confirmationNote && (
                  <p className="text-xs font-medium text-[#2457A6]">
                    Review Note: {item.confirmationNote}
                  </p>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
