"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

function Powertrain() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.12) * 0.2;
    group.current.rotation.x = Math.sin(t * 0.08) * 0.05;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.12} floatIntensity={0.35}>
      <group ref={group}>
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.52, 48]} />
          <meshStandardMaterial color="#22d3ee" metalness={0.88} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.55, 0.22, 0.75]} />
          <meshStandardMaterial color="#0e7490" metalness={0.4} roughness={0.45} />
        </mesh>
        <mesh position={[0.55, -0.05, 0.15]} rotation={[0.4, 0.3, 0.2]} castShadow>
          <torusGeometry args={[0.22, 0.06, 16, 36]} />
          <meshStandardMaterial color="#67e8f9" metalness={0.75} roughness={0.25} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [2.4, 1.5, 3], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <color attach="background" args={["transparent"]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 3]} intensity={1.25} />
      <directionalLight position={[-3, 2, -2]} intensity={0.35} color="#67e8f9" />
      <Powertrain />
      <ContactShadows
        position={[0, -0.55, 0]}
        opacity={0.45}
        scale={9}
        blur={2.5}
        far={4}
        color="#000000"
      />
    </Canvas>
  );
}
