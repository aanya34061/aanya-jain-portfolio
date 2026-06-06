import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Float,
  MeshDistortMaterial,
  RoundedBox,
  Sparkles,
} from '@react-three/drei';
import * as THREE from 'three';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const screenLines = [
  { position: [-0.45, 0.26, 0.055], width: 0.78, color: '#22d3ee', delay: 0.1 },
  { position: [0.2, 0.13, 0.055], width: 1.05, color: '#a855f7', delay: 0.8 },
  { position: [-0.28, 0, 0.055], width: 0.88, color: '#34d399', delay: 1.25 },
  { position: [0.32, -0.13, 0.055], width: 0.66, color: '#fbbf24', delay: 1.75 },
  { position: [-0.16, -0.28, 0.055], width: 1.18, color: '#60a5fa', delay: 2.2 },
];

const CodeLine = ({ position, width, color, delay }) => {
  const ref = useRef(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const pulse = (Math.sin(clock.elapsedTime * 1.55 + delay) + 1) / 2;
    ref.current.scale.x = THREE.MathUtils.lerp(ref.current.scale.x, 0.45 + pulse * 0.65, 0.08);
    ref.current.material.opacity = 0.38 + pulse * 0.45;
  });

  return (
    <mesh ref={ref} position={position} scale={[width, 0.028, 0.01]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={color} transparent opacity={0.72} />
    </mesh>
  );
};

const AbstractDeveloperSphere = ({ isMobile }) => {
  const group = useRef(null);
  const ringCount = isMobile ? 2 : 3;

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.28;
    group.current.rotation.x += delta * 0.08;
  });

  return (
    <Float
      speed={isMobile ? 1 : 1.55}
      rotationIntensity={isMobile ? 0.28 : 0.55}
      floatIntensity={isMobile ? 0.8 : 1.45}
    >
      <group ref={group}>
        <mesh scale={isMobile ? 0.88 : 1}>
          <icosahedronGeometry args={[0.9, isMobile ? 2 : 3]} />
          <MeshDistortMaterial
            color="#0f172a"
            emissive="#a855f7"
            emissiveIntensity={0.42}
            distort={isMobile ? 0.18 : 0.32}
            speed={isMobile ? 0.8 : 1.35}
            roughness={0.26}
            metalness={0.55}
            transparent
            opacity={0.9}
          />
        </mesh>

        <mesh scale={isMobile ? 1.04 : 1.18}>
          <icosahedronGeometry args={[0.9, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.2} />
        </mesh>

        {Array.from({ length: ringCount }).map((_, index) => (
          <mesh
            key={index}
            rotation={[
              index * 0.72 + 0.4,
              index * 0.95 + 0.35,
              index * 0.38,
            ]}
            scale={1 + index * 0.13}
          >
            <torusGeometry args={[1.08, 0.008, 16, 80]} />
            <meshBasicMaterial
              color={index % 2 ? '#fbbf24' : '#22d3ee'}
              transparent
              opacity={index % 2 ? 0.34 : 0.42}
            />
          </mesh>
        ))}

        {!isMobile && (
          <Sparkles
            count={26}
            speed={0.42}
            opacity={0.55}
            color="#ffffff"
            size={1.8}
            scale={[2.4, 2.4, 2.4]}
          />
        )}
      </group>
    </Float>
  );
};

