"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Edges,
  Environment,
  Float,
  Lightformer,
  Line,
  OrbitControls,
  QuadraticBezierLine,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

type Service3DCanvasProps = {
  serviceId: string;
};

function AppModernization3D() {
  const groupRef = useRef<THREE.Group>(null);
  const cubesRef = useRef<Array<THREE.Mesh | null>>([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        0.4 + state.pointer.x * 0.25 + Math.sin(t * 0.3) * 0.14,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.25 - state.pointer.y * 0.14,
        0.04
      );
    }

    cubesRef.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const angle = (idx / 4) * Math.PI * 2 + t * 0.28;
      mesh.position.y = 0.28 + Math.sin(t * 1.4 + idx * 0.9) * 0.12;
      mesh.position.x = Math.cos(angle) * 0.72;
      mesh.position.z = Math.sin(angle) * 0.72;
      mesh.rotation.y = t * 0.35 + idx;
    });
  });

  return (
    <group ref={groupRef}>
      {/* Monolith foundation */}
      <mesh position={[0, -0.58, 0]}>
        <boxGeometry args={[1.45, 0.28, 1.45]} />
        <meshStandardMaterial color="#121519" metalness={0.78} roughness={0.28} />
        <Edges threshold={15} color="#7a5f2e" />
      </mesh>
      {/* Decomposed microservices modules */}
      {[0, 1, 2, 3].map((idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            cubesRef.current[idx] = el;
          }}
          position={[0, 0.28, 0]}
        >
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshStandardMaterial color="#181c22" metalness={0.82} roughness={0.2} />
          <Edges threshold={15} color="#d8c3a5" />
        </mesh>
      ))}
      <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.08, 0.008, 12, 64]} />
        <meshBasicMaterial color="#d8c3a5" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

function CloudMigration3D() {
  const groupRef = useRef<THREE.Group>(null);
  const nodeRef = useRef<THREE.Mesh>(null);
  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.9, -0.35, 0.1),
    new THREE.Vector3(0, 0.85, -0.15),
    new THREE.Vector3(0.9, 0.22, 0.1)
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.2 + state.pointer.x * 0.25 + Math.sin(t * 0.28) * 0.1,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.22 - state.pointer.y * 0.12,
        0.04
      );
    }
    if (nodeRef.current) {
      const p = curve.getPoint((t * 0.35) % 1);
      nodeRef.current.position.copy(p);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[-0.9, -0.45, 0.1]}>
        <boxGeometry args={[0.85, 0.22, 0.85]} />
        <meshStandardMaterial color="#121519" metalness={0.7} roughness={0.34} />
        <Edges threshold={15} color="#7a5f2e" />
      </mesh>

      <Float speed={1.5} floatIntensity={0.18} rotationIntensity={0.08}>
        <group position={[0.9, 0.12, 0.1]}>
          <mesh position={[0, -0.15, 0]}>
            <boxGeometry args={[0.95, 0.16, 0.95]} />
            <meshStandardMaterial color="#171b21" metalness={0.82} roughness={0.22} />
            <Edges threshold={15} color="#d8c3a5" />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <boxGeometry args={[0.62, 0.16, 0.62]} />
            <meshStandardMaterial color="#1e232b" metalness={0.85} roughness={0.18} />
            <Edges threshold={15} color="#d8c3a5" />
          </mesh>
        </group>
      </Float>

      <QuadraticBezierLine
        start={[-0.9, -0.35, 0.1]}
        mid={[0, 0.85, -0.15]}
        end={[0.9, 0.22, 0.1]}
        color="#d8c3a5"
        lineWidth={1.6}
      />

      <mesh ref={nodeRef}>
        <octahedronGeometry args={[0.1, 0]} />
        <meshStandardMaterial color="#f5f3ef" emissive="#d8c3a5" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

