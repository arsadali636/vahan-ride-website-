import React from "react";
import Link from "next/link";
import { SITE_CONFIG, getPublicBusinessInfo } from "@/config/site";
import { VahanRideLogo } from "@/components/ui/VahanRideLogo";

export function Footer() {
  const businessInfo = getPublicBusinessInfo();
  const socialEntries = [
    { label: "Instagram", href: businessInfo.socialLinks.instagram },
    { label: "Facebook", href: businessInfo.socialLinks.facebook },
    { label: "LinkedIn", href: businessInfo.socialLinks.linkedin },
    { label: "YouTube", href: businessInfo.socialLinks.youtube },
  ];
  const hasAnySocial = socialEntries.some((s) => Boolean(s.href));

  return (
    <footer className="bg-[#142B45] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <VahanRideLogo variant="light" showTagline />
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              An Indian multi-service mobility platform bringing together Ride
              Booking, Carpooling, and Courier &amp; Parcel Delivery under one
              unified experience.
            </p>
            {businessInfo.supportEmail || businessInfo.supportPhone ? (
              <div className="text-sm text-white/80 space-y-1 pt-1">
                {businessInfo.supportEmail && (
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${businessInfo.supportEmail}`}
                      className="text-white underline underline-offset-4"
                    >
                      {businessInfo.supportEmail}
                    </a>
                  </p>
                )}
                {businessInfo.supportPhone && <p>Phone: {businessInfo.supportPhone}</p>}
              </div>
            ) : (
              <p className="text-xs text-white/50 pt-1">
                Official support contact details will be published once confirmed.
              </p>
            )}
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/55">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SITE_CONFIG.footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/55">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SITE_CONFIG.footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/55">
                Legal
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {SITE_CONFIG.footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/55">
                Social
              </h3>
              {hasAnySocial ? (
                <ul className="mt-3 space-y-2.5 text-sm">
                  {socialEntries.map((item) =>
                    item.href ? (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/80 hover:text-white transition-colors"
                        >
                          {item.label}
                        </a>
                      </li>
                    ) : null
                  )}
                </ul>
              ) : (
                <p className="mt-3 text-xs text-white/50 leading-relaxed">
                  Official social channels will be linked once verified.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}.{" "}
            {SITE_CONFIG.tagline}
          </p>
          <p>Ride Booking · Carpooling · Courier</p>
        </div>
      </div>
    </footer>
  );
}
