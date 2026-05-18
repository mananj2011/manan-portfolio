"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, Stars } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function Orb() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.18;
    ref.current.rotation.y = t * 0.22;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.6}>
      <Icosahedron ref={ref} args={[1.6, 4]}>
        <MeshDistortMaterial
          color="#7c5cff"
          emissive="#22d3ee"
          emissiveIntensity={0.35}
          distort={0.45}
          speed={1.6}
          roughness={0.18}
          metalness={0.85}
        />
      </Icosahedron>
    </Float>
  );
}

function SmallOrb({
  position,
  color,
  size,
}: {
  position: [number, number, number];
  color: string;
  size: number;
}) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t + position[0]) * 0.3;
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.6}
        roughness={0.2}
        metalness={0.9}
      />
    </mesh>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <pointLight position={[6, 6, 6]} intensity={1.8} color="#7c5cff" />
        <pointLight position={[-6, -3, 4]} intensity={1.4} color="#22d3ee" />
        <pointLight position={[0, 4, -4]} intensity={1.2} color="#f472b6" />

        <Orb />
        <SmallOrb position={[2.6, 1.4, -1.2]} color="#22d3ee" size={0.18} />
        <SmallOrb position={[-2.8, -1.2, -0.8]} color="#f472b6" size={0.22} />
        <SmallOrb position={[2.2, -1.8, 0.6]} color="#a78bfa" size={0.15} />
        <SmallOrb position={[-2.4, 1.6, 0.4]} color="#67e8f9" size={0.12} />

        <Stars
          radius={70}
          depth={50}
          count={2200}
          factor={4}
          saturation={0}
          fade
          speed={0.6}
        />
      </Suspense>
    </Canvas>
  );
}
