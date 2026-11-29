import { createFileRoute } from "@tanstack/react-router";
import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";
import { AnimatePresence, useReducedMotion } from "motion/react";

import "lenis/dist/lenis.css";

import { useEffect, useState, useRef } from "react";

import Footer from "@/components/layout/Footer";
import MobileMenu from "@/components/layout/MobileMenu";
import Navbar from "@/components/layout/Navbar";
import Background from "@/components/sections/Background";
import CaseStudies from "@/components/sections/CaseStudies";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import StackStrip from "@/components/sections/StackStrip";
import { useIsMobile } from "@/hooks/use-mobile";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const lenisRef = useRef<LenisRef>(null);
  const reduce = useReducedMotion();
  const isMobile = useIsMobile() || !!reduce;

  const scrollToSection = (target: string) => {
    const element = document.querySelector(target) as HTMLElement | null;

    if (!element) {
      return;
    }

    if (isMobile) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      lenisRef.current?.lenis?.scrollTo(element, { offset: 32 });
    }

    setMenuOpen(false);
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [menuOpen]);

  useEffect(() => {
    if (isMobile) {
      return;
    }

    const lenis = lenisRef.current?.lenis;

    if (!lenis) {
      return;
    }

    if (menuOpen) {
      lenis.stop();
      return () => {
        lenis.start();
      };
    }

    lenis.start();
  }, [isMobile, menuOpen]);

  const content = (
    <div className="bg-ink">
      <Navbar
        onNavigate={scrollToSection}
        onOpenMenu={() => setMenuOpen(true)}
      />
      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            onNavigate={scrollToSection}
            onClose={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
      <main>
        <Hero />
        <Services />
        <CaseStudies />
        <Process />
        <Experience />
        <StackStrip />
        <Background />
      </main>
      <Footer />
    </div>
  );

  if (isMobile) {
    return content;
  }

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: true,
      }}
    >
      {content}
    </ReactLenis>
  );
}
