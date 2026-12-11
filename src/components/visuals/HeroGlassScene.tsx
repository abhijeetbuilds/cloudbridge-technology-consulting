"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function GlassOrb() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return;
    }

    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(t * 0.36) * 0.05;
    groupRef.current.rotation.y += delta * 0.065;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.08 + state.pointer.y * 0.04,
      0.03
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -0.07 + state.pointer.x * 0.025,
      0.03
    );
  });

  return (
    <group ref={groupRef} position={[0.72, 0.38, 0]} rotation={[0.08, -0.24, -0.07]} scale={0.68}>
      <mesh>
        <sphereGeometry args={[1.16, 96, 96]} />
        <MeshTransmissionMaterial
          color="#f0e2cc"
          transmission={0.98}
          roughness={0.1}
          thickness={0.42}
          ior={1.13}
          chromaticAberration={0.01}
          anisotropy={0.08}
          distortion={0.03}
          distortionScale={0.08}
          temporalDistortion={0}
          clearcoat={0.26}
          clearcoatRoughness={0.16}
          envMapIntensity={0.78}
          backside
          backsideThickness={0.36}
        />
      </mesh>
    </group>
  );
}

export function HeroGlassScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.7], fov: 36 }}
      dpr={[1, 1.4]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <Environment resolution={256}>
        <Lightformer
          position={[4.2, 4, 4.8]}
          rotation={[0, 0.35, 0]}
          scale={[4.2, 1.3, 1]}
          intensity={1.55}
          color="#fff4e3"
        />
        <Lightformer
          position={[-3.4, 1.5, 3.4]}
          rotation={[0, -0.5, 0]}
          scale={[3.2, 0.8, 1]}
          intensity={0.66}
          color="#d7be95"
        />
        <Lightformer
          position={[0, -3.2, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[3.6, 1.8, 1]}
          intensity={0.35}
          color="#8ca1c5"
        />
      </Environment>
      <ambientLight intensity={0.44} />
      <directionalLight position={[4.6, 5, 5]} intensity={1.15} color="#fff6ea" />
      <pointLight position={[3.1, -2.2, 3.1]} intensity={0.28} color="#c7a982" />
      <GlassOrb />
    </Canvas>
  );
}

