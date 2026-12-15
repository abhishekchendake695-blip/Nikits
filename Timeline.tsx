import { motion } from "framer-motion";
import { Zap, BookOpen, Code2, Award, Mic, Globe } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SectionHead } from "./ui/SectionHead";

const events = [
  {
    year: "2024",
    icon: Code2,
    title: "Started Android Development",
    desc: "Began building native Android apps with Kotlin and Jetpack Compose, learning modern app architecture.",
    color: "text-ember",
  },
  {
    year: "2025",
    icon: Mic,
    title: "ABHYNEX NIKI Born",
    desc: "Created NIKI — a trilingual AI voice assistant speaking Marathi, Hindi and English with 30 voices, study space and safety features.",
    color: "text-gold",
  },
  {
    year: "2025",
    icon: Globe,
    title: "ABHYNEX Brand Launched",
    desc: "Founded ABHYNEX as a personal brand where code and creativity meet. Built Jarvis and other AI-powered Android tools.",
    color: "text-ember",
  },
  {
    year: "2026",
    icon: BookOpen,
    title: "Independent Author",
    desc: "Published three books — विचारांचा महासागर, अज्ञाताचा शोध, and The Better Version of You — on philosophy, truth and self-growth.",
    color: "text-gold",
  },
  {
    year: "2026",
    icon: Award,
    title: "12 Certifications",
    desc: "Completed 12 courses across AI, cloud and Microsoft 365 from Microsoft Learn and Claude Academy.",
    color: "text-ember",
  },
  {
    year: "Now",
    icon: Zap,
    title: "Building the Future",
    desc: "Mechanical Engineering student, Android developer, AI builder and author — continuing to create things that matter.",
    color: "text-gold",
    highlight: true,
  },
];

export function Timeline() {
  return (
    <section className="relative overflow-hidden border-t border-line py-28 md:py-40">
      <div className="pointer-events-none absolute -right-32 top-1/4 h-[50vh] w-[30vw] rounded-full bg-ember/[0.04] blur-[130px]" />

      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHead
          index="06"
          eyebrow="Journey"
          title={
            <>
              The story so <em className="italic text-ember">far</em>.
            </>
          }
          note="From first line of code to published author — a timeline of key moments."
        />

        <div className="relative ml-4 md:ml-8">
          {/* vertical line */}
          <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-ember/60 via-ember/20 to-transparent" />

          <div className="space-y-0">
            {events.map((ev, i) => {
              const Icon = ev.icon;
              return (
                <Reveal key={i} delay={i * 0.08} className="relative">
                  <div className={`group relative pl-10 pb-14 md:pl-16 ${ev.highlight ? "pb-0" : ""}`}>
                    {/* dot on line */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 + 0.2, type: "spring", stiffness: 200 }}
                      className={`absolute -left-[11px] top-1 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 transition-all duration-500 ${
                        ev.highlight
                          ? "border-ember bg-ember shadow-[0_0_16px_rgba(232,163,61,0.6)]"
                          : "border-line bg-coal group-hover:border-ember group-hover:shadow-[0_0_10px_rgba(232,163,61,0.4)]"
                      }`}
                    >
                      <Icon className={`h-2.5 w-2.5 ${ev.highlight ? "text-ink" : ev.color} transition-colors`} />
                    </motion.div>

                    {/* year badge */}
                    <span className="mb-3 inline-block font-mono text-[9px] uppercase tracking-[0.4em] text-ember/80">
                      {ev.year}
                    </span>

                    <div className={`overflow-hidden rounded-2xl border border-line bg-coal/40 p-6 backdrop-blur-sm transition-all duration-500 group-hover:border-ember/20 group-hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] md:p-7 ${
                      ev.highlight ? "border-ember/30 bg-ember/[0.04] shadow-[0_0_30px_rgba(232,163,61,0.08)]" : ""
                    }`}>
                      <h3 className="font-display text-2xl font-light text-bone md:text-3xl">{ev.title}</h3>
                      <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-sand">{ev.desc}</p>
                      {ev.highlight && (
                        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.3em] text-ember">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" /> In progress
                        </span>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
