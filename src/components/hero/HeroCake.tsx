'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage, Environment } from '@react-three/drei';
import * as THREE from 'three';

const cakeLayers = [
  { height: 1.2, color: 0x8b4513, roughness: 0.8, metalness: 0.0 }, // Bottom chocolate layer
  { height: 0.3, color: 0xf5f5dc, roughness: 0.9, metalness: 0.0 }, // Frosting
  { height: 1.0, color: 0xcd853f, roughness: 0.8, metalness: 0.0 }, // Middle cake layer
  { height: 0.3, color: 0xf5f5dc, roughness: 0.9, metalness: 0.0 }, // Frosting
  { height: 1.2, color: 0x8b4513, roughness: 0.8, metalness: 0.0 }, // Top cake layer
  { height: 0.5, color: 0xf5f5dc, roughness: 0.9, metalness: 0.0 }, // Top frosting
];

const decorations: Array<{ angle: number; radius: number; height: number; type: 'flower' | 'berry' }> = [
  { angle: 0, radius: 1.8, height: 4.2, type: 'flower' },
  { angle: 72, radius: 1.8, height: 4.2, type: 'flower' },
  { angle: 144, radius: 1.8, height: 4.2, type: 'flower' },
  { angle: 216, radius: 1.8, height: 4.2, type: 'flower' },
  { angle: 288, radius: 1.8, height: 4.2, type: 'flower' },
  { angle: 30, radius: 1.2, height: 4.5, type: 'berry' },
  { angle: 90, radius: 1.2, height: 4.5, type: 'berry' },
  { angle: 150, radius: 1.2, height: 4.5, type: 'berry' },
  { angle: 210, radius: 1.2, height: 4.5, type: 'berry' },
  { angle: 270, radius: 1.2, height: 4.5, type: 'berry' },
  { angle: 330, radius: 1.2, height: 4.5, type: 'berry' },
];

function CakeLayer({ 
  radius = 2, 
  height = 1, 
  y = 0, 
  color = 0x8b4513, 
  roughness = 0.8, 
  metalness = 0.0,
  isFrosting = false 
}: { 
  radius?: number; 
  height?: number; 
  y?: number; 
  color?: number; 
  roughness?: number; 
  metalness?: number;
  isFrosting?: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={[0, y + height / 2, 0]}
      castShadow
      receiveShadow
    >
      <cylinderGeometry args={[radius, radius, height, 32, 1, true]} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        transparent={isFrosting}
        opacity={isFrosting ? 0.95 : 1}
      />
    </mesh>
  );
}

