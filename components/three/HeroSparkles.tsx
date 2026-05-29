"use client";

import { Canvas } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";

// Subtle R3F accent layered over the dark hero — decorative only, pointer-events off.
export default function HeroSparkles() {
  return (
    <Canvas
      style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.75]}
    >
      <Sparkles count={60} scale={[10, 6, 4]} size={3} speed={0.35} color="#E4638C" opacity={0.5} />
      <Sparkles count={30} scale={[8, 5, 3]} size={2} speed={0.2} color="#E0C68A" opacity={0.35} />
    </Canvas>
  );
}
