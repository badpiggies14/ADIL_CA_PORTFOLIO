"use client";

import { Grid } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useGameStore } from "./useGameStore";

const CHUNK_LENGTH = 20;
const CHUNK_COUNT = 8;

function TrackChunk({ index }: { index: number }) {
  const group = useRef<THREE.Group>(null);
  const speedRef = useRef(8);
  const phaseRef = useRef(useGameStore.getState().phase);

  useFrame((_, delta) => {
    const state = useGameStore.getState();
    speedRef.current = state.speed;
    phaseRef.current = state.phase;
    if (!group.current || phaseRef.current !== "playing") return;
    group.current.position.z -= speedRef.current * delta;
    if (group.current.position.z < -CHUNK_LENGTH * 2) {
      group.current.position.z += CHUNK_LENGTH * CHUNK_COUNT;
    }
  });

  return (
    <group ref={group} position={[0, 0, index * CHUNK_LENGTH - CHUNK_LENGTH]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, CHUNK_LENGTH / 2]}>
        <planeGeometry args={[5.6, CHUNK_LENGTH]} />
        <meshStandardMaterial color="#0A0A0B" roughness={0.7} metalness={0.15} />
      </mesh>
      <Grid
        args={[5.6, CHUNK_LENGTH]}
        position={[0, 0.005, CHUNK_LENGTH / 2]}
        cellSize={1}
        cellThickness={0.45}
        cellColor="#C8F04D"
        sectionSize={3}
        sectionThickness={0.85}
        sectionColor="#C8F04D"
        fadeDistance={28}
        fadeStrength={1}
        infiniteGrid={false}
      />
      <mesh position={[-3.1, 1.25, CHUNK_LENGTH / 2]}>
        <boxGeometry args={[0.18, 2.6, CHUNK_LENGTH]} />
        <meshStandardMaterial color="#111113" emissive="#101815" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[3.1, 1.25, CHUNK_LENGTH / 2]}>
        <boxGeometry args={[0.18, 2.6, CHUNK_LENGTH]} />
        <meshStandardMaterial color="#111113" emissive="#101815" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[-3.0, 2.62, CHUNK_LENGTH / 2]}>
        <boxGeometry args={[0.05, 0.05, CHUNK_LENGTH]} />
        <meshBasicMaterial color="#4DB8F0" />
      </mesh>
      <mesh position={[3.0, 2.62, CHUNK_LENGTH / 2]}>
        <boxGeometry args={[0.05, 0.05, CHUNK_LENGTH]} />
        <meshBasicMaterial color="#4DB8F0" />
      </mesh>
    </group>
  );
}

export function Track() {
  const chunks = useMemo(() => Array.from({ length: CHUNK_COUNT }, (_, index) => index), []);
  return (
    <>
      {chunks.map((index) => (
        <TrackChunk index={index} key={index} />
      ))}
    </>
  );
}
