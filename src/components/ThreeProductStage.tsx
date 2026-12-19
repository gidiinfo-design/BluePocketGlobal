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
  /** Optional non-uniform aspect multiplier [x, y, z] */
  aspectScale?: [number, number, number];
  /** Base tilt so the product faces the camera at its best angle */
  baseTilt: [number, number, number];
  /** Optional material color tint (e.g. vegan leather brown for desk pad) */
  colorTint?: string;
}

export const HERO_3D_MODELS: ProductModelSpec[] = [
  {
    id: 'charger',
    url: '/models/phone_charger.glb',
    title: '67W GaN Fast Charger',
    category: 'Mobile Accessories',
    tagline: 'PD Fast Charging · Multi-Device Compatible · Compact & Safe',
    cornerNorm: [-0.66, 0.54],
    exitNorm: [-0.85, -0.75],
    range: [0.10, 0.24, 0.34, 0.46],
    targetSize: 2.35,
    baseTilt: [0.22, -0.35, 0],
  },
  {
    id: 'backpack',
    url: '/models/backpack.glb',
    title: 'Commuter Laptop Pack',
    category: 'Bags & Travel',
    tagline: 'Padded Tech Bay · Smart Pocket Organization · Custom Branding Ready',
    cornerNorm: [0.66, 0.54],
    exitNorm: [-0.85, -0.75],
    range: [0.40, 0.54, 0.64, 0.76],
    targetSize: 2.85,
    baseTilt: [0.12, -0.3, 0],
  },
  {
    id: 'mousepad',
    url: '/models/mouse_pad.glb',
    title: 'Workspace Desk Pad',
    category: 'IT Peripherals',
    tagline: 'Reversible Vegan Leather · 68.6 × 45 cm · Water Resistant',
    cornerNorm: [0.0, -0.62],
    exitNorm: [0.85, -0.75],
    range: [0.70, 0.82, 0.91, 1.0],
    targetSize: 3.05,
    // Match 68.6 x 45 cm (1.52:1) desk pad proportions
    aspectScale: [1.52, 1.4, 1.0],
    // Tilt +0.92 rad on X so the textured +Y top surface faces the camera cleanly
    baseTilt: [0.92, 0.14, 0],
    // Rich Saddle Brown vegan leather tint
    colorTint: '#A45B2A',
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

  // Center, normalize scale, apply real proportions, and tint textured material if specified
  const normalizedScene = useMemo(() => {
    const clone = scene.clone(true);

    if (spec.colorTint) {
      clone.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const materials = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          const clonedMaterials = materials.map((mat) => {
            const m = mat.clone();
            if ('color' in m && m.color instanceof THREE.Color) {
              m.color.set(spec.colorTint!);
            }
            if ('roughness' in m && typeof m.roughness === 'number') {
              m.roughness = 0.65;
            }
            m.needsUpdate = true;
            return m;
          });
          mesh.material = Array.isArray(mesh.material)
            ? clonedMaterials
            : clonedMaterials[0];
        }
      });
    }

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const baseScale = spec.targetSize / maxDim;
    const [ax, ay, az] = spec.aspectScale ?? [1, 1, 1];

    clone.position.set(
      -center.x * baseScale * ax,
      -center.y * baseScale * ay,
      -center.z * baseScale * az
    );
    clone.scale.set(baseScale * ax, baseScale * ay, baseScale * az);
    return clone;
  }, [scene, spec.targetSize, spec.aspectScale, spec.colorTint]);

  useFrame((_, delta) => {
    if (!groupRef.current || !spinGroupRef.current) return;

    const p = scrollProgressRef.current;
    const [enterStart, centerIn, centerOut, exitEnd] = spec.range;

    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;

    const restX = spec.cornerNorm[0] * halfW * 0.82;
    const restY = spec.cornerNorm[1] * halfH * 0.74;
    const exitX = spec.exitNorm[0] * halfW * 1.1;
    const exitY = spec.exitNorm[1] * halfH * 1.1;

    let posX = restX;
    let posY = restY;
    let posZ = -0.5;
    let scale = 0.74;
    let spinAmt = 0;

    if (p <= enterStart) {
      // Resting in corner at opening
      posX = restX;
      posY = restY;
      posZ = -0.5;
      scale = 0.74;
      spinAmt = 0;
    } else if (p < centerIn) {
      // Gliding in along a curved arc from corner to center
      const t = smoothstep(enterStart, centerIn, p);
      const arcLift = Math.sin(t * Math.PI) * 0.8;
      posX = THREE.MathUtils.lerp(restX, 0, t);
      posY = THREE.MathUtils.lerp(restY, 0.25, t) + arcLift * 0.35;
      posZ = THREE.MathUtils.lerp(-0.5, 1.15, t);
      scale = THREE.MathUtils.lerp(0.74, 1.38, t);
      spinAmt = t * 1.5;
    } else if (p <= centerOut) {
      // In center spotlight — continuous multi-axis tumble
      const t = (p - centerIn) / Math.max(0.001, centerOut - centerIn);
      posX = 0;
      posY = 0.25;
      posZ = 1.15;
      scale = 1.38;
      spinAmt = 1.5 + t * 1.2;
    } else if (p < exitEnd) {
      // Gliding out along a curved arc
      const t = smoothstep(centerOut, exitEnd, p);
      const arcDrop = Math.sin(t * Math.PI) * 0.7;
      posX = THREE.MathUtils.lerp(0, exitX, t);
      posY = THREE.MathUtils.lerp(0.25, exitY, t) - arcDrop * 0.3;
      posZ = THREE.MathUtils.lerp(1.15, -1.6, t);
      scale = THREE.MathUtils.lerp(1.38, 0.45, t);
      spinAmt = 2.7 + t * 1.2;
    } else {
      // Off-screen after exit
      posX = exitX;
      posY = exitY;
      posZ = -2.5;
      scale = 0.001;
      spinAmt = 3.9;
    }

    // Multi-axis haywire tumble at the same smooth scroll speed
    const targetRotX =
      spec.baseTilt[0] +
      (spinAmt === 0 ? 0 : Math.sin(spinAmt * 1.7) * 0.95 + spinAmt * 0.65);
    const targetRotY =
      spec.baseTilt[1] +
      (spinAmt === 0
        ? Math.sin(performance.now() * 0.001 + spec.cornerNorm[0]) * 0.14
        : spinAmt * Math.PI);
    const targetRotZ =
      spec.baseTilt[2] +
      (spinAmt === 0 ? 0 : Math.cos(spinAmt * 1.3) * 0.75 + spinAmt * 0.45);

    const damp = 1 - Math.exp(-10 * delta);
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, posX, damp);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, posY, damp);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, posZ, damp);
    const nextScale = THREE.MathUtils.lerp(groupRef.current.scale.x, scale, damp);
    groupRef.current.scale.setScalar(nextScale);

    spinGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      spinGroupRef.current.rotation.x,
      targetRotX,
      damp
    );
    spinGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      spinGroupRef.current.rotation.y,
      targetRotY,
      damp
    );
    spinGroupRef.current.rotation.z = THREE.MathUtils.lerp(
      spinGroupRef.current.rotation.z,
      targetRotZ,
      damp
    );
  });

  return (
    <group ref={groupRef} scale={0.74}>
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
      camera={{ position: [0, 0.15, 5.6], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 8, 6]} intensity={1.45} />
      <directionalLight position={[-5, -3, 4]} intensity={0.6} color="#EDF4FF" />
      <spotLight position={[0, 6, 4]} angle={0.48} penumbra={0.8} intensity={1.15} />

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
          position={[0, -1.75, 0]}
          opacity={0.28}
          scale={13}
          blur={2.4}
          far={4}
          color="#12243D"
        />
      </Suspense>
    </Canvas>
  );
};

HERO_3D_MODELS.forEach((m) => useGLTF.preload(m.url));
