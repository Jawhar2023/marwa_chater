import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// White key layout indices (which positions have white keys)
const WHITE_KEY_COUNT = 14;
const BLACK_KEY_POSITIONS = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12];

function WhiteKey({ index, totalWhite, onClick, pressed }: {
  index: number;
  totalWhite: number;
  onClick: () => void;
  pressed: boolean;
}) {
  const width = 0.22;
  const gap = 0.015;
  const step = width + gap;
  const x = index * step - (totalWhite * step) / 2 + step / 2;

  return (
    <mesh
      position={[x, pressed ? -0.015 : 0, 0]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[width, 0.08, 0.9]} />
      <meshStandardMaterial
        color={pressed ? "#c9a227" : "#f5f0e8"}
        roughness={0.04}
        metalness={0.08}
        envMapIntensity={1.2}
      />
    </mesh>
  );
}

function BlackKey({ whiteIndex, onClick, pressed }: {
  whiteIndex: number;
  onClick: () => void;
  pressed: boolean;
}) {
  const whiteWidth = 0.22;
  const whiteGap = 0.015;
  const step = whiteWidth + whiteGap;
  // Position black key between the two white keys
  const x = whiteIndex * step - (WHITE_KEY_COUNT * step) / 2 + step;

  return (
    <mesh
      position={[x, pressed ? 0.025 : 0.04, -0.17]}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      castShadow
    >
      <boxGeometry args={[0.13, 0.13, 0.55]} />
      <meshStandardMaterial
        color={pressed ? "#a67c1e" : "#0c0a06"}
        roughness={0.2}
        metalness={0.5}
        envMapIntensity={1}
      />
    </mesh>
  );
}

const LUXURY_BLACK = "#0a0806";
const LUXURY_BLACK_SHEEN = { color: LUXURY_BLACK, roughness: 0.03, metalness: 0.65, envMapIntensity: 1.8 };

function PianoBody() {
  return (
    <>
      {/* Main body - grand piano shape (sleek black) */}
      <mesh position={[0, -0.12, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.6, 0.1, 1.1]} />
        <meshStandardMaterial {...LUXURY_BLACK_SHEEN} />
      </mesh>
      {/* Back panel */}
      <mesh position={[0, 0.25, -0.55]} receiveShadow castShadow>
        <boxGeometry args={[3.6, 0.75, 0.05]} />
        <meshStandardMaterial {...LUXURY_BLACK_SHEEN} />
      </mesh>
      {/* Left side */}
      <mesh position={[-1.8, 0.05, 0]} castShadow>
        <boxGeometry args={[0.05, 0.45, 1.1]} />
        <meshStandardMaterial {...LUXURY_BLACK_SHEEN} />
      </mesh>
      {/* Right side */}
      <mesh position={[1.8, 0.05, 0]} castShadow>
        <boxGeometry args={[0.05, 0.45, 1.1]} />
        <meshStandardMaterial {...LUXURY_BLACK_SHEEN} />
      </mesh>
      {/* Gold trim line */}
      <mesh position={[0, 0.02, 0.553]}>
        <boxGeometry args={[3.62, 0.02, 0.005]} />
        <meshStandardMaterial color="#c9922a" roughness={0.08} metalness={0.92} envMapIntensity={1.2} />
      </mesh>
      {/* Legs */}
      {([-1.5, 1.5] as number[]).map((x) => (
        <mesh key={x} position={[x, -0.65, 0.35]} castShadow>
          <cylinderGeometry args={[0.04, 0.06, 1.05, 12]} />
          <meshStandardMaterial color="#080604" roughness={0.08} metalness={0.7} envMapIntensity={1.2} />
        </mesh>
      ))}
      <mesh position={[0, -0.65, -0.4]} castShadow>
        <cylinderGeometry args={[0.04, 0.06, 1.05, 12]} />
        <meshStandardMaterial color="#080604" roughness={0.08} metalness={0.7} envMapIntensity={1.2} />
      </mesh>
    </>
  );
}

function PianoScene() {
  const groupRef = useRef<THREE.Group>(null);
  const [pressedWhite, setPressedWhite] = useState<Set<number>>(new Set());
  const [pressedBlack, setPressedBlack] = useState<Set<number>>(new Set());

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.15) * 0.08;
    }
  });

  const pressWhite = (i: number) => {
    setPressedWhite((prev) => {
      const next = new Set(prev);
      next.add(i);
      setTimeout(() => setPressedWhite((p) => { const n = new Set(p); n.delete(i); return n; }), 300);
      return next;
    });
  };

  const pressBlack = (i: number) => {
    setPressedBlack((prev) => {
      const next = new Set(prev);
      next.add(i);
      setTimeout(() => setPressedBlack((p) => { const n = new Set(p); n.delete(i); return n; }), 300);
      return next;
    });
  };

  return (
    <group ref={groupRef}>
      <PianoBody />
      {/* White keys */}
      {Array.from({ length: WHITE_KEY_COUNT }).map((_, i) => (
        <WhiteKey
          key={i}
          index={i}
          totalWhite={WHITE_KEY_COUNT}
          onClick={() => pressWhite(i)}
          pressed={pressedWhite.has(i)}
        />
      ))}
      {/* Black keys */}
      {BLACK_KEY_POSITIONS.map((pos) => (
        <BlackKey
          key={pos}
          whiteIndex={pos}
          onClick={() => pressBlack(pos)}
          pressed={pressedBlack.has(pos)}
        />
      ))}
    </group>
  );
}

export default function Piano3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0.9, 3.2], fov: 38 }}
        shadows
        gl={{ antialias: true, alpha: true }}
        style={{
          background: "linear-gradient(180deg, #0c0a08 0%, #141210 40%, #0d0b09 100%)",
        }}
      >
        <ambientLight intensity={0.5} color="#1a1816" />
        <directionalLight
          position={[4, 6, 5]}
          intensity={2.2}
          castShadow
          shadow-mapSize={[2048, 2048]}
          color="#f5eed8"
        />
        <directionalLight position={[-2, 3, -1]} intensity={0.6} color="#e8dcc4" />
        <pointLight position={[0, 2.5, 2]} intensity={1.2} color="#ffecd2" />
        <pointLight position={[-1, 1, 1]} intensity={0.4} color="#fff8e8" />

        <PianoScene />

        <ContactShadows
          position={[0, -1.18, 0]}
          opacity={0.2}
          scale={8}
          blur={2.5}
          color="#050403"
        />

        <Environment preset="night" />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2.2}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}
