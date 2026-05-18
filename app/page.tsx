import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CursorFollower } from "@/components/CursorFollower";
import { Footer } from "@/components/Footer";
import { GameSection } from "@/components/game/GameSection";
import HeroSection from "@/components/HeroSection";
import { Marquee } from "@/components/Marquee";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <CursorFollower />
      <Navbar />
      <main id="main">
        <HeroSection />
        <Marquee />
        <Projects />
        <About />
        <Skills />
        <Process />
        <GameSection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
