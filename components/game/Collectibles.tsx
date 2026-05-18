"use client";

import { useFrame } from "@react-three/fiber";
import { MutableRefObject, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { laneToX, type Lane, useGameStore } from "./useGameStore";

type CollectibleKind = "coin" | "mushroom";

type Collectible = {
  id: number;
  kind: CollectibleKind;
  lane: Lane;
  z: number;
  y: number;
  collected: boolean;
  scale: number;
};

type CollectibleRecord = {
  data: Collectible;
  ref: MutableRefObject<Collectible>;
};

function randomLane(): Lane {
  return ([-1, 0, 1] as Lane[])[Math.floor(Math.random() * 3)];
}

function Coin({ itemRef }: { itemRef: MutableRefObject<Collectible> }) {
  const group = useRef<THREE.Group>(null);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#F5C518",
        emissive: "#F5C518",
        emissiveIntensity: 1.2,
        roughness: 0.25,
        metalness: 0.45,
      }),
    [],
  );

  useFrame((state, delta) => {
    const item = itemRef.current;
    if (!group.current) return;
    group.current.position.set(laneToX(item.lane), item.y + Math.sin(state.clock.elapsedTime * 4 + item.id) * 0.08, item.z);
    group.current.rotation.y += delta * 5.5;
    if (item.collected) {
      item.scale += delta * 4;
      group.current.scale.setScalar(Math.max(0, 1.4 - item.scale));
    }
  });

  return (
    <group ref={group}>
      <mesh material={material} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.04, 16]} />
      </mesh>
      <pointLight color="#F5C518" intensity={0.5} distance={2.5} />
    </group>
  );
}

function Mushroom({ itemRef }: { itemRef: MutableRefObject<Collectible> }) {
  const group = useRef<THREE.Group>(null);
  const materials = useMemo(
    () => ({
      stem: new THREE.MeshToonMaterial({ color: "#FFCC99" }),
      cap: new THREE.MeshToonMaterial({ color: "#E52222" }),
      white: new THREE.MeshToonMaterial({ color: "#F7F4EA" }),
    }),
    [],
  );

  useFrame((state, delta) => {
    const item = itemRef.current;
    if (!group.current) return;
    group.current.position.set(laneToX(item.lane), item.y + Math.sin(state.clock.elapsedTime * 3) * 0.06, item.z);
    group.current.rotation.y += delta * 1.6;
    if (item.collected) {
      item.scale += delta * 4;
      group.current.scale.setScalar(Math.max(0, 1.3 - item.scale));
    }
  });

  return (
    <group ref={group}>
      <mesh material={materials.stem} position={[0, -0.08, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.2, 10]} />
      </mesh>
      <mesh material={materials.cap} position={[0, 0.08, 0]} scale={[1, 0.62, 1]}>
        <sphereGeometry args={[0.22, 12, 8]} />
      </mesh>
      <mesh material={materials.white} position={[-0.08, 0.16, 0.12]}>
        <sphereGeometry args={[0.04, 8, 8]} />
      </mesh>
      <mesh material={materials.white} position={[0.08, 0.16, 0.12]}>
        <sphereGeometry args={[0.04, 8, 8]} />
      </mesh>
      <mesh material={materials.white} position={[0, 0.22, -0.02]}>
        <sphereGeometry args={[0.04, 8, 8]} />
      </mesh>
    </group>
  );
}

export function Collectibles() {
  const [items, setItems] = useState<CollectibleRecord[]>([]);
  const itemsRef = useRef<CollectibleRecord[]>([]);
  const nextId = useRef(1);
  const coinTimer = useRef(1.4);
  const mushroomTimer = useRef(60);

  useFrame((_, delta) => {
    const state = useGameStore.getState();
    if (state.phase !== "playing") {
      if (itemsRef.current.length) {
        itemsRef.current = [];
        setItems([]);
      }
      coinTimer.current = 1.4;
      mushroomTimer.current = 60;
      return;
    }

    coinTimer.current -= delta;
    mushroomTimer.current -= delta;
    const nextItems = [...itemsRef.current];

    if (coinTimer.current <= 0) {
      const data: Collectible = {
        id: nextId.current,
        kind: "coin",
        lane: randomLane(),
        z: 28,
        y: 0.7,
        collected: false,
        scale: 0,
      };
      nextId.current += 1;
      nextItems.push({ data, ref: { current: data } });
      coinTimer.current = 0.65 + Math.random() * 0.9;
    }

    if (mushroomTimer.current <= 0) {
      const data: Collectible = {
        id: nextId.current,
        kind: "mushroom",
        lane: randomLane(),
        z: 32,
        y: 0.62,
        collected: false,
        scale: 0,
      };
      nextId.current += 1;
      nextItems.push({ data, ref: { current: data } });
      mushroomTimer.current = 60;
    }

    let changed = nextItems.length !== itemsRef.current.length;
    for (const item of nextItems) {
      item.data.z -= state.speed * delta;
      item.ref.current.z = item.data.z;
      if (!item.data.collected && Math.abs(item.data.z) < 0.45 && item.data.lane === state.lane) {
        item.data.collected = true;
        item.data.scale = 0;
        if (item.data.kind === "coin") state.addScore(50);
        else state.activateSuper();
      }
    }

    const alive = nextItems.filter((item) => item.data.z > -8 && item.data.scale < 1.45);
    if (alive.length !== nextItems.length) changed = true;
    if (changed) {
      itemsRef.current = alive;
      setItems(alive);
    } else {
      itemsRef.current = nextItems;
    }
  });

  return (
    <>
      {items.map((item) =>
        item.data.kind === "coin" ? <Coin itemRef={item.ref} key={item.data.id} /> : <Mushroom itemRef={item.ref} key={item.data.id} />,
      )}
    </>
  );
}
