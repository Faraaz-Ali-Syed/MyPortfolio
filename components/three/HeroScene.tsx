"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Points,
  PointMaterial,
  Icosahedron,
  Stars,
  Float,
  MeshDistortMaterial,
  Sparkles,
  Torus,
} from "@react-three/drei";
import * as THREE from "three";

// Near-field drifting particles (cyan).
function ParticleField() {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 1400;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x += delta * 0.012;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#22d3ee"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  );
}

// Central morphing blob — a distorted icosahedron that reacts to the pointer.
function MorphCore() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.12;
    ref.current.rotation.y += delta * 0.16;
    const px = state.pointer.x * 0.4;
    const py = state.pointer.y * 0.4;
    ref.current.position.x += (px - ref.current.position.x) * 0.05;
    ref.current.position.y += (py - ref.current.position.y) * 0.05;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      {/* Solid distorted glassy core */}
      <Icosahedron ref={ref} args={[1.7, 6]}>
        <MeshDistortMaterial
          color="#3b82f6"
          emissive="#a855f7"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.9}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.85}
        />
      </Icosahedron>
      {/* Wireframe shell around it */}
      <Icosahedron args={[2.15, 1]}>
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.25} />
      </Icosahedron>
    </Float>
  );
}

// Slowly tumbling neon ring for depth.
function NeonRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * 0.08;
    ref.current.rotation.x += delta * 0.05;
  });
  return (
    <Torus ref={ref} args={[3.4, 0.015, 16, 100]} rotation={[1.2, 0, 0]}>
      <meshBasicMaterial color="#a855f7" transparent opacity={0.5} />
    </Torus>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 60 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#22d3ee" />
      <pointLight position={[-5, -3, 2]} intensity={1} color="#a855f7" />

      {/* Deep starfield backdrop */}
      <Stars
        radius={60}
        depth={40}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={0.6}
      />

      <ParticleField />
      <MorphCore />
      <NeonRing />

      {/* Floating glints near the core */}
      <Sparkles
        count={60}
        scale={9}
        size={3}
        speed={0.3}
        opacity={0.7}
        color="#22d3ee"
      />
    </Canvas>
  );
}
