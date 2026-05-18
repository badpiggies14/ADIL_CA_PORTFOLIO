"use client";

import { ReactNode, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "./LoadingScreen";

type PortfolioIntroGateProps = {
  children: ReactNode;
};

function subscribeToSessionIntro() {
  return () => undefined;
}

function getIntroSnapshot() {
  try {
    return sessionStorage.getItem("intro_shown") === "true";
  } catch {
    return false;
  }
}

function getServerIntroSnapshot() {
  return false;
}

export function PortfolioIntroGate({ children }: PortfolioIntroGateProps) {
  const introAlreadyShown = useSyncExternalStore(
    subscribeToSessionIntro,
    getIntroSnapshot,
    getServerIntroSnapshot,
  );
  const [dismissed, setDismissed] = useState(false);
  const loading = !introAlreadyShown && !dismissed;

  return (
    <>
      <AnimatePresence>{loading ? <LoadingScreen onComplete={() => setDismissed(true)} /> : null}</AnimatePresence>
      <motion.div
        initial={false}
        style={{ opacity: loading ? 0 : 1 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        aria-hidden={loading}
      >
        {children}
      </motion.div>
    </>
  );
}
