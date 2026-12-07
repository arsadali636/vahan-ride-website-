import * as THREE from "three";
import type { VehicleId } from "@/types/vahanride";

function createWheel(radius = 0.24, width = 0.14): THREE.Group {
  const wheel = new THREE.Group();

  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x161d26,
    roughness: 0.8,
    metalness: 0.1,
  });
  const tire = new THREE.Mesh(tireGeo, tireMat);
  tire.castShadow = true;
  wheel.add(tire);

  const rimGeo = new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, width + 0.015, 16);
  rimGeo.rotateZ(Math.PI / 2);
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xd9e4f2,
    roughness: 0.3,
    metalness: 0.75,
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  wheel.add(rim);

  return wheel;
}

/**
 * 1. Indian E-Rickshaw (Open-sided electric 3-wheeler with canopy roof)
 */
export function buildERickshaw(): THREE.Group {
  const group = new THREE.Group();

  const navyMat = new THREE.MeshStandardMaterial({
    color: 0x153b65,
    roughness: 0.35,
    metalness: 0.25,
  });
  const cyanMat = new THREE.MeshStandardMaterial({
    color: 0x28b9e8,
    roughness: 0.3,
    metalness: 0.3,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0xf5f8fc,
    roughness: 0.5,
    metalness: 0.1,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x94a7be,
    roughness: 0.35,
    metalness: 0.7,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x9fd8f5,
    roughness: 0.1,
    metalness: 0.1,
    transparent: true,
    opacity: 0.72,
  });
  const seatMat = new THREE.MeshStandardMaterial({
    color: 0x1f2d3d,
    roughness: 0.8,
  });

  // Chassis base
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.16, 2.3), navyMat);
  chassis.position.set(0, 0.36, 0);
  chassis.castShadow = true;
  group.add(chassis);

  // Cyan accent trim
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.06, 2.15), cyanMat);
  trim.position.set(0, 0.44, 0);
  group.add(trim);

  // Front cowl
  const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.62, 0.55), navyMat);
  cowl.position.set(0, 0.72, 0.88);
  cowl.castShadow = true;
  group.add(cowl);

  // Front windshield
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.55, 0.05), glassMat);
  windshield.position.set(0, 1.24, 0.74);
  windshield.rotation.x = -0.22;
  group.add(windshield);

  // Headlight
  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x28b9e8, emissiveIntensity: 0.7 })
  );
  lamp.position.set(0, 0.76, 1.16);
  group.add(lamp);

  // Driver seat + passenger bench
  const driverSeat = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.4), seatMat);
  driverSeat.position.set(0, 0.55, 0.38);
  group.add(driverSeat);

  const rearBench = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.22, 0.52), seatMat);
  rearBench.position.set(0, 0.56, -0.58);
  group.add(rearBench);

  const rearBack = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.45, 0.14), seatMat);
  rearBack.position.set(0, 0.85, -0.82);
  group.add(rearBack);

  // 4 Roof pillars
  const pillarPositions: [number, number, number][] = [
    [-0.44, 1.15, 0.64],
    [0.44, 1.15, 0.64],
    [-0.5, 1.15, -0.88],
    [0.5, 1.15, -0.88],
  ];
  for (const [x, y, z] of pillarPositions) {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.22, 10), metalMat);
    pillar.position.set(x, y, z);
    group.add(pillar);
  }

  // Canopy roof
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.08, 1.75), roofMat);
  roof.position.set(0, 1.76, -0.12);
  roof.castShadow = true;
  group.add(roof);

  // Wheels (1 front, 2 rear)
  const wFront = createWheel(0.22, 0.12);
  wFront.position.set(0, 0.22, 0.96);
  const wRearL = createWheel(0.23, 0.14);
  wRearL.position.set(-0.6, 0.23, -0.72);
  const wRearR = createWheel(0.23, 0.14);
  wRearR.position.set(0.6, 0.23, -0.72);
  group.add(wFront, wRearL, wRearR);

  return group;
}

/**
 * 2. Classic Indian Auto-Rickshaw (3-wheeler with curved canopy)
 */
export function buildAutoRickshaw(): THREE.Group {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x2475d5,
    roughness: 0.35,
    metalness: 0.25,
  });
  const canopyMat = new THREE.MeshStandardMaterial({
    color: 0x0b1728,
    roughness: 0.75,
    metalness: 0.08,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x28b9e8,
    roughness: 0.3,
    metalness: 0.2,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xaadcf5,
    roughness: 0.1,
    transparent: true,
    opacity: 0.72,
  });

  // Lower body tub
  const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.52, 1.95), bodyMat);
  lowerBody.position.set(0, 0.5, -0.1);
  lowerBody.castShadow = true;
  group.add(lowerBody);

  // Tapered front nose
  const nose = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.54, 0.65), bodyMat);
  nose.position.set(0, 0.52, 0.96);
  nose.castShadow = true;
  group.add(nose);

  // Front mudguard
  const mudguard = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.44), accentMat);
  mudguard.position.set(0, 0.36, 1.12);
  group.add(mudguard);

  // Windshield frame & glass
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.54, 0.06), glassMat);
  windshield.position.set(0, 1.04, 0.76);
  windshield.rotation.x = -0.24;
  group.add(windshield);

  // Curved canopy hood
  const canopyTop = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.52, 1.55), canopyMat);
  canopyTop.position.set(0, 1.38, -0.2);
  canopyTop.castShadow = true;
  group.add(canopyTop);

  // Rear curved back
  const rearPanel = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.75, 0.42), bodyMat);
  rearPanel.position.set(0, 0.85, -0.92);
  group.add(rearPanel);

  // Headlight
  const headlight = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 0.06, 14),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x28b9e8, emissiveIntensity: 0.75 })
  );
  headlight.rotation.x = Math.PI / 2;
  headlight.position.set(0, 0.66, 1.29);
  group.add(headlight);

  // Wheels (1 front, 2 rear)
  const wFront = createWheel(0.2, 0.12);
  wFront.position.set(0, 0.2, 1.1);
  const wRearL = createWheel(0.22, 0.14);
  wRearL.position.set(-0.62, 0.22, -0.76);
  const wRearR = createWheel(0.22, 0.14);
  wRearR.position.set(0.62, 0.22, -0.76);
  group.add(wFront, wRearL, wRearR);

  return group;
}