const CodingLaptop = ({ isMobile }) => {
  const group = useRef(null);
  const lines = useMemo(() => screenLines, []);

  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * (isMobile ? 0.05 : 0.08);
    group.current.position.y = Math.sin(clock.elapsedTime * 0.8) * (isMobile ? 0.035 : 0.055);
  });

  return (
    <Float
      speed={isMobile ? 1 : 1.3}
      rotationIntensity={isMobile ? 0.16 : 0.28}
      floatIntensity={isMobile ? 0.55 : 0.9}
    >
      <group ref={group} rotation={[0.1, -0.3, 0.03]} scale={isMobile ? 0.78 : 1}>
        <RoundedBox args={[2.34, 0.16, 1.28]} radius={0.06} smoothness={4} position={[0, -0.72, 0.32]}>
          <meshStandardMaterial
            color="#111827"
            roughness={0.32}
            metalness={0.72}
            emissive="#06b6d4"
            emissiveIntensity={0.05}
          />
        </RoundedBox>

        <RoundedBox args={[0.48, 0.012, 0.1]} radius={0.02} smoothness={3} position={[0, -0.625, 0.94]}>
          <meshStandardMaterial color="#1f2937" roughness={0.24} metalness={0.8} />
        </RoundedBox>

        <mesh position={[0, -0.54, -0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 1.9, 24]} />
          <meshStandardMaterial color="#172033" roughness={0.2} metalness={0.65} />
        </mesh>

        <group position={[0, 0.03, -0.4]} rotation={[-0.08, 0, 0]}>
          <RoundedBox args={[2.08, 1.28, 0.09]} radius={0.065} smoothness={5}>
            <meshStandardMaterial
              color="#0b1120"
              roughness={0.24}
              metalness={0.62}
              emissive="#38bdf8"
              emissiveIntensity={0.08}
            />
          </RoundedBox>

          <mesh position={[0, 0, 0.058]}>
            <planeGeometry args={[1.84, 1.02]} />
            <meshStandardMaterial
              color="#020617"
              emissive="#0ea5e9"
              emissiveIntensity={0.18}
              roughness={0.45}
            />
          </mesh>

          <mesh position={[-0.78, 0.39, 0.064]}>
            <circleGeometry args={[0.035, 18]} />
            <meshBasicMaterial color="#34d399" transparent opacity={0.86} />
          </mesh>
          <mesh position={[-0.66, 0.39, 0.064]}>
            <circleGeometry args={[0.035, 18]} />
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.82} />
          </mesh>
          <mesh position={[-0.54, 0.39, 0.064]}>
            <circleGeometry args={[0.035, 18]} />
            <meshBasicMaterial color="#fb7185" transparent opacity={0.82} />
          </mesh>

          {lines.map((line) => (
            <CodeLine key={`${line.color}-${line.delay}`} {...line} />
          ))}
        </group>
      </group>
    </Float>
  );
};

const HeroScene = ({ isMobile }) => {
  const rig = useRef(null);

  useFrame(({ clock, pointer }) => {
    if (!rig.current) return;
    const pointerX = isMobile ? 0 : pointer.x;
    const pointerY = isMobile ? 0 : pointer.y;

    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, pointerX * 0.18, 0.045);
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, -pointerY * 0.08, 0.045);
    rig.current.position.y = Math.sin(clock.elapsedTime * 0.45) * 0.06;
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <hemisphereLight color="#dbeafe" groundColor="#0f172a" intensity={0.7} />
      <pointLight position={[-3, 2.6, 4]} intensity={isMobile ? 1.6 : 2.25} color="#a855f7" />
      <pointLight position={[3, -0.5, 2.4]} intensity={isMobile ? 1.05 : 1.45} color="#22d3ee" />
      <pointLight position={[0, 2.6, -2]} intensity={0.85} color="#fbbf24" />

      <group ref={rig}>
        <group position={isMobile ? [-0.58, 0.82, 0] : [-1.45, 0.34, 0]}>
          <AbstractDeveloperSphere isMobile={isMobile} />
        </group>
        <group position={isMobile ? [0.32, -0.65, 0.18] : [1.1, -0.42, 0.16]}>
          <CodingLaptop isMobile={isMobile} />
        </group>
      </group>

      {!isMobile && (
        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={0.24}
          scale={5}
          blur={2.6}
          far={3.2}
        />
      )}
    </>
  );
};

const TechSphereCanvas = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <div className="w-full h-[380px] sm:h-[460px] lg:h-[620px]" data-canvas="hero-3d">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, isMobile ? 6.8 : 5.5], fov: isMobile ? 43 : 39 }}
        frameloop={prefersReducedMotion ? 'demand' : 'always'}
        gl={{
          alpha: true,
          antialias: !isMobile,
          powerPreference: 'high-performance',
        }}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <HeroScene isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default TechSphereCanvas;
