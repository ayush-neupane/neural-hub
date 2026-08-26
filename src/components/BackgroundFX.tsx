"use client";

import { useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 uv = vUv;
    vec2 p = uv * vec2(aspect, 1.0) * 3.0;
    float t = uTime * 0.05;

    float n1 = fbm(p + vec2(t, -t));
    float n2 = fbm(p * 1.6 - vec2(t * 0.6, t * 0.4));

    vec3 cyan = vec3(0.13, 0.83, 0.93);
    vec3 violet = vec3(0.66, 0.33, 0.97);
    vec3 mint = vec3(0.20, 0.83, 0.60);
    vec3 base = vec3(0.015, 0.02, 0.06);

    vec3 col = base;
    col += cyan * smoothstep(0.42, 0.92, n1) * 0.45;
    col += violet * smoothstep(0.48, 0.96, n2) * 0.40;
    col += mint * smoothstep(0.55, 0.98, fbm(p * 0.8 + t)) * 0.12;

    vec2 g = abs(fract(uv * vec2(aspect, 1.0) * 14.0) - 0.5);
    float grid = 1.0 - smoothstep(0.0, 0.02, min(g.x, g.y));
    col += vec3(0.10, 0.50, 0.60) * grid * 0.035;

    float d = distance(uv, vec2(0.5));
    col *= smoothstep(1.05, 0.15, d);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const uniforms = {
  uTime: { value: 0 },
  uRes: { value: new THREE.Vector2(1, 1) },
};

function Nebula() {
  const { size } = useThree();

  useEffect(() => {
    uniforms.uRes.value.set(size.width, size.height);
  }, [size.width, size.height]);

  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function BackgroundFX() {
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -10,
        pointerEvents: "none",
        background: "var(--color-void)",
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 1] }}
      >
        <Nebula />
      </Canvas>
    </div>
  );
}