function FrostingDetail({ y, radius = 2.05 }: { y: number; radius?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group position={[0, y, 0]}>
      {/* Frosting swirls on top edge */}
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
      >
        <torusGeometry args={[radius, 0.08, 8, 32]} />
        <meshStandardMaterial color={0xf5f5dc} roughness={0.9} metalness={0.0} />
      </mesh>
      {/* Drip effect */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius - 0.05, 0.15, 32, 1, true]} />
        <meshStandardMaterial color={0xf5f5dc} roughness={0.9} metalness={0.0} transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

function Decoration({ 
  angle, 
  radius, 
  height, 
  type 
}: { 
  angle: number; 
  radius: number; 
  height: number; 
  type: 'flower' | 'berry';
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const rad = THREE.MathUtils.degToRad(angle);
  const x = Math.cos(rad) * radius;
  const z = Math.sin(rad) * radius;

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
      meshRef.current.position.y = height + Math.sin(state.clock.getElapsedTime() * 2 + angle) * 0.03;
    }
  });

  if (type === 'flower') {
    return (
      <group position={[x, height, z]} ref={meshRef}>
        {/* Flower petals */}
        <mesh castShadow>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial color={0xff6b9d} roughness={0.7} metalness={0.1} />
        </mesh>
        <mesh castShadow position={[0.3, 0, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color={0xff6b9d} roughness={0.7} metalness={0.1} />
        </mesh>
        <mesh castShadow position={[-0.3, 0, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color={0xff6b9d} roughness={0.7} metalness={0.1} />
        </mesh>
        <mesh castShadow position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color={0xff6b9d} roughness={0.7} metalness={0.1} />
        </mesh>
        <mesh castShadow position={[0, -0.3, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color={0xff6b9d} roughness={0.7} metalness={0.1} />
        </mesh>
        {/* Center */}
        <mesh position={[0, 0, 0.2]} castShadow>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color={0xffd700} roughness={0.3} metalness={0.8} />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[x, height, z]} ref={meshRef}>
      <mesh castShadow>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color={0x8b0000} roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color={0xff6b9d} roughness={0.8} metalness={0.0} />
      </mesh>
    </group>
  );
}

function FloatingParticles() {
  const particles = useRef<THREE.Points>(null);
  const [positions] = useState(() => {
    const pos = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const radius = 3 + Math.random() * 4;
      const angle = Math.random() * Math.PI * 2;
      const height = Math.random() * 6;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  });

  useFrame((state) => {
    if (particles.current) {
      particles.current.rotation.y += 0.0001;
      const positionsArray = particles.current.geometry.attributes.position.array;
      const time = state.clock.getElapsedTime();
      
      for (let i = 0; i < 200; i++) {
        positionsArray[i * 3 + 1] += Math.sin(time * 0.5 + i) * 0.001;
        if (positionsArray[i * 3 + 1] > 6) positionsArray[i * 3 + 1] = 0;
        if (positionsArray[i * 3 + 1] < 0) positionsArray[i * 3 + 1] = 6;
      }
      particles.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ffd700"
        size={0.02}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function CakeModel() {
  return (
    <group>
      {/* Base plate */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <cylinderGeometry args={[2.5, 2.5, 0.2, 32]} />
        <meshStandardMaterial color={0xc9a876} roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Cake layers */}
      {cakeLayers.map((layer, index) => {
        const y = cakeLayers.slice(0, index).reduce((sum, l) => sum + l.height, 0);
        return (
          <CakeLayer
            key={index}
            radius={2}
            height={layer.height}
            y={y}
            color={layer.color}
            roughness={layer.roughness}
            metalness={layer.metalness}
            isFrosting={layer.height < 0.5}
          />
        );
      })}

      {/* Frosting details between layers */}
      {cakeLayers.map((layer, index) => {
        if (layer.height < 0.5) return null;
        const y = cakeLayers.slice(0, index + 1).reduce((sum, l) => sum + l.height, 0) - layer.height / 2;
        return <FrostingDetail key={`frosting-${index}`} y={y} radius={2.05} />;
      })}

      {/* Decorations */}
      {decorations.map((dec, index) => (
        <Decoration key={index} {...dec} />
      ))}

      {/* Top center decoration */}
      <group position={[0, 5.2, 0]}>
        <mesh castShadow>
          <coneGeometry args={[0.4, 1.5, 16]} />
          <meshStandardMaterial color={0xffd700} roughness={0.2} metalness={0.8} />
        </mesh>
      </group>

      <FloatingParticles />
    </group>
  );
}

function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 3, 7], fov: 35 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      style={{ touchAction: 'none' }}
    >
      <color attach="background" args={["#000000"]} />
      
      <Stage
        environment="studio"
        preset="rembrandt"
        intensity={1.2}
      >
        <CakeModel />
      </Stage>

      <Environment
        background={false}
        preset="studio"
      />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={true}
        autoRotateSpeed={0.3}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.2}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
      />
    </Canvas>
  );
}

export default function HeroCake() {
  return (
    <div className="relative w-full h-full min-h-[600px]">
      <HeroCanvas />
      <div className="absolute inset-0 bg-gradient-to-t from-eclat-cream/60 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(29,27,25,0.3)_100%)] pointer-events-none" />
    </div>
  );
}