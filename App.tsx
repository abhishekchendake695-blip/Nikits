import { useCallback, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import { CustomCursor }     from "./components/CustomCursor";
import { AmbientSpotlight } from "./components/AmbientSpotlight";
import { SectionDock }      from "./components/SectionDock";
import { CommandPalette }   from "./components/CommandPalette";
import { PageTransition }   from "./components/PageTransition";
import { Preloader }        from "./components/Preloader";
import { Nav }              from "./components/Nav";
import { Hero }             from "./components/Hero";
import { LiveCounters }     from "./components/LiveCounters";
import { About }            from "./components/About";
import { Software }         from "./components/Software";
import { Books }            from "./components/Books";
import { Timeline }         from "./components/Timeline";
import { Credentials }      from "./components/Credentials";
import { Contact }          from "./components/Contact";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.4 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[150] h-[2px] origin-left bg-gradient-to-r from-ember via-gold to-flame"
      style={{ scaleX }}
    />
  );
}

export default function App() {
  const [ready, setReady] = useState(false);
  const handleDone = useCallback(() => setReady(true), []);

  return (
    <div className="grain scanlines relative min-h-screen bg-ink text-bone">
      {/* always-on UI chrome */}
      <AmbientSpotlight />
      <CustomCursor />
      <PageTransition />
      <Preloader onDone={handleDone} />

      {/* main content fades in after preloader exits */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.9 }}
      >
        <ScrollProgress />
        <SectionDock />
        <CommandPalette />
        <Nav />

        <main>
          <Hero />
          <LiveCounters />
          <About />
          <Software />
          <Books />
          <Timeline />
          <Credentials />
          <Contact />
        </main>
      </motion.div>
    </div>
  );
}
