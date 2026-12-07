"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { VahanRideLogo } from "@/components/ui/VahanRideLogo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-[#E7E9ED] ${
        scrolled ? "shadow-[0_1px_8px_rgba(23,26,31,0.06)]" : ""
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center rounded-md"
          aria-label="VahanRide Home"
        >
          <VahanRideLogo variant="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#2457A6] bg-[#F7F8FA]"
                    : "text-[#626B76] hover:text-[#171A1F] hover:bg-[#F7F8FA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/#download-app"
            className="inline-flex items-center justify-center rounded-lg bg-[#142B45] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2457A6] min-h-[42px] whitespace-nowrap"
          >
            Download App
          </Link>
        </div>

        {/* Mobile / Tablet Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-[#171A1F] hover:bg-[#F7F8FA] min-h-[44px] min-w-[44px]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#E7E9ED] bg-white px-4 pb-6 pt-3"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center rounded-lg px-3.5 py-3 text-base font-medium min-h-[48px] ${
                    isActive
                      ? "bg-[#F7F8FA] text-[#2457A6]"
                      : "text-[#171A1F] hover:bg-[#F7F8FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#E7E9ED]">
              <Link
                href="/#download-app"
                className="flex w-full items-center justify-center rounded-lg bg-[#142B45] px-4 py-3 text-base font-semibold text-white hover:bg-[#2457A6] min-h-[48px]"
              >
                Download App
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
