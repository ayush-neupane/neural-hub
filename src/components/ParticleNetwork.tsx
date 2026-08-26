"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 140;
const RADIUS = 6;
const LINK_DIST = 1.9;
const MAX_LINKS = 2600;

function makeDotTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,255,255,0.8)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

interface FieldData {
  basePos: Float32Array;
  phases: Float32Array;
  speeds: Float32Array;
}

function seedField(): FieldData {
  const basePos = new Float32Array(COUNT * 3);
  const phases = new Float32Array(COUNT);
  const speeds = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    const r = RADIUS * Math.cbrt(Math.random());
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    basePos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    basePos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
    basePos[i * 3 + 2] = r * Math.cos(phi);
    phases[i] = Math.random() * Math.PI * 2;
    speeds[i] = 0.3 + Math.random() * 0.5;
  }
  return { basePos, phases, speeds };
}

function NeuralField() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const positionArr = useRef(new Float32Array(0));
  const lineArr = useRef(new Float32Array(0));
  const field = useRef<FieldData>({ basePos: new Float32Array(COUNT * 3), phases: new Float32Array(COUNT), speeds: new Float32Array(COUNT) });
  const seeded = useRef(false);

  const [dotTexture, setDotTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    field.current = seedField();
    const pos = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    positionArr.current = pos;
    lineArr.current = new Float32Array(MAX_LINKS * 6);
    const cyan = new THREE.Color("#22d3ee");
    const violet = new THREE.Color("#a855f7");
    for (let i = 0; i < COUNT; i++) {
      const x = field.current.basePos[i * 3];
      const y = field.current.basePos[i * 3 + 1];
      const z = field.current.basePos[i * 3 + 2];
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      const r = Math.sqrt(x * x + y * y + z * z);
      const c = cyan.clone().lerp(violet, Math.min(1, r / RADIUS));
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    pointsRef.current!.geometry = pointsGeo;

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute("position", new THREE.BufferAttribute(lineArr.current, 3));
    linesRef.current!.geometry = linesGeo;

    setDotTexture(makeDotTexture());
  }, []);

  useFrame(({ clock, pointer }) => {
    const pointsGeo = pointsRef.current?.geometry;
    const linesGeo = linesRef.current?.geometry;
    if (!pointsGeo?.attributes.position || !linesGeo?.attributes.position) {
      return;
    }
    const t = clock.getElapsedTime();
    const { basePos, phases, speeds } = field.current;
    const pos = positionArr.current;
    for (let i = 0; i < COUNT; i++) {
      const p = phases[i];
      const s = speeds[i];
      pos[i * 3] = basePos[i * 3] + Math.sin(t * s + p) * 0.18;
      pos[i * 3 + 1] = basePos[i * 3 + 1] + Math.cos(t * s + p * 1.3) * 0.18;
      pos[i * 3 + 2] = basePos[i * 3 + 2] + Math.sin(t * s * 0.8 + p) * 0.18;
    }
    (pointsRef.current!.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;

    const lines = lineArr.current;
    let seg = 0;
    const maxD2 = LINK_DIST * LINK_DIST;
    outer: for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < maxD2) {
          const o = seg * 6;
          lines[o] = pos[i * 3];
          lines[o + 1] = pos[i * 3 + 1];
          lines[o + 2] = pos[i * 3 + 2];
          lines[o + 3] = pos[j * 3];
          lines[o + 4] = pos[j * 3 + 1];
          lines[o + 5] = pos[j * 3 + 2];
          seg++;
          if (seg >= MAX_LINKS) break outer;
        }
      }
    }
    (linesRef.current!.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    linesRef.current!.geometry.setDrawRange(0, seg * 2);

    if (groupRef.current) {
      const tx = pointer.y * 0.22;
      const ty = pointer.x * 0.35;
      groupRef.current.rotation.x += (tx - groupRef.current.rotation.x) * 0.04;
      groupRef.current.rotation.y += (ty - groupRef.current.rotation.y) * 0.04;
      groupRef.current.scale.setScalar(1 + Math.sin(t * 0.8) * 0.02);
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <pointsMaterial
          size={0.14}
          vertexColors
          map={dotTexture ?? undefined}
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesRef}>
        <lineBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export default function ParticleNetwork() {
  return (
    <Canvas
      camera={{ position: [0, 0, 11], fov: 55 }}
      dpr={[1, 1.75]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <NeuralField />
    </Canvas>
  );
}
