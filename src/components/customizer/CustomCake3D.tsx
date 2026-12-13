'use client';

import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { ErrorBoundary } from '../ui/ErrorBoundary';

interface CustomCake3DProps {
  tiers: number;
  flavor: string;
  frostingColor: string;
  size: string;
}

const flavorColors: Record<string, { cake: number; frosting: number }> = {
  'Vanilla Bean': { cake: 0xf5f0e1, frosting: 0xfff8f0 },
  'Chocolate': { cake: 0x3d2b1f, frosting: 0x2d1b10 },
  'Red Velvet': { cake: 0x8b1a1a, frosting: 0xfff0f0 },
  'Lemon': { cake: 0xfff9b0, frosting: 0xfffef0 },
  'Strawberry': { cake: 0xffd1dc, frosting: 0xfff0f5 },
  'Pistachio': { cake: 0xa8d5a8, frosting: 0xe8f5e8 },
  'Salted Caramel': { cake: 0xd4a574, frosting: 0xecd9c0 },
  'Dark Chocolate 70%': { cake: 0x1a1008, frosting: 0x150d06 },
  'White Chocolate': { cake: 0xfff8f0, frosting: 0xfffff0 },
  'Honey Lavender': { cake: 0xf5f0e8, frosting: 0xf0e8ff },
};

const frostingColors: Record<string, number> = {
  'Ivory': 0xfff8f0,
  'White': 0xffffff,
  'Blush Pink': 0xffd1dc,
  'Soft Peach': 0xffdab9,
  'Lavender': 0xe6e6fa,
  'Mint Green': 0x98ff98,
  'Pale Blue': 0xb0e0e6,
  'Gold': 0xffd700,
  'Rose Gold': 0xe8b4b4,
  'Chocolate': 0x3d2b1f,
};

const tierHeights = {
  'Intimate (6")': 1.2,
  'Classic (8")': 1.2,
  'Grand (10")': 1.3,
  'Two-Tier': 1.2,
  'Three-Tier': 1.1,
};

const tierRadii = {
  'Intimate (6")': 1.5,
  'Classic (8")': 2,
  'Grand (10")': 2.5,
  'Two-Tier': 2,
  'Three-Tier': 2.5,
};

