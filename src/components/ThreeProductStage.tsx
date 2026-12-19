import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows, useGLTF, Float } from '@react-three/drei';
import * as THREE from 'three';

export interface ProductModelSpec {
  id: string;
  url: string;
  title: string;
  category: string;
  tagline: string;
  /** Resting position in normalized viewport coords (-1..1) at scroll=0 */
  cornerNorm: [number, number];
  /** Exit position in normalized viewport coords */
  exitNorm: [number, number];
  /** [enterStart, centerIn, centerOut, exitEnd] in 0..1 scroll progress */
  range: [number, number, number, number];
  /** Target normalized size in Three.js world units */
  targetSize: number;
  /** Base tilt so the product faces the camera at its best angle */
  baseTilt: [number, number, number];
}

export const HERO_3D_MODELS: ProductModelSpec[] = [
  {
    id: 'charger',
    url: '/models/phone_charger.glb',
    title: '67W GaN Fast Charger',
    category: 'Mobile Accessories',
    tagline: 'PD Fast Charging · Multi-Device Compatible · Compact & Safe',
    cornerNorm: [-0.68, 0.56],
    exitNorm: [-0.85, -0.75],
    range: [0.10, 0.24, 0.34, 0.46],
    targetSize: 1.75,
    baseTilt: [0.22, -0.35, 0],
  },
  {
    id: 'backpack',
    url: '/models/backpack.glb',
    title: 'Commuter Laptop Pack',
    category: 'Bags & Travel',
    tagline: 'Padded Tech Bay · Smart Pocket Organization · Custom Branding Ready',
    cornerNorm: [0.68, 0.56],
    exitNorm: [-0.85, -0.75],
    range: [0.40, 0.54, 0.64, 0.76],
    targetSize: 2.15,
    baseTilt: [0.12, -0.3, 0],
  },
  {
    id: 'mousepad',
    url: '/models/mouse_pad.glb',
    title: 'Workspace Desk Pad',
    category: 'IT Peripherals',
    tagline: 'Reversible Vegan Leather · Water Resistant · Smooth Mouse Glide',
    cornerNorm: [0.0, -0.66],
    exitNorm: [0.85, -0.75],
    range: [0.70, 0.82, 0.91, 1.0],
    targetSize: 2.25,
    baseTilt: [0.55, 0.2, 0],
  },
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

interface NormalizedGlbProps {
  spec: ProductModelSpec;
  scrollProgressRef: React.MutableRefObject<number>;
}

const NormalizedGlbModel: React.FC<NormalizedGlbProps> = ({
  spec,
  scrollProgressRef,
}) => {
  const { scene } = useGLTF(spec.url);
  const groupRef = useRef<THREE.Group>(null);
  const spinGroupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  // Center and normalize model scale once
  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scaleFactor = spec.targetSize / maxDim;

    clone.position.set(
      -center.x * scaleFactor,
      -center.y * scaleFactor,
      -center.z * scaleFactor
    );
    clone.scale.setScalar(scaleFactor);
    return clone;
  }, [scene, spec.targetSize]);

  useFrame((_, delta) => {
    if (!groupRef.current || !spinGroupRef.current) return;

    const p = scrollProgressRef.current;
    const [enterStart, centerIn, centerOut, exitEnd] = spec.range;

    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;

    const restX = spec.cornerNorm[0] * halfW * 0.86;
    const restY = spec.cornerNorm[1] * halfH * 0.78;
    const exitX = spec.exitNorm[0] * halfW * 1.1;
    const exitY = spec.exitNorm[1] * halfH * 1.1;

    let posX = restX;
    let posY = restY;
    let posZ = -0.8;
    let scale = 0.56;
    let spinY = 0;

    if (p <= enterStart) {
      // Resting in corner at opening
      posX = restX;
      posY = restY;
      posZ = -0.8;
      scale = 0.56;
      spinY = Math.sin(performance.now() * 0.001 + spec.cornerNorm[0]) * 0.15;
    } else if (p < centerIn) {
      // Gliding in along a curved arc from corner to center
      const t = smoothstep(enterStart, centerIn, p);
      const arcLift = Math.sin(t * Math.PI) * 0.75;
      posX = THREE.MathUtils.lerp(restX, 0, t);
      posY = THREE.MathUtils.lerp(restY, 0.35, t) + arcLift * 0.35;
      posZ = THREE.MathUtils.lerp(-0.8, 0.9, t);
      scale = THREE.MathUtils.lerp(0.56, 1.12, t);
      spinY = THREE.MathUtils.lerp(0, Math.PI * 1.5, t);
    } else if (p <= centerOut) {
      // In center spotlight — continuous smooth spin
      const t = (p - centerIn) / Math.max(0.001, centerOut - centerIn);
      posX = 0;
      posY = 0.35;
      posZ = 0.9;
      scale = 1.12;
      spinY = Math.PI * 1.5 + t * Math.PI * 1.2;
    } else if (p < exitEnd) {
      // Gliding out along a curved arc
      const t = smoothstep(centerOut, exitEnd, p);
      const arcDrop = Math.sin(t * Math.PI) * 0.65;
      posX = THREE.MathUtils.lerp(0, exitX, t);
      posY = THREE.MathUtils.lerp(0.35, exitY, t) - arcDrop * 0.3;
      posZ = THREE.MathUtils.lerp(0.9, -1.6, t);
      scale = THREE.MathUtils.lerp(1.12, 0.35, t);
      spinY = Math.PI * 2.7 + t * Math.PI * 1.2;
    } else {
      // Off-screen after exit
      posX = exitX;
      posY = exitY;
      posZ = -2.5;
      scale = 0.001;
    }

    // Smoothly damp toward target transform
    const damp = 1 - Math.exp(-10 * delta);
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, posX, damp);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, posY, damp);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, posZ, damp);
    const nextScale = THREE.MathUtils.lerp(groupRef.current.scale.x, scale, damp);
    groupRef.current.scale.setScalar(nextScale);

    spinGroupRef.current.rotation.x = spec.baseTilt[0];
    spinGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      spinGroupRef.current.rotation.y,
      spec.baseTilt[1] + spinY,
      damp
    );
    spinGroupRef.current.rotation.z = spec.baseTilt[2];
  });

  return (
    <group ref={groupRef} scale={0.56}>
      <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.22}>
        <group ref={spinGroupRef}>
          <primitive object={normalizedScene} />
        </group>
      </Float>
    </group>
  );
};

interface ThreeProductStageProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

export const ThreeProductStage: React.FC<ThreeProductStageProps> = ({
  scrollProgressRef,
}) => {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.15, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 6]} intensity={1.4} />
      <directionalLight position={[-5, -3, 4]} intensity={0.55} color="#EDF4FF" />
      <spotLight position={[0, 6, 4]} angle={0.45} penumbra={0.8} intensity={1.1} />

      <Suspense fallback={null}>
        <Environment preset="city" />
        {HERO_3D_MODELS.map((spec) => (
          <NormalizedGlbModel
            key={spec.id}
            spec={spec}
            scrollProgressRef={scrollProgressRef}
          />
        ))}
        <ContactShadows
          position={[0, -1.65, 0]}
          opacity={0.28}
          scale={12}
          blur={2.4}
          far={4}
          color="#12243D"
        />
      </Suspense>
    </Canvas>
  );
};

HERO_3D_MODELS.forEach((m) => useGLTF.preload(m.url));
