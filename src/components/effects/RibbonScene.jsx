"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * Abstract satin ribbon — a parametric strip swept along a curve with a
 * travelling twist. Geometry is rebuilt on the CPU each frame (≈2.5k verts),
 * which is cheap and keeps the scene dependency-free (no models, no HDRIs).
 */
const ACROSS = 10;
const _n = new THREE.Vector3();
const _b = new THREE.Vector3();
const _v = new THREE.Vector3();

/** Rebuilds ribbon vertices for time `t` (runs outside React render). */
function updateRibbon(geo, centers, frames, { width, twist, segments }, t) {
  const pos = geo.attributes.position;
  let k = 0;
  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    // taper the ends; travelling twist + gentle breathing wave
    const taper = Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.6;
    const w = width * (0.25 + 0.75 * taper);
    const angle = twist * Math.sin(u * Math.PI * 1.4 + t) + u * 1.2;
    _n.copy(frames.normals[i]).multiplyScalar(Math.cos(angle));
    _b.copy(frames.binormals[i]).multiplyScalar(Math.sin(angle));
    _n.add(_b);
    const lift = Math.sin(u * 6 + t * 1.3) * 0.06;
    for (let j = 0; j <= ACROSS; j++) {
      _v.copy(centers[i]).addScaledVector(_n, (j / ACROSS - 0.5) * w);
      pos.setXYZ(k++, _v.x, _v.y + lift, _v.z);
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

/**
 * Abstract satin ribbon — a parametric strip swept along a curve with a
 * travelling twist. Vertices (~2.5k) are rebuilt on the CPU each frame, which
 * is cheap and keeps the scene asset-free (no models, no HDR downloads).
 */
function Ribbon({ points, width = 1, segments = 220, twist = 2.2, speed = 0.25, phase = 0, color = "#5a1612" }) {
  const mesh = useRef();
  const { centers, frames } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.5);
    return { centers: curve.getSpacedPoints(segments), frames: curve.computeFrenetFrames(segments, false) };
  }, [points, segments]);

  useFrame((state) => {
    if (!mesh.current) return;
    updateRibbon(mesh.current.geometry, centers, frames, { width, twist, segments }, state.clock.elapsedTime * speed + phase);
  });

  return (
    <mesh ref={mesh} frustumCulled={false}>
      <planeGeometry args={[1, 1, ACROSS, segments]} />
      <meshPhysicalMaterial
        color={color}
        roughness={0.42}
        metalness={0.15}
        clearcoat={0.8}
        clearcoatRoughness={0.3}
        sheen={1}
        sheenColor="#c8563a"
        sheenRoughness={0.35}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function PointerLight() {
  const light = useRef();
  useFrame((state) => {
    const { x, y } = state.pointer;
    light.current.position.x = THREE.MathUtils.lerp(light.current.position.x, x * 4 + 1, 0.05);
    light.current.position.y = THREE.MathUtils.lerp(light.current.position.y, y * 3 + 1.5, 0.05);
  });
  return <pointLight ref={light} position={[1, 1.5, 3]} intensity={12} distance={12} color="#ff9a62" />;
}

function Rig() {
  useFrame((state) => {
    const { x, y } = state.pointer;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x * 0.35, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, y * 0.25, 0.04);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

const MAIN = [
  [-3.6, -1.6, -0.6],
  [-1.6, -0.6, 0.4],
  [0.2, 0.5, 0.2],
  [1.8, 1.1, -0.4],
  [3.4, 0.6, 0.2],
  [4.6, -0.6, 0.6],
];
const SECOND = [
  [-2.6, -2.4, -1.2],
  [-0.6, -1.4, -0.4],
  [1.2, -0.4, 0.3],
  [2.8, 0.2, -0.2],
  [4.4, -0.4, -0.6],
];

export default function RibbonScene({ active = true, onReady }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 7], fov: 34 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power", preserveDrawingBuffer: false }}
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[-4, 5, 3]} intensity={1.6} color="#ffb07a" />
      <directionalLight position={[5, -2, -2]} intensity={1.2} color="#a33c27" />
      <PointerLight />
      <Rig />
      <Ribbon points={MAIN} width={1.35} twist={1.6} speed={0.22} />
      <Ribbon points={SECOND} width={0.55} twist={2.4} speed={0.3} phase={1.7} color="#43100d" />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={3} color="#ffb48a" position={[-3, 3, 4]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#a33c27" position={[4, -1, 3]} scale={[4, 4, 1]} />
        <Lightformer form="ring" intensity={2} color="#e87948" position={[0, 4, -4]} scale={3} />
      </Environment>
    </Canvas>
  );
}
