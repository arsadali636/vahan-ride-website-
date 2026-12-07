"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  ArrowRight,
  Users,
  Fuel,
  Settings2,
  AlertCircle,
  Info,
  X,
} from "lucide-react";
import type {
  VehicleCatalogueItem,
  VehicleCategorySlug,
} from "@/types/vahanride";
import {
  VEHICLE_CATEGORIES,
  getCategoryMeta,
  resolveCategoryParam,
} from "@/data/vehicles";
import { VehicleVisual } from "@/components/vehicles/VehicleVisual";

interface VehiclesExplorerProps {
  catalogue: VehicleCatalogueItem[];
}

export function VehiclesExplorer({ catalogue }: VehiclesExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category");

  const { category: activeCategory, isInvalidParam } =
    resolveCategoryParam(rawCategory);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"default" | "az" | "za">("default");
  const [modalVehicle, setModalVehicle] = useState<VehicleCatalogueItem | null>(
    null
  );

  // Calculate category counts directly from the catalogue dataset
  const counts = useMemo(() => {
    return {
      all: catalogue.length,
      car: catalogue.filter((v) => v.category === "car").length,
      auto: catalogue.filter((v) => v.category === "auto").length,
      erickshaw: catalogue.filter((v) => v.category === "erickshaw").length,
      load: catalogue.filter((v) => v.category === "load").length,
    };
  }, [catalogue]);

  // Filter strictly by category, then search, then sort
  const filteredVehicles = useMemo(() => {
    let list =
      activeCategory === "all"
        ? catalogue
        : catalogue.filter((v) => v.category === activeCategory);

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (v) =>
          v.displayName.toLowerCase().includes(q) ||
          v.brand.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q) ||
          v.fuelType.toLowerCase().includes(q) ||
          v.description.toLowerCase().includes(q)
      );
    }

    if (sortOrder === "az") {
      list = [...list].sort((a, b) =>
        a.displayName.localeCompare(b.displayName)
      );
    } else if (sortOrder === "za") {
      list = [...list].sort((a, b) =>
        b.displayName.localeCompare(a.displayName)
      );
    }

    return list;
  }, [catalogue, activeCategory, searchQuery, sortOrder]);

  function handleSelectCategory(slug: VehicleCategorySlug | "all") {
    if (slug === "all") {
      router.push("/vehicles", { scroll: false });
    } else {
      router.push(`/vehicles?category=${slug}`, { scroll: false });
    }
  }

  const activeCategoryMeta =
    activeCategory === "all" ? null : getCategoryMeta(activeCategory);

  return (
    <div className="space-y-8">
      {/* Invalid Category Fallback Banner */}
      {isInvalidParam && (
        <div
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="h-5 w-5 text-amber-700 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p>
              Unknown vehicle category{" "}
              <code className="font-mono font-semibold">{rawCategory}</code>.
              Showing all {counts.all} catalogue vehicles instead.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleSelectCategory("all")}
            className="rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100 shrink-0"
          >
            Reset Filter
          </button>
        </div>
      )}

      {/* Catalogue Example Notice */}
      <div className="rounded-xl border border-[#E7E9ED] bg-white p-4 text-xs text-[#626B76] flex items-start gap-2.5">
        <Info
          className="h-4 w-4 text-[#2457A6] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p>
          <strong className="text-[#171A1F]">Catalogue Examples:</strong>{" "}
          The models below represent VahanRide&apos;s vehicle catalogue across
          Cars, Auto Rickshaws, E-Rickshaws, and Load Vehicles. Live fleet
          availability and fare details depend on city rollout and backend
          integration inside the Customer App.
        </p>
      </div>

      {/* Category Navigation Bar with Live Counts */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E7E9ED] pb-6">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Vehicle categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => handleSelectCategory("all")}
            className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors min-h-[44px] ${
              activeCategory === "all"
                ? "border-[#142B45] bg-[#142B45] text-white"
                : "border-[#E7E9ED] bg-white text-[#171A1F] hover:bg-[#F7F8FA]"
            }`}
          >
            All Vehicles ({counts.all})
          </button>

          {VEHICLE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectCategory(cat.slug)}
                className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors min-h-[44px] ${
                  active
                    ? "border-[#142B45] bg-[#142B45] text-white"
                    : "border-[#E7E9ED] bg-white text-[#171A1F] hover:bg-[#F7F8FA]"
                }`}
              >
                {cat.name} ({counts[cat.slug]})
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search
              className="h-4 w-4 text-[#626B76] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brand, model, fuel..."
              aria-label="Search vehicles"
              className="w-full rounded-lg border border-[#E7E9ED] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#171A1F] min-h-[44px] focus:border-[#2457A6] focus:outline-none"
            />
          </div>

          <select
            value={sortOrder}
            onChange={(e) =>
              setSortOrder(e.target.value as "default" | "az" | "za")
            }
            aria-label="Sort vehicles"
            className="rounded-lg border border-[#E7E9ED] bg-white px-3.5 py-2.5 text-sm text-[#171A1F] min-h-[44px] focus:border-[#2457A6] focus:outline-none"
          >
            <option value="default">Sort: Featured</option>
            <option value="az">Name: A to Z</option>
            <option value="za">Name: Z to A</option>
          </select>
        </div>
      </div>

      {/* Active Category Header */}
      {activeCategoryMeta && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-[#171A1F]">
              {activeCategoryMeta.name}
            </h2>
            <p className="text-sm text-[#626B76]">
              {activeCategoryMeta.shortDescription} {activeCategoryMeta.useCase}
            </p>
          </div>
          <p className="text-xs font-semibold text-[#626B76]">
            Showing {filteredVehicles.length} of {counts[activeCategoryMeta.slug]}{" "}
            models
          </p>
        </div>
      )}

      {/* Vehicle Catalogue Grid */}
      {filteredVehicles.length === 0 ? (
        <div className="rounded-xl border border-[#E7E9ED] bg-white p-12 text-center space-y-3">
          <p className="text-base font-semibold text-[#171A1F]">
            No vehicles match &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="text-sm text-[#626B76]">
            Try clearing your search term or switching vehicle categories.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="rounded-lg bg-[#2457A6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1b4382]"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => {
            const catMeta = getCategoryMeta(vehicle.category);
            return (
              <article
                key={vehicle.id}
                className="group flex flex-col justify-between rounded-xl border border-[#E7E9ED] bg-white overflow-hidden transition-shadow duration-200 hover:shadow-[0_8px_24px_-4px_rgba(23,26,31,0.08)]"
              >
                <div>
                  <VehicleVisual vehicle={vehicle} />

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2457A6]">
                        {catMeta.singularName}
                      </span>
                      <span className="rounded bg-[#F7F8FA] border border-[#E7E9ED] px-2 py-0.5 text-[10px] font-medium text-[#626B76]">
                        Catalogue Example
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-[#626B76]">
                        {vehicle.brand}
                      </p>
                      <h3 className="text-xl font-bold text-[#171A1F]">
                        {vehicle.model}
                      </h3>
                    </div>

                    <p className="text-sm text-[#626B76] leading-relaxed line-clamp-2">
                      {vehicle.description}
                    </p>

                    <div className="pt-2 space-y-1.5 text-xs text-[#171A1F]">
                      <div className="flex items-center gap-2">
                        <Users
                          className="h-3.5 w-3.5 text-[#626B76] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{vehicle.passengerCapacity}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Fuel
                          className="h-3.5 w-3.5 text-[#626B76] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{vehicle.fuelType}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Settings2
                          className="h-3.5 w-3.5 text-[#626B76] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{vehicle.transmission}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-[#E7E9ED] flex items-center justify-between gap-3">
                  <Link
                    href={`/vehicles/${vehicle.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A6] hover:text-[#142B45]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setModalVehicle(vehicle)}
                    className="text-xs font-semibold text-[#626B76] hover:text-[#171A1F]"
                  >
                    Quick Specs
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick Specs Modal */}
      {modalVehicle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-vehicle-title"
          onClick={() => setModalVehicle(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl bg-white border border-[#E7E9ED] overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7E9ED]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2457A6]">
                  {getCategoryMeta(modalVehicle.category).singularName}
                </p>
                <h3
                  id="modal-vehicle-title"
                  className="text-xl font-bold text-[#171A1F]"
                >
                  {modalVehicle.displayName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalVehicle(null)}
                aria-label="Close modal"
                className="rounded-lg p-2 text-[#626B76] hover:bg-[#F7F8FA]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <VehicleVisual vehicle={modalVehicle} />

            <div className="p-6 space-y-4">
              <p className="text-sm text-[#626B76] leading-relaxed">
                {modalVehicle.description}
              </p>

              <dl className="grid grid-cols-2 gap-3 text-xs border-t border-[#E7E9ED] pt-4">
                {modalVehicle.specifications.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-[#626B76]">{spec.label}</dt>
                    <dd className="font-semibold text-[#171A1F] mt-0.5">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="pt-2 flex items-center justify-between gap-3">
                <Link
                  href={`/vehicles/${modalVehicle.id}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2457A6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1b4382]"
                >
                  <span>Full Vehicle Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setModalVehicle(null)}
                  className="rounded-lg border border-[#E7E9ED] px-4 py-2.5 text-sm font-semibold text-[#171A1F] hover:bg-[#F7F8FA]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
