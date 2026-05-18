"use client";

import { Edges } from "@react-three/drei";
import { CuboidCollider, RigidBody } from "@react-three/rapier";
import { useFrame } from "@react-three/fiber";
import { MutableRefObject, useRef } from "react";
import * as THREE from "three";
import { laneToX, type RunnerObstacle } from "./useGameStore";

type ObstacleProps = {
  obstacle: RunnerObstacle;
  obstacleRef: MutableRefObject<RunnerObstacle>;
};

const darkMaterial = new THREE.MeshStandardMaterial({
  color: "#1A1A1E",
  emissive: "#050607",
  emissiveIntensity: 0.35,
  roughness: 0.45,
  metalness: 0.25,
});

function NeonBox({ position, scale }: { position: [number, number, number]; scale: [number, number, number] }) {
  return (
    <mesh position={position} scale={scale} material={darkMaterial}>
      <boxGeometry args={[1, 1, 1]} />
      <Edges threshold={15} color="#4DB8F0" />
    </mesh>
  );
}

export function Obstacle({ obstacle, obstacleRef }: ObstacleProps) {
  const group = useRef<THREE.Group>(null);
  const scale = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    scale.current = Math.min(1, scale.current + delta * 5);
    group.current.position.z = obstacleRef.current.z;
    group.current.scale.setScalar(scale.current);
  });

  const z = obstacle.z;
  const laneX = laneToX(obstacle.lane);
  const colliderX = obstacle.kind === "SIDE_WALL_L" ? laneToX(-1) : obstacle.kind === "SIDE_WALL_R" ? laneToX(1) : laneX;

  return (
    <RigidBody type="kinematicPosition" colliders={false}>
      <group ref={group} position={[0, 0, z]}>
        {obstacle.kind === "WALL_GAP" ? (
          <>
            <NeonBox position={[0, 0.35, 0]} scale={[4.8, 0.55, 0.36]} />
            <NeonBox position={[-2.35, 1.55, 0]} scale={[0.25, 1.7, 0.36]} />
            <NeonBox position={[2.35, 1.55, 0]} scale={[0.25, 1.7, 0.36]} />
            <CuboidCollider args={[2.4, 0.28, 0.18]} position={[0, 0.35, 0]} sensor />
          </>
        ) : null}

        {obstacle.kind === "LOW_BAR" ? (
          <>
            <NeonBox position={[0, 1.18, 0]} scale={[4.7, 0.34, 0.34]} />
            <CuboidCollider args={[2.35, 0.17, 0.17]} position={[0, 1.18, 0]} sensor />
          </>
        ) : null}

        {obstacle.kind === "SIDE_WALL_L" ? (
          <>
            <NeonBox position={[laneToX(-1), 0.75, 0]} scale={[0.86, 1.5, 0.5]} />
            <CuboidCollider args={[0.43, 0.75, 0.25]} position={[colliderX, 0.75, 0]} sensor />
          </>
        ) : null}

        {obstacle.kind === "SIDE_WALL_R" ? (
          <>
            <NeonBox position={[laneToX(1), 0.75, 0]} scale={[0.86, 1.5, 0.5]} />
            <CuboidCollider args={[0.43, 0.75, 0.25]} position={[colliderX, 0.75, 0]} sensor />
          </>
        ) : null}

        {obstacle.kind === "ZIGZAG" ? (
          <>
            <NeonBox position={[laneX, 0.78, 0]} scale={[0.9, 1.55, 0.5]} />
            <CuboidCollider args={[0.45, 0.78, 0.25]} position={[laneX, 0.78, 0]} sensor />
          </>
        ) : null}
      </group>
    </RigidBody>
  );
}
