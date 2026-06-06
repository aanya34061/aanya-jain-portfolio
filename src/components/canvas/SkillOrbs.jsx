import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Billboard, Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const fallbackTechnologies = [
  { name: 'React', color: '#22d3ee' },
  { name: 'Flutter', color: '#38bdf8' },
  { name: 'Firebase', color: '#fbbf24' },
  { name: 'Python', color: '#60a5fa' },
  { name: 'FastAPI', color: '#34d399' },
  { name: 'AI', color: '#fb7185' },
];

const buildPositions = (count, isMobile) => {
  if (isMobile) {
    const mobilePositions = [
      [-1.1, 0.95, 0],
      [1.1, 0.95, -0.12],
      [-1.1, 0.04, 0.08],
      [1.1, 0.04, -0.08],
      [-1.1, -0.86, 0.06],
      [1.1, -0.86, -0.06],
    ];
    return mobilePositions.slice(0, count);
  }

  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
    return [
      Math.cos(angle) * 2.28,
      Math.sin(angle) * 1.08,
      Math.sin(angle * 1.4) * 0.34,
    ];
  });
};

const SkillOrb = ({ tech, position, index, isMobile }) => {
  const group = useRef(null);
  const orb = useRef(null);
  const [hovered, setHovered] = useState(false);
  const basePosition = useMemo(() => new THREE.Vector3(...position), [position]);
  const color = useMemo(() => new THREE.Color(tech.color), [tech.color]);

  useFrame(({ clock }, delta) => {
    if (!group.current || !orb.current) return;

    const time = clock.elapsedTime + index * 0.74;
    const targetScale = hovered && !isMobile ? 1.18 : 1;

    group.current.position.x = basePosition.x + Math.sin(time * 0.32) * (isMobile ? 0.025 : 0.06);
    group.current.position.y = basePosition.y + Math.sin(time * 0.72) * (isMobile ? 0.055 : 0.1);
    group.current.rotation.y += delta * (hovered ? 1.05 : 0.36);
    group.current.rotation.x += delta * 0.12;
    group.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);

    orb.current.material.emissiveIntensity = THREE.MathUtils.lerp(
      orb.current.material.emissiveIntensity,
      hovered ? 0.82 : 0.34,
      0.08
    );
  });

  return (
    <group
      ref={group}
      position={position}
      onPointerOver={(event) => {
        event.stopPropagation();
        if (!isMobile) setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <Float speed={isMobile ? 0.8 : 1.2} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh ref={orb} castShadow>
          <icosahedronGeometry args={[0.42, 2]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.34}
            roughness={0.26}
            metalness={0.38}
            transparent
            opacity={0.92}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.4, 0, 0]} scale={hovered && !isMobile ? 1.12 : 1}>
          <torusGeometry args={[0.56, 0.01, 12, 72]} />
          <meshBasicMaterial color={tech.color} transparent opacity={hovered && !isMobile ? 0.78 : 0.36} />
        </mesh>

        <mesh rotation={[0.35, 0.8, 0.25]} scale={1.08}>
          <octahedronGeometry args={[0.51, 0]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={hovered && !isMobile ? 0.2 : 0.1} />
        </mesh>
      </Float>

      <Billboard position={[0, -0.72, 0]}>
        <Text
          fontSize={isMobile ? 0.13 : 0.16}
          color="#f8fafc"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.2}
          outlineWidth={0.008}
          outlineColor="#020617"
        >
          {tech.name}
        </Text>
      </Billboard>
    </group>
  );
};

const SkillField = ({ technologies, isMobile }) => {
  const rig = useRef(null);
  const positions = useMemo(
    () => buildPositions(technologies.length, isMobile),
    [isMobile, technologies.length]
  );

  useFrame(({ pointer }) => {
    if (!rig.current) return;

    const pointerX = isMobile ? 0 : pointer.x;
    const pointerY = isMobile ? 0 : pointer.y;
    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, pointerX * 0.1, 0.05);
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, -pointerY * 0.04, 0.05);
  });

  return (
    <>
      <ambientLight intensity={0.72} />
      <pointLight position={[-3, 2.5, 4]} intensity={1.55} color="#a855f7" />
      <pointLight position={[3, -1, 3]} intensity={1.2} color="#22d3ee" />

      <group ref={rig}>
        {technologies.map((tech, index) => (
          <SkillOrb
            key={tech.name}
            tech={tech}
            index={index}
            isMobile={isMobile}
            position={positions[index]}
          />
        ))}
      </group>
    </>
  );
};

const SkillOrbsCanvas = ({ technologies = fallbackTechnologies }) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <Canvas
      dpr={isMobile ? [1, 1.2] : [1, 1.65]}
      camera={{ position: [0, 0, isMobile ? 5.1 : 5.4], fov: isMobile ? 47 : 42 }}
      frameloop={prefersReducedMotion ? 'demand' : 'always'}
      gl={{
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      }}
      performance={{ min: 0.5 }}
    >
      <Suspense fallback={null}>
        <SkillField technologies={technologies} isMobile={isMobile} />
      </Suspense>
    </Canvas>
  );
};

export default SkillOrbsCanvas;
