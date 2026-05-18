"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import MobileHero from "./MobileHero";

const DesktopScrollHero = dynamic(() => import("./DesktopScrollHero"), {
  ssr: false,
  loading: () => <section id="home" className="min-h-screen bg-[#0A0A0B]" />,
});

function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
}

export default function HeroSection() {
  const isMobile = useIsMobile();

  if (isMobile === null) {
    return <section id="home" className="min-h-[100dvh] bg-[#0A0A0B] lg:min-h-screen" />;
  }

  if (isMobile) return <MobileHero />;

  return <DesktopScrollHero />;
}