function Tier({ 
  index, 
  totalTiers, 
  radius, 
  height, 
  y, 
  cakeColor, 
  frostingColor,
  isTopTier 
}: { 
  index: number; 
  totalTiers: number; 
  radius: number; 
  height: number; 
  y: number; 
  cakeColor: number; 
  frostingColor: number;
  isTopTier: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  const cakeHeight = height * 0.8;
  const frostingHeight = height * 0.2;

  return (
    <group ref={groupRef} position={[0, y, 0]}>
      {/* Cake body */}
      <mesh position={[0, cakeHeight / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, cakeHeight, 32, 1, true]} />
        <meshStandardMaterial 
          color={cakeColor} 
          roughness={0.85} 
          metalness={0.0} 
        />
      </mesh>

      {/* Frosting layer */}
      <mesh position={[0, cakeHeight + frostingHeight / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius + 0.02, radius + 0.02, frostingHeight, 32, 1, true]} />
        <meshStandardMaterial 
          color={frostingColor} 
          roughness={0.9} 
          metalness={0.0} 
        />
      </mesh>

      {/* Frosting swirls on top edge */}
      <mesh position={[0, cakeHeight + frostingHeight, 0]} castShadow receiveShadow>
        <torusGeometry args={[radius + 0.02, 0.04, 8, 32]} />
        <meshStandardMaterial color={frostingColor} roughness={0.9} metalness={0.0} />
      </mesh>

      {/* Drip effect */}
      <mesh position={[0, cakeHeight + frostingHeight / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius + 0.02, radius + 0.05, 0.08, 32, 1, true]} />
        <meshStandardMaterial color={frostingColor} roughness={0.9} metalness={0.0} transparent opacity={0.7} />
      </mesh>

      {isTopTier && (
        <>
          {/* Top center decoration */}
          <group position={[0, cakeHeight + frostingHeight + 0.15, 0]}>
            <mesh castShadow>
              <coneGeometry args={[0.25, 0.8, 16]} />
              <meshStandardMaterial color={0xffd700} roughness={0.2} metalness={0.8} />
            </mesh>
          </group>

          {/* Flowers on top tier */}
          <group position={[0, cakeHeight + frostingHeight + 0.3, 0]}>
            {[0, 72, 144, 216, 288].map((angle, i) => {
              const rad = THREE.MathUtils.degToRad(angle);
              const r = radius * 0.5;
              return (
                <group key={i} position={[Math.cos(rad) * r, 0, Math.sin(rad) * r]}>
                  <mesh castShadow>
                    <sphereGeometry args={[0.15, 12, 12]} />
                    <meshStandardMaterial color={0xff6b9d} roughness={0.7} metalness={0.1} />
                  </mesh>
                  <mesh position={[0.2, 0, 0]} castShadow>
                    <sphereGeometry args={[0.1, 8, 8]} />
                    <meshStandardMaterial color={0xff6b9d} roughness={0.7} metalness={0.1} />
                  </mesh>
                  <mesh position={[-0.2, 0, 0]} castShadow>
                    <sphereGeometry args={[0.1, 8, 8]} />
                    <meshStandardMaterial color={0xff6b9d} roughness={0.7} metalness={0.1} />
                  </mesh>
                  <mesh position={[0, 0, 0.2]} castShadow>
                    <sphereGeometry args={[0.08, 6, 6]} />
                    <meshStandardMaterial color={0xffd700} roughness={0.3} metalness={0.8} />
                  </mesh>
                </group>
              );
            })}
          </group>
        </>
      )}

      {/* Gold leaf accents on 2nd+ tiers */}
      {index > 0 && (
        <group position={[0, cakeHeight / 2, 0]}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = THREE.MathUtils.degToRad(angle);
            return (
              <mesh key={i} position={[Math.cos(rad) * (radius + 0.03), 0, Math.sin(rad) * (radius + 0.03)]} castShadow>
                <planeGeometry args={[0.15, 0.3]} />
                <meshStandardMaterial 
                  color={0xffd700} 
                  roughness={0.1} 
                  metalness={0.9} 
                  side={THREE.DoubleSide}
                  transparent 
                  opacity={0.8}
                />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Support dowels between tiers (visible only on multi-tier) */}
      {index < totalTiers - 1 && (
        <group position={[0, height, 0]}>
          {[0, 120, 240].map((angle, i) => {
            const rad = THREE.MathUtils.degToRad(angle);
            return (
              <mesh key={i} position={[Math.cos(rad) * radius * 0.3, 0, Math.sin(rad) * radius * 0.3]} castShadow>
                <cylinderGeometry args={[0.04, 0.04, 0.15, 8]} />
                <meshStandardMaterial color={0x8b7355} roughness={0.8} metalness={0.0} />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
}

function BasePlate({ radius }: { radius: number }) {
  return (
    <mesh position={[0, -0.05, 0]} receiveShadow>
      <cylinderGeometry args={[radius + 0.3, radius + 0.3, 0.1, 32]} />
      <meshStandardMaterial color={0xc9a876} roughness={0.4} metalness={0.3} />
    </mesh>
  );
}

function FloatingParticles() {
  const particles = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (particles.current) {
      particles.current.rotation.y += delta * 0.02;
      const positionsArray = particles.current.geometry.attributes.position.array;
      const time = performance.now() * 0.001;
      
      for (let i = 0; i < 150; i++) {
        positionsArray[i * 3 + 1] += Math.sin(time * 0.5 + i) * 0.001;
        if (positionsArray[i * 3 + 1] > 8) positionsArray[i * 3 + 1] = 0;
        if (positionsArray[i * 3 + 1] < 0) positionsArray[i * 3 + 1] = 8;
      }
      particles.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const positions = useMemo(() => {
    const pos = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i++) {
      const radius = 4 + Math.random() * 3;
      const angle = Math.random() * Math.PI * 2;
      const height = Math.random() * 8;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ffd700"
        size={0.015}
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

function CustomCakeModel({ 
  tiers, 
  flavor, 
  frostingColor, 
  size 
}: CustomCake3DProps) {
  const flavorColor = flavorColors[flavor] || flavorColors['Vanilla Bean'];
  const frostingColorValue = frostingColors[frostingColor] || frostingColors['Ivory'];
  
  const baseRadius = tierRadii[size as keyof typeof tierRadii] || 2;
  const baseHeight = tierHeights[size as keyof typeof tierHeights] || 1.2;

  const tierConfigs = useMemo(() => {
    const configs: Array<{ radius: number; height: number; y: number; isTopTier: boolean }> = [];
    for (let i = 0; i < tiers; i++) {
      let radius, height, y;
      
      if (tiers === 1) {
        radius = baseRadius;
        height = baseHeight;
        y = height / 2;
      } else if (tiers === 2) {
        radius = i === 0 ? baseRadius : baseRadius * 0.65;
        height = baseHeight;
        y = i === 0 ? height / 2 : height + height / 2;
      } else if (tiers === 3) {
        radius = i === 0 ? baseRadius : i === 1 ? baseRadius * 0.65 : baseRadius * 0.4;
        height = baseHeight;
        y = i === 0 ? height / 2 : i === 1 ? height + height / 2 : height * 2 + height / 2;
      }
      
      configs.push({ radius: radius!, height: height!, y: y!, isTopTier: i === tiers - 1 });
    }
    return configs;
  }, [tiers, baseRadius, baseHeight]);

  return (
    <group>
      <BasePlate radius={baseRadius} />
      
      {tierConfigs.map((config, index) => (
        <Tier
          key={index}
          index={index}
          totalTiers={tiers}
          radius={config.radius}
          height={config.height}
          y={config.y}
          cakeColor={flavorColor.cake}
          frostingColor={frostingColorValue}
          isTopTier={config.isTopTier}
        />
      ))}

      <FloatingParticles />
    </group>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.6} color="#fff8f0" />
      <directionalLight position={[5, 10, 7]} intensity={1.2} color="#fffef5" castShadow>
        <orthographicCamera attach="shadow-camera" args={[-8, 8, 8, -8, 0.1, 30]} />
      </directionalLight>
      <directionalLight position={[-5, 8, -7]} intensity={0.5} color="#ffe8e8" />
      <spotLight position={[0, 12, 0]} angle={0.4} penumbra={0.5} intensity={0.8} color="#fff8f0" castShadow>
        <orthographicCamera attach="shadow-camera" args={[-5, 5, 5, -5, 0.1, 20]} />
      </spotLight>
      <Lightformer 
        form="rect" 
        intensity={2} 
        color="#fff8f0" 
        position={[0, 6, 4]} 
        target={[0, 2, 0]} 
        scale={4}
      />
    </>
  );
}

export default function CustomCake3D({ 
  tiers, 
  flavor, 
  frostingColor, 
  size 
}: CustomCake3DProps) {
  const cameraDistance = useMemo(() => {
    if (tiers === 1) return 8;
    if (tiers === 2) return 10;
    return 12;
  }, [tiers]);

  const cameraHeight = useMemo(() => {
    if (tiers === 1) return 2.5;
    if (tiers === 2) return 3.5;
    return 4.5;
  }, [tiers]);

  return (
    <div className="w-full h-full min-h-[500px]">
      <ErrorBoundary>
        <Canvas
          camera={{ position: [0, cameraHeight, cameraDistance], fov: 35 }}
          gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
          style={{ touchAction: 'none' }}
        >
          <color attach="background" args={["#000000"]} />
          <Suspense fallback={null}>
            <Lighting />
          </Suspense>
          <Stage
            preset="rembrandt"
            intensity={1.5}
          >
            <CustomCakeModel 
              tiers={tiers} 
              flavor={flavor} 
              frostingColor={frostingColor} 
              size={size}
            />
          </Stage>

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minZoom={0.8}
            maxZoom={2.5}
            autoRotate={true}
            autoRotateSpeed={0.2}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}