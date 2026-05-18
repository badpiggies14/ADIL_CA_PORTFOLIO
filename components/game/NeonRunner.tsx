"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { Collectibles } from "./Collectibles";
import { ObstacleSpawner } from "./ObstacleSpawner";
import { Particles } from "./Particles";
import { Player } from "./Player";
import { PostProcessing } from "./PostProcessing";
import { Track } from "./Track";
import { useGameStore } from "./useGameStore";

function CameraRig() {
  const { camera } = useThree();
  const shake = new THREE.Vector3();

  useFrame((state, delta) => {
    const game = useGameStore.getState();
    const targetPosition = new THREE.Vector3(0, 3.05, -6.1);
    if (game.phase === "dead") {
      const intensity = Math.max(0, 0.32 - ((state.clock.elapsedTime * 1000) % 400) / 1250);
      shake.set((Math.random() - 0.5) * intensity, (Math.random() - 0.5) * intensity, 0);
      targetPosition.add(shake);
    }
    camera.position.lerp(targetPosition, 1 - Math.pow(0.001, delta));
    camera.lookAt(0, 0.9, 5);
  });

  return null;
}

function SceneTicker() {
  useFrame((_, delta) => {
    useGameStore.getState().tick(delta);
  });
  return null;
}

function CorridorLights() {
  const left = new THREE.Color("#4DB8F0");
  const right = new THREE.Color("#C8F04D");

  return (
    <>
      <ambientLight color="#111111" intensity={0.35} />
      <pointLight color={left} intensity={1.8} distance={8} position={[-3, 2.2, 8]} />
      <pointLight color={right} intensity={1.45} distance={7} position={[3, 2.2, 15]} />
    </>
  );
}

export function NeonRunner() {
  return (
    <Canvas
      camera={{ position: [0, 3.05, -6.1], fov: 75, near: 0.1, far: 80 }}
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <color attach="background" args={["#0A0A0B"]} />
      <fog attach="fog" args={["#0A0A0B", 14, 48]} />
      <CorridorLights />
      <Stars radius={50} depth={24} count={420} factor={2} saturation={0} fade speed={0.25} />
      <Physics gravity={[0, -9.81, 0]} timeStep="vary">
        <Track />
        <Player />
        <ObstacleSpawner />
        <Collectibles />
      </Physics>
      <Particles />
      <CameraRig />
      <SceneTicker />
      <PostProcessing />
    </Canvas>
  );
}
