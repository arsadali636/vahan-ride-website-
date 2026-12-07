import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import {
  VEHICLE_CATALOGUE,
  getCategoryMeta,
  getVehicleByIdFromCatalogue,
} from "@/data/vehicles";
import { VehicleVisual } from "@/components/vehicles/VehicleVisual";

interface VehicleDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return VEHICLE_CATALOGUE.map((v) => ({ id: v.id }));
}

export async function generateMetadata({
  params,
}: VehicleDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const vehicle = getVehicleByIdFromCatalogue(id);
  if (!vehicle) {
    return { title: "Vehicle Not Found" };
  }
  return {
    title: `${vehicle.displayName} — Vehicle Catalogue`,
    description: vehicle.description,
    alternates: { canonical: `/vehicles/${vehicle.id}` },
  };
}

export default async function VehicleDetailPage({
  params,
}: VehicleDetailPageProps) {
  const { id } = await params;
  const vehicle = getVehicleByIdFromCatalogue(id);

  if (!vehicle) {
    notFound();
  }

  const categoryMeta = getCategoryMeta(vehicle.category);
  const related = VEHICLE_CATALOGUE.filter(
    (v) => v.category === vehicle.category && v.id !== vehicle.id
  ).slice(0, 3);

  return (
    <div className="bg-[#F7F8FA] min-h-screen py-10 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Back Breadcrumb */}
        <div>
          <Link
            href={`/vehicles?category=${vehicle.category}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2457A6] hover:text-[#142B45]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to {categoryMeta.name}</span>
          </Link>
        </div>

        {/* Main Vehicle Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-xl border border-[#E7E9ED] bg-white p-6 sm:p-10 items-start">
          <div className="lg:col-span-6">
            <VehicleVisual
              vehicle={vehicle}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-lg border border-[#E7E9ED]"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#2457A6]">
                {categoryMeta.name}
              </span>
              <span className="rounded bg-[#F7F8FA] border border-[#E7E9ED] px-2.5 py-1 text-xs font-medium text-[#626B76]">
                Catalogue Example
              </span>
            </div>

            <div>
              <p className="text-sm font-medium text-[#626B76]">
                {vehicle.brand}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#171A1F]">
                {vehicle.model}
              </h1>
            </div>

            <p className="text-base text-[#171A1F] leading-relaxed">
              {vehicle.description}
            </p>
            <p className="text-sm text-[#626B76] leading-relaxed">
              <strong className="text-[#171A1F]">Typical Use Case:</strong>{" "}
              {vehicle.useCase}
            </p>

            {/* Full Specifications Table */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-[#E7E9ED] py-5 text-sm">
              <div>
                <dt className="text-xs text-[#626B76]">Passenger Capacity</dt>
                <dd className="font-semibold text-[#171A1F] mt-0.5">
                  {vehicle.passengerCapacity}
                </dd>
              </div>
              {vehicle.luggageCapacity && (
                <div>
                  <dt className="text-xs text-[#626B76]">
                    Luggage / Cargo Space
                  </dt>
                  <dd className="font-semibold text-[#171A1F] mt-0.5">
                    {vehicle.luggageCapacity}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-[#626B76]">Fuel Type</dt>
                <dd className="font-semibold text-[#171A1F] mt-0.5">
                  {vehicle.fuelType}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#626B76]">Transmission</dt>
                <dd className="font-semibold text-[#171A1F] mt-0.5">
                  {vehicle.transmission}
                </dd>
              </div>
              {vehicle.specifications.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-xs text-[#626B76]">{spec.label}</dt>
                  <dd className="font-semibold text-[#171A1F] mt-0.5">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rounded-lg border border-[#E7E9ED] bg-[#F7F8FA] p-4 text-xs text-[#626B76] flex items-start gap-2.5">
              <Info
                className="h-4 w-4 text-[#2457A6] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                Representative catalogue model. Actual vehicle availability and
                fare estimates are provided inside the VahanRide Customer App
                once connected to live fleet operations.
              </p>
            </div>

            <Link
              href="/#download-app"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2457A6] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1b4382] min-h-[48px]"
            >
              <span>Book via VahanRide Customer App</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Related Models in Same Category */}
        {related.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-[#171A1F]">
              More in {categoryMeta.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/vehicles/${item.id}`}
                  className="rounded-xl border border-[#E7E9ED] bg-white overflow-hidden hover:shadow-md transition-shadow"
                >
                  <VehicleVisual vehicle={item} />
                  <div className="p-4">
                    <p className="text-xs text-[#626B76]">{item.brand}</p>
                    <p className="text-base font-bold text-[#171A1F]">
                      {item.model}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
