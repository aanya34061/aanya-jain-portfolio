import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Grid, PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const createParticleField = (count, radius) => {
  const positions = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const stride = index * 3;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const distance = radius * (0.35 + Math.random() * 0.65);

    positions[stride] = Math.sin(phi) * Math.cos(theta) * distance;
    positions[stride + 1] = Math.sin(phi) * Math.sin(theta) * distance;
    positions[stride + 2] = Math.cos(phi) * distance;
  }

  return positions;
};

const ParticleField = ({ isMobile }) => {
  const ref = useRef(null);
  const positions = useMemo(
    () => createParticleField(isMobile ? 340 : 950, isMobile ? 7 : 10.5),
    [isMobile]
  );

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.022;
    ref.current.rotation.x += delta * 0.007;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#dbeafe"
        size={isMobile ? 0.018 : 0.014}
        sizeAttenuation
        depthWrite={false}
        opacity={isMobile ? 0.32 : 0.44}
      />
    </Points>
  );
};

const FloatingShape = ({ position, color, index, isMobile }) => {
  const ref = useRef(null);

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const time = clock.elapsedTime + index;
    ref.current.rotation.x += delta * 0.12;
    ref.current.rotation.y += delta * 0.18;
    ref.current.position.y = position[1] + Math.sin(time * 0.38) * (isMobile ? 0.05 : 0.16);
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        {index % 2 === 0 ? (
          <torusKnotGeometry args={[0.22, 0.035, 64, 8]} />
        ) : (
          <octahedronGeometry args={[0.34, 0]} />
        )}
        <meshBasicMaterial color={color} wireframe transparent opacity={isMobile ? 0.08 : 0.13} />
      </mesh>
    </group>
  );
};

const BackgroundScene = ({ isMobile }) => {
  const shapes = useMemo(
    () => [
      { position: [-4.4, 1.6, -4], color: '#22d3ee' },
      { position: [4.6, 0.7, -5.5], color: '#a855f7' },
      { position: [-3.2, -2.1, -3.6], color: '#34d399' },
      { position: [3.2, -1.9, -4.8], color: '#fbbf24' },
    ],
    []
  );

  return (
    <>
      <ambientLight intensity={0.6} />
      <ParticleField isMobile={isMobile} />

      {!isMobile && (
        <>
          <Grid
            position={[0, -3.2, -6]}
            rotation={[0, 0, 0]}
            args={[18, 18]}
            cellSize={1}
            cellThickness={0.35}
            cellColor="#164e63"
            sectionSize={4}
            sectionThickness={0.7}
            sectionColor="#334155"
            fadeDistance={16}
            fadeStrength={1.8}
          />

          {shapes.map((shape, index) => (
            <FloatingShape
              key={`${shape.color}-${shape.position.join('-')}`}
              index={index}
              isMobile={isMobile}
              {...shape}
            />
          ))}
        </>
      )}
    </>
  );
};

const StarsCanvas = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-70" aria-hidden="true" data-canvas="background-3d">
      <Canvas
        dpr={isMobile ? [1, 1.15] : [1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 58 }}
        frameloop={prefersReducedMotion ? 'demand' : 'always'}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: 'high-performance',
        }}
        performance={{ min: 0.45 }}
      >
        <Suspense fallback={null}>
          <BackgroundScene isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
