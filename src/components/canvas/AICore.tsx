"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { createNoise3D } from "simplex-noise";

function ParticleCore() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 20000;
  
  // Custom simplex noise hook equivalent
  const noise3D = useMemo(() => createNoise3D(), []);

  // Generate initial points in a sphere shape
  const { positions, originalPositions } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const radius = 5;

    for (let i = 0; i < particleCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / particleCount);
        const theta = Math.sqrt(particleCount * Math.PI) * phi;
        
        positions[i * 3] = radius * Math.cos(theta) * Math.sin(phi);
        positions[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
        positions[i * 3 + 2] = radius * Math.cos(phi);
        
        originalPositions[i * 3] = positions[i * 3];
        originalPositions[i * 3 + 1] = positions[i * 3 + 1];
        originalPositions[i * 3 + 2] = positions[i * 3 + 2];
    }
    return { positions, originalPositions };
  }, [particleCount]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime() * 0.2;
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    const array = positionsAttr.array as Float32Array;

    // Pulse and distort the sphere using Simplex noise
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const ox = originalPositions[i3];
      const oy = originalPositions[i3 + 1];
      const oz = originalPositions[i3 + 2];

      const noiseVal = noise3D(ox * 0.1 + time, oy * 0.1 + time, oz * 0.1);
      const pulse = Math.sin(time * 2) * 0.05 + 1; // subtle breathing heartbeat
      
      array[i3] = ox * pulse + ox * noiseVal * 0.15;
      array[i3 + 1] = oy * pulse + oy * noiseVal * 0.15;
      array[i3 + 2] = oz * pulse + oz * noiseVal * 0.15;
    }

    positionsAttr.needsUpdate = true;
    
    // Slow scene rotation
    pointsRef.current.rotation.y = time * 0.5;
    pointsRef.current.rotation.x = time * 0.2;
    
    // Slight mouse parallax via state.mouse
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, state.mouse.x * 2, 0.05);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, state.mouse.y * 2, 0.05);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#D4AF37"
        size={0.03}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function AICoreCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 45 }}
      dpr={[1, 2]}
      style={{ width: "100%", height: "100%" }}
    >
      <ParticleCore />
    </Canvas>
  );
}