function ApiIntegration3D() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const vertices: Array<[number, number, number]> = [
    [0, 0.92, 0],
    [0.88, 0.28, 0.35],
    [0.54, -0.78, -0.32],
    [-0.54, -0.78, 0.32],
    [-0.88, 0.28, -0.35],
  ];

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.15 - state.pointer.y * 0.2,
        0.04
      );
    }
    if (pulseRef.current) {
      const idx = Math.floor((t * 1.4) % vertices.length);
      const next = (idx + 1) % vertices.length;
      const alpha = (t * 1.4) % 1;
      pulseRef.current.position.set(
        THREE.MathUtils.lerp(vertices[idx][0], vertices[next][0], alpha),
        THREE.MathUtils.lerp(vertices[idx][1], vertices[next][1], alpha),
        THREE.MathUtils.lerp(vertices[idx][2], vertices[next][2], alpha)
      );
    }
  });

  return (
    <group ref={groupRef}>
      <Line
        points={[...vertices, vertices[0]]}
        color="#d8c3a5"
        lineWidth={1.5}
      />
      <Line
        points={[vertices[0], vertices[2], vertices[4], vertices[1], vertices[3], vertices[0]]}
        color="#7a5f2e"
        lineWidth={1}
      />
      {vertices.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <boxGeometry args={[0.18, 0.18, 0.18]} />
          <meshStandardMaterial color="#181b21" metalness={0.82} roughness={0.22} />
          <Edges threshold={15} color="#d8c3a5" />
        </mesh>
      ))}
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color="#14171b" metalness={0.85} roughness={0.2} />
        <Edges threshold={15} color="#d8c3a5" />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial color="#f5f3ef" emissive="#d8c3a5" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

function AiEngineering3D() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.35 + Math.sin(t * 0.25) * 0.15,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.15 - state.pointer.y * 0.2,
        0.04
      );
    }
    if (ring1.current) {
      ring1.current.rotation.z += delta * 0.4;
      ring1.current.rotation.x = 0.7;
    }
    if (ring2.current) {
      ring2.current.rotation.y -= delta * 0.35;
      ring2.current.rotation.z = -0.6;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#d8c3a5"
          emissive="#d8c3a5"
          emissiveIntensity={0.42}
          metalness={0.88}
          roughness={0.16}
        />
        <Edges threshold={15} color="#f5f3ef" />
      </mesh>
      <mesh ref={ring1}>
        <torusGeometry args={[0.9, 0.015, 12, 64]} />
        <meshStandardMaterial color="#d8c3a5" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[1.15, 0.012, 12, 64]} />
        <meshStandardMaterial color="#7a5f2e" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Outer guardrail framing cube */}
      <mesh>
        <boxGeometry args={[1.65, 1.65, 1.65]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        <Edges threshold={15} color="#d8c3a5" />
      </mesh>
    </group>
  );
}

function QualityEngineering3D() {
  const groupRef = useRef<THREE.Group>(null);
  const scannerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        0.35 + state.pointer.x * 0.22,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.2 - state.pointer.y * 0.14,
        0.04
      );
    }
    if (scannerRef.current) {
      scannerRef.current.position.x = Math.sin(t * 1.1) * 0.95;
    }
  });

  return (
    <group ref={groupRef}>
      {[-0.68, -0.22, 0.24, 0.7].map((x, idx) => (
        <mesh key={idx} position={[x, -0.15 + idx * 0.1, 0]}>
          <boxGeometry args={[0.24, 0.72 + idx * 0.18, 0.64]} />
          <meshStandardMaterial color="#16191f" metalness={0.78} roughness={0.26} />
          <Edges threshold={15} color="#d8c3a5" />
        </mesh>
      ))}
      <mesh ref={scannerRef} position={[0, 0, 0]}>
        <boxGeometry args={[0.02, 1.5, 0.96]} />
        <meshStandardMaterial
          color="#d8c3a5"
          emissive="#d8c3a5"
          emissiveIntensity={0.85}
          transparent
          opacity={0.45}
        />
        <Edges threshold={15} color="#f5f3ef" />
      </mesh>
    </group>
  );
}

function DevOps3D() {
  const groupRef = useRef<THREE.Group>(null);
  const courierRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.25 + Math.sin(t * 0.3) * 0.1,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.18 - state.pointer.y * 0.14,
        0.04
      );
    }
    if (courierRef.current) {
      const angle = t * 1.2;
      courierRef.current.position.set(Math.cos(angle) * 0.92, Math.sin(angle) * 0.45, Math.sin(angle) * 0.45);
      courierRef.current.rotation.y += delta * 1.8;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[-0.95, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.56, 24]} />
        <meshStandardMaterial color="#161a20" metalness={0.8} roughness={0.25} />
        <Edges threshold={15} color="#d8c3a5" />
      </mesh>
      <mesh position={[0.95, 0, 0]}>
        <boxGeometry args={[0.52, 0.52, 0.52]} />
        <meshStandardMaterial color="#161a20" metalness={0.8} roughness={0.25} />
        <Edges threshold={15} color="#d8c3a5" />
      </mesh>
      <mesh rotation={[0.45, 0, 0]}>
        <torusGeometry args={[0.96, 0.012, 12, 72]} />
        <meshStandardMaterial color="#7a5f2e" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh ref={courierRef}>
        <octahedronGeometry args={[0.1, 0]} />
        <meshStandardMaterial color="#f5f3ef" emissive="#d8c3a5" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

