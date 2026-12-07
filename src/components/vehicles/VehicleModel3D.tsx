"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play } from "lucide-react";
import type { VehicleId } from "@/types/vahanride";
import { buildVehicleById } from "@/lib/three/indianVehicles";
import { VehicleIllustrationSVG } from "@/components/vehicles/VehicleIllustrationSVG";

interface VehicleModel3DProps {
  vehicleId: VehicleId;
  vehicleName: string;
}

export function VehicleModel3D({ vehicleId, vehicleName }: VehicleModel3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const isPausedRef = useRef(false);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIsPaused(true);
      isPausedRef.current = true;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 260;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(3.6, 2.2, 4.4);
    camera.lookAt(0, 0.6, 0);

    const ambient = new THREE.AmbientLight(0xe4effc, 1.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x28b9e8, 0.9);
    fillLight.position.set(-5, 3, -4);
    scene.add(fillLight);

    // Pedestal ring
    const ringGeo = new THREE.RingGeometry(1.75, 1.82, 48);
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({
        color: 0x2475d5,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
      })
    );
    ring.position.y = 0.01;
    scene.add(ring);

    const vehicle = buildVehicleById(vehicleId);
    vehicle.rotation.y = Math.PI * 0.22;
    scene.add(vehicle);

    let dragging = false;
    let lastX = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      vehicle.rotation.y += dx * 0.012;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 260;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && !dragging) {
        vehicle.rotation.y += dt * 0.45;
      }

      renderer.render(scene, camera);
    };
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.dispose();
    };
  }, [vehicleId]);

  if (webglFailed) {
    return (
      <div className="flex h-[240px] w-full items-center justify-center rounded-2xl bg-[#F5F8FC] p-4">
        <VehicleIllustrationSVG vehicleId={vehicleId} className="max-h-[180px] w-auto" />
      </div>
    );
  }

  return (
    <div className="relative h-[250px] sm:h-[280px] w-full rounded-2xl bg-gradient-to-b from-[#F5F8FC] to-white border border-[#DCE5F0]">
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        role="img"
        aria-label={`Interactive 3D model of VahanRide ${vehicleName}. Drag to rotate.`}
      />
      <div className="absolute bottom-3 left-3 text-[11px] font-medium text-[#526176] bg-white/85 px-2.5 py-1 rounded-full border border-[#DCE5F0]">
        Drag to rotate 3D view
      </div>
      <button
        type="button"
        onClick={() => setIsPaused((p) => !p)}
        className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-[#DCE5F0] bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#153B65] hover:bg-[#F5F8FC]"
        aria-label={isPaused ? `Play ${vehicleName} rotation` : `Pause ${vehicleName} rotation`}
      >
        {isPaused ? (
          <>
            <Play className="h-3 w-3 text-[#2475D5]" aria-hidden="true" />
            <span>Play</span>
          </>
        ) : (
          <>
            <Pause className="h-3 w-3 text-[#2475D5]" aria-hidden="true" />
            <span>Pause</span>
          </>
        )}
      </button>
    </div>
  );
}
