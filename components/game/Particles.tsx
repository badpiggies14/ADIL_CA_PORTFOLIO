"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { laneToX, useGameStore } from "./useGameStore";

const TRAIL_COUNT = 32;
const BURST_COUNT = 70;

function seededUnit(index: number, salt: number) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export function Particles() {
  const trail = useRef<THREE.InstancedMesh>(null);
  const burst = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const trailParticles = useRef(
    Array.from({ length: TRAIL_COUNT }, (_, index) => ({
      x: (seededUnit(index, 1) - 0.5) * 0.7,
      y: seededUnit(index, 2) * 0.7 + 0.2,
      z: index * -0.18 - 0.4,
      life: seededUnit(index, 3),
    })),
  );
  const burstParticles = useRef(
    Array.from({ length: BURST_COUNT }, () => ({
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      life: 0,
    })),
  );
  const lane = useGameStore((state) => state.lane);
  const phase = useGameStore((state) => state.phase);
  const deathBurst = useGameStore((state) => state.deathBurst);
  const coinBurst = useGameStore((state) => state.coinBurst);

  useEffect(() => {
    if (!deathBurst) return;
    const marioColors = ["#E52222", "#0052A5", "#FFCC99", "#F5C518", "#3B1F0A"];
    burstParticles.current.forEach((particle, index) => {
      particle.x = laneToX(lane);
      particle.y = 0.7;
      particle.z = 0;
      particle.life = 1;
      particle.vx = (Math.random() - 0.5) * 9;
      particle.vy = Math.random() * 5.8;
      particle.vz = (Math.random() - 0.5) * 9;
      burst.current?.setColorAt(index, new THREE.Color(marioColors[index % marioColors.length]));
    });
    if (burst.current?.instanceColor) burst.current.instanceColor.needsUpdate = true;
  }, [deathBurst, lane]);

  useEffect(() => {
    if (!coinBurst) return;
    for (let index = 0; index < 18; index += 1) {
      const particle = burstParticles.current[index];
      particle.x = laneToX(lane);
      particle.y = 0.7;
      particle.z = 0;
      particle.life = 0.8;
      particle.vx = (Math.random() - 0.5) * 3.5;
      particle.vy = Math.random() * 3.2;
      particle.vz = (Math.random() - 0.5) * 3.5;
      burst.current?.setColorAt(index, new THREE.Color("#F5C518"));
    }
    if (burst.current?.instanceColor) burst.current.instanceColor.needsUpdate = true;
  }, [coinBurst, lane]);

  useFrame((_, delta) => {
    const playerX = laneToX(lane);
    if (trail.current) {
      trailParticles.current.forEach((particle, index) => {
        particle.z -= delta * 9;
        particle.life -= delta * 2.6;
        if (particle.life <= 0 || particle.z < -5) {
          particle.x = playerX + (Math.random() - 0.5) * 0.45;
          particle.y = Math.random() * 0.5 + 0.18;
          particle.z = -0.48;
          particle.life = phase === "playing" ? 1 : 0;
        }
        const scale = Math.max(0, particle.life) * 0.055;
        dummy.position.set(particle.x, particle.y, particle.z);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        trail.current?.setMatrixAt(index, dummy.matrix);
      });
      trail.current.instanceMatrix.needsUpdate = true;
    }

    if (burst.current) {
      burstParticles.current.forEach((particle, index) => {
        if (particle.life > 0) {
          particle.life -= delta * 1.8;
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;
          particle.z += particle.vz * delta;
          particle.vy -= 8 * delta;
        }
        const scale = Math.max(0, particle.life) * 0.09;
        dummy.position.set(particle.x, particle.y, particle.z);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        burst.current?.setMatrixAt(index, dummy.matrix);
      });
      burst.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <instancedMesh ref={trail} args={[undefined, undefined, TRAIL_COUNT]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#C8F04D" transparent opacity={0.72} />
      </instancedMesh>
      <instancedMesh ref={burst} args={[undefined, undefined, BURST_COUNT]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial vertexColors transparent opacity={0.82} />
      </instancedMesh>
    </>
  );
}
