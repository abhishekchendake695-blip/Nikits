import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, Award, Languages, Zap } from "lucide-react";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const counters = [
  { icon: BookOpen, end: 3,    suffix: "",    label: "Books Published",    sub: "Philosophy · Self-growth" },
  { icon: Award,    end: 12,   suffix: "+",   label: "Certificates",       sub: "Microsoft · Claude Academy" },
  { icon: Languages,end: 5,    suffix: "",    label: "Languages Spoken",   sub: "Marathi · Hindi · English +" },
  { icon: Zap,      end: 1,    suffix: ".3",  label: "ABHYNEX NIKI",       sub: "Android 8.0 · 10.7 MB" },
];

function AnimatedCount({ end, suffix, running }: { end: number; suffix: string; running: boolean }) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    let start: number | null = null;
    const duration = 1800;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setDisplay(Math.round(eased * end));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [running, end]);

  return (
    <span className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function LiveCounters() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section ref={ref} className="relative border-y border-line bg-coal/30 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/30 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ember/30 to-transparent" />

      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="mb-14 text-center font-mono text-[9px] uppercase tracking-[0.5em] text-faint"
        >
          By the numbers
        </motion.p>

        <div className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
          {counters.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease }}
                className="group relative flex flex-col items-center justify-center gap-4 overflow-hidden bg-ink px-6 py-12 text-center transition-colors duration-500 hover:bg-coal"
              >
                <div className="pointer-events-none absolute inset-0 bg-ember/0 transition-all duration-500 group-hover:bg-ember/[0.03]" />
                <span className="grid h-11 w-11 place-items-center rounded-full border border-line bg-coal transition-all duration-500 group-hover:border-ember/40 group-hover:bg-ember/10">
                  <Icon className="h-5 w-5 text-faint transition-colors duration-500 group-hover:text-ember" />
                </span>
                <div className="font-display text-5xl font-light text-bone transition-all duration-500 group-hover:text-ember group-hover:drop-shadow-[0_0_20px_rgba(232,163,61,0.45)] md:text-6xl">
                  <AnimatedCount end={c.end} suffix={c.suffix} running={inView} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-sand">{c.label}</p>
                  <p className="mt-1 font-mono text-[9px] text-faint">{c.sub}</p>
                </div>
                <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-ember to-flame transition-all duration-700 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
