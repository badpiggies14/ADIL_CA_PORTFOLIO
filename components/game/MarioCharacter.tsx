"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useGameStore } from "./useGameStore";

const MARIO_COLORS = {
  skin: "#FFCC99",
  hair: "#3B1F0A",
  cap: "#E52222",
  shirt: "#E52222",
  overalls: "#0052A5",
  shoes: "#3B1F0A",
  eyes: "#1A1A1A",
  mustache: "#3B1F0A",
  buttons: "#F5C518",
  white: "#F7F4EA",
};

type PartProps = {
  material: THREE.Material;
  position: [number, number, number];
  scale: [number, number, number];
};

function Block({ material, position, scale }: PartProps) {
  return (
    <mesh material={material} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
    </mesh>
  );
}

export function MarioCharacter() {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const cap = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const phase = useGameStore((state) => state.phase);
  const speed = useGameStore((state) => state.speed);
  const isJumping = useGameStore((state) => state.isJumping);
  const isSliding = useGameStore((state) => state.isSliding);
  const scoreMultiplier = useGameStore((state) => state.scoreMultiplier);

  const materials = useMemo(
    () => ({
      skin: new THREE.MeshToonMaterial({ color: MARIO_COLORS.skin }),
      hair: new THREE.MeshToonMaterial({ color: MARIO_COLORS.hair }),
      cap: new THREE.MeshToonMaterial({ color: MARIO_COLORS.cap }),
      shirt: new THREE.MeshToonMaterial({ color: MARIO_COLORS.shirt }),
      overalls: new THREE.MeshToonMaterial({ color: MARIO_COLORS.overalls }),
      shoes: new THREE.MeshToonMaterial({ color: MARIO_COLORS.shoes }),
      eyes: new THREE.MeshToonMaterial({ color: MARIO_COLORS.eyes }),
      mustache: new THREE.MeshToonMaterial({ color: MARIO_COLORS.mustache }),
      buttons: new THREE.MeshToonMaterial({ color: MARIO_COLORS.buttons }),
      white: new THREE.MeshToonMaterial({ color: MARIO_COLORS.white }),
    }),
    [],
  );

  useFrame((state, delta) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    const cadence = t * speed * 1.8;
    const swing = Math.sin(cadence) * 0.3;
    const legSwing = Math.sin(cadence) * 0.35;
    const targetScale = phase === "dead" ? 0 : scoreMultiplier > 1 ? 1.3 : 1;

    root.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), phase === "dead" ? 0.08 : 0.12);

    if (phase === "idle") {
      root.current.position.y = Math.sin(t * 1.5) * 0.04;
      root.current.rotation.set(0, 0, 0);
      if (rightArm.current) rightArm.current.rotation.z = Math.sin(t * 2) * 0.4;
      if (leftArm.current) leftArm.current.rotation.z = 0;
      if (head.current) head.current.rotation.y = Math.sin(t * 1.2) * 0.15;
      return;
    }

    if (phase === "dead") {
      root.current.rotation.y += delta * 9;
      root.current.position.y += delta * 1.5;
      return;
    }

    if (isSliding) {
      root.current.position.y = -0.25;
      root.current.scale.y = THREE.MathUtils.lerp(root.current.scale.y, 0.55 * targetScale, 0.32);
      root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, 0.4, 0.22);
      if (leftArm.current) leftArm.current.rotation.z = THREE.MathUtils.lerp(leftArm.current.rotation.z, -0.8, 0.25);
      if (rightArm.current) rightArm.current.rotation.z = THREE.MathUtils.lerp(rightArm.current.rotation.z, 0.8, 0.25);
      return;
    }

    root.current.position.y = Math.abs(Math.sin(cadence)) * 0.06;
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, isJumping ? -0.15 : 0, 0.18);
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, 0, 0.18);
    root.current.scale.y = THREE.MathUtils.lerp(root.current.scale.y, targetScale, 0.22);

    if (leftArm.current) {
      leftArm.current.rotation.x = THREE.MathUtils.lerp(leftArm.current.rotation.x, isJumping ? -1.2 : swing, 0.25);
      leftArm.current.rotation.z = THREE.MathUtils.lerp(leftArm.current.rotation.z, 0, 0.2);
    }
    if (rightArm.current) {
      rightArm.current.rotation.x = THREE.MathUtils.lerp(rightArm.current.rotation.x, isJumping ? -1.2 : -swing, 0.25);
      rightArm.current.rotation.z = THREE.MathUtils.lerp(rightArm.current.rotation.z, 0, 0.2);
    }
    if (leftLeg.current) leftLeg.current.rotation.x = THREE.MathUtils.lerp(leftLeg.current.rotation.x, isJumping ? 0.6 : legSwing, 0.25);
    if (rightLeg.current) rightLeg.current.rotation.x = THREE.MathUtils.lerp(rightLeg.current.rotation.x, isJumping ? 0.6 : -legSwing, 0.25);
    if (cap.current) cap.current.rotation.x = THREE.MathUtils.lerp(cap.current.rotation.x, isJumping ? -0.15 : 0, 0.2);
    if (head.current) head.current.rotation.y = THREE.MathUtils.lerp(head.current.rotation.y, 0, 0.18);
  });

  return (
    <group ref={root} position={[0, 0, 0]} rotation={[0, 0, 0]}>
      <group ref={cap}>
        <Block material={materials.cap} position={[0, 0.85, 0]} scale={[0.55, 0.18, 0.5]} />
        <Block material={materials.cap} position={[0, 0.68, 0.15]} scale={[0.65, 0.06, 0.28]} />
      </group>

      <group ref={head}>
        <Block material={materials.skin} position={[0, 0.5, 0]} scale={[0.48, 0.42, 0.44]} />
        <Block material={materials.hair} position={[0, 0.64, -0.16]} scale={[0.5, 0.16, 0.12]} />
        <Block material={materials.eyes} position={[-0.1, 0.56, 0.23]} scale={[0.09, 0.09, 0.04]} />
        <Block material={materials.eyes} position={[0.1, 0.56, 0.23]} scale={[0.09, 0.09, 0.04]} />
        <Block material={materials.mustache} position={[-0.1, 0.42, 0.23]} scale={[0.14, 0.07, 0.04]} />
        <Block material={materials.mustache} position={[0.1, 0.42, 0.23]} scale={[0.14, 0.07, 0.04]} />
        <Block material={materials.skin} position={[0, 0.48, 0.26]} scale={[0.1, 0.08, 0.06]} />
      </group>

      <Block material={materials.shirt} position={[0, 0.14, 0]} scale={[0.46, 0.3, 0.38]} />
      <Block material={materials.overalls} position={[0, 0.13, 0.015]} scale={[0.38, 0.28, 0.36]} />
      <Block material={materials.buttons} position={[-0.09, 0.22, 0.22]} scale={[0.05, 0.05, 0.04]} />
      <Block material={materials.buttons} position={[0.09, 0.22, 0.22]} scale={[0.05, 0.05, 0.04]} />

      <group ref={leftArm} position={[-0.3, 0.08, 0]}>
        <Block material={materials.shirt} position={[0, 0.04, 0]} scale={[0.13, 0.28, 0.13]} />
        <Block material={materials.skin} position={[0, -0.15, 0]} scale={[0.11, 0.11, 0.11]} />
      </group>
      <group ref={rightArm} position={[0.3, 0.08, 0]}>
        <Block material={materials.shirt} position={[0, 0.04, 0]} scale={[0.13, 0.28, 0.13]} />
        <Block material={materials.skin} position={[0, -0.15, 0]} scale={[0.11, 0.11, 0.11]} />
      </group>

      <group ref={leftLeg} position={[-0.13, -0.25, 0]}>
        <Block material={materials.overalls} position={[0, 0, 0]} scale={[0.17, 0.3, 0.17]} />
        <Block material={materials.shoes} position={[0, -0.19, 0.04]} scale={[0.2, 0.12, 0.26]} />
      </group>
      <group ref={rightLeg} position={[0.13, -0.25, 0]}>
        <Block material={materials.overalls} position={[0, 0, 0]} scale={[0.17, 0.3, 0.17]} />
        <Block material={materials.shoes} position={[0, -0.19, 0.04]} scale={[0.2, 0.12, 0.26]} />
      </group>

      <pointLight color="#FFF5E0" intensity={scoreMultiplier > 1 ? 3 : 1.5} distance={5} position={[0, 1, 0]} />
    </group>
  );
}
