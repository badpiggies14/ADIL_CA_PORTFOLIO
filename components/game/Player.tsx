"use client";

import { CuboidCollider, RigidBody } from "@react-three/rapier";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { MarioCharacter } from "./MarioCharacter";
import { laneToX, useGameStore } from "./useGameStore";

export function Player() {
  const group = useRef<THREE.Group>(null);
  const lane = useGameStore((state) => state.lane);
  const isJumping = useGameStore((state) => state.isJumping);
  const isSliding = useGameStore((state) => state.isSliding);
  const phase = useGameStore((state) => state.phase);
  const jumpStart = useRef<number | null>(null);
  const deathStarted = useRef<number | null>(null);

  useEffect(() => {
    if (isJumping) jumpStart.current = performance.now();
  }, [isJumping]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const targetX = laneToX(lane);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 1 - Math.pow(0.001, delta));

    let y = 0.7;
    if (isJumping && jumpStart.current !== null) {
      const progress = Math.min((performance.now() - jumpStart.current) / 720, 1);
      y += Math.sin(progress * Math.PI) * 2.35;
    }

    if (phase === "dead") {
      deathStarted.current ??= performance.now();
      const deathProgress = Math.min((performance.now() - deathStarted.current) / 800, 1);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, 1.5 - deathProgress * 1.2, 0.12);
      group.current.rotation.y += delta * 9;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 28) * 0.18;
      return;
    }

    deathStarted.current = null;
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, y, 0.28);
    group.current.scale.setScalar(1);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, 0, 0.18);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, (targetX - group.current.position.x) * -0.18, 0.15);
  });

  return (
    <RigidBody type="kinematicPosition" colliders={false} position={[0, 0.7, 0]}>
      <group ref={group}>
        <CuboidCollider args={isSliding ? [0.25, 0.3, 0.25] : [0.25, 0.7, 0.2]} position={[0, isSliding ? -0.05 : 0, 0]} sensor />
        <MarioCharacter />
      </group>
    </RigidBody>
  );
}
