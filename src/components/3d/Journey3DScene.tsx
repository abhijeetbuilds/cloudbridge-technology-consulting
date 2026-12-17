"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Edges,
  Environment,
  Float,
  Lightformer,
  Line,
  QuadraticBezierLine,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

type Journey3DCanvasProps = {
  journeyId: string;
};

function LegacyModernizationModel() {
  const groupRef = useRef<THREE.Group>(null);
  const blocksRef = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        0.35 + state.pointer.x * 0.28 + Math.sin(t * 0.35) * 0.12,
        0.045
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.18 - state.pointer.y * 0.16,
        0.045
      );
    }

    blocksRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const offset = i * 1.1;
      const targetY = (i - 1.5) * 0.42 + Math.sin(t * 1.1 + offset) * 0.08;
      const targetX = (i % 2 === 0 ? -0.45 : 0.45) + Math.cos(t * 0.8 + offset) * 0.06;
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 0.06);
      mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetX, 0.06);
    });
  });

  const positions: Array<[number, number, number]> = [
    [-0.45, -0.63, -0.18],
    [0.45, -0.21, 0.18],
    [-0.45, 0.21, 0.18],
    [0.45, 0.63, -0.18],
  ];

  return (
    <group ref={groupRef}>
      {positions.map((pos, index) => (
        <mesh
          key={index}
          ref={(el) => {
            blocksRef.current[index] = el;
          }}
          position={pos}
        >
          <boxGeometry args={[0.92, 0.28, 0.62]} />
          <meshStandardMaterial
            color="#16191e"
            metalness={0.75}
            roughness={0.28}
          />
          <Edges threshold={15} color="#d8c3a5" />
        </mesh>
      ))}
      <Line
        points={[
          [-0.45, -0.63, -0.18],
          [0.45, -0.21, 0.18],
          [-0.45, 0.21, 0.18],
          [0.45, 0.63, -0.18],
        ]}
        color="#d8c3a5"
        lineWidth={1.1}
        transparent
        opacity={0.55}
      />
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.45, 0.008, 12, 64]} />
        <meshBasicMaterial color="#d8c3a5" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function CloudMigrationModel() {
  const groupRef = useRef<THREE.Group>(null);
  const packetRef = useRef<THREE.Mesh>(null);
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.92, -0.24, 0),
    new THREE.Vector3(0, 0.72, 0.15),
    new THREE.Vector3(0.92, 0.24, 0)
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.18 + state.pointer.x * 0.26 + Math.sin(t * 0.3) * 0.08,
        0.045
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.22 - state.pointer.y * 0.14,
        0.045
      );
    }

    if (packetRef.current) {
      const progress = (t * 0.32) % 1;
      const point = curve.getPoint(progress);
      packetRef.current.position.copy(point);
    }
  });

  return (
    <group ref={groupRef}>
      <group position={[-0.92, -0.35, 0]}>
        <mesh>
          <boxGeometry args={[0.88, 0.22, 0.88]} />
          <meshStandardMaterial color="#14171b" metalness={0.72} roughness={0.3} />
          <Edges threshold={15} color="#7a5f2e" />
        </mesh>
      </group>

      <Float speed={1.8} rotationIntensity={0.08} floatIntensity={0.2}>
        <group position={[0.92, 0.2, 0]}>
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[0.96, 0.16, 0.96]} />
            <meshStandardMaterial color="#181b21" metalness={0.8} roughness={0.22} />
            <Edges threshold={15} color="#d8c3a5" />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <boxGeometry args={[0.64, 0.16, 0.64]} />
            <meshStandardMaterial color="#1d2128" metalness={0.8} roughness={0.22} />
            <Edges threshold={15} color="#d8c3a5" />
          </mesh>
        </group>
      </Float>

      <QuadraticBezierLine
        start={[-0.92, -0.24, 0]}
        mid={[0, 0.72, 0.15]}
        end={[0.92, 0.24, 0]}
        color="#d8c3a5"
        lineWidth={1.6}
        dashed
        dashScale={8}
        dashSize={0.5}
        gapSize={0.35}
      />

      <mesh ref={packetRef}>
        <octahedronGeometry args={[0.09, 0]} />
        <meshStandardMaterial
          color="#f5e6cf"
          emissive="#d8c3a5"
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
}

function AiGuardrailsModel() {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.3,
        0.045
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.1 - state.pointer.y * 0.2,
        0.045
      );
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.32;
      ringARef.current.rotation.x = Math.sin(t * 0.5) * 0.35 + 0.55;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= delta * 0.28;
      ringBRef.current.rotation.z = Math.cos(t * 0.4) * 0.35 - 0.55;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45;
      const pulse = 1 + Math.sin(t * 2) * 0.05;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#d8c3a5"
          emissive="#d8c3a5"
          emissiveIntensity={0.45}
          metalness={0.85}
          roughness={0.18}
        />
        <Edges threshold={15} color="#f5f3ef" />
      </mesh>

      <mesh ref={ringARef}>
        <torusGeometry args={[0.88, 0.016, 12, 64]} />
        <meshStandardMaterial color="#d8c3a5" metalness={0.9} roughness={0.2} />
      </mesh>

      <mesh ref={ringBRef}>
        <torusGeometry args={[1.12, 0.012, 12, 64]} />
        <meshStandardMaterial color="#9c8055" metalness={0.85} roughness={0.25} />
      </mesh>

      <mesh>
        <boxGeometry args={[1.55, 1.55, 1.55]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        <Edges threshold={15} color="#d8c3a5" />
      </mesh>
    </group>
  );
}

export default function Journey3DCanvas({ journeyId }: Journey3DCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.15, 4.1], fov: 36 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <Environment resolution={128}>
        <Lightformer
          position={[3, 3, 4]}
          scale={[4, 1.5, 1]}
          intensity={1.6}
          color="#fff4e3"
        />
        <Lightformer
          position={[-3, -2, 3]}
          scale={[3, 1, 1]}
          intensity={0.7}
          color="#d8c3a5"
        />
      </Environment>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} color="#fff6ea" />
      <pointLight position={[-3, -2, 2]} intensity={0.5} color="#d8c3a5" />

      {journeyId === "journey-2" ? (
        <CloudMigrationModel />
      ) : journeyId === "journey-3" ? (
        <AiGuardrailsModel />
      ) : (
        <LegacyModernizationModel />
      )}
    </Canvas>
  );
}
