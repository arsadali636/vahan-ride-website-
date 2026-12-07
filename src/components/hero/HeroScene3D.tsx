"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play } from "lucide-react";
import {
  buildAutoRickshaw,
  buildCityCar,
  buildERickshaw,
  buildLoadVehicle,
} from "@/lib/three/indianVehicles";

export function HeroScene3D() {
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

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 460;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(7.8, 5.4, 9.2);
    camera.lookAt(0, 0.6, 0);

    // Lighting
    const ambient = new THREE.AmbientLight(0xdce8f8, 1.3);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(8, 14, 10);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x28b9e8, 1.1);
    rimLight.position.set(-9, 6, -6);
    scene.add(rimLight);

    // Urban platform & grid
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x0f2440,
      roughness: 0.85,
      metalness: 0.15,
    });
    const roadBase = new THREE.Mesh(
      new THREE.CylinderGeometry(6.4, 6.6, 0.24, 48),
      roadMat
    );
    roadBase.position.y = -0.12;
    roadBase.receiveShadow = true;
    stageGroup.add(roadBase);

    const grid = new THREE.GridHelper(11, 18, 0x28b9e8, 0x1d4575);
    grid.position.y = 0.01;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.28;
    stageGroup.add(grid);

    // Subtle glowing route ring
    const ringGeo = new THREE.RingGeometry(4.2, 4.28, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x28b9e8,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const routeRing = new THREE.Mesh(ringGeo, ringMat);
    routeRing.position.y = 0.02;
    stageGroup.add(routeRing);

    // Place the 4 Indian vehicles in a clean balanced formation
    const eRickshaw = buildERickshaw();
    eRickshaw.position.set(-2.3, 0, 1.5);
    eRickshaw.rotation.y = Math.PI * 0.22;

    const auto = buildAutoRickshaw();
    auto.position.set(1.6, 0, 1.9);
    auto.rotation.y = -Math.PI * 0.18;

    const car = buildCityCar();
    car.position.set(-1.3, 0, -1.6);
    car.rotation.y = Math.PI * 0.14;

    const loadVehicle = buildLoadVehicle();
    loadVehicle.position.set(2.3, 0, -1.3);
    loadVehicle.rotation.y = -Math.PI * 0.25;

    stageGroup.add(eRickshaw, auto, car, loadVehicle);

    // Location marker pins
    const pinPositions: [number, number, number][] = [
      [-2.3, 2.25, 1.5],
      [1.6, 2.15, 1.9],
      [-1.3, 1.85, -1.6],
      [2.3, 2.15, -1.3],
    ];
    const pins: THREE.Mesh[] = [];
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0x28b9e8,
      emissive: 0x2475d5,
      emissiveIntensity: 0.65,
      roughness: 0.2,
    });
    for (const [x, y, z] of pinPositions) {
      const pin = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), pinMat);
      pin.position.set(x, y, z);
      stageGroup.add(pin);
      pins.push(pin);
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.25;
    };
    container.addEventListener("pointermove", onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current) {
        elapsed += dt;
        stageGroup.rotation.y = Math.sin(elapsed * 0.22) * 0.24 + pointerX * 0.35;
        stageGroup.rotation.x = pointerY * 0.12;

        pins.forEach((pin, idx) => {
          pin.position.y = pinPositions[idx][1] + Math.sin(elapsed * 2.2 + idx) * 0.09;
          pin.rotation.y += dt * 1.4;
        });
      }

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointermove", onPointerMove);
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative flex h-[360px] sm:h-[420px] w-full items-center justify-center rounded-3xl border border-white/15 bg-[#153B65]/50 p-6">
        <p className="text-center text-sm text-white/80">
          VahanRide 3D Urban Fleet Preview — E-Rickshaw, Auto, Car &amp; Load Vehicle
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[360px] sm:h-[430px] lg:h-[490px] w-full">
      <div
        ref={containerRef}
        className="h-full w-full rounded-3xl overflow-hidden"
        role="img"
        aria-label="Interactive 3D composition of VahanRide Indian vehicles: E-Rickshaw, Auto, Car, and Load Vehicle"
      />
      <div className="absolute bottom-4 right-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0B1728]/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-[#153B65] min-h-[36px]"
          aria-label={isPaused ? "Play 3D scene animation" : "Pause 3D scene animation"}
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5 text-[#28B9E8]" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-[#28B9E8]" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