/**
 * 3. Modern Indian City Car (Compact Sedan)
 */
export function buildCityCar(): THREE.Group {
  const group = new THREE.Group();

  const carMat = new THREE.MeshStandardMaterial({
    color: 0xf5f8fc,
    roughness: 0.24,
    metalness: 0.4,
  });
  const navyAccent = new THREE.MeshStandardMaterial({
    color: 0x153b65,
    roughness: 0.3,
    metalness: 0.35,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0b1728,
    roughness: 0.12,
    metalness: 0.6,
  });
  const lightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x28b9e8,
    emissiveIntensity: 0.75,
  });

  // Main lower body
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.48, 3.25), carMat);
  body.position.set(0, 0.48, 0);
  body.castShadow = true;
  group.add(body);

  // Lower skirt trim
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.1, 3.1), navyAccent);
  skirt.position.set(0, 0.26, 0);
  group.add(skirt);

  // Cabin greenhouse
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.46, 1.68), glassMat);
  cabin.position.set(0, 0.92, -0.12);
  cabin.castShadow = true;
  group.add(cabin);

  // Roof cap
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.08, 1.38), carMat);
  roof.position.set(0, 1.17, -0.14);
  group.add(roof);

  // Headlights
  const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.06), lightMat);
  hlL.position.set(-0.52, 0.52, 1.62);
  const hlR = hlL.clone();
  hlR.position.x = 0.52;
  group.add(hlL, hlR);

  // 4 Wheels
  const positions: [number, number, number][] = [
    [-0.78, 0.25, 1.0],
    [0.78, 0.25, 1.0],
    [-0.78, 0.25, -1.0],
    [0.78, 0.25, -1.0],
  ];
  for (const [x, y, z] of positions) {
    const w = createWheel(0.25, 0.16);
    w.position.set(x, y, z);
    group.add(w);
  }

  return group;
}

/**
 * 4. Indian Load Vehicle (Mini-Truck / Goods Carrier)
 */
export function buildLoadVehicle(): THREE.Group {
  const group = new THREE.Group();

  const cabMat = new THREE.MeshStandardMaterial({
    color: 0x153b65,
    roughness: 0.35,
    metalness: 0.28,
  });
  const bedMat = new THREE.MeshStandardMaterial({
    color: 0x2475d5,
    roughness: 0.45,
    metalness: 0.22,
  });
  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x0b1728,
    roughness: 0.7,
    metalness: 0.3,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xaadcf5,
    roughness: 0.12,
    metalness: 0.2,
  });

  // Steel chassis rail
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.18, 3.45), chassisMat);
  chassis.position.set(0, 0.36, 0);
  group.add(chassis);

  // Cab-over-engine front cabin
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.44, 1.15, 1.08), cabMat);
  cab.position.set(0, 1.02, 1.08);
  cab.castShadow = true;
  group.add(cab);

  // Flat commercial windshield
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.48, 0.05), glassMat);
  windshield.position.set(0, 1.24, 1.62);
  group.add(windshield);

  // Headlights
  const hlMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x28b9e8,
    emissiveIntensity: 0.7,
  });
  const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.06), hlMat);
  hlL.position.set(-0.48, 0.64, 1.62);
  const hlR = hlL.clone();
  hlR.position.x = 0.48;
  group.add(hlL, hlR);

  // Cargo flatbed + side rails
  const bedFloor = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.14, 2.15), chassisMat);
  bedFloor.position.set(0, 0.52, -0.62);
  group.add(bedFloor);

  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 2.15), bedMat);
  sideL.position.set(-0.72, 0.85, -0.62);
  sideL.castShadow = true;
  const sideR = sideL.clone();
  sideR.position.x = 0.72;
  const tailgate = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.52, 0.08), bedMat);
  tailgate.position.set(0, 0.85, -1.66);
  const headboard = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.68, 0.08), bedMat);
  headboard.position.set(0, 0.93, 0.42);
  group.add(sideL, sideR, tailgate, headboard);

  // 4 Commercial wheels
  const positions: [number, number, number][] = [
    [-0.72, 0.27, 1.08],
    [0.72, 0.27, 1.08],
    [-0.74, 0.27, -1.02],
    [0.74, 0.27, -1.02],
  ];
  for (const [x, y, z] of positions) {
    const w = createWheel(0.27, 0.18);
    w.position.set(x, y, z);
    group.add(w);
  }

  return group;
}

export function buildVehicleById(id: VehicleId): THREE.Group {
  switch (id) {
    case "e-rickshaw":
      return buildERickshaw();
    case "auto":
      return buildAutoRickshaw();
    case "car":
      return buildCityCar();
    case "load-vehicle":
      return buildLoadVehicle();
  }
}
