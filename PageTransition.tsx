import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function PageTransition() {
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a[href^='#']");
      if (!target) return;
      setFlash(true);
      setTimeout(() => setFlash(false), 500);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return (
    <AnimatePresence>
      {flash && (
        <motion.div
          key="flash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-0 z-[190] bg-gradient-to-b from-ember/[0.05] to-transparent"
        />
      )}
    </AnimatePresence>
  );
}
