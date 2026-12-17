"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Environment, Lightformer, Line } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function BridgeHorizonMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const frameRefs = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.14,
        0.03
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.08 - state.pointer.y * 0.08,
        0.03
      );
    }

    frameRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const cycle = ((t * 0.18 + index * 0.25) % 1) * 5.2 - 2.6;
      mesh.position.z = cycle;
      mesh.rotation.z = Math.sin(t * 0.25 + index) * 0.06;
    });
  });

  return (
    <group ref={groupRef}>
      {[0, 1, 2, 3].map((index) => (
        <mesh
          key={index}
          ref={(el) => {
            frameRefs.current[index] = el;
          }}
          position={[0, 0, -2 + index * 1.3]}
        >
          <boxGeometry args={[4.6, 2.3, 0.04]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          <Edges threshold={15} color="#d8c3a5" />
        </mesh>
      ))}
      <Line
        points={[
          [-2.3, -1.15, -2.6],
          [-2.3, -1.15, 2.6],
        ]}
        color="#7a5f2e"
        lineWidth={1}
      />
      <Line
        points={[
          [2.3, -1.15, -2.6],
          [2.3, -1.15, 2.6],
        ]}
        color="#7a5f2e"
        lineWidth={1}
      />
    </group>
  );
}

function BridgeHorizonCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 4.4], fov: 45 }}
      dpr={[1, 1.35]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <Environment resolution={64}>
        <Lightformer
          position={[0, 4, 4]}
          scale={[5, 1.5, 1]}
          intensity={1.2}
          color="#d8c3a5"
        />
      </Environment>
      <ambientLight intensity={0.35} />
      <BridgeHorizonMesh />
    </Canvas>
  );
}

export default BridgeHorizonCanvas;
