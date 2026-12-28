import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Stars, ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function EnergyOrb({ collected }: { collected: boolean }) {
  const orb = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (orb.current) {
      orb.current.rotation.y += delta * 0.55;
      orb.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.45) * 0.12;
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.035;
      orb.current.scale.setScalar(collected ? 0.001 : pulse);
    }
    if (halo.current) {
      halo.current.rotation.z += delta * 0.22;
      halo.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.12;
    }
  });

  return (
    <group position={[0, 0.1, 0]}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh ref={orb} castShadow>
          <icosahedronGeometry args={[1.02, 2]} />
          <meshPhysicalMaterial
            color="#65f5ff"
            emissive="#087dff"
            emissiveIntensity={2.3}
            roughness={0.16}
            metalness={0.22}
            transmission={0.12}
            thickness={0.8}
            clearcoat={1}
          />
        </mesh>
        <mesh scale={1.24}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#9c5cff" wireframe transparent opacity={0.32} />
        </mesh>
      </Float>
      <mesh ref={halo} rotation={[Math.PI / 2.8, 0, 0]} scale={[1.72, 1.72, 0.035]}>
        <torusGeometry args={[1, 0.012, 8, 100]} />
        <meshBasicMaterial color="#6bdeff" transparent opacity={collected ? 0 : 0.8} />
      </mesh>
      <pointLight color="#26cfff" intensity={collected ? 0 : 8} distance={7} />
      <Sparkles count={collected ? 0 : 70} scale={4.8} size={2.4} speed={0.45} color="#9b72ff" />
    </group>
  );
}

function Scene({ collected }: { collected: boolean }) {
  return (
    <>
      <color attach="background" args={["#080812"]} />
      <fog attach="fog" args={["#080812", 8, 19]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 7, 5]} intensity={2.2} color="#c9d9ff" castShadow />
      <pointLight position={[-4, 1, -2]} intensity={12} color="#6d37ff" distance={12} />
      <pointLight position={[4, -1, 3]} intensity={8} color="#00d9ff" distance={10} />
      <Stars radius={45} depth={28} count={950} factor={3} saturation={0.2} fade speed={0.5} />
      <gridHelper args={[30, 42, "#3b2777", "#17152d"]} position={[0, -1.55, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.58, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#0b0a18" metalness={0.5} roughness={0.82} />
      </mesh>
      <EnergyOrb collected={collected} />
      <ContactShadows position={[0, -1.53, 0]} opacity={0.48} scale={7} blur={2.6} far={4} />
      <OrbitControls enablePan={false} minDistance={4.2} maxDistance={8} minPolarAngle={Math.PI / 3.2} maxPolarAngle={Math.PI / 1.85} />
    </>
  );
}

export default function OrbScene({ collected }: { collected: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 1.4, 6.2], fov: 43 }}
      dpr={[1, 1.7]}
      shadows
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
    >
      <Scene collected={collected} />
    </Canvas>
  );
}
