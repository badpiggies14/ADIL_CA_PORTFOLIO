"use client";

import { useFrame } from "@react-three/fiber";
import { MutableRefObject, useRef, useState } from "react";
import { laneToX, type Lane, type RunnerObstacle, useGameStore } from "./useGameStore";
import { Obstacle } from "./Obstacle";

type ObstacleRecord = {
  data: RunnerObstacle;
  ref: MutableRefObject<RunnerObstacle>;
};

const KINDS: RunnerObstacle["kind"][] = ["WALL_GAP", "LOW_BAR", "SIDE_WALL_L", "SIDE_WALL_R", "ZIGZAG"];

function randomLane(): Lane {
  return ([-1, 0, 1] as Lane[])[Math.floor(Math.random() * 3)];
}

function createObstacle(id: number): ObstacleRecord {
  const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
  const data: RunnerObstacle = {
    id,
    kind,
    z: 34,
    lane: kind === "SIDE_WALL_L" ? -1 : kind === "SIDE_WALL_R" ? 1 : randomLane(),
  };
  return { data, ref: { current: data } };
}

function collides(obstacle: RunnerObstacle) {
  const { lane, isJumping, isSliding } = useGameStore.getState();
  if (obstacle.z > 0.55 || obstacle.z < -0.55) return false;
  if (obstacle.kind === "WALL_GAP") return !isJumping;
  if (obstacle.kind === "LOW_BAR") return !isSliding;
  if (obstacle.kind === "SIDE_WALL_L") return lane === -1;
  if (obstacle.kind === "SIDE_WALL_R") return lane === 1;
  if (obstacle.kind === "ZIGZAG") return laneToX(lane) === laneToX(obstacle.lane);
  return false;
}

export function ObstacleSpawner() {
  const [obstacles, setObstacles] = useState<ObstacleRecord[]>([]);
  const obstaclesRef = useRef<ObstacleRecord[]>([]);
  const nextId = useRef(1);
  const spawnTimer = useRef(1.2);

  useFrame((_, delta) => {
    const state = useGameStore.getState();
    if (state.phase !== "playing") {
      if (obstaclesRef.current.length) {
        obstaclesRef.current = [];
        setObstacles([]);
      }
      return;
    }

    spawnTimer.current -= delta;
    if (spawnTimer.current <= 0) {
      const next = createObstacle(nextId.current);
      nextId.current += 1;
      obstaclesRef.current = [...obstaclesRef.current, next];
      setObstacles(obstaclesRef.current);
      const spawnCadence = Math.max(1.45, 4.4 - state.speed * 0.12);
      spawnTimer.current = spawnCadence + Math.random() * 0.55;
    }

    let changed = false;
    for (const item of obstaclesRef.current) {
      item.data.z -= state.speed * delta;
      if (item.ref.current) item.ref.current.z = item.data.z;
      if (collides(item.data)) state.die();
    }

    const alive = obstaclesRef.current.filter((item) => item.data.z > -12);
    if (alive.length !== obstaclesRef.current.length) {
      obstaclesRef.current = alive;
      changed = true;
    }
    if (changed) setObstacles(alive);
  });

  return (
    <>
      {obstacles.map((item) => (
        <Obstacle obstacle={item.data} obstacleRef={item.ref} key={item.data.id} />
      ))}
    </>
  );
}
