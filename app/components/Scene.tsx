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
    ref.current.rotation.x = t * 0.14;
    ref.current.rotation.y = t * 0.18;
  });

  return (
    <Float speed={0.9} rotationIntensity={0.5} floatIntensity={1.1}>
      <Icosahedron ref={ref} args={[1.55, 5]}>
        <MeshDistortMaterial
          color="#0e1116"
          emissive="#38e1c2"
          emissiveIntensity={0.18}
          distort={0.38}
          speed={1.2}
          roughness={0.32}
          metalness={0.92}
        />
      </Icosahedron>
    </Float>
  );
}

function Satellite({
  position,
  size,
}: {
  position: [number, number, number];
  size: number;
}) {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * 0.6 + position[0]) * 0.25;
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshStandardMaterial
        color="#38e1c2"
        emissive="#38e1c2"
        emissiveIntensity={0.55}
        roughness={0.25}
        metalness={0.85}
      />
    </mesh>
  );
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 48 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.25} />
        <pointLight position={[5, 5, 5]} intensity={1.4} color="#38e1c2" />
        <pointLight position={[-5, -3, 3]} intensity={0.6} color="#ffffff" />
        <pointLight position={[0, 6, -4]} intensity={0.4} color="#38e1c2" />

        <Orb />
        <Satellite position={[2.4, 1.3, -1.0]} size={0.07} />
        <Satellite position={[-2.6, -1.1, -0.7]} size={0.09} />
        <Satellite position={[2.1, -1.6, 0.5]} size={0.05} />

        <Stars
          radius={70}
          depth={50}
          count={1600}
          factor={3}
          saturation={0}
          fade
          speed={0.4}
        />
      </Suspense>
    </Canvas>
  );
}