function SecurityIdentity3D() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.25 + Math.sin(t * 0.35) * 0.18,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.12 - state.pointer.y * 0.16,
        0.04
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.45;
      innerRef.current.rotation.z += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <cylinderGeometry args={[0.9, 0.55, 1.35, 6]} />
        <meshStandardMaterial
          color="#13161b"
          metalness={0.82}
          roughness={0.24}
          transparent
          opacity={0.78}
        />
        <Edges threshold={15} color="#d8c3a5" />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial color="#d8c3a5" emissive="#d8c3a5" emissiveIntensity={0.45} metalness={0.88} roughness={0.18} />
        <Edges threshold={15} color="#f5f3ef" />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.15, 0.012, 12, 64]} />
        <meshStandardMaterial color="#7a5f2e" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}

function ManagedServices3D() {
  const groupRef = useRef<THREE.Group>(null);
  const orbitA = useRef<THREE.Mesh>(null);
  const orbitB = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.28,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.15 - state.pointer.y * 0.18,
        0.04
      );
    }
    if (orbitA.current) orbitA.current.rotation.z += delta * 0.42;
    if (orbitB.current) orbitB.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <dodecahedronGeometry args={[0.46, 0]} />
        <meshStandardMaterial color="#181b21" metalness={0.85} roughness={0.2} />
        <Edges threshold={15} color="#d8c3a5" />
      </mesh>
      <mesh ref={orbitA} rotation={[0.85, 0.2, 0]}>
        <torusGeometry args={[0.86, 0.014, 12, 72]} />
        <meshStandardMaterial color="#d8c3a5" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh ref={orbitB} rotation={[-0.65, 0.4, 0]}>
        <torusGeometry args={[1.12, 0.011, 12, 72]} />
        <meshStandardMaterial color="#7a5f2e" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}

function AiTraining3D() {
  const groupRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.35 + state.pointer.x * 0.25 + Math.sin(t * 0.3) * 0.1,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.22 - state.pointer.y * 0.14,
        0.04
      );
    }
    if (beaconRef.current) {
      beaconRef.current.position.y = 0.64 + Math.sin(t * 1.6) * 0.08;
      beaconRef.current.rotation.y = t * 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      {[0, 1, 2].map((tier) => (
        <mesh key={tier} position={[0, -0.45 + tier * 0.34, 0]}>
          <boxGeometry args={[1.45 - tier * 0.32, 0.14, 1.15 - tier * 0.24]} />
          <meshStandardMaterial color="#161a20" metalness={0.8} roughness={0.24} />
          <Edges threshold={15} color={tier === 2 ? "#d8c3a5" : "#7a5f2e"} />
        </mesh>
      ))}
      <mesh ref={beaconRef} position={[0, 0.64, 0]}>
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#f5f3ef" emissive="#d8c3a5" emissiveIntensity={1.1} />
        <Edges threshold={15} color="#f5f3ef" />
      </mesh>
    </group>
  );
}

function ServiceGeometryRouter({ serviceId }: { serviceId: string }) {
  switch (serviceId) {
    case "cloud-migration":
      return <CloudMigration3D />;
    case "api-integration":
      return <ApiIntegration3D />;
    case "ai-engineering":
      return <AiEngineering3D />;
    case "quality-engineering":
      return <QualityEngineering3D />;
    case "devops-cicd":
      return <DevOps3D />;
    case "security-identity":
      return <SecurityIdentity3D />;
    case "managed-services":
      return <ManagedServices3D />;
    case "ai-training":
      return <AiTraining3D />;
    case "application-modernization":
    default:
      return <AppModernization3D />;
  }
}

export default function Service3DCanvas({ serviceId }: Service3DCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 4.3], fov: 36 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <Environment resolution={128}>
        <Lightformer
          position={[4, 4, 4]}
          scale={[4, 1.5, 1]}
          intensity={1.7}
          color="#fff4e3"
        />
        <Lightformer
          position={[-4, -2, 3]}
          scale={[3, 1, 1]}
          intensity={0.8}
          color="#d8c3a5"
        />
      </Environment>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 5]} intensity={1.35} color="#fff6ea" />
      <pointLight position={[-3, -2, 3]} intensity={0.55} color="#d8c3a5" />

      <ServiceGeometryRouter serviceId={serviceId} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.55}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
      />
    </Canvas>
  );
}
